"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Sparkles,
  Users,
  ShieldCheck,
  Zap,
  Code2,
  Play,
  Layers3,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/shared/ui/button"
import { cn } from "@/shared/utils/cn"
import { easings } from "@/shared/animations"

type ShaderUniforms = {
  resolution: { value: [number, number] }
  time: { value: number }
  xScale: { value: number }
  yScale: { value: number }
  distortion: { value: number }
}

type SceneRefs = {
  scene: THREE.Scene | null
  camera: THREE.OrthographicCamera | null
  renderer: THREE.WebGLRenderer | null
  mesh: THREE.Mesh | null
  uniforms: ShaderUniforms | null
  animationId: number | null
}

function WebGLShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<SceneRefs>({
    scene: null,
    camera: null,
    renderer: null,
    mesh: null,
    uniforms: null,
    animationId: null,
  })

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const refs = sceneRef.current

    const vertexShader = `
      precision mediump float;
      attribute vec3 position;
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `

    const fragmentShader = `
      precision highp float;
      uniform vec2 resolution;
      uniform float time;
      uniform float xScale;
      uniform float yScale;
      uniform float distortion;

      void main() {
        vec2 p = (gl_FragCoord.xy * 2.0 - resolution) / min(resolution.x, resolution.y);

        float d = length(p) * distortion;

        float rx = p.x * (1.0 + d);
        float gx = p.x;
        float bx = p.x * (1.0 - d);

        // Reduced thickness/brightness from 0.055 to 0.025 for a more subtle, elegant effect
        float r = 0.025 / abs(p.y + sin((rx + time) * xScale) * yScale);
        float g = 0.025 / abs(p.y + sin((gx + time) * xScale) * yScale);
        float b = 0.025 / abs(p.y + sin((bx + time) * xScale) * yScale);

        vec3 col = vec3(r, g, b);
        
        // Calculate dynamic alpha based on color intensity to remove the black background completely
        float alpha = max(r, max(g, b));
        alpha = clamp(alpha, 0.0, 1.0);

        // Pre-multiplied alpha blending
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `

    const initScene = () => {
      refs.scene = new THREE.Scene()

      refs.renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      })
      refs.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      refs.renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)
      refs.renderer.setClearColor(0x000000, 0) // Fully transparent background

      refs.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

      refs.uniforms = {
        resolution: { value: [canvas.clientWidth, canvas.clientHeight] },
        time: { value: 0 },
        xScale: { value: 1.15 },
        yScale: { value: 0.48 },
        distortion: { value: 0.04 }, // Reduced distortion
      }

      const positions = new Float32Array([
        -1, -1, 0,
         1, -1, 0,
        -1,  1, 0,
         1, -1, 0,
        -1,  1, 0,
         1,  1, 0,
      ])

      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))

      const material = new THREE.RawShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: refs.uniforms,
        transparent: true,
        blending: THREE.NormalBlending,
      })

      refs.mesh = new THREE.Mesh(geometry, material)
      refs.scene.add(refs.mesh)
    }

    const animate = () => {
      // Slower, more elegant motion
      if (refs.uniforms) refs.uniforms.time.value += 0.003
      if (refs.renderer && refs.scene && refs.camera) {
        refs.renderer.render(refs.scene, refs.camera)
      }
      refs.animationId = requestAnimationFrame(animate)
    }

    const handleResize = () => {
      if (!refs.renderer || !refs.uniforms) return
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      refs.renderer.setSize(width, height, false)
      refs.uniforms.resolution.value = [width, height]
    }

    try {
      initScene()
      handleResize()
      animate()
    } catch (err) {
      // Bail out gracefully when WebGL is unavailable (e.g. jsdom in tests or
      // browsers with WebGL disabled). The canvas simply renders nothing
      // instead of crashing the page.
      // eslint-disable-next-line no-console
      console.warn("[hero-section] WebGL initialization failed:", err)
      return
    }
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      if (refs.animationId) cancelAnimationFrame(refs.animationId)

      if (refs.mesh) {
        refs.scene?.remove(refs.mesh)
        refs.mesh.geometry.dispose()
        const material = refs.mesh.material
        if (material instanceof THREE.Material) material.dispose()
      }

      refs.renderer?.dispose()
    }
  }, [])

  return (
    <div 
      className="absolute inset-0 z-0 pointer-events-none opacity-50 dark:opacity-40"
      style={{ WebkitMaskImage: "radial-gradient(circle at center, black 10%, transparent 70%)", maskImage: "radial-gradient(circle at center, black 10%, transparent 70%)" }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      />
    </div>
  )
}

const socialProof = [
  { name: "Sarah", role: "Product Designer", avatar: "S" },
  { name: "Aman", role: "Founder", avatar: "A" },
  { name: "Mira", role: "Frontend Engineer", avatar: "M" },
  { name: "Noah", role: "Indie Hacker", avatar: "N" },
]

const badges = [
  { icon: <Zap className="h-4 w-4" />, label: "Multi-agent flow" },
  { icon: <ShieldCheck className="h-4 w-4" />, label: "Browser-safe runtime" },
  { icon: <Code2 className="h-4 w-4" />, label: "TypeScript-first" },
  { icon: <Layers3 className="h-4 w-4" />, label: "Deploy-ready output" },
]

function MiniPreview() {
  return (
    <motion.div 
      initial={{ y: 0 }}
      animate={{ y: [-10, 10, -10] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="relative mx-auto w-full max-w-[560px]"
    >
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-r from-violet-500/20 via-fuchsia-500/10 to-cyan-500/20 blur-3xl animate-mesh" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/90 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            agentforge.dev/workspace
          </div>
          <div className="w-12" />
        </div>

        <div className="grid min-h-[420px] grid-cols-12">
          <div className="col-span-4 border-r border-white/10 p-4">
            <div className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-white/50">
              Active Agents
            </div>

            <div className="space-y-2">
              {[
                ["Planner", "Building task graph", "bg-violet-500/15 text-violet-200"],
                ["Coder", "Writing app structure", "bg-cyan-500/15 text-cyan-200"],
                ["Reviewer", "Checking quality", "bg-emerald-500/15 text-emerald-200"],
              ].map(([name, status, tone]) => (
                <div
                  key={name}
                  className="rounded-2xl border border-white/10 bg-white/5 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-white">{name}</span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-medium",
                        tone
                      )}
                    >
                      live
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-white/55">{status}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-3">
              <div className="flex items-center gap-2 text-xs text-white/70">
                <Play className="h-3.5 w-3.5 text-violet-300" />
                Preview running
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400" />
              </div>
              <div className="mt-2 text-xs text-white/50">Hot reload connected</div>
            </div>
          </div>

          <div className="col-span-8 bg-[#0a0a0a] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                  build.tsx
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-emerald-300">
                  synced
                </span>
              </div>
              <span className="text-xs text-white/40">0 errors</span>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 font-mono text-[12px] leading-6 text-white/75">
              <span className="text-violet-300">export</span>{" "}
              <span className="text-cyan-300">const</span> product ={" "}
              <span className="text-emerald-300">await</span>{" "}
              <span className="text-white">agents.build</span>({" "}
              <span className="text-white">&quot;SaaS landing page&quot;</span>
              <br />
              {`  `}<span className="text-white">.</span>
              <span className="text-white">plan</span>()
              <br />
              {`  `}<span className="text-white">.</span>
              <span className="text-white">code</span>()
              <br />
              {`  `}<span className="text-white">.</span>
              <span className="text-white">review</span>()
              <br />
              {`  `}<span className="text-white">.</span>
              <span className="text-white">deploy</span>()
              <br />
              <span className="text-white/40">{`// production-ready in minutes`}</span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ["Landing Page", "92% complete", "from-violet-500/15 to-fuchsia-500/15"],
                ["Design System", "18 components", "from-cyan-500/15 to-blue-500/15"],
              ].map(([title, meta, gradient]) => (
                <div
                  key={title}
                  className={cn(
                    "rounded-2xl border border-white/10 bg-gradient-to-br p-4",
                    gradient
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-white">{title}</span>
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  </div>
                  <div className="mt-2 text-xs text-white/60">{meta}</div>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-white/80"
                      style={{ width: title === "Landing Page" ? "92%" : "68%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border-default bg-bg-base">
      <div className="absolute inset-0">
        <WebGLShaderBackground />
        <div className="absolute inset-0 bg-bg-base/80 backdrop-glass" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.15),_transparent_40%),radial-gradient(circle_at_80%_20%,_rgba(34,211,238,0.08),_transparent_28%),linear-gradient(to_bottom,transparent,rgba(255,255,255,0.02),transparent)]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-border-default bg-bg-glass px-4 py-2 text-caption shadow-sm backdrop-glass"
            >
              <Sparkles className="h-4 w-4 text-brand-primary" />
              <span className="text-text-secondary">AgentForge v1 is now in beta</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: easings.smooth }}
              className="mt-6 max-w-3xl text-balance text-hero text-text-primary"
            >
              Build software with{" "}
              <span className="bg-gradient-to-r from-brand-primary via-fuchsia-500 to-pink-500 bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer">
                AI agents
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: easings.smooth }}
              className="mt-6 max-w-2xl text-pretty text-h3 leading-8 text-text-secondary"
            >
              Describe what you want to build. AgentForge’s multi-agent system
              plans, codes, reviews, tests, and deploys — all directly in your browser.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: 0.2 + index * 0.06 }}
                  whileHover={{ y: -2 }}
                  className="inline-flex items-center gap-2 rounded-full border border-border-default bg-bg-glass px-4 py-2 text-caption shadow-sm backdrop-glass"
                >
                  <span className="text-brand-primary">{badge.icon}</span>
                  <span className="text-text-secondary">{badge.label}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: easings.smooth }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Button size="lg" className="group gap-2 rounded-full px-8 shadow-brand-glow transition-all hover:scale-105">
                Start Building
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 bg-bg-glass backdrop-glass transition-all hover:bg-bg-elevated hover:scale-105 shadow-level-1"
              >
                How it works
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <div className="flex items-center -space-x-3">
                {socialProof.map((person) => (
                  <div
                    key={person.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-bg-base bg-bg-elevated text-caption font-medium text-text-primary shadow-level-1"
                    title={`${person.name} · ${person.role}`}
                  >
                    {person.avatar}
                  </div>
                ))}
              </div>

              <div>
                <div className="flex items-center gap-2 text-body font-medium text-text-primary">
                  <Users className="h-4 w-4 text-text-secondary" />
                  <span>Built for founders, designers, and indie devs</span>
                </div>
                <div className="mt-1 text-caption text-text-secondary">
                  Trusted by early builders shipping faster with AI-assisted workflows.
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-12 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {[
                ["1 prompt", "to scaffold the app"],
                ["Multi-agent", "plan, code, review"],
                ["Browser-first", "no setup required"],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-border-default bg-bg-glass p-5 shadow-level-1 backdrop-glass"
                >
                  <div className="text-body font-semibold text-text-primary">{title}</div>
                  <div className="mt-2 text-caption leading-6 text-text-secondary">{desc}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: easings.smooth }}
            className="lg:pl-6"
          >
            <MiniPreview />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
