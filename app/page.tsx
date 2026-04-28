"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/* ================= DATA ================= */

const youtubeVideos = [
  { title: "Setup Perfetto", id: "3MTze11pgDg" },
  { title: "Stanza Segreta", id: "g4BLOrb9BnI" },
  { title: "Stanza Segreta 2", id: "_1UnpSTfaps" },
];

const musicVideos = [
  { title: "Music Clip Cinematic", id: "la3rsL40auE" },
];

/* ================= NAVBAR ================= */

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">

      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        <a href="#home" className="text-white font-semibold text-lg">
          dannyvisualfx
        </a>

        <nav className="hidden md:flex gap-6 text-sm text-white/70">
          <a href="#work">Lavori</a>
          <a href="#social">Social</a>
          <a href="#brand">Brand</a>
          <a href="#about">Chi sono</a>
          <a href="#contact">Contatti</a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>

      </div>

      {open && (
        <div className="fixed inset-0 bg-black/95 flex flex-col items-center justify-center gap-8 text-lg text-white">

          <a onClick={() => setOpen(false)} href="#work">Lavori</a>
          <a onClick={() => setOpen(false)} href="#social">Social Attività</a>
          <a onClick={() => setOpen(false)} href="#brand">Personal Brand</a>
          <a onClick={() => setOpen(false)} href="#about">Chi sono</a>
          <a onClick={() => setOpen(false)} href="#contact">Contatti</a>

        </div>
      )}

    </header>
  );
}

/* ================= PAGE ================= */

export default function Page() {
  return (
    <main className="scroll-smooth text-white bg-[#0a0014] pt-20">

      <Navbar />

      {/* HERO */}
      <section id="home" className="h-screen flex flex-col items-center justify-center text-center px-6">

        <motion.h1
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-7xl font-semibold bg-gradient-to-r from-white to-purple-400 text-transparent bg-clip-text"
        >
          Danny Visual FX
        </motion.h1>

        <p className="text-white/60 mt-4">
          Videomaker & Editor Milano
        </p>

      </section>

      {/* WORK */}
      <section id="work" className="max-w-6xl mx-auto px-6 py-20">

        <h2 className="text-2xl md:text-3xl mb-6">YouTube Projects</h2>

        <div className="grid md:grid-cols-3 grid-cols-1 gap-4">

          {youtubeVideos.map((v) => (
            <a
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              className="rounded-2xl overflow-hidden border border-white/10 active:scale-95 transition"
            >
              <iframe
                className="w-full h-52 pointer-events-none"
                src={`https://www.youtube.com/embed/${v.id}`}
              />
              <div className="p-3 text-sm text-white/70">
                {v.title}
              </div>
            </a>
          ))}

        </div>

        <h2 className="text-2xl md:text-3xl mt-16 mb-6">Music Clips</h2>

        <div className="grid md:grid-cols-2 grid-cols-1 gap-4">

          {musicVideos.map((v) => (
            <a
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              className="rounded-2xl overflow-hidden border border-white/10 active:scale-95 transition"
            >
              <iframe
                className="w-full h-60 pointer-events-none"
                src={`https://www.youtube.com/embed/${v.id}`}
              />
            </a>
          ))}

        </div>

      </section>

      {/* SOCIAL */}
      <section id="social" className="max-w-6xl mx-auto px-6 py-20">

        <h2 className="text-2xl mb-6">Social Attività</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

          {[1,2,3,4].map((i) => (
            <video
              key={i}
              className="w-full aspect-[9/16] rounded-xl border border-white/10 active:scale-95 transition"
              controls
              playsInline
            >
              <source src={`/videos/attivita${i}.mp4`} type="video/mp4" />
            </video>
          ))}

        </div>
</section>

      {/* ABOUT */}
      <section id="about" className="max-w-3xl mx-auto px-6 py-24 text-center">

        <h2 className="text-2xl md:text-3xl mb-6">Chi sono</h2>

        <p className="text-white/70 leading-relaxed">
          Ho 24 anni e lavoro da oltre due anni nel mondo della produzione video.
          Mi occupo di color correction, editing, motion graphics e AI applicata al video.
          Aiuto aziende e creator a crescere sui social e aumentare il fatturato attraverso contenuti strategici e cinematici.
        </p>

      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-3xl mx-auto px-6 py-24">

        <h2 className="text-2xl md:text-3xl text-center mb-8">Contatti</h2>

        <div className="text-center text-white/70 mb-6 space-y-1">
          <p>📞 +39 378 097 725</p>
          <p>📧 gazellevisual@gmail.com</p>
        </div>

        <form className="space-y-3">

          <input className="w-full p-3 bg-white/5 border border-white/10 rounded-xl" placeholder="Nome" />
          <input className="w-full p-3 bg-white/5 border border-white/10 rounded-xl" placeholder="Email" />
          <textarea className="w-full p-3 bg-white/5 border border-white/10 rounded-xl h-28" placeholder="Messaggio" />

          <button className="w-full py-3 bg-purple-600 rounded-xl">
            Invia
          </button>

        </form>

      </section>

    </main>
  );
}