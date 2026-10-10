"use client";

import { useState } from "react";

import s from "./experiencia.module.css";

export type Tweaks = {
  tScale: number;
  sScale: number;
  tWeight: string;
  pos: number;
  align: "left" | "center";
  dim: number;
  ring: "on" | "off";
  s45: number;
  v45: number;
  g45: number;
  b45: number;
};

// Valores aprovados pelo Heleno no protótipo (ver skill selo-circular-proporcional).
export const TWEAK_DEFAULTS: Tweaks = {
  tScale: 100,
  sScale: 100,
  tWeight: "300",
  pos: 17,
  align: "left",
  dim: 14,
  ring: "on",
  s45: 42,
  v45: 40,
  g45: 30,
  b45: 5,
};

type RangeKey = "tScale" | "sScale" | "pos" | "dim" | "s45" | "v45" | "g45" | "b45";

const RANGES: Array<{ key: RangeKey; label: string; min: number; max: number; step: number; unit: string }> = [
  { key: "tScale", label: "Tamanho dos títulos", min: 60, max: 130, step: 2, unit: "%" },
  { key: "sScale", label: "Tamanho do subtítulo", min: 70, max: 140, step: 2, unit: "%" },
  { key: "pos", label: "Altura do texto na tela", min: 8, max: 45, step: 1, unit: "% da altura" },
  { key: "dim", label: "Escurecer as fotos", min: 0, max: 60, step: 2, unit: "%" },
  { key: "s45", label: "Tamanho do 45", min: 25, max: 90, step: 1, unit: "%" },
  { key: "v45", label: "Altura do 45", min: -20, max: 120, step: 2, unit: "%" },
  { key: "g45", label: "Distância do 45 ao título", min: 0, max: 100, step: 2, unit: "%" },
  { key: "b45", label: "Espessura do círculo", min: 1, max: 12, step: 0.5, unit: "" },
];

function summary(t: Tweaks) {
  return [
    "Ajustes da página /experiencia (Casa da Mata 45)",
    `Tamanho dos títulos: ${t.tScale}%`,
    `Tamanho do subtítulo: ${t.sScale}%`,
    `Espessura dos títulos: ${t.tWeight}`,
    `Altura do texto: ${t.pos}%`,
    `Alinhamento: ${t.align === "center" ? "centro" : "esquerda"}`,
    `Escurecer fotos: ${t.dim}%`,
    `Círculo do 45: ${t.ring === "on" ? "com" : "sem"}`,
    `Tamanho do 45: ${t.s45}%`,
    `Altura do 45: ${t.v45}%`,
    `Distância do 45: ${t.g45}%`,
    `Espessura do círculo: ${t.b45}`,
  ].join("\n");
}

type Props = { value: Tweaks; onChange: (t: Tweaks) => void };

export function TweakPanel({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const set = <K extends keyof Tweaks>(k: K, v: Tweaks[K]) => onChange({ ...value, [k]: v });
  const text = summary(value);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* sem permissão: o texto continua selecionável abaixo */
    }
  };

  return (
    <>
      <button
        type="button"
        className={s.twBtn}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "✕ Fechar" : "⚙ Ajustes"}
      </button>
      {open ? (
        <aside className={s.tw} aria-label="Ajustes da página">
          <h3>Ajustes</h3>
          <p className={s.hint}>
            Mexa nos controles e veja na hora. Quando gostar, clique em “Copiar ajustes” e cole para mim.
          </p>
          {RANGES.slice(0, 4).map((r) => (
            <RangeField key={r.key} r={r} value={value[r.key]} onChange={(v) => set(r.key, v)} />
          ))}
          <label>
            Espessura dos títulos
            <output />
            <select value={value.tWeight} onChange={(e) => set("tWeight", e.target.value)}>
              <option value="300">Leve (como o site)</option>
              <option value="400">Normal</option>
              <option value="500">Médio</option>
            </select>
          </label>
          <label>
            Alinhamento do texto
            <output />
            <select value={value.align} onChange={(e) => set("align", e.target.value as Tweaks["align"])}>
              <option value="left">Esquerda</option>
              <option value="center">Centro</option>
            </select>
          </label>
          <hr />
          <label>
            Círculo do 45
            <output />
            <select value={value.ring} onChange={(e) => set("ring", e.target.value as Tweaks["ring"])}>
              <option value="on">Com círculo</option>
              <option value="off">Sem círculo</option>
            </select>
          </label>
          {RANGES.slice(4).map((r) => (
            <RangeField key={r.key} r={r} value={value[r.key]} onChange={(v) => set(r.key, v)} />
          ))}
          <div className={s.row}>
            <button type="button" className={s.btn} onClick={copy}>
              {copied ? "Copiado ✓" : "Copiar ajustes"}
            </button>
            <button
              type="button"
              className={`${s.btn} ${s.btnGhost}`}
              onClick={() => onChange(TWEAK_DEFAULTS)}
            >
              Voltar ao padrão
            </button>
          </div>
          <textarea readOnly value={text} aria-label="Ajustes atuais" />
        </aside>
      ) : null}
    </>
  );
}

function RangeField({
  r,
  value,
  onChange,
}: {
  r: (typeof RANGES)[number];
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <label>
      {r.label}
      <output>
        {value}
        {r.unit === "%" ? "%" : r.unit ? ` ${r.unit}` : ""}
      </output>
      <input
        type="range"
        min={r.min}
        max={r.max}
        step={r.step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </label>
  );
}
