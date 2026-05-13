"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Heart,
  User,
  ArrowRight,
  Monitor,
  Smartphone,
  Headphones,
  Gamepad2,
  HomeIcon,
  Dumbbell,
  Shirt,
  Sparkles,
  Grid2x2,
  CalendarDays,
  Clock3,
} from "lucide-react";

const CATEGORIES = [
  { icon: Monitor, label: "Tecnología" },
  { icon: Smartphone, label: "Celulares" },
  { icon: Headphones, label: "Audio" },
  { icon: Gamepad2, label: "Gaming" },
  { icon: HomeIcon, label: "Hogar" },
  { icon: Dumbbell, label: "Deportes" },
  { icon: Shirt, label: "Moda" },
  { icon: Sparkles, label: "Belleza" },
  { icon: Grid2x2, label: "Más" },
];

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();

      const colombiaNow = new Date(
        now.toLocaleString("en-US", {
          timeZone: "America/Bogota",
        })
      );

      const target = new Date(colombiaNow);

      target.setHours(19, 0, 0, 0);

      if (colombiaNow.getTime() > target.getTime()) {
        target.setDate(target.getDate() + 1);
      }

      const diff = target.getTime() - colombiaNow.getTime();

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor(
        (diff % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#020817] text-white">
      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,255,170,0.10),transparent_30%)]" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:120px_120px]" />
      </div>

      {/* CONTAINER */}
      <div className="relative z-10 mx-auto max-w-[1600px] px-10">
        {/* NAVBAR */}
        <header className="flex h-[96px] items-center justify-between border-b border-white/5">
          {/* LEFT */}
          <div className="flex items-center gap-16">
            {/* LOGO */}
            <div className="flex items-center gap-4">
              <div className="flex h-[64px] w-[64px] items-center justify-center rounded-2xl border border-[#00f7a5]/20 bg-[#031321] shadow-[0_0_35px_rgba(0,247,165,0.18)]">
                <div className="h-7 w-7 rounded-full bg-[#00f7a5]" />
              </div>

              <div>
                <h1 className="text-[26px] font-black leading-none tracking-[-1px]">
                  Pulse
                  <span className="text-[#00f7a5]">Price</span>
                </h1>

                <p className="mt-1 text-[14px] text-white/45">
                  Ofertas reales. Valor inteligente.
                </p>
              </div>
            </div>

            {/* MENU */}
            <nav className="hidden items-center gap-14 lg:flex">
              {["Inicio", "Categorías", "Tiendas", "Cómo funciona"].map(
                (item, i) => (
                  <button
                    key={item}
                    className={`relative text-[18px] font-semibold transition ${
                      i === 0
                        ? "text-white"
                        : "text-white/45 hover:text-white"
                    }`}
                  >
                    {item}

                    {i === 0 && (
                      <span className="absolute -bottom-[28px] left-1/2 h-[4px] w-[42px] -translate-x-1/2 rounded-full bg-[#00f7a5] shadow-[0_0_14px_#00f7a5]" />
                    )}
                  </button>
                )
              )}
            </nav>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">
            <div className="flex h-[68px] w-[500px] items-center rounded-3xl border border-white/6 bg-[#071120]/80 px-6">
              <Search className="h-5 w-5 text-white/35" />

              <input
                type="text"
                placeholder="Buscar ofertas..."
                className="ml-4 w-full bg-transparent text-[17px] text-white outline-none placeholder:text-white/25"
              />
            </div>

            {[Heart, User].map((Icon, i) => (
              <button
                key={i}
                className="flex h-[68px] w-[68px] items-center justify-center rounded-3xl border border-white/6 bg-[#071120]/80 transition hover:border-[#00f7a5]/30"
              >
                <Icon className="h-6 w-6 text-white/85" />
              </button>
            ))}
          </div>
        </header>

        {/* HERO */}
        <section className="grid min-h-[760px] grid-cols-1 items-center gap-20 py-16 xl:grid-cols-[0.95fr_1.05fr]">
          {/* LEFT */}
          <div className="max-w-[700px] pl-8">
            {/* TAG */}
            <div className="inline-flex items-center gap-3 rounded-full border border-[#00f7a5]/20 bg-[#07261d]/70 px-6 py-3 text-[15px] font-semibold text-[#00f7a5] shadow-[0_0_35px_rgba(0,247,165,0.08)]">
              <div className="h-2.5 w-2.5 rounded-full bg-[#00f7a5]" />
              Ofertas verificadas diariamente
            </div>

            {/* TITLE */}
            <h2 className="mt-10 text-[110px] font-black leading-[0.88] tracking-[-5px]">
              Las mejores
              <br />
              ofertas
              <br />
              <span className="text-[#00f7a5]">reales,</span>
              <br />
              cada noche.
            </h2>

            {/* BUTTON */}
            <button className="mt-14 flex h-[82px] items-center gap-4 rounded-[28px] border border-[#00f7a5]/25 bg-[#00f7a5] px-10 text-[26px] font-bold text-[#03110c] shadow-[0_0_40px_rgba(0,247,165,0.30)] transition hover:scale-[1.02]">
              Explorar ofertas de hoy
              <ArrowRight className="h-6 w-6" />
            </button>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center">
            <div className="absolute h-[760px] w-[760px] rounded-full border border-[#00f7a5]/10" />

            <div className="absolute h-[560px] w-[560px] rounded-full border border-[#00f7a5]/10" />

            <div className="relative w-full max-w-[980px] overflow-hidden rounded-[46px] border border-[#00f7a5]/14 bg-[linear-gradient(180deg,#071320,#020817)] shadow-[0_0_80px_rgba(0,247,165,0.10)]">
              {/* TAG */}
              <div className="absolute left-10 top-8 z-20 flex items-center gap-3 rounded-full border border-[#00f7a5]/14 bg-[#071820] px-7 py-4 text-[17px] font-bold tracking-[1px] text-[#00f7a5]">
                <CalendarDays className="h-5 w-5" />
                PRÓXIMA ACTUALIZACIÓN DIARIA
              </div>

              {/* COUNTDOWN */}
              <div className="grid grid-cols-3 pt-28">
                {[
                  [timeLeft.hours, "HORAS"],
                  [timeLeft.minutes, "MINUTOS"],
                  [timeLeft.seconds, "SEGUNDOS"],
                ].map(([value, label], i) => (
                  <div
                    key={label}
                    className={`flex h-[380px] flex-col items-center justify-center ${
                      i !== 2 ? "border-r border-white/5" : ""
                    }`}
                  >
                    <span className="text-[150px] font-black leading-none tracking-[-6px] text-[#00f7a5] drop-shadow-[0_0_35px_rgba(0,247,165,0.55)]">
                      {value}
                    </span>

                    <span className="mt-6 text-[20px] tracking-[10px] text-white/40">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* FOOTER */}
              <div className="flex h-[86px] items-center justify-center border-t border-white/5 text-[22px] text-white/60">
                <Clock3 className="mr-3 h-6 w-6" />

                Hoy a las
                <span className="mx-2 font-black text-[#00f7a5]">
                  7:00 PM
                </span>
                (Hora Colombia)
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="pb-20">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="text-[38px] font-bold tracking-[-1px]">
              Explora por categorías
            </h3>

            <button className="flex items-center gap-2 text-[18px] font-semibold text-[#00f7a5]">
              Ver todas
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-9">
            {CATEGORIES.map((item, i) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  className={`group flex h-[150px] flex-col items-center justify-center rounded-[28px] border transition ${
                    i === 0
                      ? "border-[#00f7a5]/50 bg-[#071821] shadow-[0_0_40px_rgba(0,247,165,0.08)]"
                      : "border-white/6 bg-[#07111d]/70 hover:border-[#00f7a5]/30"
                  }`}
                >
                  <Icon
                    className={`h-9 w-9 ${
                      i === 0
                        ? "text-[#00f7a5]"
                        : "text-white/40 group-hover:text-[#00f7a5]"
                    }`}
                  />

                  <span
                    className={`mt-5 text-[18px] font-medium ${
                      i === 0 ? "text-white" : "text-white/60"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}