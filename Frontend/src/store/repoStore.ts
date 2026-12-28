import { create } from "zustand";
import { fetchReposAPI, uploadRepoAPI } from "../api/ApiHandler";
import Api from "../api/Api";
import { getApiErrorMessage } from "../api/errorMessage";

const createConversation = async (repoUrl: string) => {
	try {
		const res = await Api.post("/chat/create_conversation", { url: repoUrl });
		return res.data;
	} catch (error) {
		console.error("Error creating conversation:", error);
		throw error;
	}
};
interface Repo {
	repo_name: string;
	conversation_id: number;
}

interface RepoState {
	repos: Repo[];
	currRepo: string | null;
	isRepoUploading: boolean;
	UploadingStatus: string | null;
	newRepo: boolean | null;
	conversationID: number | null;
	repoError: string | null;
	repoNotice: string | null;
	fetchRepos: () => Promise<void>;
	RepoClickHandler: (repoName: string, conversationId: number) => void;
	newRepoClickHandler: () => void;
	setCurrRepo: (repoName: string | null) => void;
	setNewRepo: (isNew: boolean | null) => void;
	setConversation: (conversationId: number | null) => void;
	setRepoError: (errorMessage: string | null) => void;
	RepoUplaodingHandler: (repoURL: string) => void;
}

const useRepoStore = create<RepoState>((set, get) => ({
	repos: [],
	currRepo: null,
	isRepoUploading: false,
	UploadingStatus: null,
	newRepo: false,
	conversationID: null,
	repoError: null,
	repoNotice: null,
	fetchRepos: async () => {
		set({ repoError: null });
		try {
			const res = await fetchReposAPI();
			set({ repos: Array.isArray(res) ? res : [] });
		} catch (error) {
			console.error("Error fetching repositories:", error);
			set({ repos: [], repoError: getApiErrorMessage(error, "Unable to load repositories right now.") });
		}
	},
	RepoClickHandler: (repoName, conversationId) => {
        console.log("RepoClickHandler called with:", repoName, conversationId);
		set({ currRepo: repoName, newRepo: false, conversationID: conversationId });
        
	},
	newRepoClickHandler: () => {
		set({ currRepo: null, newRepo: true });
	},
	setCurrRepo: (repoName) => set({ currRepo: repoName }),
	setNewRepo: (isNew) => set({ newRepo: isNew }),
	setConversation: (conversationId) => set({ conversationID: conversationId }),
	setRepoError: (errorMessage) => set({ repoError: errorMessage }),
	RepoUplaodingHandler: async (repoURL: string) => {
		set({ isRepoUploading: true, repoError: null, repoNotice: null });
		try {
			const jobID = await uploadRepoAPI(repoURL).then((res) => res.job_id);
			set({ UploadingStatus: "queued" });
			const checkStatus = async () => {
				try {
					const res = await Api.get(`/job/${jobID}`);
					const { status, message } = res.data as { status: string; message?: string };
					set({ UploadingStatus: status });
					if (status === "finished" || status === "finished_without_qdrant") {
						set({
							isRepoUploading: false,
							repoError: null,
							repoNotice:
								status === "finished_without_qdrant"
									? message || "Continuing without Qdrant. Repository search will be unavailable until Qdrant reconnects."
									: null,
						});
						try {
							await createConversation(repoURL);
						} catch (error) {
							console.error("Error creating conversation after upload:", error);
						}
						await get().fetchRepos();
						return;
					}
					if (status === "failed") {
						set({
							isRepoUploading: false,
							repoError: "Failed to upload repository. Please try again.",
						});
						return;
					}
					setTimeout(checkStatus, 2000);
				} catch (error) {
					set({
						isRepoUploading: false,
						repoError: getApiErrorMessage(error, "Failed to check repository upload status."),
					});
				}
			};
			void checkStatus();
		} catch (error) {
			set({
				isRepoUploading: false,
				repoError: getApiErrorMessage(error, "Failed to upload repository. Please try again."),
			});
		}
	},
}));

export default useRepoStore;
