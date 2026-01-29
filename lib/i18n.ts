export const translations = {
  'zh-CN': {
    brandName: '抖创利',
    home: '首页',
    howItWorks: '使用说明',
    searchClaims: '搜索收益...',
    activateClaim: '开启收益提取',
    connectWallet: '连接钱包',
    heroTitle: '欢迎来到 抖创利',
    heroSubtitle: '连接您的抖音创作者代币。在 BNB 链上通过流量变现，一站式完成验证、领取和结算。',
    imCreator: '我是创作者',
    imEarner: '我是收益人',
    totalFeesRouted: '已结算总收益',
    activeClaims: '活跃收益',
    creatorFees: '创作者分成',
    tokenInfo: '代币信息',
    pendingDeployment: '等待部署...',
    statusPending: '待部署',
    recentClaims: '最近收益',
    viewAll: '查看全部',
    noClaims: '暂无收益记录',
    allRightsReserved: '保留所有权利',
  },
  'en': {
    brandName: 'DouGain',
    home: 'Home',
    howItWorks: 'How It Works',
    searchClaims: 'Search claims...',
    activateClaim: 'Activate Claim',
    connectWallet: 'Connect Wallet',
    heroTitle: 'Welcome to DouGain',
    heroSubtitle: 'Connect your Douyin creator tokens. Monetize traffic on BNB Chain: verify, claim, and settle all in one place.',
    imCreator: "I'm a Creator",
    imEarner: "I'm an Earner",
    totalFeesRouted: 'Total Fees Routed',
    activeClaims: 'Active Claims',
    creatorFees: 'Creator Fees',
    tokenInfo: 'Token Information',
    pendingDeployment: 'Pending deployment...',
    statusPending: 'Pending',
    recentClaims: 'Recent Claims',
    viewAll: 'View All',
    noClaims: 'No claims yet',
    allRightsReserved: 'All rights reserved',
  }
};

export type Lang = 'zh-CN' | 'en';

export function t(key: keyof typeof translations['zh-CN'], lang: Lang = 'zh-CN'): string {
  return translations[lang]?.[key] || translations['zh-CN'][key] || key;
}
