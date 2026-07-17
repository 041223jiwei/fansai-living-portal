import {useEffect, useRef, useState} from 'react'
import './App.css'

const asset=(name)=>`${import.meta.env.BASE_URL}${name}`
const phases=[
  {id:'INPUT',cn:'信号进入',frame:'motion-01-input.png',text:'开放结构让信息、内容与新的可能进入品牌系统。'},
  {id:'PULSE',cn:'核心响应',frame:'motion-02-pulse.png',text:'中心节点把无形计算转译成可被感知的品牌回应。'},
  {id:'GROW',cn:'有机生长',frame:'motion-03-grow.png',text:'酸性绿枝以非对称、弹性的轨迹展开，注入生命力。'},
  {id:'CONTINUE',cn:'品牌延续',frame:'motion-04-continue.png',text:'符号接入字标，动作继续进入更完整的品牌体验。'},
]

function App(){
  const [phase,setPhase]=useState(0)
  const [playing,setPlaying]=useState(true)
  const [active,setActive]=useState('idea')
  const videoRef=useRef(null)

  useEffect(()=>{
    const reveals=[...document.querySelectorAll('[data-reveal]')]
    const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting)entry.target.classList.add('is-visible')
    }),{threshold:.14})
    reveals.forEach(node=>revealObserver.observe(node))

    const sections=[...document.querySelectorAll('section[id]')]
    const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting)setActive(entry.target.id)
    }),{rootMargin:'-35% 0px -55% 0px'})
    sections.forEach(node=>sectionObserver.observe(node))
    return()=>{revealObserver.disconnect();sectionObserver.disconnect()}
  },[])

  const toggleVideo=()=>{
    const video=videoRef.current
    if(!video)return
    if(video.paused){video.play();setPlaying(true)}else{video.pause();setPlaying(false)}
  }

  return <main>
    <nav className="nav" aria-label="主导航">
      <a href="#top" className="brand" aria-label="返回首页"><img src={asset('fansai-lockup.svg')} alt="FansAI"/></a>
      <div className="navlinks">
        {[['idea','品牌概念'],['motion','动态实验'],['system','识别系统'],['deliver','交付']].map(([id,label])=><a key={id} className={active===id?'active':''} href={`#${id}`}>{label}</a>)}
      </div>
      <a className="navcta" href="#motion">观看动态实验</a>
    </nav>

    <section id="top" className="hero">
      <img className="hero-field" src={asset('hero-science-field.png')} alt="酸性绿与数据青色构成的计算生物学信号场"/>
      <div className="hero-copy" data-reveal>
        <p className="micro">FANSAI / LIVING PORTAL</p>
        <h1>让智能成为<br/>故事生长的入口</h1>
        <p className="hero-lead">一个持续接收、回应与生长的智能门户。品牌不再停留于静态标识，而是在每一次连接中形成新的故事。</p>
        <div className="hero-actions">
          <a className="button-primary" href="#motion">观看品牌动作</a>
          <a className="text-link" href="#idea">理解设计逻辑</a>
        </div>
      </div>
      <div className="hero-meta" aria-label="品牌关键词">
        <span>OPEN</span><span>LIVING</span><span>CONNECTED</span>
      </div>
      <a className="scroll-cue" href="#idea">继续探索</a>
    </section>

    <section id="idea" className="story-section">
      <div className="story-intro" data-reveal>
        <p className="micro">BRAND PREMISE</p>
        <h2>不是一枚孤立的科技图标，<br/>而是一种可以持续生长的语言。</h2>
      </div>
      <div className="story-grid">
        <div className="symbol-stage" data-reveal>
          <img src={asset('fansai-symbol.svg')} alt="FansAI Living Portal 标志"/>
          <p>符号保持开放，连接持续向外延伸。</p>
        </div>
        <div className="story-copy" data-reveal>
          <p className="story-lead">Living Portal 将 FansAI 的核心能力浓缩成一个开放入口：结构提供秩序，节点产生回应，分支则让智能具有生命的方向。</p>
          <dl className="principle-list">
            <div><dt>OPEN</dt><dd>不封闭，让新的内容与能力持续进入。</dd></div>
            <div><dt>LIVING</dt><dd>不机械，让变化本身成为品牌资产。</dd></div>
            <div><dt>CONNECTED</dt><dd>不孤立，让符号、字标和体验共享同一种节奏。</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section id="motion" className="motion-section">
      <header className="motion-intro" data-reveal>
        <div><p className="micro">KINETIC IDENTITY</p><h2>品牌逻辑，<br/>在时间里发生。</h2></div>
        <p>动效不再作为一张完整“演示页”出现，而是嵌入浏览体验：信号进入、核心响应、分支生长，最后自然接入字标。</p>
      </header>
      <div className="motion-media" data-reveal>
        <video ref={videoRef} src={asset('FansAI_LivingSignal_System.mp4')} autoPlay muted loop playsInline poster={asset('motion-04-continue.png')}/>
        <button className="video-control" onClick={toggleVideo}>{playing?'暂停动态':'播放动态'}</button>
      </div>
      <div className="phase-nav" data-reveal>
        {phases.map((item,index)=><button key={item.id} className={phase===index?'active':''} onClick={()=>setPhase(index)}>
          <span>{String(index+1).padStart(2,'0')}</span><strong>{item.id}</strong><small>{item.cn}</small>
        </button>)}
      </div>
      <div className="phase-story" data-reveal>
        <div className="phase-frame"><img src={asset(phases[phase].frame)} alt={`${phases[phase].id} 品牌动态关键帧`}/></div>
        <div className="phase-copy"><p className="micro">CURRENT PHASE</p><h3>{phases[phase].id}</h3><p>{phases[phase].text}</p></div>
      </div>
    </section>

    <section id="system" className="system-section">
      <div className="system-head" data-reveal>
        <div><p className="micro">ONE STRUCTURAL DNA</p><h2>标志与字标，<br/>共享同一种生命节奏。</h2></div>
        <p>圆润端点降低机械感，开放路径保留可能，连续曲线建立识别，而非对称生长则让科技保持活力。</p>
      </div>
      <div className="lockup-stage" data-reveal><img src={asset('fansai-lockup-light.svg')} alt="FansAI 完整字标"/></div>
      <div className="system-rail" data-reveal>
        <div><b>SOFT TERMINALS</b><span>圆端减少拘束</span></div>
        <div><b>OPEN PATHS</b><span>路径允许进入</span></div>
        <div><b>ASYMMETRIC GROWTH</b><span>分支制造生命力</span></div>
        <div><b>CONTINUOUS RHYTHM</b><span>字标形成连续节奏</span></div>
      </div>
    </section>

    <section className="science-section">
      <img src={asset('hero-science-field.png')} alt="计算生物学品牌视觉场"/>
      <div className="science-copy" data-reveal>
        <p className="micro">SCIENTIFIC IMAGINATION</p>
        <h2>计算不是冷色噪声，<br/>而是可被感知的生长。</h2>
        <p>酸性绿承担生命信号，数据青承担计算深度，近黑背景提供精密而克制的观察场。</p>
      </div>
    </section>

    <section id="deliver" className="deliver-section">
      <div className="deliver-heading" data-reveal><p className="micro">BRAND EXPERIENCE SYSTEM</p><h2>从身份识别，延伸到完整体验。</h2></div>
      <div className="deliver-list" data-reveal>
        <article><span>01</span><h3>静态识别</h3><p>符号、字标、横向组合与单色版本。</p></article>
        <article><span>02</span><h3>动态识别</h3><p>品牌揭示、Living Signal 动态系统与关键帧。</p></article>
        <article><span>03</span><h3>数字体验</h3><p>响应式品牌网站与可交互 Motion Lab。</p></article>
        <article><span>04</span><h3>传播表达</h3><p>审查提案、社交媒体与品牌发布内容。</p></article>
      </div>
      <a className="download" href={asset('FansAI_LivingPortal_Signal_Reveal.mp4')} download>下载品牌动态样片</a>
    </section>

    <footer className="site-footer">
      <img src={asset('fansai-lockup.svg')} alt="FansAI"/>
      <p>FROM SIGNAL TO LIVING STORY.</p>
      <span>© 2026 FANSAI LIVING PORTAL</span>
    </footer>
  </main>
}

export default App
