import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, ArrowLeft, Sparkles, Compass, FileText, MessageCircle,
  BookOpen, ShieldCheck, UploadCloud, Check, ChevronRight, Target,
  Search, Download, Languages, Menu, X, Plus, CircleAlert, CircleCheck,
  GitCompare, WandSparkles, LockKeyhole, Clock3, MoreHorizontal,
  BriefcaseBusiness, GraduationCap, HeartHandshake, Send, RotateCcw,
  SlidersHorizontal, FileDown, Eye, Lightbulb, ChartNoAxesCombined,
  ListChecks, ExternalLink, Copy, Trash2
} from 'lucide-react';
import './styles.css';

const nav = [
  { id: 'home', label: '首页', en: 'Home', icon: Compass },
  { id: 'interview', label: '认识自己', en: 'Discover', icon: HeartHandshake },
  { id: 'directions', label: '职业方向', en: 'Directions', icon: Target },
  { id: 'resume', label: '简历工作台', en: 'Resume Studio', icon: FileText },
  { id: 'knowledge', label: '投递指南', en: 'Playbook', icon: BookOpen },
];

const interviews = [
  {
    eyebrow: '不是测评，是一次认真交谈',
    q: '如果先不考虑“应该”，你最近对什么事情最有好奇心？',
    hint: '可以是一门课、一次项目、一个行业现象，甚至是一件你总想弄明白的小事。',
    answer: '我喜欢观察一个产品为什么有人用、有人不用。上学期做校园二手平台时，我最投入的不是写代码，而是访谈同学、整理问题，再和开发一起改流程。'
  },
  {
    eyebrow: '从真实经历里找线索',
    q: '哪段经历让你觉得“这件事我做得还不错”？',
    hint: '不用是正式工作。课程、社团、志愿服务、个人项目都可以。',
    answer: '在校融媒体中心做过一次招新改版。我整理了近两年的报名数据，发现很多人在第二步流失，于是缩短表单并重写文案，最终完成报名的人数比上一届多了 38%。'
  },
  {
    eyebrow: '诚实面对犹豫',
    q: '你在“继续本专业”和“换一条路”之间，真正担心的是什么？',
    hint: '我们不会催你做决定。把顾虑说清楚，本身就是定位的一部分。',
    answer: '担心转产品会显得经历不垂直，也怕自己没有正式产品实习。但我不想做纯开发，更喜欢连接用户、数据和团队。'
  },
  {
    eyebrow: '看见你的现实边界',
    q: '你希望下一份机会满足哪些条件？哪些可以妥协？',
    hint: '城市、收入、成长速度、团队氛围、行业、稳定性都可以谈。',
    answer: '优先上海或杭州，希望能接触真实业务和用户；公司大小可以妥协，薪资不是第一位，但希望有清晰带教。'
  },
  {
    eyebrow: '把方向变成行动',
    q: '未来 90 天，你愿意为新方向补上什么证据？',
    hint: '不承诺宏大改变，只选择一个可完成、能被验证的动作。',
    answer: '把校园平台整理成完整案例，再做一次针对真实产品的增长分析，同时集中投递产品运营和数据运营实习。'
  },
];

const directionData = [
  {
    role: '产品运营', fit: 86, tone: 'mint', label: '首选方向',
    why: ['对用户行为和流程问题敏感', '有访谈、数据整理与跨团队协作证据', '专业背景能支撑业务与技术沟通'],
    gap: '需要补一个完整的运营闭环案例', action: '将校园二手平台写成「洞察—方案—结果—复盘」案例'
  },
  {
    role: '数据运营', fit: 78, tone: 'violet', label: '相邻方向',
    why: ['愿意从数据中寻找问题', 'Excel / SQL 基础可快速转化', '适合从业务支持型岗位切入'],
    gap: '数据工具证据偏弱', action: '用公开数据完成一份可复现的业务分析'
  },
  {
    role: '用户研究助理', fit: 71, tone: 'amber', label: '探索方向',
    why: ['访谈过程带来明显投入感', '能够提炼非结构化反馈', '对人的动机有持续好奇'],
    gap: '研究方法与作品集不足', action: '完成 5 位目标用户访谈并产出洞察地图'
  },
];

const initialBullets = [
  '通过访谈 12 名学生并分析报名漏斗，定位招新流程第二步流失问题',
  '重构报名表单与核心文案，将字段由 18 项缩减至 9 项，完成率提升 38%',
  '协同设计与内容团队在 7 天内上线新流程，累计获得 260+ 份有效报名'
];

const knowledge = [
  { tag: '中国', title: '应届生的一页中文简历，顺序怎么定？', desc: '教育、项目、实习谁先谁后，取决于你的目标岗位和最强证据。', time: '6 分钟', icon: GraduationCap },
  { tag: 'ATS', title: '机器能读懂的简历，比“好看”更重要', desc: '单栏、标准标题、真实关键词，以及为什么不要用图标代替文字。', time: '8 分钟', icon: ListChecks },
  { tag: '转行', title: '经历不垂直，不等于没有一条主线', desc: '用可迁移能力重组多段经历，但不虚构不存在的关联。', time: '7 分钟', icon: GitCompare },
  { tag: '空窗期', title: '如何解释一段空窗，而不为自己辩解', desc: '简历负责交代事实，求职信和面试负责补足背景与成长。', time: '5 分钟', icon: Clock3 },
  { tag: '全球规则', title: '照片、年龄与地址：各国规则速查', desc: '美国、加拿大、英国、新西兰默认不放；欧洲大陆按国家核对。', time: '9 分钟', icon: Languages },
  { tag: '投递策略', title: '不要海投：建立你的轻量投递实验', desc: '用岗位簇、版本和反馈记录，把每 10 次投递变成一次学习。', time: '10 分钟', icon: ChartNoAxesCombined },
];

function App() {
  const [page, setPage] = useState('home');
  const [english, setEnglish] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [interviewStep, setInterviewStep] = useState(0);
  const [answer, setAnswer] = useState(interviews[0].answer);
  const [resumeLang, setResumeLang] = useState('cn');
  const [resumePanel, setResumePanel] = useState('edit');
  const [exportOpen, setExportOpen] = useState(false);
  const [imported, setImported] = useState(false);
  const [bullets, setBullets] = useState(initialBullets);

  const go = (next) => { setPage(next); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const progress = page === 'home' ? 0 : page === 'interview' ? 24 : page === 'directions' ? 48 : page === 'resume' ? 76 : 100;

  return (
    <div className="app-shell">
      <Header page={page} go={go} english={english} setEnglish={setEnglish} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      {page !== 'home' && <JourneyBar progress={progress} />}
      <main>
        {page === 'home' && <Home go={go} english={english} />}
        {page === 'interview' && <Interview step={interviewStep} setStep={setInterviewStep} answer={answer} setAnswer={setAnswer} go={go} />}
        {page === 'directions' && <Directions go={go} />}
        {page === 'resume' && <ResumeStudio lang={resumeLang} setLang={setResumeLang} panel={resumePanel} setPanel={setResumePanel} setExportOpen={setExportOpen} imported={imported} setImported={setImported} bullets={bullets} setBullets={setBullets} />}
        {page === 'knowledge' && <Knowledge />}
      </main>
      <Footer go={go} />
      {exportOpen && <ExportModal onClose={() => setExportOpen(false)} lang={resumeLang} />}
    </div>
  );
}

function Header({ page, go, english, setEnglish, mobileOpen, setMobileOpen }) {
  return (
    <header className="topbar">
      <button className="brand" onClick={() => go('home')} aria-label="返回首页">
        <span className="brand-mark"><span></span><span></span></span>
        <span className="brand-type">有向<small>YOUR NORTH</small></span>
      </button>
      <nav className={mobileOpen ? 'nav-open' : ''}>
        {nav.map(item => <button key={item.id} className={page === item.id ? 'active' : ''} onClick={() => go(item.id)}>{english ? item.en : item.label}</button>)}
      </nav>
      <div className="top-actions">
        <button className="language-btn" onClick={() => setEnglish(!english)}><Languages size={16} /> {english ? '中' : 'EN'}</button>
        <button className="nav-cta" onClick={() => go('interview')}>{english ? 'Start' : '开始梳理'} <ArrowRight size={15} /></button>
        <button className="menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

function JourneyBar({ progress }) {
  return <div className="journey"><span style={{ width: `${progress}%` }} /></div>;
}

function Home({ go, english }) {
  return (
    <>
      <section className="hero">
        <div className="hero-orbit orbit-a"></div><div className="hero-orbit orbit-b"></div>
        <div className="hero-copy reveal">
          <div className="eyebrow"><Sparkles size={15} /> {english ? 'A career companion that listens first' : '一个先倾听，再建议的职业伙伴'}</div>
          <h1>{english ? <>See your path.<br/><em>Tell your story.</em></> : <>先把你看清，<br/><em>再把你写好。</em></>}</h1>
          <p>{english ? 'For students and early-career explorers. Find a direction through thoughtful dialogue, then build Chinese and English resumes that sound like you.' : '为大学在读、应届毕业生与职场新人而做。通过有温度的深度对话，找到职业方向；再把真实的你，写成一份有说服力的中英文简历。'}</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => go('interview')}>{english ? 'Begin my story' : '从认识自己开始'} <ArrowRight size={18}/></button>
            <button className="text-btn" onClick={() => go('resume')}><Eye size={17}/> {english ? 'View demo workspace' : '先看看示例工作台'}</button>
          </div>
          <div className="trust-line"><ShieldCheck size={17}/><span>{english ? 'Your story stays yours · Delete anytime · Never used for ads' : '你的经历只属于你 · 可随时删除 · 不用于广告画像'}</span></div>
        </div>
        <div className="hero-visual reveal delay-1">
          <div className="conversation-card">
            <div className="conversation-top"><span className="guide-avatar">向</span><div><b>方向伙伴</b><small>正在认真听你说</small></div><span className="online-dot"></span></div>
            <p>“你说自己没有正式产品实习，但刚才那段招新改版里，其实已经出现了用户洞察、漏斗分析和跨团队推动。”</p>
            <div className="insight-chip"><Lightbulb size={16}/><span>也许你缺的不是经历，<b>而是看见经历的方式。</b></span></div>
            <div className="reply-preview"><span>我好像从来没这样想过…</span><Send size={16}/></div>
          </div>
          <div className="floating-note note-one"><span>职业线索</span><b>用户洞察 × 数据意识</b></div>
          <div className="floating-note note-two"><CircleCheck size={18}/><span><b>不是替你决定</b><small>每条建议都有依据</small></span></div>
        </div>
      </section>

      <section className="signal-strip">
        <span>不是人格测试</span><i></i><span>不是一键套模板</span><i></i><span>不虚构你的经历</span><i></i><span>不替你自动投递</span>
      </section>

      <section className="story-section section-pad">
        <div className="section-heading"><span>01 · 从混乱到清晰</span><h2>你不是“没方向”，<br/>只是线索还没有被好好整理。</h2><p>有向不会用几道选择题定义你。我们从具体经历出发，一起找出你反复表现出的兴趣、能力、价值感与现实边界。</p></div>
        <div className="path-cards">
          {[
            {n:'01', icon: MessageCircle, title:'把经历说出来', text:'不管是空窗、转行念头，还是“看起来没用”的社团经历，都可以诚实说。'},
            {n:'02', icon: Compass, title:'把线索连起来', text:'从兴趣、能力证据、目标条件与岗位需求中，形成 1+2 个可验证方向。'},
            {n:'03', icon: FileText, title:'把自己写清楚', text:'分别按中国与英语国家规则，生成可持续修改的中文简历和 English resume。'}
          ].map(({n, icon:Icon, title, text}) => <article key={n} className="path-card"><div className="path-icon"><Icon/></div><span>{n}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="difference-section section-pad">
        <div className="difference-card">
          <div className="diff-copy"><span className="section-kicker">为什么不直接生成？</span><h2>好简历不是写出来的，<br/>是问出来的。</h2><p>当经历不够“标准”，模板只会放大焦虑。我们先追问情境、行动与结果，区分事实和推断，再把表达权交还给你。</p><button className="light-btn" onClick={() => go('interview')}>体验一次深度追问 <ArrowRight size={17}/></button></div>
          <div className="question-stack">
            <div className="q-card q1"><small>表面问题</small><b>“我没有相关经历，怎么办？”</b></div>
            <div className="q-card q2"><small>继续往下问</small><b>“哪次你主动发现了一个问题，并推动别人一起解决？”</b></div>
            <div className="q-card q3"><small>找到可验证证据</small><b>完成率提升 38% · 访谈 12 人 · 7 天推动上线</b></div>
          </div>
        </div>
      </section>

      <section className="global-section section-pad">
        <div className="section-heading compact"><span>02 · 一份经历，两种叙事</span><h2>中文简历和 English resume，<br/>不是逐字翻译。</h2></div>
        <div className="global-grid">
          <div className="resume-paper cn-paper"><div className="paper-head"><b>示例同学</b><span>产品运营 · 应届生</span></div><div className="paper-rule"></div><h4>项目经历</h4><b>校园二手平台 · 用户增长负责人</b><p>• 访谈 12 名学生并分析转化漏斗，识别关键流失节点</p><p>• 重构报名流程，完成率提升 38%</p><div className="paper-label">中文 · 业务语境优先</div></div>
          <div className="translation-bridge"><Languages/><span>不是翻译</span><b>是重写</b><ArrowRight/></div>
          <div className="resume-paper en-paper"><div className="paper-head"><b>DEMO USER</b><span>PRODUCT OPERATIONS</span></div><div className="paper-rule"></div><h4>PROJECT EXPERIENCE</h4><b>Campus Marketplace · Growth Lead</b><p>• Identified a key drop-off through 12 user interviews and funnel analysis</p><p>• Streamlined onboarding, increasing completion by 38%</p><div className="paper-label">English · Impact first</div></div>
        </div>
      </section>

      <section className="home-cta section-pad"><div><span>你的下一步，不必一次想清楚。</span><h2>先从一段真实经历开始。</h2></div><button className="cream-btn" onClick={() => go('interview')}>开始我的职业梳理 <ArrowRight/></button></section>
    </>
  );
}

function Interview({ step, setStep, answer, setAnswer, go }) {
  const item = interviews[step];
  const next = () => {
    if (step < interviews.length - 1) { setStep(step + 1); setAnswer(interviews[step + 1].answer); }
    else go('directions');
  };
  const prev = () => { if (step > 0) { setStep(step - 1); setAnswer(interviews[step - 1].answer); } };
  return (
    <section className="workspace-page interview-page">
      <aside className="flow-sidebar">
        <div className="flow-label">深度访谈</div>
        <h2>慢一点，<br/>把自己说清楚。</h2>
        <p>没有标准答案，也不会因为某一句话替你下结论。</p>
        <div className="step-list">
          {['当下状态','经历线索','犹豫与选择','现实边界','下一步行动'].map((x,i)=><button key={x} className={i===step?'current':i<step?'done':''} onClick={()=>{setStep(i);setAnswer(interviews[i].answer)}}><span>{i<step?<Check size={14}/>:i+1}</span>{x}</button>)}
        </div>
        <div className="privacy-note"><LockKeyhole size={18}/><span><b>这段对话默认私密</b><small>你可以跳过任何不想回答的问题</small></span></div>
      </aside>
      <div className="interview-main">
        <div className="interview-progress"><span>问题 {step+1} / {interviews.length}</span><div><i style={{width:`${(step+1)/interviews.length*100}%`}}></i></div><span>约 6 分钟</span></div>
        <div className="question-area reveal" key={step}>
          <span className="section-kicker">{item.eyebrow}</span>
          <h1>{item.q}</h1>
          <p className="question-hint">{item.hint}</p>
          <div className="answer-box"><textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="从你最先想到的那件事说起……"/><div className="answer-meta"><span>{answer.length} 字 · 已为你自动保存</span><button><WandSparkles size={15}/> 帮我继续想</button></div></div>
          {step === 2 && <div className="gentle-prompt"><Lightbulb size={18}/><span><b>我听见了一个矛盾：</b>你担心“没有产品经历”，但你享受的工作方式本身很像产品。我们会把它当成待验证的线索，而不是急着给你贴标签。</span></div>}
          <div className="interview-actions"><button className="secondary-btn" onClick={prev} disabled={step===0}><ArrowLeft size={17}/> 上一步</button><button className="primary-btn" onClick={next}>{step===interviews.length-1?'生成方向草案':'继续'} <ArrowRight size={17}/></button></div>
        </div>
      </div>
    </section>
  );
}

function Directions({ go }) {
  const [selected, setSelected] = useState(0);
  return (
    <section className="directions-page workspace-page">
      <div className="page-intro"><div><span className="section-kicker">你的职业方向草案 · 可随时调整</span><h1>不是一个答案，<br/>是三条值得验证的路。</h1><p>基于你的 5 轮访谈，我们先把“最匹配”“相邻可迁移”和“值得探索”分开。匹配度不是录取概率，而是当前证据的完整程度。</p></div><div className="profile-mini"><span>示例同学 · 信息管理 · 2026 届</span><div><b>偏好</b>用户问题、业务分析、协作推动</div><div><b>边界</b>上海 / 杭州、重视带教</div></div></div>
      <div className="direction-layout">
        <div className="direction-list">
          {directionData.map((d,i)=><button key={d.role} onClick={()=>setSelected(i)} className={`direction-card ${selected===i?'selected':''} ${d.tone}`}><div className="direction-top"><span>{d.label}</span><div className="fit-ring" style={{'--fit':`${d.fit*3.6}deg`}}><b>{d.fit}</b><small>匹配</small></div></div><h2>{d.role}</h2><p>{d.why[0]}</p><div className="direction-arrow"><ChevronRight/></div></button>)}
        </div>
        <div className="direction-detail reveal" key={selected}>
          <div className="detail-head"><div><small>方向 0{selected+1}</small><h2>{directionData[selected].role}</h2></div><button><MoreHorizontal/></button></div>
          <div className="evidence-block"><h3><Sparkles size={17}/> 为什么值得考虑</h3>{directionData[selected].why.map(x=><div className="evidence-row" key={x}><Check size={15}/><span>{x}</span></div>)}</div>
          <div className="evidence-quote"><span>来自你的原话</span><p>“我最投入的不是写代码，而是访谈同学、整理问题，再和开发一起改流程。”</p></div>
          <div className="gap-action"><div><small>当前证据缺口</small><b>{directionData[selected].gap}</b></div><ArrowRight/><div><small>90 天验证动作</small><b>{directionData[selected].action}</b></div></div>
          <div className="detail-actions"><button className="secondary-btn"><RotateCcw size={16}/> 和 AI 讨论这个方向</button><button className="primary-btn" onClick={()=>go('resume')}>用这个方向改简历 <ArrowRight size={17}/></button></div>
        </div>
      </div>
      <div className="direction-disclaimer"><CircleAlert size={17}/><span>这不是职业测评结论。方向建议来自你当前提供的信息与公开岗位能力模型，最终选择权始终属于你。</span></div>
    </section>
  );
}

function ResumeStudio({ lang, setLang, panel, setPanel, setExportOpen, imported, setImported, bullets, setBullets }) {
  const [score, setScore] = useState(74);
  const [targetCountry, setTargetCountry] = useState('中国大陆');
  const [chat, setChat] = useState('');
  const [messages, setMessages] = useState([{role:'ai',text:'我看到这段招新经历里有很好的量化结果，但第一条还没有说清楚“为什么要做”。要不要补上你当时发现的问题？'}]);
  const countries = lang==='cn'?['中国大陆']:['美国','英国','加拿大','澳大利亚','新西兰','欧盟'];
  const updateBullet=(i,val)=>setBullets(bullets.map((x,j)=>j===i?val:x));
  const fix = () => { setScore(88); updateBullet(0, '分析报名漏斗并访谈 12 名学生，定位招新流程第二步的关键流失原因'); };
  const send = () => { if(!chat.trim()) return; setMessages([...messages,{role:'me',text:chat},{role:'ai',text:'可以。我们不写“负责用户调研”，而是保留你的真实动作与范围。我建议改成：分析报名漏斗并访谈 12 名学生，定位招新流程第二步的关键流失原因。'}]); setChat(''); };
  return (
    <section className="studio-page">
      <div className="studio-top">
        <div className="doc-title"><button><ArrowLeft/></button><div><b>产品运营 · 校招版</b><small><CircleCheck size={13}/> 已保存 · 刚刚</small></div></div>
        <div className="lang-switch"><button className={lang==='cn'?'active':''} onClick={()=>{setLang('cn');setTargetCountry('中国大陆')}}>中文简历</button><button className={lang==='en'?'active':''} onClick={()=>{setLang('en');setTargetCountry('美国')}}>English resume</button></div>
        <div className="studio-actions"><button className="icon-button"><Eye size={18}/></button><button className="export-button" onClick={()=>setExportOpen(true)}><Download size={17}/> 导出</button></div>
      </div>
      <div className="studio-grid">
        <aside className="studio-side">
          <button className="import-box" onClick={()=>setImported(true)}>{imported?<><CircleCheck/><b>原简历已读取</b><span>检测到 5 段经历 · 可继续编辑</span></>:<><UploadCloud/><b>导入现有简历</b><span>PDF / Word，最大 10MB</span></>}</button>
          <div className="studio-tabs">
            {[
              {id:'edit',label:'内容编辑',icon:FileText}, {id:'diagnose',label:'问题诊断',icon:CircleAlert,badge:score===74?4:1}, {id:'compare',label:'版本对比',icon:GitCompare}, {id:'chat',label:'对话修改',icon:MessageCircle}
            ].map(({id,label,icon:Icon,badge})=><button key={id} className={panel===id?'active':''} onClick={()=>setPanel(id)}><Icon size={17}/>{label}{badge&&<span>{badge}</span>}</button>)}
          </div>
          <div className="country-rule"><label>投递地区规则</label><select value={targetCountry} onChange={e=>setTargetCountry(e.target.value)}>{countries.map(x=><option key={x}>{x}</option>)}</select><p><ShieldCheck size={15}/>{lang==='cn'?'照片可选；默认隐藏身份证、户籍与婚姻信息。':targetCountry==='欧盟'?'各国差异较大；照片与个人信息需按职位所在地复核。':'不放照片、年龄、婚姻、性别或完整住址。'}</p></div>
        </aside>
        <div className="resume-canvas-wrap">
          {panel === 'edit' && <ResumeCanvas lang={lang} bullets={bullets} updateBullet={updateBullet} />}
          {panel === 'diagnose' && <Diagnosis score={score} fix={fix} />}
          {panel === 'compare' && <Compare bullets={bullets} />}
          {panel === 'chat' && <ChatPanel messages={messages} chat={chat} setChat={setChat} send={send} />}
        </div>
        <aside className="ai-side">
          <div className="score-card"><div className="score-head"><span>简历清晰度</span><button><MoreHorizontal/></button></div><div className="score-body"><div className="big-score"><b>{score}</b><small>/ 100</small></div><span className={score>80?'score-up':''}>{score>80?'表达已经明显更具体':'有清晰主线，证据还可更具体'}</span></div><div className="score-bar"><i style={{width:`${score}%`}}></i></div></div>
          <div className="ai-suggestion"><div className="suggest-title"><WandSparkles size={18}/><b>{lang==='cn'?'这一段可以更有力':'Make this bullet more specific'}</b><span>1 / 3</span></div><p>{lang==='cn'?'“定位招新流程问题”有结论，但缺少你使用的方法。补上漏斗分析，会让数据意识更可信。':'The result is clear, but your method is missing. Adding funnel analysis makes the analytical skill verifiable.'}</p><div className="before-after"><small>{lang==='cn'?'建议表达':'SUGGESTED EDIT'}</small><p>{lang==='cn'?'分析报名漏斗并访谈 12 名学生，定位招新流程第二步的关键流失原因':'Identified the key second-step drop-off through funnel analysis and 12 user interviews'}</p></div><div className="suggest-actions"><button>{lang==='cn'?'忽略':'Dismiss'}</button><button onClick={fix}><Check size={15}/> {lang==='cn'?'采用修改':'Apply'}</button></div></div>
          <div className="truth-card"><ShieldCheck size={18}/><div><b>事实边界已开启</b><p>AI 只会重写你确认过的事实；新增数字与结论前会先询问。</p></div></div>
        </aside>
      </div>
    </section>
  );
}

function ResumeCanvas({ lang, bullets, updateBullet }) {
  return <div className={`resume-canvas ${lang}`}>
    <div className="resume-name"><h1>{lang==='cn'?'示例同学':'DEMO USER'}</h1><p>{lang==='cn'?'产品运营｜2026 届应届生':'PRODUCT OPERATIONS · CLASS OF 2026'}</p><span>{lang==='cn'?'上海 · *** **** **** · student@example.com':'Shanghai, China · +86 *** **** **** · student@example.com · linkedin.com/in/chelin'}</span></div>
    <ResumeSection title={lang==='cn'?'教育经历':'EDUCATION'}><div className="resume-entry"><div className="entry-line"><b>{lang==='cn'?'示例大学':'Example University'}</b><span>2022.09 — 2026.06</span></div><div className="entry-line"><i>{lang==='cn'?'信息管理与信息系统 · 本科':'B.Mgmt. in Information Management and Information Systems'}</i><span>{lang==='cn'?'上海':'Shanghai, China'}</span></div><p>{lang==='cn'?'相关课程：数据分析、用户研究、管理信息系统｜GPA：3.6 / 4.0':'GPA: 3.6/4.0 · Coursework: Data Analytics, User Research, Management Information Systems'}</p></div></ResumeSection>
    <ResumeSection title={lang==='cn'?'项目经历':'PROJECT EXPERIENCE'}><div className="resume-entry editable-entry"><div className="entry-line"><b>{lang==='cn'?'校园二手平台':'Campus Marketplace'}</b><span>2025.03 — 2025.06</span></div><div className="entry-line"><i>{lang==='cn'?'用户增长负责人 · 课程项目':'Growth Lead · Course Project'}</i><span>{lang==='cn'?'上海':'Shanghai'}</span></div>{bullets.map((x,i)=><div className="bullet-editor" key={i}><span>•</span><textarea value={lang==='cn'?x:[
      'Identified a key onboarding drop-off through funnel analysis and 12 user interviews',
      'Streamlined the sign-up form from 18 to 9 fields, increasing completion by 38%',
      'Partnered with design and content teams to launch the new flow in 7 days, generating 260+ qualified sign-ups'
    ][i]} onChange={e=>lang==='cn'&&updateBullet(i,e.target.value)} /></div>)}<button className="add-bullet"><Plus size={14}/> 添加要点</button></div></ResumeSection>
    <ResumeSection title={lang==='cn'?'校园经历':'LEADERSHIP & ACTIVITIES'}><div className="resume-entry"><div className="entry-line"><b>{lang==='cn'?'校融媒体中心':'University Media Center'}</b><span>2024.09 — 2025.06</span></div><div className="entry-line"><i>{lang==='cn'?'运营组组长':'Operations Team Lead'}</i><span>{lang==='cn'?'上海':'Shanghai'}</span></div><p>• {lang==='cn'?'带领 6 人小组策划 4 场校园活动，累计触达 3,000+ 名学生':'Led a 6-person team to deliver 4 campus campaigns reaching 3,000+ students'}</p></div></ResumeSection>
    <ResumeSection title={lang==='cn'?'技能与其他':'SKILLS'}><p>{lang==='cn'?<><b>工具：</b>Excel（数据透视表、VLOOKUP）、SQL、Figma、Notion　 <b>语言：</b>英语 CET-6</>:<><b>Tools:</b> Excel (PivotTables, VLOOKUP), SQL, Figma, Notion · <b>Languages:</b> Mandarin (Native), English (CET-6)</>}</p></ResumeSection>
  </div>
}

function ResumeSection({title,children}) { return <section className="resume-section"><h3>{title}</h3>{children}</section> }

function Diagnosis({ score, fix }) {
  const issues = [
    {level:'high',title:'方法证据缺失',text:'“定位流程问题”没有说明你如何得出判断。',action:'补充方法',fixed:score>80},
    {level:'mid',title:'岗位关键词覆盖不足',text:'目标岗位常见的“用户增长、转化漏斗、跨团队协作”只覆盖 2 / 3。',action:'查看关键词'},
    {level:'low',title:'时间格式不完全一致',text:'一处使用“至今”，其他位置使用数字区间。',action:'统一格式'},
    {level:'good',title:'未发现敏感信息',text:'当前版本没有身份证、婚姻、年龄或完整住址。',action:'查看规则'}
  ];
  return <div className="panel-page"><div className="panel-hero"><div><span>问题诊断</span><h2>先改影响最大的 1 件事</h2><p>诊断基于目标岗位、投递国家与 ATS 可读性，不用“完美分数”制造焦虑。</p></div><div className="diagnosis-score"><b>{score}</b><small>清晰度</small></div></div><div className="issue-list">{issues.map((x,i)=><div className={`issue-row ${x.fixed?'fixed':''}`} key={x.title}><span className={`severity ${x.level}`}>{x.fixed?<Check/>:<CircleAlert/>}</span><div><h3>{x.fixed?'已修复：'+x.title:x.title}</h3><p>{x.fixed?'已补充“漏斗分析 + 12 人访谈”的事实证据。':x.text}</p></div><button onClick={i===0?fix:undefined}>{x.fixed?'已完成':x.action}<ChevronRight/></button></div>)}</div></div>
}

function Compare({bullets}) {
  return <div className="panel-page compare-page"><div className="panel-hero"><div><span>版本对比</span><h2>V2 · 产品运营校招版</h2><p>与 8 月 4 日的原始版本对比，共修改 12 处。</p></div><div className="version-select"><button>V1 原始版</button><ArrowRight/><button>V2 当前版</button></div></div><div className="compare-grid"><div><h3>修改前</h3><div className="diff-doc"><p className="removed">负责校园平台的用户调研和运营工作。</p><p className="removed">优化报名表单，提升了报名人数。</p><p>和团队一起完成产品上线。</p></div></div><div><h3>修改后</h3><div className="diff-doc"><p className="added">{bullets[0]}</p><p className="added">{bullets[1]}</p><p className="added">{bullets[2]}</p></div></div></div><div className="compare-summary"><WandSparkles/><span><b>这次修改做了什么：</b>把模糊职责改成可验证的行动、方法与结果，没有新增你未确认的事实。</span></div></div>
}

function ChatPanel({messages,chat,setChat,send}) {
  return <div className="panel-page chat-page"><div className="chat-header"><div className="guide-avatar">向</div><div><b>和方向伙伴一起修改</b><small>当前上下文：项目经历 · 校园二手平台</small></div><button><Trash2 size={17}/> 清空</button></div><div className="messages">{messages.map((m,i)=><div key={i} className={`message ${m.role}`}><span>{m.role==='ai'?'向':'你'}</span><p>{m.text}</p></div>)}</div><div className="quick-prompts"><button onClick={()=>setChat('这段经历还能突出哪些能力？')}>这段还能突出什么？</button><button onClick={()=>setChat('不要写得太像 AI，帮我更自然一点')}>写得更像我</button><button onClick={()=>setChat('我没有更多数字了，应该怎么写？')}>没有更多数字怎么办？</button></div><div className="chat-input"><textarea value={chat} onChange={e=>setChat(e.target.value)} placeholder="告诉我你想怎么改，或哪里感觉不对……" onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}}}/><button onClick={send}><Send/></button></div></div>
}

function Knowledge() {
  const [filter,setFilter]=useState('全部');
  const tags=['全部','中国','ATS','转行','空窗期','全球规则','投递策略'];
  const items=filter==='全部'?knowledge:knowledge.filter(x=>x.tag===filter);
  return <section className="knowledge-page section-pad"><div className="knowledge-hero"><div><span className="section-kicker">投递不是数量游戏</span><h1>把每一次投递，<br/>变成更了解市场的机会。</h1><p>这里只提供策略、方法和事实核查，不代替你自动投递。你始终知道自己投了什么，以及为什么。</p></div><div className="search-box"><Search/><input placeholder="搜索：空窗期、ATS、英文简历……"/><span>⌘ K</span></div></div><div className="filter-row">{tags.map(x=><button className={filter===x?'active':''} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div><div className="knowledge-grid">{items.map(({tag,title,desc,time,icon:Icon},i)=><article key={title} className={`knowledge-card k${i}`}><div className="knowledge-icon"><Icon/></div><span>{tag} · {time}</span><h2>{title}</h2><p>{desc}</p><button>阅读指南 <ArrowRight/></button></article>)}</div><div className="country-table"><div className="table-intro"><span>全球规则速查</span><h2>同一份经历，个人信息规则不同。</h2><p>以下为默认安全策略；具体岗位要求优先。欧洲各国差异明显，投递前需二次核对。</p></div><div className="rules"><div className="rule-head"><span>地区</span><span>照片</span><span>年龄 / 婚姻</span><span>推荐长度</span></div>{[
    ['中国大陆','可选','不建议主动提供','应届生 1 页优先'],['美国 / 加拿大','不放','不放','1 页'],['英国 / 新西兰','不放','不放','1–2 页'],['澳大利亚','通常不放','不放','1–2 页'],['欧洲大陆','按国家核对','非必要不放','1–2 页 / Europass']
  ].map(r=><div className="rule-row" key={r[0]}>{r.map((x,i)=><span key={i}>{i>0&&<i className={x.includes('不放')?'no':'maybe'}></i>}{x}</span>)}</div>)}</div></div><div className="source-note"><ShieldCheck/><span><b>规则来源：</b>教育部/中国大学生在线、Harvard、Penn、Berkeley、Greenhouse、英国 National Careers Service、加拿大 Job Bank、新西兰 Careers NZ 与 Europass。研究更新：2026-08-06。</span></div></section>
}

function ExportModal({onClose,lang}) {
  const [format,setFormat]=useState('PDF');
  const [done,setDone]=useState(false);
  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className="export-modal"><button className="modal-close" onClick={onClose}><X/></button>{done?<div className="export-done"><span><Check/></span><h2>导出准备完成</h2><p>原型已模拟生成「示例同学_产品运营_{lang==='cn'?'中文简历':'English_Resume'}.{format==='PDF'?'pdf':'docx'}」。正式版将从服务端生成可复制文本的 ATS 友好文件。</p><button className="primary-btn" onClick={onClose}>完成</button></div>:<><span className="section-kicker">导出简历</span><h2>选择投递版本</h2><p>文件将保留可选择文本，并在导出前检查分页与个人信息规则。</p><div className="format-options">{['PDF','Word'].map(x=><button className={format===x?'active':''} onClick={()=>setFormat(x)} key={x}><FileDown/><div><b>{x}</b><small>{x==='PDF'?'版式稳定，适合直接投递':'方便继续编辑，部分 ATS 更偏好'}</small></div><span>{format===x&&<Check/>}</span></button>)}</div><div className="export-checks"><div><Check/> 单栏 ATS 友好版式</div><div><Check/> 文本可复制、非扫描图片</div><div><Check/> 已按投递地区隐藏敏感信息</div></div><button className="primary-btn full" onClick={()=>setDone(true)}>生成并下载 {format} <Download/></button></>}</div></div>
}

function Footer({go}) { return <footer><button className="brand footer-brand" onClick={()=>go('home')}><span className="brand-mark"><span></span><span></span></span><span className="brand-type">有向<small>YOUR NORTH</small></span></button><p>先把你看清，再把你写好。</p><div><button onClick={()=>go('knowledge')}>方法与规则</button><button>隐私说明</button><button>联系我们</button></div><span>© 2026 有向 · MVP Prototype</span></footer> }

createRoot(document.getElementById('root')).render(<App />);
