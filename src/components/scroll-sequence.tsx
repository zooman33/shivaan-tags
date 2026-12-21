"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type ScrollSequenceProps = {
  /** Folder under /public holding frames named 000.webp, 001.webp, ... */
  folder: string
  frameCount: number
  /** Intrinsic frame size, used for cover-fit and the static fallback. */
  width: number
  height: number
  eyebrow: string
  title: string
  text: string
  /** Frame shown before the user scrolls, and to reduced-motion visitors. */
  posterFrame?: number
  alt: string
  /** How many screen heights the sequence takes to play. */
  length?: number
  align?: "left" | "right"
  /** cover fills the screen; contain keeps the whole frame (wide frames on phones). */
  fit?: "cover" | "contain"
}

const frameSrc = (folder: string, i: number) =>
  `${folder}/${String(i).padStart(3, "0")}.webp`

/**
 * A pinned, scroll-scrubbed image sequence. The section is `length` screens
 * tall; the stage sticks to the viewport and the frame follows scroll progress.
 * Frames load only when the section is close to the viewport.
 */
export function ScrollSequence({
  folder,
  frameCount,
  width,
  height,
  eyebrow,
  title,
  text,
  posterFrame = 0,
  alt,
  length = 2.6,
  align = "left",
  fit = "contain",
}: ScrollSequenceProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<HTMLImageElement[]>([])
  const currentRef = useRef(-1)
  const [progress, setProgress] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (reduced) return
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    let loaded = false

    const draw = (index: number) => {
      const img = framesRef.current[index]
      if (!img || !img.complete || img.naturalWidth === 0) {
        // fall back to the nearest frame that has arrived
        for (let d = 1; d < frameCount; d++) {
          const near = framesRef.current[index - d] ?? framesRef.current[index + d]
          if (near?.complete && near.naturalWidth) return paint(near)
        }
        return
      }
      paint(img)
    }

    const paint = (img: HTMLImageElement) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const cw = canvas.clientWidth
      const ch = canvas.clientHeight
      if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
        canvas.width = Math.round(cw * dpr)
        canvas.height = Math.round(ch * dpr)
      }
      const sx = canvas.width / img.naturalWidth
      const sy = canvas.height / img.naturalHeight
      const scale = fit === "contain" ? Math.min(sx, sy) : Math.max(sx, sy)
      if (fit === "contain") {
        ctx.fillStyle = "#16181b"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
    }

    const load = () => {
      if (loaded) return
      loaded = true
      // poster first, then every 4th frame, then the rest, so scrubbing works early
      const order: number[] = [posterFrame]
      for (let i = 0; i < frameCount; i += 4) if (i !== posterFrame) order.push(i)
      for (let i = 0; i < frameCount; i++) if (!order.includes(i)) order.push(i)
      for (const i of order) {
        const img = new Image()
        img.decoding = "async"
        img.src = frameSrc(folder, i)
        img.onload = () => {
          if (i === currentRef.current || currentRef.current === -1) onScroll()
        }
        framesRef.current[i] = img
      }
    }

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect()
        const travel = rect.height - window.innerHeight
        const p = Math.min(1, Math.max(0, -rect.top / Math.max(travel, 1)))
        setProgress(p)
        const index = Math.min(frameCount - 1, Math.round(p * (frameCount - 1)))
        currentRef.current = index
        draw(index)
      })
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) load()
      },
      { rootMargin: "100% 0px" },
    )
    io.observe(section)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    onScroll()
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [folder, frameCount, posterFrame, reduced, fit])

  const copy = (
    <div
      className={cn(
        "pointer-events-none relative z-10 max-w-md",
        align === "right" && "md:ml-auto",
      )}
    >
      <p className="text-xs font-medium tracking-[0.18em] text-brass-bright uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.02] tracking-[-0.03em] text-paper">
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-paper/75 md:text-lg">{text}</p>
    </div>
  )

  if (reduced) {
    return (
      <section ref={sectionRef} className="relative bg-ink">
        <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-8">
          {copy}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={frameSrc(folder, posterFrame)}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            className="h-auto w-full"
          />
        </div>
      </section>
    )
  }

  const wide = width / height > 1.3
  // soft radial edge so the render melts into the ink background
  const mask = wide
    ? "radial-gradient(ellipse 50% 50% at 50% 50%, #000 45%, transparent 100%)"
    : "radial-gradient(circle closest-side at 50% 50%, #000 40%, transparent 100%)"

  return (
    <section
      ref={sectionRef}
      className="relative bg-ink"
      style={{ height: `${length * 100}svh` }}
      aria-label={title}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div
          className={cn(
            "mx-auto flex h-full max-w-[1280px] gap-6 px-5 pt-28 pb-10 md:px-8",
            wide
              ? "flex-col justify-center"
              : cn(
                  "flex-col-reverse justify-center md:items-center md:gap-10",
                  align === "left" ? "md:flex-row" : "md:flex-row-reverse",
                ),
          )}
        >
          <div className={cn(!wide && "md:w-[38%] md:shrink-0")}>{copy}</div>
          <div
            className={cn(
              "relative min-h-0",
              wide ? "mx-auto aspect-video w-full" : "aspect-square w-full max-h-[52svh] md:max-h-[80svh] md:flex-1 self-center",
            )}
            style={{ maxWidth: wide ? "calc(52svh * 16 / 9)" : "min(100%, 80svh)" }}
          >
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={alt}
              className="absolute inset-0 h-full w-full"
              style={{ WebkitMaskImage: mask, maskImage: mask }}
            />
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-paper/10">
          <div className="h-full bg-brass-bright/70" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
    </section>
  )
}
