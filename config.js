// Vibe Codes - 项目展示配置
// 你可以在这里自由配置你的项目列表和基本信息

const appConfig = {
  // 页面头部信息
  header: {
    title: "Cerebral Atlas",
    subtitle: "Digital Crafts & Open Source",
    description:
      "Exploring the intersection of developer tools, productivity, and full-stack engineering.",
  },

  // 社交链接 (显示在底部)
  socials: [
    { name: "GitHub", url: "https://github.com/cerebralatlas", icon: "github" },
    // { name: "Twitter", url: "#", icon: "twitter" },
    // { name: "Dribbble", url: "#", icon: "dribbble" }
  ],

  // 项目列表
  // 建议图片比例 16:9 或 4:3
  // color 字段用于卡片悬停时的光晕颜色
  projects: [
    {
      id: "revali",
      title: "Revali",
      description:
        "Framework-agnostic stale-while-revalidate (SWR) data fetching library. Lightweight, powerful caching for JS/TS.",
      tags: ["SWR", "Data Fetching", "TypeScript"],
      link: "https://github.com/cerebralatlas/Revali",
      previewText: "VIEW REPO",
      color: "rgba(0, 242, 255, 0.8)", // Cyan
    },
    {
      id: "yflow",
      title: "YFlow",
      description:
        "A full-stack internationalization management platform designed for modern development teams.",
      tags: ["I18n", "Go", "Vue 3", "Full-stack"],
      link: "https://github.com/cerebralatlas/YFlow",
      previewText: "VIEW REPO",
      color: "rgba(255, 0, 128, 0.8)", // Magenta
    },
    {
      id: "zenban",
      title: "Zenban",
      description:
        "Enterprise Kanban Management System built with NestJS + Next.js 15. Multi-tenant architecture.",
      tags: ["Kanban", "Enterprise"],
      link: "https://github.com/cerebralatlas/Zenban",
      previewText: "VIEW REPO",
      color: "rgba(112, 0, 255, 0.8)", // Purple
    },
    {
      id: "nuance",
      title: "Nuance",
      description:
        "AI-powered English Learning Assistant browser extension. Extract, Analyze, Master with DeepSeek AI.",
      tags: ["AI", "Browser Extension", "React"],
      link: "https://github.com/cerebralatlas/nuance",
      previewText: "VIEW REPO",
      color: "rgba(0, 255, 136, 0.8)", // Green
    },
    {
      id: "sunset-cli",
      title: "Sunset CLI",
      description:
        "Minimalist personal productivity CLI for planning your evening and pushing a guide card to Feishu.",
      tags: ["CLI", "Bun", "Feishu"],
      link: "https://github.com/cerebralatlas/sunset-cli",
      previewText: "VIEW REPO",
      color: "rgba(255, 166, 0, 0.8)", // Orange
    },
    {
      id: "hs",
      title: "hs",
      description:
        "A cross-platform CLI tool for managing and switching Hosts configurations with ease.",
      tags: ["CLI", "Hosts", "Bun", "Tools"],
      link: "https://github.com/cerebralatlas/hs",
      previewText: "VIEW REPO",
      color: "rgba(255, 255, 255, 0.8)", // White
    },
  ],
};
