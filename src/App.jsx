import {useEffect, useRef, useState} from 'react'
import './App.css'

const asset=(name)=>`${import.meta.env.BASE_URL}${name}`
const phases=[
  {id:'INPUT',cn:'信号进入',frame:'motion-01-input.png',text:'开放的结构允许信息、故事与智能持续进入。'},
  {id:'PULSE',cn:'核心响应',frame:'motion-02-pulse.png',text:'中心节点将无形计算转译为可感知的品牌回应。'},
  {id:'GROW',cn:'有机生长',frame:'motion-03-grow.png',text:'酸性绿枝采用非对称、弹性轨迹，表达生命力。'},
  {id:'CONTINUE',cn:'品牌延续',frame:'motion-04-continue.png',text:'符号最终接入字标，成为可扩展的统一识别系统。'},
]

function App(){
  const [phase,setPhase]=useState(0)
  const [playing,setPlaying]=useState(true)
  const videoRef=useRef(null)
  useEffect(()=>{const els=[...document.querySelectorAll('[data-reveal]')];const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('is-visible')),{threshold:.18});els.forEach(e=>io.observe(e));return()=>io.disconnect()},[])
  const toggle=()=>{const v=videoRef.current;if(!v)return;if(v.paused){v.play();setPlaying(true)}else{v.pause();setPlaying(false)}}
  return <main>
    <nav className="nav">
      <a href="#top" className="brand"><img src={asset('fansai-living-portal-lockup-dark.png')} alt="FansAI"/></a>
      <div className="navlinks"><a href="#idea">品牌概念</a><a href="#motion">动态实验</a><a href="#system">识别系统</a><a href="#deliver">交付</a></div>
      <a className="navcta" href="#motion">进入实验 <span>↗</span></a>
    </nav>

    <section id="top" className="hero">
      <img className="hero-bg" src={asset('concept-hero.png')} alt="FansAI 科学品牌视觉场景"/>
      <div className="hero-mask"/>
      <div className="hero-copy" data-reveal>
        <div className="kicker"><span>COMPUTATIONAL BIOLOGY × AI</span><span>01 / LIVING PORTAL</span></div>
        <h1>让智能成为<br/>故事生长的入口</h1>
        <p>FansAI 将算法、生命与叙事连接为一个持续开放的门户。标志不是静止的答案，而是每一次输入之后的下一次生长。</p>
        <div className="actions"><a className="primary" href="#motion">播放动态识别</a><a className="secondary" href="#idea">阅读品牌逻辑</a></div>
      </div>
      <div className="hero-symbol" aria-hidden="true"><img src={asset('fansai-living-portal-symbol-dark.png')} alt=""/></div>
      <div className="hero-foot"><span>OPEN / LIVING / CONNECTED</span><span>SCROLL TO CONTINUE ↓</span></div>
    </section>

    <section id="idea" className="idea light" data-reveal>
      <div className="section-no">01</div><div className="section-head"><span>BRAND PREMISE</span><h2>它不是一枚“科技图标”，<br/>而是一套会生长的科学语言。</h2></div>
      <div className="idea-body">
        <div className="idea-symbol"><img src={asset('fansai-living-portal-symbol-light.png')} alt="FansAI Living Portal 符号"/></div>
        <div className="idea-copy"><p className="lead">“Living Portal” 把 FansAI 的企业特质压缩为一个开放入口：左侧是稳定框架，中部是智能核心，右侧是进入现实世界的连接，向上的酸性绿枝代表生命力与未来性。</p>
          <div className="principles"><div><b>OPEN</b><span>不封闭，允许新的内容与能力进入。</span></div><div><b>LIVING</b><span>不机械，变化本身就是品牌资产。</span></div><div><b>CONNECTED</b><span>不孤立，符号与字标共享连续曲线。</span></div></div>
        </div>
      </div>
    </section>

    <section id="motion" className="motion dark">
      <div className="motion-head" data-reveal><div><span className="eyebrow">02 / MOTION LAB</span><h2>把科学逻辑，变成<br/>可播放的品牌动作。</h2></div><p>每个阶段都对应一个可解释的企业含义。点击阶段可查看关键帧，播放视频可观察完整连续性。</p></div>
      <div className="motion-stage" data-reveal>
        <video ref={videoRef} src={asset('FansAI_LivingSignal_System.mp4')} autoPlay muted loop playsInline poster={asset('motion-04-continue.png')}/>
        <button className="play" onClick={toggle} aria-label={playing?'暂停':'播放'}>{playing?'Ⅱ':'▶'}</button>
      </div>
      <div className="phase-tabs" data-reveal>{phases.map((p,i)=><button key={p.id} className={phase===i?'active':''} onClick={()=>setPhase(i)}><span>0{i+1}</span><b>{p.id}</b><em>{p.cn}</em></button>)}</div>
      <div className="phase-detail" data-reveal><img src={asset(phases[phase].frame)} alt={`${phases[phase].id} 动态关键帧`}/><div><span>PHASE 0{phase+1}</span><h3>{phases[phase].id} / {phases[phase].cn}</h3><p>{phases[phase].text}</p></div></div>
    </section>

    <section id="system" className="system light">
      <div className="system-intro" data-reveal><span className="eyebrow">03 / ONE STRUCTURAL DNA</span><h2>符号与字标，<br/>来自同一种结构基因。</h2><p>统一圆端、连续曲线、开放轮廓与不对称生长，让整套识别既具有精确的科技感，也保留企业需要的活力与亲和力。</p></div>
      <div className="lockup-display" data-reveal><img src={asset('fansai-living-portal-lockup-light.png')} alt="FansAI 完整字标"/></div>
      <div className="system-lines" data-reveal><div><span>01</span><b>SOFT TERMINALS</b><p>圆润端点降低机械感。</p></div><div><span>02</span><b>OPEN PATHS</b><p>开放路径代表输入与可能。</p></div><div><span>03</span><b>ASYMMETRIC GROWTH</b><p>非对称分支注入生命力。</p></div><div><span>04</span><b>CONTINUOUS RHYTHM</b><p>连续曲线形成独特字标节奏。</p></div></div>
    </section>

    <section className="science dark" data-reveal>
      <img src={asset('concept-motion-lab.png')} alt="动态实验视觉系统"/>
      <div className="science-copy"><span className="eyebrow">04 / SCIENTIFIC IMAGINATION</span><h2>计算不是冷色噪声，<br/>而是可被感知的生长。</h2><p>视觉系统借鉴计算生物学中的分支、脉冲、轨迹与终点：酸性绿承担生命信号，青色承担数据深度，近黑背景提供精密而克制的观察场。</p></div>
    </section>

    <section id="deliver" className="deliver light" data-reveal>
      <span className="eyebrow">05 / BRAND EXPERIENCE SYSTEM</span><h2>一套身份，覆盖展示、传播与数字体验。</h2>
      <div className="deliver-grid"><article><span>01</span><h3>STATIC IDENTITY</h3><p>符号、字标、横向组合、明暗与单色版本。</p></article><article><span>02</span><h3>KINETIC IDENTITY</h3><p>12 秒品牌揭示、8 秒 Living Signal 动态系统。</p></article><article><span>03</span><h3>PRESENTATION</h3><p>面向审查与汇报的高视觉创意提案。</p></article><article><span>04</span><h3>DIGITAL EXPERIENCE</h3><p>响应式品牌网站与可交互 Motion Lab。</p></article></div>
      <a className="download" href={asset('FansAI_LivingPortal_Signal_Reveal.mp4')} download>下载品牌动态样片 <span>↓</span></a>
    </section>
    <footer className="site-footer"><img src={asset('fansai-living-portal-lockup-dark.png')} alt="FansAI"/><p>FROM SIGNAL TO LIVING STORY.</p><span>© 2026 FANSAI LIVING PORTAL</span></footer>
  </main>
}

export default App
