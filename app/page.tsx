"use client";

import { useMemo } from "react";

const greetings = [
  "Hii",
  "Hello",
  "Namaste",
  "Hola",
  "Bonjour"
];

export default function Home() {
  const rotatingGreetings = useMemo(() => greetings, []);

  return (
    <main className="page">
      <div className="backdrop" aria-hidden>
        {rotatingGreetings.map((greeting, index) => (
          <span
            className="backdrop-word"
            key={greeting}
            style={{ animationDelay: `${index * 2}s` }}
          >
            {greeting}
          </span>
        ))}
      </div>
      <section className="card" role="presentation">
        <p className="eyebrow">Welcome to this playful space</p>
        <h1 className="headline">Hii there! 👋</h1>
        <p className="body">
          This lightweight experience is crafted with Next.js and designed to
          brighten your day with a soft gradient glow, animated greetings, and a
          touch of whimsy. Explore the mood board below to feel the vibe.
        </p>
        <div className="mood-grid" aria-label="Mood palette">
          <div className="mood-card">
            <span className="mood-badge">Spark</span>
            <h2>Gentle Energy</h2>
            <p>Soft gradients and subtle motion introduce a calm ambience.</p>
          </div>
          <div className="mood-card">
            <span className="mood-badge">Pulse</span>
            <h2>Friendly Greeting</h2>
            <p>A cheerful salutation keeps the tone bright and personable.</p>
          </div>
          <div className="mood-card">
            <span className="mood-badge">Glow</span>
            <h2>Vibrant Accent</h2>
            <p>Dynamic lighting cues invite you to linger for a moment.</p>
          </div>
        </div>
        <footer className="footer">
          <a
            className="cta"
            href="https://nextjs.org"
            target="_blank"
            rel="noreferrer"
          >
            Explore Next.js
          </a>
          <span className="signature">Made with ☕ by an AI agent</span>
        </footer>
      </section>
    </main>
  );
}
