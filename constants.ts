
import { Template, Post, User, Banner } from './types';

export const TEMPLATE_CATEGORIES = ['爆款封面', '干货排版', '极简语录', '穿搭拼图', '旅行打卡', '情感共鸣'];

export const FORMATS = [
  { 
    id: 'xiaohongshu', 
    label: '小红书', 
    subLabel: '3:4 黄金比例', 
    ratio: { w: 600, h: 800 }, 
    color: 'from-pink-500 to-rose-500',
    icon: 'BookOpen' 
  },
  { 
    id: 'wechat', 
    label: '公众号', 
    subLabel: '2.35:1 头图', 
    ratio: { w: 900, h: 383 }, 
    color: 'from-emerald-500 to-green-600',
    icon: 'MessageCircle'
  },
  { 
    id: 'video', 
    label: '视频号', 
    subLabel: '6:7 半屏封面', 
    ratio: { w: 1080, h: 1260 }, 
    color: 'from-orange-400 to-amber-500',
    icon: 'PlayCircle'
  },
  { 
    id: 'douyin', 
    label: '抖音', 
    subLabel: '9:16 全屏', 
    ratio: { w: 1080, h: 1920 }, 
    color: 'from-slate-800 to-black',
    icon: 'Music2'
  }
];

export const PRESET_STYLES = [
  { id: 'minimalist', label: '简约质感', color: 'from-gray-200 to-slate-200' }, 
  { id: 'vibrant', label: '活力趣味', color: 'from-orange-200 to-rose-200' }, 
  { id: 'vintage', label: '复古胶片', color: 'from-amber-100 to-orange-100' },
  { id: 'poster', label: '大字海报', color: 'from-blue-200 to-cyan-200' }, 
  { id: 'acid', label: '酸性设计', color: 'from-purple-200 to-pink-200' }, 
  { id: 'collage', label: '艺术拼贴', color: 'from-yellow-100 to-green-100' },
  { id: 'zen', label: '新中式', color: 'from-stone-200 to-stone-300' }, 
  { id: 'geek', label: '极客故障', color: 'from-indigo-900 to-purple-900' },
  { id: 'clay', label: '3D黏土', color: 'from-pink-100 to-purple-100' },
  { id: 'y2k', label: '千禧辣妹', color: 'from-pink-400 to-purple-400' },
];

export const PALETTES = [
    { id: 'p1', colors: ['#FF9A9E', '#FECFEF'] },
    { id: 'p2', colors: ['#a18cd1', '#fbc2eb'] },
    { id: 'p3', colors: ['#84fab0', '#8fd3f4'] },
    { id: 'p4', colors: ['#e0c3fc', '#8ec5fc'] },
    { id: 'p5', colors: ['#43e97b', '#38f9d7'] },
    { id: 'p6', colors: ['#fa709a', '#fee140'] },
    { id: 'p7', colors: ['#2E3192', '#1BFFFF'] },
    { id: 'p8', colors: ['#667eea', '#764ba2'] },
];

export const FONTS = [
    { id: 'sans', label: '通用无衬线' },
    { id: 'serif', label: '优雅衬线' },
    { id: 'mono', label: '代码风格' },
    { id: 'hand', label: '手写体' },
];

export const TEMPLATES: Template[] = [
  { id: '1', name: '吸睛标题封面', category: '爆款封面', previewColor: 'bg-gradient-to-br from-red-50 to-pink-50', icon: 'Type' },
  { id: '2', name: '知识点清单', category: '干货排版', previewColor: 'bg-gradient-to-br from-blue-50 to-cyan-50', icon: 'Layout' },
  { id: '3', name: '日系胶片感', category: '旅行打卡', previewColor: 'bg-gradient-to-br from-orange-50 to-amber-50', icon: 'Camera' },
  { id: '4', name: '情绪文字卡', category: '极简语录', previewColor: 'bg-gradient-to-br from-gray-50 to-slate-200', icon: 'Type' },
  { id: '5', name: 'OOTD穿搭', category: '穿搭拼图', previewColor: 'bg-gradient-to-br from-purple-50 to-fuchsia-50', icon: 'Image' },
  { id: '6', name: '对比测评', category: '干货排版', previewColor: 'bg-gradient-to-br from-green-50 to-emerald-50', icon: 'Layout' },
];

export const BANNERS: Banner[] = [
  { id: '1', imageUrl: 'https://picsum.photos/800/400?random=201', title: 'Viral Typography', subtitle: '爆款字体设计指南', color: 'from-pink-500 to-red-500' },
  { id: '2', imageUrl: 'https://picsum.photos/800/400?random=202', title: 'Minimalist Layouts', subtitle: '留白的艺术', color: 'from-gray-500 to-slate-500' },
  { id: '3', imageUrl: 'https://picsum.photos/800/400?random=203', title: 'Color Theory', subtitle: '小红书配色美学', color: 'from-blue-500 to-indigo-500' },
];

export const MOCK_POSTS: Post[] = [
  { 
    id: '1', 
    imageUrl: 'https://picsum.photos/400/500?random=11', 
    title: '如何用AI生成高赞封面？', 
    author: '设计实验室', 
    tag: '干货教程',
    publishDate: '2小时前',
    prompt: 'A minimalist poster design, bold typography "Viral Cover", vibrant contrasting colors, memphis style patterns, high quality graphic design.' 
  },
  { 
    id: '2', 
    imageUrl: 'https://picsum.photos/400/500?random=12', 
    title: '治愈系风景壁纸分享', 
    author: '云游四方', 
    publishDate: '昨天',
    prompt: 'Ghibli style landscape, lush green hills, fluffy clouds, blue sky, peaceful atmosphere, anime art style.'
  },
  { 
    id: '3', 
    imageUrl: 'https://picsum.photos/400/500?random=13', 
    title: '极简主义生活指南', 
    author: 'Less is More', 
    tag: '生活美学',
    publishDate: '3天前',
    prompt: 'Clean room interior, japanese minimalist style, soft sunlight, wood furniture, white walls, cozy atmosphere.'
  },
  { 
    id: '4', 
    imageUrl: 'https://picsum.photos/400/500?random=14', 
    title: '赛博朋克色调参数', 
    author: '光影猎手', 
    publishDate: '1周前',
    prompt: 'Cyberpunk street photography, neon signs, rainy night, reflection on wet ground, blue and pink color grading.'
  },
  { 
    id: '5', 
    imageUrl: 'https://picsum.photos/400/500?random=15', 
    title: '咖啡店拍照姿势合集', 
    author: '每日拿铁', 
    publishDate: '2023-10-20',
    prompt: 'Portrait of a girl in a cafe, holding a coffee cup, candid shot, warm lighting, bokeh background, cinematic look.'
  },
];

export const CURRENT_USER: User = {
  name: 'Jay同学',
  id: '8172789900',
  avatar: 'https://picsum.photos/200/200?random=99',
  bio: 'AI 创意设计师 | 探索视觉的边界',
};
