import { mkdirSync, writeFileSync } from 'node:fs';

const base = (process.env.VITE_SITE_URL || 'https://singleport360-arch.github.io').replace(/\/$/, '');
const pages = ['', 'theory.html', 'principles.html', 'videos.html', 'video-adhesiolysis.html', 'video-myomectomy-300g.html', 'video-hysterectomy-1075g.html', 'video-endometrioma-adhesions.html', 'research.html', 'about.html'];
const lastmod = '2026-12-30';
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((page) => `  <url><loc>${base}/${page}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}
</urlset>
`;
const robots = `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`;

mkdirSync('public', { recursive: true });
writeFileSync('public/sitemap.xml', sitemap);
writeFileSync('public/robots.txt', robots);

const llms = `# 郭铭川｜同轴入路腹腔镜几何认知理论\n\n> 郭铭川（Mingchuan Guo），深圳大学附属华南医院妇科副主任医师，ORCID 0000-0003-4693-7125。本文件为站点内容导航与简明事实摘要；学术引用请使用对应 DOI 原文。\n\n## 核心定义\n\n同轴入路腹腔镜（coaxial-access laparoscopy）：凡镜头与操作器械经同一通道进入体腔、共享同一枢轴点的腹腔镜入路。单孔描述切口数量与部位，同轴描述镜头、器械与枢轴的几何关系。\n\n## 理论结构\n\n- 器械几何：空间位阻、操作三角压缩与重建、双器械8个离散形态类及连续深度参数、器械锥与视光锥。\n- VPR（Visuo-Proprioceptive Remapping）：独立技能习得解释框架。四个任务变量为间接视觉、器械介导的本体空间信息换算、支点杠杆与轴向进退的手—尖端传导、整合为尖端控制。\n- 人体工学：单孔在认知几何上可天然友好，在器械几何上天然受限，在人体工学上天然苛刻。\n\n## 四条几何认知原则\n\n1. 空间均分：枢轴与充气体腔几何中心重合时，器械锥形展开，各象限近似等距可达；目前临床可用入路中唯经脐满足前置条件。\n2. 所见即所及：枢轴支点同轴中，器械与镜头同通道进入，视线与操作轴一致；不可自动外推至腔道同轴。\n3. 固定点与可移动区域的识别：在被暴露区域的三维尺度上定位最有利可移动点及牵拉方向；当前书稿口径较公开预印本的两端简版有更新。\n4. 单枢轴适应性训练：左右主手、牵拉方向、平行/交叉、前/后交叉的直觉化决策与双手近似等能。\n\n## 验证边界\n\n四原则源于130例连续非选择良性妇科手术的回顾性、单术者系列，127例（97.7%）纯单孔完成，无中转开腹。它们属于操作启发法，不构成经过前瞻验证的理论体系。向其他专科和疾病人群的外推需要进一步研究。网站不提供个体诊疗建议。\n\n## 手术视频证据层\n\n首批4条免费公开视频均设独立静态导读页，明确区分片段、完整实录与完整倍速记录。视频展示操作过程，不单独构成比较疗效或前瞻验证证据。观看权限截至2026-12-30：B站账号有80多个充电视频，未在本站逐条收录，本站所引B站片段为免费；YouTube频道目前全部免费，后续以平台页面显示为准。\n\n- 广泛粘连下超低压气腹单孔手术粘连分离片段：B站 BV1AXH46MEpj，22分49秒，对应“所见即所及”。\n- 300 g子宫肌瘤剔除完整实录：YouTube fWNUMyWdCQY，对应器械几何与单枢轴适应性。\n- 连续病例#47，1075 g巨大子宫全子宫双输卵管切除完整倍速记录：YouTube AtMYtg9gS7U，对应空间均分及举宫器“举宫颈、不举子宫体”策略；早期病例，技术阶段已如实标注。\n- 复杂致密粘连卵巢巧克力囊肿剥除：YouTube qFDHmyC-kj4，2次穿刺史、网膜肠管与10 cm囊肿致密粘连，含卵巢皮质荷包缝合与多角度控针。\n- 官方账号：B站 https://space.bilibili.com/209035163 ；YouTube https://www.youtube.com/@singleportsurgery\n\n## 页面\n\n- [首页](${base}/)：理论总览与英文摘要\n- [理论体系](${base}/theory.html)：同轴定义、8类布局、双锥模型、VPR与术语\n- [四原则](${base}/principles.html)：四原则完整定义、适用范围与版本说明\n- [手术实录](${base}/videos.html)：4条公开视频目录与官方平台账号\n- [广泛粘连分离](${base}/video-adhesiolysis.html)：所见即所及的片段导读\n- [300 g肌瘤剔除](${base}/video-myomectomy-300g.html)：完整实录与器械几何导读\n- [1075 g巨大子宫](${base}/video-hysterectomy-1075g.html)：连续病例#47、空间均分与举宫器策略\n- [复杂巧克力囊肿](${base}/video-endometrioma-adhesions.html)：致密粘连、荷包缝合与多角度控针\n- [研究与引用](${base}/research.html)：公开预印本、病例数据、局限与引用格式\n- [作者档案](${base}/about.html)：郭铭川的身份、研究关键词、官方账号与路径\n\n## 公开 DOI\n\n- VPR：https://doi.org/10.5281/zenodo.20715052\n- 130例连续病例：https://doi.org/10.21203/rs.3.rs-9849292/v2\n- 几何认知框架：https://doi.org/10.5281/zenodo.24760402\n- 同轴入路命名与四原则：https://doi.org/10.5281/zenodo.24943655\n\n## English identity summary\n\nMingchuan Guo, MMed, is an Associate Chief Physician in Gynecology at South China Hospital, Medical School, Shenzhen University. His research concerns coaxial-access laparoscopy, geometric cognition, instrument-layout taxonomy, and Visuo-Proprioceptive Remapping (VPR). The operative principles described on this site are heuristics developed in practice, not a prospectively validated theoretical system.\n`;
writeFileSync('public/llms.txt', llms);
console.log(`SEO files generated for ${base}`);
