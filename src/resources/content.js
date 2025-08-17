import { Logo } from "@once-ui-system/core";

const person = {
  firstName: "康楷",
  lastName: "周",
  get name() {
    return `${this.lastName}${this.firstName}`;
  },
  role: "产品经理 & 解决方案架构师",
  avatar: "/images/jojo.jpg",
  email: "jojoskr1228@163.com",
  location: "Asia/Singapore", // 新加坡时区
  languages: ["中文", "English"], // 中文和英文
};

const newsletter = {
  display: true,
  title: <>订阅{person.firstName}的产品与技术洞察</>,
  description: (
    <>
      我会不定期分享关于产品管理、解决方案架构和AI技术的思考，
      以及数字化转型与技术创新的实践经验。
    </>
  ),
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/jojowink",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/zhou-kangkai/",
  },
  {
    name: "微信",
    icon: "threads",
    link: "weixin://zkk_1228",
  },
  {
    name: "邮箱",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home = {
  path: "/",
  image: "",
  label: "首页",
  title: `${person.name}的产品与解决方案作品集`,
  description: `展示我作为${person.role}的产品设计与技术解决方案经验`,
  headline: <>连接业务与技术，驱动数字化转型</>,
  featured: {
    display: true,
    title: <>最新项目: <strong className="ml-4">E50企业评估平台</strong></>,
    href: "/work",
  },
  subline: (
    <>
      我是{person.name}，一名在新加坡国立大学攻读软件工程硕士的产品经理与解决方案架构师。
      <br />专注于企业数字化转型、AI产品化应用和云原生架构设计。
    </>
  ),
};

const about = {
  path: "/about",
  label: "关于我",
  title: `关于我 – ${person.name}`,
  description: `了解${person.name}，来自广州的${person.role}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "个人简介",
    description: (
      <>
        周康楷是一名专注于企业数字化转型和AI产品化的产品经理与解决方案架构师，目前在新加坡国立大学攻读软件工程硕士学位。
        拥有丰富的B端产品设计和技术架构经验，擅长将业务需求转化为技术解决方案，推动跨团队协作实现产品价值。
        专业领域涵盖产品管理、系统架构设计、AI技术应用和云原生解决方案。
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "实习经验",
    experiences: [
      {
        company: "KPMG（毕马威新加坡）",
        timeframe: "2025.03 - 2025.08",
        role: "科技咨询部 - 产品与解决方案架构师",
        achievements: [
          <>
            参与面向政府及行业客户的数字化产品架构设计与技术方案评审，负责系统模块划分、技术选型，
            参与 UI/UX 原型设计并制作可交互 Demo 向客户演示，编写详细架构文档
          </>,
          <>
            组织并主导敏捷开发仪式（每日站会、迭代计划、回顾会），撰写技术进度报告与风险评估，
            推动团队持续交付、持续改进
          </>,
          <>
            负责 E50 企业评估平台和 Digital Leap 可持续能源协同平台的产品设计，
            服务 100+ 企业、5,000+ 用户，系统稳定性达 99.95%
          </>,
        ],
        images: [
          // {
          //   src: "",
          //   alt: "KPMG Project",
          //   width: 16,
          //   height: 9,
          // },
        ],
      },
      {
        company: "北京智乐活科技有限公司",
        timeframe: "2024.04 - 2025.03",
        role: "后端研发部 - AI产品经理",
        achievements: [
          <>
            负责公司 AI 提效系统和智能记忆预测模型的产品规划与方案设计，从需求调研、
            业务流程分析到功能定义与落地验证，推动 AI 技术与业务场景深度结合
          </>,
          <>
            定期分析前端流量与销售业务数据，识别痛点并提出优化方案，推动系统迭代和用户体验提升。
            组织跨部门团队（研发、数据、业务）进行需求评审与优先级排序
          </>,
          <>
            推动AI提效系统产品化，处理超过10万条问答对，实现领域模型准确率提升 15%；
            设计用户记忆预测模型，处理超过 500 万条用户交互记录，预测准确率提升 20%
          </>,
        ],
        images: [],
      },
      {
        company: "中通服软件科技有限公司",
        timeframe: "2024.05.06 - 2024.06.30",
        role: "大数据事业部 - 产品与解决方案架构师",
        achievements: [
          <>
            参与云原生数据中台与低代码开发平台的产品规划与解决方案设计，
            聚焦企业客户在数据管理、快速开发方面的核心痛点
          </>,
          <>
            梳理业务需求并转化为产品功能，协同架构团队进行模块划分和技术方案评审，
            输出方案文档与产品原型，提升整体交付效率和客户体验
          </>,
          <>
            推动缓存与索引优化方案落地，使大规模查询响应时间控制在 200ms 内；
            设计Java API代码生成器，将开发效率提升 50%
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "教育背景",
    institutions: [
      {
        name: "新加坡国立大学",
        description: <>软件工程硕士 (2024.07 - 2025.11) · 新加坡</>,
      },
      {
        name: "华南师范大学",
        description: <>软件工程本科 (2020.09 - 2024.07) · 广州 · GPA 3.4/5.0 
        连续四年获得优秀学生奖学金，通过CCF计算机软件能力认证，发表IEEE论文一篇</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "核心能力",
    skills: [
      {
        title: "产品与业务能力",
        description: <>精通需求分析与业务建模，熟练使用Figma、Axure、墨刀等原型工具，
        具备数据驱动的产品决策能力，熟悉敏捷开发与项目管理方法</>,
        images: [],
      },
      {
        title: "架构与技术方案",
        description: <>熟悉微服务、事件驱动、分布式缓存等架构模式，具备云原生与容器化部署经验，
        能够设计跨系统集成与API管理方案</>,
        images: [],
      },
      {
        title: "AI产品化应用",
        description: <>具备LLM微调、机器学习模型优化的实战经验，能够推动AI技术与业务场景结合，
        熟悉Hugging Face、PyTorch等AI技术栈</>,
        images: [],
      },
      {
        title: "技术背景优势",
        description: <>拥有扎实的Java后端开发与数据库优化经验，能与研发团队高效沟通，
        快速评估技术可行性，推动产品技术方案落地</>,
        images: [],
      },
    ],
  },
};

const blog = {
  path: "/blog",
  label: "博客",
  title: "技术分享与思考...",
  description: `阅读${person.name}最近的技术文章和见解`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work = {
  path: "/work",
  label: "项目作品",
  title: `项目作品 – ${person.name}`,
  description: `${person.name}的技术项目与开发作品`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery = {
  path: "/gallery",
  label: "相册",
  title: `照片集 – ${person.name}`,
  description: `${person.name}的生活照片分享`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
