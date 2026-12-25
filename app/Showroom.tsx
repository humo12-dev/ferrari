"use client";
import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { cars, tech, photos } from "./cars";

import dynamic from "next/dynamic";
const Studio = dynamic(() => import("./Studio"), {
  ssr: false,
  loading: () => <div className="loading">Загрузка 3D…</div>,
});
const nav = [
  ["home", "Главная"],
  ["models", "Модели"],
  ["tech", "Технологии"],
  ["gallery", "Галерея"],
];
function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      style={{ transform: "rotate(" + angle + "deg)" }}
      aria-hidden
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}
function Controls({ step }: { step: (d: number) => void }) {
  return (
    <div className="flex gap-3">
      {[-1, 1].map((d) => (
        <button
          key={d}
          aria-label={d < 0 ? "Назад" : "Вперёд"}
          className="circle"
          onClick={() => step(d)}
        >
          <Arrow angle={d < 0 ? 180 : 0} />
        </button>
      ))}
    </div>
  );
}
function Header({ sub }: { sub: boolean }) {
  const [open, menu] = useState(false);
  const [active, set] = useState("home");
  useEffect(() => {
    const scroll = () =>
      set(
        [...nav, ["contacts"]]
          .reverse()
          .find(
            ([id]) =>
              (document.getElementById(id)?.getBoundingClientRect().top ??
                Infinity) <
              innerHeight * 0.48,
          )?.[0] || "home",
      );
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header
      className={open ? "open" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") menu(false);
      }}
    >
      <Link href="/#home" aria-label="Ferrari" onClick={() => menu(false)}>
        <img className="logo" src="/horse.svg" alt="Ferrari" />
      </Link>
      <nav>
        {nav.map(([id, name]) => (
          <Link
            key={id}
            className={!sub && active === id ? "active" : ""}
            href={"/#" + id}
            onClick={() => menu(false)}
          >
            {name}
          </Link>
        ))}
      </nav>
      <a
        href="#contacts"
        className="pill outlineBtn"
        onClick={() => menu(false)}
      >
        Связаться <Arrow angle={-45} />
      </a>
      <button
        aria-label="Меню"
        aria-expanded={open}
        className="menu"
        onClick={() => menu(!open)}
      >
        <i />
        <i />
      </button>
    </header>
  );
}
export default function Showroom({ detail }: { detail?: number }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".blockSection").forEach((section) => {
        gsap.from(section.children, {
          y: 32,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 92%", once: true },
        });
      });
      gsap.to(".backdrop", {
        yPercent: 14,
        scale: 1.055,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => motion.revert();
  }, []);
  const sub = detail !== undefined;
  const [index, set] = useState(detail ?? 0),
    car = cars[index];
  const [feature, select] = useState(0),
    [pic, view] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null),
    drag = useRef<number | null>(null);
  const [live, show] = useState(false);
  function enter() {
    show(true);
    viewer.current?.showModal();
  }
  const modal = useRef<HTMLDialogElement>(null);
  const step = (d: number) => set((i) => (i + d + cars.length) % cars.length);
  const browse = (d: number) =>
    view((i) => (i + d + photos.length) % photos.length);
  const [image, title, description] = tech[feature];
  return (
    <>
      <Header sub={sub} />
      <main>
        <section id="home" className="hero">
          <div className="backdrop">
            <img
              className="poster"
              key={car.id}
              fetchPriority="high"
              src={"/" + car.id + ".webp"}
              alt={"Ferrari " + car.name}
            />
          </div>
          {!index && (
            <div
              className="hit"
              onPointerDown={(e) => {
                drag.current = e.clientX;
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (
                  drag.current !== null &&
                  Math.abs(drag.current - e.clientX) > 12
                ) {
                  drag.current = null;
                  enter();
                }
              }}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
            />
          )}
          <dialog
            className="studio"
            ref={viewer}
            onClose={() => show(false)}
            aria-label="3D-обзор Ferrari 458 Spider"
          >
            <button
              className="circle close"
              aria-label="Закрыть"
              onClick={() => viewer.current?.close()}
            >
              ×
            </button>
            <p className="eyebrow">458 Spider</p>
            <p className="hint">Вращайте автомобиль и меняйте масштаб</p>
            {live && <Studio />}
          </dialog>
          <div className="intro" key={index}>
            <p className="eyebrow">Ferrari</p>
            <h1>{car.name}</h1>
            <div className="stats">
              {[
                [car.power, "л.с.", "Мощность"],
                [car.sprint, "с", "0–100 км/ч"],
                [car.speed, "км/ч", "Макс. скорость"],
              ].map(([value, unit, label]) => (
                <div key={label}>
                  <strong>
                    {value} <small>{unit}</small>
                  </strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="actions flex items-center gap-4">
              {sub ? (
                <a className="pill red" href="#spec">
                  Характеристики <Arrow angle={90} />
                </a>
              ) : (
                <Link className="pill red" href={"/models/" + car.id}>
                  Подробнее <Arrow angle={-45} />
                </Link>
              )}
              {index === 0 && (
                <button className="pill outlineBtn orbit" onClick={enter}>
                  <svg
                    viewBox="0 0 36 24"
                    width="34"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  >
                    <path d="M6 10C-7 22 40 22 30 10M9 18l4-3-2 5" />
                    <text
                      x="7"
                      y="11"
                      fill="currentColor"
                      stroke="none"
                      fontSize="11"
                    >
                      360°
                    </text>
                  </svg>
                  3D-обзор
                </button>
              )}
            </div>
          </div>
          <div className="base">
            {sub ? (
              <Link className="flex gap-3 items-center" href="/#models">
                <Arrow angle={180} /> Все модели
              </Link>
            ) : (
              <div className="flex items-center gap-7">
                <Controls step={step} />
                <div className="counter">
                  0{index + 1}
                  <i>
                    <b style={{ width: ((index + 1) * 100) / 3 + "%" }} />
                  </i>
                  <span>03</span>
                </div>
              </div>
            )}
            <a
              className="down"
              href={sub ? "#spec" : "#models"}
              aria-label="Листать вниз"
            >
              <i />
              <Arrow angle={90} />
            </a>
            <div className="previews">
              {cars.map((c, i) =>
                sub ? (
                  <Link
                    key={c.id}
                    href={"/models/" + c.id}
                    aria-label={c.name}
                    className={index === i ? "selected" : ""}
                  >
                    <img src={"/" + c.id + ".webp"} alt={c.name} />
                  </Link>
                ) : (
                  <button
                    key={c.id}
                    aria-pressed={index === i}
                    onClick={() => set(i)}
                    className={index === i ? "selected" : ""}
                  >
                    <img src={"/" + c.id + ".webp"} alt={c.name} />
                  </button>
                ),
              )}
            </div>
          </div>
        </section>
        {sub && (
          <section id="spec" className="blockSection split">
            <div>
              <p className="eyebrow">{car.year} · Ferrari</p>
              <h2>{car.name}</h2>
              <p className="copy">{car.story}</p>
            </div>
            <dl>
              {[
                ["Двигатель", index ? "V8 Biturbo" : "V8 атмосферный"],
                ["Рабочий объём", car.volume + " см³"],
                ["Мощность", car.power + " л.с."],
                ["Крутящий момент", car.torque + " Н·м"],
                ["Сухая масса", car.weight + " кг"],
                ["Трансмиссия", "7-ступенчатая F1 DCT"],
                ["Привод", "Задний"],
                ["Разгон до 100 км/ч", (index ? "" : "< ") + car.sprint + " с"],
                [
                  "Макс. скорость",
                  (index === 2 ? "" : "> ") + car.speed + " км/ч",
                ],
              ].map(([a, b]) => (
                <div key={a} className="flex justify-between">
                  <dt>{a}</dt>
                  <dd>{b}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <section className="blockSection" id="models">
          <p className="eyebrow">Коллекция V8</p>
          <h2>Модельный ряд</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {cars.map((c) => (
              <Link key={c.id} className="card" href={"/models/" + c.id}>
                <img loading="lazy" src={"/" + c.id + ".webp"} alt={c.name} />
                <div>
                  <small>
                    {c.year} / {c.power} л.с.
                  </small>
                  <h3>
                    {c.name}
                    <Arrow angle={-45} />
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
        {!sub && (
          <>
            <section className="blockSection split" id="tech">
              <img
                key={image}
                className="feature"
                loading="lazy"
                src={"/" + image + ".webp"}
                alt={title}
              />
              <div>
                <p className="eyebrow">458 Italia</p>
                <h2>Технологии</h2>
                {tech.map(([id, name], i) => (
                  <div className="topic" key={id}>
                    <button
                      onClick={() => select(i)}
                      aria-expanded={feature === i}
                    >
                      {name}
                      <span>{feature === i ? "−" : "+"}</span>
                    </button>
                    {feature === i && <p className="copy">{description}</p>}
                  </div>
                ))}
              </div>
            </section>
            <section className="blockSection" id="gallery">
              <p className="eyebrow">В деталях</p>
              <h2>Галерея</h2>
              <div className="tiles">
                {photos.slice(0, 4).map(([id, label], i) => (
                  <button
                    key={id}
                    onClick={() => {
                      view(i);
                      modal.current?.showModal();
                    }}
                  >
                    <img loading="lazy" src={"/" + id + ".webp"} alt={label} />
                    <span>＋</span>
                  </button>
                ))}
              </div>
            </section>
            <dialog
              ref={modal}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") browse(1);
                if (e.key === "ArrowLeft") browse(-1);
              }}
            >
              <button
                className="circle close"
                aria-label="Закрыть"
                onClick={() => modal.current?.close()}
              >
                ×
              </button>
              <img
                key={pic}
                src={"/" + photos[pic][0] + ".webp"}
                alt={photos[pic][1]}
              />
              <div className="flex justify-between items-center gap-3">
                <span>
                  0{pic + 1} / 07　{photos[pic][1]}
                </span>
                <Controls step={browse} />
              </div>
            </dialog>
          </>
        )}
      </main>
      <footer className="blockSection" id="contacts">
        <p className="eyebrow">Контакты</p>
        <h2>Ferrari S.p.A.</h2>
        <div className="flex flex-wrap justify-between gap-6">
          <div>
            <p>Via Abetone Inferiore 4, Маранелло, Италия</p>
            <a className="text-2xl" href="tel:+390536931550">
              +39 0536 931 550
            </a>
          </div>
          <a
            className="pill outlineBtn"
            href="https://www.google.com/maps/search/?api=1&query=Ferrari+S.p.A.+Via+Abetone+Inferiore+4+Maranello"
            target="_blank"
            rel="noreferrer"
          >
            На карте <Arrow angle={-45} />
          </a>
        </div>
        <div className="links flex gap-5 flex-wrap">
          {nav.map(([id, n]) => (
            <Link href={"/#" + id} key={id}>
              {n}
            </Link>
          ))}
          <a className="ml-auto" href="#home">
            Наверх ↑
          </a>
        </div>
        <small>
          Независимая виртуальная выставка · Визуализации созданы с помощью ИИ ·{" "}
          <a href="https://threejs.org/examples/webgl_materials_car.html">
            3D-модель 458 — vicent091036
          </a>
        </small>
      </footer>
    </>
  );
}
