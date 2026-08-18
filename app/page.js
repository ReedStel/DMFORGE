"use client";

import { useState } from "react";
import { TONES } from "../lib/brief.js";

const example = {
  offer: "I build fast, accessible landing pages for independent fitness studios",
  audience: "studio owners whose current website is difficult to use on mobile",
  tone: "warm",
};

export default function Home() {
  const [offer, setOffer] = useState("");
  const [audience, setAudience] = useState("");
  const [tone, setTone] = useState("warm");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  function loadExample() {
    setOffer(example.offer);
    setAudience(example.audience);
    setTone(example.tone);
    setDraft("");
    setError("");
  }

  async function generate(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setDraft("");
    setCopied(false);

    try {
      const response = await fetch("/api/dmforge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ offer, audience, tone }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "The draft could not be generated.");
      }

      setDraft(data.dm);
    } catch (requestError) {
      setError(requestError.message || "The draft could not be generated.");
    } finally {
      setLoading(false);
    }
  }

  async function copyDraft() {
    await navigator.clipboard.writeText(draft);
    setCopied(true);
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">D</span>
          <span>DMForge</span>
        </div>
        <span className="status-pill">Focused writing tool</span>
      </header>

      <section className="hero">
        <div className="intro">
          <p className="eyebrow">Outreach, without the empty hype</p>
          <h1>Turn a clear offer into a useful first draft.</h1>
          <p className="lede">
            Give DMForge the real value you provide, who it is for, and how you want to sound.
            It returns one concise message that you can edit before sending.
          </p>
          <ul className="principles">
            <li>One focused draft, not a wall of variations</li>
            <li>Bounded inputs and server-side model access</li>
            <li>No invented results or fake familiarity</li>
          </ul>
        </div>

        <section className="workspace" aria-labelledby="brief-title">
          <div className="workspace-head">
            <div>
              <strong id="brief-title">Message brief</strong>
              <span>Be specific. The draft will be better.</span>
            </div>
            <button className="example-button" type="button" onClick={loadExample}>
              Load example
            </button>
          </div>

          <form className="form" onSubmit={generate}>
            <div className="field">
              <label htmlFor="offer">What do you offer?</label>
              <input
                id="offer"
                maxLength={240}
                onChange={(event) => setOffer(event.target.value)}
                placeholder="Example: accessible landing pages for fitness studios"
                required
                value={offer}
              />
              <span className="hint">{offer.length}/240 characters</span>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="audience">Who is it for?</label>
                <input
                  id="audience"
                  maxLength={240}
                  onChange={(event) => setAudience(event.target.value)}
                  placeholder="A narrow, real audience"
                  required
                  value={audience}
                />
              </div>
              <div className="field">
                <label htmlFor="tone">Tone</label>
                <select id="tone" onChange={(event) => setTone(event.target.value)} value={tone}>
                  {TONES.map((option) => (
                    <option key={option} value={option}>
                      {option[0].toUpperCase() + option.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button className="generate" disabled={loading} type="submit">
              {loading ? "Forging a draft…" : "Generate one draft"}
            </button>
          </form>

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}

          {draft && (
            <div className="result" aria-live="polite">
              <div className="result-head">
                <strong>Draft ready</strong>
                <button className="copy" type="button" onClick={copyDraft}>
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <p>{draft}</p>
            </div>
          )}

          <p className="privacy">
            <strong>Review before sending.</strong> Brief text is sent to the configured OpenAI API
            project for generation. Do not enter secrets, private client data, or sensitive personal
            information.
          </p>
        </section>
      </section>
    </main>
  );
}
