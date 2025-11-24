"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  ArrangementPlan,
  ArrangementInput,
  formatArrangement,
  generateArrangement
} from "../lib/arranger";

type FormState = ArrangementInput;

const initialState: FormState = {
  title: "",
  tempo: "98",
  mood: "Nostalgique lumineux",
  scale: "Mode Hijaz",
  description: "",
  instruments: ["mandole kabyle", "bendir"],
  highlightVocals: true,
  highlightPercussion: true,
  highlightStrings: true
};

const instrumentOptions = [
  "mandole kabyle",
  "guitare folk",
  "guitare électrique clean",
  "oud",
  "violon",
  "alto",
  "accordéon",
  "flûte ajouag",
  "banjo kabyle",
  "piano droit",
  "synthé pad",
  "bendir",
  "daf",
  "t'bel",
  "basse électrique",
  "contrebasse",
  "percussions électroniques légères"
];

const moodOptions = [
  "Nostalgique lumineux",
  "Festif énergique",
  "Intimiste rêveur",
  "Contemplatif aérien",
  "Engagé et vibrant"
];

const scaleOptions = [
  "Mode Hijaz",
  "Mode Zydan",
  "Pentatonique mineure",
  "Mode andalou",
  "Mixolydien kabyle"
];

export default function Page() {
  const [form, setForm] = useState<FormState>(initialState);
  const [plan, setPlan] = useState<ArrangementPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsGenerating(true);
    window.setTimeout(() => {
      const nextPlan = generateArrangement(form);
      setPlan(nextPlan);
      setIsGenerating(false);
    }, 50);
  };

  const planText = useMemo(() => (plan ? formatArrangement(plan) : ""), [plan]);

  const toggleInstrument = (instrument: string) => {
    setForm((prev) => {
      const exists = prev.instruments.includes(instrument);
      const instruments = exists
        ? prev.instruments.filter((item) => item !== instrument)
        : [...prev.instruments, instrument];
      return { ...prev, instruments };
    });
  };

  const copyToClipboard = async () => {
    if (!plan) return;
    try {
      await navigator.clipboard.writeText(planText);
      setToast("Plan copié dans le presse-papiers !");
      window.setTimeout(() => setToast(null), 3200);
    } catch (error) {
      console.error("Clipboard error", error);
      setToast("Impossible de copier automatiquement, sélectionnez le texte.");
      window.setTimeout(() => setToast(null), 3200);
    }
  };

  return (
    <>
      <section className="panel">
        <h2>Décrivez votre chanson</h2>
        <form className="form-grid" onSubmit={onSubmit}>
          <label>
            Titre de la chanson
            <input
              type="text"
              placeholder="Amek yellan..."
              value={form.title}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, title: event.target.value }))
              }
            />
          </label>
          <div className="grid-two">
            <label>
              Tempo (BPM)
              <input
                type="number"
                min={60}
                max={140}
                value={form.tempo}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, tempo: event.target.value }))
                }
              />
            </label>
            <label>
              Ambiance dominante
              <select
                value={form.mood}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, mood: event.target.value }))
                }
              >
                {moodOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label>
              Mode / Gamme principale
              <select
                value={form.scale}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, scale: event.target.value }))
                }
              >
                {scaleOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <div>
              <span style={{ fontWeight: 600, color: "#493630", display: "block", marginBottom: "0.45rem" }}>
                Points à mettre en avant
              </span>
              <div className="checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={form.highlightVocals}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        highlightVocals: event.target.checked
                      }))
                    }
                  />
                  Chanter la mélodie en avant-plan
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={form.highlightPercussion}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        highlightPercussion: event.target.checked
                      }))
                    }
                  />
                  Percussions traditionnelles présentes
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={form.highlightStrings}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        highlightStrings: event.target.checked
                      }))
                    }
                  />
                  Cordes frottées ou orchestrales
                </label>
              </div>
            </div>
          </div>
          <label>
            Décrivez l&apos;ambiance, l&apos;histoire, la structure souhaitée
            <textarea
              placeholder="Parlez de l'esprit, du message, d'éventuelles références musicales..."
              value={form.description}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, description: event.target.value }))
              }
            />
          </label>
          <label>
            Instrumentarium envisagé
            <div className="instrument-grid">
              {instrumentOptions.map((instrument) => {
                const checked = form.instruments.includes(instrument);
                return (
                  <label key={instrument} className="instrument-item">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleInstrument(instrument)}
                    />
                    {instrument}
                  </label>
                );
              })}
            </div>
          </label>
          <button className="submit-btn" type="submit" disabled={isGenerating}>
            {isGenerating ? "Génération en cours..." : "Créer l'arrangement"}
          </button>
        </form>
      </section>

      {plan && (
        <section className="panel results-wrapper">
          <h2>Arrangement proposé</h2>
          <div className="grid-two">
            <div className="result-section">
              <strong>Tempo & Groove</strong>
              <div>{plan.tempoFeel}</div>
              <div>{plan.groove}</div>
            </div>
            <div className="result-section">
              <strong>Palette tonale</strong>
              <div>{plan.tonalPalette}</div>
            </div>
          </div>

          <div className="grid-two">
            <div className="result-section">
              <strong>Leads</strong>
              <div className="tags">
                {plan.leadInstruments.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="result-section">
              <strong>Soutiens & textures</strong>
              <div className="tags">
                {plan.supportingInstruments.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="result-section">
            <strong>Percussions</strong>
            <ul className="structure-list">
              {plan.percussionNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>

          <div className="result-section">
            <strong>Écriture vocale</strong>
            <p>{plan.vocalWriting}</p>
          </div>

          <div className="result-section">
            <strong>Structure détaillée</strong>
            <div className="advice">
              {plan.sections.map((section) => (
                <div key={section.name} className="result-section">
                  <strong>{section.name}</strong>
                  <p>
                    <em>Objectif :</em> {section.objective}
                  </p>
                  <p>
                    <em>Harmonie :</em> {section.harmony}
                  </p>
                  <p>
                    <em>Rythme :</em> {section.rhythm}
                  </p>
                  <p>
                    <em>Texture :</em> {section.texture}
                  </p>
                  <p>
                    <em>Ornements :</em> {section.ornaments.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-two">
            <div className="result-section">
              <strong>Transitions</strong>
              <ul className="structure-list">
                {plan.transitions.map((transition) => (
                  <li key={transition}>{transition}</li>
                ))}
              </ul>
            </div>
            <div className="result-section">
              <strong>Dynamique</strong>
              <ul className="structure-list">
                {plan.dynamics.map((dynamic) => (
                  <li key={dynamic}>{dynamic}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid-two">
            <div className="result-section">
              <strong>Production & mixage</strong>
              <ul className="structure-list">
                {plan.production.map((idea) => (
                  <li key={idea}>{idea}</li>
                ))}
              </ul>
            </div>
            <div className="result-section">
              <strong>Cues culturels</strong>
              <ul className="structure-list">
                {plan.culturalCues.map((cue) => (
                  <li key={cue}>{cue}</li>
                ))}
              </ul>
            </div>
          </div>

          <button className="copy-button" onClick={copyToClipboard} type="button">
            <span>Copier le plan détaillé</span>
          </button>

          <textarea
            value={planText}
            readOnly
            style={{ width: "100%", minHeight: "160px", borderRadius: 12, padding: "1rem" }}
          />
        </section>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
