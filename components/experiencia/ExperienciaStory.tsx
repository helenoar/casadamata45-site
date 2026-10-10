"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { property } from "@/content/data/property";
import { experienciaFinalPhoto, experienciaScenes } from "@/content/data/experiencia";
import { TweakPanel, TWEAK_DEFAULTS, type Tweaks } from "./TweakPanel";
import s from "./experiencia.module.css";

const SCREENS_PER_SCENE = 0.85; // altura do trilho = cenas × 85vh
const TWEAK_KEY = "cdm45-ajustes";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const pad2 = (n: number) => String(n).padStart(2, "0");
const enc = (src: string) => encodeURI(src);

export function ExperienciaStory() {
  const scenes = experienciaScenes;
  const total = scenes.length + 1; // + chamada final
  const trackRef = useRef<HTMLDivElement>(null);
  const phRefs = useRef<Array<HTMLDivElement | null>>([]);
  const sceneRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cueRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const curRef = useRef(0);
  const [idx, setIdx] = useState(0);
  const [solid, setSolid] = useState(false);
  const [tweaks, setTweaks] = useState<Tweaks>(TWEAK_DEFAULTS);
  const [showTweaks, setShowTweaks] = useState(false);

  // painel de ajustes: só aparece em /?ajustes=1; os valores ficam salvos neste navegador
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      if (new URLSearchParams(window.location.search).get("ajustes") !== "1") return;
      setShowTweaks(true);
      try {
        const saved = JSON.parse(localStorage.getItem(TWEAK_KEY) || "null");
        if (saved) setTweaks({ ...TWEAK_DEFAULTS, ...saved });
      } catch {
        /* sem storage: usa o padrão */
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);
  const updateTweaks = (t: Tweaks) => {
    setTweaks(t);
    try {
      localStorage.setItem(TWEAK_KEY, JSON.stringify(t));
    } catch {
      /* ignora */
    }
  };

  const span = () => (trackRef.current ? trackRef.current.offsetHeight - window.innerHeight : 1);
  const goTo = useCallback(
    (k: number) => {
      const track = trackRef.current;
      if (!track) return;
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: track.offsetTop + span() * (k / (total - 1)),
        behavior: reduce ? "auto" : "smooth",
      });
    },
    [total],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let ticking = false;
    let lastIdx = -1;
    let lastSolid = false;

    const render = () => {
      ticking = false;
      const s0 = span();
      const y = window.scrollY - track.offsetTop;
      const p = clamp(y / s0, 0, 1);
      const x = p * (total - 1);
      curRef.current = x;

      for (let k = 0; k < total; k++) {
        const d = Math.abs(x - k);
        const ph = phRefs.current[k];
        if (ph) {
          ph.style.opacity = String(k === 0 && x < 0.5 ? 1 : clamp(1.6 - d * 1.6, 0, 1));
          ph.style.transform = `scale(${1.03 + clamp((x - (k - 1)) / 2, 0, 1) * 0.09})`;
        }
        const sc = sceneRefs.current[k];
        if (sc) {
          const t = clamp(1 - d * 2.2, 0, 1);
          const dir = x < k ? 1 : -1;
          sc.style.opacity = String(t);
          sc.style.transform = `translateY(${dir * (1 - t) * 26}px)`;
          sc.style.filter = t < 1 ? `blur(${(1 - t) * 8}px)` : "none";
          sc.style.pointerEvents = t > 0.7 ? "auto" : "none";
        }
      }

      const i = Math.round(x);
      const started = y > 40;
      const inside = y >= -10 && y < s0 + 10;
      if (cueRef.current) cueRef.current.style.opacity = started ? "0" : "1";
      if (countRef.current) countRef.current.style.opacity = started && inside ? "1" : "0";
      if (nextRef.current) {
        const show = started && inside && i < total - 1;
        nextRef.current.style.opacity = show ? "1" : "0";
        nextRef.current.style.pointerEvents = show ? "auto" : "none";
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;

      if (i !== lastIdx) {
        lastIdx = i;
        setIdx(i);
      }
      const nextSolid = y > s0 - 4;
      if (nextSolid !== lastSolid) {
        lastSolid = nextSolid;
        setSolid(nextSolid);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(render);
      }
    };
    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [total]);

  const photos = [...scenes.map((sc) => ({ src: sc.src, alt: sc.alt })), experienciaFinalPhoto];
  // só monta as fotos perto da cena atual, para não baixar todas de uma vez
  const mounted = (k: number) => Math.abs(k - idx) <= 2;

  const vars = {
    "--t-scale": tweaks.tScale / 100,
    "--s-scale": tweaks.sScale / 100,
    "--t-weight": tweaks.tWeight,
    "--pos": tweaks.pos,
    "--dim": tweaks.dim / 100,
    "--s45": tweaks.s45 / 100,
    "--v45": tweaks.v45 / 100,
    "--g45": tweaks.g45 / 100,
    "--b45": tweaks.b45 / 100,
  } as React.CSSProperties;

  return (
    <div
      className={tweaks.ring === "off" ? s.noRing : undefined}
      style={vars}
      data-align={tweaks.align}
    >
      <header className={`${s.top} ${solid ? s.topSolid : ""}`}>
        <a className={s.logo} href="#inicio">
          Casa da Mata 45
        </a>
        <nav className={s.nav} aria-label="Seções">
          <a href="#avaliacoes">Avaliações</a>
          <a href="#anfitria">Anfitriã</a>
          <a href="#regiao">Região</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <a className={s.btn} href={property.airbnbUrl} target="_blank" rel="noopener noreferrer">
          Reservar no Airbnb
        </a>
      </header>

      <div
        className={s.track}
        id="inicio"
        ref={trackRef}
        style={{ height: `${total * SCREENS_PER_SCENE * 100}vh` }}
      >
        <div className={s.stage}>
          {photos.map((p, k) => (
            <div
              key={p.src}
              className={s.ph}
              ref={(el) => {
                phRefs.current[k] = el;
              }}
              style={k === 0 ? { opacity: 1 } : undefined}
            >
              {mounted(k) ? (
                <Image
                  src={enc(p.src)}
                  alt={p.alt}
                  fill
                  sizes="100vw"
                  quality={72}
                  priority={k === 0}
                />
              ) : null}
            </div>
          ))}
          <div className={s.shade} />

          {scenes.map((sc, k) => {
            const first = k === 0;
            const body = (
              <>
                <p className={s.eyebrow}>{sc.eyebrow}</p>
                {first ? (
                  <h1>
                    {sc.title}
                    <span className={s.mark} aria-label="45">
                      45
                    </span>
                  </h1>
                ) : (
                  <h2>{sc.title}</h2>
                )}
                {sc.sub ? <p className={s.sub}>{sc.sub}</p> : null}
                {sc.chips ? (
                  <ul className={s.chips}>
                    {sc.chips.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                ) : null}
                {sc.facts ? (
                  <div className={s.facts}>
                    {sc.facts.map((f) => (
                      <div key={f.label}>
                        <strong>{f.value}</strong>
                        {f.label}
                      </div>
                    ))}
                  </div>
                ) : null}
              </>
            );
            return (
              <div
                key={sc.title}
                className={`${s.scene} ${first ? s.center : ""}`}
                ref={(el) => {
                  sceneRefs.current[k] = el;
                }}
                style={first ? { opacity: 1 } : undefined}
              >
                {first ? body : <div className={s.wrap}>{body}</div>}
              </div>
            );
          })}

          <div
            className={`${s.scene} ${s.center} ${s.ctaScene}`}
            ref={(el) => {
              sceneRefs.current[total - 1] = el;
            }}
          >
            <p className={s.eyebrow}>Self check-in · a partir das 14h</p>
            <h2 style={{ maxWidth: "12ch" }}>Casa da Mata 45 espera por você</h2>
            <p className={s.sub}>★ 5,0 em 21 avaliações. Todas de 5 estrelas.</p>
            <a
              className={`${s.btn} ${s.btnBig}`}
              href={property.airbnbUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver datas no Airbnb
            </a>
            <a className={s.link} href="#avaliacoes">
              Ler o que os hóspedes dizem ↓
            </a>
          </div>

          <div className={s.dots} aria-label="Ir para a cena">
            {Array.from({ length: total }, (_, k) => (
              <button
                key={k}
                type="button"
                className={k === idx ? s.on : undefined}
                aria-label={`Cena ${k + 1}`}
                onClick={() => goTo(k)}
              />
            ))}
          </div>
          <div className={s.cue} ref={cueRef}>
            <div className={s.mouse} aria-hidden="true" />
            <span>
              Role para baixo
              <small>ou deslize o dedo na tela</small>
            </span>
          </div>
          <div className={s.count} ref={countRef} aria-hidden="true">
            {pad2(idx + 1)} / {pad2(total)}
          </div>
          <button
            className={s.next}
            ref={nextRef}
            type="button"
            style={{ opacity: 0, pointerEvents: "none" }}
            onClick={() => goTo(Math.min(total - 1, Math.round(curRef.current) + 1))}
          >
            Próxima foto ↓
          </button>
          <div className={s.bar}>
            <i ref={barRef} />
          </div>
        </div>
      </div>

      {showTweaks ? <TweakPanel value={tweaks} onChange={updateTweaks} /> : null}
    </div>
  );
}
