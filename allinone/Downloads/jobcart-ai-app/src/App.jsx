import { useState, useRef } from "react";

/* ─── Palette ─────────────────────────────────────────────────────────────── */
const T = {
  bg:"#07070d", surface:"#0f0f1a", surfaceHigh:"#171726", surfaceHover:"#1e1e30",
  border:"#252538", borderMid:"#333350",
  accent:"#7c6fff", accentDim:"#7c6fff22", accentGlow:"#7c6fff44",
  emerald:"#00d68f", amber:"#ffb020", rose:"#ff4d6d", sky:"#38bdf8",
  textPrimary:"#eeeeff", textSec:"#7878a0", textMuted:"#44445a",
};

const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{background:${T.bg};color:${T.textPrimary};font-family:'Outfit',sans-serif;}
::-webkit-scrollbar{width:6px;} ::-webkit-scrollbar-track{background:${T.surface};} ::-webkit-scrollbar-thumb{background:${T.border};border-radius:3px;}
input,textarea{font-family:'Outfit',sans-serif;}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes slideUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.slide-up{animation:slideUp .25s ease forwards;}
`;

/* ─── Sample jobs ─────────────────────────────────────────────────────────── */
const SAMPLE_JOBS = [
  { id:"j1", title:"Senior Frontend Engineer", company:"Stripe", location:"Remote", salary:"₹40–60 LPA", type:"Full-time", posted:"3h ago", tags:["React","TypeScript","Design Systems"],
    description:`We're looking for a Senior Frontend Engineer on Stripe's Dashboard team building highly accessible, performant interfaces used by millions.\n\nRequirements:\n• 5+ years frontend experience\n• Deep React and TypeScript expertise\n• Experience with design systems and component libraries\n• Performance optimization & Core Web Vitals\n• GraphQL and REST API integration\n• Strong CSS/layout skills\n\nNice to have:\n• Next.js experience\n• Testing with Jest and Playwright\n• Familiarity with financial products` },
  { id:"j2", title:"Full Stack Developer", company:"Razorpay", location:"Bengaluru", salary:"₹25–40 LPA", type:"Full-time", posted:"6h ago", tags:["Node.js","React","PostgreSQL"],
    description:`Razorpay is hiring Full Stack Developers to scale payments infrastructure.\n\nRequirements:\n• 3+ years full-stack experience\n• Proficient in Node.js and React\n• PostgreSQL and Redis experience\n• RESTful API design\n• AWS or GCP cloud services\n\nNice to have:\n• High-throughput payment systems experience\n• Kafka or message queue experience\n• Docker and Kubernetes` },
  { id:"j3", title:"ML Engineer – NLP", company:"Sarvam AI", location:"Bengaluru", salary:"₹35–55 LPA", type:"Full-time", posted:"12h ago", tags:["Python","PyTorch","LLMs"],
    description:`Join Sarvam AI building next-gen language models for Indian languages.\n\nRequirements:\n• Strong Python and PyTorch skills\n• Experience fine-tuning LLMs (BERT, GPT, Llama)\n• NLP fundamentals: tokenization, embeddings, attention\n• HuggingFace ecosystem\n• MLOps and model deployment\n\nNice to have:\n• Research publications in NLP/ML\n• Experience with multilingual models\n• RLHF or instruction tuning` },
  { id:"j4", title:"Backend Engineer – Platform", company:"CRED", location:"Bengaluru", salary:"₹30–45 LPA", type:"Full-time", posted:"15h ago", tags:["Go","Microservices","Kafka"],
    description:`CRED is looking for a Backend Engineer to build resilient financial platforms.\n\nRequirements:\n• 4+ years backend experience\n• Proficient in Go or Java\n• Microservices architecture\n• Kafka for event streaming\n• PostgreSQL and Redis\n\nNice to have:\n• FinTech or payments domain experience\n• gRPC and protobuf\n• Chaos engineering mindset` },
  { id:"j5", title:"Product Designer", company:"Figma", location:"Remote", salary:"₹45–70 LPA", type:"Full-time", posted:"20h ago", tags:["Figma","Design Systems","Prototyping"],
    description:`Figma is hiring a Product Designer to shape how millions of designers collaborate.\n\nRequirements:\n• 5+ years product design experience\n• Strong Figma proficiency\n• Complex enterprise tool design\n• User research and usability testing\n• Cross-functional collaboration\n\nNice to have:\n• Developer tools design experience\n• Motion design and prototyping\n• Accessibility design expertise` },
  { id:"j6", title:"DevOps Engineer", company:"Zepto", location:"Mumbai", salary:"₹20–35 LPA", type:"Full-time", posted:"22h ago", tags:["Kubernetes","AWS","Terraform"],
    description:`Zepto is scaling infrastructure for 10-minute delivery.\n\nRequirements:\n• 3+ years DevOps/SRE experience\n• Kubernetes and Docker expertise\n• AWS (EKS, RDS, S3, CloudFront)\n• Infrastructure as Code with Terraform\n• CI/CD pipelines (GitHub Actions, ArgoCD)\n\nNice to have:\n• High-scale consumer startup experience\n• Cost optimization experience` },
];

const DEFAULT_RESUME = `John Doe | john@email.com | +91 98765 43210 | github.com/johndoe

SUMMARY
Software engineer with 4 years building scalable web applications. Proficient in React, Node.js, and Python. Passionate about clean code and great user experiences.

EXPERIENCE

Senior Software Engineer — TechCorp (2022–Present)
• Built React dashboard reducing customer support tickets by 35%
• Designed REST APIs serving 2M+ daily requests using Node.js and PostgreSQL
• Led migration from monolith to microservices, improving deploy frequency 4x
• Mentored 3 junior engineers and introduced code review culture

Software Engineer — StartupXYZ (2020–2022)
• Built end-to-end features across React frontend and Python/FastAPI backend
• Optimized database queries cutting p95 latency from 800ms to 120ms
• Integrated Stripe payments handling 2Cr+ monthly transactions
• Wrote Jest and Cypress test suites achieving 85% code coverage

SKILLS
Languages: JavaScript, TypeScript, Python, SQL
Frontend: React, Next.js, Redux, Tailwind CSS
Backend: Node.js, FastAPI, Express, GraphQL
Database: PostgreSQL, MongoDB, Redis
Cloud: AWS (EC2, S3, RDS, Lambda), Docker, Kubernetes basics

EDUCATION
B.Tech Computer Science — IIT Bombay (2016–2020) | GPA: 8.4/10`;

/* ─── Build HTML resume for preview ──────────────────────────────────────── */
function buildResumeHTML(data, name, email, jobTitle, company) {
  const skills = (data.skills || []).join(" · ");
  const kws    = (data.keywords_matched || []).slice(0, 14);
  const expBlocks = (data.experience || []).map(exp => `
    <div class="exp">
      <div class="exp-top">
        <div><span class="exp-title">${exp.title}</span><span class="exp-co"> · ${exp.company}</span></div>
        <span class="exp-dates">${exp.dates || ""}</span>
      </div>
      <ul>${(exp.bullets || []).map(b => `<li>${b}</li>`).join("")}</ul>
    </div>`).join("");
  const eduBlocks = (data.education || []).map(e =>
    `<div class="edu"><strong>${e.degree}</strong> — ${e.school} <span class="muted">${e.year || ""}${e.gpa ? " · GPA " + e.gpa : ""}</span></div>`
  ).join("");
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<style>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=JetBrains+Mono&display=swap');
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'Outfit',sans-serif;font-size:13px;line-height:1.65;color:#111827;background:#fff;padding:44px 52px;max-width:820px;margin:0 auto;}
.header{border-bottom:2.5px solid #7c6fff;padding-bottom:18px;margin-bottom:26px;}
h1{font-size:28px;font-weight:800;letter-spacing:-1px;color:#0a0014;margin-bottom:3px;}
.contact{font-size:12px;color:#6b7280;font-family:'JetBrains Mono',monospace;margin-bottom:8px;}
.target{display:inline-block;background:#f0eeff;color:#7c6fff;border-radius:4px;padding:3px 10px;font-size:11px;font-weight:700;}
.sec{margin-bottom:22px;}
.sec-label{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:#7c6fff;margin-bottom:10px;}
.summary{font-size:13.5px;color:#374151;line-height:1.8;}
.exp{margin-bottom:16px;}
.exp-top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:5px;}
.exp-title{font-weight:700;font-size:14px;}
.exp-co{color:#6b7280;font-size:13px;}
.exp-dates{font-family:'JetBrains Mono',monospace;font-size:11px;color:#9ca3af;}
ul{padding-left:18px;} li{margin-bottom:4px;font-size:12.5px;color:#374151;line-height:1.6;}
.skills{font-size:12.5px;color:#374151;line-height:1.9;}
.kw-wrap{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;}
.kw{background:#f0fdf4;color:#16a34a;border:1px solid #bbf7d0;border-radius:20px;padding:2px 10px;font-size:11px;font-weight:600;}
.edu{font-size:13px;margin-bottom:5px;} .muted{color:#9ca3af;font-size:12px;}
.cover{background:#fafaf9;border-left:3px solid #7c6fff;padding:14px 18px;border-radius:0 8px 8px 0;font-size:13px;color:#374151;line-height:1.8;}
hr{border:none;border-top:1px solid #e5e7eb;margin:4px 0 18px;}
</style></head><body>
<div class="header">
  <h1>${name || "Candidate"}</h1>
  <div class="contact">${email || ""}</div>
  ${jobTitle ? `<span class="target">Tailored for: ${jobTitle} @ ${company}</span>` : ""}
</div>
<div class="sec"><div class="sec-label">Professional Summary</div><div class="summary">${data.summary || ""}</div></div>
<hr>
<div class="sec"><div class="sec-label">Experience</div>${expBlocks}</div>
<hr>
<div class="sec"><div class="sec-label">Skills</div><div class="skills">${skills}</div></div>
${eduBlocks ? `<hr><div class="sec"><div class="sec-label">Education</div>${eduBlocks}</div>` : ""}
${kws.length ? `<hr><div class="sec"><div class="sec-label">ATS Keywords Matched</div><div class="kw-wrap">${kws.map(k=>`<span class="kw">${k}</span>`).join("")}</div></div>` : ""}
${data.cover_note ? `<hr><div class="sec"><div class="sec-label">Cover Note</div><div class="cover">${data.cover_note}</div></div>` : ""}
</body></html>`;
}

/* ─── AI generation ──────────────────────────────────────────────────────── */
async function generateTailoredResume(baseText, jobDesc, jobTitle, company) {
  const prompt = `You are an expert ATS resume writer. Tailor this candidate's resume for the specific job. Return ONLY valid JSON — no markdown, no preamble.

## Candidate base resume:
${baseText}

## Target job: ${jobTitle} at ${company}
${jobDesc}

## Return exactly this JSON:
{
  "summary": "2-3 sentence professional summary mirroring JD language",
  "experience": [{"company":"","title":"","dates":"","bullets":["STAR-format bullet with JD keywords"]}],
  "skills": ["ordered by relevance to this JD"],
  "education": [{"school":"","degree":"","year":"","gpa":""}],
  "keywords_matched": ["exact ATS keywords from JD incorporated"],
  "cover_note": "One compelling paragraph for this exact role"
}

Rules: never invent experience; mirror JD terminology; most relevant skills first.`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const d   = await res.json();
  const raw = (d.content || []).map(b => b.text || "").join("").replace(/```json|```/g, "").trim();
  return JSON.parse(raw);
}

/* ─── Resume Preview Modal ───────────────────────────────────────────────── */
function ResumeModal({ htmlContent, title, onClose, onDownload }) {
  const blobRef = useRef(null);
  if (!htmlContent) return null;
  if (!blobRef.current)
    blobRef.current = URL.createObjectURL(new Blob([htmlContent], { type: "text/html" }));

  return (
    <div onClick={onClose} style={{ position:"fixed",inset:0,zIndex:400,background:"rgba(0,0,0,.9)",backdropFilter:"blur(14px)",display:"flex",flexDirection:"column",alignItems:"center",padding:"18px",gap:12,animation:"fadeIn .2s ease" }}>
      <div onClick={e=>e.stopPropagation()} style={{ width:"100%",maxWidth:880,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
        <div style={{ fontWeight:700,fontSize:14,color:T.textPrimary,letterSpacing:"-.3px" }}>{title}</div>
        <div style={{ display:"flex",gap:8 }}>
          <button onClick={onDownload} style={{ background:`${T.emerald}1a`,border:`1px solid ${T.emerald}44`,color:T.emerald,borderRadius:8,padding:"7px 18px",cursor:"pointer",fontSize:13,fontWeight:700 }}>⬇ Download</button>
          <button onClick={onClose}   style={{ background:T.surfaceHigh,border:`1px solid ${T.border}`,color:T.textSec,borderRadius:8,padding:"7px 14px",cursor:"pointer",fontSize:13 }}>✕ Close</button>
        </div>
      </div>
      <div onClick={e=>e.stopPropagation()} style={{ width:"100%",maxWidth:880,flex:1,background:"#fff",borderRadius:14,overflow:"hidden",boxShadow:"0 28px 90px rgba(0,0,0,.7)" }}>
        <iframe src={blobRef.current} style={{ width:"100%",height:"100%",minHeight:"78vh",border:"none" }} title="Resume Preview" />
      </div>
    </div>
  );
}

/* ─── Spinner ────────────────────────────────────────────────────────────── */
function Spinner({ small }) {
  return (
    <div style={{ width:small?16:32,height:small?16:32,borderRadius:"50%",border:`2px solid ${T.border}`,borderTopColor:T.accent,animation:"spin .7s linear infinite",flexShrink:0 }} />
  );
}

/* ─── Shared button ──────────────────────────────────────────────────────── */
const BtnStyles = {
  primary: { background:`linear-gradient(135deg,${T.accent},#6040dd)`,border:"none",color:"#fff",fontWeight:700 },
  outline: { background:"transparent",border:`1px solid ${T.border}`,color:T.textPrimary,fontWeight:600 },
  ghost:   { background:"transparent",border:"none",color:T.textSec,fontWeight:500 },
  success: { background:`${T.emerald}1a`,border:`1px solid ${T.emerald}44`,color:T.emerald,fontWeight:700 },
  danger:  { background:`${T.rose}1a`,border:`1px solid ${T.rose}44`,color:T.rose,fontWeight:600 },
  sky:     { background:`${T.sky}1a`,border:`1px solid ${T.sky}44`,color:T.sky,fontWeight:600 },
};
function Btn({ v="primary", style={}, children, ...rest }) {
  return (
    <button style={{ borderRadius:9,cursor:"pointer",fontSize:13,padding:"8px 16px",transition:"all .15s",...BtnStyles[v],...style }} {...rest}>
      {children}
    </button>
  );
}

/* ─── Job Card (Feed) ────────────────────────────────────────────────────── */
function JobCard({ job, inCart, onAdd, onRemove, onViewJD }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{ background:T.surface,border:`1px solid ${inCart?T.accent+"66":h?T.borderMid:T.border}`,borderRadius:16,padding:20,transition:"all .2s",transform:h?"translateY(-2px)":"none",boxShadow:inCart?`0 0 0 1px ${T.accent}44,0 8px 28px ${T.accentGlow}`:h?"0 8px 28px rgba(0,0,0,.5)":"none",position:"relative" }}>
      {inCart && <span style={{ position:"absolute",top:12,right:12,background:T.accentDim,border:`1px solid ${T.accent}44`,borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:700,color:T.accent }}>In cart</span>}
      <div style={{ display:"flex",gap:12,marginBottom:14,alignItems:"flex-start" }}>
        <div style={{ width:44,height:44,borderRadius:12,background:`${T.accent}18`,border:`1px solid ${T.accent}30`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:800,color:T.accent,flexShrink:0 }}>{job.company[0]}</div>
        <div>
          <div style={{ fontSize:15,fontWeight:700,marginBottom:2 }}>{job.title}</div>
          <div style={{ fontSize:12,color:T.textSec }}>{job.company} · {job.location}</div>
        </div>
      </div>
      <div style={{ display:"flex",flexWrap:"wrap",gap:5,marginBottom:12 }}>
        {job.tags.map(t=><span key={t} style={{ background:`${T.accent}14`,color:T.accent,border:`1px solid ${T.accent}28`,borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:600 }}>{t}</span>)}
      </div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:14 }}>
        {job.salary && <div style={{ fontSize:13,fontWeight:700,color:T.emerald }}>{job.salary}</div>}
        <div style={{ fontSize:11,color:T.textMuted }}>{job.type} · {job.posted}</div>
      </div>
      <div style={{ display:"flex",gap:8 }}>
        <Btn v="outline" style={{ flex:1,fontSize:12 }} onClick={()=>onViewJD(job)}>View JD</Btn>
        {inCart
          ? <Btn v="danger"   style={{ flex:1,fontSize:12 }} onClick={()=>onRemove(job.id)}>Remove</Btn>
          : <Btn v="primary"  style={{ flex:1,fontSize:12 }} onClick={()=>onAdd(job)}>+ Add to Cart</Btn>}
      </div>
    </div>
  );
}

/* ─── JD Modal ───────────────────────────────────────────────────────────── */
function JDModal({ job, onClose, inCart, onAdd, onRemove }) {
  if (!job) return null;
  return (
    <div onClick={onClose} style={{ position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,.78)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20 }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:T.surface,border:`1px solid ${T.border}`,borderRadius:20,padding:28,maxWidth:620,width:"100%",maxHeight:"88vh",overflowY:"auto" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18 }}>
          <div>
            <div style={{ fontSize:20,fontWeight:700,letterSpacing:"-.3px",marginBottom:4 }}>{job.title}</div>
            <div style={{ fontSize:13,color:T.textSec }}>{job.company} · {job.location} · {job.type}</div>
          </div>
          <button onClick={onClose} style={{ background:"transparent",border:"none",color:T.textSec,fontSize:22,cursor:"pointer",lineHeight:1 }}>×</button>
        </div>
        {job.salary && <div style={{ display:"inline-block",background:`${T.emerald}14`,color:T.emerald,border:`1px solid ${T.emerald}30`,borderRadius:20,padding:"4px 14px",fontSize:13,fontWeight:600,marginBottom:14 }}>{job.salary}</div>}
        <div style={{ display:"flex",flexWrap:"wrap",gap:6,marginBottom:18 }}>
          {job.tags.map(t=><span key={t} style={{ background:`${T.accent}14`,color:T.accent,border:`1px solid ${T.accent}28`,borderRadius:6,padding:"3px 9px",fontSize:11,fontWeight:600 }}>{t}</span>)}
        </div>
        <div style={{ fontSize:13,color:T.textSec,lineHeight:1.85,whiteSpace:"pre-line",marginBottom:24 }}>{job.description}</div>
        <div style={{ display:"flex",gap:10 }}>
          {inCart
            ? <Btn v="danger"  style={{ flex:1 }} onClick={()=>{onRemove(job.id);onClose();}}>Remove from Cart</Btn>
            : <Btn v="primary" style={{ flex:1 }} onClick={()=>{onAdd(job);onClose();}}>+ Add to Cart</Btn>}
          <Btn v="outline" onClick={onClose}>Close</Btn>
        </div>
      </div>
    </div>
  );
}

/* ─── Cart Row ───────────────────────────────────────────────────────────── */
function CartRow({ item, resume, profile, onApply, onRemove }) {
  const [preview, setPreview] = useState(false);

  const isGenerating = resume?.status === "generating";
  const isReady      = resume?.status === "ready";
  const isApplied    = resume?.status === "approved";
  const isError      = resume?.status === "error";

  const getHTML = () => buildResumeHTML(resume?.data, profile.name, profile.email, item.job.title, item.job.company);

  const download = () => {
    const html = getHTML();
    const a    = document.createElement("a");
    a.href     = URL.createObjectURL(new Blob([html], { type:"text/html" }));
    a.download = `Resume_${item.job.company}_${item.job.title}.html`.replace(/\s+/g, "_");
    a.click();
  };

  return (
    <div className="slide-up" style={{ background:T.surface,border:`1px solid ${isApplied?T.emerald+"55":T.border}`,borderRadius:14,padding:"16px 20px",display:"flex",alignItems:"center",gap:16,transition:"border-color .2s" }}>
      {preview && resume?.data && (
        <ResumeModal
          htmlContent={getHTML()}
          title={`${item.job.title} — ${item.job.company}`}
          onClose={()=>setPreview(false)}
          onDownload={download}
        />
      )}

      {/* Company avatar */}
      <div style={{ width:46,height:46,borderRadius:12,background:`${T.accent}18`,border:`1px solid ${T.accent}28`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:800,color:T.accent,flexShrink:0 }}>
        {item.job.company[0]}
      </div>

      {/* Job info */}
      <div style={{ flex:1,minWidth:0 }}>
        <div style={{ fontWeight:700,fontSize:15,marginBottom:2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{item.job.title}</div>
        <div style={{ fontSize:12,color:T.textSec }}>{item.job.company} · {item.job.location}</div>
        {item.job.salary && <div style={{ fontSize:12,fontWeight:600,color:T.emerald,marginTop:2 }}>{item.job.salary}</div>}
      </div>

      {/* Status pill */}
      <div style={{ flexShrink:0 }}>
        {isGenerating && (
          <div style={{ display:"flex",alignItems:"center",gap:8 }}>
            <Spinner small />
            <span style={{ fontSize:12,color:T.accent,fontWeight:600 }}>Generating…</span>
          </div>
        )}
        {isReady && (
          <span style={{ background:`${T.amber}1a`,border:`1px solid ${T.amber}44`,color:T.amber,borderRadius:20,padding:"3px 12px",fontSize:11,fontWeight:700 }}>
            Resume Ready
          </span>
        )}
        {isApplied && (
          <span style={{ background:`${T.emerald}1a`,border:`1px solid ${T.emerald}44`,color:T.emerald,borderRadius:20,padding:"3px 12px",fontSize:11,fontWeight:700 }}>
            ✓ Applied
          </span>
        )}
        {isError && (
          <span style={{ background:`${T.rose}1a`,border:`1px solid ${T.rose}44`,color:T.rose,borderRadius:20,padding:"3px 12px",fontSize:11,fontWeight:700 }}>
            Error
          </span>
        )}
      </div>

      {/* Action buttons */}
      <div style={{ display:"flex",gap:8,flexShrink:0,alignItems:"center" }}>
        {/* View Resume button — shown when ready or applied */}
        {(isReady || isApplied) && (
          <Btn v="sky" style={{ fontSize:12,padding:"7px 14px" }} onClick={()=>setPreview(true)}>
            👁 View Resume
          </Btn>
        )}

        {/* Apply button — shown when ready, turns into Applied state */}
        {isReady && (
          <Btn v="success" style={{ fontSize:12,padding:"7px 16px" }} onClick={()=>onApply(item.id)}>
            ✓ Apply
          </Btn>
        )}

        {/* Remove — not shown once applied */}
        {!isApplied && (
          <button
            onClick={()=>onRemove(item.id)}
            title="Remove from cart"
            style={{ background:"transparent",border:`1px solid ${T.border}`,color:T.textMuted,borderRadius:8,padding:"7px 10px",cursor:"pointer",fontSize:14,lineHeight:1,transition:"all .15s" }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor=T.rose; e.currentTarget.style.color=T.rose; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor=T.border; e.currentTarget.style.color=T.textMuted; }}
          >✕</button>
        )}
      </div>
    </div>
  );
}

/* ─── Profile Screen ─────────────────────────────────────────────────────── */
function ProfileScreen({ profile, onSave }) {
  const [name,    setName]    = useState(profile.name);
  const [email,   setEmail]   = useState(profile.email);
  const [resumeText, setResumeText] = useState(profile.resumeText || "");
  const [fileName,   setFileName]   = useState(profile.fileName  || "");
  const [parsing, setParsing] = useState(false);
  const [dragOver,setDragOver]= useState(false);
  const [saved,   setSaved]   = useState(false);
  const inputRef = useRef();

  const handleFile = async (f) => {
    if (!f) return;
    if (f.type !== "application/pdf") { alert("Please upload a PDF file."); return; }
    setFileName(f.name);
    setParsing(true);
    try {
      const b64 = await new Promise((res, rej) => {
        const r = new FileReader();
        r.onload  = () => res(r.result.split(",")[1]);
        r.onerror = rej;
        r.readAsDataURL(f);
      });
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role:"user", content:[
            { type:"document", source:{ type:"base64", media_type:"application/pdf", data:b64 }},
            { type:"text", text:"Extract all text from this resume PDF. Return only the plain text, preserving structure with newlines. No commentary." }
          ]}],
        }),
      });
      const d    = await resp.json();
      const text = (d.content || []).map(b => b.text || "").join("").trim();
      setResumeText(text || DEFAULT_RESUME);
    } catch (e) {
      console.error(e);
      setResumeText(DEFAULT_RESUME);
    } finally {
      setParsing(false);
    }
  };

  const handleSave = () => {
    onSave({ name, email, resumeText, fileName });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const hasResume = !!resumeText || !!fileName;

  return (
    <div style={{ maxWidth:700 }}>
      <div style={{ fontSize:24,fontWeight:800,letterSpacing:"-.5px",marginBottom:6 }}>Your Profile</div>
      <div style={{ fontSize:13,color:T.textSec,marginBottom:28 }}>Upload your PDF resume — Claude reads it and tailors a unique version for each job you apply to.</div>

      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:24 }}>
        {[["Full Name",name,setName,"John Doe"],["Email",email,setEmail,"john@email.com"]].map(([label,val,setter,ph])=>(
          <div key={label}>
            <div style={{ fontSize:11,fontWeight:700,color:T.textSec,textTransform:"uppercase",letterSpacing:1,marginBottom:6 }}>{label}</div>
            <input style={{ background:T.surfaceHigh,border:`1px solid ${T.border}`,borderRadius:10,padding:"10px 14px",color:T.textPrimary,fontSize:14,outline:"none",width:"100%" }}
              value={val} onChange={e=>setter(e.target.value)} placeholder={ph} />
          </div>
        ))}
      </div>

      {/* Drop zone */}
      <div
        onClick={()=>inputRef.current?.click()}
        onDragOver={e=>{e.preventDefault();setDragOver(true);}}
        onDragLeave={()=>setDragOver(false)}
        onDrop={e=>{e.preventDefault();setDragOver(false);handleFile(e.dataTransfer.files[0]);}}
        style={{ border:`2px dashed ${dragOver?T.accent:hasResume?T.emerald+"88":T.borderMid}`,borderRadius:14,padding:"32px 24px",textAlign:"center",cursor:"pointer",background:dragOver?T.accentDim:hasResume?`${T.emerald}06`:T.surfaceHigh,transition:"all .2s",marginBottom:20 }}>
        <input ref={inputRef} type="file" accept=".pdf" style={{ display:"none" }} onChange={e=>handleFile(e.target.files[0])} />
        {parsing ? (
          <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:14 }}>
            <Spinner />
            <div style={{ fontSize:13,color:T.textSec }}>Extracting text from your PDF…</div>
          </div>
        ) : hasResume ? (
          <div>
            <div style={{ fontSize:36,marginBottom:10 }}>📄</div>
            <div style={{ fontSize:15,fontWeight:700,color:T.emerald,marginBottom:4 }}>{fileName || "Resume loaded"}</div>
            <div style={{ fontSize:12,color:T.textSec }}>{resumeText.split("\n").filter(Boolean).length} lines extracted · Click to replace</div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize:44,marginBottom:12 }}>☁</div>
            <div style={{ fontSize:16,fontWeight:700,marginBottom:6 }}>Drop your PDF resume here</div>
            <div style={{ fontSize:13,color:T.textSec,marginBottom:14 }}>or click to browse · PDF only</div>
            <span style={{ display:"inline-block",background:`${T.accent}20`,border:`1px solid ${T.accent}44`,borderRadius:20,padding:"6px 20px",fontSize:12,fontWeight:600,color:T.accent }}>Select PDF</span>
          </div>
        )}
      </div>

      {resumeText && (
        <div style={{ marginBottom:24 }}>
          <div style={{ fontSize:11,fontWeight:700,color:T.textSec,textTransform:"uppercase",letterSpacing:1,marginBottom:8 }}>
            Extracted Text <span style={{ color:T.textMuted,fontWeight:400,textTransform:"none",fontSize:12 }}>(editable)</span>
          </div>
          <textarea
            style={{ background:T.surfaceHigh,border:`1px solid ${T.border}`,borderRadius:10,padding:"12px 14px",color:T.textSec,fontSize:12,outline:"none",width:"100%",boxSizing:"border-box",resize:"vertical",fontFamily:"'JetBrains Mono',monospace",lineHeight:1.7,minHeight:260 }}
            value={resumeText}
            onChange={e=>setResumeText(e.target.value)}
          />
        </div>
      )}

      <Btn v="primary" style={{ padding:"12px 32px",fontSize:14 }} onClick={handleSave}>
        {saved ? "✓ Saved!" : "Save Profile"}
      </Btn>
    </div>
  );
}

/* ─── Applications Screen ────────────────────────────────────────────────── */
function ApplicationsScreen({ applications, profile }) {
  const [viewing, setViewing] = useState(null);

  const openResume = (app) => {
    if (!app.resumeData) return;
    const html = buildResumeHTML(app.resumeData, profile.name, profile.email, app.job.title, app.job.company);
    setViewing({ html, title:`${app.job.title} — ${app.job.company}`, app });
  };

  const downloadResume = (app) => {
    if (!app.resumeData) return;
    const html = buildResumeHTML(app.resumeData, profile.name, profile.email, app.job.title, app.job.company);
    const a    = document.createElement("a");
    a.href     = URL.createObjectURL(new Blob([html], { type:"text/html" }));
    a.download = `Resume_${app.job.company}_${app.job.title}.html`.replace(/\s+/g, "_");
    a.click();
  };

  if (applications.length === 0) return (
    <div style={{ textAlign:"center",padding:"80px 20px",color:T.textSec }}>
      <div style={{ fontSize:52,marginBottom:16 }}>📋</div>
      <div style={{ fontSize:20,fontWeight:700,marginBottom:8,color:T.textPrimary }}>No applications yet</div>
      <div style={{ fontSize:14 }}>Add jobs to cart → AI tailors your resume → hit Apply. They'll show up here.</div>
    </div>
  );

  const sc = { applied:T.emerald, pending:T.amber, failed:T.rose };
  const groups = {
    applied: applications.filter(a=>a.status==="applied"),
    pending: applications.filter(a=>a.status==="pending"),
    failed:  applications.filter(a=>a.status==="failed"),
  };

  return (
    <div>
      {viewing && (
        <ResumeModal
          htmlContent={viewing.html}
          title={viewing.title}
          onClose={()=>setViewing(null)}
          onDownload={()=>downloadResume(viewing.app)}
        />
      )}

      <div style={{ fontSize:24,fontWeight:800,letterSpacing:"-.5px",marginBottom:6 }}>Applications</div>
      <div style={{ fontSize:13,color:T.textSec,marginBottom:24 }}>{applications.length} total · click "View Resume" to see the tailored resume used for each application</div>

      {/* Stats */}
      <div style={{ display:"flex",gap:12,marginBottom:28 }}>
        {Object.entries(groups).map(([s, arr]) => (
          <div key={s} style={{ background:T.surface,border:`1px solid ${sc[s]}44`,borderRadius:12,padding:"14px 22px",textAlign:"center",minWidth:110 }}>
            <div style={{ fontSize:26,fontWeight:800,color:sc[s] }}>{arr.length}</div>
            <div style={{ fontSize:12,color:T.textSec,fontWeight:600,textTransform:"capitalize",marginTop:2 }}>{s}</div>
          </div>
        ))}
      </div>

      {/* List */}
      <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
        {applications.map(app => (
          <div key={app.id} className="slide-up"
            style={{ background:T.surface,border:`1px solid ${T.border}`,borderRadius:14,padding:"16px 20px",display:"flex",alignItems:"center",gap:16 }}>
            <div style={{ width:44,height:44,borderRadius:12,background:`${T.accent}18`,border:`1px solid ${T.accent}28`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,fontWeight:800,color:T.accent,flexShrink:0 }}>
              {app.job.company[0]}
            </div>
            <div style={{ flex:1,minWidth:0 }}>
              <div style={{ fontWeight:700,fontSize:14,marginBottom:2 }}>{app.job.title}</div>
              <div style={{ fontSize:12,color:T.textSec }}>{app.job.company} · {app.job.location}</div>
              <div style={{ fontSize:11,color:T.textMuted,marginTop:2,fontFamily:"'JetBrains Mono',monospace" }}>
                Applied {new Date(app.appliedAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
              </div>
            </div>
            <div style={{ display:"flex",gap:8,alignItems:"center",flexShrink:0 }}>
              {app.resumeData && (
                <>
                  <Btn v="sky"    style={{ fontSize:12,padding:"6px 14px" }} onClick={()=>openResume(app)}>👁 View Resume</Btn>
                  <Btn v="outline" style={{ fontSize:12,padding:"6px 14px" }} onClick={()=>downloadResume(app)}>⬇ Download</Btn>
                </>
              )}
              <span style={{ padding:"4px 14px",borderRadius:20,fontSize:11,fontWeight:700,background:`${sc[app.status]}18`,color:sc[app.status],border:`1px solid ${sc[app.status]}40` }}>
                ✓ {app.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Root App ───────────────────────────────────────────────────────────── */
export default function App() {
  const [screen, setScreen]         = useState("feed");
  const [cart, setCart]             = useState([]);
  const [resumes, setResumes]       = useState({});
  const [applications, setApplications] = useState([]);
  const [jdModal, setJdModal]       = useState(null);
  const [profile, setProfile]       = useState({ name:"John Doe", email:"john@email.com", resumeText:DEFAULT_RESUME, fileName:"sample_resume.pdf" });
  const [search, setSearch]         = useState("");
  const [bounce, setBounce]         = useState(false);

  const cartIds    = new Set(cart.map(i => i.job.id));
  const filtered   = SAMPLE_JOBS.filter(j =>
    !search || [j.title, j.company, ...j.tags].some(s => s.toLowerCase().includes(search.toLowerCase()))
  );
  const readyCount = cart.filter(i => resumes[i.id]?.status === "ready").length;

  const addToCart = async (job) => {
    if (cartIds.has(job.id)) return;
    const itemId = `ci_${job.id}_${Date.now()}`;
    setCart(p => [...p, { id:itemId, job }]);
    setResumes(p => ({ ...p, [itemId]:{ status:"generating", data:null } }));
    setBounce(true); setTimeout(() => setBounce(false), 500);
    try {
      const data = await generateTailoredResume(
        profile.resumeText || DEFAULT_RESUME, job.description, job.title, job.company
      );
      setResumes(p => ({ ...p, [itemId]:{ status:"ready", data } }));
    } catch (e) {
      console.error(e);
      setResumes(p => ({ ...p, [itemId]:{ status:"error", data:null } }));
    }
  };

  const removeFromCart = (jobId) => {
    const item = cart.find(i => i.job.id === jobId); if (!item) return;
    setCart(p => p.filter(i => i.job.id !== jobId));
    setResumes(p => { const n={...p}; delete n[item.id]; return n; });
  };

  const removeCartItem = (itemId) => {
    setCart(p => p.filter(i => i.id !== itemId));
    setResumes(p => { const n={...p}; delete n[itemId]; return n; });
  };

  const applyJob = (itemId) => {
    const item = cart.find(i => i.id === itemId); if (!item) return;
    const resumeData = resumes[itemId]?.data;
    setResumes(p => ({ ...p, [itemId]:{ ...p[itemId], status:"approved" } }));
    setApplications(p => [...p, {
      id:`app_${Date.now()}`, job:item.job, status:"applied",
      appliedAt:new Date().toISOString(), resumeData,
    }]);
  };

  return (
    <div style={{ background:T.bg,minHeight:"100vh",fontFamily:"'Outfit',sans-serif",color:T.textPrimary }}>
      <style>{GLOBAL_CSS}</style>

      {/* ── Nav ── */}
      <nav style={{ position:"sticky",top:0,zIndex:100,background:`${T.bg}f0`,backdropFilter:"blur(20px)",borderBottom:`1px solid ${T.border}`,padding:"0 24px",height:62,display:"flex",alignItems:"center",justifyContent:"space-between" }}>
        {/* Logo */}
        <div style={{ display:"flex",alignItems:"center",gap:8 }}>
          <span style={{ fontSize:20 }}>🧠</span>
          <div>
            <span style={{ fontSize:17,fontWeight:800,letterSpacing:"-.5px",background:`linear-gradient(135deg,${T.accent},#a78bfa)`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>JobCart</span>
            <span style={{ fontSize:17,fontWeight:800,letterSpacing:"-.5px",color:T.textSec }}> AI</span>
          </div>
        </div>

        {/* Nav items */}
        <div style={{ display:"flex",gap:4,alignItems:"center" }}>
          {[["feed","🔍 Jobs"],["applications","📋 Applied"],["profile","👤 Profile"]].map(([s,l])=>(
            <button key={s} onClick={()=>setScreen(s)} style={{ padding:"7px 14px",borderRadius:8,cursor:"pointer",fontSize:12.5,fontWeight:600,transition:"all .15s",
              ...(screen===s?{background:`${T.accent}22`,border:`1px solid ${T.accent}44`,color:T.accent}:{background:"transparent",border:"1px solid transparent",color:T.textSec}) }}>
              {l}
            </button>
          ))}
          <button onClick={()=>setScreen("cart")} style={{ position:"relative",background:screen==="cart"?T.surfaceHover:T.surfaceHigh,border:`1px solid ${bounce?T.accent:screen==="cart"?T.borderMid:T.border}`,borderRadius:10,padding:"8px 18px",cursor:"pointer",color:T.textPrimary,fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:8,transition:"all .2s",transform:bounce?"scale(1.1)":"scale(1)" }}>
            🛒 Cart
            {cart.length > 0 && <span style={{ position:"absolute",top:-7,right:-7,background:T.accent,color:"#fff",borderRadius:"50%",width:20,height:20,fontSize:11,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center" }}>{cart.length}</span>}
          </button>
        </div>
      </nav>

      {/* ── Page body ── */}
      <div style={{ maxWidth:1100,margin:"0 auto",padding:"28px 24px" }}>

        {/* Feed */}
        {screen === "feed" && (
          <div>
            <div style={{ marginBottom:28 }}>
              <div style={{ fontSize:26,fontWeight:800,letterSpacing:"-.6px",marginBottom:6 }}>Job Feed</div>
              <div style={{ fontSize:13,color:T.textSec,marginBottom:16 }}>Fresh listings from the last 28 hours · {filtered.length} available</div>
              <input
                style={{ background:T.surfaceHigh,border:`1px solid ${T.border}`,borderRadius:10,padding:"10px 16px",color:T.textPrimary,fontSize:14,outline:"none",width:"100%",maxWidth:420 }}
                placeholder="Search by title, company, or skill…"
                value={search} onChange={e=>setSearch(e.target.value)}
              />
            </div>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16 }}>
              {filtered.map(job => (
                <JobCard key={job.id} job={job} inCart={cartIds.has(job.id)} onAdd={addToCart} onRemove={removeFromCart} onViewJD={setJdModal} />
              ))}
            </div>
          </div>
        )}

        {/* Cart */}
        {screen === "cart" && (
          <div>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24 }}>
              <div>
                <div style={{ fontSize:26,fontWeight:800,letterSpacing:"-.6px",marginBottom:6 }}>Your Cart</div>
                <div style={{ fontSize:13,color:T.textSec }}>
                  {cart.length} job{cart.length!==1?"s":""} · {readyCount} resume{readyCount!==1?"s":""} ready
                  {readyCount > 0 && <span style={{ color:T.textMuted }}> — view each resume then apply</span>}
                </div>
              </div>
              {readyCount > 1 && (
                <Btn v="success" style={{ fontSize:13,padding:"10px 22px" }}
                  onClick={()=>cart.filter(i=>resumes[i.id]?.status==="ready").forEach(i=>applyJob(i.id))}>
                  Apply All ({readyCount})
                </Btn>
              )}
            </div>

            {cart.length === 0 ? (
              <div style={{ textAlign:"center",padding:"80px 20px",color:T.textSec }}>
                <div style={{ fontSize:52,marginBottom:16 }}>🛒</div>
                <div style={{ fontSize:20,fontWeight:700,marginBottom:8,color:T.textPrimary }}>Cart is empty</div>
                <div style={{ marginBottom:24,fontSize:14 }}>Add jobs from the feed — AI tailors your resume for each one instantly</div>
                <Btn v="primary" style={{ fontSize:14,padding:"12px 28px" }} onClick={()=>setScreen("feed")}>Browse Jobs →</Btn>
              </div>
            ) : (
              <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
                {cart.map(item => (
                  <CartRow
                    key={item.id}
                    item={item}
                    resume={resumes[item.id]}
                    profile={profile}
                    onApply={applyJob}
                    onRemove={removeCartItem}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {screen === "profile"      && <ProfileScreen      profile={profile} onSave={setProfile} />}
        {screen === "applications" && <ApplicationsScreen applications={applications} profile={profile} />}
      </div>

      <JDModal job={jdModal} onClose={()=>setJdModal(null)}
        inCart={jdModal ? cartIds.has(jdModal.id) : false}
        onAdd={addToCart} onRemove={removeFromCart} />
    </div>
  );
}
