"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/** Prefix for `public/` assets in production, e.g. `${BASE_PATH}/hero.png` */
const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/mytabi-mediakit-pop" : "";

const STAT_REVEAL_DELAYS = [
  "delay-100",
  "delay-200",
  "delay-300",
  "delay-400",
] as const;

const RESULT_GRADIENTS = [
  "gradient-pink-orange",
  "gradient-sky-mint",
  "gradient-purple-pink",
] as const;

const FAQ_REVEAL_DELAYS = [
  "delay-100",
  "delay-100",
  "delay-200",
  "delay-200",
  "delay-300",
  "delay-300",
  "delay-400",
] as const;

function Reveal({
  children,
  className = "",
  delayClass = "",
}: {
  children: ReactNode;
  className?: string;
  delayClass?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${visible ? "animate-slide-up opacity-100" : "opacity-0"} ${delayClass} ${className}`}
      style={
        visible
          ? undefined
          : { animation: "none", transform: "translateY(40px)" }
      }
    >
      {children}
    </div>
  );
}

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function IconTikTok({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 11-2.89-2.89c.06 0 .12.01.18.01V9.4a6.28 6.28 0 00-1.04-.09A6.27 6.27 0 005 15.58 6.27 6.27 0 0011.27 22a6.28 6.28 0 006.28-6.28V9.01a8.16 8.16 0 004.77 1.54v-3.4a4.85 4.85 0 01-2.73-.46z" />
    </svg>
  );
}

const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "依頼の流れは？",
    a: "お問い合わせ → ヒアリング・ご提案 → 契約・撮影スケジュール確定 → 納品・レポート、の順でスムーズに進めます。",
  },
  {
    q: "対応できる言語は？",
    a: "日本語・英語に加え、企画に応じて多言語での訴求や字幕対応もご相談ください。海外ユーザー向けの自然なトーンを意識しています。",
  },
  {
    q: "撮影・編集は含まれますか？",
    a: "リール・ショート向けの撮影・編集をワンストップでご提供します。ご希望に応じてロケーション提案も可能です。",
  },
  {
    q: "掲載期間や二次利用の条件は？",
    a: "プランに応じて掲載期間・ストーリー・フィードの使い分け、広告利用の可否を個別にご案内します。",
  },
  {
    q: "急ぎの案件にも対応できますか？",
    a: "スケジュール次第ですが、可能な限り調整します。まずは希望納期をお知らせください。",
  },
  {
    q: "地域・業種の制限はありますか？",
    a: "観光・宿泊・グルメ・体験などインバウンドに効くジャンルを中心に、ブランドに合わせて最適化します。",
  },
  {
    q: "成果の測り方は？",
    a: "再生数・保存数・プロフィール遷移・問い合わせ数など、目的に合わせたKPIを事前にすり合わせ、レポートで共有します。",
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollToId = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      data-base-path={BASE_PATH}
    >

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-pop-border-light bg-pop-white/85 backdrop-blur-md">
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6"
          aria-label="メイン"
        >
          <button
            type="button"
            onClick={() => scrollToId("top")}
            className="font-display text-xl font-bold tracking-tight text-pop-pink transition hover:text-pop-orange"
          >
            myTabi
          </button>
          <ul className="flex flex-wrap items-center justify-end gap-1 text-sm font-semibold text-pop-dark md:gap-3">
            {[
              ["about", "About"],
              ["services", "Services"],
              ["faq", "FAQ"],
              ["contact", "Contact"],
            ].map(([id, label]) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => scrollToId(id)}
                  className="rounded-full px-3 py-1.5 text-pop-gray transition hover:bg-pop-yellow-light hover:text-pop-dark"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="top"
        className="gradient-hero relative overflow-hidden px-4 pb-20 pt-14 md:pb-28 md:pt-20"
      >
        <div
          className="blob absolute -right-16 -top-10 h-48 w-48 bg-pop-yellow/40 animate-float blur-sm md:h-72 md:w-72"
          aria-hidden
        />
        <div
          className="blob-alt absolute bottom-8 left-[-3rem] h-40 w-40 bg-pop-sky/35 animate-bounce-soft blur-sm md:h-56 md:w-56"
          aria-hidden
        />
        <div
          className="blob absolute left-1/3 top-1/2 h-24 w-24 bg-pop-white/25 animate-wiggle"
          aria-hidden
        />

        <div className="relative mx-auto max-w-6xl text-center">
          <Reveal delayClass="delay-100">
            <span className="tag-pill mb-4 inline-flex bg-pop-white/90 text-pop-pink shadow-sm">
              インバウンド旅行インフルエンサー
            </span>
          </Reveal>
          <Reveal delayClass="delay-200">
            <h1 className="font-display mx-auto max-w-4xl text-4xl font-bold leading-tight text-pop-white drop-shadow-sm md:text-6xl lg:text-7xl">
              日本の「行きたい」を、
              <br className="hidden sm:block" />
              世界のタイムラインへ
            </h1>
          </Reveal>
          <Reveal delayClass="delay-300">
            <p className="mx-auto mt-6 max-w-2xl text-lg font-medium text-pop-white/95 md:text-xl">
              myTabi は、訪日シーンに強いクリエイティブで
              <br className="hidden md:block" />
              フォロワーの心を動かし、問い合わせと来訪につなげます。
            </p>
          </Reveal>
          <Reveal delayClass="delay-400">
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => scrollToId("contact")}
                className="card-pop font-display rounded-full bg-pop-white px-8 py-3.5 text-lg font-bold text-pop-pink shadow-lg"
              >
                お仕事のご相談
              </button>
              <button
                type="button"
                onClick={() => scrollToId("services")}
                className="card-pop rounded-full border-2 border-pop-white/80 bg-pop-white/10 px-6 py-3 font-semibold text-pop-white backdrop-blur-sm"
              >
                料金を見る
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="relative bg-pop-bg px-4 py-16 md:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <Reveal>
            <div className="relative">
              <div
                className="gradient-purple-pink blob relative mx-auto flex aspect-square max-w-sm items-center justify-center p-8 shadow-xl md:mx-0"
              >
                <div className="blob-alt flex h-full w-full flex-col items-center justify-center bg-pop-white/95 p-6 text-center">
                  <span className="font-display text-6xl animate-bounce-soft">
                    ✈️
                  </span>
                  <p className="mt-4 font-display text-2xl font-bold text-pop-purple">
                    myTabi
                  </p>
                  <p className="mt-2 text-sm text-pop-gray">
                    Inbound × Creator
                  </p>
                </div>
              </div>
              <div
                className="absolute -bottom-4 -right-2 rounded-2xl bg-pop-mint px-4 py-2 font-display text-sm font-bold text-pop-white shadow-lg animate-wiggle md:right-8"
              >
                Let&apos;s go!
              </div>
            </div>
          </Reveal>
          <div className="space-y-6">
            <Reveal delayClass="delay-100">
              <h2 className="font-display text-3xl font-bold text-pop-dark md:text-4xl">
                About{" "}
                <span className="text-pop-pink">myTabi</span>
              </h2>
            </Reveal>
            <Reveal delayClass="delay-200">
              <p className="text-lg leading-relaxed text-pop-gray">
                観光地の魅力を「伝わる短尺」に落とし込み、海外ユーザーの興味を行動に変えることを大切にしています。トレンドと現地のリアルを両立した発信が得意です。
              </p>
            </Reveal>
            <Reveal delayClass="delay-300">
              <ul className="grid gap-4 sm:grid-cols-3">
                {[
                  { n: "5年+", l: "ガイド歴", c: "bg-pop-pink-light text-pop-pink" },
                  { n: "数万人", l: "案内実績", c: "bg-pop-orange-light text-pop-orange" },
                  { n: "3ヶ国語", l: "で発信", c: "bg-pop-sky-light text-pop-sky" },
                ].map((item) => (
                  <li
                    key={item.l}
                    className={`card-pop rounded-2xl border border-pop-border ${item.c} p-4 text-center font-bold shadow-sm`}
                  >
                    <p className="font-display text-2xl">{item.n}</p>
                    <p className="mt-1 text-sm text-pop-dark/80">{item.l}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="gradient-sky-mint px-4 py-16 text-pop-white md:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-display text-center text-3xl font-bold md:text-4xl">
              Reach &amp; Numbers
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-pop-white/90">
              累積のリーチと、旅好きコミュニティへの浸透度です。
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { v: "37万+", s: "フォロワー", icon: "👥" },
              { v: "5000万+", s: "月間再生", icon: "▶️" },
              { v: "45+", s: "国・地域リーチ", icon: "🌏" },
              { v: "5年", s: "発信・現場経験", icon: "⭐" },
            ].map((stat, i) => (
              <Reveal key={stat.s} delayClass={STAT_REVEAL_DELAYS[i]}>
                <li className="card-pop blob rounded-3xl border-2 border-pop-white/30 bg-pop-white/15 p-6 text-center backdrop-blur-sm">
                  <span className="text-3xl" aria-hidden>
                    {stat.icon}
                  </span>
                  <p className="font-display mt-3 text-3xl font-bold md:text-4xl">
                    {stat.v}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-pop-white/90">
                    {stat.s}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="bg-pop-bg-alt px-4 py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-display text-center text-3xl font-bold text-pop-dark md:text-4xl">
              Services &amp;{" "}
              <span className="text-pop-orange">料金目安</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-pop-gray">
              シンプルでわかりやすい料金設計。詳細はお気軽にお問い合わせください。
            </p>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <Reveal>
              <article className="card-pop blob-alt rounded-3xl border-2 border-pop-pink/30 bg-pop-white p-8 shadow-md">
                <div className="tag-pill bg-pop-pink-light text-pop-pink">
                  料金の考え方
                </div>
                <p className="font-display mt-6 text-4xl font-bold text-pop-dark">
                  1フォロワー
                  <span className="text-pop-pink">=</span>1円
                </p>
                <p className="mt-4 text-pop-gray">
                  リーチ規模に応じた公平なベースライン。企画の複雑さやロケーションは個別お見積りで調整します。
                </p>
              </article>
            </Reveal>
            <Reveal delayClass="delay-100">
              <article className="card-pop gradient-pink-orange rounded-3xl p-8 text-pop-white shadow-lg">
                <div className="tag-pill bg-pop-white/25 text-pop-white">
                  Instagram
                </div>
                <h3 className="font-display mt-6 text-2xl font-bold">
                  リール制作・掲載
                </h3>
                <p className="font-display mt-4 text-4xl font-bold">
                  ¥250,000
                  <span className="text-lg font-semibold opacity-90">〜</span>
                </p>
                <p className="mt-4 text-sm text-pop-white/95">
                  企画・撮影・編集・投稿まで。ブランドに合わせたCTA設計もサポート。
                </p>
              </article>
            </Reveal>
            <Reveal delayClass="delay-200">
              <article className="card-pop gradient-sky-mint rounded-3xl p-8 text-pop-white shadow-lg">
                <div className="tag-pill bg-pop-white/25 text-pop-white">
                  TikTok
                </div>
                <h3 className="font-display mt-6 text-2xl font-bold">
                  ショート動画
                </h3>
                <p className="font-display mt-4 text-4xl font-bold">
                  ¥120,000
                  <span className="text-lg font-semibold opacity-90">〜</span>
                </p>
                <p className="mt-4 text-sm text-pop-white/95">
                  トレンド音源・フック設計でバズの種を最大化。クロス投稿も相談OK。
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="relative overflow-hidden bg-pop-white px-4 py-16 md:py-24">
        <div
          className="blob absolute -right-20 top-10 h-64 w-64 bg-pop-yellow-light/50"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-display text-center text-3xl font-bold md:text-4xl">
              Case <span className="text-pop-mint">Results</span>
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "1500万+",
                sub: "単月再生の実績",
                desc: "シリーズ企画で継続的に再生を伸長。",
              },
              {
                title: "3倍",
                sub: "問い合わせ増",
                desc: "プロフィール導線とストーリー設計でCV改善。",
              },
              {
                title: "50%",
                sub: "海外からの反応",
                desc: "英語圏・東南アジアからの保存・シェアが顕著。",
              },
            ].map((c, i) => (
              <Reveal
                key={c.sub}
                delayClass={STAT_REVEAL_DELAYS[i] ?? "delay-100"}
              >
                <li
                  className={`card-pop blob rounded-3xl ${RESULT_GRADIENTS[i]} p-1 shadow-md`}
                >
                  <div className="blob-alt h-full rounded-[1.35rem] bg-pop-white p-6">
                    <p className="font-display text-4xl font-bold text-pop-dark">
                      {c.title}
                    </p>
                    <p className="mt-1 font-semibold text-pop-gray">{c.sub}</p>
                    <p className="mt-4 text-sm leading-relaxed text-pop-gray">
                      {c.desc}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Posts */}
      <section className="gradient-purple-pink px-4 py-16 text-pop-white md:py-20">
        <div className="mx-auto max-w-6xl text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Latest Posts
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-pop-white/90">
              日々の旅ネタとスポット紹介はこちらからチェック。
            </p>
          </Reveal>
          <Reveal delayClass="delay-200">
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              <a
                href="https://www.instagram.com/mytabi_travel/"
                target="_blank"
                rel="noopener noreferrer"
                className="card-pop flex items-center gap-3 rounded-2xl bg-pop-white px-8 py-4 font-display text-lg font-bold text-pop-pink shadow-lg"
              >
                <IconInstagram className="h-8 w-8" />
                @mytabi_travel
              </a>
              <a
                href="https://www.tiktok.com/@mytabi_travel"
                target="_blank"
                rel="noopener noreferrer"
                className="card-pop flex items-center gap-3 rounded-2xl bg-pop-white px-8 py-4 font-display text-lg font-bold text-pop-dark shadow-lg"
              >
                <IconTikTok className="h-8 w-8" />
                @mytabi_travel
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-pop-bg px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-display text-center text-3xl font-bold text-pop-dark md:text-4xl">
              FAQ
            </h2>
            <p className="mt-3 text-center text-pop-gray">
              よくいただくご質問（7）
            </p>
          </Reveal>
          <ul className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, i) => {
              const open = openFaq === i;
              return (
                <Reveal
                  key={item.q}
                  delayClass={FAQ_REVEAL_DELAYS[i] ?? "delay-400"}
                >
                  <li>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="card-pop flex w-full items-center justify-between gap-4 rounded-2xl border-2 border-pop-border bg-pop-white px-5 py-4 text-left font-semibold text-pop-dark shadow-sm"
                      aria-expanded={open}
                    >
                      <span>{item.q}</span>
                      <span
                        className={`text-pop-pink transition-transform ${open ? "rotate-180" : ""}`}
                        aria-hidden
                      >
                        ▼
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="rounded-b-2xl border-x-2 border-b-2 border-pop-border border-t-0 bg-pop-bg-alt px-5 py-4 text-sm leading-relaxed text-pop-gray">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Thoughts */}
      <section className="border-t border-pop-border bg-pop-white px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-display text-center text-3xl font-bold md:text-4xl">
              Thoughts
            </h2>
          </Reveal>
          <Reveal delayClass="delay-100">
            <article className="card-pop relative mt-10 overflow-hidden rounded-3xl border-2 border-pop-mint/40 bg-pop-mint-light/30 p-8 md:p-10">
              <div
                className="blob absolute -right-8 -top-8 h-32 w-32 bg-pop-yellow/40"
                aria-hidden
              />
              <p className="relative text-lg leading-relaxed text-pop-dark">
                インバウンドの「最初の一歩」は、検索の前にSNSにあることが多いと感じています。だからこそ、現地の空気感と行きやすさを同じ画面に収めることを大切にしています。パートナー様の想いを短尺に凝縮し、海外の誰かの旅のきっかけになる——そんなクリエイティブを一緒に作れたら嬉しいです。
              </p>
              <p className="relative mt-6 font-display text-right text-lg font-bold text-pop-mint">
                — myTabi
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="gradient-hero px-4 py-16 md:py-24"
      >
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-pop-white md:text-4xl">
              Contact
            </h2>
            <p className="mt-3 text-pop-white/95">
              キャンペーン・取材・タイアップのご相談はメールまたはSNSからどうぞ。
            </p>
          </Reveal>
          <Reveal delayClass="delay-200">
            <a
              href="mailto:mytabi.travel@gmail.com"
              className="card-pop mt-8 inline-block rounded-full bg-pop-white px-8 py-4 font-display text-lg font-bold text-pop-pink shadow-xl"
            >
              mytabi.travel@gmail.com
            </a>
          </Reveal>
          <Reveal delayClass="delay-300">
            <div className="mt-8 flex items-center justify-center gap-6">
              <a
                href="https://www.instagram.com/mytabi_travel/"
                target="_blank"
                rel="noopener noreferrer"
                className="card-pop flex h-14 w-14 items-center justify-center rounded-full bg-pop-white text-pop-pink shadow-lg"
                aria-label="Instagram @mytabi_travel"
              >
                <IconInstagram className="h-7 w-7" />
              </a>
              <a
                href="https://www.tiktok.com/@mytabi_travel"
                target="_blank"
                rel="noopener noreferrer"
                className="card-pop flex h-14 w-14 items-center justify-center rounded-full bg-pop-white text-pop-dark shadow-lg"
                aria-label="TikTok @mytabi_travel"
              >
                <IconTikTok className="h-7 w-7" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-pop-border-light bg-pop-dark px-4 py-10 text-center text-pop-gray-light">
        <p className="font-display text-lg font-semibold text-pop-white">
          myTabi
        </p>
        <p className="mt-2 text-sm">
          Inbound travel creator · Media kit
        </p>
        <p className="mt-6 text-xs text-pop-gray-light/80">
          © {new Date().getFullYear()} myTabi. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
