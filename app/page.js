"use client";
import { useState } from "react";

const ITEMS = [
  { id: "uccaron", label: "উচ্চারণ",         icon: "🔊", color: "#f87171" },
  { id: "pod",     label: "পদ/শব্দশ্রেণি",    icon: "📝", color: "#34d399" },
  { id: "prokrti", label: "প্রকৃতি-প্রত্যয়", icon: "🔤", color: "#60a5fa" },
  { id: "somas",   label: "সমাস",              icon: "🔗", color: "#a78bfa" },
  { id: "karok",   label: "কারক ও বিভক্তি",   icon: "⚙️", color: "#fbbf24" },
  { id: "bakko",   label: "বাক্য বিশ্লেষণ",   icon: "📐", color: "#f472b6" },
  { id: "banan",   label: "বানান শুদ্ধি",      icon: "✅", color: "#2dd4bf" },
];

const EXAMPLES = ["নদীমাতৃক", "বিদ্যালয়", "আমি বাংলায় গান গাই", "আবৃত্তি"];

export default function Home() {
  const [text, setText]       = useState("");
  const [sel, setSel]         = useState(ITEMS.map(i => i.id));
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");
  const [last, setLast]       = useState("");
  const [screen, setScreen]   = useState("home");

  const toggle = (id) =>
    setSel(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const run = async () => {
    if (!text.trim() || sel.length === 0) return;
    setLoading(true); setErr(""); setResults(null); setScreen("result");
    const labels = ITEMS.filter(i => sel.includes(i.id)).map(i => i.label).join(", ");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: text.trim(), labels }),
      });
      const data = await res.json();
      if (data.error) { setErr(data.error); setLoading(false); return; }
      setResults(data.results);
      setLast(text.trim());
    } catch (e) {
      setErr("সমস্যা হয়েছে: " + e.message);
    }
    setLoading(false);
  };

  const goHome = () => { setScreen("home"); setResults(null); setErr(""); };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #09090f; font-family: 'Hind Siliguri', sans-serif; color: #f0f0f0; }
    .app { min-height: 100vh; display: flex; flex-direction: column; }
    .topbar { display:flex; align-items:center; justify-content:space-between; padding:14px 20px; border-bottom:1px solid rgba(255,255,255,0.07); background:rgba(9,9,15,0.95); position:sticky; top:0; z-index:10; }
    .logo { display:flex; align-items:center; gap:10px; }
    .logo-icon { width:36px; height:36px; border-radius:10px; background:linear-gradient(135deg,#6366f1,#8b5cf6); display:flex; align-items:center; justify-content:center; font-size:18px; }
    .logo-text { font-size:15px; font-weight:700; color:#fff; }
    .logo-sub  { font-size:10px; color:rgba(255,255,255,0.35); }
    .back-btn { background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.12); color:rgba(255,255,255,0.5); border-radius:8px; padding:7px 14px; font-size:13px; font-family:'Hind Siliguri',sans-serif; cursor:pointer; }
    .home { flex:1; max-width:680px; width:100%; margin:0 auto; padding:24px 16px; display:flex; flex-direction:column; gap:18px; }
    .hero { text-align:center; padding:10px 0; }
    .hero h1 { font-size:22px; font-weight:700; color:#fff; margin-bottom:6px; }
    .hero p  { font-size:13px; color:rgba(255,255,255,0.4); }
    .search-box { background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:16px; padding:16px; }
    .search-label { font-size:11px; color:rgba(255,255,255,0.35); text-transform:uppercase; letter-spacing:.5px; margin-bottom:10px; }
    .search-input { width:100%; background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.1); border-radius:12px; color:#fff; font-size:17px; font-family:'Hind Siliguri',sans-serif; padding:12px 14px; resize:none; outline:none; line-height:1.6; }
    .search-input:focus { border-color:#6366f1; }
    .search-input::placeholder { color:rgba(255,255,255,0.2); }
    .section-title { font-size:11px; color:rgba(255,255,255,0.35); text-transform:uppercase; letter-spacing:.5px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; }
    .sel-all { background:none; border:1px solid rgba(255,255,255,0.12); color:rgba(255,255,255,0.4); border-radius:6px; padding:3px 9px; font-size:11px; font-family:'Hind Siliguri',sans-serif; cursor:pointer; }
    .examples { display:flex; flex-wrap:wrap; gap:8px; }
    .ex-btn { background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); color:rgba(255,255,255,0.5); border-radius:8px; padding:7px 12px; font-size:13px; font-family:'Hind Siliguri',sans-serif; cursor:pointer; }
    .chips { display:flex; flex-wrap:wrap; gap:8px; }
    .chip { display:inline-flex; align-items:center; gap:5px; padding:8px 13px; border-radius:999px; border:1.5px solid rgba(255,255,255,0.12); background:rgba(255,255,255,0.04); cursor:pointer; font-size:13px; font-family:'Hind Siliguri',sans-serif; color:rgba(255,255,255,0.5); }
    .chip.on { background:rgba(99,102,241,0.1); }
    .run-btn { width:100%; padding:15px; border-radius:14px; border:none; background:linear-gradient(135deg,#6366f1,#8b5cf6); color:#fff; font-size:16px; font-weight:700; font-family:'Hind Siliguri',sans-serif; cursor:pointer; box-shadow:0 4px 24px rgba(99,102,241,0.3); }
    .run-btn:disabled { opacity:.4; cursor:not-allowed; }
    .loading-screen { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px; padding:40px; }
    .loading-icon { font-size:44px; animation:spin 2s linear infinite; }
    @keyframes spin { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }
    .loading-text { font-size:16px; color:rgba(255,255,255,0.4); text-align:center; line-height:1.9; }
    .progress-bar { width:200px; height:2px; background:rgba(255,255,255,0.1); border-radius:2px; overflow:hidden; }
    .progress-fill { height:100%; background:linear-gradient(90deg,#6366f1,#8b5cf6); animation:progress 2s ease-in-out infinite; }
    @keyframes progress { 0%{width:0%;} 60%{width:80%;} 100%{width:100%;} }
    .err-box { margin:20px; background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.25); border-radius:12px; padding:14px; color:#f87171; font-size:14px; }
    .result-screen { flex:1; display:flex; flex-direction:column; max-width:680px; width:100%; margin:0 auto; }
    .result-header { padding:18px 20px; border-bottom:1px solid rgba(255,255,255,0.07); background:rgba(255,255,255,0.03); }
    .result-word { font-size:22px; font-weight:700; color:#fff; margin-bottom:5px; }
    .result-meta { font-size:12px; color:rgba(255,255,255,0.35); display:flex; align-items:center; gap:8px; }
    .web-badge { display:inline-flex; align-items:center; gap:4px; background:rgba(34,197,94,0.1); border:1px solid rgba(34,197,94,0.2); color:#4ade80; border-radius:6px; padding:2px 8px; font-size:10px; font-weight:600; }
    .results-list { flex:1; padding:16px 20px; display:flex; flex-direction:column; gap:10px; }
    .rcard { background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.07); border-radius:14px; padding:16px; border-left:3px solid; animation:fadeUp .32s ease forwards; opacity:0; }
    @keyframes fadeUp { from{opacity:0;transform:translateY(10px);} to{opacity:1;transform:translateY(0);} }
    .rcard-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; }
    .rcard-label { display:flex; align-items:center; gap:7px; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:1px; }
    .rcard-src { font-size:10px; color:rgba(255,255,255,0.25); background:rgba(255,255,255,0.05); border-radius:5px; padding:2px 8px; }
    .rcard-answer { font-size:15px; line-height:2.1; color:#e4e4e4; white-space:pre-line; }
  `;

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <div className="topbar">
          <div className="logo">
            <div className="logo-icon">📚</div>
            <div>
              <div className="logo-text">ব্যাকরণ বিশ্লেষক</div>
              <div className="logo-sub">HSC বাংলা · AI Powered</div>
            </div>
          </div>
          {screen !== "home" && !loading && (
            <button className="back-btn" onClick={goHome}>← নতুন অনুসন্ধান</button>
          )}
        </div>

        {screen === "home" && (
          <div className="home">
            <div className="hero">
              <h1>যেকোনো শব্দ বা বাক্য দাও</h1>
              <p>AI ব্যবহার করে নির্ভুল ব্যাকরণ উত্তর পাবে</p>
            </div>
            <div className="search-box">
              <div className="search-label">শব্দ বা বাক্য লেখো</div>
              <textarea className="search-input" rows={2}
                placeholder="যেমন: নদীমাতৃক, আমি বাংলায় গান গাই..."
                value={text} onChange={e => setText(e.target.value)}
                onKeyDown={e => { if (e.key==="Enter"&&!e.shiftKey){e.preventDefault();run();} }}
              />
            </div>
            <div>
              <div className="section-title"><span>উদাহরণ</span></div>
              <div className="examples">
                {EXAMPLES.map(ex => (
                  <button key={ex} className="ex-btn" onClick={() => setText(ex)}>{ex}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="section-title">
                <span>বিষয় নির্বাচন</span>
                <button className="sel-all"
                  onClick={() => setSel(sel.length===ITEMS.length ? [] : ITEMS.map(i=>i.id))}>
                  {sel.length===ITEMS.length ? "বাতিল সব" : "সব নির্বাচন"}
                </button>
              </div>
              <div className="chips">
                {ITEMS.map(item => (
                  <button key={item.id}
                    className={"chip"+(sel.includes(item.id)?" on":"")}
                    style={sel.includes(item.id)?{borderColor:item.color,color:item.color}:{}}
                    onClick={() => toggle(item.id)}>
                    <span>{item.icon}</span><span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <button className="run-btn" onClick={run}
              disabled={!text.trim()||sel.length===0}>
              🔍 বিশ্লেষণ করো
            </button>
          </div>
        )}

        {screen==="result" && loading && (
          <div className="loading-screen">
            <div className="loading-icon">🤖</div>
            <div className="loading-text">বিশ্লেষণ করা হচ্ছে...<br/>
              <span style={{fontSize:"13px",color:"rgba(255,255,255,0.2)"}}>"{text}"</span>
            </div>
            <div className="progress-bar"><div className="progress-fill"/></div>
            <div style={{fontSize:"12px",color:"rgba(255,255,255,0.18)"}}>বাংলা একাডেমি · NCTB · মুনীর চৌধুরী</div>
          </div>
        )}

        {screen==="result" && !loading && err && (
          <div>
            <div className="err-box">⚠️ {err}</div>
            <div style={{padding:"0 20px"}}><button className="run-btn" onClick={run}>আবার চেষ্টা করো</button></div>
          </div>
        )}

        {screen==="result" && !loading && results && (
          <div className="result-screen">
            <div className="result-header">
              <div className="result-word">"{last}"</div>
              <div className="result-meta">
                <span className="web-badge">🤖 AI Analysis</span>
                <span>{results.length}টি বিষয় বিশ্লেষণ</span>
              </div>
            </div>
            <div className="results-list">
              {results.map((r,i) => {
                const info = ITEMS.find(g=>r.item.includes(g.label)||g.label.includes(r.item))||{};
                const col  = info.color||"#a78bfa";
                return (
                  <div key={i} className="rcard"
                    style={{borderLeftColor:col,animationDelay:`${i*0.08}s`}}>
                    <div className="rcard-header">
                      <div className="rcard-label" style={{color:col}}>
                        <span>{info.icon||"📌"}</span><span>{r.item}</span>
                      </div>
                      <div className="rcard-src">{r.source||"NCTB / বাংলা একাডেমি"}</div>
                    </div>
                    <div className="rcard-answer">{r.answer}</div>
                  </div>
                );
              })}
              <div style={{height:30}}/>
            </div>
          </div>
        )}
      </div>
    </>
  );
}