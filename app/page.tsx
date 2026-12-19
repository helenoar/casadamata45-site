import type { Metadata } from "next";
import Image from "next/image";

import { ExperienciaReviews } from "@/components/experiencia/ExperienciaReviews";
import { ExperienciaStory } from "@/components/experiencia/ExperienciaStory";
import s from "@/components/experiencia/experiencia.module.css";
import { faq } from "@/content/data/faq";
import { host } from "@/content/data/host";
import { locationFacts } from "@/content/data/location-facts";
import { property } from "@/content/data/property";
import { FaqJsonLd } from "@/components/schema/FaqJsonLd";
import { DEFAULT_DESCRIPTION } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Casa da Mata 45 | Casa contêiner na Mata Atlântica, Nova Lima" },
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/" },
};

const FAQ_QUESTIONS = [
  "Como funciona o check-in?",
  "Quantas pessoas cabem na Casa da Mata?",
  "É seguro?",
  "Tem Wi-Fi?",
  "Tem estacionamento?",
  "Dá para ficar hospedado por um período longo?",
];

const BIO_QUOTE =
  "Recebo pessoas como quem recebe em casa: com presença, escuta e cuidado. […] A Casa da Mata 45 nasce desse lugar: natureza, arte, silêncio e acolhimento.";

export default function Home() {
  const faqItems = FAQ_QUESTIONS.map((q) => faq.find((f) => f.question === q)).filter(
    (f): f is NonNullable<typeof f> => Boolean(f),
  );

  return (
    <main className={s.root}>
      <FaqJsonLd />
      <ExperienciaStory />

      <section className={`${s.page} ${s.alt}`} id="avaliacoes">
        <div className={s.inner}>
          <p className={s.tag}>Avaliações</p>
          <h2 className={s.t}>21 hóspedes, 21 notas máximas</h2>
          <ExperienciaReviews />
        </div>
      </section>

      <section className={s.page} id="anfitria">
        <div className={s.inner}>
          <p className={s.tag}>Anfitriã</p>
          <div className={s.host}>
            <Image
              src="/images/anfitria-leticia.jpg"
              alt={`${host.name}, anfitriã da Casa da Mata 45`}
              width={520}
              height={520}
            />
            <div>
              <blockquote>“{BIO_QUOTE}”</blockquote>
              <cite>{host.name} · bailarina e anfitriã</cite>
              <div className={s.badges}>
                {host.isSuperhost ? <span>Superhost</span> : null}
                <span>Responde em {host.responseTime}</span>
                {host.identityVerified ? <span>Identidade verificada</span> : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${s.page} ${s.alt}`} id="regiao">
        <div className={s.inner}>
          <p className={s.tag}>Região</p>
          <h2 className={s.t}>No {locationFacts.condominium}, {locationFacts.city}</h2>
          <div className={s.region}>
            <div className={s.dist}>
              {[...locationFacts.distances]
                .sort((a, b) => a.km - b.km)
                .map((d) => (
                  <div key={d.label}>
                    <span>{d.label}</span>
                    <b>{d.km} km</b>
                  </div>
                ))}
            </div>
            <p>
              A casa fica na área de Mata Atlântica do condomínio. Dali saem trilhas ao longo do Ribeirão dos
              Macacos, com cachoeiras e restaurantes por perto.
            </p>
          </div>
          <div className={s.att}>
            <figure>
              <Image
                src="/images/regiao-trilhas.jpg"
                alt="Piscina natural de águas claras entre pedras"
                fill
                sizes="(min-width: 700px) 50vw, 100vw"
              />
              <figcaption>
                <b>Trilhas e cachoeiras</b>Ribeirão dos Macacos a 2 km
              </figcaption>
            </figure>
            <figure>
              <Image
                src="/images/regiao-inhotim.jpg"
                alt="Obra de arte colorida no Instituto Inhotim"
                fill
                sizes="(min-width: 700px) 50vw, 100vw"
              />
              <figcaption>
                <b>Instituto Inhotim</b>Museu a céu aberto · 30 km
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className={`${s.page} ${s.faq}`} id="duvidas">
        <div className={s.inner}>
          <p className={s.tag}>Dúvidas</p>
          <h2 className={s.t}>O que as pessoas perguntam</h2>
          {faqItems.map((f) => (
            <details key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={`${s.page} ${s.final}`}>
        <div className={s.inner}>
          <h2>Pronto para desacelerar?</h2>
          <p>Veja as datas livres e reserve direto no Airbnb.</p>
          <a className={`${s.btn} ${s.btnBig}`} href={property.airbnbUrl} target="_blank" rel="noopener noreferrer">
            Reservar no Airbnb
          </a>
          <small>Cancelamento: política padrão do Airbnb, que varia conforme as datas.</small>
          <small className={s.credit}>
            Site feito por{" "}
            <a href="https://lab360portfolio.vercel.app" target="_blank" rel="noopener noreferrer">
              LAB 360°™
            </a>
          </small>
        </div>
      </section>
    </main>
  );
}
