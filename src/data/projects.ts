// Projects
export const projects = [
    {
        name: "S3 Bucket Manager",
        description: "Modern web-based file manager for AWS S3 buckets with instant preview, upload, and management capabilities. Built to solve the friction of managing S3 files through AWS Console.",
        technologies: ["Next.js", "TypeScript", "AWS S3 SDK", "TailwindCSS", "React"],
        features: [
            "Secure authentication with AWS credentials stored in browser localStorage for seamless session management.",
            "Real-time file management: upload, download, delete files with drag-and-drop support.",
            "Media preview support: instantly preview images, stream audio/video, and auto-generate thumbnails.",
            "Modern UI with grid/list views, real-time search, file filtering, and sorting capabilities.",
            "Copy public links instantly without navigating through AWS Console.",
            "Fully responsive interface optimized for developers and DevOps workflows."
        ],
        links: {
            code: "https://github.com/ashukumarverma/s3-bucket-manager",
            demo: "https://s3.ashukumar.me"
        }
    },
    {
        name: "ArtLink: Art Media & Marketplace",
        description: "Full-stack web platform enabling artists to showcase, sell, and manage their artwork with personalized user roles (Admin, Artist, General) and interface.",
        technologies: ["NextJS", "PostgreSQL", "TypeScript", "TailwindCSS", "Prisma", "Shadcn"],
        features: [
            "Developed a full-stack web platform enabling artists to showcase, sell, and manage their artwork with personalized user roles (Admin, Artist, General) and interface.",
            "Implemented Admin dashboard, Profile Section, Explore Section, Commission Work Section, and fully dynamic, role-based secure access to route."
        ],
        links: {
            code: "https://github.com/ashukumarverma/artlink",
            demo: "#"
        }
    },
    {
        name: "DocHive: Collaborative Document Editing Tool",
        description: "Real-time collaborative tool for document editing using React.JS, integrating front-end with ExpressJS backend and Socket.IO live editing functionality.",
        technologies: ["MongoDB", "ExpressJS", "ReactJS", "JavaScript", "Socket.io", "Bootstrap"],
        features: [
            "Developed a real-time collaborative tool for document editing using React.JS, integrating front-end with ExpressJS backend and Socket.IO live editing functionality, allowing multiple users to edit simultaneously.",
            "Implemented user authentication, document creation, searching for user-specific and shared documents, and document sharing."
        ],
        links: {
            code: "https://github.com/ashukumarverma/dochive",
            demo: "#"
        }
    }
];
