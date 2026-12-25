export const DOWNLOAD_CSS = `
.dl-card{max-width:42rem;margin:0 auto;border:1px solid rgba(51,65,85,.7);border-radius:1.5rem;background:rgba(30,41,59,.32);padding:1.75rem;text-align:left;}
.dl-head{display:flex;align-items:center;gap:1rem;margin-bottom:1.1rem;}
.dl-logo{width:3.25rem;height:3.25rem;flex-shrink:0;}
.dl-title{font-size:1.2rem;font-weight:700;color:#f8fafc;line-height:1.2;}
.dl-sub{font-size:.85rem;color:#94a3b8;margin-top:.15rem;}
.dl-chips{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1.4rem;}
.dl-chip{font-size:.7rem;font-weight:600;color:#c4b5fd;background:rgba(168,85,247,.12);border:1px solid rgba(168,85,247,.25);border-radius:999px;padding:.25rem .7rem;}
.dl-chip.ok{color:#6ee7b7;background:rgba(16,185,129,.12);border-color:rgba(16,185,129,.25);}
.dl-downloads{display:inline-flex;align-items:center;gap:.45rem;font-size:.85rem;color:#94a3b8;margin-bottom:1.25rem;}
.dl-downloads svg{width:1rem;height:1rem;fill:#a855f7;}
.dl-downloads strong{font-size:1.05rem;color:#f8fafc;font-weight:700;}
.dl-actions{display:flex;flex-direction:column;gap:.6rem;}
@media(min-width:560px){.dl-actions{flex-direction:row;}}
.dl-actions>*{flex:1;}
.dl-note{margin-top:1.25rem;font-size:.78rem;color:#7c8aa3;text-align:center;max-width:42rem;margin-left:auto;margin-right:auto;}
.dl-btn svg{margin-right:.55rem;flex-shrink:0;fill:currentColor;}
.dl-about{max-width:42rem;margin:2.5rem auto 0;text-align:left;border:1px solid rgba(51,65,85,.5);border-radius:1.25rem;background:rgba(30,41,59,.22);padding:1.5rem 1.75rem;}
.dl-about h2{font-size:1rem;font-weight:700;color:#f1f5f9;margin-bottom:.5rem;}
.dl-about-body{font-size:.9rem;color:#94a3b8;line-height:1.65;margin-bottom:1.4rem;}
.dl-about-body a{color:#c4b5fd;font-weight:600;}
.dl-about h3{font-size:.92rem;font-weight:700;color:#e2e8f0;margin-bottom:.55rem;}
.dl-steps{margin:0;padding-left:1.2rem;list-style:decimal;display:flex;flex-direction:column;gap:.45rem;font-size:.9rem;color:#94a3b8;line-height:1.6;}
.dl-steps li::marker{color:#c4b5fd;font-weight:700;}
.dl-install-inject{margin-top:1.25rem;padding-top:1.15rem;border-top:1px solid rgba(148,163,184,.22);scroll-margin-top:1rem;}
.dl-install-links{display:flex;flex-wrap:wrap;gap:.45rem 1rem;margin-top:1rem;font-size:.85rem;}
.dl-install-links a{color:#ddd6fe;font-weight:600;text-decoration:underline;text-underline-offset:.2em;}
.dl-install-links a:hover{color:#fff;}
.dl-card+.dl-card{margin-top:1.25rem;}
#inject{scroll-margin-top:1rem;}
.dl-chip.soon{color:#fcd34d;background:rgba(245,158,11,.12);border-color:rgba(245,158,11,.3);}
.dl-btn-off{background:rgba(51,65,85,.35);color:#94a3b8;border:1px dashed rgba(148,163,184,.4);cursor:not-allowed;}
.dl-sum{margin-top:1.25rem;border:1px solid rgba(51,65,85,.6);border-radius:1rem;background:rgba(15,23,42,.45);padding:.9rem 1rem;}
.dl-sum-head{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;margin-bottom:.6rem;}
.dl-sum-label{font-size:.72rem;font-weight:700;letter-spacing:.06em;color:#e2e8f0;}
.dl-sum-scope{font-size:.66rem;font-weight:600;color:#cbd5e1;background:rgba(148,163,184,.1);border:1px solid rgba(148,163,184,.22);border-radius:999px;padding:.12rem .55rem;}
.dl-sum-body{min-height:3.95rem;display:flex;flex-direction:column;justify-content:center;gap:.55rem;}
.dl-sum-meta,.dl-sum-msg{font-size:.78rem;color:#94a3b8;line-height:1.5;overflow-wrap:anywhere;}
.dl-sum-meta a,.dl-sum-msg a{color:#c4b5fd;font-weight:600;}
.dl-sum-file{color:#cbd5e1;}
.dl-sum-row{display:flex;flex-direction:column;gap:.5rem;}
.dl-hash{flex:1;min-width:0;font-size:.74rem;line-height:1.55;color:#e9d5ff;background:rgba(2,6,23,.55);border:1px solid rgba(51,65,85,.7);border-radius:.6rem;padding:.45rem .65rem;word-break:break-all;-webkit-user-select:all;user-select:all;}
.dl-copy{align-self:flex-start;flex-shrink:0;min-width:6rem;font-size:.75rem;font-weight:600;color:#e9d5ff;background:rgba(168,85,247,.16);border:1px solid rgba(168,85,247,.38);border-radius:.6rem;padding:.45rem .8rem;white-space:nowrap;transition:background .15s,color .15s,border-color .15s;}
.dl-copy:hover{background:rgba(168,85,247,.3);color:#fff;}
.dl-copy:focus-visible{outline:2px solid #c4b5fd;outline-offset:2px;}
.dl-copy.done{color:#6ee7b7;background:rgba(16,185,129,.12);border-color:rgba(16,185,129,.35);}
.dl-copy.failed{color:#fca5a5;background:rgba(239,68,68,.1);border-color:rgba(239,68,68,.35);}
@media(min-width:560px){.dl-sum-row{flex-direction:row;align-items:center;}.dl-copy{align-self:auto;}}
.dl-skel{height:2.2rem;border-radius:.6rem;background:linear-gradient(90deg,rgba(51,65,85,.3) 25%,rgba(71,85,105,.5) 50%,rgba(51,65,85,.3) 75%);background-size:200% 100%;animation:dl-shimmer 1.4s linear infinite;}
@keyframes dl-shimmer{from{background-position:100% 0;}to{background-position:-100% 0;}}
@media(prefers-reduced-motion:reduce){.dl-skel{animation:none;}}
.dl-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
`;
