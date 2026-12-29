import { Suspense, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Cards from './Cards.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const scrollRef = useRef({ progress: 0, velocity: 0 })
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    let lenis, raf
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.09 })
      lenis.on('scroll', (e) => { scrollRef.current.velocity = e.velocity; ScrollTrigger.update() })
      raf = (time) => { lenis.raf(time); requestAnimationFrame(raf) }
      requestAnimationFrame(raf)
    }
    const ctx = gsap.context(() => {
      // entrance
      gsap.from('.hero-line span', { yPercent: 110, duration: 1.1, stagger: 0.12, ease: 'power4.out', delay: 0.15 })
      gsap.from(['.hero-sub', '.scroll-hint', 'nav'], { opacity: 0, y: 16, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.55 })
      // headline horizontal motion-blur exit, scrubbed
      gsap.to('.hero-text', {
        filter: 'blur(14px)', scaleX: 1.18, opacity: 0, y: -90, ease: 'none',
        scrollTrigger: {
          trigger: '.hero-scroll', start: 'top top', end: 'bottom top', scrub: true,
          onUpdate: (self) => { scrollRef.current.progress = self.progress },
        },
      })
      gsap.to('.scroll-hint', { opacity: 0, scrollTrigger: { trigger: '.hero-scroll', start: 'top top', end: '30% top', scrub: true } })
    })
    return () => { ctx.revert(); if (lenis) lenis.destroy() }
  }, [reduced])

  return (
    <>
      <div className="canvas-wrap" aria-hidden="true">
        <Canvas camera={{ position: [0, 0, 7.2], fov: 42 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
          <Suspense fallback={null}><Cards scrollRef={scrollRef} reduced={reduced} /></Suspense>
        </Canvas>
      </div>

      <nav>
        <a className="brand" href="#">Tanushka Kamle</a>
        <div className="pill">
          <a href="#work" className="active">Work</a><a href="#process">Process</a>
          <a href="#about">About</a><a href="#contact">Contact</a>
        </div>
        <a className="hire" href="mailto:kamletanushka@gmail.com">Hire me</a>
      </nav>

      <main>
        <section className="hero-scroll">
          <div className="hero">
            <div className="hero-text">
              <p className="eyebrow">MCA STUDENT · ASPIRING AI ENGINEER · INDORE</p>
              <h1>
                <span className="hero-line"><span>I build intelligent things</span></span>
                <span className="hero-sub">Content creator &amp; video editor turned builder —<br/>17 live projects, shipped and working.</span>
                <span className="hero-line"><span>people <em>enjoy using</em>.</span></span>
              </h1>
            </div>
            <div className="scroll-hint">
              <span className="mouse"><span className="wheel" /></span>
              SCROLL TO EXPLORE
            </div>
          </div>
        </section>
        <section className="next-placeholder" id="process">
          <p className="mono">02 — PROCESS</p>
          <h2>Section 2 arrives<br/>after your approval.</h2>
          <p>The same cards will split into two diagonal stacks here.</p>
        </section>
      </main>
    </>
  )
}
