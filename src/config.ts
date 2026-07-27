// ─── Site ────────────────────────────────────────────────────────────────────

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "promo-fill · 宣传物料模板化生产工作流",
  description:
    "promo-fill：一张参考图到可编辑设计稿的全自动化流水线。模板数字化、AI 视觉提取、一键灌入 Figma、Skill 化交付。",
  language: "zh-CN",
};

// ─── Navigation ──────────────────────────────────────────────────────────────

export interface MenuLink {
  label: string;
  href: string;
}

export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface NavigationConfig {
  brandName: string;
  menuLinks: MenuLink[];
  socialLinks: SocialLink[];
  searchPlaceholder: string;
  cartEmptyText: string;
  cartCheckoutText: string;
  continueShoppingText: string;
  menuBackgroundImage: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "promo-fill",
  menuLinks: [
    { label: "管线总览", href: "#pipeline" },
    { label: "四个环节", href: "#about" },
    { label: "实战案例", href: "#blog" },
  ],
  socialLinks: [],
  searchPlaceholder: "搜索工作流内容…",
  cartEmptyText: "",
  cartCheckoutText: "",
  continueShoppingText: "",
  menuBackgroundImage: "/images/xugong-figma.png",
};

// ─── Hero ────────────────────────────────────────────────────────────────────

export interface HeroConfig {
  tagline: string;
  title: string;
  ctaPrimaryText: string;
  ctaPrimaryTarget: string;
  ctaSecondaryText: string;
  ctaSecondaryTarget: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  tagline: "Kimi Skill · 宣传物料模板化生产",
  title: "一张参考图\n到可编辑设计稿",
  ctaPrimaryText: "查看管线总览",
  ctaPrimaryTarget: "#pipeline",
  ctaSecondaryText: "看实战案例",
  ctaSecondaryTarget: "#blog",
  backgroundImage: "/images/xugong-figma.png",
};

// ─── SubHero ─────────────────────────────────────────────────────────────────

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface SubHeroConfig {
  tag: string;
  heading: string;
  bodyParagraphs: string[];
  linkText: string;
  linkTarget: string;
  image1: string;
  image2: string;
  stats: Stat[];
}

export const subHeroConfig: SubHeroConfig = {
  tag: "Workflow",
  heading: "宣传物料的全自动化流水线",
  bodyParagraphs: [
    "promo-fill 把「出一张宣传物料」从手工排版变成流水线作业：先把参考图程序化重建为带命名槽位的 Figma 母版，再用 AI 视觉从产品图里逐槽位提取文案，最后一键灌入生成可继续编辑的设计稿。",
    "整条链路以占位命名规范为契约：模板侧定义 {{slot}} 槽位，提取侧按槽位产出 copy.txt，插件侧按图层名替换文本与图片填充——任何一环都可单独替换与复用。",
  ],
  linkText: "了解四个环节",
  linkTarget: "#about",
  image1: "/images/xugong-reference.jpg",
  image2: "/images/xugong-figma.png",
  stats: [
    { value: 27, suffix: "", label: "母版命名槽位" },
    { value: 8, suffix: "", label: "管线节点" },
    { value: 15, suffix: " 分钟", label: "萨奥案例全程耗时" },
    { value: 2, suffix: " 步", label: "人工仅介入两步" },
  ],
};

// ─── Pipeline（管线总览，自定义区块） ─────────────────────────────────────────

export interface PipelineNode {
  step: number;
  name: string;
  description: string;
}

export interface PipelineConfig {
  tag: string;
  heading: string;
  description: string;
  nodes: PipelineNode[];
}

export const pipelineConfig: PipelineConfig = {
  tag: "Pipeline",
  heading: "管线总览 · 八个节点",
  description:
    "从需求提出到可编辑设计稿，八个节点依次衔接；前置报告的 Go/No-Go 是唯一的决策闸口。",
  nodes: [
    { step: 1, name: "需求提出", description: "明确物料用途与参考样式" },
    { step: 2, name: "skill-preflight 前置调研", description: "元 Skill 先做需求访谈与方案调研" },
    { step: 3, name: "前置报告 Go/No-Go", description: "输出开发前置报告，确认后才开工" },
    { step: 4, name: "template-builder 母版数字化", description: "参考图程序化重建为 Figma TEMPLATE 组件" },
    { step: 5, name: "图片提取文案 (v1.1)", description: "AI 视觉读图，按槽位映射生成 copy.txt" },
    { step: 6, name: "scan_materials.py 扫描", description: "扫描物料文件夹，生成内嵌 base64 的 data.json" },
    { step: 7, name: "Figma 插件灌入", description: "克隆 TEMPLATE，按 {{…}} 图层名替换内容" },
    { step: 8, name: "可编辑设计稿", description: "输出成稿与问题清单，人工微调即交付" },
  ],
};

// ─── Video Section ───────────────────────────────────────────────────────────

export interface VideoSectionConfig {
  tag: string;
  heading: string;
  bodyParagraphs: string[];
  ctaText: string;
  ctaTarget: string;
  backgroundImage: string;
}

export const videoSectionConfig: VideoSectionConfig = {
  tag: "",
  heading: "",
  bodyParagraphs: [],
  ctaText: "",
  ctaTarget: "",
  backgroundImage: "",
};

// ─── Products ────────────────────────────────────────────────────────────────

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface ProductsConfig {
  tag: string;
  heading: string;
  description: string;
  viewAllText: string;
  addToCartText: string;
  addedToCartText: string;
  categories: string[];
  products: Product[];
}

export const productsConfig: ProductsConfig = {
  tag: "",
  heading: "",
  description: "",
  viewAllText: "",
  addToCartText: "",
  addedToCartText: "",
  categories: [],
  products: [],
};

// ─── Features ────────────────────────────────────────────────────────────────

export interface Feature {
  icon: "Truck" | "ShieldCheck" | "Leaf" | "Heart";
  title: string;
  description: string;
}

export interface FeaturesConfig {
  features: Feature[];
}

export const featuresConfig: FeaturesConfig = {
  features: [],
};

// ─── Blog（实战案例） ─────────────────────────────────────────────────────────

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  image: string;
  excerpt: string;
}

export interface BlogConfig {
  tag: string;
  heading: string;
  viewAllText: string;
  readMoreText: string;
  posts: BlogPost[];
}

export const blogConfig: BlogConfig = {
  tag: "Case Studies",
  heading: "实战案例",
  viewAllText: "",
  readMoreText: "",
  posts: [
    {
      id: 1,
      title: "案例一 · 徐工自上料搅拌车",
      date: "模板数字化首战",
      image: "/images/xugong-figma.png",
      excerpt:
        "从一张参考图出发，完成母版数字化与灌入链路打通，产出首张可编辑设计稿；27 个槽位全灌入成功。",
    },
    {
      id: 2,
      title: "案例二 · 萨奥太阳能移动灯塔",
      date: "v1.1 提取流程首战",
      image: "/images/saao-result.png",
      excerpt:
        "从一张产品单页到出稿全程约 15 分钟。人工只做两步：确认提取结果、微调排版。",
    },
  ],
};

// ─── FAQ ─────────────────────────────────────────────────────────────────────

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface FaqConfig {
  tag: string;
  heading: string;
  ctaText: string;
  ctaTarget: string;
  faqs: FaqItem[];
}

export const faqConfig: FaqConfig = {
  tag: "",
  heading: "",
  ctaText: "",
  ctaTarget: "",
  faqs: [],
};

// ─── About（四个环节详述） ────────────────────────────────────────────────────

export interface AboutSection {
  tag: string;
  heading: string;
  paragraphs: string[];
  quote: string;
  attribution: string;
  image: string;
  backgroundColor: string;
  textColor: string;
}

export interface AboutConfig {
  sections: AboutSection[];
}

export const aboutConfig: AboutConfig = {
  sections: [
    {
      tag: "环节 01 · 一次性",
      heading: "模板数字化",
      paragraphs: [
        "把参考图程序化重建为 Figma TEMPLATE 组件：1279×1706 画布，27 个 {{slot}} 命名槽位，覆盖文本、图片、徽章、参数条与 CTA。",
        "占位命名规范是整条流水线的契约——后续提取、扫描、灌入全部围绕槽位名自动对齐，无需人工逐图层指定。",
      ],
      quote: "",
      attribution: "",
      image: "/images/xugong-reference.jpg",
      backgroundColor: "#423d3f",
      textColor: "#ffffff",
    },
    {
      tag: "环节 02 · v1.1 新增",
      heading: "物料提取",
      paragraphs: [
        "用户发一张产品图或单页截图，AI 视觉读图并按槽位映射生成 copy.txt，逐条列出请用户确认后才继续。",
        "数字与单位重点核对；源图里没有的槽位一律留空，绝不编造。",
      ],
      quote: "",
      attribution: "",
      image: "/images/saao-source.jpg",
      backgroundColor: "#8b6d4b",
      textColor: "#ffffff",
    },
    {
      tag: "环节 03 · 自动化",
      heading: "一键灌入",
      paragraphs: [
        "scan_materials.py 扫描物料文件夹（copy.txt + 图片），生成内嵌 base64 的 data.json。",
        "自研 Figma 插件克隆 TEMPLATE，按 {{…}} 图层名替换文本与图片填充，并输出文本溢出、缺槽位等问题清单。",
      ],
      quote: "",
      attribution: "",
      image: "/images/xugong-figma.png",
      backgroundColor: "#2f2b2c",
      textColor: "#ffffff",
    },
    {
      tag: "环节 04 · 双端可见",
      heading: "Skill 化交付",
      paragraphs: [
        "Skill 安装在 Kimi 技能目录，随取随用；文档同步 Obsidian：05-Skills 笔记、03-Resources 母版档案、01-Projects 前置报告。",
        "元 Skill skill-preflight 保证任何新 Skill 都先调研、出前置报告、确认 Go 之后才开发。",
      ],
      quote: "",
      attribution: "",
      image: "/images/saao-result.png",
      backgroundColor: "#423d3f",
      textColor: "#ffffff",
    },
  ],
};

// ─── Contact ─────────────────────────────────────────────────────────────────

export interface FormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
}

export interface ContactConfig {
  heading: string;
  description: string;
  locationLabel: string;
  location: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  formFields: FormFields;
  submitText: string;
  submittingText: string;
  submittedText: string;
  successMessage: string;
  backgroundImage: string;
}

export const contactConfig: ContactConfig = {
  heading: "",
  description: "",
  locationLabel: "",
  location: "",
  emailLabel: "",
  email: "",
  phoneLabel: "",
  phone: "",
  formFields: {
    nameLabel: "",
    namePlaceholder: "",
    emailLabel: "",
    emailPlaceholder: "",
    messageLabel: "",
    messagePlaceholder: "",
  },
  submitText: "",
  submittingText: "",
  submittedText: "",
  successMessage: "",
  backgroundImage: "",
};

// ─── Footer ──────────────────────────────────────────────────────────────────

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterSocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterConfig {
  brandName: string;
  brandDescription: string;
  newsletterHeading: string;
  newsletterDescription: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  linkGroups: FooterLinkGroup[];
  legalLinks: FooterLink[];
  copyrightText: string;
  socialLinks: FooterSocialLink[];
}

export const footerConfig: FooterConfig = {
  brandName: "promo-fill",
  brandDescription:
    "宣传物料模板化生产工作流：一张参考图到可编辑设计稿的全自动化流水线。",
  newsletterHeading: "技术要点",
  newsletterDescription:
    "Figma Plugin API · 图片 base64 内嵌规避免费版限制 · 微软雅黑字体栈 · React + Vite 静态页",
  newsletterPlaceholder: "",
  newsletterButtonText: "",
  newsletterSuccessText: "",
  linkGroups: [
    {
      title: "工作流",
      links: [
        { label: "管线总览", href: "#pipeline" },
        { label: "四个环节", href: "#about" },
        { label: "实战案例", href: "#blog" },
      ],
    },
  ],
  legalLinks: [],
  copyrightText: "© promo-fill 工作流展示站 · 本地静态页",
  socialLinks: [],
};
