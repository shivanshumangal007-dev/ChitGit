import {
	ArrowDown,
	ArrowRight,
	BookOpenText,
	Bot,
	Code2,
	GitBranch,
	Layers3,
	MessageSquareText,
	SearchCode,
	Sparkles,
	Sun,
	UploadCloud,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

const Reveal = ({
	children,
	className = "",
	delay = 0,
}: {
	children: ReactNode;
	className?: string;
	delay?: number;
}) => {
	const ref = useRef<HTMLDivElement>(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const element = ref.current;
		if (!element) return;
		if (!("IntersectionObserver" in window)) {
			setVisible(true);
			return;
		}

		const observer = new IntersectionObserver(
			([entry]) => setVisible(entry.isIntersecting),
			{ threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
		);
		observer.observe(element);
		return () => observer.disconnect();
	}, []);

	return (
		<div
			ref={ref}
			className={`reveal ${visible ? "is-visible" : ""} ${className}`}
			style={{ transitionDelay: `${delay}ms` }}
		>
			{children}
		</div>
	);
};

const features = [
	{
		icon: SearchCode,
		title: "Find the code that matters",
		text:
			"Semantic search follows intent across files, functions, and repository structure so you can skip the scavenger hunt.",
	},
	{
		icon: MessageSquareText,
		title: "Ask in plain English",
		text:
			"Ask how a flow works, where a feature lives, or what a service depends on. ChitGit responds in a familiar conversation.",
	},
	{
		icon: BookOpenText,
		title: "Answers grounded in your repo",
		text:
			"Responses are built from the repository context, with relevant files and implementation details kept in view.",
	},
	{
		icon: Layers3,
		title: "Keep every project in reach",
		text:
			"Create a workspace for each GitHub repository and return to its conversations whenever you need a refresher.",
	},
];

const steps = [
	{
		number: "01",
		icon: GitBranch,
		title: "Bring a repository",
		text:
			"Paste a public GitHub repository URL to start building its code index.",
	},
	{
		number: "02",
		icon: Code2,
		title: "Let ChitGit map the code",
		text:
			"Files are processed into searchable context, so related implementation details are easier to find.",
	},
	{
		number: "03",
		icon: Bot,
		title: "Ask, understand, move forward",
		text:
			"Start a repo-aware conversation and get a focused explanation based on the project you brought in.",
	},
];

const ProductPage = () => (
	<div className='min-h-screen overflow-hidden bg-[#080808] text-white'>
		<header className='relative z-30 animate-fade-down px-4 pt-4 sm:px-8 sm:pt-5'>
			<div className='mx-auto flex h-[68px] max-w-[1280px] items-center justify-between rounded-full border border-white/[0.09] bg-[#1b1b1b] px-4 shadow-[0_12px_45px_rgba(0,0,0,0.28)] sm:h-[78px] sm:px-6 lg:px-8'>
				<Link
					to='/'
					className='flex items-center gap-2.5'
					aria-label='ChitGit home'
				>
					<span className='flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-lg shadow-[#6d4aff]/20'>
						<img
							src='/icon.svg'
							alt='ChitGit logo'
							width={40}
							height={40}
						/>
					</span>
					<span className='text-[19px] font-semibold tracking-[-0.045em] text-white'>
						ChitGit
					</span>
				</Link>

				<div className='flex items-center gap-2 sm:gap-5'>
					<span className='hidden text-[#bdbdbd] sm:inline-flex'>
						<Sun
							className='h-5 w-5'
							strokeWidth={1.8}
						/>
					</span>
					<Link
						to='/login'
						className='rounded-full px-2 py-2 text-[13px] font-medium text-white transition hover:text-[#c1b5ff] sm:px-3 sm:text-[15px]'
					>
						Login
					</Link>
					<Link
						to='/register'
						className='inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#171717] px-4 py-2.5 text-[12px] font-medium text-white transition hover:border-white/40 hover:bg-[#242424] sm:px-6 sm:py-3 sm:text-[14px]'
					>
						Sign up
					</Link>
				</div>
			</div>
		</header>

		<main>
			<section className='relative mx-auto flex max-w-[1320px] flex-col items-center px-5 pb-16 pt-16 text-center sm:px-8 sm:pt-20 lg:px-12 lg:pt-24'>
				<div className='pointer-events-none absolute left-1/2 top-0 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-[#4f36b8]/[0.13] blur-[130px]' />
				<div className='relative z-10 flex flex-col items-center'>
					<div className='hero-enter hero-delay-1 mb-7 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 text-[11px] font-medium tracking-[0.04em] text-[#c8c1d8] sm:text-xs'>
						<Sparkles className='h-3.5 w-3.5 text-[#7354ef]' />A thoughtful AI
						companion for your code
					</div>
					<h1 className='hero-enter hero-delay-2 max-w-[1120px] text-[clamp(3rem,8.6vw,7.2rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-white'>
						Understand any repository
						<span className='block'>
							with <span className='text-[#a993ff]'>ChitGit.</span>
						</span>
					</h1>
					<p className='hero-enter hero-delay-3 mt-6 max-w-[660px] text-[15px] leading-7 text-[#a5a1ad] sm:text-[17px] sm:leading-8'>
						Bring your GitHub codebase into focus. Ask how it works, find where
						features live, and get clear answers grounded in your project.
					</p>
					<div className='hero-enter hero-delay-4 mt-8 flex flex-col items-center gap-3 sm:flex-row'>
						<Link
							to='/register'
							className='inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/20 bg-[#171717] px-7 text-sm font-medium text-white transition hover:border-white/40 hover:bg-[#242424]'
						>
							Get started <ArrowRight className='h-4 w-4' />
						</Link>
						<a
							href='#how-it-works'
							className='inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-6 text-sm font-medium text-[#c2bdca] transition hover:text-white'
						>
							Explore the product <ArrowDown className='h-4 w-4' />
						</a>
					</div>
					<div className='mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#77737d]'>
						<span className='flex items-center gap-2'>
							<span className='h-1.5 w-1.5 rounded-full bg-[#9c83ff]' />
							Made for real repositories
						</span>
						<span className='flex items-center gap-2'>
							<span className='h-1.5 w-1.5 rounded-full bg-[#9c83ff]' />
							Ask questions in plain English
						</span>
					</div>
				</div>

				<div className='hero-enter hero-delay-5 relative z-10 mt-16 w-full max-w-[1220px] sm:mt-20 lg:mt-24'>
					<div className='relative rounded-[26px] border border-[#383838] bg-[#202020] p-2.5 shadow-[0_35px_100px_-45px_rgba(100,80,180,0.32)] sm:rounded-[34px] sm:p-3'>
						<div className='relative flex aspect-[1.75] min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-[19px] border border-dashed border-[#48434f] bg-[radial-gradient(ellipse_at_50%_45%,#202020_0%,#171717_54%,#121212_100%)] sm:rounded-[26px] sm:min-h-[440px]'>
							<div
								className='absolute inset-0 opacity-30'
								style={{
									backgroundImage: "radial-gradient(#716a7c 0.65px, transparent 0.65px)",
									backgroundSize: "20px 20px",
								}}
							/>
							<div className='relative flex flex-col items-center px-5 text-center'>
								<div className='mb-4 flex h-14 w-14 items-center justify-center rounded-[18px] border border-white/10 bg-white/[0.06] text-[#a993ff] shadow-[0_8px_30px_rgba(0,0,0,0.25)]'>
									<UploadCloud
										className='h-6 w-6'
										strokeWidth={1.6}
									/>
								</div>
								<p className='text-sm font-semibold text-[#dedbe5]'>
									Your product image goes here
								</p>
								<p className='mt-1.5 max-w-[260px] text-xs leading-5 text-[#87818f]'>
									A screenshot or product visual can be added to this space later.
								</p>
							</div>
							<div className='absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#252525]/85 px-3 py-1.5 text-[10px] font-medium text-[#b8b2bf] shadow-sm backdrop-blur sm:bottom-5 sm:left-5 sm:text-[11px]'>
								<span className='h-1.5 w-1.5 rounded-full bg-emerald-400' /> Repository
								ready
							</div>
							<div className='absolute right-4 top-4 rounded-full border border-white/10 bg-[#252525]/85 px-3 py-1.5 text-[10px] font-semibold text-[#c4b6ff] shadow-sm backdrop-blur sm:right-5 sm:top-5 sm:text-[11px]'>
								AI-powered code chat
							</div>
						</div>
					</div>
				</div>
			</section>

			<section
				id='features'
				className='scroll-mt-24 border-y border-white/[0.07] bg-[#0d0d0d] py-20 sm:py-24'
			>
				<div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-12'>
					<Reveal className='mx-auto max-w-2xl text-center'>
						<p className='text-[11px] font-bold uppercase tracking-[0.2em] text-[#8065e9]'>
							A better way into the code
						</p>
						<h2 className='mt-4 text-3xl font-semibold tracking-[-0.055em] text-white sm:text-[44px] sm:leading-[1.1]'>
							Make the whole repository
							<br className='hidden sm:block' /> easier to understand.
						</h2>
						<p className='mx-auto mt-4 max-w-xl text-sm leading-7 text-[#97939e] sm:text-base'>
							Less time tracing files from scratch. More time understanding the
							decisions, connections, and details behind your project.
						</p>
					</Reveal>
					<div className='mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4'>
						{features.map(({ icon: Icon, title, text }, index) => (
							<Reveal
								key={title}
								delay={index * 90}
							>
								<article className='group rounded-[22px] border border-white/[0.09] bg-[#171717] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#6851af]/70 hover:shadow-[0_20px_50px_-32px_rgba(81,60,130,0.6)] sm:p-6'>
									<div
										className={`flex h-11 w-11 items-center justify-center rounded-[14px] ${index % 2 === 0 ? "bg-[#f0ebff] text-[#7558e8]" : "bg-[#fff0f7] text-[#c55a9e]"}`}
									>
										<Icon
											className='h-[19px] w-[19px]'
											strokeWidth={1.8}
										/>
									</div>
									<h3 className='mt-5 text-[15px] font-semibold tracking-[-0.025em] text-[#f0edf5]'>
										{title}
									</h3>
									<p className='mt-2 text-[13px] leading-[1.8] text-[#9994a1]'>{text}</p>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<section
				id='how-it-works'
				className='scroll-mt-24 bg-[#080808] py-20 sm:py-24'
			>
				<div className='mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20 lg:px-12'>
					<Reveal className='max-w-md'>
						<p className='text-[11px] font-bold uppercase tracking-[0.2em] text-[#8065e9]'>
							Simple by design
						</p>
						<h2 className='mt-4 text-3xl font-semibold leading-[1.12] tracking-[-0.055em] text-white sm:text-[44px]'>
							From repository URL to “now I get it.”
						</h2>
						<p className='mt-4 text-sm leading-7 text-[#9994a1] sm:text-base'>
							Start with the code you already have. ChitGit takes care of preparing a
							searchable view, so you can get straight to your questions.
						</p>
						<Link
							to='/register'
							className='mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#6d4aff] hover:text-[#5234d1]'
						>
							Try ChitGit <ArrowRight className='h-4 w-4' />
						</Link>
					</Reveal>
					<div className='space-y-3'>
						{steps.map(({ number, icon: Icon, title, text }) => (
							<Reveal
								key={number}
								delay={Number(number) * 45}
							>
								<article className='flex gap-4 rounded-[22px] border border-white/[0.09] bg-[#151515] p-5 sm:gap-5 sm:p-6'>
									<div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#f0ebff] text-[#7558e8]'>
										<Icon
											className='h-[19px] w-[19px]'
											strokeWidth={1.8}
										/>
									</div>
									<div className='min-w-0 flex-1'>
										<div className='flex flex-wrap items-center gap-x-3 gap-y-1'>
											<span className='text-[10px] font-bold tracking-[0.15em] text-[#a48cf8]'>
												{number}
											</span>
											<h3 className='text-[15px] font-semibold tracking-[-0.025em] text-[#f0edf5]'>
												{title}
											</h3>
										</div>
										<p className='mt-2 text-[13px] leading-6 text-[#9994a1]'>{text}</p>
									</div>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<section
				id='why-chitgit'
				className='scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12'
			>
				<Reveal className='relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-white/[0.08] bg-[#1c1923] px-6 py-12 text-center sm:rounded-[38px] sm:px-12 sm:py-16'>
					<div className='pointer-events-none absolute -left-20 -top-36 h-72 w-72 rounded-full bg-[#7959f0]/40 blur-[90px]' />
					<div className='pointer-events-none absolute -bottom-44 -right-16 h-80 w-80 rounded-full bg-[#d76cae]/25 blur-[100px]' />
					<div className='relative mx-auto max-w-2xl'>
						<div className='mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-[#c5b8ff]'>
							<Sparkles className='h-5 w-5' />
						</div>
						<h2 className='mt-5 text-3xl font-semibold tracking-[-0.055em] text-white sm:text-[42px] sm:leading-[1.1]'>
							A little more clarity.
							<br className='hidden sm:block' /> A lot more momentum.
						</h2>
						<p className='mx-auto mt-4 max-w-lg text-sm leading-7 text-white/65 sm:text-base'>
							Get oriented in a new codebase, revisit a project you know, and spend
							more of your day building.
						</p>
						<Link
							to='/register'
							className='mt-7 inline-flex min-h-[49px] items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#4f39ab] transition hover:-translate-y-0.5 hover:bg-[#f4f0ff]'
						>
							Get started with ChitGit <ArrowRight className='h-4 w-4' />
						</Link>
					</div>
				</Reveal>
			</section>
		</main>

		<footer className='border-t border-white/[0.07] bg-[#080808]'>
			<div className='mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-xs text-[#8b8790] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12'>
				<Link
					to='/'
					className='flex items-center gap-2 font-semibold text-[#ddd9e5]'
				>
					<span className='flex h-7 w-7 items-center justify-center rounded-lg text-white'>
						<img src="/icon.svg" alt="ChitGit Icon" className="h-10 w-10" />
					</span>
					chitgit<span className='text-[#a993ff]'>.</span>
				</Link>
				<p>Understand the code. Keep your momentum.</p>
				<div className='flex items-center gap-5'>
					<Link
						to='/login'
						className='transition hover:text-[#6d4aff]'
					>
						Sign in
					</Link>
					<Link
						to='/register'
						className='transition hover:text-[#6d4aff]'
					>
						Get started
					</Link>
				</div>
			</div>
		</footer>
	</div>
);

export default ProductPage;
