import { FormEvent, useRef, useState } from "react";
import { Check, Heart, Pause, Pencil, Play, RotateCcw, Sparkles, X } from "lucide-react";
import { DEFAULT_CONTENT, JHOL_MP3, JHOL_YOUTUBE, PRIYANKA_PHOTO, PageContent } from "./data";

function savedContent(): PageContent {
  const saved = localStorage.getItem("love-final-v6");
  if (!saved) return DEFAULT_CONTENT;
  try {
    return { ...DEFAULT_CONTENT, ...JSON.parse(saved) } as PageContent;
  } catch {
    return DEFAULT_CONTENT;
  }
}

export default function App() {
  const [content, setContent] = useState<PageContent>(savedContent);
  const [draft, setDraft] = useState<PageContent>(content);
  const [editorOpen, setEditorOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const updateDraft = (key: keyof PageContent, value: string) => {
    setDraft((c) => ({ ...c, [key]: value }));
  };

  const saveWords = (e: FormEvent) => {
    e.preventDefault();
    setContent(draft);
    localStorage.setItem("love-final-v6", JSON.stringify(draft));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
    setEditorOpen(false);
  };

  const toggleJhol = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        // browser blocked
        audioRef.current.controls = true;
      }
    }
  };

  const resetAll = () => {
    if (!confirm("Reset Shubham wale original words pe?")) return;
    localStorage.removeItem("love-final-v6");
    setContent(DEFAULT_CONTENT);
    setDraft(DEFAULT_CONTENT);
  };

  return (
    <main className="relative min-h-screen bg-[#160d13] text-white">
      {/* HERO - TERI BHEJI HUI LATEST PHOTO, NO FILTER */}
      <div className="relative min-h-screen bg-black">
        <img
          src={PRIYANKA_PHOTO}
          alt="Priyanka"
          className="absolute inset-0 h-full w-full object-cover object-top sm:object-center"
          style={{ filter: "none", WebkitFilter: "none" }}
        />

        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/20 via-black/5 to-[#160d13]/90" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/20 via-transparent to-transparent" />

        <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-10">
          <p className="font-serif text-sm sm:text-base">
            For {content.herName} <span className="opacity-60">• from {content.yourName}</span>
          </p>
          <button
            onClick={() => {
              setDraft(content);
              setEditorOpen(true);
            }}
            className="inline-flex items-center gap-2 border border-white/30 bg-black/20 px-4 py-2 text-sm backdrop-blur-md hover:bg-white hover:text-black transition"
          >
            <Pencil size={14} /> Edit
          </button>
        </header>

        <section className="relative z-10 flex min-h-[calc(100vh-80px)] items-end px-5 pb-10 sm:px-10 sm:pb-16">
          <div className="max-w-3xl">
            <Heart className="heart-beat mb-4 fill-[#ff9cba] text-[#ff9cba]" size={28} />
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#ffd1df]">{content.heroEyebrow}</p>
            <h1 className="whitespace-pre-line font-serif text-5xl leading-[0.9] sm:text-7xl lg:text-[82px]">{content.title}</h1>
            <p className="mt-6 max-w-xl whitespace-pre-line text-[15px] leading-7 text-white/90 sm:text-[17px]">{content.message}</p>

            <div className="mt-8 flex flex-wrap items-end gap-6 border-t border-white/20 pt-5">
              <div>
                <p className="font-serif text-lg italic text-[#ffd8e3]">{content.closing}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] opacity-70">{content.yourName}</p>
              </div>

              <button
                onClick={toggleJhol}
                className="flex items-center gap-3 rounded-full bg-white px-5 py-3 text-[#3b1327] hover:scale-105 transition"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#3b1327] text-white">
                  {isPlaying ? <Pause size={16} fill="white" /> : <Play size={16} fill="white" />}
                </span>
                <span className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-widest opacity-60">
                    {isPlaying ? "Playing" : "Play"} Jhol
                  </span>
                  <span className="mt-0.5 block font-serif text-base leading-none">{content.songTitle}</span>
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* JHOL - AB PAKKA BAJEGA */}
      <section className="relative bg-[#141017] px-5 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl sm:text-5xl">Jhol</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/60">
            Ab direct MP3 player lagaya hai, jo link pe Priyanka ko bhi bajega.
          </p>

          <div className="mx-auto mt-10 overflow-hidden rounded-2xl border border-white/10 bg-black">
            <audio
              ref={audioRef}
              src={JHOL_MP3}
              preload="none"
              controls
              className="w-full"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onError={() => setAudioFailed(true)}
            />
          </div>

          {audioFailed && (
            <div className="mx-auto mt-6 max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-black">
              <p className="px-4 py-3 text-xs text-white/60">Direct MP3 block ho raha hai, isliye YouTube wala yahi bajega — link pe sabko chalega:</p>
              <div className="aspect-video w-full">
                <iframe
                  className="h-full w-full"
                  src={JHOL_YOUTUBE}
                  title="Jhol"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {!audioFailed && (
            <div className="mx-auto mt-4 max-w-2xl">
              <p className="text-[11px] text-white/40">Agar auto play block ho to controls se play kar dena. Link pe same bajega.</p>
            </div>
          )}
        </div>
      </section>

      {/* LETTER */}
      <section className="relative bg-[#f7eee8] px-5 py-20 text-[#401628] sm:px-10 sm:py-28">
        <div className="pointer-events-none absolute left-8 top-8 text-[#a85975]/15">
          <Heart size={90} />
        </div>
        <div className="pointer-events-none absolute bottom-8 right-8 rotate-12 text-[#a85975]/15">
          <Sparkles size={90} />
        </div>

        <div className="relative mx-auto max-w-3xl text-center">
          {!letterOpen ? (
            <>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#a23c62]">{content.letterEyebrow}</p>
              <h2 className="mt-4 whitespace-pre-line font-serif text-4xl leading-tight sm:text-6xl">{content.letterTitle}</h2>
              <button
                onClick={() => setLetterOpen(true)}
                className="seal-button mx-auto mt-10 grid h-24 w-24 place-items-center rounded-full bg-[#8d234c] text-white"
              >
                <Heart fill="white" size={30} />
              </button>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.24em] text-[#986174]">letter kholo</p>
            </>
          ) : (
            <article className="letter-open mx-auto max-w-2xl border-y border-[#cfa7b5] py-10 text-left sm:py-14 sm:text-center">
              <Heart className="mx-auto mb-6 fill-[#a23c62] text-[#a23c62]" size={24} />
              <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-[#a23c62]">{content.letterEyebrow}</p>
              <h2 className="mt-3 whitespace-pre-line text-center font-serif text-4xl leading-tight sm:text-5xl">{content.letterTitle}</h2>
              <p className="mx-auto mt-8 max-w-xl whitespace-pre-line text-[15px] leading-8 text-[#5f3242] sm:text-[17px]">
                {content.letterMessage}
              </p>
              <p className="mx-auto mt-8 max-w-xl border-t border-[#e2c3ce] pt-6 text-center font-serif text-xl italic leading-8 text-[#8d234c] sm:text-2xl">
                {content.letterPromise}
              </p>
              <div className="mt-8 text-center">
                <p className="font-serif italic">{content.closing},</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-widest">{content.yourName}</p>
              </div>
              <div className="mt-8 text-center">
                <button
                  onClick={() => setLetterOpen(false)}
                  className="text-xs uppercase tracking-widest underline underline-offset-4 opacity-60 hover:opacity-100"
                >
                  band kar de
                </button>
              </div>
            </article>
          )}
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#120a12] px-5 py-6 text-center text-[11px] tracking-wide text-white/40">
        For Priyanka • Made by Shubham Sharma • photo bina filter • Jhol direct
      </footer>

      {savedNotice && (
        <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 bg-white px-4 py-2 text-sm font-semibold text-black shadow-xl">
          <Check size={16} /> Saved
        </div>
      )}

      {editorOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
          <div className="editor-enter h-full w-full max-w-lg overflow-y-auto bg-[#fff9f7] p-6 text-[#3b1327] sm:p-8">
            <div className="flex items-start justify-between border-b border-[#e8cdd6] pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#aa4869]">Shubham ka editor</p>
                <h2 className="mt-1 font-serif text-2xl">Apne words add karo</h2>
              </div>
              <button onClick={() => setEditorOpen(false)} className="p-2 hover:bg-[#f4e2e8]">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveWords} className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="field-label">
                  Uska naam
                  <input value={draft.herName} onChange={(e) => updateDraft("herName", e.target.value)} className="field-input" />
                </label>
                <label className="field-label">
                  Tera naam
                  <input value={draft.yourName} onChange={(e) => updateDraft("yourName", e.target.value)} className="field-input" />
                </label>
              </div>

              <label className="field-label">
                Chhota tagline
                <input value={draft.heroEyebrow} onChange={(e) => updateDraft("heroEyebrow", e.target.value)} className="field-input" />
              </label>

              <label className="field-label">
                Main heading
                <input value={draft.title} onChange={(e) => updateDraft("title", e.target.value)} className="field-input" />
              </label>

              <label className="field-label">
                Main message
                <textarea value={draft.message} onChange={(e) => updateDraft("message", e.target.value)} className="field-input min-h-36" />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="field-label">
                  Closing
                  <input value={draft.closing} onChange={(e) => updateDraft("closing", e.target.value)} className="field-input" />
                </label>
                <label className="field-label">
                  Song title
                  <input value={draft.songTitle} onChange={(e) => updateDraft("songTitle", e.target.value)} className="field-input" />
                </label>
              </div>

              <div className="border-t border-[#e8cdd6] pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#aa4869]">Letter</p>
              </div>

              <label className="field-label">
                Letter tag
                <input value={draft.letterEyebrow} onChange={(e) => updateDraft("letterEyebrow", e.target.value)} className="field-input" />
              </label>
              <label className="field-label">
                Letter title
                <input value={draft.letterTitle} onChange={(e) => updateDraft("letterTitle", e.target.value)} className="field-input" />
              </label>
              <label className="field-label">
                Full letter
                <textarea
                  value={draft.letterMessage}
                  onChange={(e) => updateDraft("letterMessage", e.target.value)}
                  className="field-input min-h-56"
                />
              </label>
              <label className="field-label">
                Promise
                <textarea
                  value={draft.letterPromise}
                  onChange={(e) => updateDraft("letterPromise", e.target.value)}
                  className="field-input min-h-20"
                />
              </label>

              <button type="submit" className="w-full bg-[#8d234c] px-5 py-3 font-semibold text-white hover:bg-[#6e193a]">
                Save kar
              </button>

              <button type="button" onClick={resetAll} className="mx-auto flex items-center gap-2 text-sm opacity-60 hover:opacity-100">
                <RotateCcw size={14} /> Reset
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
