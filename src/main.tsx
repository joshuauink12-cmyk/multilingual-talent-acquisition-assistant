import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BookOpen,
  SlidersHorizontal,
  RotateCcw,
  Send,
  ChevronDown,
  BriefcaseBusiness,
  Smile,
  UserRound,
  Building2,
  Mail,
  Copy,
  Download,
  Check,
  X,
  ShieldCheck,
  Plus,
  Minus,
  PenLine,
  MessagesSquare,
  CalendarDays,
  MessageCircle,
  FileCheck,
  Inbox,
  MailMinus,
} from "lucide-react";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/lora/latin-500.css";
import us from "flag-icons/flags/4x3/us.svg";
import es from "flag-icons/flags/4x3/es.svg";
import br from "flag-icons/flags/4x3/br.svg";
import {
  generate,
  containsPlaceholder,
  initial,
  types,
  languages,
  locales,
  tones,
  type Settings,
} from "./templates";
import "./style.css";

const fields = [
  ["candidate", "Candidate name", UserRound],
  ["company", "Company name", Building2],
  ["job", "Job title", BriefcaseBusiness],
  ["recruiter", "Your name", UserRound],
] as const;
const icons = [Send, CalendarDays, MessagesSquare, MailMinus, FileCheck, Inbox];
function App() {
  const [settings, setSettings] = useState(initial);
  const { language, type, tone, details } = settings;
  const [draft, setDraft] = useState(generate(initial));
  const [more, setMore] = useState(false);
  const [status, setStatus] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const original = generate(settings);
  const edited =
    draft.body !== original.body || draft.subject !== original.subject;
  const Icon = icons[types.indexOf(type)];
  const full = [draft.subject, draft.body].filter((s) => s.trim()).join("\n\n");
  const incomplete = containsPlaceholder(full, language);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const count = draft.body.trim().split(/\s+/).filter(Boolean).length;
  useEffect(() => {
    if (status) {
      const id = setTimeout(() => setStatus(""), 3500);
      return () => clearTimeout(id);
    }
  }, [status]);
  function update(next: Settings, reset = false) {
    if (
      (reset || edited) &&
      !window.confirm(
        reset
          ? "Restore sample settings and discard the current message?"
          : "Replace your manual edits with a new message?",
      )
    )
      return;
    setSettings(next);
    setDraft(generate(next));
    setStatus("");
    if (reset) setMore(false);
  }
  function restore() {
    update(settings);
    bodyRef.current?.focus();
  }
  function detail(key: keyof typeof details, value: string) {
    update({ ...settings, details: { ...details, [key]: value } });
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(full);
      setStatus("Copied!");
    } catch {
      dialogCopy.current?.showModal();
      dialogCopy.current?.querySelector("textarea")?.select();
    }
  }
  const dialogCopy = useRef<HTMLDialogElement>(null);
  function download() {
    const url = URL.createObjectURL(
      new Blob([full], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download =
      type.toLowerCase().replaceAll(" ", "-") +
      "-" +
      locales[language] +
      ".txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  return (
    <>
      <header>
        <div className="wrap row">
          <div className="brand">
            <img src="./mark.svg" alt="" />
            Multilingual Talent Acquisition Assistant
          </div>
          <button className="help" onClick={() => dialog.current?.showModal()}>
            <BookOpen />
            How it works
          </button>
        </div>
      </header>
      <main className="wrap" spellCheck={false}>
        <div className="intro">
          <h1>Message composer</h1>
          <p>Create personalized recruiting messages in three languages.</p>
          <img alt="" src="./flight.svg" />
        </div>
        <div className="panels">
          <section aria-labelledby="settings">
            <div className="row">
              <h2 id="settings">
                <SlidersHorizontal />
                Message settings
              </h2>
              <button className="reset" onClick={() => update(initial, true)}>
                <RotateCcw />
                Reset
              </button>
            </div>
            <div className="controls">
              <label>
                Message type
                <span className="control">
                  <Icon />
                  <select
                    value={type}
                    onChange={(e) =>
                      update({
                        ...settings,
                        type: e.target.value as Settings["type"],
                      })
                    }
                  >
                    {types.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                  <ChevronDown />
                </span>
              </label>
              {(["language", "tone"] as const).map((key) => (
                <fieldset key={key}>
                  <legend>{key === "language" ? "Language" : "Tone"}</legend>
                  <div className="choices">
                    {(key === "language" ? languages : tones).map(
                      (label, i) => {
                        const ToneIcon = [
                          BriefcaseBusiness,
                          MessageCircle,
                          Smile,
                        ][i];
                        return (
                          <label
                            key={label}
                            lang={key === "language" ? locales[i] : "en"}
                          >
                            <input
                              type="radio"
                              name={key}
                              checked={settings[key] === i}
                              onChange={() => update({ ...settings, [key]: i })}
                            />
                            {key === "language" ? (
                              <img src={[us, es, br][i]} alt="" />
                            ) : (
                              <ToneIcon />
                            )}
                            {label}
                          </label>
                        );
                      },
                    )}
                  </div>
                </fieldset>
              ))}
              <div className="fields">
                {fields.map(([key, label, FieldIcon]) => (
                  <label key={key}>
                    {label}
                    <span className="control">
                      <FieldIcon />
                      <input
                        autoComplete="off"
                        maxLength={250}
                        placeholder={label}
                        value={details[key]}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) => detail(key, e.target.value)}
                      />
                    </span>
                  </label>
                ))}
              </div>
              <button
                className="extra"
                aria-expanded={more}
                onClick={() => setMore(!more)}
              >
                {more ? <Minus /> : <Plus />}Additional details{" "}
                {details.extra.trim() && !more ? "(added)" : ""}
              </button>
              {more && (
                <label>
                  Include in message
                  <textarea
                    autoComplete="off"
                    lang={locales[language]}
                    placeholder="Add a personal note, interview time, or offer details in the selected language."
                    value={details.extra}
                    onChange={(e) => detail("extra", e.target.value)}
                  />
                </label>
              )}
            </div>
          </section>
          <section className="preview" aria-labelledby="preview">
            <div className="row">
              <h2 id="preview">
                <Mail />
                Message preview
              </h2>
              <span className="badge" role="status">
                {edited ? "Edited" : "Live preview"}
              </span>
            </div>
            <div className="editor">
              <label>
                Subject
                <textarea
                  autoComplete="off"
                  rows={1}
                  lang={locales[language]}
                  value={draft.subject}
                  onChange={(e) => {
                    setDraft({
                      ...draft,
                      subject: e.target.value.replace(/[\r\n]/g, " "),
                    });
                    setStatus("");
                  }}
                />
              </label>
              <textarea
                autoComplete="off"
                ref={bodyRef}
                className="body"
                aria-label="Message body"
                lang={locales[language]}
                value={draft.body}
                onChange={(e) => {
                  setDraft({ ...draft, body: e.target.value });
                  setStatus("");
                }}
              />
              <div className="meta row">
                {edited ? (
                  <button onClick={restore}>
                    <RotateCcw />
                    Restore template
                  </button>
                ) : (
                  <span>
                    <PenLine />
                    Editable text
                  </span>
                )}
                <span>
                  {count} {count === 1 ? "word" : "words"}
                </span>
              </div>
            </div>
            {(incomplete || !full) && (
              <p className="warning" role="status">
                {incomplete
                  ? "Replace the bracketed fields before copying or downloading."
                  : "Enter a subject or message to copy or download."}
              </p>
            )}
            <div className="actions">
              <button
                disabled={!full || incomplete}
                className="copy"
                onClick={copy}
              >
                {status ? <Check /> : <Copy />}
                <span aria-live="polite">{status || "Copy message"}</span>
              </button>
              <button
                disabled={!full || incomplete}
                className="download"
                aria-label="Download message"
                title="Download as text"
                onClick={download}
              >
                <Download />
              </button>
            </div>
          </section>
        </div>
        <footer>
          <ShieldCheck />
          The app doesn’t store your drafts or send them to a server.
        </footer>
      </main>
      <dialog aria-labelledby="guide" ref={dialog}>
        <div className="row">
          <h2 id="guide">How it works</h2>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <p>
          Choose a message type, language and tone. Português uses Brazilian
          Portuguese.
        </p>
        <p>
          Personalize the sample names and role. Fill in any bracketed
          placeholders before exporting. Each name and job field accepts up to
          250 characters. Enter the job title and any additional details in the
          target language.
        </p>
        <p>
          Edit the subject and body directly. Check names, company articles,
          dates and terms before copying or downloading both together.
        </p>
        <p>
          All 54 templates run locally. Reloading clears your changes. Reset
          brings back the example.
        </p>
      </dialog>
      <dialog ref={dialogCopy} aria-label="Manual copy">
        <div className="row">
          Copy the selected text manually
          <button
            aria-label="Close"
            onClick={() => dialogCopy.current?.close()}
          >
            <X />
          </button>
        </div>
        <textarea
          autoComplete="off"
          lang={locales[language]}
          spellCheck={false}
          aria-label="Full message"
          readOnly
          value={full}
        />
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
