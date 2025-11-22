import React, { useState, useEffect } from 'react';
import { 
  LineChart, 
  PieChart, 
  Briefcase, 
  Users, 
  TrendingUp, 
  Target, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Menu, 
  X, 
  ArrowRight, 
  DollarSign,
  Activity,
  Layout,
  Phone,
  Globe,
  BarChart3,
  FileText,
  Cpu,
  Mail,
  Download,
  ChevronDown,
  ChevronUp,
  Filter,
  RefreshCw,
  Languages,
  Cat,
  PawPrint,
  MapPin,
  ArrowUpRight,
  Scale,       // Legal icon
  ShieldCheck, // Privacy icon
  Sparkles,    // Services icon
  Maximize2,   // Expand icon
  Info,        // Info icon
  MonitorPlay  // Demo icon
} from 'lucide-react';

// --- 翻译字典 ---
const translations = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      finance: 'Finance',
      pm: 'Operations',
      contact: 'Contact'
    },
    home: {
      tag: 'Harrison, NJ Based • Global Vision',
      title: 'YZL SmartOps',
      subtitle: 'Precision. Strategy. Growth.',
      desc: 'Elevating startups and SMEs through data-driven project management and financial intelligence. Professional consulting with a personal touch.',
      btnStart: 'Start Transformation',
      btnExplore: 'View Expertise',
      dashboardTitle: 'YZL_Intelligence_Hub',
      roi: 'ROI Growth',
      efficiency: 'Efficiency',
      scale: 'Global Scale',
      val1Title: 'Data Intelligence',
      val1Desc: 'Visualization solutions built on Excel, Tableau, and Power BI.',
      val2Title: 'Process Optimization',
      val2Desc: 'Agile operational systems tailored for scalable infrastructure.',
      val3Title: 'Global Strategy',
      val3Desc: 'Strategic focus connecting US and Asian markets from our NJ base.'
    },
    insights: {
      label: 'Core Capabilities',
      title: 'Expertise Ecosystem',
      subtitle: 'Comprehensive consulting solutions tailored for sustainable growth.',
      description: 'From meticulous project execution to high-level strategic planning, our four pillars of service are designed to address the complex challenges of modern business scaling.'
    },
    services: {
      title: 'Expertise Ecosystem',
      subtitle: 'Bespoke consulting solutions designed for the modern enterprise.',
      card1Title: 'Project Lifecycle',
      card1Desc: 'End-to-end execution support ensuring milestones are met with precision.',
      card1Items: ["Milestone Planning", "Resource Allocation", "Stakeholder Reporting", "Workflow Architecture"],
      card2Title: 'Financial Strategy',
      card2Desc: 'Optimizing cash flow through precise forecasting and variance analysis.',
      card2Items: ["Budget Forecasting", "ROI Modeling", "KPI Dashboards", "Scenario Analysis"],
      card3Title: 'Global Expansion',
      card3Desc: 'Navigating market entry strategies and compliance for international growth.',
      card3Items: ["Market Entry Strategy", "Process Audit", "Investor Readiness", "Founder Support"],
      card4Title: 'Custom Solutions',
      card4Desc: 'Tailored engagement models for your specific operational goals.',
      card4Btn: 'Book Strategy Session'
    },
    finance: {
      title: 'Financial Command Center',
      client: 'CLIENT: DEMO_CORP',
      report: 'REPORT: Q4_FORECAST',
      liveData: 'LIVE DATA',
      exportBtn: 'Export Report',
      compiling: 'Processing...',
      introTitle: 'Executive Dashboard Overview',
      description: 'This dashboard simulates a comprehensive financial oversight system designed for executive decision-making. It allows you to track real-time revenue forecasts, analyze ROI across initiatives, and monitor departmental budget burn rates.',
      demoNote: 'Note: All figures displayed are sample data for demonstration purposes.',
      kpi1: 'Revenue Forecast',
      kpi2: 'ROI Index',
      kpi3: 'OpEx Variance',
      vsLast: 'vs Previous',
      chartTitle: 'Growth Trajectory',
      scenarios: { conservative: 'Conservative', realistic: 'Realistic', optimistic: 'Optimistic' },
      tableTitle: 'Budget Allocation',
      tableHeaders: { center: 'Cost Center', alloc: 'Budget', util: 'Burn Rate' },
      modalTitle: 'Report Ready',
      modalDesc: 'The strategic forecast for',
      modalDesc2: 'is ready for download.',
      downloadBtn: 'Download PDF',
      dept: { ops: 'Infrastructure', mkt: 'Marketing', legal: 'Legal/Compliance', tools: 'SaaS Tools' }
    },
    pm: {
      title: 'Ops Command',
      subtitle: 'Agile workflow visualization and resource management',
      introTitle: 'Workflow Visualization Hub',
      description: 'This central hub provides a real-time visualization of your project workflows, tracking task status from backlog to completion. It demonstrates our agile methodology in action, ensuring transparency and efficient resource allocation.',
      demoNote: 'Note: The tasks below are sample data illustrating a typical engagement lifecycle.',
      cols: { backlog: 'Backlog', inProgress: 'Active', delivered: 'Completed' },
      tasks: [
        { title: "Market Research: NJ/NY", tag: "Strategic", assignee: "YZ" },
        { title: "Financial Systems Setup", tag: "Finance", assignee: "YZ" },
        { title: "ROI Model Architecture", tag: "Core", assignee: "YZ" },
        { title: "Entity Registration", tag: "Legal", assignee: "Admin" },
        { title: "Brand Narrative Draft", tag: "Marketing", assignee: "YZ" }
      ],
      btns: { back: 'Revert', next: 'Advance' }
    },
    contact: {
      title: 'Connect with YZL',
      desc: 'Based in Harrison, NJ. Operating Globally. Let’s discuss your growth trajectory.',
      formTitle: 'Request Consultation',
      labels: { name: 'Name', company: 'Entity', email: 'Email', type: 'Subject', desc: 'Brief' },
      placeholders: { name: 'Your Name', company: 'Company Name', email: 'email@domain.com', desc: 'How can we assist?' },
      types: [
        "Project Management & PMO",
        "Financial Budgeting & Analysis",
        "Process Optimization",
        "Cross-border Strategy",
        "Business Intelligence & Dashboard Design",
        "Regulatory Compliance & Risk Assessment",
        "Strategic Market Entry Planning",
        "Digital Transformation Advisory"
      ],
      btn: 'Initialize Request'
    },
    footer: {
      services: 'Services',
      careers: 'Careers',
      legal: 'Legal',
      careersTitle: 'Join Our Vision',
      careersBody: 'We are always looking for brilliant minds to join our global network. \n\nCurrently Open:\n• Strategic Data Analyst (Remote)\n• Operations Consultant (NJ/NY)\n\nSend your CV to YZLSmartOps@gmail.com',
      legalTitle: 'Legal & Privacy',
      legalBody: 'YZL SmartOps Consulting LLC is committed to protecting your confidentiality.\n\n• All client data is processed under strict NDA protocols.\n• We do not share information with third parties without explicit consent.\n• Compliance with US and International business regulations.',
      rights: 'All Rights Reserved.'
    }
  },
  zh: {
    nav: {
      home: '首页',
      services: '专业服务',
      finance: '财务中台',
      pm: '运营中台',
      contact: '联系我们'
    },
    home: {
      tag: '总部新泽西 Harrison • 智胜全球',
      title: 'YZL SmartOps',
      subtitle: '精细化运营，驱动增长',
      desc: '融合专业咨询与个性化服务。专注于为初创及成长型企业提供项目管理、运营优化及财务分析解决方案。',
      btnStart: '开启合作',
      btnExplore: '探索服务',
      dashboardTitle: 'YZL_智能数据中枢',
      roi: 'ROI 增长',
      efficiency: '运营效率',
      scale: '全球扩张',
      val1Title: '数据智能',
      val1Desc: '基于 Excel、Tableau 和 Power BI 构建的可视化决策系统。',
      val2Title: '流程重塑',
      val2Desc: '为初创企业量身定制的敏捷、低成本运营架构。',
      val3Title: '全球视野',
      val3Desc: '以新泽西为支点，连接中美市场的长期战略支持。'
    },
    insights: {
      label: '核心业务',
      title: '专业服务体系',
      subtitle: '我们提供全方位的咨询服务，助力企业实现可持续增长。',
      description: '从项目管理到跨境战略，我们的专家团队致力于为您提供量身定制的解决方案，以应对复杂的商业挑战并抓住新兴机遇。'
    },
    services: {
      title: '核心服务体系',
      subtitle: '为现代企业打造的定制化咨询方案，覆盖从战略到落地的全链路。',
      card1Title: '项目全周期管理',
      card1Desc: '端到端的项目规划与执行支持，确保关键里程碑精准交付。',
      card1Items: ["里程碑规划", "资源动态分配", "利益相关者报告", "工作流架构设计"],
      card2Title: '财务分析与战略',
      card2Desc: '通过精准的预算预测和差异分析，优化企业现金流与资本结构。',
      card2Items: ["预算预测", "ROI 建模", "KPI 仪表盘", "多场景分析"],
      card3Title: '跨境战略咨询',
      card3Desc: '助力企业在国际化进程中的市场准入策略与合规性布局。',
      card3Items: ["市场准入策略", "流程审计", "融资准备", "创业者支持"],
      card4Title: '定制化方案',
      card4Desc: '基于您特定的运营目标，提供灵活的咨询服务模式。',
      card4Btn: '预约初步诊断'
    },
    finance: {
      title: '智能财务驾驶舱',
      client: '客户: DEMO_CORP',
      report: '报告: Q4_预测模型',
      liveData: '实时数据',
      exportBtn: '导出分析报告',
      compiling: '数据处理中...',
      introTitle: '决策支持系统概览',
      description: '此仪表盘模拟了专为管理层决策设计的综合财务监控系统。它允许您追踪实时营收预测，分析各项目的投资回报率 (ROI)，并监控各部门的预算消耗率。',
      demoNote: '注：本界面展示的所有数字均为演示数据，仅供参考。',
      kpi1: '营收预测',
      kpi2: '投资回报率',
      kpi3: '支出偏差',
      vsLast: '环比上月',
      chartTitle: '增长轨迹模型',
      scenarios: { conservative: '保守策略', realistic: '稳健策略', optimistic: '激进策略' },
      tableTitle: '预算监控',
      tableHeaders: { center: '成本中心', alloc: '预算分配', util: '消耗率' },
      modalTitle: '报告生成完毕',
      modalDesc: '针对',
      modalDesc2: '场景的深度分析报告已准备就绪。',
      downloadBtn: '下载 PDF',
      dept: { ops: '基础设施', mkt: '市场营销', legal: '法务合规', tools: 'SaaS 工具' }
    },
    pm: {
      title: '敏捷运营中心',
      subtitle: '可视化工作流与资源调度系统',
      introTitle: '工作流可视化中心',
      description: '此运营中台提供了项目工作流的实时可视化视图，追踪从待办事项到最终交付的全过程任务状态。它展示了我们敏捷方法的实际应用，确保透明度和高效的资源分配。',
      demoNote: '注：以下任务均为展示典型合作周期的演示数据。',
      cols: { backlog: '待办事项', inProgress: '执行中', delivered: '已交付' },
      tasks: [
        { title: "新泽西市场调研", tag: "战略", assignee: "YZ" },
        { title: "财务系统部署", tag: "财务", assignee: "YZ" },
        { title: "ROI 模型构建", tag: "核心", assignee: "YZ" },
        { title: "实体注册归档", tag: "法务", assignee: "Admin" },
        { title: "品牌叙事草案", tag: "营销", assignee: "YZ" }
      ],
      btns: { back: '回退', next: '推进' }
    },
    contact: {
      title: '联系 YZL',
      desc: '坐标新泽西 Harrison，服务全球。让我们探讨您的增长轨迹。',
      formTitle: '预约咨询',
      labels: { name: '姓名', company: '公司/机构', email: '邮箱', type: '咨询主题', desc: '需求简述' },
      placeholders: { name: '您的姓名', company: '公司名称', email: 'email@domain.com', desc: '请简述您的核心挑战...' },
      types: [
        "项目管理与PMO",
        "财务预算与分析",
        "流程优化",
        "跨境战略",
        "商业智能与仪表盘设计",
        "合规与风险评估",
        "战略市场进入规划",
        "数字化转型咨询"
      ],
      btn: '提交申请'
    },
    footer: {
      services: '专业服务',
      careers: '加入我们',
      legal: '法律声明',
      careersTitle: '共创愿景',
      careersBody: '我们始终寻找杰出人才加入我们的全球网络。\n\n当前开放职位：\n• 战略数据分析师 (远程)\n• 运营咨询顾问 (NJ/NY)\n\n请发送简历至 YZLSmartOps@gmail.com',
      legalTitle: '法律与隐私',
      legalBody: 'YZL SmartOps Consulting LLC 致力于保护您的商业机密。\n\n• 所有客户数据处理均遵循严格的保密协议 (NDA)。\n• 未经明确同意，我们不会与第三方共享信息。\n• 严格遵守美国及国际商业法规。',
      rights: '保留所有权利。'
    }
  }
};

// --- Component: Navbar (Black & Pink) ---
const Navbar = ({ activeTab, setActiveTab, lang, setLang }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = translations[lang].nav;

  const navItems = [
    { id: 'home', label: t.home, icon: Layout },
    { id: 'services', label: t.services, icon: Target },
    { id: 'finance', label: t.finance, icon: TrendingUp },
    { id: 'pm', label: t.pm, icon: Briefcase },
    { id: 'contact', label: t.contact, icon: Phone },
  ];

  return (
    <nav className="bg-black/95 backdrop-blur-md text-white shadow-2xl sticky top-0 z-50 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo - Pink Cat + Globe */}
          <div className="flex items-center cursor-pointer group" onClick={() => setActiveTab('home')}>
            <div className="relative w-12 h-12 flex items-center justify-center mr-4 border border-pink-500/30 rounded-full bg-zinc-900 group-hover:border-pink-400 transition-all duration-500 group-hover:shadow-[0_0_15px_rgba(236,72,153,0.3)]">
               <Cat className="w-6 h-6 text-pink-500 absolute z-10" strokeWidth={1.5} />
               <Globe className="w-3 h-3 text-white absolute bottom-2 right-2 opacity-70" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-[0.15em] text-white font-serif group-hover:text-pink-500 transition-colors">
                YZL
              </span>
              <span className="text-[9px] text-zinc-500 uppercase tracking-[0.3em] group-hover:text-zinc-300 transition-colors">SmartOps Consulting</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center">
            <div className="ml-10 flex items-baseline space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center px-4 py-2 rounded-none text-xs font-medium tracking-widest uppercase transition-all duration-300 border-b-2 ${
                    activeTab === item.id
                      ? 'text-pink-500 border-pink-500 bg-zinc-900/50'
                      : 'text-zinc-400 border-transparent hover:text-white hover:border-zinc-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            {/* Language Switcher */}
            <button 
              onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
              className="ml-8 flex items-center text-pink-500 hover:text-pink-300 border border-pink-500/50 hover:border-pink-400 rounded-none px-3 py-1 text-[10px] font-bold tracking-widest transition-all uppercase"
            >
              <Languages className="w-3 h-3 mr-2" />
              {lang === 'en' ? '中文' : 'EN'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden items-center space-x-4">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-pink-500 focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black border-t border-zinc-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMenuOpen(false);
                }}
                className={`flex items-center w-full text-left px-3 py-4 rounded-none text-sm font-medium tracking-wider ${
                  activeTab === item.id
                    ? 'bg-zinc-900 text-pink-500 border-l-2 border-pink-500'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                <item.icon className="w-4 h-4 mr-4" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// --- Component: Insights Section (Interactive with Intro) ---
const InsightsSection = ({ lang }) => {
  const t = translations[lang].insights;
  const [activeInsight, setActiveInsight] = useState(null);
  
  // Updated Insights Data to match Business Plan with User Selected Images
  const insights = [
    {
       title: lang === 'en' ? "Project Management & PMO" : "项目管理与PMO",
       category: lang === 'en' ? "Service Spotlight" : "核心服务",
       // Image: Sticky notes / Agile Planning (User preferred)
       img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2070&auto=format&fit=crop", 
       col: "md:col-span-1",
       h: "h-64 md:h-96",
       content: lang === 'en' 
         ? "Delivering end-to-end execution support, from milestone planning to resource allocation, ensuring projects are delivered on time and within scope. We help you build a robust PMO structure that aligns with your business goals." 
         : "提供端到端的执行支持，从里程碑规划到资源分配，确保项目按时、按范围交付。我们帮助您构建与业务目标一致的稳健 PMO 架构。"
    },
    {
       title: lang === 'en' ? "Financial Budgeting & Analysis" : "财务预算与分析",
       category: lang === 'en' ? "Financial Insight" : "财务洞察",
       // Updated Image: High-end professional data dashboard
       img: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=2070&auto=format&fit=crop", 
       col: "md:col-span-2",
       h: "h-64 md:h-96",
       content: lang === 'en'
         ? "Providing precise forecasting, ROI modeling, and variance analysis to optimize cash flow and drive strategic financial decision-making. Our data-driven approach reveals hidden cost-saving opportunities."
         : "提供精确的预测、ROI建模和差异分析，以优化现金流并推动战略性财务决策。我们的数据驱动方法能揭示隐藏的成本节约机会。"
    },
    {
       title: lang === 'en' ? "Process Optimization" : "流程优化",
       category: lang === 'en' ? "Operational Excellence" : "卓越运营",
       // Image: Circuit board / Tech process (Restored)
       img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop", 
       col: "md:col-span-2",
       h: "h-64 md:h-80",
       content: lang === 'en'
         ? "Streamlining operations through workflow architecture design and process audits to enhance efficiency and scalability. We identify bottlenecks and implement agile solutions to speed up delivery."
         : "通过工作流架构设计和流程审计来简化运营，从而提高效率和可扩展性。我们识别瓶颈并实施敏捷解决方案以加快交付速度。"
    },
    {
       title: lang === 'en' ? "Cross-border Strategy" : "跨境战略",
       category: lang === 'en' ? "Global Growth" : "全球增长",
       // Image: Global network / Connections (NEW IMAGE)
       img: "https://cdn.emerchantpay.com/uploads/EMP_CrossBorderPayments_Blog_2024.jpg", 
       col: "md:col-span-1",
       h: "h-64 md:h-80",
       content: lang === 'en'
         ? "Navigating market entry, compliance, and investor readiness to facilitate seamless expansion between US and Asian markets. Our expertise ensures you overcome cultural and regulatory barriers."
         : "引导市场准入、合规性和投资者准备工作，以促进美国和亚洲市场之间的无缝扩张。我们的专业知识确保您克服文化和监管障碍。"
    }
  ];

  return (
    <div className="py-24 bg-zinc-950 text-white border-t border-zinc-900 relative">
      {/* Insight Modal */}
      {activeInsight && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/90 backdrop-blur-md animate-fade-in" onClick={() => setActiveInsight(null)}>
            <div className="bg-zinc-950 border border-zinc-800 max-w-4xl w-full rounded-lg shadow-2xl overflow-hidden relative flex flex-col md:flex-row" onClick={e => e.stopPropagation()}>
                <button onClick={() => setActiveInsight(null)} className="absolute top-4 right-4 z-20 bg-black/50 p-2 rounded-full text-white hover:text-pink-500 transition-colors"><X className="w-6 h-6" /></button>
                
                {/* Image Side */}
                <div className="md:w-1/2 h-64 md:h-auto bg-cover bg-center relative" style={{ backgroundImage: `url(${activeInsight.img})` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent md:bg-gradient-to-r"></div>
                    <div className="absolute bottom-6 left-6">
                        <span className="text-pink-500 text-xs font-bold tracking-widest uppercase bg-black/80 px-2 py-1 mb-2 inline-block">{activeInsight.category}</span>
                    </div>
                </div>

                {/* Content Side */}
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <h3 className="text-3xl font-serif font-bold text-white mb-6">{activeInsight.title}</h3>
                    <div className="w-12 h-1 bg-pink-600 mb-6"></div>
                    <p className="text-zinc-300 leading-relaxed whitespace-pre-line text-sm md:text-base">
                        {activeInsight.content}
                    </p>
                    <button onClick={() => setActiveInsight(null)} className="mt-8 self-start text-xs font-bold text-zinc-500 hover:text-white uppercase tracking-widest flex items-center transition-colors">
                        <ArrowUpRight className="w-4 h-4 mr-2" /> Close Insight
                    </button>
                </div>
            </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4">
        {/* Enhanced Introduction Block */}
        <div className="text-center mb-20">
            <h2 className="text-xs font-bold tracking-[0.3em] text-pink-500 uppercase mb-4">{t.label}</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-white">{t.title}</h3>
            <p className="text-xl text-zinc-300 max-w-2xl mx-auto font-light mb-10 leading-relaxed">{t.subtitle}</p>
            
            {/* Description Box */}
            <div className="max-w-3xl mx-auto bg-zinc-900/30 p-8 rounded-lg border border-zinc-800 backdrop-blur-sm relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-pink-500/50"></div>
                <p className="text-zinc-400 leading-relaxed text-sm md:text-base font-light">
                    {t.description}
                </p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.map((item, idx) => (
                <div 
                    key={idx} 
                    className={`${item.col} ${item.h} group relative overflow-hidden rounded-sm cursor-pointer`}
                    onClick={() => setActiveInsight(item)}
                >
                    {/* Background Image with Zoom Effect */}
                    <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] ease-out group-hover:scale-110"
                        style={{ backgroundImage: `url(${item.img})` }}
                    ></div>
                    
                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 p-8 w-full translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="flex items-center space-x-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                            <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                            <span className="text-xs font-bold uppercase tracking-widest text-pink-400">{item.category}</span>
                        </div>
                        <h4 className="text-2xl font-serif font-bold text-white mb-2">{item.title}</h4>
                        <div className="h-0.5 w-0 group-hover:w-12 bg-pink-500 transition-all duration-700"></div>
                    </div>
                    
                    {/* Play/Action Icon - Now Maximize to indicate popup */}
                    <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 hover:bg-pink-600 hover:border-pink-600">
                        <Maximize2 className="w-4 h-4 text-white" />
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

// --- Page: Home ---
const Home = ({ setActiveTab, lang }) => {
  const t = translations[lang].home;
  return (
  <div className="animate-fade-in bg-black text-white">
    {/* Hero Section - Premium Black Pink Theme */}
    <div className="relative overflow-hidden min-h-[850px] flex items-center">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-30 grayscale scale-105 animate-pulse-slow"
            alt="Background"
            style={{ animation: 'pulse 10s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      </div>

      {/* Pink Glow Effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[120px] opacity-30"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 px-4 grid md:grid-cols-2 gap-20 items-center">
        <div className="text-left">
          <div className="inline-flex items-center px-4 py-2 mb-10 text-[10px] font-bold tracking-[0.2em] text-pink-500 uppercase bg-black/50 border border-pink-500/30 rounded-full backdrop-blur-md">
            <Globe className="w-3 h-3 mr-3 animate-spin-slow" style={{animationDuration: '10s'}} /> {t.tag}
          </div>
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 leading-tight text-white tracking-tight">
            YZL <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-700">SmartOps</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-light mb-10 text-zinc-300 tracking-widest uppercase border-l-2 border-pink-500 pl-6">
            {t.subtitle}
          </h2>
          <p className="text-lg text-zinc-400 mb-12 leading-relaxed max-w-xl font-light">
            {t.desc}
          </p>
          <div className="flex flex-wrap gap-0">
            <button 
              onClick={() => setActiveTab('contact')}
              className="bg-pink-600 text-white hover:bg-white hover:text-black font-bold py-4 px-10 transition-all duration-300 flex items-center shadow-[0_0_30px_rgba(236,72,153,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] text-xs uppercase tracking-widest"
            >
              {t.btnStart} <ArrowRight className="ml-3 w-4 h-4" />
            </button>
            <button 
              onClick={() => setActiveTab('services')}
              className="bg-transparent border border-zinc-700 hover:border-pink-500 hover:text-pink-400 text-zinc-400 font-bold py-4 px-10 transition-all text-xs uppercase tracking-widest"
            >
              {t.btnExplore}
            </button>
          </div>
        </div>
        
        {/* Hero Illustration - Dark Mode Glassmorphism with Pink Accents */}
        <div className="hidden md:block relative perspective-1000">
            {/* Decorative Elements */}
            <PawPrint className="absolute -top-16 -right-16 w-48 h-48 text-pink-500/5 rotate-12" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 border border-zinc-800 rounded-full opacity-50"></div>

            <div className="relative bg-black/40 backdrop-blur-xl p-8 rounded-sm border border-zinc-800 shadow-2xl transform rotate-y-6 transition-transform hover:rotate-0 duration-1000 group">
                {/* Header */}
                <div className="flex items-center justify-between mb-8 border-b border-zinc-800 pb-4">
                    <div className="flex space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
                    </div>
                    <div className="text-pink-500 text-[9px] font-mono tracking-widest uppercase flex items-center">
                        <Activity className="w-3 h-3 mr-2" /> 
                        {t.dashboardTitle}
                    </div>
                </div>
                
                <div className="space-y-8">
                    {/* 1. Header Area */}
                    <div className="flex justify-between items-center">
                        <div className="space-y-2">
                            <div className="h-1 w-12 bg-zinc-700 rounded-full"></div>
                            <div className="h-1 w-24 bg-zinc-800 rounded-full"></div>
                        </div>
                        <div className="flex items-center space-x-4">
                             <div className="text-right hidden sm:block">
                                <div className="text-[9px] text-zinc-500 uppercase tracking-wider">System Status</div>
                                <div className="text-[10px] font-bold text-pink-500 flex items-center justify-end">
                                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mr-2 animate-pulse"></div>
                                    OPERATIONAL
                                </div>
                             </div>
                             <div className="h-12 w-12 rounded-full bg-gradient-to-br from-zinc-800 to-black flex items-center justify-center border border-zinc-700 shadow-lg">
                                <Cat className="w-6 h-6 text-white" strokeWidth={1} />
                             </div>
                        </div>
                    </div>

                    {/* 2. Metric Cards */}
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { val: "125%", label: t.roi, icon: TrendingUp },
                            { val: "0.4s", label: t.efficiency, icon: Cpu },
                            { val: "3", label: t.scale, icon: Globe }
                        ].map((m, i) => (
                            <div key={i} className="bg-black/60 p-5 rounded-sm border border-zinc-800 flex flex-col items-center justify-center text-center hover:border-pink-500/50 transition-all duration-500 group/card">
                                 <m.icon className="text-zinc-600 w-5 h-5 mb-4 group-hover/card:text-pink-500 transition-colors"/>
                                 <span className="text-xl font-serif text-white">{m.val}</span>
                                 <span className="text-[9px] text-zinc-500 uppercase tracking-wider mt-2">{m.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* 3. Mini Chart Area - Pink Gradient */}
                    <div className="bg-black/30 rounded-sm border border-zinc-800 p-6 h-40 flex items-end justify-between space-x-3 relative">
                        {[35, 55, 45, 70, 60, 75, 50, 80, 65, 90].map((h, i) => (
                            <div key={i} className="w-full bg-zinc-900 relative group/bar h-full flex items-end overflow-hidden">
                                <div 
                                    className="w-full bg-gradient-to-t from-pink-900/50 to-pink-500 transition-all duration-1000 ease-out group-hover/bar:opacity-100 opacity-70" 
                                    style={{ height: `${h}%` }}
                                ></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>

    {/* Insights Section (Dynamic Global Perspectives) */}
    <InsightsSection lang={lang} />

    {/* Value Props - High Contrast */}
    <div className="py-24 bg-zinc-100 text-black">
      <div className="max-w-7xl mx-auto px-4">
         <div className="grid md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-zinc-300">
            {[
                {title: t.val1Title, desc: t.val1Desc, icon: BarChart3},
                {title: t.val2Title, desc: t.val2Desc, icon: Cpu},
                {title: t.val3Title, desc: t.val3Desc, icon: Globe}
            ].map((item, idx) => (
                <div key={idx} className="group p-12 hover:bg-white transition-colors duration-500">
                    <div className="mb-8 text-zinc-400 group-hover:text-pink-600 transition-colors transform group-hover:-translate-y-2 duration-500">
                        <item.icon className="w-12 h-12" strokeWidth={1} />
                    </div>
                    <h3 className="text-2xl font-bold text-black mb-4 font-serif">{item.title}</h3>
                    <p className="text-zinc-600 leading-relaxed font-light text-sm">{item.desc}</p>
                </div>
            ))}
         </div>
      </div>
    </div>
  </div>
  );
};

// --- Page: Services ---
const Services = ({ setActiveTab, lang }) => {
  const t = translations[lang].services;
  return (
  <div className="animate-fade-in bg-zinc-50 min-h-screen py-20">
     <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-black mb-6 font-serif">{t.title}</h2>
            <div className="w-24 h-0.5 bg-pink-500 mx-auto mb-6"></div>
            <p className="text-lg text-zinc-600 max-w-2xl mx-auto font-light">
                {t.subtitle}
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            {/* Service Card 1 */}
            <div className="bg-white p-10 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(236,72,153,0.15)] transition-all duration-500 group border-t-4 border-transparent hover:border-pink-500">
                <div className="flex justify-between items-start mb-8">
                    <div className="p-0">
                        <Briefcase className="w-8 h-8 text-zinc-300 group-hover:text-pink-500 transition-colors" strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-400 group-hover:text-pink-600">PMO</span>
                </div>
                <h3 className="text-2xl font-bold text-black mb-4 font-serif">{t.card1Title}</h3>
                <p className="text-zinc-600 mb-8 font-light leading-relaxed">{t.card1Desc}</p>
                <ul className="space-y-4 border-t border-zinc-100 pt-6">
                    {t.card1Items.map((li, i) => (
                        <li key={i} className="flex items-start text-zinc-700 text-xs uppercase tracking-wide group-hover:translate-x-1 transition-transform duration-300">
                            <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mr-3 mt-1.5"></div>
                            {li}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Service Card 2 */}
            <div className="bg-white p-10 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(236,72,153,0.15)] transition-all duration-500 group border-t-4 border-transparent hover:border-pink-500">
                <div className="flex justify-between items-start mb-8">
                    <div className="p-0">
                        <TrendingUp className="w-8 h-8 text-zinc-300 group-hover:text-pink-500 transition-colors" strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-400 group-hover:text-pink-600">Finance</span>
                </div>
                <h3 className="text-2xl font-bold text-black mb-4 font-serif">{t.card2Title}</h3>
                <p className="text-zinc-600 mb-8 font-light leading-relaxed">{t.card2Desc}</p>
                <ul className="space-y-4 border-t border-zinc-100 pt-6">
                    {t.card2Items.map((li, i) => (
                        <li key={i} className="flex items-start text-zinc-700 text-xs uppercase tracking-wide group-hover:translate-x-1 transition-transform duration-300">
                             <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mr-3 mt-1.5"></div>
                            {li}
                        </li>
                    ))}
                </ul>
            </div>

             {/* Service Card 3 */}
             <div className="bg-white p-10 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(236,72,153,0.15)] transition-all duration-500 group border-t-4 border-transparent hover:border-pink-500">
                <div className="flex justify-between items-start mb-8">
                    <div className="p-0">
                        <Globe className="w-8 h-8 text-zinc-300 group-hover:text-pink-500 transition-colors" strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-400 group-hover:text-pink-600">Strategy</span>
                </div>
                <h3 className="text-2xl font-bold text-black mb-4 font-serif">{t.card3Title}</h3>
                <p className="text-zinc-600 mb-8 font-light leading-relaxed">{t.card3Desc}</p>
                <ul className="space-y-4 border-t border-zinc-100 pt-6">
                    {t.card3Items.map((li, i) => (
                        <li key={i} className="flex items-start text-zinc-700 text-xs uppercase tracking-wide group-hover:translate-x-1 transition-transform duration-300">
                             <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mr-3 mt-1.5"></div>
                            {li}
                        </li>
                    ))}
                </ul>
            </div>

             {/* Service Card 4 */}
             <div className="bg-zinc-900 p-10 shadow-xl transition-all duration-300 group flex flex-col justify-center items-center text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-pink-600/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                
                <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform border border-zinc-700">
                    <Cat className="w-10 h-10 text-pink-500" strokeWidth={1} />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4 font-serif">{t.card4Title}</h3>
                <p className="text-zinc-400 text-sm mb-10 font-light leading-relaxed max-w-xs">{t.card4Desc}</p>
                <button 
                    onClick={() => setActiveTab('contact')}
                    className="text-white border border-zinc-600 hover:border-pink-500 hover:text-pink-500 px-10 py-4 transition-all uppercase text-xs font-bold tracking-widest"
                >
                    {t.card4Btn}
                </button>
            </div>
        </div>
     </div>
  </div>
  );
};

// --- Page: Financial Dashboard ---
const FinancialDashboard = ({ lang }) => {
  const t = translations[lang].finance;
  const [scenario, setScenario] = useState('Realistic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: 'allocation', direction: 'desc' });

  const scenarioData = {
    'Optimistic': { points: [40, 65, 55, 90, 80, 110, 100], color: 'text-pink-400' },
    'Realistic': { points: [20, 45, 30, 60, 55, 85, 70], color: 'text-white' },
    'Conservative': { points: [15, 25, 20, 35, 30, 45, 40], color: 'text-zinc-500' }
  };

  const [budgetData, setBudgetData] = useState([
    { dept: t.dept.ops, allocation: 12000, utilization: 75 },
    { dept: t.dept.mkt, allocation: 8000, utilization: 60 },
    { dept: t.dept.legal, allocation: 3000, utilization: 20 },
    { dept: t.dept.tools, allocation: 2000, utilization: 90 },
  ]);

  useEffect(() => {
    setBudgetData([
      { dept: t.dept.ops, allocation: 12000, utilization: 75 },
      { dept: t.dept.mkt, allocation: 8000, utilization: 60 },
      { dept: t.dept.legal, allocation: 3000, utilization: 20 },
      { dept: t.dept.tools, allocation: 2000, utilization: 90 },
    ]);
  }, [lang]);

  const currentData = scenarioData[scenario];
  const maxData = Math.max(...Object.values(scenarioData).flatMap(d => d.points)) * 1.1;

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowReportModal(true);
    }, 2000);
  };

  const handleSort = (key) => {
    let direction = 'desc';
    if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc';
    }
    setSortConfig({ key, direction });
    const sorted = [...budgetData].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    setBudgetData(sorted);
  };

  const getPath = (points, width, height) => {
    if (points.length === 0) return "";
    const stepX = width / (points.length - 1);
    const getY = (val) => height - (val / maxData) * height;
    let d = `M 0 ${getY(points[0])}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${i * stepX} ${getY(points[i])}`;
    }
    return d;
  };

  return (
    <div className="max-w-7xl mx-auto pt-12 pb-0 px-4 animate-fade-in bg-black relative text-zinc-300">
      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-zinc-900 p-10 max-w-md w-full text-center border border-zinc-800 shadow-2xl">
             <div className="w-16 h-16 bg-pink-500/10 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-pink-500/30">
                <CheckCircle className="w-8 h-8" />
             </div>
             <h3 className="text-2xl font-serif font-bold text-white mb-4">{t.modalTitle}</h3>
             <p className="text-zinc-400 mb-10 text-sm leading-relaxed">
               {t.modalDesc} <strong className="text-pink-400">{t.scenarios[scenario.toLowerCase()]}</strong> {t.modalDesc2}
             </p>
             <button 
               onClick={() => setShowReportModal(false)}
               className="bg-pink-500 text-white w-full py-4 font-bold hover:bg-white hover:text-black transition-colors uppercase tracking-widest text-xs"
             >
               {t.downloadBtn}
             </button>
          </div>
        </div>
      )}

      <div className="mb-10 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-zinc-800 pb-6">
        <div>
          <h2 className="text-4xl font-bold text-white font-serif mb-2">{t.title}</h2>
          <div className="flex items-center space-x-4 text-xs font-mono">
             <span className="text-zinc-500">{t.client}</span>
             <span className="text-zinc-700">|</span>
             <span className="text-pink-500 flex items-center">
                <div className="w-2 h-2 bg-pink-500 rounded-full mr-2 animate-pulse"></div>
                {t.liveData}
             </span>
          </div>
        </div>
        <button 
          onClick={handleGenerateReport}
          disabled={isGenerating}
          className={`bg-zinc-900 border border-zinc-700 text-white px-6 py-3 hover:border-pink-500 hover:text-pink-500 text-xs font-bold uppercase tracking-widest flex items-center transition-all ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isGenerating ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2"/>}
          {isGenerating ? t.compiling : t.exportBtn}
        </button>
      </div>

      {/* Enhanced Introduction Block - New Design */}
      <div className="mb-12 grid grid-cols-1 gap-6">
          <div className="bg-zinc-900/80 border-l-4 border-pink-500 p-6 rounded-r-sm shadow-lg">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                    <h3 className="text-white font-bold text-lg mb-2 flex items-center">
                        <MonitorPlay className="w-5 h-5 mr-2 text-pink-500" />
                        {t.introTitle}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
                        {t.description}
                    </p>
                </div>
                <div className="bg-black/30 px-3 py-2 rounded border border-zinc-800 text-[10px] text-zinc-500 font-mono self-start shrink-0">
                    {t.demoNote}
                </div>
            </div>
          </div>
      </div>

      {/* KPI Cards - Dark Mode */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { label: t.kpi1, value: "$ 125,000", change: "+12.5%", isPositive: true, icon: DollarSign },
          { label: t.kpi2, value: "24.8%", change: "+3.2%", isPositive: true, icon: TrendingUp },
          { label: t.kpi3, value: "$ 4,200", change: "-2.4%", isPositive: true, icon: Activity },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-zinc-900 p-6 border border-zinc-800 hover:border-pink-500/50 transition-all group relative overflow-hidden">
            <div className="absolute right-0 top-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <kpi.icon className="w-12 h-12 text-white" />
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">{kpi.label}</p>
            <h3 className="text-4xl font-light text-white mb-4 font-serif">{kpi.value}</h3>
            <div className="flex items-center">
              <span className={`text-xs font-bold ${kpi.isPositive ? 'text-pink-500' : 'text-zinc-500'}`}>
                {kpi.change}
              </span>
              <span className="text-[10px] text-zinc-600 ml-2 uppercase tracking-wide">{t.vsLast}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Growth Model */}
        <div className="bg-zinc-900 p-8 border border-zinc-800 flex flex-col">
          <div className="flex justify-between items-center mb-8">
             <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center">
              <LineChart className="w-4 h-4 mr-3 text-pink-500" /> 
              {t.chartTitle}
            </h3>
            <div className="flex space-x-2">
              {['Conservative', 'Realistic', 'Optimistic'].map((s) => (
                <button
                  key={s}
                  onClick={() => setScenario(s)}
                  className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition-all border ${
                    scenario === s 
                    ? 'bg-white text-black border-white' 
                    : 'text-zinc-600 border-transparent hover:text-white'
                  }`}
                >
                  {t.scenarios[s.toLowerCase()]}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex-grow relative h-64 w-full">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 250" preserveAspectRatio="none">
                {[0, 1, 2, 3, 4].map((i) => (
                    <line key={i} x1="0" y1={i * 50} x2="500" y2={i * 50} stroke="#27272a" strokeWidth="1" />
                ))}
                
                {currentData.points.map((val, i) => {
                    const barHeight = (val / maxData) * 250;
                    const adjustedX = (i * (500 / 6)) - 15; 
                    return (
                        <rect
                            key={i}
                            x={adjustedX}
                            y={250 - barHeight}
                            width="30"
                            height={barHeight}
                            className="fill-zinc-800 hover:fill-pink-500/30 transition-colors duration-300"
                        />
                    );
                })}

                <path
                    d={getPath(currentData.points, 500, 250)}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`${currentData.color} transition-all duration-500`}
                />
                 
                 {currentData.points.map((val, i) => {
                    const cx = i * (500 / 6);
                    const cy = 250 - (val / maxData) * 250;
                    return (
                        <circle 
                            key={`point-${i}`} cx={cx} cy={cy} r="3" 
                            className="fill-black stroke-current stroke-2"
                        />
                    )
                 })}
            </svg>
          </div>
        </div>

        {/* Budget Table */}
        <div className="bg-zinc-900 p-8 border border-zinc-800">
           <div className="flex justify-between items-center mb-8">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center">
                <PieChart className="w-4 h-4 mr-3 text-pink-500" /> 
                {t.tableTitle}
              </h3>
              <div className="flex gap-2">
                 <button onClick={() => handleSort('allocation')} className="text-zinc-500 hover:text-white transition-colors"><DollarSign className="w-4 h-4" /></button>
                 <button onClick={() => handleSort('utilization')} className="text-zinc-500 hover:text-white transition-colors"><Filter className="w-4 h-4" /></button>
              </div>
           </div>
           
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-zinc-500 uppercase tracking-wider border-b border-zinc-800">
                <th className="pb-4 font-normal">{t.tableHeaders.center}</th>
                <th className="pb-4 font-normal">{t.tableHeaders.alloc}</th>
                <th className="pb-4 font-normal text-right">{t.tableHeaders.util}</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {budgetData.map((row, idx) => (
                <tr key={idx} className="group hover:bg-white/5 transition-colors">
                  <td className="py-4 text-zinc-300 group-hover:text-white">{row.dept}</td>
                  <td className="py-4 text-zinc-500">${row.allocation.toLocaleString()}</td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end">
                      <div className="w-24 h-1 bg-zinc-800 mr-3">
                        <div 
                          className={`h-1 transition-all duration-500 ${row.utilization > 80 ? 'bg-red-500' : 'bg-pink-500'}`} 
                          style={{ width: `${row.utilization}%` }}
                        ></div>
                      </div>
                      <span className="text-white">{row.utilization}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- Page: Project Management (PM) ---
const ProjectManagement = ({ lang }) => {
  const t = translations[lang].pm;
  const [tasks, setTasks] = useState(t.tasks.map((task, i) => ({...task, id: i+1, status: i < 2 ? 'todo' : i === 2 ? 'in-progress' : 'done'})));
  
  useEffect(() => {
      setTasks(t.tasks.map((task, i) => ({...task, id: i+1, status: i < 2 ? 'todo' : i === 2 ? 'in-progress' : 'done'})));
  }, [lang]);

  const moveTask = (id, newStatus) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const Column = ({ title, status, icon: Icon }) => (
    <div className="flex-1 bg-zinc-50 p-6 border-r border-zinc-200 last:border-r-0 min-h-[600px]">
      <div className="flex items-center mb-8 text-black">
        <Icon className="w-4 h-4 mr-3 opacity-50" />
        <h3 className="text-xs font-bold uppercase tracking-widest">{title}</h3>
        <span className="ml-auto text-xs font-mono text-zinc-400 bg-white px-2 py-1 border border-zinc-200 rounded-full">
          {tasks.filter(t => t.status === status).length}
        </span>
      </div>
      
      <div className="space-y-4">
        {tasks.filter(t => t.status === status).map(task => (
          <div key={task.id} className="bg-white p-6 border border-zinc-200 shadow-sm hover:shadow-lg hover:border-pink-300 transition-all duration-300 group cursor-grab">
            <div className="flex justify-between items-start mb-4">
              <span className="text-[9px] font-bold uppercase tracking-wider text-pink-600 border border-pink-100 px-2 py-1 bg-pink-50">
                {task.tag}
              </span>
            </div>
            <h4 className="font-serif text-lg text-black mb-4">{task.title}</h4>
            <div className="flex justify-between items-center pt-4 border-t border-zinc-50">
              <div className="flex items-center">
                <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                  {task.assignee}
                </div>
              </div>
              
              <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {status !== 'todo' && (
                    <button onClick={() => moveTask(task.id, status === 'done' ? 'in-progress' : 'todo')} className="p-1 hover:text-pink-500"><ArrowRight className="w-3 h-3 rotate-180"/></button>
                )}
                {status !== 'done' && (
                    <button onClick={() => moveTask(task.id, status === 'todo' ? 'in-progress' : 'done')} className="p-1 hover:text-pink-500"><ArrowRight className="w-3 h-3"/></button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="animate-fade-in bg-zinc-50 flex-grow px-4 pt-12 pb-0">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
          <div className="mb-6 border-b border-zinc-200 pb-6 flex-shrink-0">
            <h2 className="text-4xl font-bold text-black font-serif">{t.title}</h2>
            <p className="text-zinc-500 mt-2 font-light">{t.subtitle}</p>
          </div>

      {/* Enhanced Introduction Block - New Design */}
      <div className="mb-10 grid grid-cols-1 gap-6">
          <div className="bg-white border-l-4 border-pink-500 p-6 rounded-r-sm shadow-sm">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                    <h3 className="text-black font-bold text-lg mb-2 flex items-center">
                        <MonitorPlay className="w-5 h-5 mr-2 text-pink-500" />
                        {t.introTitle}
                    </h3>
                    <p className="text-zinc-600 text-sm leading-relaxed max-w-3xl">
                        {t.description}
                    </p>
                </div>
                <div className="bg-zinc-100 px-3 py-2 rounded border border-zinc-200 text-[10px] text-zinc-500 font-mono self-start shrink-0">
                    {t.demoNote}
                </div>
            </div>
          </div>
      </div>

          <div className="flex flex-col md:flex-row border border-zinc-200 flex-grow">
            <Column title={t.cols.backlog} status="todo" icon={Calendar} />
            <Column title={t.cols.inProgress} status="in-progress" icon={Clock} />
            <Column title={t.cols.delivered} status="done" icon={CheckCircle} />
          </div>
      </div>
    </div>
  );
};

// --- Page: Contact ---
const Contact = ({ lang }) => {
  const t = translations[lang].contact;
  return (
  <div className="animate-fade-in bg-black min-h-screen flex items-center justify-center p-4">
    <div className="w-full max-w-6xl grid md:grid-cols-2 border border-zinc-800 bg-zinc-950 shadow-2xl">
      {/* Left Info Panel */}
      <div className="p-12 bg-zinc-900 border-r border-zinc-800 flex flex-col justify-between relative overflow-hidden">
         {/* Dynamic Pink Gradient Glow */}
         <div className="absolute top-0 right-0 w-96 h-96 bg-pink-600/10 rounded-full blur-[100px] animate-pulse"></div>
         
         <div className="relative z-10">
            <div className="w-16 h-16 border border-zinc-700 flex items-center justify-center mb-8 bg-black">
               <Cat className="w-8 h-8 text-pink-500" strokeWidth={1} />
            </div>
            
            <h3 className="text-5xl font-serif font-bold text-white mb-8 leading-none">{t.title}</h3>
            <p className="text-zinc-400 mb-16 font-light leading-relaxed border-l-2 border-pink-500 pl-6 max-w-sm">
                {t.desc}
            </p>
            
            <div className="space-y-8">
                <div className="group">
                    <span className="block text-[10px] font-bold text-zinc-600 tracking-widest uppercase mb-1 group-hover:text-pink-500 transition-colors">HQ</span>
                    <span className="font-serif text-xl tracking-wide text-white block">Harrison, New Jersey, 07029, USA</span>
                </div>
                <div className="group">
                    <span className="block text-[10px] font-bold text-zinc-600 tracking-widest uppercase mb-1 group-hover:text-pink-500 transition-colors">TEL</span>
                    <span className="font-serif text-xl tracking-wide text-white block">551-254-3303</span>
                </div>
                <div className="group">
                    <span className="block text-[10px] font-bold text-zinc-600 tracking-widest uppercase mb-1 group-hover:text-pink-500 transition-colors">MAIL</span>
                    <span className="font-serif text-xl tracking-wide text-white block">YZLSmartOps@gmail.com</span>
                </div>
            </div>
         </div>
      </div>

      {/* Right Form Panel */}
      <div className="p-12 bg-black relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
        <h2 className="text-xs font-bold text-pink-500 mb-10 uppercase tracking-[0.2em]">{t.formTitle}</h2>
        <form className="space-y-10 relative z-10" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-10">
            <div className="group relative">
              <input type="text" className="peer w-full bg-transparent border-b border-zinc-800 py-3 text-white focus:border-pink-500 outline-none transition-all placeholder-transparent" id="name" placeholder={t.placeholders.name} />
              <label htmlFor="name" className="absolute left-0 -top-3 text-[10px] font-bold text-zinc-500 uppercase transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-3 peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-pink-500">{t.labels.name}</label>
            </div>
            <div className="group relative">
              <input type="text" className="peer w-full bg-transparent border-b border-zinc-800 py-3 text-white focus:border-pink-500 outline-none transition-all placeholder-transparent" id="company" placeholder={t.placeholders.company} />
              <label htmlFor="company" className="absolute left-0 -top-3 text-[10px] font-bold text-zinc-500 uppercase transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-3 peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-pink-500">{t.labels.company}</label>
            </div>
          </div>
          
          <div className="group relative">
             <input type="email" className="peer w-full bg-transparent border-b border-zinc-800 py-3 text-white focus:border-pink-500 outline-none transition-all placeholder-transparent" id="email" placeholder={t.placeholders.email} />
             <label htmlFor="email" className="absolute left-0 -top-3 text-[10px] font-bold text-zinc-500 uppercase transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-3 peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-pink-500">{t.labels.email}</label>
          </div>
          
          <div className="group">
            <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-4">{t.labels.type}</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                {t.types.map((type, i) => (
                    <label key={i} className="flex items-center space-x-3 cursor-pointer group/item">
                        <div className="w-4 h-4 border border-zinc-700 rounded-sm flex items-center justify-center group-hover/item:border-pink-500 transition-colors">
                            <div className="w-2 h-2 bg-pink-500 opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                        </div>
                        <span className="text-xs text-zinc-400 group-hover/item:text-white transition-colors">{type}</span>
                    </label>
                ))}
            </div>
          </div>
          
          <div className="group relative pt-4">
            <textarea rows="3" className="peer w-full bg-transparent border-b border-zinc-800 py-2 text-white focus:border-pink-500 outline-none transition-all placeholder-transparent" id="desc" placeholder={t.placeholders.desc}></textarea>
            <label htmlFor="desc" className="absolute left-0 top-1 text-[10px] font-bold text-zinc-500 uppercase transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-6 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-pink-500">{t.labels.desc}</label>
          </div>
          
          <button className="w-full bg-pink-600 text-white hover:bg-white hover:text-black font-bold py-5 transition-all uppercase text-xs tracking-[0.2em] flex items-center justify-center group/btn">
            {t.btn} <ArrowRight className="w-4 h-4 ml-3 group-hover/btn:translate-x-2 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  </div>
  );
};

// --- Main App Entry ---
const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [lang, setLang] = useState('en');
  const [modal, setModal] = useState(null); // 'careers', 'legal', null
  const t = translations[lang].footer; // Access footer translations

  // Add Scroll to Top Effect
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Modal Content
  const modalContent = {
    careers: {
      title: t.careersTitle,
      body: t.careersBody
    },
    legal: {
      title: t.legalTitle,
      body: t.legalBody
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home setActiveTab={setActiveTab} lang={lang} />;
      case 'services': return <Services setActiveTab={setActiveTab} lang={lang} />;
      case 'finance': return <FinancialDashboard lang={lang} />;
      case 'pm': return <ProjectManagement lang={lang} />;
      case 'contact': return <Contact lang={lang} />;
      default: return <Home setActiveTab={setActiveTab} lang={lang} />;
    }
  };

  return (
    <div className="min-h-screen bg-black font-sans text-zinc-300 flex flex-col relative">
       {/* Modal Overlay */}
       {modal && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/90 backdrop-blur-sm animate-fade-in" onClick={() => setModal(null)}>
            <div className="bg-zinc-950 border border-zinc-800 p-10 rounded-none max-w-lg w-full relative shadow-2xl" onClick={e => e.stopPropagation()}>
                <button onClick={() => setModal(null)} className="absolute top-6 right-6 text-zinc-500 hover:text-pink-500 transition-colors"><X className="w-6 h-6" /></button>
                <h3 className="text-2xl font-serif font-bold text-white mb-6 flex items-center">
                    {modal === 'careers' ? <Briefcase className="mr-4 text-pink-500 w-6 h-6"/> : <Scale className="mr-4 text-pink-500 w-6 h-6"/>}
                    {modalContent[modal].title}
                </h3>
                <div className="text-zinc-400 whitespace-pre-line leading-relaxed text-sm font-light">
                    {modalContent[modal].body}
                </div>
            </div>
         </div>
       )}

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} lang={lang} setLang={setLang} />
      <main className="flex-grow flex flex-col">
        {renderContent()}
      </main>
      
      {/* Enhanced Footer with Interactivity */}
      <footer className="bg-black border-t border-zinc-900 py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
          {/* Animated Cat Logo */}
          <div 
            className="mb-10 group cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            title="Back to Top"
          >
             <Cat className="w-10 h-10 text-zinc-800 group-hover:text-pink-500 transition-all duration-500 stroke-1 group-hover:-translate-y-2 group-hover:scale-110" />
          </div>
          
          {/* Interactive Links with Icons */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
             <button 
                onClick={() => setActiveTab('services')}
                className="group flex items-center space-x-3 text-xs tracking-widest text-zinc-500 uppercase hover:text-white transition-colors"
             >
                <div className="p-2 rounded-full bg-zinc-900 group-hover:bg-pink-500/10 transition-colors">
                    <Sparkles className="w-4 h-4 group-hover:text-pink-500 transition-colors" />
                </div>
                <span>{t.services}</span>
             </button>

             <button 
                onClick={() => setModal('careers')}
                className="group flex items-center space-x-3 text-xs tracking-widest text-zinc-500 uppercase hover:text-white transition-colors"
             >
                <div className="p-2 rounded-full bg-zinc-900 group-hover:bg-pink-500/10 transition-colors">
                    <Briefcase className="w-4 h-4 group-hover:text-pink-500 transition-colors" />
                </div>
                <span>{t.careers}</span>
             </button>

             <button 
                onClick={() => setModal('legal')}
                className="group flex items-center space-x-3 text-xs tracking-widest text-zinc-500 uppercase hover:text-white transition-colors"
             >
                <div className="p-2 rounded-full bg-zinc-900 group-hover:bg-pink-500/10 transition-colors">
                    <ShieldCheck className="w-4 h-4 group-hover:text-pink-500 transition-colors" />
                </div>
                <span>{t.legal}</span>
             </button>
          </div>

          {/* Info */}
          <div className="text-center space-y-3 border-t border-zinc-900/50 pt-8 w-full">
              <div className="flex items-center justify-center space-x-2 text-zinc-600 text-[10px] tracking-widest uppercase group cursor-default hover:text-pink-500 transition-colors">
                <MapPin className="w-3 h-3" />
                <span>Harrison, New Jersey, 07029, USA</span>
              </div>
              <p className="text-zinc-700 text-[10px]">
                &copy; 2025 YZL SmartOps Consulting LLC. {t.rights}
              </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;// Paste your full App.js code here