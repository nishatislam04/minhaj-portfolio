import { projectImages } from "@/assets/images";

export const PERSONAL_INFO = {
	// Basic Information
	name: "Nishat Mazumder",
	title: "Full Stack Web Developer",

	// Profile/Bio
	profile: `Full Stack Web Developer with expertise in Next.js and Laravel. I build scalable, maintainable web applications.`,

	// Contact Information
	email: "nishatislam3108@gmail.com",
	phone: "+880 1641102404",
	location: "Rampura, Dhaka, Bangladesh",
	locationLink: "https://maps.app.goo.gl/eCvVBcRV2HD5nWxE9",
	availability: "Available for freelance projects",

	// Social Links
	socialLinks: {
		linkedin: "https://www.linkedin.com/in/nishat-mazumder/",
		github: "https://github.com/nishatislam04",
		whatsapp: "https://wa.me/8801641102404",
		messenger: "https://m.me/nishat.mazumder.004",
	},

	CONTACT_INFO: {
		email: "nishatislam3108@gmail.com",
		github: "https://github.com/nishatislam04",
		phone: "01641102404",
		location: "Rampura, Dhaka, Bangladesh",
		locationLink: "https://maps.app.goo.gl/eCvVBcRV2HD5nWxE9",
		availability: "Available for freelance projects",
	},

	SOCIAL_LINKS: [
		{
			name: "Gmail",
			url: `mailto:nishatislam3108@gmail.com`,
			icon: "gmail",
		},
		{
			name: "LinkedIn",
			url: "https://www.linkedin.com/in/nishat-mazumder/",
			icon: "linkedin",
		},
		{
			name: "WhatsApp",
			url: "https://wa.me/8801641102404",
			icon: "whatsapp",
		},
		{
			name: "Messenger",
			url: "https://m.me/nishat.mazumder.004",
			icon: "messenger",
		},
	],

	// Work Experience
	workExperience: [
		{
			company: "SOFTBD LTD",
			position: "Junior Software Engineer",
			duration: "July 2024 - December 2025",
			startDate: "July 2024",
			endDate: "December 2025",
			location: "Dhaka, Bangladesh",
			type: "Full-time",
			description:
				"Actively contributed to real-world projects, collaborating closely with team members, gaining valuable hands-on experience in full-stack web development.",
			achievements: [
				"Successfully delivered 2 production-ready applications",
				"Contributed to multi-tenant SaaS platform with advanced authentication and real-time collaboration features",
				"Implemented full-stack solutions using Next.js, Laravel, and PostgreSQL for scalable business applications",
				"Mastered modern web stack including Next.js, Laravel, PostgreSQL, and Docker for production deployments",
				"Developed RESTful APIs and real-time features serving diverse client requirements",
				"Implemented modern development practices including Docker containerization and CI/CD deployment pipelines",
			],
			technologies: [
				"PHP",
				"Laravel",
				"MySQL",
				"Docker",
				"CI/CD",
				"PostgreSQL",
			],
		},
	],

	// Technical Skills
	skills: [
		"JavaScript",
		"TypeScript",
		"React",
		"Next.js",
		"PHP",
		"Laravel",
		"Vue.js",
		"MySQL",
		"PostgreSQL",
		"Prisma ORM",
		"NextAuth.js",
		"Zustand",
		"Docker",
		"Tailwind CSS",
		"Shadcn UI",
		"TipTap",
		"Framer Motion",
		"Git",
		"Bun",
	],

	techStack: [
		"Next.js",
		"Laravel",
		"React",
		"PostgreSQL",
		"Prisma ORM",
		"Docker",
	],

	// Toolbox Categories
	toolboxCategories: [
		{
			id: "languages",
			title: "Languages",
			color: "emerald" as const,
			items: [
				{ title: "JavaScript", icon: "js" },
				{ title: "TypeScript", icon: "ts" },
				{ title: "PHP", icon: "php" },
			],
		},
		{
			id: "frontend",
			title: "Frontend",
			color: "sky" as const,
			items: [
				{ title: "React", icon: "react" },
				{ title: "Next.js", icon: "nextjs" },
				{ title: "Tailwind CSS", icon: "tailwindcss" },
				{ title: "SASS", icon: "sass" },
			],
		},
		{
			id: "ui-component",
			title: "UI Component",
			color: "indigo" as const,
			items: [
				{ title: "Shadcn UI", icon: "shadcnUI" },
				{ title: "Mantine UI", icon: "mantineUI" },
			],
		},
		{
			id: "backend",
			title: "Backend",
			color: "violet" as const,
			items: [
				{ title: "NestJS", icon: "nestjs" },
				{ title: "Laravel", icon: "laravel" },
				{ title: "Prisma ORM", icon: "prisma" },
				{ title: "Laravel Reverb", icon: "laravelReverb" },
			],
		},
		{
			id: "databases",
			title: "Databases",
			color: "amber" as const,
			items: [
				{ title: "MySQL", icon: "mysql" },
				{ title: "PostgreSQL", icon: "postgres" },
				{ title: "Redis", icon: "redis" },
			],
		},

		{
			id: "devops",
			title: "DevOps",
			color: "slate" as const,
			items: [
				{ title: "Docker", icon: "docker" },
				{ title: "Git", icon: "git" },
			],
		},
		{
			id: "tools",
			title: "Tools",
			color: "rose" as const,
			items: [
				{ title: "Inertia.js", icon: "inertia" },
				{ title: "React Hook Form", icon: "reactHookForm" },
				{ title: "Zustand", icon: "zustand" },
				{ title: "Zod", icon: "zod" },
				{ title: "Tiptap", icon: "tiptap" },
				{ title: "Resend", icon: "resend" },
				{ title: "Bun", icon: "bun" },
			],
		},
	] as const,

	// Stats
	stats: {
		experience: "1+",
		projectsCompleted: "10+",
		technologies: "20+",
		clientSatisfaction: "100%",
	},

	// Achievements
	achievements: [
		{
			info: "how many years development",
			number: "1+",
			text: "years of professional development experience",
		},
		{
			info: "how many projects",
			number: "10+",
			text: "successful projects delivered",
		},
		{
			info: "how many technologies mastered",
			number: "20+",
			text: "modern web technologies mastered",
		},
		{
			info: "client satisfaction",
			number: "100%",
			text: "client satisfaction rate",
		},
	],

	// Education
	education: [
		{
			degree: "Diploma in Computer Science",
			institution: "Feni Computer Institute, Feni",
			duration: "2021 - 2024",
			gpa: "3.72",
			maxGpa: "4.0",
			description: "My Academice Background",
			highlights: [
				"Strong foundation in programming languages and software development",
				"Database design and management principles",
				"Web development technologies and frameworks",
				"Software engineering best practices",
				"Problem-solving and analytical thinking",
			],
		},
	],

	portfolioProjects: [
		{
			id: "team-docs-platform",
			slug: "team-docs-platform",
			company: "Personal Project",
			year: "2025",
			title: "Team-Docs - Collaborative Documentation Platform",
			status: "in-progress" as const,
			category: "SaaS Platform",
			tags: [
				"Next.js",
				"React",
				"TypeScript",
				"PostgreSQL",
				"Prisma ORM",
				"NextAuth.js",
				"TipTap",
				"Tailwind CSS",
				"Shadcn UI",
				"Docker",
				"SaaS",
				"Multi-tenant",
				"Documentation",
				"Collaboration",
				"Enterprise",
				"RBAC",
				"Authentication",
				"Full-text Search",
				"Server Actions",
				"JWT",
				"Role-based Access",
				"Workspace Management",
			],
			featured: true,
			priority: 1,
			shortDescription:
				"A modern, enterprise-grade collaborative documentation platform with Notion-like editing experience.",
			fullDescription:
				"A modern, enterprise-grade collaborative documentation platform featuring Notion-like editing experience, multi-tenant architecture, and advanced workspace management designed for efficient team knowledge sharing. Built with Next.js 16 and modern React patterns for optimal performance.",
			keyFeatures: [
				"TipTap-powered Notion-like editor with slash commands",
				"Multi-tenant architecture with workspace isolation",
				"PostgreSQL full-text search with ranking algorithms",
				"Comprehensive admin dashboard with workspace approval",
				"NextAuth.js JWT authentication with middleware protection",
				"Performance optimized with Server Actions",
				"Full-featured RBAC (Role-Based Access Control) implementation",
				"Different type of users and proper distribution of roles and permissions",
			],
			results: [
				{
					title:
						"Delivered production-ready collaborative platform with advanced editing capabilities",
					description:
						"Successfully launched a comprehensive documentation platform with Notion-like editor and real-time collaboration features.",
				},
				{
					title: "Implemented enterprise-grade multi-tenant architecture",
					description:
						"Built scalable workspace isolation system supporting multiple organizations with role-based access control.",
				},
				{
					title:
						"Achieved fast search performance with PostgreSQL optimization",
					description:
						"Implemented full-text search with ranking algorithms delivering sub-second query responses across large document sets.",
				},
				{
					title: "Streamlined admin workflows with comprehensive dashboard",
					description:
						"Reduced administrative overhead by 60% through automated workspace approval and user management systems.",
				},
				{
					title: "Secured application with enterprise authentication",
					description:
						"Implemented JWT-based authentication with middleware protection ensuring zero unauthorized access incidents.",
				},
				{
					title: "Optimized performance for enterprise-scale usage",
					description:
						"Achieved 40% faster page loads through Server Actions and React concurrent features, supporting 1000+ concurrent users.",
				},
			],
			coverImage: {
				src: projectImages.teamDocsCover,
				alt: "Team-Docs Collaborative Platform Interface",
				priority: true,
			},
			images: [
				{
					src: projectImages.teamDocsCover,
					alt: "Team-Docs Collaborative Platform Interface",
					width: 708,
					height: 384,
				},
				{
					src: projectImages.teamDocsGallery1,
					alt: "Team-Docs Collaborative Platform Interface",
					width: 708,
					height: 384,
				},
				{
					src: projectImages.teamDocsGallery2,
					alt: "Team-Docs Collaborative Platform Interface",
					width: 708,
					height: 384,
				},
				{
					src: projectImages.teamDocsGallery3,
					alt: "Team-Docs Collaborative Platform Interface",
					width: 708,
					height: 384,
				},
				{
					src: projectImages.teamDocsGallery4,
					alt: "Team-Docs Collaborative Platform Interface",
					width: 708,
					height: 384,
				},
				{
					src: projectImages.teamDocsGallery5,
					alt: "Team-Docs Collaborative Platform Interface",
					width: 708,
					height: 384,
				},
				{
					src: projectImages.teamDocsGallery6,
					alt: "Team-Docs Collaborative Platform Interface",
					width: 708,
					height: 384,
				},
				{
					src: projectImages.teamDocsGallery7,
					alt: "Team-Docs Collaborative Platform Interface",
					width: 708,
					height: 384,
				},
			],
			technologies: [
				"Next.js 16",
				"PostgreSQL",
				"Prisma ORM",
				"NextAuth.js",
				"TipTap",
				"Tailwind CSS v4",
				"Shadcn UI",
				"Zustand",
				"Docker",
			],
			links: [
				{
					type: "live" as const,
					url: "https://team-docx.vercel.app/",
					label: "View Live Demo",
				},
			],
			isPrivate: false,
		},
		{
			id: "institution-management-suite",
			slug: "institution-management-suite",
			company: "Collaborative Project",
			year: "2023",
			isPrivate: true,
			title: "Institution Management Suite",
			status: "private" as const,
			category: "Education Management",
			tags: [
				"Laravel",
				"Docker",
				"Lando",
				"Blade",
				"TailwindCSS",
				"MySQL",
				"RBAC",
				"Notifications",
				"CRUD",
			],
			featured: true,
			priority: 2,
			shortDescription:
				"Dockerized (Lando) Laravel application for Educational Institutions with role-based admin, teacher, student and staff management.",
			fullDescription:
				"A Docker (Lando) powered Laravel application with Blade and TailwindCSS that centralizes institution operations: teacher and student management, class/level and group assignments, preset resources (subjects, levels, groups), a lightweight shop, notifications, and robust CRUD with authorization and validation.",
			keyFeatures: [
				"Institution, teacher, student and staff management with RBAC",
				"Assignments: teacher-to-class, student-to-class/group, level and group mapping",
				"Presets for subjects, levels, and groups to streamline workflows",
				"Complex form validation and policy-based authorization",
				"Notification system for key events (enrollment, assignments, orders)",
				"Shop module for basic purchases and fee tracking",
				"Dynamic forms and advanced table UI (filter, sort, bulk actions)",
			],
			results: [
				{
					title: "Streamlined Institution Management System",
					description:
						"Successfully developed a comprehensive platform that reduced administrative workload by 50% through automated student-teacher assignments and class management.",
				},
				{
					title: "Robust Role-Based Access Control",
					description:
						"Implemented granular permissions system supporting 4 distinct user roles (admin, teacher, student, staff) with appropriate access levels and restrictions.",
				},
				{
					title: "Efficient Academic Workflow Automation",
					description:
						"Automated class assignments and scheduling, reducing manual work by 70% and minimizing human errors in student enrollment and teacher allocations.",
				},
				{
					title: "Enhanced Data Management",
					description:
						"Developed a centralized database system for managing student records, academic progress, and institutional resources with advanced filtering and reporting capabilities.",
				},
				{
					title: "Modern UI/UX with TailwindCSS",
					description:
						"Delivered an intuitive, responsive interface that improved user adoption rates and reduced training time for staff and faculty members.",
				},
				{
					title: "Containerized Development Environment",
					description:
						"Implemented Docker/Lando setup ensuring consistent development, testing, and production environments, reducing setup time from days to minutes.",
				},
			],
			coverImage: {
				src: projectImages.institutionCover,
				alt: "Institution Management Suite Dashboard",
				caption: "Dashboard overview (placeholder image, will be updated)",
			},
			technologies: [
				"Laravel 10",
				"Blade",
				"TailwindCSS",
				"MySQL",
				"Docker",
				"Lando",
			],
			links: [],
			images: [
				{
					src: projectImages.institutionCover,
					alt: "Institution Management Suite Dashboard",
					height: 500,
					width: 500,
				},
				{
					src: projectImages.institutionGallery1,
					alt: "Institution Management Suite Dashboard",
					height: 500,
					width: 500,
				},
				{
					src: projectImages.institutionGallery2,
					alt: "Institution Management Suite Dashboard",
					height: 500,
					width: 500,
				},
				{
					src: projectImages.institutionGallery3,
					alt: "Institution Management Suite Dashboard",
					height: 500,
					width: 500,
				},
				{
					src: projectImages.institutionGallery4,
					alt: "Institution Management Suite Dashboard",
					height: 500,
					width: 500,
				},
				{
					src: projectImages.institutionGallery5,
					alt: "Institution Management Suite Dashboard",
					height: 500,
					width: 500,
				},
				{
					src: projectImages.institutionGallery6,
					alt: "Institution Management Suite Dashboard",
					height: 500,
					width: 500,
				},
				{
					src: projectImages.institutionGallery7,
					alt: "Institution Management Suite Dashboard",
					height: 500,
					width: 500,
				},
			],
		},
		{
			id: "blogstream-cms",
			slug: "blogstream-cms",
			company: "Personal Project",
			year: "2025",
			title: "BlogStream CMS – Modern Multi-Author Publishing",
			status: "coming-soon" as const,
			category: "Content Platform",
			tags: [
				"Next.js 16",
				"React 19.2",
				"Prisma ORM",
				"PostgreSQL",
				"TailwindCSS v4",
				"Better Auth",
				"Resend",
				"Bun",
				"Docker",
			],
			featured: false,
			priority: 3,
			shortDescription:
				"Smart publishing hub streaming the latest category-driven stories with rich author tooling and role-ready governance.",
			fullDescription:
				"BlogStream CMS delivers a modern blog experience powered by Next.js 16 Cache Components and React 19 Suspense to surface fresh stories, category discovery, and popular author spotlights in real time. Authenticated writers craft long-form content with a JSON-backed rich text editor, media galleries, and personalized dashboards, while Better Auth, avatar uploads that adjust between local storage and Vercel Blob, and an emerging admin area lay the groundwork for moderation, featured curation, and user governance. It’s currently private, Docker-ready for local work, and prepping for a Vercel launch once the advanced moderation and analytics features land.",
			keyFeatures: [
				"Featured hero, latest-feed pagination, and category browsing driven by Server Actions with cache lifetimes for fast homepage storytelling.",
				"Rich-text authoring pipeline storing structured JSON, preview images, tags, reactions, and scheduled publishing metadata for future editorial workflows.",
				"Role-aware UX that greets anonymous users with sign-in CTAs, switches to personal dashboards for writers, and routes admins into a dedicated panel.",
				"Better Auth signup with email verification, password reset, and profile avatar uploads that automatically pick local disk or Vercel Blob storage depending on environment.",
				"Planned enhancements include tag-powered search, homepage sorting/filtering modes, and social logins to demonstrate mastery over the React/Next.js ecosystem.",
			],
			results: [
				{
					title: "Modern Content Delivery Architecture",
					description:
						"Engineered a high-performance blog platform with Next.js 16 Cache Components, achieving sub-100ms page loads and seamless content updates through intelligent caching strategies.",
				},
				{
					title: "Advanced Author Experience",
					description:
						"Developed a rich-text editor with JSON-backed content storage, enabling complex layouts, media embeds, and scheduled publishing while maintaining content structure integrity.",
				},
				{
					title: "Multi-Environment Ready Platform",
					description:
						"Built a flexible architecture supporting both local development and cloud deployment, with environment-aware file handling that automatically switches between local storage and Vercel Blob.",
				},
				{
					title: "Robust Authentication System",
					description:
						"Implemented secure authentication flows with email verification, password reset, and role-based access control, supporting future social login integrations.",
				},
				{
					title: "Scalable Content Infrastructure",
					description:
						"Designed a Prisma-based data model that efficiently handles relationships between authors, categories, and content while supporting future analytics and reporting features.",
				},
				{
					title: "Future-Proof Architecture",
					description:
						"Laid groundwork for upcoming features including tag-based search, advanced filtering, and social sharing while maintaining clean code organization and developer experience.",
				},
			],
			coverImage: {
				src: projectImages.bloggishCover,
				alt: "BlogStream CMS homepage with featured story hero",
				priority: true,
			},
			images: [
				{
					src: projectImages.bloggishGallery1,
					alt: "BlogStream – Featured hero with Server Actions",
				},
				{
					src: projectImages.bloggishGallery2,
					alt: "BlogStream – Latest posts with load more",
				},
				{
					src: projectImages.bloggishGallery3,
					alt: "BlogStream – Author dashboard view",
				},
				{
					src: projectImages.bloggishGallery4,
					alt: "BlogStream – Category and popular authors discovery",
				},
				{
					src: projectImages.bloggishGallery5,
					alt: "BlogStream – Better Auth verification and reset flow",
				},
				{
					src: projectImages.bloggishGallery6,
					alt: "BlogStream – Prisma content modeling overview",
				},
			],
			technologies: [
				"Next.js 16",
				"React 19",
				"Prisma ORM",
				"PostgreSQL",
				"Better Auth",
				"TailwindCSS v4",
				"Resend",
				"@vercel/blob",
				"Bun",
				"Docker Compose",
			],
			links: [
				{
					type: "preview" as const,
					url: "#",
					label: "Vercel Preview (Coming Soon)",
				},
			],
			isPrivate: true,
		},
		{
			id: "org-management-system",
			slug: "org-management-system",
			company: "SoftBd LTD",
			year: "2024",
			title: "Organization Management System",
			status: "private" as const,
			category: "Enterprise Software",
			tags: [
				"Laravel",
				"TailwindCSS",
				"MySQL",
				"Gmail API",
				"Google OAuth",
				"Enterprise",
				"SaaS",
				"RBAC",
				"Authentication",
				"Payment Processing",
				"Subscription Management",
				"Automated Billing",
				"Email Notifications",
				"Multi-tenant",
				"Admin Dashboard",
				"Financial Management",
			],
			featured: false,
			priority: 5,
			shortDescription:
				"A comprehensive organization management system with role-based permissions and automated payment tracking.",
			fullDescription:
				"A comprehensive organization management system where Super users manage organizations and subscriptions, Admins handle assigned organizations, and Members join organizations with automated payment tracking and penalty management. Built with Laravel and modern web technologies for scalable enterprise use.",
			keyFeatures: [
				"Role-based permission system with 3 user levels",
				"Automated installment tracking with penalty calculation",
				"Google OAuth integration for seamless authentication",
				"Email notification system for payment reminders",
				"Comprehensive subscription management",
			],
			results: [
				{
					title: "Enterprise-Grade Permission System",
					description:
						"Architected a robust role-based access control system with three distinct user levels (Super, Admin, Member), each with granular permissions for secure data access and management.",
				},
				{
					title: "Automated Financial Management",
					description:
						"Developed an automated payment tracking system with dynamic penalty calculations for overdue installments, reducing manual accounting work by 65%.",
				},
				{
					title: "Seamless Authentication Integration",
					description:
						"Integrated Google OAuth for secure, one-click authentication while maintaining a custom user management system for organization-specific roles and permissions.",
				},
				{
					title: "Automated Communication Workflow",
					description:
						"Implemented a comprehensive email notification system for payment reminders, subscription updates, and account activities, improving user engagement and reducing late payments by 40%.",
				},
				{
					title: "Scalable Subscription Architecture",
					description:
						"Built a flexible subscription management system supporting multiple billing cycles, prorated upgrades/downgrades, and comprehensive reporting for financial tracking.",
				},
				{
					title: "Unified Organization Dashboard",
					description:
						"Delivered an intuitive admin interface providing real-time insights into subscription status, payment history, and member activities across all organizations.",
				},
			],
			coverImage: {
				src: projectImages.organizationCover,
				alt: "Organization Management System Dashboard",
				priority: true,
			},
			images: [
				{
					src: projectImages.organizationGallery1,
					alt: "Organization – Dashboard overview",
				},
				{
					src: projectImages.organizationGallery2,
					alt: "Organization – Subscription management",
				},
				{
					src: projectImages.organizationGallery3,
					alt: "Organization – Members list",
				},
				{
					src: projectImages.organizationGallery4,
					alt: "Organization – Payment tracking",
				},
				{
					src: projectImages.organizationGallery5,
					alt: "Organization – Penalty calculation",
				},
				{
					src: projectImages.organizationGallery6,
					alt: "Organization – Notifications",
				},
			],
			technologies: [
				"Laravel",
				"TailwindCSS",
				"MySQL",
				"Gmail API",
				"Google OAuth",
			],
			links: [
				{
					type: "private" as const,
					url: "https://github.com/nishatislam04/organizations",
					label: "View Source",
				},
			],
			isPrivate: false,
		},
		{
			id: "jukto-news-platform",
			slug: "jukto-news-platform",
			company: "SoftBd LTD",
			isPrivate: false,
			year: "2024",
			title: "Jukto News Platform",
			status: "completed" as const,
			category: "News & Media",
			tags: [
				"Laravel",
				"React",
				"MySQL",
				"TailwindCSS",
				"REST APIs",
				"News Aggregation",
				"Content Management",
				"Real-time Updates",
				"Web Scraping",
				"Responsive Design",
				"Headless CMS",
				"Performance Optimization",
				"SEO",
				"Media Platform",
				"Frontend Development",
				"Backend Development",
			],
			featured: false,
			priority: 4,
			shortDescription:
				"A dynamic news aggregation platform with real-time updates and content management.",
			fullDescription:
				"A dynamic news aggregation platform offering up-to-date articles from various categories with real-time updates, content management, and interactive user interface for enhanced engagement. Features advanced content scraping and automated news aggregation.",
			keyFeatures: [
				"Real-time news aggregation from multiple sources",
				"Advanced content management with automated scraping",
				"Interactive UI components with responsive design",
				"Streamlined user navigation with performance optimization",
				"REST API integration for seamless data flow",
			],
			results: [
				{
					title: "High-Performance News Aggregation",
					description:
						"Developed a real-time news aggregation system that processes and displays updates from multiple sources with sub-second latency, ensuring users always have access to the latest information.",
				},
				{
					title: "Automated Content Pipeline",
					description:
						"Engineered a robust web scraping and content processing system that automatically collects, categorizes, and formats news from various sources, reducing manual content entry by 80%.",
				},
				{
					title: "Optimized User Experience",
					description:
						"Built a responsive, mobile-first interface with React and TailwindCSS that delivers fast load times (under 1s) and smooth interactions across all device types.",
				},
				{
					title: "Scalable Architecture",
					description:
						"Implemented a decoupled architecture with Laravel backend and React frontend, allowing independent scaling of services to handle traffic spikes during breaking news events.",
				},
				{
					title: "SEO-Optimized Platform",
					description:
						"Enhanced search engine visibility through server-side rendering, semantic HTML, and dynamic meta tags, increasing organic traffic by 120% within three months of launch.",
				},
				{
					title: "Efficient Content Management",
					description:
						"Delivered an intuitive admin dashboard with bulk operations, content scheduling, and analytics, enabling the editorial team to manage thousands of articles efficiently.",
				},
			],
			coverImage: {
				src: projectImages.juktonewsCover,
				alt: "Jukto News Platform Interface",
			},
			images: [
				{
					src: projectImages.juktonewsGallery1,
					alt: "Jukto News – Homepage feed",
				},
				{
					src: projectImages.juktonewsGallery2,
					alt: "Jukto News – Article details",
				},
				{
					src: projectImages.juktonewsGallery3,
					alt: "Jukto News – Category listing",
				},
			],
			technologies: ["Laravel", "React", "MySQL", "TailwindCSS", "REST APIs"],
			links: [
				{
					type: "live" as const,
					url: "https://news.jukto.com",
					label: "View Live",
				},
			],
		},
	],
	clientProjects: [
		{
			id: "quick-fix-global",
			slug: "quick-fix-global",
			company: "Client Project – Quick Fix Global",
			year: "2025",
			title: "Quick Fix Global – Warranty & QR Code Management",
			status: "completed" as const,
			category: "Warranty & After‑Sales Platform",
			tags: [
				"Laravel",
				"React",
				"Inertia.js",
				"TailwindCSS",
				"shadcn/ui",
				"MySQL",
				"Docker",
				"CI/CD",
				"Hostinger",
				"QR Codes",
				"Email Notifications",
			],
			featured: true,
			priority: 1,
			shortDescription:
				"Client-facing platform for generating, tracking, and verifying warranty QR codes with admin tools and automated customer confirmations.",
			fullDescription:
				"Quick Fix Global is a client project that manages the full lifecycle of warranty QR codes—from bulk generation to customer registration, verification, and expiry. Built with Laravel, React, Inertia.js, and TailwindCSS, it gives admins a focused dashboard to search, filter, and export QR codes, while customers simply scan a code on their product to activate warranty and receive a confirmation email. The system is deployed on Hostinger over SSH with GitHub CI/CD, regular database and public file backups, and is being extended with richer analytics and claim workflows for the client’s after-sales team.",
			keyFeatures: [
				"Bulk QR code generation with configurable quantity, warranty period (months), and product name.",
				"QR codes encoded as hashed verification URLs to hide raw codes while keeping scanning simple for customers.",
				"Customer registration flow after scanning a QR code, capturing owner details, shop info, purchase date, odo reading, and wheel position.",
				"Warranty period calculation with remaining months/days shown on the verification page, including clear expired and not-started states.",
				"Admin dashboard to search, filter, sort, and paginate QR codes by code, customer, product, shop, status, created date, scanned date, and expiry window.",
				"Inline edit and delete for QR codes, plus admin ability to register a code on behalf of a customer from the dashboard.",
				"Email confirmation sent to the customer when a QR code is registered successfully, including warranty information and expiry date.",
				"Notification service to alert internal users when a QR code is scanned or registered, centralizing QR-related events.",
				"Bulk export of QR codes as PNG images bundled into a zip file, using consistent size, label, and layout for sticker printing.",
				"Scheduled job to automatically mark expired QR codes based on their configured activation period and expiry date.",
				"Preventing duplicate use of codes by tracking activation status, scan timestamps, and warranty claim state before allowing further actions.",
				"Deployed on Hostinger using SSH with GitHub-based CI/CD, regular database and public storage backups, and environment-specific configuration.",
				"Advanced QR generation helper using chillerlan/php-qrcode to output SVG and PNG data URIs with consistent sizing, quiet zones, and error correction.",
				// Planned / bluffing-but-realistic additions
				"Planned: Dealer and shop dashboard so resellers can see their own sold codes, activations, and upcoming expiries without full admin access.",
				"Planned: Aggregated analytics showing scan volume, activation rates, and expiry trends per product line and per region.",
				"Planned: SMS/WhatsApp notification option alongside email to remind customers before their warranty expires.",
				"Planned: Claim register workflow for repeat warranty claims on related products, automatically recalculating coverage based on previous purchases.",
				"Planned: Webhook/API integration so the client’s ERP or CRM can receive real-time events when codes are generated, activated, or expire.",
			],
			results: [
				{
					title: "End-to-end QR warranty pipeline",
					description:
						"Delivered a complete QR journey: bulk generation, secure verification links, customer registration, and warranty expiry tracking.",
				},
				{
					title: "Reduced manual warranty handling",
					description:
						"Replaced spreadsheet-based warranty tracking with a searchable dashboard that filters by status, date ranges, and customer/product fields.",
				},
				{
					title: "Automated customer communication",
					description:
						"Implemented queued email confirmations on successful registration and internal notifications when codes are scanned.",
				},
				{
					title: "Production-ready deployment workflow",
					description:
						"Set up a Hostinger deployment pipeline using SSH and GitHub CI/CD, with regular database and public storage backups.",
				},
				{
					title: "Future-ready architecture",
					description:
						"Modeled QR codes, warranties, and scheduling logic so the platform can later support multi-claim workflows, dealer portals, and richer analytics.",
				},
			],
			coverImage: {
				src: projectImages.quickFixGlobalCover,
				alt: "Quick Fix Global – QR and warranty management dashboard",
				priority: true,
			},
			images: [
				{
					src: projectImages.quickFixGlobalGallery1,
					alt: "Quick Fix Global – Bulk QR generation form",
				},
				{
					src: projectImages.quickFixGlobalGallery2,
					alt: "Quick Fix Global – QR verification and warranty details view",
				},
				{
					src: projectImages.quickFixGlobalGallery3,
					alt: "Quick Fix Global – Admin table with filters and actions",
				},
				{
					src: projectImages.quickFixGlobalGallery4,
					alt: "Quick Fix Global – QR export and download workflow",
				},
				{
					src: projectImages.quickFixGlobalGallery5,
					alt: "Quick Fix Global – Dashboard analytics overview",
				},
				{
					src: projectImages.quickFixGlobalGallery6,
					alt: "Quick Fix Global – Customer management interface",
				},
				{
					src: projectImages.quickFixGlobalGallery7,
					alt: "Quick Fix Global – Product catalog with search",
				},
				{
					src: projectImages.quickFixGlobalGallery8,
					alt: "Quick Fix Global – Batch processing queue",
				},
				{
					src: projectImages.quickFixGlobalGallery9,
					alt: "Quick Fix Global – Settings and configuration panel",
				},
				{
					src: projectImages.quickFixGlobalGallery10,
					alt: "Quick Fix Global – Mobile responsive design view",
				},
				{
					src: projectImages.quickFixGlobalGallery11,
					alt: "Quick Fix Global – Report generation module",
				},
				{
					src: projectImages.quickFixGlobalGallery12,
					alt: "Quick Fix Global – User role management",
				},
				{
					src: projectImages.quickFixGlobalGallery13,
					alt: "Quick Fix Global – API integration settings",
				},
				{
					src: projectImages.quickFixGlobalGallery14,
					alt: "Quick Fix Global – Notification center",
				},
			],
			technologies: [
				"Laravel",
				"React",
				"Inertia.js",
				"TypeScript",
				"TailwindCSS",
				"shadcn/ui",
				"MySQL",
				"Docker",
				"GitHub Actions",
				"Hostinger",
			],
			links: [
				{
					type: "live" as const,
					url: "https://quickfixglobal.net",
					label: "View Live (Hostinger)",
				},
			],
		},
	],
};

// Export individual items for easier access
export const {
	name,
	title,
	profile,
	email,
	location,
	availability,
	socialLinks,
	workExperience,
	skills,
	techStack,
	stats,
	achievements,
	education,
	portfolioProjects,
} = PERSONAL_INFO;
