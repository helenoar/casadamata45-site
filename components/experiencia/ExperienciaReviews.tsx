"use client";

import { useState } from "react";

import { property } from "@/content/data/property";
import { reviews, reviewsSummary } from "@/content/data/reviews";
import s from "./experiencia.module.css";

const INITIAL = 6;

const CATEGORY_LABELS: Array<[keyof typeof reviewsSummary.categoryScores, string]> = [
  ["cleanliness", "Limpeza"],
  ["accuracy", "Precisão do anúncio"],
  ["checkIn", "Check-in"],
  ["communication", "Comunicação"],
  ["location", "Localização"],
  ["value", "Custo-benefício"],
];

const fmt = (n: number) => n.toFixed(1).replace(".", ",");

// A avaliação do Pedro (id 21) cita um "Rodrigo" que ainda não foi confirmado com a cliente
// (ver TODO em reviews.ts). Fica fora desta página até a confirmação.
const PENDING_CONFIRMATION_IDS = new Set([21]);
const visibleReviews = reviews.filter((r) => !PENDING_CONFIRMATION_IDS.has(r.id));

export function ExperienciaReviews() {
  const [shown, setShown] = useState(INITIAL);
  const list = visibleReviews.slice(0, shown);

  return (
    <>
      <div className={s.score}>
        <div>
          <div className={s.bigN}>{fmt(reviewsSummary.overallRating)}</div>
          <div className={s.stars} aria-label="5 estrelas">
            ★★★★★
          </div>
          <p className={s.scoreNote}>Preferido dos hóspedes · top 5% das acomodações do Airbnb</p>
        </div>
        <div className={s.cats}>
          {CATEGORY_LABELS.map(([key, label]) => {
            const v = reviewsSummary.categoryScores[key];
            return (
              <div className={s.cat} key={key}>
                <span>{label}</span>
                <b>{fmt(v)}</b>
                <div className={s.tr}>
                  <i style={{ width: `${(v / 5) * 100}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className={s.tag}>O que mais aparece nos comentários</p>
      <ul className={s.words}>
        {reviewsSummary.mostMentionedWords.map((w) => (
          <li key={w.word}>
            {w.word}
            <span>{w.count}</span>
          </li>
        ))}
      </ul>

      <div className={s.rev}>
        {list.map((r) => (
          <article className={s.card} key={r.id}>
            <div className={s.st} aria-label="5 estrelas">
              ★★★★★
            </div>
            <p>{r.text}</p>
            <footer>
              <b>{r.guestName}</b> · {r.date}
            </footer>
          </article>
        ))}
      </div>

      <div className={s.more}>
        <p>
          Mostrando {list.length} de {reviewsSummary.reviewCount} avaliações.
        </p>
        {shown < visibleReviews.length ? (
          <button type="button" className={`${s.btn} ${s.btnGhost}`} onClick={() => setShown(visibleReviews.length)}>
            Ver mais comentários
          </button>
        ) : null}
        <a className={s.btn} href={property.airbnbUrl} target="_blank" rel="noopener noreferrer">
          Ver todas no Airbnb
        </a>
      </div>
    </>
  );
}
