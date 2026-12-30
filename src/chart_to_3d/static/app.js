var Nd=new Set(["value","checked","disabled","hidden","selected"]),Nc=i=>i.flat(3).filter(t=>t!=null&&t!==!1);function S(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t)){if(Nd.has(s)){r!=null&&(n[s]=r);continue}r==null||r===!1||(s==="class"?n.className=r:s==="style"?Object.assign(n.style,r):s==="data"?Object.assign(n.dataset,r):s.startsWith("on")?n.addEventListener(s.slice(2),r):n.setAttribute(s,r===!0?"":r))}return n.append(...Nc(e)),n}var Od="http://www.w3.org/2000/svg";function Kt(i,t={},...e){let n=document.createElementNS(Od,i);for(let[s,r]of Object.entries(t))r!=null&&r!==!1&&n.setAttribute(s,r);return n.append(...Nc(e)),n}function pr(i,t,...e){let[n,s,r,a]=t;return Kt("svg",{viewBox:`${n} ${s} ${r-n} ${a-s}`},Kt("image",{href:i.src,x:i.x,y:i.y,width:i.width,height:i.height}),...e)}var sn=i=>getComputedStyle(document.documentElement).getPropertyValue(i).trim(),Ue=(i,t,e)=>i===1?t:e,mr=i=>!!i.target.matches?.("input, select, textarea")||!!document.querySelector("dialog[open]");var kd=`
<symbol id="i-palette" viewBox="0 0 24 24"><path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /></symbol>
<symbol id="i-folder-open" viewBox="0 0 24 24"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" /></symbol>
<symbol id="i-crop" viewBox="0 0 24 24"><path d="M6 2v14a2 2 0 0 0 2 2h14" /><path d="M18 22V8a2 2 0 0 0-2-2H2" /></symbol>
<symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></symbol>
<symbol id="i-eye-off" viewBox="0 0 24 24"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" /></symbol>
<symbol id="i-pencil" viewBox="0 0 24 24"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /><path d="m15 5 4 4" /></symbol>
<symbol id="i-undo-2" viewBox="0 0 24 24"><path d="M9 14 4 9l5-5" /><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" /></symbol>
<symbol id="i-trash-2" viewBox="0 0 24 24"><path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></symbol>
<symbol id="i-rotate-3d" viewBox="0 0 24 24"><path d="m15.194 13.707 3.814 1.86-1.86 3.814" /><path d="M16.472 7.528A5 10 0 1 0 13 21.798" /><path d="M21.798 11A10 5 0 1 0 19 15.57" /></symbol>
<symbol id="i-locate-fixed" viewBox="0 0 24 24"><line x1="2" x2="5" y1="12" y2="12" /><line x1="19" x2="22" y1="12" y2="12" /><line x1="12" x2="12" y1="2" y2="5" /><line x1="12" x2="12" y1="19" y2="22" /><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="3" /></symbol>
<symbol id="i-box" viewBox="0 0 24 24"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></symbol>
<symbol id="i-spline" viewBox="0 0 24 24"><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><path d="M5 17A12 12 0 0 1 17 5" /></symbol>
<symbol id="i-triangle-alert" viewBox="0 0 24 24"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5" /></symbol>
<symbol id="i-circle-dashed" viewBox="0 0 24 24"><path d="M10.1 2.182a10 10 0 0 1 3.8 0" /><path d="M13.9 21.818a10 10 0 0 1-3.8 0" /><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7" /><path d="M2.182 13.9a10 10 0 0 1 0-3.8" /><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69" /><path d="M21.818 10.1a10 10 0 0 1 0 3.8" /><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" /><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7" /></symbol>
<symbol id="i-ban" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M4.929 4.929 19.07 19.071" /></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></symbol>
<symbol id="i-chevron-left" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" /></symbol>
<symbol id="i-chevron-right" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></symbol>
<symbol id="i-chevron-up" viewBox="0 0 24 24"><path d="m18 15-6-6-6 6" /></symbol>
<symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></symbol>
<symbol id="i-download" viewBox="0 0 24 24"><path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M5 12h14" /><path d="M12 5v14" /></symbol>
<symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14" /></symbol>
<symbol id="i-move-horizontal" viewBox="0 0 24 24"><path d="m18 8 4 4-4 4" /><path d="M2 12h20" /><path d="m6 8-4 4 4 4" /></symbol>
<symbol id="i-move-vertical" viewBox="0 0 24 24"><path d="M12 2v20" /><path d="m8 18 4 4 4-4" /><path d="m8 6 4-4 4 4" /></symbol>
<symbol id="i-keyboard" viewBox="0 0 24 24"><path d="M10 8h.01" /><path d="M12 12h.01" /><path d="M14 8h.01" /><path d="M16 12h.01" /><path d="M18 8h.01" /><path d="M6 8h.01" /><path d="M7 16h10" /><path d="M8 12h.01" /><rect width="20" height="16" x="2" y="4" rx="2" /></symbol>
<symbol id="i-rotate-ccw" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></symbol>
<symbol id="i-crosshair" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><line x1="22" x2="18" y1="12" y2="12" /><line x1="6" x2="2" y1="12" y2="12" /><line x1="12" x2="12" y1="6" y2="2" /><line x1="12" x2="12" y1="22" y2="18" /></symbol>
<symbol id="i-grid-3x3" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" /><path d="M9 3v18" /><path d="M15 3v18" /></symbol>
<symbol id="i-chart-line" viewBox="0 0 24 24"><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="m19 9-5 5-4-4-3 3" /></symbol>
<symbol id="i-chart-column" viewBox="0 0 24 24"><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></symbol>
<symbol id="i-image" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></symbol>
<symbol id="i-layers-2" viewBox="0 0 24 24"><path d="M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z" /><path d="m20 14.285 1.5.845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74l1.5-.845" /></symbol>
<symbol id="i-chart-bar-stacked" viewBox="0 0 24 24"><path d="M11 13v4" /><path d="M15 5v4" /><path d="M3 3v16a2 2 0 0 0 2 2h16" /><rect x="7" y="13" width="9" height="4" rx="1" /><rect x="7" y="5" width="12" height="4" rx="1" /></symbol>
<symbol id="i-list" viewBox="0 0 24 24"><path d="M3 5h.01" /><path d="M3 12h.01" /><path d="M3 19h.01" /><path d="M8 5h13" /><path d="M8 12h13" /><path d="M8 19h13" /></symbol>
<symbol id="i-scan-search" viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><circle cx="12" cy="12" r="3" /><path d="m16 16-1.9-1.9" /></symbol>
`,Oc="http://www.w3.org/2000/svg";function gr(){if(document.getElementById("icon-sheet"))return;let i=document.createElement("div");i.innerHTML=`<svg id="icon-sheet" width="0" height="0" style="position:absolute" aria-hidden="true">${kd}</svg>`,document.body.append(i.firstChild)}function Nt(i,t=""){let e=document.createElementNS(Oc,"svg"),n=document.createElementNS(Oc,"use");return e.setAttribute("class",`icon ${t}`.trim()),e.setAttribute("aria-hidden","true"),n.setAttribute("href",`#i-${i}`),e.append(n),e}var kc=/^#[0-9a-f]{6}$/i,Ki=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);function Fc(i,t){let e=i.length-1,n=Math.min(1,Math.max(0,t))*e,s=Math.min(e-1,Math.floor(n)),r=n-s;return i[s].map((a,o)=>a+(i[s+1][o]-a)*r)}function Mi(i){if(i.kind==="matrix")return i.ramp.length>1&&i.ramp.every(e=>kc.test(e));let t=i.kind==="lines"?i.rows.length:i.cols.length;return i.colors.length===t&&i.colors.every(e=>kc.test(e))}function Qa(i,t,e,n){if(e!=="chart"||!Mi(i))return(r,a,o)=>Fc(n,o/t.H);if(i.kind==="matrix"){let r=i.ramp.map(Ki),{lo:a,hi:o}=t.range,[l,c]=i.rampEnds;return(d,f,u)=>Fc(r,(a+u/t.H*(o-a)-l)/(c-l||1))}let s=i.colors.map(Ki);return i.kind==="lines"?r=>s[r]:(r,a)=>s[a]}var Vc=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4;function Fd(i){let[t,e,n]=i.map(Vc),s=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),r=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),a=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);return[.2104542553*s+.793617785*r-.0040720468*a,1.9779984951*s-2.428592205*r+.4505937099*a,.0259040371*s+.7827717662*r-.808675766*a]}var Bc=(i,t)=>{let[e,n]=[i,t].map(Fd);return Math.hypot(...e.map((s,r)=>s-n[r]))},xr=i=>{let[t,e,n]=i.map(Vc);return(.2126*t+.7152*e+.0722*n+.05)/.05},Bd=.06,to=1.8,zd=1.2,zc=i=>{let t=i.map(e=>`“${e}”`);return t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} e ${t.at(-1)}`};function Hc(i){if(!Mi(i))return[];if(i.kind==="matrix"){let o=i.ramp.map(Ki),l=Math.ceil(o.length/3),c=[];return o.some((d,f)=>o.some((u,p)=>p-f>=l&&Bc(d,u)<.05))&&c.push("A escala de cores deste gráfico usa cores parecidas para valores diferentes."),o.some(d=>xr(d)<zd)&&c.push("As cores mais escuras deste gráfico quase somem no fundo preto."),c}let t=(i.kind==="lines"?i.rows:i.cols).map((o,l)=>o||`${i.kind==="lines"?"curva":"série"} ${l+1}`),e=i.colors.map(Ki),n=[],s=e.map((o,l)=>e.some((c,d)=>d!==l&&Bc(o,c)<Bd)),r=t.filter((o,l)=>s[l]),a=t.filter((o,l)=>xr(e[l])<to);return r.length>4?n.push(`${r.length} ${i.kind==="lines"?"curvas":"séries"} têm cores parecidas e podem confundir.`):r.length&&n.push(`${zc(r)} têm cores parecidas e podem confundir.`),a.length&&n.push(a.length>4?`${a.length} cores quase somem no fundo preto.`:`${zc(a)} ${a.length>1?"quase somem":"quase some"} no fundo preto.`),n}var Ji=(i,t)=>i.toLocaleString("pt-BR",t);function ji(i,t){let e=i.values.flat().filter(r=>r.v!=null),n=e.filter(r=>r.source==="printed");if(n.length>e.length/2)return Math.max(0,...n.map(r=>(String(+r.v.toFixed(6)).split(".")[1]||"").length));let s=Math.max(0,Math.ceil(-Math.log10((t.hi-t.lo)*.015)));return i.unit==="%"?Math.max(1,s):s}function Si(i,t,e){return t.v==null?"sem valor":Ln(i,t,e)+i.unit}function Ln(i,t,e){if(t.edited)return Ji(t.v,{maximumFractionDigits:6});if(i.log)return Ji(t.v,{maximumSignificantDigits:3});let n=+t.v.toFixed(e);return Ji(n===0?0:n,{minimumFractionDigits:e,maximumFractionDigits:e})}var $e=(i,t=1)=>Ji(+i.toFixed(Math.max(0,3-Math.floor(Math.log10(t||1)))),{useGrouping:!1,maximumFractionDigits:6}),_r=(i,t)=>(i.log?Ji(t,{maximumSignificantDigits:3}):Ji(+t.toPrecision(12),{maximumFractionDigits:6}))+i.unit;function wi(i,t=!1){let e=i.trim().replace(/%$/,"").replace(/^\u2212/,"-");return e?(e.includes(",")?e=e.replace(/\.(?=\d{3}(\D|$))/g,"").replace(",","."):t&&/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(e)&&(e=e.replace(/\./g,"")),/^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(e)?Number(e):NaN):NaN}var Vd={name_ocr:i=>`O nome d${{bars:"a barra",matrix:"a célula",lines:"a curva"}[i.kind]} foi lido com pouca certeza.`,number_ocr:()=>"O número foi lido com pouca certeza.",irregular_ticks:()=>"As marcas do eixo não são regulares.",edge_hidden:()=>"A borda da barra está encoberta.",tiny_bar:()=>"A barra tem menos de 3 pixels de altura na imagem.",legend_color:()=>"A cor é diferente da cor da legenda.",scale_color:()=>"A cor está longe da escala.",axis_vs_printed:()=>"O número escrito e o eixo não batem.",color_vs_printed:()=>"O número escrito e a cor não batem.",same_color:()=>"Duas curvas da mesma cor se cruzam."};function Hd(i,t,e){let n=i.x[t][e],s=i.values[t][e].v;if(s==null)return"";let r="",a=1/0;return i.rows.forEach((o,l)=>{if(l===t)return;let c=i.x[l],d=c.reduce((u,p,g)=>Math.abs(p-n)<Math.abs(c[u]-n)?g:u,0),f=i.values[l][d]?.v;f!=null&&Math.abs(f-s)<a&&(a=Math.abs(f-s),r=o)}),r}function vr(i,t,e){return i.values[t][e].doubts.map(s=>{if(s!=="curve_hidden")return Vd[s](i);let r=Hd(i,t,e),a=r?`pela curva “${r}”`:"por outra curva";if(i.markers[t])return`O ponto está coberto ${a}.`;let[o,l]=Dn(i,t,e),c=i.x[t].at(-1)-i.x[t][0];return`A curva está coberta ${a} de ${$e(i.x[t][o],c)} a ${$e(i.x[t][l],c)}.`}).join(" ")}function Dn(i,t,e){if(i.kind!=="lines"||i.markers[t]||!i.values[t][e].doubts.length)return[e,e];let n=e,s=e;for(;n>0&&i.values[t][n-1].doubts.length;)n--;for(;s<i.values[t].length-1&&i.values[t][s+1].doubts.length;)s++;return[n,s]}function yr(i,t,e){let n=i.values[t][e];return Gd(i,t,n)+(n.accepted?.length?", aceito sem conferir":"")}function Gd(i,t,e){return e.edited?"editado à mão":e.source==="manual"?"marcado à mão":e.source==="printed"?"número escrito na imagem":e.source==="color"?"cor da célula":i.kind!=="lines"?"eixo":i.markers[t]?"marcador da curva":"medida da curva"}function Ei(i){let t=[];return i.values.forEach((e,n)=>e.forEach((s,r)=>{s.doubts.length&&Dn(i,n,r)[0]===r&&t.push([n,r])})),t}function si(i,t,e){return i.kind==="lines"?`${i.rows[t]||"curva sem nome"}, x = ${$e(i.x[t][e],i.x[t].at(-1)-i.x[t][0])}`:[i.rows[t],i.cols[e]].filter(Boolean).join(", ")||"sem nome"}function je(i){let t=i.kind==="lines";return{kind:i.kind,title:i.title,rows:t?i.curves.map(e=>e.name):i.rows,cols:t?[]:i.cols,colors:t?i.curves.map(e=>e.color):i.colors,values:t?i.curves.map(e=>e.points.map(n=>n.y)):i.values,x:t?i.curves.map(e=>e.points.map(n=>n.x)):null,markers:t?i.curves.map(e=>e.markers):[],unit:i.y_axis.suffix||"",log:!!i.y_axis.log,xLog:!!i.x_axis?.log,xTicks:i.x_axis?.ticks||[],axisLow:i.y_axis.lo,ramp:i.ramp||[],rampEnds:[i.y_axis.lo,i.y_axis.hi]}}function Mr(i,t,e){return i.solo&&i.solo[0]===t?i.solo[1]===e:i.solo?!0:!(t==="r"?i.rows:i.cols).includes(e)}function Un(i,t,e,n){return i.values[e]?.[n]?.v==null||!Mr(t,"r",e)?!1:i.kind==="lines"?!0:Mr(t,"c",n)&&!t.cells.some(s=>s[0]===e&&s[1]===n)}function Ns(i){let t=i.values.map(e=>{let n=e.filter(s=>s.v!=null&&(!i.log||s.v>0)).map(s=>i.log?Math.log(s.v):s.v);return n.reduce((s,r)=>s+r,0)/(n.length||1)});return t.map((e,n)=>n).sort((e,n)=>t[n]-t[e]||e-n)}function Wd(i){let t=10**Math.floor(Math.log10(i)),e=i/t;return(e<=1?1:e<=2?2:e<=5?5:10)*t}function Os(i){let t=i.values.flat().map(d=>d.v).filter(d=>d!=null&&Number.isFinite(d)&&(!i.log||d>0));if(i.log&&t.length){let d=10**Math.floor(Math.log10(Math.min(...t))+1e-9),f=10**Math.ceil(Math.log10(Math.max(...t))-1e-9);f<=d&&(f=d*10);let u=[];for(let p=d;p<=f*1.001;p*=10)u.push(+p.toPrecision(6));return{lo:d,hi:f,log:!0,ticks:u}}let e=Math.min(0,...t),n=Math.max(0,...t);i.kind==="lines"&&t.length&&Math.min(...t)>0&&i.axisLow>0&&(e=Math.min(...t)),e<0&&e>-.01*n&&(e=0),n-e<1e-9&&(n=e+1);let s=Wd((n-e)/6),r=s/2,a=.04*(n-e),o=n>0?Math.ceil((n+a)/r-1e-9)*r:0,l=e===0?0:e<0?Math.floor((e-a)/r+1e-9)*r:Math.floor(e/s+1e-9)*s,c=[];for(let d=Math.ceil(l/s-1e-9);d*s<=o+1e-9*s;d++)c.push(+(d*s).toPrecision(12));return{lo:l,hi:o,log:!1,ticks:c}}var br=i=>i.length>13?i.slice(0,12).trimEnd()+"…":i;function ks(i){return i.map(t=>t!==br(t)&&i.some(n=>n!==t&&br(n)===br(t))?t.slice(0,5).trimEnd()+"…"+t.slice(-7).trimStart():br(t))}function Xd(i){let t=i.x.flat().filter(s=>!i.xLog||s>0),e=Math.min(...t),n=Math.max(...t);return n>e||(e-=.5,n+=.5),[e,n]}function Gc(i,t=null){let e=i.kind==="lines",n=i.kind==="matrix",s=Os(i),r=t&&t.length===i.rows.length&&[...t].sort((v,b)=>v-b).every((v,b)=>v===b),a=e?r?t:Ns(i):null,o,l,c,d,f,u=null,p=[];if(e){u=Xd(i);let v=(u[1]-u[0])*1e-6;p=i.xTicks.filter(b=>b>=u[0]-v&&b<=u[1]+v&&(!i.xLog||b>0)),p.length<2&&(p=u),o=p,l=a.map(b=>i.rows[b]),f=13,c=1.25,d=Math.min(1.6,Math.max(.9,9/l.length))}else o=n?i.cols:i.rows,l=n?i.rows:i.cols,c=Math.min(1.25,24/o.length),d=n?Math.min(1.05,20/l.length):1.5,f=o.length*c;let g=l.length*d,x=Math.min(8,Math.max(4.6,Math.max(f,g)*.44)),m=v=>s.log?Math.log(Math.max(v,s.lo)/s.lo)/Math.log(s.hi/s.lo):(v-s.lo)/(s.hi-s.lo),h=v=>m(v)*x,_=v=>((i.xLog?Math.log(v/u[0])/Math.log(u[1]/u[0]):(v-u[0])/(u[1]-u[0]))-.5)*(f-1),w=v=>e?_(p[v]):(v-(o.length-1)/2)*c,y=v=>((e?a.indexOf(v):v)-(l.length-1)/2)*d,U=(v,b)=>e?[_(i.x[v][b]),y(v)]:n?[w(b),y(v)]:[w(v),y(b)],P=s.log?0:h(Math.min(Math.max(0,s.lo),s.hi)),T=[];if(s.log)for(let v=s.lo;v<s.hi*.99;v*=10)for(let b=2;b<10;b++)T.push(h(v*b));return{view:i,range:s,order:a,X:o,Z:l,xTicks:p,dom:u,SX:c,SZ:d,W:f,D:g,H:x,frac:m,hy:h,lx:_,px:w,pz:y,pos:U,zero:P,minor:T,floor:e?-.12:0,side:I()};function I(){let v=(G,N)=>{let X=i.values[G]?.[N]?.v;return X==null?0:h(X)},b=G=>G.reduce((N,X)=>N+X,0)/(G.length||1),L;e?L=[0,1].map(G=>Math.max(...i.values.map((N,X)=>b(N.flatMap((K,dt)=>K.v!=null&&_(i.x[X][dt])>0==!!G?[h(K.v)]:[]))))):L=o.map((G,N)=>Math.max(...l.map((X,K)=>n?v(K,N):v(N,K))));let $=Math.floor(L.length/2);return $&&b(L.slice(0,$))>1.25*b(L.slice(-$))?1:-1}}function Wc(i,t){let{view:e,hy:n,pos:s,zero:r,SX:a,SZ:o}=i,l=e.kind==="matrix",c=[],d=a*(l?.656:.672),f=o*(l?.667:.64);return e.values.forEach((u,p)=>u.forEach((g,x)=>{if(!Un(e,t,p,x))return;let[m,h]=s(p,x),_=n(g.v),w=Math.min(r,_),y=Math.max(r,_);y-w<.025&&(_<r?w=y-.025:y=w+.025),c.push({r:p,c:x,x:m,z:h,y0:w,y1:y,w:d,d:f,doubt:g.doubts.length>0})})),c}function Xc(i,t){let{view:e,hy:n,px:s,pz:r,SX:a,SZ:o}=i,l=e.rows.length,c=e.cols.length,d=l*c>400?4:10,f=.27*Math.min(a,o),u=.014,p=(T,I)=>T>=0&&I>=0&&T<l&&I<c&&Un(e,t,T,I),g=(T,I)=>n(e.values[T][I].v),x=[],m=[],h=[],_=[],w=[],y=(T,I,v,b,L,$)=>{let G=x.length/3;for(let N=0;N<=d;N++)for(let X=0;X<=d;X++)x.push(T+(I-T)*X/d,L(X/d,N/d),v+(b-v)*N/d);for(let N=0;N<d;N++)for(let X=0;X<d;X++){let K=G+N*(d+1)+X;m.push(K,K+d+1,K+1,K+1,K+d+1,K+d+2)}w.push({cells:$,first:G,count:(d+1)**2})},U=(T,I,v,b)=>h.push(s(I),g(T,I)+u,r(T),s(b),g(v,b)+u,r(v)),P=(T,I)=>p(T,I)&&p(T,I+1)&&p(T+1,I)&&p(T+1,I+1);for(let T=0;T<l;T++)for(let I=0;I<c;I++){if(!p(T,I))continue;let v=g(T,I),b=p(T,I+1),L=p(T+1,I);_.push(s(I),v+u,r(T)),b&&U(T,I,T,I+1),L&&U(T,I,T+1,I);let $=b&&g(T,I+1),G=L&&g(T+1,I);if(P(T,I)){let N=g(T+1,I+1);y(s(I),s(I+1),r(T),r(T+1),(X,K)=>(v*(1-X)+$*X)*(1-K)+(G*(1-X)+N*X)*K,[[T,I],[T,I+1],[T+1,I],[T+1,I+1]])}b&&!P(T,I)&&!P(T-1,I)&&y(s(I),s(I+1),r(T)-f,r(T)+f,N=>v*(1-N)+$*N,[[T,I],[T,I+1]]),L&&!P(T,I)&&!P(T,I-1)&&y(s(I)-f,s(I)+f,r(T),r(T+1),(N,X)=>v*(1-X)+G*X,[[T,I],[T+1,I]]),!b&&!L&&!p(T,I-1)&&!p(T-1,I)&&y(s(I)-f,s(I)+f,r(T)-f,r(T)+f,()=>v,[[T,I]])}return{positions:x,indices:m,net:h,dots:_,patches:w}}function $c(i,t,e){let{view:n,hy:s,lx:r,pz:a}=i,o=[],l=null;return n.values[e].forEach((c,d)=>{if(!Un(n,t,e,d)){l=null;return}l||o.push(l=[]),l.push({x:r(n.x[e][d]),y:s(c.v),doubt:c.doubts.length>0,i:d})}),{r:e,z:a(e),runs:o}}function qc(i,t,e,n){let s=1;for(;s<i&&t[0]*s<e+4&&t[1]*s<n;)s++;return s}function Yc(i,t,{title:e,ramp:n,ticks:s,log:r,note:a}){let o=document.createElement("canvas"),l=o.getContext("2d");o.width=i.width,o.height=i.height,l.drawImage(i,0,0),l.scale(t,t);let c=o.width/t,d=o.height/t,f=Math.min(224,d-120),u=c-32,p=d-40-f,g=(h,_)=>{l.font=`${_?700:400} ${h}px B612, "Segoe UI", sans-serif`};l.fillStyle="#eef3f7",g(13,!0);let x=e;for(;x.length>4&&l.measureText(x).width>c-40;)x=`${x.slice(0,-2).trimEnd()}…`;l.fillText(x,20,28),l.fillStyle="#a3afbc",g(11),a&&l.fillText(a,20,46);let m=l.createLinearGradient(0,p+f,0,p);n.forEach((h,_)=>m.addColorStop(_/16,`rgb(${h.map(w=>Math.round(w*255))})`)),l.fillStyle=m,l.fillRect(u,p,12,f),l.fillStyle="#a3afbc",l.textAlign="right";for(let[h,_]of s)l.fillText(_,u-6,p+f-h*f+4);return r&&l.fillText("escala log",c-20,p-14),new Promise((h,_)=>o.toBlob(w=>w?h(w):_(new Error("no image")),"image/png"))}var Gi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$d=0,Zc=1,qd=2;var au=1,Yd=2,Wn=3,mi=0,Ve=1,yn=2,fi=0,_s=1,Kc=2,Jc=3,jc=4,Zd=5,Di=100,Kd=101,Jd=102,jd=103,Qd=104,tf=200,ef=201,nf=202,sf=203,No=204,Oo=205,rf=206,af=207,of=208,lf=209,cf=210,hf=211,uf=212,df=213,ff=214,ko=0,Fo=1,Bo=2,gi=3,zo=4,Vo=5,Ho=6,Go=7,ou=0,pf=1,mf=2,pi=0,gf=1,xf=2,_f=3,vf=4,yf=5,bf=6,Mf=7;var lu=300,Ms=301,Ss=302,Wo=303,Xo=304,La=306,$o=1e3,Ni=1001,qo=1002,Sn=1003,Sf=1004;var Sr=1005;var On=1006,eo=1007;var Oi=1008;var Zn=1009,cu=1010,hu=1011,Qs=1012,ac=1013,ki=1014,Xn=1015,lr=1016,oc=1017,lc=1018,ws=1020,uu=35902,du=1021,fu=1022,Mn=1023,pu=1024,mu=1025,vs=1026,Es=1027,gu=1028,cc=1029,xu=1030,hc=1031;var uc=1033,Qr=33776,ta=33777,ea=33778,na=33779,Yo=35840,Zo=35841,Ko=35842,Jo=35843,jo=36196,Qo=37492,tl=37496,el=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ia=36492,ml=36494,gl=36495,_u=36283,xl=36284,_l=36285,vl=36286;var sa=2300,yl=2301,no=2302,Qc=2400,th=2401,eh=2402;var wf=3200,Ef=3201;var Tf=0,Af=1,ui="",Ze="srgb",Cs="srgb-linear",Da="linear",ve="srgb";var Qi=7680;var nh=519,Cf=512,Rf=513,Pf=514,vu=515,If=516,Lf=517,Df=518,Uf=519,bl=35044;var ih="300 es",$n=2e3,ra=2001,Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sh=1234567,Ys=Math.PI/180,tr=180/Math.PI;function qn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function dc(i,t){return(i%t+t)%t}function Nf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Of(i,t,e){return i!==t?(e-i)/(t-i):0}function Zs(i,t,e){return(1-e)*i+e*t}function kf(i,t,e,n){return Zs(i,t,1-Math.exp(-e*n))}function Ff(i,t=1){return t-Math.abs(dc(i,t*2)-t)}function Bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hf(i,t){return i+Math.random()*(t-i)}function Gf(i){return i*(.5-Math.random())}function Wf(i){i!==void 0&&(sh=i);let t=sh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xf(i){return i*Ys}function $f(i){return i*tr}function qf(i){return(i&i-1)===0&&i!==0}function Yf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),d=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*d,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*d,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*d,o*c);break;case"XZX":i.set(o*d,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yu={DEG2RAD:Ys,RAD2DEG:tr,generateUUID:qn,clamp:ze,euclideanModulo:dc,mapLinear:Nf,inverseLerp:Of,lerp:Zs,damp:kf,pingpong:Ff,smoothstep:Bf,smootherstep:zf,randInt:Vf,randFloat:Hf,randFloatSpread:Gf,seededRandom:Wf,degToRad:Xf,radToDeg:$f,isPowerOfTwo:qf,ceilPowerOfTwo:Yf,floorPowerOfTwo:Zf,setQuaternionFromProperEuler:Kf,normalize:_e,denormalize:bn},Ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],f=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],h=s[6],_=s[1],w=s[4],y=s[7],U=s[2],P=s[5],T=s[8];return r[0]=a*x+o*_+l*U,r[3]=a*m+o*w+l*P,r[6]=a*h+o*y+l*T,r[1]=c*x+d*_+f*U,r[4]=c*m+d*w+f*P,r[7]=c*h+d*y+f*T,r[2]=u*x+p*_+g*U,r[5]=u*m+p*w+g*P,r[8]=u*h+p*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=d*a-o*c,u=o*l-d*r,p=c*r-a*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-d*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(d*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(io.makeScale(t,e)),this}rotate(t){return this.premultiply(io.makeRotation(-t)),this}translate(t,e){return this.premultiply(io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},io=new ie;function bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){let i=aa("canvas");return i.style.display="block",i}var rh={};function $s(i){i in rh||(rh[i]=!0,console.warn(i))}function jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var de={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?Da:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ah=[.64,.33,.3,.6,.15,.06],oh=[.2126,.7152,.0722],lh=[.3127,.329],ch=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[Cs]:{primaries:ah,whitePoint:lh,transfer:Da,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:oh,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:ah,whitePoint:lh,transfer:ve,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:oh,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}});var ts,Ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ts===void 0&&(ts=aa("canvas")),ts.width=t.width,ts.height=t.height;let n=ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ep=0,oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(so(s[a].image)):r.push(so(s[a]))}else r=so(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function so(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var np=0,cn=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=On,a=Oi,o=Mn,l=Zn,c=i.DEFAULT_ANISOTROPY,d=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=qn(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $o:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $o:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=lu;cn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],f=l[8],u=l[1],p=l[5],g=l[9],x=l[2],m=l[6],h=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(p+1)/2,U=(h+1)/2,P=(d+u)/4,T=(f+x)/4,I=(g+m)/4;return w>y&&w>U?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=P/n,r=T/n):y>U?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=P/s,r=I/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=T/r,s=I/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(u-d)/_,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends Kn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new oa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==u||c!==p||d!==g){let m=1-o,h=l*u+c*p+d*g+f*x,_=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let U=Math.sqrt(w),P=Math.atan2(U,h*_);m=Math.sin(m*P)/U,o=Math.sin(o*P)/U}let y=o*_;if(l=l*m+u*y,c=c*m+p*y,d=d*m+g*y,f=f*m+x*y,m===1-o){let U=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=U,c*=U,d*=U,f*=U}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+d*f+l*p-c*u,t[e+1]=l*g+d*u+c*f-o*p,t[e+2]=c*g+d*p+o*u-l*f,t[e+3]=d*g-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*d*f+c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f-u*p*g;break;case"YXZ":this._x=u*d*f+c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f+u*p*g;break;case"ZXY":this._x=u*d*f-c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f-u*p*g;break;case"ZYX":this._x=u*d*f-c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f+u*p*g;break;case"YZX":this._x=u*d*f+c*p*g,this._y=c*p*f+u*d*g,this._z=c*d*g-u*p*f,this._w=c*d*f-u*p*g;break;case"XZY":this._x=u*d*f-c*p*g,this._y=c*p*f-u*d*g,this._z=c*d*g+u*p*f,this._w=c*d*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,o),f=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*d,this.y=n+l*d+o*c-r*f,this.z=s+l*f+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ro.copy(this).projectOnVector(t),this.sub(ro)}reflect(t){return this.sub(ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ro=new B,uh=new wn,Fi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),Er.subVectors(this.max,Fs),es.subVectors(t.a,Fs),ns.subVectors(t.b,Fs),is.subVectors(t.c,Fs),ri.subVectors(ns,es),ai.subVectors(is,ns),Ti.subVectors(es,is);let e=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-Ti.z,Ti.y,ri.z,0,-ri.x,ai.z,0,-ai.x,Ti.z,0,-Ti.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-Ti.y,Ti.x,0];return!ao(e,es,ns,is,Er)||(e=[1,0,0,0,1,0,0,0,1],!ao(e,es,ns,is,Er))?!1:(Tr.crossVectors(ri,ai),e=[Tr.x,Tr.y,Tr.z],ao(e,es,ns,is,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new B,new B,new B,new B,new B,new B,new B,new B],gn=new B,wr=new Fi,es=new B,ns=new B,is=new B,ri=new B,ai=new B,Ti=new B,Fs=new B,Er=new B,Tr=new B,Ai=new B;function ao(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);let o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),d=n.dot(Ai);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var ip=new Fi,Bs=new B,oo=new B,Bi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ip.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);let e=Bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(oo)),this.expandByPoint(Bs.copy(t.center).sub(oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new B,lo=new B,Ar=new B,oi=new B,co=new B,Cr=new B,ho=new B,xi=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lo.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(lo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ar),o=oi.dot(this.direction),l=-oi.dot(Ar),c=oi.lengthSq(),d=Math.abs(1-a*a),f,u,p,g;if(d>0)if(f=a*l-o,u=a*o-l,g=r*d,f>=0)if(u>=-g)if(u<=g){let x=1/d;f*=x,u*=x,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lo).addScaledVector(Ar,u),p}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){co.subVectors(e,t),Cr.subVectors(n,t),ho.crossVectors(co,Cr);let a=this.direction.dot(ho),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,t);let l=o*this.direction.dot(Cr.crossVectors(oi,Cr));if(l<0)return null;let c=o*this.direction.dot(co.cross(oi));if(c<0||l+c>a)return null;let d=-o*oi.dot(ho);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class i{constructor(t,e,n,s,r,a,o,l,c,d,f,u,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,f,u,p,g,x,m)}set(t,e,n,s,r,a,o,l,c,d,f,u,p,g,x,m){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=d,h[10]=f,h[14]=u,h[3]=p,h[7]=g,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*d,p=a*f,g=o*d,x=o*f;e[0]=l*d,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*d,p=l*f,g=c*d,x=c*f;e[0]=u+x*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*d,e[9]=-o,e[2]=p*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*d,p=l*f,g=c*d,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*d,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*d,p=a*f,g=o*d,x=o*f;e[0]=l*d,e[4]=g*c-p,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*d,e[4]=x-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=p*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*d,e[4]=-f,e[8]=c*d,e[1]=u*f+x,e[5]=a*d,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*d,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),li.crossVectors(n,rn),li.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),li.crossVectors(n,rn)),li.normalize(),Rr.crossVectors(rn,li),s[0]=li.x,s[4]=Rr.x,s[8]=rn.x,s[1]=li.y,s[5]=Rr.y,s[9]=rn.y,s[2]=li.z,s[6]=Rr.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],f=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],h=n[14],_=n[3],w=n[7],y=n[11],U=n[15],P=s[0],T=s[4],I=s[8],v=s[12],b=s[1],L=s[5],$=s[9],G=s[13],N=s[2],X=s[6],K=s[10],dt=s[14],Q=s[3],xt=s[7],gt=s[11],It=s[15];return r[0]=a*P+o*b+l*N+c*Q,r[4]=a*T+o*L+l*X+c*xt,r[8]=a*I+o*$+l*K+c*gt,r[12]=a*v+o*G+l*dt+c*It,r[1]=d*P+f*b+u*N+p*Q,r[5]=d*T+f*L+u*X+p*xt,r[9]=d*I+f*$+u*K+p*gt,r[13]=d*v+f*G+u*dt+p*It,r[2]=g*P+x*b+m*N+h*Q,r[6]=g*T+x*L+m*X+h*xt,r[10]=g*I+x*$+m*K+h*gt,r[14]=g*v+x*G+m*dt+h*It,r[3]=_*P+w*b+y*N+U*Q,r[7]=_*T+w*L+y*X+U*xt,r[11]=_*I+w*$+y*K+U*gt,r[15]=_*v+w*G+y*dt+U*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],f=t[6],u=t[10],p=t[14],g=t[3],x=t[7],m=t[11],h=t[15];return g*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*p-n*l*p)+x*(+e*l*p-e*c*u+r*a*u-s*a*p+s*c*d-r*l*d)+m*(+e*c*f-e*o*p-r*a*f+n*a*p+r*o*d-n*c*d)+h*(-s*o*d-e*l*f+e*o*u+s*a*f-n*a*u+n*l*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],f=t[9],u=t[10],p=t[11],g=t[12],x=t[13],m=t[14],h=t[15],_=f*m*c-x*u*c+x*l*p-o*m*p-f*l*h+o*u*h,w=g*u*c-d*m*c-g*l*p+a*m*p+d*l*h-a*u*h,y=d*x*c-g*f*c+g*o*p-a*x*p-d*o*h+a*f*h,U=g*f*l-d*x*l-g*o*u+a*x*u+d*o*m-a*f*m,P=e*_+n*w+s*y+r*U;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/P;return t[0]=_*T,t[1]=(x*u*r-f*m*r-x*s*p+n*m*p+f*s*h-n*u*h)*T,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*h+n*l*h)*T,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*p-n*l*p)*T,t[4]=w*T,t[5]=(d*m*r-g*u*r+g*s*p-e*m*p-d*s*h+e*u*h)*T,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*h-e*l*h)*T,t[7]=(a*u*r-d*l*r+d*s*c-e*u*c-a*s*p+e*l*p)*T,t[8]=y*T,t[9]=(g*f*r-d*x*r-g*n*p+e*x*p+d*n*h-e*f*h)*T,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*h+e*o*h)*T,t[11]=(d*o*r-a*f*r-d*n*c+e*f*c+a*n*p-e*o*p)*T,t[12]=U*T,t[13]=(d*x*s-g*f*s+g*n*u-e*x*u-d*n*m+e*f*m)*T,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*T,t[15]=(a*f*s-d*o*s+d*n*l-e*f*l-a*n*u+e*o*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,f=o+o,u=r*c,p=r*d,g=r*f,x=a*d,m=a*f,h=o*f,_=l*c,w=l*d,y=l*f,U=n.x,P=n.y,T=n.z;return s[0]=(1-(x+h))*U,s[1]=(p+y)*U,s[2]=(g-w)*U,s[3]=0,s[4]=(p-y)*P,s[5]=(1-(u+h))*P,s[6]=(m+_)*P,s[7]=0,s[8]=(g+w)*T,s[9]=(m-_)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ss.set(s[0],s[1],s[2]).length(),a=ss.set(s[4],s[5],s[6]).length(),o=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);let c=1/r,d=1/a,f=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=d,xn.elements[5]*=d,xn.elements[6]*=d,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,e.setFromRotationMatrix(xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=$n){let l=this.elements,c=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,g;if(o===$n)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ra)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$n){let l=this.elements,c=1/(e-t),d=1/(n-s),f=1/(a-r),u=(e+t)*c,p=(n+s)*d,g,x;if(o===$n)g=(a+r)*f,x=-2*f;else if(o===ra)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ss=new B,xn=new Ae,sp=new B(0,0,0),rp=new B(1,1,1),li=new B,Rr=new B,rn=new B,dh=new Ae,fh=new wn,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ap=0,ph=new B,rs=new wn,Vn=new Ae,Pr=new B,zs=new B,op=new B,lp=new wn,mh=new B(1,0,0),gh=new B(0,1,0),xh=new B(0,0,1),_h={type:"added"},cp={type:"removed"},as={type:"childadded",child:null},uo={type:"childremoved",child:null},Qe=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new jn,n=new wn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ie}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(gh,t)}rotateZ(t){return this.rotateOnAxis(xh,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(gh,t)}translateZ(t){return this.translateOnAxis(xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pr.copy(t):Pr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(zs,Pr,this.up):Vn.lookAt(Pr,zs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Vn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),uo.child=t,this.dispatchEvent(uo),uo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Qe.DEFAULT_UP=new B(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new B,Hn=new B,fo=new B,Gn=new B,os=new B,ls=new B,vh=new B,po=new B,mo=new B,go=new B,xo=new Re,_o=new Re,vo=new Re,di=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),Hn.subVectors(n,e),fo.subVectors(t,e);let a=_n.dot(_n),o=_n.dot(Hn),l=_n.dot(fo),c=Hn.dot(Hn),d=Hn.dot(fo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*d)*u,g=(a*d-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xo.setScalar(0),_o.setScalar(0),vo.setScalar(0),xo.fromBufferAttribute(t,e),_o.fromBufferAttribute(t,n),vo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xo,r.x),a.addScaledVector(_o,r.y),a.addScaledVector(vo,r.z),a}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),Hn.subVectors(t,e),_n.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),_n.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;os.subVectors(s,n),ls.subVectors(r,n),po.subVectors(t,n);let l=os.dot(po),c=ls.dot(po);if(l<=0&&c<=0)return e.copy(n);mo.subVectors(t,s);let d=os.dot(mo),f=ls.dot(mo);if(d>=0&&f<=d)return e.copy(s);let u=l*f-d*c;if(u<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(os,a);go.subVectors(t,r);let p=os.dot(go),g=ls.dot(go);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ls,o);let m=d*g-p*f;if(m<=0&&f-d>=0&&p-g>=0)return vh.subVectors(r,s),o=(f-d)/(f-d+(p-g)),e.copy(s).addScaledVector(vh,o);let h=1/(m+x+u);return a=x*h,o=u*h,e.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function yo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=dc(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yo(a,r,t+1/3),this.g=yo(a,r,t),this.b=yo(a,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=Mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return de.fromWorkingColorSpace(Ge.copy(this),t),Math.round(ze(Ge.r*255,0,255))*65536+Math.round(ze(Ge.g*255,0,255))*256+Math.round(ze(Ge.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=d<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Ze){de.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Ir);let n=Zs(ci.h,Ir.h,e),s=Zs(ci.s,Ir.s,e),r=Zs(ci.l,Ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new ue;ue.NAMES=Mu;var hp=0,Qn=class extends Kn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=qn(),this.name="",this.blending=_s,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=Oo,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==No&&(n.blendSrc=this.blendSrc),this.blendDst!==Oo&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fn=class extends Qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new B,Lr=new Ot,ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bl,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bl&&(t.usage=this.usage),t}};var ca=class extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ha=class extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var De=class extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},up=0,dn=new Ae,bo=new Qe,cs=new B,an=new Fi,Vs=new Fi,Be=new B,Ke=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?ha:ca)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return bo.lookAt(t),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(an.min,Vs.min),an.expandByPoint(Be),Be.addVectors(an.max,Vs.max),an.expandByPoint(Be)):(an.expandByPoint(Vs.min),an.expandByPoint(Vs.max))}an.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Be.fromBufferAttribute(o,c),l&&(cs.fromBufferAttribute(t,c),Be.add(cs)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new B,l[I]=new B;let c=new B,d=new B,f=new B,u=new Ot,p=new Ot,g=new Ot,x=new B,m=new B;function h(I,v,b){c.fromBufferAttribute(n,I),d.fromBufferAttribute(n,v),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,I),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,b),d.sub(c),f.sub(c),p.sub(u),g.sub(u);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(L),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(L),o[I].add(x),o[v].add(x),o[b].add(x),l[I].add(m),l[v].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,v=_.length;I<v;++I){let b=_[I],L=b.start,$=b.count;for(let G=L,N=L+$;G<N;G+=3)h(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let w=new B,y=new B,U=new B,P=new B;function T(I){U.fromBufferAttribute(s,I),P.copy(U);let v=o[I];w.copy(v),w.sub(U.multiplyScalar(U.dot(v))).normalize(),y.crossVectors(P,v);let L=y.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,L)}for(let I=0,v=_.length;I<v;++I){let b=_[I],L=b.start,$=b.count;for(let G=L,N=L+$;G<N;G+=3)T(t.getX(G+0)),T(t.getX(G+1)),T(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,d=new B,f=new B;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,f=o.normalized,u=new c.constructor(l.length*d),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*d;for(let h=0;h<d;h++)u[g++]=c[p++]}return new ln(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,f=c.length;d<f;d++){let u=c[d],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],f=r[c];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yh=new Ae,Ci=new xi,Dr=new Bi,bh=new B,Ur=new B,Nr=new B,Or=new B,Mo=new B,kr=new B,Mh=new B,Fr=new B,Ne=class extends Qe{constructor(t=new Ke,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],f=r[l];d!==0&&(Mo.fromBufferAttribute(f,t),a?kr.addScaledVector(Mo,d):kr.addScaledVector(Mo.sub(e),d))}e.add(kr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Dr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Dr,bh)===null||Ci.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(yh.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],h=a[m.materialIndex],_=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,U=w;y<U;y+=3){let P=o.getX(y),T=o.getX(y+1),I=o.getX(y+2);s=Br(this,h,t,n,c,d,f,P,T,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let _=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);s=Br(this,a,t,n,c,d,f,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],h=a[m.materialIndex],_=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,U=w;y<U;y+=3){let P=y,T=y+1,I=y+2;s=Br(this,h,t,n,c,d,f,P,T,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let _=m,w=m+1,y=m+2;s=Br(this,a,t,n,c,d,f,_,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function dp(i,t,e,n,s,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===mi,o),l===null)return null;Fr.copy(o),Fr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fr);return c<e.near||c>e.far?null:{distance:c,point:Fr.clone(),object:i}}function Br(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ur),i.getVertexPosition(l,Nr),i.getVertexPosition(c,Or);let d=dp(i,t,e,n,Ur,Nr,Or,Mh);if(d){let f=new B;di.getBarycoord(Mh,Ur,Nr,Or,f),s&&(d.uv=di.getInterpolatedAttribute(s,o,l,c,f,new Ot)),r&&(d.uv1=di.getInterpolatedAttribute(r,o,l,c,f,new Ot)),a&&(d.normal=di.getInterpolatedAttribute(a,o,l,c,f,new B),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};di.getNormal(Ur,Nr,Or,u.normal),d.face=u,d.barycoord=f}return d}var nr=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2));function g(x,m,h,_,w,y,U,P,T,I,v){let b=y/T,L=U/I,$=y/2,G=U/2,N=P/2,X=T+1,K=I+1,dt=0,Q=0,xt=new B;for(let gt=0;gt<K;gt++){let It=gt*L-G;for(let $t=0;$t<X;$t++){let se=$t*b-$;xt[x]=se*_,xt[m]=It*w,xt[h]=N,c.push(xt.x,xt.y,xt.z),xt[x]=0,xt[m]=0,xt[h]=P>0?1:-1,d.push(xt.x,xt.y,xt.z),f.push($t/T),f.push(1-gt/I),dt+=1}}for(let gt=0;gt<I;gt++)for(let It=0;It<T;It++){let $t=u+It+X*gt,se=u+It+X*(gt+1),nt=u+(It+1)+X*(gt+1),mt=u+(It+1)+X*gt;l.push($t,se,mt),l.push(se,nt,mt),Q+=6}o.addGroup(p,Q,v),p+=Q,u+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function fp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Su(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var pp={clone:Ts,merge:Ye},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ua=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new B,Sh=new Ot,wh=new Ot,We=class extends ua{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,Sh,wh),e.subVectors(wh,Sh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,El=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(hs,us,t,e);s.layers=this.layers,this.add(s);let r=new We(hs,us,t,e);r.layers=this.layers,this.add(r);let a=new We(hs,us,t,e);a.layers=this.layers,this.add(a);let o=new We(hs,us,t,e);o.layers=this.layers,this.add(o);let l=new We(hs,us,t,e);l.layers=this.layers,this.add(l);let c=new We(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},da=class extends cn{constructor(t,e,n,s,r,a,o,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tl=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:On}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new nr(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:fi});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=On),new El(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},So=new B,xp=new B,_p=new ie,vn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=So.subVectors(n,e).cross(xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(So),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_p.getNormalMatrix(t),s=this.coplanarPoint(So).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new Bi,zr=new B,fa=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],f=s[6],u=s[7],p=s[8],g=s[9],x=s[10],m=s[11],h=s[12],_=s[13],w=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,m-p,y-h).normalize(),n[1].setComponents(l+r,u+c,m+p,y+h).normalize(),n[2].setComponents(l+a,u+d,m+g,y+_).normalize(),n[3].setComponents(l-a,u-d,m-g,y-_).normalize(),n[4].setComponents(l-o,u-f,m-x,y-w).normalize(),e===$n)n[5].setComponents(l+o,u+f,m+x,y+w).normalize();else if(e===ra)n[5].setComponents(o,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zr.x=s.normal.x>0?t.max.x:t.min.x,zr.y=s.normal.y>0?t.max.y:t.min.y,zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vp(i){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let d=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,d);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var pa=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,f=t/o,u=e/l,p=[],g=[],x=[],m=[];for(let h=0;h<d;h++){let _=h*u-a;for(let w=0;w<c;w++){let y=w*f-r;g.push(y,-_,0),x.push(0,0,1),m.push(w/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<o;_++){let w=_+c*h,y=_+c*(h+1),U=_+1+c*(h+1),P=_+1+c*h;p.push(w,y,P),p.push(y,U,P)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Up=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Xp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,um=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,dm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_m=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Rm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Tg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ag=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Cg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ng=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Og=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$g=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,re={alphahash_fragment:yp,alphahash_pars_fragment:bp,alphamap_fragment:Mp,alphamap_pars_fragment:Sp,alphatest_fragment:wp,alphatest_pars_fragment:Ep,aomap_fragment:Tp,aomap_pars_fragment:Ap,batching_pars_vertex:Cp,batching_vertex:Rp,begin_vertex:Pp,beginnormal_vertex:Ip,bsdfs:Lp,iridescence_fragment:Dp,bumpmap_pars_fragment:Up,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Fp,color_fragment:Bp,color_pars_fragment:zp,color_pars_vertex:Vp,color_vertex:Hp,common:Gp,cube_uv_reflection_fragment:Wp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:$p,displacementmap_vertex:qp,emissivemap_fragment:Yp,emissivemap_pars_fragment:Zp,colorspace_fragment:Kp,colorspace_pars_fragment:Jp,envmap_fragment:jp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:tm,envmap_pars_vertex:em,envmap_physical_pars_fragment:dm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:am,gradientmap_pars_fragment:om,lightmap_pars_fragment:lm,lights_lambert_fragment:cm,lights_lambert_pars_fragment:hm,lights_pars_begin:um,lights_toon_fragment:fm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:xm,lights_physical_pars_fragment:_m,lights_fragment_begin:vm,lights_fragment_maps:ym,lights_fragment_end:bm,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Em,map_fragment:Tm,map_pars_fragment:Am,map_particle_fragment:Cm,map_particle_pars_fragment:Rm,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Lm,morphcolor_vertex:Dm,morphnormal_vertex:Um,morphtarget_pars_vertex:Nm,morphtarget_vertex:Om,normal_fragment_begin:km,normal_fragment_maps:Fm,normal_pars_fragment:Bm,normal_pars_vertex:zm,normal_vertex:Vm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:$m,opaque_fragment:qm,packing:Ym,premultiplied_alpha_fragment:Zm,project_vertex:Km,dithering_fragment:Jm,dithering_pars_fragment:jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:tg,shadowmap_pars_fragment:eg,shadowmap_pars_vertex:ng,shadowmap_vertex:ig,shadowmask_pars_fragment:sg,skinbase_vertex:rg,skinning_pars_vertex:ag,skinning_vertex:og,skinnormal_vertex:lg,specularmap_fragment:cg,specularmap_pars_fragment:hg,tonemapping_fragment:ug,tonemapping_pars_fragment:dg,transmission_fragment:fg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:xg,worldpos_vertex:_g,background_vert:vg,background_frag:yg,backgroundCube_vert:bg,backgroundCube_frag:Mg,cube_vert:Sg,cube_frag:wg,depth_vert:Eg,depth_frag:Tg,distanceRGBA_vert:Ag,distanceRGBA_frag:Cg,equirect_vert:Rg,equirect_frag:Pg,linedashed_vert:Ig,linedashed_frag:Lg,meshbasic_vert:Dg,meshbasic_frag:Ug,meshlambert_vert:Ng,meshlambert_frag:Og,meshmatcap_vert:kg,meshmatcap_frag:Fg,meshnormal_vert:Bg,meshnormal_frag:zg,meshphong_vert:Vg,meshphong_frag:Hg,meshphysical_vert:Gg,meshphysical_frag:Wg,meshtoon_vert:Xg,meshtoon_frag:$g,points_vert:qg,points_frag:Yg,shadow_vert:Zg,shadow_frag:Kg,sprite_vert:Jg,sprite_frag:jg},Rt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Nn={basic:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Ye([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Ye([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Ye([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Ye([Rt.points,Rt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Ye([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Ye([Rt.common,Rt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Ye([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Ye([Rt.sprite,Rt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:Ye([Rt.common,Rt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:Ye([Rt.lights,Rt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Nn.physical={uniforms:Ye([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Vr={r:0,b:0,g:0},Pi=new jn,Qg=new Ae;function t0(i,t,e,n,s,r,a){let o=new ue(0),l=r===!0?0:1,c,d,f=null,u=0,p=null;function g(_){let w=_.isScene===!0?_.background:null;return w&&w.isTexture&&(w=(_.backgroundBlurriness>0?e:t).get(w)),w}function x(_){let w=!1,y=g(_);y===null?h(o,l):y&&y.isColor&&(h(y,1),w=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,w){let y=g(w);y&&(y.isCubeTexture||y.mapping===La)?(d===void 0&&(d=new Ne(new nr(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ts(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(U,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Pi.copy(w.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(Pi)),d.material.toneMapped=de.getTransfer(y.colorSpace)!==ve,(f!==y||u!==y.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,f=y,u=y.version,p=i.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ne(new pa(2,2),new kn({name:"BackgroundMaterial",uniforms:Ts(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=de.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function h(_,w){_.getRGB(Vr,Su(i)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),l=w,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,h(o,l)},render:x,addToRenderList:m}}function e0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(b,L,$,G,N){let X=!1,K=f(G,$,L);r!==K&&(r=K,c(r.object)),X=p(b,G,$,N),X&&g(b,G,$,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(b,L,$,G),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function d(b){return i.deleteVertexArray(b)}function f(b,L,$){let G=$.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let X=N[L.id];X===void 0&&(X={},N[L.id]=X);let K=X[G];return K===void 0&&(K=u(l()),X[G]=K),K}function u(b){let L=[],$=[],G=[];for(let N=0;N<e;N++)L[N]=0,$[N]=0,G[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:$,attributeDivisors:G,object:b,attributes:{},index:null}}function p(b,L,$,G){let N=r.attributes,X=L.attributes,K=0,dt=$.getAttributes();for(let Q in dt)if(dt[Q].location>=0){let gt=N[Q],It=X[Q];if(It===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(It=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(It=b.instanceColor)),gt===void 0||gt.attribute!==It||It&&gt.data!==It.data)return!0;K++}return r.attributesNum!==K||r.index!==G}function g(b,L,$,G){let N={},X=L.attributes,K=0,dt=$.getAttributes();for(let Q in dt)if(dt[Q].location>=0){let gt=X[Q];gt===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor));let It={};It.attribute=gt,gt&&gt.data&&(It.data=gt.data),N[Q]=It,K++}r.attributes=N,r.attributesNum=K,r.index=G}function x(){let b=r.newAttributes;for(let L=0,$=b.length;L<$;L++)b[L]=0}function m(b){h(b,0)}function h(b,L){let $=r.newAttributes,G=r.enabledAttributes,N=r.attributeDivisors;$[b]=1,G[b]===0&&(i.enableVertexAttribArray(b),G[b]=1),N[b]!==L&&(i.vertexAttribDivisor(b,L),N[b]=L)}function _(){let b=r.newAttributes,L=r.enabledAttributes;for(let $=0,G=L.length;$<G;$++)L[$]!==b[$]&&(i.disableVertexAttribArray($),L[$]=0)}function w(b,L,$,G,N,X,K){K===!0?i.vertexAttribIPointer(b,L,$,N,X):i.vertexAttribPointer(b,L,$,G,N,X)}function y(b,L,$,G){x();let N=G.attributes,X=$.getAttributes(),K=L.defaultAttributeValues;for(let dt in X){let Q=X[dt];if(Q.location>=0){let xt=N[dt];if(xt===void 0&&(dt==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),dt==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),xt!==void 0){let gt=xt.normalized,It=xt.itemSize,$t=t.get(xt);if($t===void 0)continue;let se=$t.buffer,nt=$t.type,mt=$t.bytesPerElement,Et=nt===i.INT||nt===i.UNSIGNED_INT||xt.gpuType===ac;if(xt.isInterleavedBufferAttribute){let H=xt.data,tt=H.stride,ft=xt.offset;if(H.isInstancedInterleavedBuffer){for(let _t=0;_t<Q.locationSize;_t++)h(Q.location+_t,H.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let _t=0;_t<Q.locationSize;_t++)m(Q.location+_t);i.bindBuffer(i.ARRAY_BUFFER,se);for(let _t=0;_t<Q.locationSize;_t++)w(Q.location+_t,It/Q.locationSize,nt,gt,tt*mt,(ft+It/Q.locationSize*_t)*mt,Et)}else{if(xt.isInstancedBufferAttribute){for(let H=0;H<Q.locationSize;H++)h(Q.location+H,xt.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let H=0;H<Q.locationSize;H++)m(Q.location+H);i.bindBuffer(i.ARRAY_BUFFER,se);for(let H=0;H<Q.locationSize;H++)w(Q.location+H,It/Q.locationSize,nt,gt,It*mt,It/Q.locationSize*H*mt,Et)}}else if(K!==void 0){let gt=K[dt];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(Q.location,gt);break;case 3:i.vertexAttrib3fv(Q.location,gt);break;case 4:i.vertexAttrib4fv(Q.location,gt);break;default:i.vertexAttrib1fv(Q.location,gt)}}}}_()}function U(){I();for(let b in n){let L=n[b];for(let $ in L){let G=L[$];for(let N in G)d(G[N].object),delete G[N];delete L[$]}delete n[b]}}function P(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let $ in L){let G=L[$];for(let N in G)d(G[N].object),delete G[N];delete L[$]}delete n[b.id]}function T(b){for(let L in n){let $=n[L];if($[b.id]===void 0)continue;let G=$[b.id];for(let N in G)d(G[N].object),delete G[N];delete $[b.id]}}function I(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:v,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function n0(i,t,e){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function a(c,d,f){f!==0&&(i.drawArraysInstanced(n,c,d,f),e.update(d,n,f))}function o(c,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=d[g];e.update(p,n,1)}function l(c,d,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=d[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function i0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Mn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let I=T===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Zn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Xn&&!I)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:U,maxSamples:P}}function s0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=d(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{let _=r?0:n,w=_*4,y=h.clippingState||null;l.value=y,y=d(g,u,w,p);for(let U=0;U!==w;++U)y[U]=e[U];h.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,u,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let h=p+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let w=0,y=p;w!==x;++w,y+=4)a.copy(f[w]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function r0(i){let t=new WeakMap;function e(a,o){return o===Wo?a.mapping=Ms:o===Xo&&(a.mapping=Ss),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wo||o===Xo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Tl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Al=class extends ua{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xs=4,Eh=[.125,.215,.35,.446,.526,.582],Ui=20,wo=new Al,Th=new ue,Eo=null,To=0,Ao=0,Co=!1,Li=(1+Math.sqrt(5))/2,ds=1/Li,Ah=[new B(-Li,ds,0),new B(Li,ds,0),new B(-ds,0,Li),new B(ds,0,Li),new B(0,Li,-ds),new B(0,Li,ds),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eo,To,Ao),this._renderer.xr.enabled=Co,t.scissorTest=!1,Hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:lr,format:Mn,colorSpace:Cs,depthBuffer:!1},s=Ch(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a0(r)),this._blurMaterial=o0(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,wo)}_sceneToCubeUV(t,e,n,s){let o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Th),d.toneMapping=pi,d.autoClear=!1;let p=new fn({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new Ne(new nr,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Th),x=!0);for(let h=0;h<6;h++){let _=h%3;_===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):_===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));let w=this._cubeSize;Hr(s,_*w,h>2?w:0,w,w),d.setRenderTarget(s),x&&d.render(g,o),d.render(t,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ms||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Hr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,wo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ah[(s-r-1)%Ah.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new Ne(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ui-1),x=r/g,m=isFinite(r)?1+Math.floor(d*x):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);let h=[],_=0;for(let T=0;T<Ui;++T){let I=T/x,v=Math.exp(-I*I/2);h.push(v),T===0?_+=v:T<m&&(_+=2*v)}for(let T=0;T<h.length;T++)h[T]=h[T]/_;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:w}=this;u.dTheta.value=g,u.mipInt.value=w-n;let y=this._sizeLods[s],U=3*y*(s>w-xs?s-w+xs:0),P=4*(this._cubeSize-y);Hr(e,U,P,3*y,2*y),l.setRenderTarget(e),l.render(f,wo)}};function a0(i){let t=[],e=[],n=[],s=i,r=i-xs+1+Eh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-xs?l=Eh[a-i+xs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),d=-c,f=1+c,u=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,g=6,x=3,m=2,h=1,_=new Float32Array(x*g*p),w=new Float32Array(m*g*p),y=new Float32Array(h*g*p);for(let P=0;P<p;P++){let T=P%3*2/3-1,I=P>2?0:-1,v=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];_.set(v,x*g*P),w.set(u,m*g*P);let b=[P,P,P,P,P,P];y.set(b,h*g*P)}let U=new Ke;U.setAttribute("position",new ln(_,x)),U.setAttribute("uv",new ln(w,m)),U.setAttribute("faceIndex",new ln(y,h)),t.push(U),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ch(i,t,e){let n=new Jn(i,t,e);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function o0(i,t,e){let n=new Float32Array(Ui),s=new B(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Rh(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Ph(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function fc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function l0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Wo||l===Xo,d=l===Ms||l===Ss;if(c||d){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new ma(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||d&&p&&s(p)?(e===null&&(e=new ma(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function c0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function h0(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,h=x.length;m<h;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let g in p){let x=p[g];for(let m=0,h=x.length;m<h;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(f){let u=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let w=0,y=_.length;w<y;w+=3){let U=_[w+0],P=_[w+1],T=_[w+2];u.push(U,P,P,T,T,U)}}else if(g!==void 0){let _=g.array;x=g.version;for(let w=0,y=_.length/3-1;w<y;w+=3){let U=w+0,P=w+1,T=w+2;u.push(U,P,P,T,T,U)}}else return;let m=new(bu(u)?ha:ca)(u,1);m.version=x;let h=r.get(f);h&&t.remove(h),r.set(f,m)}function d(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:d}}function u0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),e.update(p,n,g))}function d(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];e.update(m,n,1)}function f(u,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<u.length;h++)c(u[h]/a,p[h],x[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let h=0;for(let _=0;_<g;_++)h+=p[_]*x[_];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function d0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f0(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==f){let v=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,U=1;y>t.maxTextureSize&&(U=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let P=new Float32Array(y*U*4*f),T=new la(P,y,U,f);T.type=Xn,T.needsUpdate=!0;let I=w*4;for(let b=0;b<f;b++){let L=m[b],$=h[b],G=_[b],N=y*U*4*b;for(let X=0;X<L.count;X++){let K=X*I;p===!0&&(s.fromBufferAttribute(L,X),P[N+K+0]=s.x,P[N+K+1]=s.y,P[N+K+2]=s.z,P[N+K+3]=0),g===!0&&(s.fromBufferAttribute($,X),P[N+K+4]=s.x,P[N+K+5]=s.y,P[N+K+6]=s.z,P[N+K+7]=0),x===!0&&(s.fromBufferAttribute(G,X),P[N+K+8]=s.x,P[N+K+9]=s.y,P[N+K+10]=s.z,P[N+K+11]=G.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new Ot(y,U)},n.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function p0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,d=l.geometry,f=t.get(l,d);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ga=class extends cn{constructor(t,e,n,s,r,a,o,l,c,d=vs){if(d!==vs&&d!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===vs&&(n=ki),n===void 0&&d===Es&&(n=ws),super(null,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Eu=new cn,Ih=new ga(1,1),Tu=new la,Au=new wl,Cu=new da,Lh=[],Dh=[],Uh=new Float32Array(16),Nh=new Float32Array(9),Oh=new Float32Array(4);function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ua(i,t){let e=Dh[t];e===void 0&&(e=new Int32Array(t),Dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function m0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function v0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;Oh.set(n),i.uniformMatrix2fv(this.addr,!1,Oh),ke(e,n)}}function y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;Nh.set(n),i.uniformMatrix3fv(this.addr,!1,Nh),ke(e,n)}}function b0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;Uh.set(n),i.uniformMatrix4fv(this.addr,!1,Uh),ke(e,n)}}function M0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function T0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function P0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ih.compareFunction=vu,r=Ih):r=Eu,e.setTexture2D(t||r,s)}function I0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Au,s)}function L0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Cu,s)}function D0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tu,s)}function U0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return x0;case 35666:return _0;case 35674:return v0;case 35675:return y0;case 35676:return b0;case 5124:case 35670:return M0;case 35667:case 35671:return S0;case 35668:case 35672:return w0;case 35669:case 35673:return E0;case 5125:return T0;case 36294:return A0;case 36295:return C0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}function N0(i,t){i.uniform1fv(this.addr,t)}function O0(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function k0(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function F0(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function B0(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function z0(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function V0(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function H0(i,t){i.uniform1iv(this.addr,t)}function G0(i,t){i.uniform2iv(this.addr,t)}function W0(i,t){i.uniform3iv(this.addr,t)}function X0(i,t){i.uniform4iv(this.addr,t)}function $0(i,t){i.uniform1uiv(this.addr,t)}function q0(i,t){i.uniform2uiv(this.addr,t)}function Y0(i,t){i.uniform3uiv(this.addr,t)}function Z0(i,t){i.uniform4uiv(this.addr,t)}function K0(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Eu,r[a])}function J0(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Au,r[a])}function j0(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Cu,r[a])}function Q0(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tu,r[a])}function tx(i){switch(i){case 5126:return N0;case 35664:return O0;case 35665:return k0;case 35666:return F0;case 35674:return B0;case 35675:return z0;case 35676:return V0;case 5124:case 35670:return H0;case 35667:case 35671:return G0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return $0;case 36294:return q0;case 36295:return Y0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return Q0}}var Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U0(e.type)}},Rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tx(e.type)}},Pl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ro=/(\w+)(\])?(\[|\.)?/g;function kh(i,t){i.seq.push(t),i.map[t.id]=t}function ex(i,t,e){let n=i.name,s=n.length;for(Ro.lastIndex=0;;){let r=Ro.exec(n),a=Ro.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kh(e,c===void 0?new Cl(o,i,t):new Rl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Pl(o),kh(e,f)),e=f}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ex(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Fh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var nx=37297,ix=0;function sx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Bh=new ie;function rx(i){de._getMatrix(Bh,de.workingColorSpace,i);let t=`mat3( ${Bh.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Da:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+sx(i.getShaderSource(t),a)}else return s}function ax(i,t){let e=rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ox(i,t){let e;switch(t){case gf:e="Linear";break;case xf:e="Reinhard";break;case _f:e="Cineon";break;case vf:e="ACESFilmic";break;case bf:e="AgX";break;case Mf:e="Neutral";break;case yf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gr=new B;function lx(){de.getLuminanceCoefficients(Gr);let i=Gr.x.toFixed(4),t=Gr.y.toFixed(4),e=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function hx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ux(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qs(i){return i!==""}function Vh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(dx,px)}var fx=new Map;function px(i,t){let e=re[t];if(e===void 0){let n=fx.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(mx,gx)}function gx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function xx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===au?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function _x(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Ss:t="ENVMAP_TYPE_CUBE";break;case La:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ss&&(t="ENVMAP_MODE_REFRACTION"),t}function yx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ou:t="ENVMAP_BLENDING_MULTIPLY";break;case pf:t="ENVMAP_BLENDING_MIX";break;case mf:t="ENVMAP_BLENDING_ADD";break}return t}function bx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Mx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xx(e),c=_x(e),d=vx(e),f=yx(e),u=bx(e),p=cx(e),g=hx(r),x=s.createProgram(),m,h,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),h.length>0&&(h+=`
`)):(m=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),h=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?re.tonemapping_pars_fragment:"",e.toneMapping!==pi?ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,ax("linearToOutputTexel",e.outputColorSpace),lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),a=Il(a),a=Vh(a,e),a=Hh(a,e),o=Il(o),o=Vh(o,e),o=Hh(o,e),a=Gh(a),o=Gh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=_+m+a,y=_+h+o,U=Fh(s,s.VERTEX_SHADER,w),P=Fh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,U),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(L){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(x).trim(),G=s.getShaderInfoLog(U).trim(),N=s.getShaderInfoLog(P).trim(),X=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,P);else{let dt=zh(s,U,"vertex"),Q=zh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+dt+`
`+Q)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(G===""||N==="")&&(K=!1);K&&(L.diagnostics={runnable:X,programLog:$,vertexShader:{log:G,prefix:m},fragmentShader:{log:N,prefix:h}})}s.deleteShader(U),s.deleteShader(P),I=new bs(s,x),v=ux(s,x)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,nx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ix++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=P,this}var Sx=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dl(t),e.set(t,n)),n}},Dl=class{constructor(t){this.id=Sx++,this.code=t,this.usedTimes=0}};function wx(i,t,e,n,s,r,a){let o=new er,l=new Ll,c=new Set,d=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,L,$,G){let N=$.fog,X=G.geometry,K=v.isMeshStandardMaterial?$.environment:null,dt=(v.isMeshStandardMaterial?e:t).get(v.envMap||K),Q=dt&&dt.mapping===La?dt.image.height:null,xt=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let gt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,It=gt!==void 0?gt.length:0,$t=0;X.morphAttributes.position!==void 0&&($t=1),X.morphAttributes.normal!==void 0&&($t=2),X.morphAttributes.color!==void 0&&($t=3);let se,nt,mt,Et;if(xt){let Tt=Nn[xt];se=Tt.vertexShader,nt=Tt.fragmentShader}else se=v.vertexShader,nt=v.fragmentShader,l.update(v),mt=l.getVertexShaderID(v),Et=l.getFragmentShaderID(v);let H=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),ft=G.isInstancedMesh===!0,_t=G.isBatchedMesh===!0,V=!!v.map,et=!!v.matcap,D=!!dt,A=!!v.aoMap,at=!!v.lightMap,ot=!!v.bumpMap,ht=!!v.normalMap,ut=!!v.displacementMap,wt=!!v.emissiveMap,ct=!!v.metalnessMap,C=!!v.roughnessMap,M=v.anisotropy>0,q=v.clearcoat>0,lt=v.dispersion>0,pt=v.iridescence>0,rt=v.sheen>0,Vt=v.transmission>0,At=M&&!!v.anisotropyMap,Lt=q&&!!v.clearcoatMap,le=q&&!!v.clearcoatNormalMap,bt=q&&!!v.clearcoatRoughnessMap,St=pt&&!!v.iridescenceMap,Xt=pt&&!!v.iridescenceThicknessMap,Zt=rt&&!!v.sheenColorMap,Ut=rt&&!!v.sheenRoughnessMap,ce=!!v.specularMap,k=!!v.specularColorMap,Y=!!v.specularIntensityMap,R=Vt&&!!v.transmissionMap,Z=Vt&&!!v.thicknessMap,O=!!v.gradientMap,J=!!v.alphaMap,it=v.alphaTest>0,st=!!v.alphaHash,Mt=!!v.extensions,zt=pi;v.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(zt=i.toneMapping);let Pt={shaderID:xt,shaderType:v.type,shaderName:v.name,vertexShader:se,fragmentShader:nt,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:Et,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:_t,batchingColor:_t&&G._colorsTexture!==null,instancing:ft,instancingColor:ft&&G.instanceColor!==null,instancingMorph:ft&&G.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Cs,alphaToCoverage:!!v.alphaToCoverage,map:V,matcap:et,envMap:D,envMapMode:D&&dt.mapping,envMapCubeUVHeight:Q,aoMap:A,lightMap:at,bumpMap:ot,normalMap:ht,displacementMap:u&&ut,emissiveMap:wt,normalMapObjectSpace:ht&&v.normalMapType===Af,normalMapTangentSpace:ht&&v.normalMapType===Tf,metalnessMap:ct,roughnessMap:C,anisotropy:M,anisotropyMap:At,clearcoat:q,clearcoatMap:Lt,clearcoatNormalMap:le,clearcoatRoughnessMap:bt,dispersion:lt,iridescence:pt,iridescenceMap:St,iridescenceThicknessMap:Xt,sheen:rt,sheenColorMap:Zt,sheenRoughnessMap:Ut,specularMap:ce,specularColorMap:k,specularIntensityMap:Y,transmission:Vt,transmissionMap:R,thicknessMap:Z,gradientMap:O,opaque:v.transparent===!1&&v.blending===_s&&v.alphaToCoverage===!1,alphaMap:J,alphaTest:it,alphaHash:st,combine:v.combine,mapUv:V&&x(v.map.channel),aoMapUv:A&&x(v.aoMap.channel),lightMapUv:at&&x(v.lightMap.channel),bumpMapUv:ot&&x(v.bumpMap.channel),normalMapUv:ht&&x(v.normalMap.channel),displacementMapUv:ut&&x(v.displacementMap.channel),emissiveMapUv:wt&&x(v.emissiveMap.channel),metalnessMapUv:ct&&x(v.metalnessMap.channel),roughnessMapUv:C&&x(v.roughnessMap.channel),anisotropyMapUv:At&&x(v.anisotropyMap.channel),clearcoatMapUv:Lt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(v.sheenRoughnessMap.channel),specularMapUv:ce&&x(v.specularMap.channel),specularColorMapUv:k&&x(v.specularColorMap.channel),specularIntensityMapUv:Y&&x(v.specularIntensityMap.channel),transmissionMapUv:R&&x(v.transmissionMap.channel),thicknessMapUv:Z&&x(v.thicknessMap.channel),alphaMapUv:J&&x(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ht||M),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(V||J),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:tt,skinning:G.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:$t,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:V&&v.map.isVideoTexture===!0&&de.getTransfer(v.map.colorSpace)===ve,decodeVideoTextureEmissive:wt&&v.emissiveMap.isVideoTexture===!0&&de.getTransfer(v.emissiveMap.colorSpace)===ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yn,flipSided:v.side===Ve,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Mt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&v.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function h(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)b.push(L),b.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(_(b,v),w(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function w(v,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),v.push(o.mask)}function y(v){let b=g[v.type],L;if(b){let $=Nn[b];L=pp.clone($.uniforms)}else L=v.uniforms;return L}function U(v,b){let L;for(let $=0,G=d.length;$<G;$++){let N=d[$];if(N.cacheKey===b){L=N,++L.usedTimes;break}}return L===void 0&&(L=new Mx(i,b,v,r),d.push(L)),L}function P(v){if(--v.usedTimes===0){let b=d.indexOf(v);d[b]=d[d.length-1],d.pop(),v.destroy()}}function T(v){l.remove(v)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:U,releaseProgram:P,releaseShaderCache:T,programs:d,dispose:I}}function Ex(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,p,g,x,m){let h=i[t];return h===void 0?(h={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=h):(h.id=f.id,h.object=f,h.geometry=u,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=x,h.group=m),t++,h}function o(f,u,p,g,x,m){let h=a(f,u,p,g,x,m);p.transmission>0?n.push(h):p.transparent===!0?s.push(h):e.push(h)}function l(f,u,p,g,x,m){let h=a(f,u,p,g,x,m);p.transmission>0?n.unshift(h):p.transparent===!0?s.unshift(h):e.unshift(h)}function c(f,u){e.length>1&&e.sort(f||Tx),n.length>1&&n.sort(u||Xh),s.length>1&&s.sort(u||Xh)}function d(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:c}}function Ax(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $h,i.set(n,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ue};break;case"SpotLight":e={position:new B,direction:new B,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Px=0;function Ix(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lx(i){let t=new Cx,e=Rx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new Ae,a=new Ae;function o(c){let d=0,f=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,g=0,x=0,m=0,h=0,_=0,w=0,y=0,U=0,P=0,T=0;c.sort(Ix);for(let v=0,b=c.length;v<b;v++){let L=c[v],$=L.color,G=L.intensity,N=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=$.r*G,f+=$.g*G,u+=$.b*G;else if(L.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(L.sh.coefficients[K],G);T++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let dt=L.shadow,Q=e.get(L);Q.shadowIntensity=dt.intensity,Q.shadowBias=dt.bias,Q.shadowNormalBias=dt.normalBias,Q.shadowRadius=dt.radius,Q.shadowMapSize=dt.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=L.shadow.matrix,_++}n.directional[p]=K,p++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy($).multiplyScalar(G),K.distance=N,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[x]=K;let dt=L.shadow;if(L.map&&(n.spotLightMap[U]=L.map,U++,dt.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[x]=dt.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=dt.intensity,Q.shadowBias=dt.bias,Q.shadowNormalBias=dt.normalBias,Q.shadowRadius=dt.radius,Q.shadowMapSize=dt.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=X,y++}x++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy($).multiplyScalar(G),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=K,m++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let dt=L.shadow,Q=e.get(L);Q.shadowIntensity=dt.intensity,Q.shadowBias=dt.bias,Q.shadowNormalBias=dt.normalBias,Q.shadowRadius=dt.radius,Q.shadowMapSize=dt.mapSize,Q.shadowCameraNear=dt.camera.near,Q.shadowCameraFar=dt.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=K,g++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(G),K.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[h]=K,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==h||I.numDirectionalShadows!==_||I.numPointShadows!==w||I.numSpotShadows!==y||I.numSpotMaps!==U||I.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+U-P,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=T,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=h,I.numDirectionalShadows=_,I.numPointShadows=w,I.numSpotShadows=y,I.numSpotMaps=U,I.numLightProbes=T,n.version=Px++)}function l(c,d){let f=0,u=0,p=0,g=0,x=0,m=d.matrixWorldInverse;for(let h=0,_=c.length;h<_;h++){let w=c[h];if(w.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(w.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function qh(i){let t=new Lx(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function a(d){n.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Dx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qh(i),t.set(s,[o])):r>=a.length?(o=new qh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ul=class extends Qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nl=class extends Qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ox(i,t,e){let n=new fa,s=new Ot,r=new Ot,a=new Re,o=new Ul({depthPacking:Ef}),l=new Nl,c={},d=e.maxTextureSize,f={[mi]:Ve,[Ve]:mi,[yn]:yn},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Ux,fragmentShader:Nx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let h=this.type;this.render=function(P,T,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let v=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),$=i.state;$.setBlending(fi),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let G=h!==Wn&&this.type===Wn,N=h===Wn&&this.type!==Wn;for(let X=0,K=P.length;X<K;X++){let dt=P[X],Q=dt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",dt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let xt=Q.getFrameExtents();if(s.multiply(xt),r.copy(Q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/xt.x),s.x=r.x*xt.x,Q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/xt.y),s.y=r.y*xt.y,Q.mapSize.y=r.y)),Q.map===null||G===!0||N===!0){let It=this.type!==Wn?{minFilter:Sn,magFilter:Sn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Jn(s.x,s.y,It),Q.map.texture.name=dt.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let gt=Q.getViewportCount();for(let It=0;It<gt;It++){let $t=Q.getViewport(It);a.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),$.viewport(a),Q.updateMatrices(dt,It),n=Q.getFrustum(),y(T,I,Q.camera,dt,this.type)}Q.isPointLightShadow!==!0&&this.type===Wn&&_(Q,I),Q.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(v,b,L)};function _(P,T){let I=t.update(x);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Jn(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(T,null,I,u,x,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(T,null,I,p,x,null)}function w(P,T,I,v){let b=null,L=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)b=L;else if(b=I.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let $=b.uuid,G=T.uuid,N=c[$];N===void 0&&(N={},c[$]=N);let X=N[G];X===void 0&&(X=b.clone(),N[G]=X,T.addEventListener("dispose",U)),b=X}if(b.visible=T.visible,b.wireframe=T.wireframe,v===Wn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:f[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let $=i.properties.get(b);$.light=I}return b}function y(P,T,I,v,b){if(P.visible===!1)return;if(P.layers.test(T.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===Wn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);let G=t.update(P),N=P.material;if(Array.isArray(N)){let X=G.groups;for(let K=0,dt=X.length;K<dt;K++){let Q=X[K],xt=N[Q.materialIndex];if(xt&&xt.visible){let gt=w(P,xt,v,b);P.onBeforeShadow(i,P,T,I,G,gt,Q),i.renderBufferDirect(I,null,G,gt,P,Q),P.onAfterShadow(i,P,T,I,G,gt,Q)}}}else if(N.visible){let X=w(P,N,v,b);P.onBeforeShadow(i,P,T,I,G,X,null),i.renderBufferDirect(I,null,G,X,P,null),P.onAfterShadow(i,P,T,I,G,X,null)}}let $=P.children;for(let G=0,N=$.length;G<N;G++)y($[G],T,I,v,b)}function U(P){P.target.removeEventListener("dispose",U);for(let I in c){let v=c[I],b=P.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var kx={[ko]:Fo,[Bo]:Ho,[zo]:Go,[gi]:Vo,[Fo]:ko,[Ho]:Bo,[Go]:zo,[Vo]:gi};function Fx(i,t){function e(){let R=!1,Z=new Re,O=null,J=new Re(0,0,0,0);return{setMask:function(it){O!==it&&!R&&(i.colorMask(it,it,it,it),O=it)},setLocked:function(it){R=it},setClear:function(it,st,Mt,zt,Pt){Pt===!0&&(it*=zt,st*=zt,Mt*=zt),Z.set(it,st,Mt,zt),J.equals(Z)===!1&&(i.clearColor(it,st,Mt,zt),J.copy(Z))},reset:function(){R=!1,O=null,J.set(-1,0,0,0)}}}function n(){let R=!1,Z=!1,O=null,J=null,it=null;return{setReversed:function(st){if(Z!==st){let Mt=t.get("EXT_clip_control");Z?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT);let zt=it;it=null,this.setClear(zt)}Z=st},getReversed:function(){return Z},setTest:function(st){st?H(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(st){O!==st&&!R&&(i.depthMask(st),O=st)},setFunc:function(st){if(Z&&(st=kx[st]),J!==st){switch(st){case ko:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case gi:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=st}},setLocked:function(st){R=st},setClear:function(st){it!==st&&(Z&&(st=1-st),i.clearDepth(st),it=st)},reset:function(){R=!1,O=null,J=null,it=null,Z=!1}}}function s(){let R=!1,Z=null,O=null,J=null,it=null,st=null,Mt=null,zt=null,Pt=null;return{setTest:function(Tt){R||(Tt?H(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(Tt){Z!==Tt&&!R&&(i.stencilMask(Tt),Z=Tt)},setFunc:function(Tt,kt,Yt){(O!==Tt||J!==kt||it!==Yt)&&(i.stencilFunc(Tt,kt,Yt),O=Tt,J=kt,it=Yt)},setOp:function(Tt,kt,Yt){(st!==Tt||Mt!==kt||zt!==Yt)&&(i.stencilOp(Tt,kt,Yt),st=Tt,Mt=kt,zt=Yt)},setLocked:function(Tt){R=Tt},setClear:function(Tt){Pt!==Tt&&(i.clearStencil(Tt),Pt=Tt)},reset:function(){R=!1,Z=null,O=null,J=null,it=null,st=null,Mt=null,zt=null,Pt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,d={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,h=null,_=null,w=null,y=null,U=null,P=null,T=new ue(0,0,0),I=0,v=!1,b=null,L=null,$=null,G=null,N=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,dt=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),K=dt>=1):Q.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),K=dt>=2);let xt=null,gt={},It=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),se=new Re().fromArray(It),nt=new Re().fromArray($t);function mt(R,Z,O,J){let it=new Uint8Array(4),st=i.createTexture();i.bindTexture(R,st),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<O;Mt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(Z+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return st}let Et={};Et[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(i.DEPTH_TEST),a.setFunc(gi),ot(!1),ht(Zc),H(i.CULL_FACE),A(fi);function H(R){d[R]!==!0&&(i.enable(R),d[R]=!0)}function tt(R){d[R]!==!1&&(i.disable(R),d[R]=!1)}function ft(R,Z){return f[R]!==Z?(i.bindFramebuffer(R,Z),f[R]=Z,R===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Z),R===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function _t(R,Z){let O=p,J=!1;if(R){O=u.get(Z),O===void 0&&(O=[],u.set(Z,O));let it=R.textures;if(O.length!==it.length||O[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Mt=it.length;st<Mt;st++)O[st]=i.COLOR_ATTACHMENT0+st;O.length=it.length,J=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,J=!0);J&&i.drawBuffers(O)}function V(R){return g!==R?(i.useProgram(R),g=R,!0):!1}let et={[Di]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[Jd]:i.FUNC_REVERSE_SUBTRACT};et[jd]=i.MIN,et[Qd]=i.MAX;let D={[tf]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[No]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[of]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[Oo]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[df]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function A(R,Z,O,J,it,st,Mt,zt,Pt,Tt){if(R===fi){x===!0&&(tt(i.BLEND),x=!1);return}if(x===!1&&(H(i.BLEND),x=!0),R!==Zd){if(R!==m||Tt!==v){if((h!==Di||y!==Di)&&(i.blendEquation(i.FUNC_ADD),h=Di,y=Di),Tt)switch(R){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}_=null,w=null,U=null,P=null,T.set(0,0,0),I=0,m=R,v=Tt}return}it=it||Z,st=st||O,Mt=Mt||J,(Z!==h||it!==y)&&(i.blendEquationSeparate(et[Z],et[it]),h=Z,y=it),(O!==_||J!==w||st!==U||Mt!==P)&&(i.blendFuncSeparate(D[O],D[J],D[st],D[Mt]),_=O,w=J,U=st,P=Mt),(zt.equals(T)===!1||Pt!==I)&&(i.blendColor(zt.r,zt.g,zt.b,Pt),T.copy(zt),I=Pt),m=R,v=!1}function at(R,Z){R.side===yn?tt(i.CULL_FACE):H(i.CULL_FACE);let O=R.side===Ve;Z&&(O=!O),ot(O),R.blending===_s&&R.transparent===!1?A(fi):A(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let J=R.stencilWrite;o.setTest(J),J&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),wt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(R){b!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),b=R)}function ht(R){R!==$d?(H(i.CULL_FACE),R!==L&&(R===Zc?i.cullFace(i.BACK):R===qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),L=R}function ut(R){R!==$&&(K&&i.lineWidth(R),$=R)}function wt(R,Z,O){R?(H(i.POLYGON_OFFSET_FILL),(G!==Z||N!==O)&&(i.polygonOffset(Z,O),G=Z,N=O)):tt(i.POLYGON_OFFSET_FILL)}function ct(R){R?H(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function C(R){R===void 0&&(R=i.TEXTURE0+X-1),xt!==R&&(i.activeTexture(R),xt=R)}function M(R,Z,O){O===void 0&&(xt===null?O=i.TEXTURE0+X-1:O=xt);let J=gt[O];J===void 0&&(J={type:void 0,texture:void 0},gt[O]=J),(J.type!==R||J.texture!==Z)&&(xt!==O&&(i.activeTexture(O),xt=O),i.bindTexture(R,Z||Et[R]),J.type=R,J.texture=Z)}function q(){let R=gt[xt];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Vt(){try{i.texSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Zt(R){se.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),se.copy(R))}function Ut(R){nt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),nt.copy(R))}function ce(R,Z){let O=c.get(Z);O===void 0&&(O=new WeakMap,c.set(Z,O));let J=O.get(R);J===void 0&&(J=i.getUniformBlockIndex(Z,R.name),O.set(R,J))}function k(R,Z){let J=c.get(Z).get(R);l.get(Z)!==J&&(i.uniformBlockBinding(Z,J,R.__bindingPointIndex),l.set(Z,J))}function Y(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},xt=null,gt={},f={},u=new WeakMap,p=[],g=null,x=!1,m=null,h=null,_=null,w=null,y=null,U=null,P=null,T=new ue(0,0,0),I=0,v=!1,b=null,L=null,$=null,G=null,N=null,se.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:tt,bindFramebuffer:ft,drawBuffers:_t,useProgram:V,setBlending:A,setMaterial:at,setFlipSided:ot,setCullFace:ht,setLineWidth:ut,setPolygonOffset:wt,setScissorTest:ct,activeTexture:C,bindTexture:M,unbindTexture:q,compressedTexImage2D:lt,compressedTexImage3D:pt,texImage2D:St,texImage3D:Xt,updateUBOMapping:ce,uniformBlockBinding:k,texStorage2D:le,texStorage3D:bt,texSubImage2D:rt,texSubImage3D:Vt,compressedTexSubImage2D:At,compressedTexSubImage3D:Lt,scissor:Zt,viewport:Ut,reset:Y}}function Yh(i,t,e,n){let s=Bx(n);switch(e){case du:return i*t;case pu:return i*t;case mu:return i*t*2;case gu:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case xu:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case fu:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case Qr:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:case Jo:return Math.max(i,16)*Math.max(t,8)/4;case Yo:case Ko:return Math.max(i,8)*Math.max(t,8)/2;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ia:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _u:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _l:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bx(i){switch(i){case Zn:case cu:return{byteLength:1,components:1};case Qs:case hu:case lr:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case ki:case ac:case Xn:return{byteLength:4,components:1};case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function zx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,d=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return p?new OffscreenCanvas(C,M):aa("canvas")}function x(C,M,q){let lt=1,pt=ct(C);if((pt.width>q||pt.height>q)&&(lt=q/Math.max(pt.width,pt.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let rt=Math.floor(lt*pt.width),Vt=Math.floor(lt*pt.height);f===void 0&&(f=g(rt,Vt));let At=M?g(rt,Vt):f;return At.width=rt,At.height=Vt,At.getContext("2d").drawImage(C,0,0,rt,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+rt+"x"+Vt+")."),At}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),C;return C}function m(C){return C.generateMipmaps}function h(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,M,q,lt,pt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let rt=M;if(M===i.RED&&(q===i.FLOAT&&(rt=i.R32F),q===i.HALF_FLOAT&&(rt=i.R16F),q===i.UNSIGNED_BYTE&&(rt=i.R8)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.R8UI),q===i.UNSIGNED_SHORT&&(rt=i.R16UI),q===i.UNSIGNED_INT&&(rt=i.R32UI),q===i.BYTE&&(rt=i.R8I),q===i.SHORT&&(rt=i.R16I),q===i.INT&&(rt=i.R32I)),M===i.RG&&(q===i.FLOAT&&(rt=i.RG32F),q===i.HALF_FLOAT&&(rt=i.RG16F),q===i.UNSIGNED_BYTE&&(rt=i.RG8)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RG8UI),q===i.UNSIGNED_SHORT&&(rt=i.RG16UI),q===i.UNSIGNED_INT&&(rt=i.RG32UI),q===i.BYTE&&(rt=i.RG8I),q===i.SHORT&&(rt=i.RG16I),q===i.INT&&(rt=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),q===i.UNSIGNED_INT&&(rt=i.RGB32UI),q===i.BYTE&&(rt=i.RGB8I),q===i.SHORT&&(rt=i.RGB16I),q===i.INT&&(rt=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),q===i.UNSIGNED_INT&&(rt=i.RGBA32UI),q===i.BYTE&&(rt=i.RGBA8I),q===i.SHORT&&(rt=i.RGBA16I),q===i.INT&&(rt=i.RGBA32I)),M===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),M===i.RGBA){let Vt=pt?Da:de.getTransfer(lt);q===i.FLOAT&&(rt=i.RGBA32F),q===i.HALF_FLOAT&&(rt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(rt=Vt===ve?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(C,M){let q;return C?M===null||M===ki||M===ws?q=i.DEPTH24_STENCIL8:M===Xn?q=i.DEPTH32F_STENCIL8:M===Qs&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ki||M===ws?q=i.DEPTH_COMPONENT24:M===Xn?q=i.DEPTH_COMPONENT32F:M===Qs&&(q=i.DEPTH_COMPONENT16),q}function U(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Sn&&C.minFilter!==On?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function P(C){let M=C.target;M.removeEventListener("dispose",P),I(M),M.isVideoTexture&&d.delete(M)}function T(C){let M=C.target;M.removeEventListener("dispose",T),b(M)}function I(C){let M=n.get(C);if(M.__webglInit===void 0)return;let q=C.source,lt=u.get(q);if(lt){let pt=lt[M.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&v(C),Object.keys(lt).length===0&&u.delete(q)}n.remove(C)}function v(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let q=C.source,lt=u.get(q);delete lt[M.__cacheKey],a.memory.textures--}function b(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(M.__webglFramebuffer[lt]))for(let pt=0;pt<M.__webglFramebuffer[lt].length;pt++)i.deleteFramebuffer(M.__webglFramebuffer[lt][pt]);else i.deleteFramebuffer(M.__webglFramebuffer[lt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[lt])}else{if(Array.isArray(M.__webglFramebuffer))for(let lt=0;lt<M.__webglFramebuffer.length;lt++)i.deleteFramebuffer(M.__webglFramebuffer[lt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let lt=0;lt<M.__webglColorRenderbuffer.length;lt++)M.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[lt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=C.textures;for(let lt=0,pt=q.length;lt<pt;lt++){let rt=n.get(q[lt]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(q[lt])}n.remove(C)}let L=0;function $(){L=0}function G(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function N(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function X(C,M){let q=n.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){let lt=C.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(q,C,M);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function K(C,M){let q=n.get(C);if(C.version>0&&q.__version!==C.version){nt(q,C,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function dt(C,M){let q=n.get(C);if(C.version>0&&q.__version!==C.version){nt(q,C,M);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function Q(C,M){let q=n.get(C);if(C.version>0&&q.__version!==C.version){mt(q,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let xt={[$o]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[qo]:i.MIRRORED_REPEAT},gt={[Sn]:i.NEAREST,[Sf]:i.NEAREST_MIPMAP_NEAREST,[Sr]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[eo]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},It={[Cf]:i.NEVER,[Uf]:i.ALWAYS,[Rf]:i.LESS,[vu]:i.LEQUAL,[Pf]:i.EQUAL,[Df]:i.GEQUAL,[If]:i.GREATER,[Lf]:i.NOTEQUAL};function $t(C,M){if(M.type===Xn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===On||M.magFilter===eo||M.magFilter===Sr||M.magFilter===Oi||M.minFilter===On||M.minFilter===eo||M.minFilter===Sr||M.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,xt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,xt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,xt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,gt[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,gt[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,It[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Sn||M.minFilter!==Sr&&M.minFilter!==Oi||M.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function se(C,M){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",P));let lt=M.source,pt=u.get(lt);pt===void 0&&(pt={},u.set(lt,pt));let rt=N(M);if(rt!==C.__cacheKey){pt[rt]===void 0&&(pt[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),pt[rt].usedTimes++;let Vt=pt[C.__cacheKey];Vt!==void 0&&(pt[C.__cacheKey].usedTimes--,Vt.usedTimes===0&&v(M)),C.__cacheKey=rt,C.__webglTexture=pt[rt].texture}return q}function nt(C,M,q){let lt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(lt=i.TEXTURE_3D);let pt=se(C,M),rt=M.source;e.bindTexture(lt,C.__webglTexture,i.TEXTURE0+q);let Vt=n.get(rt);if(rt.version!==Vt.__version||pt===!0){e.activeTexture(i.TEXTURE0+q);let At=de.getPrimaries(de.workingColorSpace),Lt=M.colorSpace===ui?null:de.getPrimaries(M.colorSpace),le=M.colorSpace===ui||At===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let bt=x(M.image,!1,s.maxTextureSize);bt=wt(M,bt);let St=r.convert(M.format,M.colorSpace),Xt=r.convert(M.type),Zt=w(M.internalFormat,St,Xt,M.colorSpace,M.isVideoTexture);$t(lt,M);let Ut,ce=M.mipmaps,k=M.isVideoTexture!==!0,Y=Vt.__version===void 0||pt===!0,R=rt.dataReady,Z=U(M,bt);if(M.isDepthTexture)Zt=y(M.format===Es,M.type),Y&&(k?e.texStorage2D(i.TEXTURE_2D,1,Zt,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,Zt,bt.width,bt.height,0,St,Xt,null));else if(M.isDataTexture)if(ce.length>0){k&&Y&&e.texStorage2D(i.TEXTURE_2D,Z,Zt,ce[0].width,ce[0].height);for(let O=0,J=ce.length;O<J;O++)Ut=ce[O],k?R&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,Ut.width,Ut.height,St,Xt,Ut.data):e.texImage2D(i.TEXTURE_2D,O,Zt,Ut.width,Ut.height,0,St,Xt,Ut.data);M.generateMipmaps=!1}else k?(Y&&e.texStorage2D(i.TEXTURE_2D,Z,Zt,bt.width,bt.height),R&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,St,Xt,bt.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,bt.width,bt.height,0,St,Xt,bt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){k&&Y&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Zt,ce[0].width,ce[0].height,bt.depth);for(let O=0,J=ce.length;O<J;O++)if(Ut=ce[O],M.format!==Mn)if(St!==null)if(k){if(R)if(M.layerUpdates.size>0){let it=Yh(Ut.width,Ut.height,M.format,M.type);for(let st of M.layerUpdates){let Mt=Ut.data.subarray(st*it/Ut.data.BYTES_PER_ELEMENT,(st+1)*it/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,st,Ut.width,Ut.height,1,St,Mt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,Ut.width,Ut.height,bt.depth,St,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,O,Zt,Ut.width,Ut.height,bt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?R&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,Ut.width,Ut.height,bt.depth,St,Xt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,O,Zt,Ut.width,Ut.height,bt.depth,0,St,Xt,Ut.data)}else{k&&Y&&e.texStorage2D(i.TEXTURE_2D,Z,Zt,ce[0].width,ce[0].height);for(let O=0,J=ce.length;O<J;O++)Ut=ce[O],M.format!==Mn?St!==null?k?R&&e.compressedTexSubImage2D(i.TEXTURE_2D,O,0,0,Ut.width,Ut.height,St,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,O,Zt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?R&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,Ut.width,Ut.height,St,Xt,Ut.data):e.texImage2D(i.TEXTURE_2D,O,Zt,Ut.width,Ut.height,0,St,Xt,Ut.data)}else if(M.isDataArrayTexture)if(k){if(Y&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Zt,bt.width,bt.height,bt.depth),R)if(M.layerUpdates.size>0){let O=Yh(bt.width,bt.height,M.format,M.type);for(let J of M.layerUpdates){let it=bt.data.subarray(J*O/bt.data.BYTES_PER_ELEMENT,(J+1)*O/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,bt.width,bt.height,1,St,Xt,it)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,St,Xt,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,bt.width,bt.height,bt.depth,0,St,Xt,bt.data);else if(M.isData3DTexture)k?(Y&&e.texStorage3D(i.TEXTURE_3D,Z,Zt,bt.width,bt.height,bt.depth),R&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,St,Xt,bt.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,bt.width,bt.height,bt.depth,0,St,Xt,bt.data);else if(M.isFramebufferTexture){if(Y)if(k)e.texStorage2D(i.TEXTURE_2D,Z,Zt,bt.width,bt.height);else{let O=bt.width,J=bt.height;for(let it=0;it<Z;it++)e.texImage2D(i.TEXTURE_2D,it,Zt,O,J,0,St,Xt,null),O>>=1,J>>=1}}else if(ce.length>0){if(k&&Y){let O=ct(ce[0]);e.texStorage2D(i.TEXTURE_2D,Z,Zt,O.width,O.height)}for(let O=0,J=ce.length;O<J;O++)Ut=ce[O],k?R&&e.texSubImage2D(i.TEXTURE_2D,O,0,0,St,Xt,Ut):e.texImage2D(i.TEXTURE_2D,O,Zt,St,Xt,Ut);M.generateMipmaps=!1}else if(k){if(Y){let O=ct(bt);e.texStorage2D(i.TEXTURE_2D,Z,Zt,O.width,O.height)}R&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Xt,bt)}else e.texImage2D(i.TEXTURE_2D,0,Zt,St,Xt,bt);m(M)&&h(lt),Vt.__version=rt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function mt(C,M,q){if(M.image.length!==6)return;let lt=se(C,M),pt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let rt=n.get(pt);if(pt.version!==rt.__version||lt===!0){e.activeTexture(i.TEXTURE0+q);let Vt=de.getPrimaries(de.workingColorSpace),At=M.colorSpace===ui?null:de.getPrimaries(M.colorSpace),Lt=M.colorSpace===ui||Vt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let le=M.isCompressedTexture||M.image[0].isCompressedTexture,bt=M.image[0]&&M.image[0].isDataTexture,St=[];for(let J=0;J<6;J++)!le&&!bt?St[J]=x(M.image[J],!0,s.maxCubemapSize):St[J]=bt?M.image[J].image:M.image[J],St[J]=wt(M,St[J]);let Xt=St[0],Zt=r.convert(M.format,M.colorSpace),Ut=r.convert(M.type),ce=w(M.internalFormat,Zt,Ut,M.colorSpace),k=M.isVideoTexture!==!0,Y=rt.__version===void 0||lt===!0,R=pt.dataReady,Z=U(M,Xt);$t(i.TEXTURE_CUBE_MAP,M);let O;if(le){k&&Y&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Z,ce,Xt.width,Xt.height);for(let J=0;J<6;J++){O=St[J].mipmaps;for(let it=0;it<O.length;it++){let st=O[it];M.format!==Mn?Zt!==null?k?R&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,it,0,0,st.width,st.height,Zt,st.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,it,ce,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,it,0,0,st.width,st.height,Zt,Ut,st.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,it,ce,st.width,st.height,0,Zt,Ut,st.data)}}}else{if(O=M.mipmaps,k&&Y){O.length>0&&Z++;let J=ct(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Z,ce,J.width,J.height)}for(let J=0;J<6;J++)if(bt){k?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,St[J].width,St[J].height,Zt,Ut,St[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ce,St[J].width,St[J].height,0,Zt,Ut,St[J].data);for(let it=0;it<O.length;it++){let Mt=O[it].image[J].image;k?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,it+1,0,0,Mt.width,Mt.height,Zt,Ut,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,it+1,ce,Mt.width,Mt.height,0,Zt,Ut,Mt.data)}}else{k?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Zt,Ut,St[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ce,Zt,Ut,St[J]);for(let it=0;it<O.length;it++){let st=O[it];k?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,it+1,0,0,Zt,Ut,st.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,it+1,ce,Zt,Ut,st.image[J])}}}m(M)&&h(i.TEXTURE_CUBE_MAP),rt.__version=pt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Et(C,M,q,lt,pt,rt){let Vt=r.convert(q.format,q.colorSpace),At=r.convert(q.type),Lt=w(q.internalFormat,Vt,At,q.colorSpace),le=n.get(M),bt=n.get(q);if(bt.__renderTarget=M,!le.__hasExternalTextures){let St=Math.max(1,M.width>>rt),Xt=Math.max(1,M.height>>rt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,rt,Lt,St,Xt,M.depth,0,Vt,At,null):e.texImage2D(pt,rt,Lt,St,Xt,0,Vt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ht(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,pt,bt.__webglTexture,0,ot(M)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,pt,bt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(C,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let lt=M.depthTexture,pt=lt&&lt.isDepthTexture?lt.type:null,rt=y(M.stencilBuffer,pt),Vt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=ot(M);ht(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,rt,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,rt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,rt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Vt,i.RENDERBUFFER,C)}else{let lt=M.textures;for(let pt=0;pt<lt.length;pt++){let rt=lt[pt],Vt=r.convert(rt.format,rt.colorSpace),At=r.convert(rt.type),Lt=w(rt.internalFormat,Vt,At,rt.colorSpace),le=ot(M);q&&ht(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Lt,M.width,M.height):ht(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let lt=n.get(M.depthTexture);lt.__renderTarget=M,(!lt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let pt=lt.__webglTexture,rt=ot(M);if(M.depthTexture.format===vs)ht(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(M.depthTexture.format===Es)ht(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function ft(C){let M=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let lt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),lt){let pt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,lt.removeEventListener("dispose",pt)};lt.addEventListener("dispose",pt),M.__depthDisposeCallback=pt}M.__boundDepthTexture=lt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");tt(M.__webglFramebuffer,C)}else if(q){M.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[lt]),M.__webglDepthbuffer[lt]===void 0)M.__webglDepthbuffer[lt]=i.createRenderbuffer(),H(M.__webglDepthbuffer[lt],C,!1);else{let pt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),H(M.__webglDepthbuffer,C,!1);else{let lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(C,M,q){let lt=n.get(C);M!==void 0&&Et(lt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ft(C)}function V(C){let M=C.texture,q=n.get(C),lt=n.get(M);C.addEventListener("dispose",T);let pt=C.textures,rt=C.isWebGLCubeRenderTarget===!0,Vt=pt.length>1;if(Vt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=M.version,a.memory.textures++),rt){q.__webglFramebuffer=[];for(let At=0;At<6;At++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[At]=[];for(let Lt=0;Lt<M.mipmaps.length;Lt++)q.__webglFramebuffer[At][Lt]=i.createFramebuffer()}else q.__webglFramebuffer[At]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let At=0;At<M.mipmaps.length;At++)q.__webglFramebuffer[At]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Vt)for(let At=0,Lt=pt.length;At<Lt;At++){let le=n.get(pt[At]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ht(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let At=0;At<pt.length;At++){let Lt=pt[At];q.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[At]);let le=r.convert(Lt.format,Lt.colorSpace),bt=r.convert(Lt.type),St=w(Lt.internalFormat,le,bt,Lt.colorSpace,C.isXRRenderTarget===!0),Xt=ot(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,St,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,q.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),H(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),$t(i.TEXTURE_CUBE_MAP,M);for(let At=0;At<6;At++)if(M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)Et(q.__webglFramebuffer[At][Lt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Lt);else Et(q.__webglFramebuffer[At],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);m(M)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let At=0,Lt=pt.length;At<Lt;At++){let le=pt[At],bt=n.get(le);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),$t(i.TEXTURE_2D,le),Et(q.__webglFramebuffer,C,le,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),m(le)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(At=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,lt.__webglTexture),$t(At,M),M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)Et(q.__webglFramebuffer[Lt],C,M,i.COLOR_ATTACHMENT0,At,Lt);else Et(q.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,At,0);m(M)&&h(At),e.unbindTexture()}C.depthBuffer&&ft(C)}function et(C){let M=C.textures;for(let q=0,lt=M.length;q<lt;q++){let pt=M[q];if(m(pt)){let rt=_(C),Vt=n.get(pt).__webglTexture;e.bindTexture(rt,Vt),h(rt),e.unbindTexture()}}}let D=[],A=[];function at(C){if(C.samples>0){if(ht(C)===!1){let M=C.textures,q=C.width,lt=C.height,pt=i.COLOR_BUFFER_BIT,rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=n.get(C),At=M.length>1;if(At)for(let Lt=0;Lt<M.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Lt=0;Lt<M.length;Lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Lt]);let le=n.get(M[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,q,lt,0,0,q,lt,pt,i.NEAREST),l===!0&&(D.length=0,A.length=0,D.push(i.COLOR_ATTACHMENT0+Lt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(D.push(rt),A.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,D))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Lt=0;Lt<M.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Lt]);let le=n.get(M[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ot(C){return Math.min(s.maxSamples,C.samples)}function ht(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ut(C){let M=a.render.frame;d.get(C)!==M&&(d.set(C,M),C.update())}function wt(C,M){let q=C.colorSpace,lt=C.format,pt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Cs&&q!==ui&&(de.getTransfer(q)===ve?(lt!==Mn||pt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=$,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=dt,this.setTextureCube=Q,this.rebindTextures=_t,this.setupRenderTarget=V,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ht}function Vx(i,t){function e(n,s=ui){let r,a=de.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.BYTE;if(n===hu)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===du)return i.ALPHA;if(n===fu)return i.RGB;if(n===Mn)return i.RGBA;if(n===pu)return i.LUMINANCE;if(n===mu)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===gu)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===xu)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===Qr||n===ta||n===ea||n===na)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Zo||n===Ko||n===Jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Qo||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jo||n===Qo)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===ml||n===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ia)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_u||n===xl||n===_l||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ol=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},on=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hx={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),h=this._getHandJoint(c,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:Gx,fragmentShader:Wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new pa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,f=null,u=null,p=null,g=null,x=new kl,m=e.getContextAttributes(),h=null,_=null,w=[],y=[],U=new Ot,P=null,T=new We;T.viewport=new Re;let I=new We;I.viewport=new Re;let v=[T,I],b=new Ol,L=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let mt=w[nt];return mt===void 0&&(mt=new Ks,w[nt]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(nt){let mt=w[nt];return mt===void 0&&(mt=new Ks,w[nt]=mt),mt.getGripSpace()},this.getHand=function(nt){let mt=w[nt];return mt===void 0&&(mt=new Ks,w[nt]=mt),mt.getHandSpace()};function G(nt){let mt=y.indexOf(nt.inputSource);if(mt===-1)return;let Et=w[mt];Et!==void 0&&(Et.update(nt.inputSource,nt.frame,c||a),Et.dispatchEvent({type:nt.type,data:nt.inputSource}))}function N(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",X);for(let nt=0;nt<w.length;nt++){let mt=y[nt];mt!==null&&(y[nt]=null,w[nt].disconnect(mt))}L=null,$=null,x.reset(),t.setRenderTarget(h),p=null,u=null,f=null,s=null,_=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",N),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Jn(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let mt=null,Et=null,H=null;m.depth&&(H=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=m.stencil?Es:vs,Et=m.stencil?ws:ki);let tt={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Jn(u.textureWidth,u.textureHeight,{format:Mn,type:Zn,depthTexture:new ga(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(nt){for(let mt=0;mt<nt.removed.length;mt++){let Et=nt.removed[mt],H=y.indexOf(Et);H>=0&&(y[H]=null,w[H].disconnect(Et))}for(let mt=0;mt<nt.added.length;mt++){let Et=nt.added[mt],H=y.indexOf(Et);if(H===-1){for(let ft=0;ft<w.length;ft++)if(ft>=y.length){y.push(Et),H=ft;break}else if(y[ft]===null){y[ft]=Et,H=ft;break}if(H===-1)break}let tt=w[H];tt&&tt.connect(Et)}}let K=new B,dt=new B;function Q(nt,mt,Et){K.setFromMatrixPosition(mt.matrixWorld),dt.setFromMatrixPosition(Et.matrixWorld);let H=K.distanceTo(dt),tt=mt.projectionMatrix.elements,ft=Et.projectionMatrix.elements,_t=tt[14]/(tt[10]-1),V=tt[14]/(tt[10]+1),et=(tt[9]+1)/tt[5],D=(tt[9]-1)/tt[5],A=(tt[8]-1)/tt[0],at=(ft[8]+1)/ft[0],ot=_t*A,ht=_t*at,ut=H/(-A+at),wt=ut*-A;if(mt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(wt),nt.translateZ(ut),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),tt[10]===-1)nt.projectionMatrix.copy(mt.projectionMatrix),nt.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let ct=_t+ut,C=V+ut,M=ot-wt,q=ht+(H-wt),lt=et*V/C*ct,pt=D*V/C*ct;nt.projectionMatrix.makePerspective(M,q,lt,pt,ct,C),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function xt(nt,mt){mt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(mt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let mt=nt.near,Et=nt.far;x.texture!==null&&(x.depthNear>0&&(mt=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),b.near=I.near=T.near=mt,b.far=I.far=T.far=Et,(L!==b.near||$!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,$=b.far),T.layers.mask=nt.layers.mask|2,I.layers.mask=nt.layers.mask|4,b.layers.mask=T.layers.mask|I.layers.mask;let H=nt.parent,tt=b.cameras;xt(b,H);for(let ft=0;ft<tt.length;ft++)xt(tt[ft],H);tt.length===2?Q(b,T,I):b.projectionMatrix.copy(T.projectionMatrix),gt(nt,b,H)};function gt(nt,mt,Et){Et===null?nt.matrix.copy(mt.matrixWorld):(nt.matrix.copy(Et.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(mt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(mt.projectionMatrix),nt.projectionMatrixInverse.copy(mt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=tr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let It=null;function $t(nt,mt){if(d=mt.getViewerPose(c||a),g=mt,d!==null){let Et=d.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let H=!1;Et.length!==b.cameras.length&&(b.cameras.length=0,H=!0);for(let ft=0;ft<Et.length;ft++){let _t=Et[ft],V=null;if(p!==null)V=p.getViewport(_t);else{let D=f.getViewSubImage(u,_t);V=D.viewport,ft===0&&(t.setRenderTargetTextures(_,D.colorTexture,u.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(_))}let et=v[ft];et===void 0&&(et=new We,et.layers.enable(ft),et.viewport=new Re,v[ft]=et),et.matrix.fromArray(_t.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(_t.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(V.x,V.y,V.width,V.height),ft===0&&(b.matrix.copy(et.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),H===!0&&b.cameras.push(et)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")){let ft=f.getDepthInformation(Et[0]);ft&&ft.isValid&&ft.texture&&x.init(t,ft,s.renderState)}}for(let Et=0;Et<w.length;Et++){let H=y[Et],tt=w[Et];H!==null&&tt!==void 0&&tt.update(H,mt,c||a)}It&&It(nt,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),g=null}let se=new wu;se.setAnimationLoop($t),this.setAnimationLoop=function(nt){It=nt},this.dispose=function(){}}},Ii=new jn,Xx=new Ae;function $x(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Su(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,_,w,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),f(m,h)):h.isMeshPhongMaterial?(r(m,h),d(m,h)):h.isMeshStandardMaterial?(r(m,h),u(m,h),h.isMeshPhysicalMaterial&&p(m,h,y)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),x(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,_,w):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Ve&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Ve&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let _=t.get(h),w=_.envMap,y=_.envMapRotation;w&&(m.envMap.value=w,Ii.copy(y),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(Ii)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,_,w){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=w*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function d(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,_){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ve&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){let _=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let y=w.program;n.uniformBlockBinding(_,y)}function c(_,w){let y=s[_.id];y===void 0&&(g(_),y=d(_),s[_.id]=y,_.addEventListener("dispose",m));let U=w.program;n.updateUBOMapping(_,U);let P=t.render.frame;r[_.id]!==P&&(u(_),r[_.id]=P)}function d(_){let w=f();_.__bindingPointIndex=w;let y=i.createBuffer(),U=_.__size,P=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,U,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let w=s[_.id],y=_.uniforms,U=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let P=0,T=y.length;P<T;P++){let I=Array.isArray(y[P])?y[P]:[y[P]];for(let v=0,b=I.length;v<b;v++){let L=I[v];if(p(L,P,v,U)===!0){let $=L.__offset,G=Array.isArray(L.value)?L.value:[L.value],N=0;for(let X=0;X<G.length;X++){let K=G[X],dt=x(K);typeof K=="number"||typeof K=="boolean"?(L.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,$+N,L.__data)):K.isMatrix3?(L.__data[0]=K.elements[0],L.__data[1]=K.elements[1],L.__data[2]=K.elements[2],L.__data[3]=0,L.__data[4]=K.elements[3],L.__data[5]=K.elements[4],L.__data[6]=K.elements[5],L.__data[7]=0,L.__data[8]=K.elements[6],L.__data[9]=K.elements[7],L.__data[10]=K.elements[8],L.__data[11]=0):(K.toArray(L.__data,N),N+=dt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,w,y,U){let P=_.value,T=w+"_"+y;if(U[T]===void 0)return typeof P=="number"||typeof P=="boolean"?U[T]=P:U[T]=P.clone(),!0;{let I=U[T];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return U[T]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function g(_){let w=_.uniforms,y=0,U=16;for(let T=0,I=w.length;T<I;T++){let v=Array.isArray(w[T])?w[T]:[w[T]];for(let b=0,L=v.length;b<L;b++){let $=v[b],G=Array.isArray($.value)?$.value:[$.value];for(let N=0,X=G.length;N<X;N++){let K=G[N],dt=x(K),Q=y%U,xt=Q%dt.boundary,gt=Q+xt;y+=xt,gt!==0&&U-gt<dt.storage&&(y+=U-gt),$.__data=new Float32Array(dt.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=y,y+=dt.storage}}}let P=y%U;return P>0&&(y+=U-P),_.__size=y,_.__cache={},this}function x(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function m(_){let w=_.target;w.removeEventListener("dispose",m);let y=a.indexOf(w.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function h(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}var xa=class{constructor(t={}){let{canvas:e=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,h=null,_=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=pi,this.toneMappingExposure=1;let y=this,U=!1,P=0,T=0,I=null,v=-1,b=null,L=new Re,$=new Re,G=null,N=new ue(0),X=0,K=e.width,dt=e.height,Q=1,xt=null,gt=null,It=new Re(0,0,K,dt),$t=new Re(0,0,K,dt),se=!1,nt=new fa,mt=!1,Et=!1,H=new Ae,tt=new Ae,ft=new B,_t=new Re,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function D(){return I===null?Q:1}let A=n;function at(E,z){return e.getContext(E,z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",it,!1),e.addEventListener("webglcontextcreationerror",st,!1),A===null){let z="webgl2";if(A=at(z,E),A===null)throw at(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ot,ht,ut,wt,ct,C,M,q,lt,pt,rt,Vt,At,Lt,le,bt,St,Xt,Zt,Ut,ce,k,Y,R;function Z(){ot=new c0(A),ot.init(),k=new Vx(A,ot),ht=new i0(A,ot,t,k),ut=new Fx(A,ot),ht.reverseDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),wt=new d0(A),ct=new Ex,C=new zx(A,ot,ut,ct,ht,k,wt),M=new r0(y),q=new l0(y),lt=new vp(A),Y=new e0(A,lt),pt=new h0(A,lt,wt,Y),rt=new p0(A,pt,lt,wt),Zt=new f0(A,ht,C),bt=new s0(ct),Vt=new wx(y,M,q,ot,ht,Y,bt),At=new $x(y,ct),Lt=new Ax,le=new Dx(ot),Xt=new t0(y,M,q,ut,rt,p,l),St=new Ox(y,rt,ht),R=new qx(A,wt,ht,ut),Ut=new n0(A,ot,wt),ce=new u0(A,ot,wt),wt.programs=Vt.programs,y.capabilities=ht,y.extensions=ot,y.properties=ct,y.renderLists=Lt,y.shadowMap=St,y.state=ut,y.info=wt}Z();let O=new Fl(y,A);this.xr=O,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let E=ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(K,dt,!1))},this.getSize=function(E){return E.set(K,dt)},this.setSize=function(E,z,j=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,dt=z,e.width=Math.floor(E*Q),e.height=Math.floor(z*Q),j===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(K*Q,dt*Q).floor()},this.setDrawingBufferSize=function(E,z,j){K=E,dt=z,Q=j,e.width=Math.floor(E*j),e.height=Math.floor(z*j),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(It)},this.setViewport=function(E,z,j,W){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,z,j,W),ut.viewport(L.copy(It).multiplyScalar(Q).round())},this.getScissor=function(E){return E.copy($t)},this.setScissor=function(E,z,j,W){E.isVector4?$t.set(E.x,E.y,E.z,E.w):$t.set(E,z,j,W),ut.scissor($.copy($t).multiplyScalar(Q).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){ut.setScissorTest(se=E)},this.setOpaqueSort=function(E){xt=E},this.setTransparentSort=function(E){gt=E},this.getClearColor=function(E){return E.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(E=!0,z=!0,j=!0){let W=0;if(E){let F=!1;if(I!==null){let yt=I.texture.format;F=yt===uc||yt===hc||yt===cc}if(F){let yt=I.texture.type,Ct=yt===Zn||yt===ki||yt===Qs||yt===ws||yt===oc||yt===lc,Ft=Xt.getClearColor(),Bt=Xt.getClearAlpha(),Qt=Ft.r,ne=Ft.g,Ht=Ft.b;Ct?(g[0]=Qt,g[1]=ne,g[2]=Ht,g[3]=Bt,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=Qt,x[1]=ne,x[2]=Ht,x[3]=Bt,A.clearBufferiv(A.COLOR,0,x))}else W|=A.COLOR_BUFFER_BIT}z&&(W|=A.DEPTH_BUFFER_BIT),j&&(W|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Lt.dispose(),le.dispose(),ct.dispose(),M.dispose(),q.dispose(),rt.dispose(),Y.dispose(),R.dispose(),Vt.dispose(),O.dispose(),O.removeEventListener("sessionstart",he),O.removeEventListener("sessionend",ae),be.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let E=wt.autoReset,z=St.enabled,j=St.autoUpdate,W=St.needsUpdate,F=St.type;Z(),wt.autoReset=E,St.enabled=z,St.autoUpdate=j,St.needsUpdate=W,St.type=F}function st(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Mt(E){let z=E.target;z.removeEventListener("dispose",Mt),zt(z)}function zt(E){Pt(E),ct.remove(E)}function Pt(E){let z=ct.get(E).programs;z!==void 0&&(z.forEach(function(j){Vt.releaseProgram(j)}),E.isShaderMaterial&&Vt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,j,W,F,yt){z===null&&(z=V);let Ct=F.isMesh&&F.matrixWorld.determinant()<0,Ft=ee(E,z,j,W,F);ut.setMaterial(W,Ct);let Bt=j.index,Qt=1;if(W.wireframe===!0){if(Bt=pt.getWireframeAttribute(j),Bt===void 0)return;Qt=2}let ne=j.drawRange,Ht=j.attributes.position,pe=ne.start*Qt,Se=(ne.start+ne.count)*Qt;yt!==null&&(pe=Math.max(pe,yt.start*Qt),Se=Math.min(Se,(yt.start+yt.count)*Qt)),Bt!==null?(pe=Math.max(pe,0),Se=Math.min(Se,Bt.count)):Ht!=null&&(pe=Math.max(pe,0),Se=Math.min(Se,Ht.count));let we=Se-pe;if(we<0||we===1/0)return;Y.setup(F,W,Ft,j,Bt);let Je,ge=Ut;if(Bt!==null&&(Je=lt.get(Bt),ge=ce,ge.setIndex(Je)),F.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*D()),ge.setMode(A.LINES)):ge.setMode(A.TRIANGLES);else if(F.isLine){let Wt=W.linewidth;Wt===void 0&&(Wt=1),ut.setLineWidth(Wt*D()),F.isLineSegments?ge.setMode(A.LINES):F.isLineLoop?ge.setMode(A.LINE_LOOP):ge.setMode(A.LINE_STRIP)}else F.isPoints?ge.setMode(A.POINTS):F.isSprite&&ge.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ge.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ge.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Wt=F._multiDrawStarts,Fn=F._multiDrawCounts,xe=F._multiDrawCount,mn=Bt?lt.get(Bt).bytesPerElement:1,Zi=ct.get(W).currentProgram.getUniforms();for(let nn=0;nn<xe;nn++)Zi.setValue(A,"_gl_DrawID",nn),ge.render(Wt[nn]/mn,Fn[nn])}else if(F.isInstancedMesh)ge.renderInstances(pe,we,F.count);else if(j.isInstancedBufferGeometry){let Wt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fn=Math.min(j.instanceCount,Wt);ge.renderInstances(pe,we,Fn)}else ge.render(pe,we)};function Tt(E,z,j){E.transparent===!0&&E.side===yn&&E.forceSinglePass===!1?(E.side=Ve,E.needsUpdate=!0,oe(E,z,j),E.side=mi,E.needsUpdate=!0,oe(E,z,j),E.side=yn):oe(E,z,j)}this.compile=function(E,z,j=null){j===null&&(j=E),h=le.get(j),h.init(z),w.push(h),j.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),E!==j&&E.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),h.setupLights();let W=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let yt=F.material;if(yt)if(Array.isArray(yt))for(let Ct=0;Ct<yt.length;Ct++){let Ft=yt[Ct];Tt(Ft,j,F),W.add(Ft)}else Tt(yt,j,F),W.add(yt)}),w.pop(),h=null,W},this.compileAsync=function(E,z,j=null){let W=this.compile(E,z,j);return new Promise(F=>{function yt(){if(W.forEach(function(Ct){ct.get(Ct).currentProgram.isReady()&&W.delete(Ct)}),W.size===0){F(E);return}setTimeout(yt,10)}ot.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let kt=null;function Yt(E){kt&&kt(E)}function he(){be.stop()}function ae(){be.start()}let be=new wu;be.setAnimationLoop(Yt),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(E){kt=E,O.setAnimationLoop(E),E===null?be.stop():be.start()},O.addEventListener("sessionstart",he),O.addEventListener("sessionend",ae),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(z),z=O.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,I),h=le.get(E,w.length),h.init(z),w.push(h),tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),nt.setFromProjectionMatrix(tt),Et=this.localClippingEnabled,mt=bt.init(this.clippingPlanes,Et),m=Lt.get(E,_.length),m.init(),_.push(m),O.enabled===!0&&O.isPresenting===!0){let yt=y.xr.getDepthSensingMesh();yt!==null&&Ce(yt,z,-1/0,y.sortObjects)}Ce(E,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(xt,gt),et=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,et&&Xt.addToRenderList(m,E),this.info.render.frame++,mt===!0&&bt.beginShadows();let j=h.state.shadowsArray;St.render(j,E,z),mt===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(h.setupLights(),z.isArrayCamera){let yt=z.cameras;if(F.length>0)for(let Ct=0,Ft=yt.length;Ct<Ft;Ct++){let Bt=yt[Ct];Jt(W,F,E,Bt)}et&&Xt.render(E);for(let Ct=0,Ft=yt.length;Ct<Ft;Ct++){let Bt=yt[Ct];fe(m,E,Bt,Bt.viewport)}}else F.length>0&&Jt(W,F,E,z),et&&Xt.render(E),fe(m,E,z);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(y,E,z),Y.resetDefaultState(),v=-1,b=null,w.pop(),w.length>0?(h=w[w.length-1],mt===!0&&bt.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Ce(E,z,j,W){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||nt.intersectsSprite(E)){W&&_t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(tt);let Ct=rt.update(E),Ft=E.material;Ft.visible&&m.push(E,Ct,Ft,j,_t.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||nt.intersectsObject(E))){let Ct=rt.update(E),Ft=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),_t.copy(E.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),_t.copy(Ct.boundingSphere.center)),_t.applyMatrix4(E.matrixWorld).applyMatrix4(tt)),Array.isArray(Ft)){let Bt=Ct.groups;for(let Qt=0,ne=Bt.length;Qt<ne;Qt++){let Ht=Bt[Qt],pe=Ft[Ht.materialIndex];pe&&pe.visible&&m.push(E,Ct,pe,j,_t.z,Ht)}}else Ft.visible&&m.push(E,Ct,Ft,j,_t.z,null)}}let yt=E.children;for(let Ct=0,Ft=yt.length;Ct<Ft;Ct++)Ce(yt[Ct],z,j,W)}function fe(E,z,j,W){let F=E.opaque,yt=E.transmissive,Ct=E.transparent;h.setupLightsView(j),mt===!0&&bt.setGlobalState(y.clippingPlanes,j),W&&ut.viewport(L.copy(W)),F.length>0&&qt(F,z,j),yt.length>0&&qt(yt,z,j),Ct.length>0&&qt(Ct,z,j),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Jt(E,z,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[W.id]===void 0&&(h.state.transmissionRenderTarget[W.id]=new Jn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?lr:Zn,minFilter:Oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let yt=h.state.transmissionRenderTarget[W.id],Ct=W.viewport||L;yt.setSize(Ct.z,Ct.w);let Ft=y.getRenderTarget();y.setRenderTarget(yt),y.getClearColor(N),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),et&&Xt.render(j);let Bt=y.toneMapping;y.toneMapping=pi;let Qt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),h.setupLightsView(W),mt===!0&&bt.setGlobalState(y.clippingPlanes,W),qt(E,j,W),C.updateMultisampleRenderTarget(yt),C.updateRenderTargetMipmap(yt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Ht=0,pe=z.length;Ht<pe;Ht++){let Se=z[Ht],we=Se.object,Je=Se.geometry,ge=Se.material,Wt=Se.group;if(ge.side===yn&&we.layers.test(W.layers)){let Fn=ge.side;ge.side=Ve,ge.needsUpdate=!0,jt(we,j,W,Je,ge,Wt),ge.side=Fn,ge.needsUpdate=!0,ne=!0}}ne===!0&&(C.updateMultisampleRenderTarget(yt),C.updateRenderTargetMipmap(yt))}y.setRenderTarget(Ft),y.setClearColor(N,X),Qt!==void 0&&(W.viewport=Qt),y.toneMapping=Bt}function qt(E,z,j){let W=z.isScene===!0?z.overrideMaterial:null;for(let F=0,yt=E.length;F<yt;F++){let Ct=E[F],Ft=Ct.object,Bt=Ct.geometry,Qt=W===null?Ct.material:W,ne=Ct.group;Ft.layers.test(j.layers)&&jt(Ft,z,j,Bt,Qt,ne)}}function jt(E,z,j,W,F,yt){E.onBeforeRender(y,z,j,W,F,yt),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(y,z,j,W,E,yt),F.transparent===!0&&F.side===yn&&F.forceSinglePass===!1?(F.side=Ve,F.needsUpdate=!0,y.renderBufferDirect(j,z,W,F,E,yt),F.side=mi,F.needsUpdate=!0,y.renderBufferDirect(j,z,W,F,E,yt),F.side=yn):y.renderBufferDirect(j,z,W,F,E,yt),E.onAfterRender(y,z,j,W,F,yt)}function oe(E,z,j){z.isScene!==!0&&(z=V);let W=ct.get(E),F=h.state.lights,yt=h.state.shadowsArray,Ct=F.state.version,Ft=Vt.getParameters(E,F.state,yt,z,j),Bt=Vt.getProgramCacheKey(Ft),Qt=W.programs;W.environment=E.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(E.isMeshStandardMaterial?q:M).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Qt===void 0&&(E.addEventListener("dispose",Mt),Qt=new Map,W.programs=Qt);let ne=Qt.get(Bt);if(ne!==void 0){if(W.currentProgram===ne&&W.lightsStateVersion===Ct)return Gt(E,Ft),ne}else Ft.uniforms=Vt.getUniforms(E),E.onBeforeCompile(Ft,y),ne=Vt.acquireProgram(Ft,Bt),Qt.set(Bt,ne),W.uniforms=Ft.uniforms;let Ht=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=bt.uniform),Gt(E,Ft),W.needsLights=Me(E),W.lightsStateVersion=Ct,W.needsLights&&(Ht.ambientLightColor.value=F.state.ambient,Ht.lightProbe.value=F.state.probe,Ht.directionalLights.value=F.state.directional,Ht.directionalLightShadows.value=F.state.directionalShadow,Ht.spotLights.value=F.state.spot,Ht.spotLightShadows.value=F.state.spotShadow,Ht.rectAreaLights.value=F.state.rectArea,Ht.ltc_1.value=F.state.rectAreaLTC1,Ht.ltc_2.value=F.state.rectAreaLTC2,Ht.pointLights.value=F.state.point,Ht.pointLightShadows.value=F.state.pointShadow,Ht.hemisphereLights.value=F.state.hemi,Ht.directionalShadowMap.value=F.state.directionalShadowMap,Ht.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ht.spotShadowMap.value=F.state.spotShadowMap,Ht.spotLightMatrix.value=F.state.spotLightMatrix,Ht.spotLightMap.value=F.state.spotLightMap,Ht.pointShadowMap.value=F.state.pointShadowMap,Ht.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=ne,W.uniformsList=null,ne}function Dt(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=bs.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Gt(E,z){let j=ct.get(E);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function ee(E,z,j,W,F){z.isScene!==!0&&(z=V),C.resetTextureUnits();let yt=z.fog,Ct=W.isMeshStandardMaterial?z.environment:null,Ft=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Cs,Bt=(W.isMeshStandardMaterial?q:M).get(W.envMap||Ct),Qt=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ne=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ht=!!j.morphAttributes.position,pe=!!j.morphAttributes.normal,Se=!!j.morphAttributes.color,we=pi;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(we=y.toneMapping);let Je=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ge=Je!==void 0?Je.length:0,Wt=ct.get(W),Fn=h.state.lights;if(mt===!0&&(Et===!0||E!==b)){let un=E===b&&W.id===v;bt.setState(W,E,un)}let xe=!1;W.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Fn.state.version||Wt.outputColorSpace!==Ft||F.isBatchedMesh&&Wt.batching===!1||!F.isBatchedMesh&&Wt.batching===!0||F.isBatchedMesh&&Wt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Wt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Wt.instancing===!1||!F.isInstancedMesh&&Wt.instancing===!0||F.isSkinnedMesh&&Wt.skinning===!1||!F.isSkinnedMesh&&Wt.skinning===!0||F.isInstancedMesh&&Wt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Wt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Wt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Wt.instancingMorph===!1&&F.morphTexture!==null||Wt.envMap!==Bt||W.fog===!0&&Wt.fog!==yt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==bt.numPlanes||Wt.numIntersection!==bt.numIntersection)||Wt.vertexAlphas!==Qt||Wt.vertexTangents!==ne||Wt.morphTargets!==Ht||Wt.morphNormals!==pe||Wt.morphColors!==Se||Wt.toneMapping!==we||Wt.morphTargetsCount!==ge)&&(xe=!0):(xe=!0,Wt.__version=W.version);let mn=Wt.currentProgram;xe===!0&&(mn=oe(W,z,F));let Zi=!1,nn=!1,Ds=!1,Ee=mn.getUniforms(),In=Wt.uniforms;if(ut.useProgram(mn.program)&&(Zi=!0,nn=!0,Ds=!0),W.id!==v&&(v=W.id,nn=!0),Zi||b!==E){ut.buffers.depth.getReversed()?(H.copy(E.projectionMatrix),Qf(H),tp(H),Ee.setValue(A,"projectionMatrix",H)):Ee.setValue(A,"projectionMatrix",E.projectionMatrix),Ee.setValue(A,"viewMatrix",E.matrixWorldInverse);let ni=Ee.map.cameraPosition;ni!==void 0&&ni.setValue(A,ft.setFromMatrixPosition(E.matrixWorld)),ht.logarithmicDepthBuffer&&Ee.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ee.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,nn=!0,Ds=!0)}if(F.isSkinnedMesh){Ee.setOptional(A,F,"bindMatrix"),Ee.setOptional(A,F,"bindMatrixInverse");let un=F.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ee.setValue(A,"boneTexture",un.boneTexture,C))}F.isBatchedMesh&&(Ee.setOptional(A,F,"batchingTexture"),Ee.setValue(A,"batchingTexture",F._matricesTexture,C),Ee.setOptional(A,F,"batchingIdTexture"),Ee.setValue(A,"batchingIdTexture",F._indirectTexture,C),Ee.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&Ee.setValue(A,"batchingColorTexture",F._colorsTexture,C));let Us=j.morphAttributes;if((Us.position!==void 0||Us.normal!==void 0||Us.color!==void 0)&&Zt.update(F,j,mn),(nn||Wt.receiveShadow!==F.receiveShadow)&&(Wt.receiveShadow=F.receiveShadow,Ee.setValue(A,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(In.envMap.value=Bt,In.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(In.envMapIntensity.value=z.environmentIntensity),nn&&(Ee.setValue(A,"toneMappingExposure",y.toneMappingExposure),Wt.needsLights&&me(In,Ds),yt&&W.fog===!0&&At.refreshFogUniforms(In,yt),At.refreshMaterialUniforms(In,W,Q,dt,h.state.transmissionRenderTarget[E.id]),bs.upload(A,Dt(Wt),In,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(bs.upload(A,Dt(Wt),In,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ee.setValue(A,"center",F.center),Ee.setValue(A,"modelViewMatrix",F.modelViewMatrix),Ee.setValue(A,"normalMatrix",F.normalMatrix),Ee.setValue(A,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let un=W.uniformsGroups;for(let ni=0,ii=un.length;ni<ii;ni++){let Uc=un[ni];R.update(Uc,mn),R.bind(Uc,mn)}}return mn}function me(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Me(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,z,j){ct.get(E.texture).__webglTexture=z,ct.get(E.depthTexture).__webglTexture=j;let W=ct.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=j===void 0,W.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){let j=ct.get(E);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,j=0){I=E,P=z,T=j;let W=!0,F=null,yt=!1,Ct=!1;if(E){let Bt=ct.get(E);if(Bt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(A.FRAMEBUFFER,null),W=!1;else if(Bt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Bt.__hasExternalTextures)C.rebindTextures(E,ct.get(E.texture).__webglTexture,ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ht=E.depthTexture;if(Bt.__boundDepthTexture!==Ht){if(Ht!==null&&ct.has(Ht)&&(E.width!==Ht.image.width||E.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let Qt=E.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Ct=!0);let ne=ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ne[z])?F=ne[z][j]:F=ne[z],yt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?F=ct.get(E).__webglMultisampledFramebuffer:Array.isArray(ne)?F=ne[j]:F=ne,L.copy(E.viewport),$.copy(E.scissor),G=E.scissorTest}else L.copy(It).multiplyScalar(Q).floor(),$.copy($t).multiplyScalar(Q).floor(),G=se;if(ut.bindFramebuffer(A.FRAMEBUFFER,F)&&W&&ut.drawBuffers(E,F),ut.viewport(L),ut.scissor($),ut.setScissorTest(G),yt){let Bt=ct.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+z,Bt.__webglTexture,j)}else if(Ct){let Bt=ct.get(E.texture),Qt=z||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Bt.__webglTexture,j||0,Qt)}v=-1},this.readRenderTargetPixels=function(E,z,j,W,F,yt,Ct){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ft=Ft[Ct]),Ft){ut.bindFramebuffer(A.FRAMEBUFFER,Ft);try{let Bt=E.texture,Qt=Bt.format,ne=Bt.type;if(!ht.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-W&&j>=0&&j<=E.height-F&&A.readPixels(z,j,W,F,k.convert(Qt),k.convert(ne),yt)}finally{let Bt=I!==null?ct.get(I).__webglFramebuffer:null;ut.bindFramebuffer(A.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,z,j,W,F,yt,Ct){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ft=Ft[Ct]),Ft){let Bt=E.texture,Qt=Bt.format,ne=Bt.type;if(!ht.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-W&&j>=0&&j<=E.height-F){ut.bindFramebuffer(A.FRAMEBUFFER,Ft);let Ht=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ht),A.bufferData(A.PIXEL_PACK_BUFFER,yt.byteLength,A.STREAM_READ),A.readPixels(z,j,W,F,k.convert(Qt),k.convert(ne),0);let pe=I!==null?ct.get(I).__webglFramebuffer:null;ut.bindFramebuffer(A.FRAMEBUFFER,pe);let Se=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await jf(A,Se,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ht),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,yt),A.deleteBuffer(Ht),A.deleteSync(Se),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,j=0){E.isTexture!==!0&&($s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);let W=Math.pow(2,-j),F=Math.floor(E.image.width*W),yt=Math.floor(E.image.height*W),Ct=z!==null?z.x:0,Ft=z!==null?z.y:0;C.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,j,0,0,Ct,Ft,F,yt),ut.unbindTexture()},this.copyTextureToTexture=function(E,z,j=null,W=null,F=0){E.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],z=arguments[2],F=arguments[3]||0,j=null);let yt,Ct,Ft,Bt,Qt,ne,Ht,pe,Se,we=E.isCompressedTexture?E.mipmaps[F]:E.image;j!==null?(yt=j.max.x-j.min.x,Ct=j.max.y-j.min.y,Ft=j.isBox3?j.max.z-j.min.z:1,Bt=j.min.x,Qt=j.min.y,ne=j.isBox3?j.min.z:0):(yt=we.width,Ct=we.height,Ft=we.depth||1,Bt=0,Qt=0,ne=0),W!==null?(Ht=W.x,pe=W.y,Se=W.z):(Ht=0,pe=0,Se=0);let Je=k.convert(z.format),ge=k.convert(z.type),Wt;z.isData3DTexture?(C.setTexture3D(z,0),Wt=A.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),Wt=A.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),Wt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,z.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,z.unpackAlignment);let Fn=A.getParameter(A.UNPACK_ROW_LENGTH),xe=A.getParameter(A.UNPACK_IMAGE_HEIGHT),mn=A.getParameter(A.UNPACK_SKIP_PIXELS),Zi=A.getParameter(A.UNPACK_SKIP_ROWS),nn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,we.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,we.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Bt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Qt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ne);let Ds=E.isDataArrayTexture||E.isData3DTexture,Ee=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let In=ct.get(E),Us=ct.get(z),un=ct.get(In.__renderTarget),ni=ct.get(Us.__renderTarget);ut.bindFramebuffer(A.READ_FRAMEBUFFER,un.__webglFramebuffer),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ii=0;ii<Ft;ii++)Ds&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ct.get(E).__webglTexture,F,ne+ii),E.isDepthTexture?(Ee&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ct.get(z).__webglTexture,F,Se+ii),A.blitFramebuffer(Bt,Qt,yt,Ct,Ht,pe,yt,Ct,A.DEPTH_BUFFER_BIT,A.NEAREST)):Ee?A.copyTexSubImage3D(Wt,F,Ht,pe,Se+ii,Bt,Qt,yt,Ct):A.copyTexSubImage2D(Wt,F,Ht,pe,Se+ii,Bt,Qt,yt,Ct);ut.bindFramebuffer(A.READ_FRAMEBUFFER,null),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Ee?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(Wt,F,Ht,pe,Se,yt,Ct,Ft,Je,ge,we.data):z.isCompressedArrayTexture?A.compressedTexSubImage3D(Wt,F,Ht,pe,Se,yt,Ct,Ft,Je,we.data):A.texSubImage3D(Wt,F,Ht,pe,Se,yt,Ct,Ft,Je,ge,we):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,F,Ht,pe,yt,Ct,Je,ge,we.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,F,Ht,pe,we.width,we.height,Je,we.data):A.texSubImage2D(A.TEXTURE_2D,F,Ht,pe,yt,Ct,Je,ge,we);A.pixelStorei(A.UNPACK_ROW_LENGTH,Fn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,xe),A.pixelStorei(A.UNPACK_SKIP_PIXELS,mn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Zi),A.pixelStorei(A.UNPACK_SKIP_IMAGES,nn),F===0&&z.generateMipmaps&&A.generateMipmap(Wt),ut.unbindTexture()},this.copyTextureToTexture3D=function(E,z,j=null,W=null,F=0){return E.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,W=arguments[1]||null,E=arguments[2],z=arguments[3],F=arguments[4]||0),$s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,j,W,F)},this.initRenderTarget=function(E){ct.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){P=0,T=0,I=null,ut.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var _a=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bl,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qe=new B,va=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ir=class extends Qn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fs,Hs=new B,ps=new B,ms=new B,gs=new Ot,Gs=new Ot,Ru=new Ae,Wr=new B,Ws=new B,Xr=new B,Zh=new Ot,Po=new Ot,Kh=new Ot,ya=class extends Qe{constructor(t=new ir){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bl(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new va(n,3,0,!1)),fs.setAttribute("uv",new va(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new Ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Ru.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;$r(Wr.set(-.5,-.5,0),ms,a,ps,s,r),$r(Ws.set(.5,-.5,0),ms,a,ps,s,r),$r(Xr.set(.5,.5,0),ms,a,ps,s,r),Zh.set(0,0),Po.set(1,0),Kh.set(1,1);let o=t.ray.intersectTriangle(Wr,Ws,Xr,!1,Hs);if(o===null&&($r(Ws.set(-.5,.5,0),ms,a,ps,s,r),Po.set(0,1),o=t.ray.intersectTriangle(Wr,Xr,Ws,!1,Hs),o===null))return;let l=t.ray.origin.distanceTo(Hs);l<t.near||l>t.far||e.push({distance:l,point:Hs.clone(),uv:di.getInterpolation(Hs,Wr,Ws,Xr,Zh,Po,Kh,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function $r(i,t,e,n,s,r){gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Gs.x=r*gs.x-s*gs.y,Gs.y=s*gs.x+r*gs.y):Gs.copy(gs),i.copy(t),i.x+=Gs.x,i.y+=Gs.y,i.applyMatrix4(Ru)}var sr=class extends Qn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ba=new B,Ma=new B,Jh=new Ae,Xs=new xi,qr=new Bi,Io=new B,jh=new B,zl=class extends Qe{constructor(t=new Ke,e=new sr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ba.fromBufferAttribute(e,s-1),Ma.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ba.distanceTo(Ma);t.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,t.ray.intersectsSphere(qr)===!1)return;Jh.copy(s).invert(),Xs.copy(t.ray).applyMatrix4(Jh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let h=d.getX(x),_=d.getX(x+1),w=Yr(this,t,Xs,l,h,_);w&&e.push(w)}if(this.isLineLoop){let x=d.getX(g-1),m=d.getX(p),h=Yr(this,t,Xs,l,x,m);h&&e.push(h)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let h=Yr(this,t,Xs,l,x,x+1);h&&e.push(h)}if(this.isLineLoop){let x=Yr(this,t,Xs,l,g-1,p);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yr(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(ba.fromBufferAttribute(a,s),Ma.fromBufferAttribute(a,r),e.distanceSqToSegment(ba,Ma,Io,jh)>n)return;Io.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Io);if(!(l<t.near||l>t.far))return{distance:l,point:jh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Qh=new B,tu=new B,Sa=class extends zl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Qh.fromBufferAttribute(e,s),tu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qh.distanceTo(tu);t.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rr=class extends Qn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},eu=new Ae,Vl=new xi,Zr=new Bi,Kr=new B,wa=class extends Qe{constructor(t=new Ke,e=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;eu.copy(s).invert(),Vl.copy(t.ray).applyMatrix4(eu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,x=p;g<x;g++){let m=c.getX(g);Kr.fromBufferAttribute(f,m),nu(Kr,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,x=p;g<x;g++)Kr.fromBufferAttribute(f,g),nu(Kr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nu(i,t,e,n,s,r,a){let o=Vl.distanceSqToPoint(i);if(o<e){let l=new B;Vl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ea=class extends cn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,p=(a-d)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ot:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],a=[],o=new B,l=new Ae;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ze(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ze(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ta=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*f+this.aX,c=u*f+p*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hl=class extends Ta{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,f){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+f)+(l-o)/f;u*=d,p*=d,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Jr=new B,Lo=new pc,Do=new pc,Uo=new pc,ar=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Jr.subVectors(s[0],s[1]).add(s[0]),c=Jr);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Lo.initNonuniformCatmullRom(c.x,f.x,u.x,d.x,g,x,m),Do.initNonuniformCatmullRom(c.y,f.y,u.y,d.y,g,x,m),Uo.initNonuniformCatmullRom(c.z,f.z,u.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&(Lo.initCatmullRom(c.x,f.x,u.x,d.x,this.tension),Do.initCatmullRom(c.y,f.y,u.y,d.y,this.tension),Uo.initCatmullRom(c.z,f.z,u.z,d.z,this.tension));return n.set(Lo.calc(l),Do.calc(l),Uo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function iu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Yx(i,t){let e=1-i;return e*e*t}function Zx(i,t){return 2*(1-i)*i*t}function Kx(i,t){return i*i*t}function Js(i,t,e,n){return Yx(i,t)+Zx(i,e)+Kx(i,n)}function Jx(i,t){let e=1-i;return e*e*e*t}function jx(i,t){let e=1-i;return 3*e*e*i*t}function Qx(i,t){return 3*(1-i)*i*i*t}function t_(i,t){return i*i*i*t}function js(i,t,e,n,s){return Jx(i,t)+jx(i,e)+Qx(i,n)+t_(i,s)}var Gl=class extends En{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wl=class extends En{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y),js(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends En{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$l=class extends En{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends En{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends En{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y),Js(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(iu(o,l.x,c.x,d.x,f.x),iu(o,l.y,c.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},e_=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:ar,CubicBezierCurve:Gl,CubicBezierCurve3:Wl,EllipseCurve:Ta,LineCurve:Xl,LineCurve3:$l,QuadraticBezierCurve:ql,QuadraticBezierCurve3:Aa,SplineCurve:Yl});var Ca=class i extends Ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],f=new B,u=new B,p=[],g=[],x=[],m=[];for(let h=0;h<=n;h++){let _=[],w=h/n,y=0;h===0&&a===0?y=.5/e:h===n&&l===Math.PI&&(y=-.5/e);for(let U=0;U<=e;U++){let P=U/e;f.x=-t*Math.cos(s+P*r)*Math.sin(a+w*o),f.y=t*Math.cos(a+w*o),f.z=t*Math.sin(s+P*r)*Math.sin(a+w*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(P+y,1-w),_.push(c++)}d.push(_)}for(let h=0;h<n;h++)for(let _=0;_<e;_++){let w=d[h][_+1],y=d[h][_],U=d[h+1][_],P=d[h+1][_+1];(h!==0||a>0)&&p.push(w,y,P),(h!==n-1||l<Math.PI)&&p.push(y,U,P)}this.setIndex(p),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var or=class i extends Ke{constructor(t=new Aa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new Ot,d=new B,f=[],u=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(p,2));function x(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),_(),h()}function m(w){d=t.getPointAt(w/e,d);let y=a.normals[w],U=a.binormals[w];for(let P=0;P<=s;P++){let T=P/s*Math.PI*2,I=Math.sin(T),v=-Math.cos(T);l.x=v*y.x+I*U.x,l.y=v*y.y+I*U.y,l.z=v*y.z+I*U.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,f.push(o.x,o.y,o.z)}}function h(){for(let w=1;w<=e;w++)for(let y=1;y<=s;y++){let U=(s+1)*(w-1)+(y-1),P=(s+1)*w+(y-1),T=(s+1)*w+y,I=(s+1)*(w-1)+y;g.push(U,P,I),g.push(P,T,I)}}function _(){for(let w=0;w<=e;w++)for(let y=0;y<=s;y++)c.x=w/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new e_[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function jr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function n_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zl=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case th:r=t,o=2*e-n;break;case eh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case th:a=t,l=2*n-e;break;case eh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,h=-u*m+2*u*x-u*g,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,w=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let U=0;U!==o;++U)r[U]=h*a[d+U]+_*a[c+U]+w*a[l+U]+y*a[f+U];return r}},Kl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(s-e),f=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*d;return r}},Jl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case no:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return no}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&n_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===no,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=yl;var zi=class extends Tn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=sa;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Tn{};jl.prototype.ValueTypeName="color";var Ql=class extends Tn{};Ql.prototype.ValueTypeName="number";var tc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends Tn{InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=sa;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Tn{};ec.prototype.ValueTypeName="vector";var nc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){let f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}},i_=new nc,ic=class{constructor(t){this.manager=t!==void 0?t:i_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var mc="\\[\\]\\.:\\/",s_=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",r_="[^"+mc.replace("\\.","")+"]",a_=/((?:WC+[\/:])*)/.source.replace("WC",gc),o_=/(WCOD+)?/.source.replace("WCOD",r_),l_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),c_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),h_=new RegExp("^"+a_+o_+l_+c_+"$"),u_=["material","materials","bones","map"],sc=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(s_,"")}static parseTrackName(t){let e=h_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);u_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=sc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $_=new Float32Array(1);var su=new Ae,Pa=class{constructor(t,e,n=0,s=1/0){this.ray=new xi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(su),this}intersectObject(t,e=!0,n=[]){return rc(t,this,n,e),n.sort(ru),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)rc(t[s],this,n,e);return n.sort(ru),n}};function ru(i,t){return i.distance-t.distance}function rc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)rc(r[a],t,e,!0)}}var Hi=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ze(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ia=class extends Kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Pu={type:"change"},_c={type:"start"},Lu={type:"end"},Na=new xi,Iu=new vn,f_=Math.cos(70*yu.DEG2RAD),Fe=new B,tn=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xc=1e-6,Oa=class extends Ia{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gi.ROTATE,MIDDLE:Gi.DOLLY,RIGHT:Gi.PAN},this.touches={ONE:Wi.ROTATE,TWO:Wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new wn,this._lastTargetPosition=new B,this._quat=new wn().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hi,this._sphericalDelta=new Hi,this._scale=1,this._panOffset=new B,this._rotateStart=new Ot,this._rotateEnd=new Ot,this._rotateDelta=new Ot,this._panStart=new Ot,this._panEnd=new Ot,this._panDelta=new Ot,this._dollyStart=new Ot,this._dollyEnd=new Ot,this._dollyDelta=new Ot,this._dollyDirection=new B,this._mouse=new Ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=m_.bind(this),this._onPointerDown=p_.bind(this),this._onPointerUp=g_.bind(this),this._onContextMenu=S_.bind(this),this._onMouseWheel=v_.bind(this),this._onKeyDown=y_.bind(this),this._onTouchStart=b_.bind(this),this._onTouchMove=M_.bind(this),this._onMouseDown=x_.bind(this),this._onMouseMove=__.bind(this),this._interceptControlDown=w_.bind(this),this._interceptControlUp=E_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pu),this.update(),this.state=ye.NONE}update(t=null){let e=this.object.position;Fe.copy(e).sub(this.target),Fe.applyQuaternion(this._quat),this._spherical.setFromVector3(Fe),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=tn:n>Math.PI&&(n-=tn),s<-Math.PI?s+=tn:s>Math.PI&&(s-=tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Fe.setFromSpherical(this._spherical),Fe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Fe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Fe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Na.origin.copy(this.object.position),Na.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Na.direction))<f_?this.object.lookAt(this.target):(Iu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Na.intersectPlane(Iu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>xc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xc||this._lastTargetPosition.distanceToSquared(this.target)>xc?(this.dispatchEvent(Pu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?tn/60*this.autoRotateSpeed*t:tn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fe.setFromMatrixColumn(e,0),Fe.multiplyScalar(-t),this._panOffset.add(Fe)}_panUp(t,e){this.screenSpacePanning===!0?Fe.setFromMatrixColumn(e,1):(Fe.setFromMatrixColumn(e,0),Fe.crossVectors(this.object.up,Fe)),Fe.multiplyScalar(t),this._panOffset.add(Fe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Fe.copy(s).sub(this.target);let r=Fe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function p_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function m_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function g_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lu),this.state=ye.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function x_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ye.DOLLY;break;case Gi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}break;case Gi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(_c)}function __(i){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function v_(i){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(i.preventDefault(),this.dispatchEvent(_c),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Lu))}function y_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function b_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Wi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ye.TOUCH_ROTATE;break;case Wi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case Wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ye.TOUCH_DOLLY_PAN;break;case Wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(_c)}function M_(i){switch(this._trackPointer(i),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ye.NONE}}function S_(i){this.enabled!==!1&&i.preventDefault()}function w_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function E_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var vc=30,te=(i,t,e)=>new B(i,t,e),yc={polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1};async function Du(i,{onPick:t,onStroke:e,onCamera:n,area:s,still:r}){await Promise.all([document.fonts.load("400 12px B612"),document.fonts.load("700 12px B612")]).catch(()=>{});let a=new xa({antialias:!0,powerPreference:"low-power"});a.setPixelRatio(Math.min(devicePixelRatio,2)),i.append(a.domElement);let o=a.domElement;o.tabIndex=0,o.setAttribute("role","img"),o.setAttribute("aria-label","Gráfico em 3D. Use as setas para percorrer os valores.");let l=new _a,c=new We(vc,1,.1,500),d=new Oa(c,o);d.enableDamping=!r,d.maxPolarAngle=Math.PI/2-.03,d.minDistance=4,d.maxDistance=120;let f=sn("--hand"),u=sn("--doubt"),p=sn("--accent"),g=Array.from({length:17},(k,Y)=>sn(`--ramp-${String(Y).padStart(2,"0")}`)).map(k=>[1,3,5].map(Y=>parseInt(k.slice(Y,Y+2),16)/255)),x=new ue,m=(k,Y,R,Z=1)=>x.setRGB(..._.paint(k,Y,R).map(O=>O*Z),Ze),h=null,_=null,w,y,U,P,T,I,v=[],b=[],L=[],$=[0,0],G=null,N=0,X=!1,K=!1,dt=!1,Q=0,xt=!0,gt=()=>{!Q&&xt&&(Q=requestAnimationFrame(It))};function It(){if(Q=0,!xt||!i.clientWidth)return;let k=$t(performance.now());se(),k&&gt()}function $t(k){let Y=!1;if(G){let R=Math.min(1,(k-G.t0)/320),Z=1-(1-R)**3;c.position.lerpVectors(G.p,G.end,Z),d.target.lerpVectors(G.q,G.target,Z),$=G.o.map((O,J)=>O+(G.off[J]-O)*Z),C(),R===1&&(G=null,n()),Y=!0}if(d.update()&&(Y=!0),y){let R=N?Math.min(1,(k-N)/700):1;y.scale.y=Math.max(.001,1-(1-R)**3);for(let Z of[U,P,T])Z&&(Z.visible=R===1);R===1?N=0:Y=!0}return Y}function se(){let k=c.position.x<0?-1:1,Y=c.position.z<0?-1:1;for(let R of v)R.o.visible=R.s===-(R.a==="x"?k:Y);for(let R of b)R.place(R.o,k,Y);if(T){let R=T.userData;R.lines.forEach(Z=>{Z.o.visible=Z.sx===k&&Z.sz===Y}),R.tag.center.set(k*Y>0?0:1,.5),R.tag.position.set(k*(h.W/2+.12),R.y,-Y*h.D/2),R.xtag?.position.set(R.x,-.08,Y*(h.D/2+.28))}c.updateMatrixWorld(),Vt(),a.render(l,c)}function nt(k,Y){return k&&(l.remove(k),k.traverse(R=>{R.geometry?.dispose(),R.material?.map?.dispose(),R.material?.dispose?.()})),Y&&l.add(Y),gt(),Y}function mt(k,Y,R){let Z=new Ke;return Z.setAttribute("position",new De(k,3)),R&&Z.setAttribute("color",new De(R,3)),Y&&Z.setIndex(Y),Z}let Et=(k,Y,R)=>new Sa(k[0]?.isVector3?new Ke().setFromPoints(k):mt(k),new sr({color:Y,transparent:!0,opacity:R})),H=k=>{let Y=2*Math.tan(vc/2*Math.PI/180)/(i.clientHeight||700);k.scale.set(k.userData.px[0]*Y,k.userData.px[1]*Y,1)};function tt(k,Y){let R=new Ea(k);R.colorSpace=Ze;let Z=new ya(new ir({map:R,depthTest:!1,depthWrite:!1,transparent:!0,sizeAttenuation:!1}));return Z.userData.px=[k.width/Y,k.height/Y],Z.renderOrder=10,H(Z),Z}function ft(k,{color:Y="#fff",background:R,bold:Z}={}){let it=document.createElement("canvas"),st=it.getContext("2d"),Mt=`${Z?700:400} 33px B612, "Segoe UI", sans-serif`,zt=R?5:3;return st.font=Mt,it.width=Math.ceil(st.measureText(k).width)+zt*2*3,it.height=51,st.font=Mt,st.textBaseline="middle",R?(st.fillStyle=R,st.fillRect(0,0,it.width,it.height)):(st.strokeStyle="#000",st.lineWidth=9,st.lineJoin="round",st.strokeText(k,zt*3,it.height/2+3)),st.fillStyle=Y,st.fillText(k,zt*3,it.height/2+3),tt(it,3)}function _t(k,Y=18){let R=document.createElement("canvas");R.width=R.height=Y*3;let Z=R.getContext("2d");return Z.scale(3,3),k(Z,Y),tt(R,3)}let V=()=>_t((k,Y)=>{k.beginPath(),k.moveTo(Y/2,2),k.lineTo(Y-1,Y-2),k.lineTo(1,Y-2),k.closePath(),k.fillStyle=u,k.strokeStyle="#000",k.lineWidth=2,k.lineJoin="round",k.stroke(),k.fill(),k.fillStyle="#000",k.fillRect(Y/2-.9,7,1.8,5),k.fillRect(Y/2-.9,13,1.8,1.8)});function et(k,Y){let{W:R,D:Z,H:O,SZ:J,X:it,Z:st,floor:Mt,range:zt,minor:Pt}=h,Tt=R/2,kt=Z/2,Yt=new on;v=[],b=[];let he=+sn("--grid-wall"),ae=+sn("--grid-minor"),be=st.map((Dt,Gt)=>(Gt-(st.length-1)/2)*J),Ce=it.map((Dt,Gt)=>h.px(Gt)),fe=zt.ticks.map(h.hy),Jt=Dt=>[te(-Tt,Dt,-kt),te(Tt,Dt,-kt),te(Tt,Dt,-kt),te(Tt,Dt,kt),te(Tt,Dt,kt),te(-Tt,Dt,kt),te(-Tt,Dt,kt),te(-Tt,Dt,-kt)],qt=Dt=>[...Ce.flatMap(Gt=>[te(Gt,Dt,-kt),te(Gt,Dt,kt)]),...be.flatMap(Gt=>[te(-Tt,Dt,Gt),te(Tt,Dt,Gt)])];Yt.add(Et([...Jt(Mt),...qt(Mt)],"#fff",+sn("--grid-floor"))),!zt.log&&zt.lo<0&&Yt.add(Et(Jt(h.zero),"#fff",Math.min(1,he*1.6)),Et(qt(h.zero),"#fff",ae));for(let Dt of[-1,1]){let Gt=(ee,me,Me)=>{let E=[],z=[];ee.forEach(F=>{E.push(te(-Tt,F,Dt*kt),te(Tt,F,Dt*kt)),z.push(te(Dt*Tt,F,-kt),te(Dt*Tt,F,kt))}),me&&(E.push(te(-Tt,0,Dt*kt),te(-Tt,O,Dt*kt),te(Tt,0,Dt*kt),te(Tt,O,Dt*kt)),z.push(te(Dt*Tt,0,-kt),te(Dt*Tt,O,-kt),te(Dt*Tt,0,kt),te(Dt*Tt,O,kt)));let j=Et(E,"#fff",Me),W=Et(z,"#fff",Me);v.push({o:j,a:"z",s:Dt},{o:W,a:"x",s:Dt}),Yt.add(j,W)};Gt(fe,!0,he),Pt.length&&Gt(Pt,!1,ae)}let jt=(Dt,Gt,ee)=>{b.push({o:Dt,axis:Gt,place:ee}),Yt.add(Dt)},oe=h.view.kind==="lines"?"sem nome":"";ks(Y).forEach((Dt,Gt)=>jt(ft(Dt),"x",(ee,me,Me)=>{ee.center.set(.5,1),ee.position.set(Ce[Gt],-.08,Me*(kt+.28))})),ks(st.map(Dt=>Dt||oe)).forEach((Dt,Gt)=>Dt&&jt(ft(Dt),"z",(ee,me,Me)=>{ee.center.set(me*Me>0?0:1,.7),ee.position.set(me*(Tt+.22),0,be[Gt])})),k.forEach((Dt,Gt)=>jt(ft(Dt,{color:"#a3afbc"}),"y",(ee,me,Me)=>{ee.center.set(me*Me>0?0:1,.5),ee.position.set(me*(Tt+.12),fe[Gt],-Me*kt)})),w=nt(w,Yt)}function D(k){let Y=Wc(h,_.hidden),R=[],Z=[],O=[],J=[],it=[],st=[];if(!Y.length)return;let Mt=(Pt,Tt,kt)=>{let Yt=R.length/3;for(let[he,ae,be]of Tt)R.push(he,ae,be),m(Y[Pt].r,Y[Pt].c,ae,kt).toArray(Z,Z.length);O.push(Yt,Yt+1,Yt+2,Yt,Yt+2,Yt+3),J.push(Pt,Pt)};Y.forEach((Pt,Tt)=>{let kt=Pt.x-Pt.w/2,Yt=Pt.x+Pt.w/2,he=Pt.z-Pt.d/2,ae=Pt.z+Pt.d/2,be=Pt.y1-Pt.y0,Ce=Math.ceil(be/h.H*16)||1;for(let qt=0;qt<Ce;qt++){let jt=Pt.y0+be*qt/Ce,oe=Pt.y0+be*(qt+1)/Ce;Mt(Tt,[[kt,jt,ae],[Yt,jt,ae],[Yt,oe,ae],[kt,oe,ae]],.84),Mt(Tt,[[Yt,jt,he],[kt,jt,he],[kt,oe,he],[Yt,oe,he]],.84),Mt(Tt,[[Yt,jt,ae],[Yt,jt,he],[Yt,oe,he],[Yt,oe,ae]],.66),Mt(Tt,[[kt,jt,he],[kt,jt,ae],[kt,oe,ae],[kt,oe,he]],.66)}Mt(Tt,[[kt,Pt.y1,ae],[Yt,Pt.y1,ae],[Yt,Pt.y1,he],[kt,Pt.y1,he]],1),Mt(Tt,[[kt,Pt.y0,he],[Yt,Pt.y0,he],[Yt,Pt.y0,ae],[kt,Pt.y0,ae]],.66);let fe=Pt.doubt?st:it,Jt=[[kt,he],[Yt,he],[Yt,ae],[kt,ae]];Jt.forEach(([qt,jt],oe)=>{let[Dt,Gt]=Jt[(oe+1)%4];fe.push(qt,Pt.y0,jt,Dt,Pt.y0,Gt,qt,Pt.y1,jt,Dt,Pt.y1,Gt,qt,Pt.y0,jt,qt,Pt.y1,jt)})});let zt=new Ne(mt(R,O,Z),new fn({vertexColors:!0,...yc}));zt.userData.cell=Pt=>{let Tt=Y[J[Pt.faceIndex]];return[Tt.r,Tt.c]},k.add(zt,Et(it,_.edge,.55),Et(st,u,1)),L.push(zt)}function A(k){let Y=Xc(h,_.hidden),R=h.X.length*h.Z.length>400;if(Y.positions.length){let Z=[];for(let it=1;it<Y.positions.length;it+=3)m(0,0,Y.positions[it]).toArray(Z,Z.length);let O=new Ne(mt(Y.positions,Y.indices,Z),new fn({vertexColors:!0,side:yn,...yc})),J=(it,st,Mt)=>{let zt=0;for(let Pt=1;Pt<it;Pt++)Math.abs(st(Pt)-Mt)<Math.abs(st(zt)-Mt)&&(zt=Pt);return zt};O.userData.cell=it=>[J(h.Z.length,h.pz,it.point.z),J(h.X.length,h.px,it.point.x)],k.add(O),L.push(O)}k.add(Et(Y.net,_.edge,R?.3:.5)),R||at(k,Y.dots,[5,3])}function at(k,Y,R){[["#000",R[0]],["#fff",R[1]]].forEach(([Z,O],J)=>{let it=new rr({color:Z,size:O*a.getPixelRatio(),sizeAttenuation:!1});it.depthFunc=gi,it.onBeforeCompile=Mt=>{Mt.vertexShader=Mt.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 gl_Position.z -= 4.5e-5 * gl_Position.w;`)};let st=new wa(mt(Y),it);st.renderOrder=J,k.add(st)})}function ot(k,Y){let{z:R,runs:Z}=$c(h,_.hidden,Y),O=h.view.markers[Y],J=Math.min(+sn("--ribbon-half-max"),h.SZ*+sn(O?"--ribbon-half":"--ribbon-half-long")),it=+sn("--ribbon-thickness"),st=[],Mt=[],zt=[],Pt=[],Tt=[],kt=[],Yt=[],he=[],ae=(fe,Jt,qt,jt,oe)=>{let Dt=fe.length/3;jt.forEach((Gt,ee)=>{fe.push(...Gt),qt&&m(Y,0,...oe[ee]).toArray(qt,qt.length)}),Jt.push(Dt,Dt+1,Dt+2,Dt,Dt+2,Dt+3)},be=(fe,Jt,qt,jt,oe,Dt,Gt)=>{let ee=R-oe,me=R+oe,Me=(j,W,F)=>qt&&[[j,F],[j,F],[W,F],[W,F]];for(let j=1;j<jt.length;j++){let W=jt[j-1],F=jt[j],yt=W.y+Dt,Ct=F.y+Dt,Ft=W.y-Gt,Bt=F.y-Gt;ae(fe,Jt,qt,[[W.x,yt,ee],[W.x,yt,me],[F.x,Ct,me],[F.x,Ct,ee]],Me(W.y,F.y,1)),ae(fe,Jt,qt,[[W.x,Ft,me],[W.x,Ft,ee],[F.x,Bt,ee],[F.x,Bt,me]],Me(W.y,F.y,.66)),ae(fe,Jt,qt,[[W.x,yt,me],[W.x,Ft,me],[F.x,Bt,me],[F.x,Ct,me]],Me(W.y,F.y,.84)),ae(fe,Jt,qt,[[W.x,Ft,ee],[W.x,yt,ee],[F.x,Ct,ee],[F.x,Bt,ee]],Me(W.y,F.y,.84))}let E=jt[0],z=jt.at(-1);ae(fe,Jt,qt,[[E.x,E.y-Gt,ee],[E.x,E.y-Gt,me],[E.x,E.y+Dt,me],[E.x,E.y+Dt,ee]],Me(E.y,E.y,.66)),ae(fe,Jt,qt,[[z.x,z.y-Gt,me],[z.x,z.y-Gt,ee],[z.x,z.y+Dt,ee],[z.x,z.y+Dt,me]],Me(z.y,z.y,.66))};for(let fe of Z){let Jt=fe.map(Gt=>({...Gt,y:Gt.y+.015}));O&&Jt.forEach(Gt=>he.push(Gt.x,Gt.y+.015,R)),Jt.length===1&&(Jt=[{...Jt[0],x:Jt[0].x-.15},{...Jt[0],x:Jt[0].x+.15}]);let qt=[Jt[0]];for(let Gt=1;Gt<Jt.length;Gt++){let ee=Jt[Gt-1],me=Jt[Gt],Me=Math.max(O?2:1,Math.ceil(Math.abs(me.y-ee.y)/(h.H/16))*2);for(let E=1;E<=Me;E++)qt.push({x:ee.x+(me.x-ee.x)*E/Me,y:ee.y+(me.y-ee.y)*E/Me,doubt:(E-.5)/Me<.5?ee.doubt:me.doubt})}be(st,zt,Mt,qt,J,0,it);let jt=.035,oe=O?jt:0;be(Pt,Tt,null,[{...qt[0],x:qt[0].x-jt},...qt.slice(1,-1),{...qt.at(-1),x:qt.at(-1).x+jt}],J+jt,oe,it+oe);let Dt=(Gt,ee,me,Me)=>(Me.doubt?Yt:kt).push(Gt.x,Gt.y+.01,R+ee,Me.x,Me.y+.01,R+me);for(let Gt=1;Gt<qt.length;Gt++)for(let ee of[-1,1])Dt(qt[Gt-1],ee*J,ee*J,qt[Gt]);for(let Gt of[0,-1])Dt(qt.at(Gt),-J,J,qt.at(Gt))}if(!st.length)return;let Ce=new Ne(mt(st,zt,Mt),new fn({vertexColors:!0,...yc}));Ce.userData.cell=fe=>{let Jt=h.view.x[Y],qt=Jt.map((jt,oe)=>oe).filter(jt=>Un(h.view,_.hidden,Y,jt));return[Y,qt.reduce((jt,oe)=>Math.abs(h.lx(Jt[oe])-fe.point.x)<Math.abs(h.lx(Jt[jt])-fe.point.x)?oe:jt,qt[0])]},k.add(Ce,new Ne(mt(Pt,Tt),new fn({color:"#000",side:Ve}))),k.add(Et(kt,_.edge,.55),Et(Yt,u,1)),L.push(Ce),he.length&&at(k,he,[6,3.5])}function ht(k,Y){if(k.length<2)return;let R=new ar(k.map(it=>it.isVector3?it:te(...it))),Z=Math.min(800,k.length*5),O=+sn("--ink-core-radius"),J=+sn("--ink-casing-radius");Y.add(new Ne(new or(R,Z,J,8),new fn({color:"#000",side:Ve})),new Ne(new or(R,Z,O,8),new fn({color:f})));for(let it of[R.points[0],R.points.at(-1)]){let st=new Ne(new Ca(O,10,8),new fn({color:f}));st.position.copy(it),Y.add(st)}}function ut(){let k=new on;for(let Y of _.strokes)Y.parts.every(([R,Z])=>Un(h.view,_.hidden,R,Z))&&Y.runs.forEach(R=>ht(R,k));P=nt(P,k)}function wt(k,Y,R){if(!k||!h){T=nt(T,null);return}let{W:Z,D:O,floor:J}=h,it=new on,st=h.hy(h.view.values[k[0]][k[1]].v),[Mt,zt]=h.pos(...k),Pt=[],Tt=ft(Y,{color:"#06121a",background:p,bold:!0});Tt.renderOrder=12;let kt=_t((he,ae)=>{for(let[be,Ce]of[["#000",5],["#fff",2]])he.beginPath(),he.arc(ae/2,ae/2,6,0,7),he.strokeStyle=be,he.lineWidth=Ce,he.stroke()});kt.position.set(Mt,st,zt),kt.renderOrder=11,it.add(Tt,kt);for(let he of[-1,1])for(let ae of[-1,1]){let be=-he*Z/2,Ce=-ae*O/2,fe=[te(be,st,-O/2),te(be,st,O/2),te(-Z/2,st,Ce),te(Z/2,st,Ce),te(Mt,st,zt),te(be,st,zt),te(Mt,st,zt),te(Mt,st,Ce)];R&&fe.push(te(Mt,st,zt),te(Mt,J,zt),te(Mt,J,-O/2),te(Mt,J,O/2));let Jt=Et(fe,p,1);Pt.push({o:Jt,sx:he,sz:ae}),it.add(Jt)}let Yt=null;R&&(Yt=ft(R,{color:"#06121a",background:p,bold:!0}),Yt.renderOrder=12,Yt.center.set(.5,1),it.add(Yt)),it.userData={x:Mt,y:st,z:zt,lines:Pt,tag:Tt,xtag:Yt},T=nt(T,it)}function ct(){if(!h)return;let k=new on,Y=new on;L=[],h.view.kind==="lines"?h.view.rows.forEach((R,Z)=>ot(k,Z)):h.view.kind==="matrix"&&_.shape==="surface"?A(k):D(k);for(let[R,Z]of _.doubts){if(!Un(h.view,_.hidden,R,Z))continue;let O=V(),[J,it]=h.pos(R,Z);O.center.set(.5,-.6),O.position.set(J,Math.max(h.zero,h.hy(h.view.values[R][Z].v)),it),Y.add(O)}y=nt(y,k),U=nt(U,Y),ut()}let C=()=>{let k=i.clientWidth,Y=i.clientHeight;c.aspect=k/Y,c.setViewOffset(k,Y,$[0],$[1],k,Y)};function M(){let k=i.clientWidth,Y=i.clientHeight,R=h.side,Z=h.view.kind,O=s(R),J=Math.max(200,k-O.l-O.r),it=Math.max(160,Y-O.t-O.b),st=(Z==="lines"?te(R*.52,.58,.9):Z==="bars"?te(R*.42,.5,.92):te(R*.56,.62,.82)).normalize(),Mt=te(0,h.H*.4,0),zt=new We(vc,k/Y,.1,500),Pt=[];for(let fe of[-1,1])for(let Jt of[-.35,h.H+.1])for(let qt of[-1,1])Pt.push(te(fe*(h.W/2+.5),Jt,qt*(h.D/2+.5)));let Tt=fe=>{zt.position.copy(Mt).addScaledVector(st,fe),zt.lookAt(Mt),zt.updateMatrixWorld();let Jt=Pt.map(oe=>oe.clone().project(zt)),qt=Jt.map(oe=>oe.x*k/2),jt=Jt.map(oe=>-oe.y*Y/2);return[Math.min(...qt),Math.max(...qt),Math.min(...jt),Math.max(...jt)]},kt=6,Yt=118;for(let fe=0;fe<28;fe++){let Jt=(kt+Yt)/2,[qt,jt,oe,Dt]=Tt(Jt);jt-qt>J||Dt-oe>it?kt=Jt:Yt=Jt}let[he,ae,be,Ce]=Tt(Yt);return{end:Mt.clone().addScaledVector(st,Yt),target:Mt,off:[(he+ae)/2-(O.l-O.r)/2,(be+Ce)/2-(O.t-O.b)/2]}}function q(k){if(!h||!i.clientWidth||!i.clientHeight)return;let Y=M();dt=!1,k||r?(c.position.copy(Y.end),d.target.copy(Y.target),$=Y.off,G=null,C(),d.update(),k||n()):G={t0:performance.now(),p:c.position.clone(),q:d.target.clone(),o:[...$],...Y},gt()}function lt(){let k=i.clientWidth,Y=i.clientHeight;!k||!Y||(a.setSize(k,Y),l.traverse(R=>R.isSprite&&H(R)),h&&(dt?($=M().off,C()):q(!0),se()))}let pt=new ResizeObserver(lt);pt.observe(i);let rt=()=>{dt=!0,n()};d.addEventListener("change",gt),d.addEventListener("start",()=>{G=null}),d.addEventListener("end",rt),o.addEventListener("webglcontextrestored",gt);function Vt(){let k=Z=>{let O=Z.clone().project(c);return[O.x*i.clientWidth/2,O.y*i.clientHeight/2]};for(let Z of["x","z"]){let O=b.filter(zt=>zt.axis===Z);if(!O.length)continue;let J=k(O[0].o.position),it=k(O.at(-1).o.position),st=Math.max(1,O.length-1),Mt=qc(O.length,[Math.abs(J[0]-it[0])/st,Math.abs(J[1]-it[1])/st],Math.max(...O.map(zt=>zt.o.userData.px[0])),15);O.forEach((zt,Pt)=>{zt.o.visible=Pt%Mt===0})}let Y=T?.visible&&T.userData,R=Y&&k(Y.tag.position)[1];if(b.filter(Z=>Z.axis==="y").forEach(Z=>{Z.o.visible=!Y||Math.abs(k(Z.o.position)[1]-R)>15}),Y?.xtag){let Z=k(Y.xtag.position);b.filter(O=>O.axis==="x").forEach(O=>{let J=k(O.o.position);Math.abs(J[0]-Z[0])<(O.o.userData.px[0]+Y.xtag.userData.px[0])/2+4&&Math.abs(J[1]-Z[1])<18&&(O.o.visible=!1)})}}let At=new Pa,Lt=new Ot;function le(k){let Y=o.getBoundingClientRect();return Lt.set((k.clientX-Y.left)/Y.width*2-1,-(k.clientY-Y.top)/Y.height*2+1),l.updateMatrixWorld(),c.updateMatrixWorld(),At.setFromCamera(Lt,c),At.intersectObjects(L,!1)[0]}let bt=k=>k.object.userData.cell(k),St=null,Xt=null,Zt=0;function Ut(k){let Y=le(k);if(!Y){St.gap=!0;return}let R=Y.face.normal.clone();R.dot(At.ray.direction)>0&&R.negate();let Z=Y.point.clone().addScaledVector(R,.07),O=St.runs.at(-1),J=O?.at(-1),it=bt(Y);if(h.view.kind==="lines"&&St.row!=null&&St.row!==it[0]&&(St.gap=!0),St.row=it[0],St.parts.some(Mt=>Mt[0]===it[0]&&Mt[1]===it[1])||St.parts.push(it),!O||St.gap||J.distanceTo(Z)>1.1)St.runs.push([Z]);else if(J.distanceTo(Z)>.08)O.push(Z);else return;St.gap=!1;let st=new on;St.runs.forEach(Mt=>ht(Mt,st)),I=nt(I,st)}o.addEventListener("pointerdown",k=>{Xt=[k.clientX,k.clientY],K&&!X&&k.button===0&&h&&(St={runs:[],parts:[],row:null,gap:!1},o.setPointerCapture(k.pointerId),Ut(k))}),o.addEventListener("pointermove",k=>{if(St){Ut(k);return}k.buttons||K||!h||k.timeStamp-Zt<60||(Zt=k.timeStamp,o.style.cursor=le(k)?"pointer":"grab")});let ce=k=>{if(St){let Z=St.runs.filter(J=>J.length>1).map(J=>J.map(it=>it.toArray().map(st=>+st.toFixed(4)))),O=St.parts;St=null,I=nt(I,null),Z.length&&e({runs:Z,parts:O});return}if(k.type==="pointercancel"||K||!h||!Xt||Math.hypot(k.clientX-Xt[0],k.clientY-Xt[1])>4)return;let Y=le(k),R=Y&&bt(Y);t(R&&Un(h.view,_.hidden,...R)?R:null)};return o.addEventListener("pointerup",ce),o.addEventListener("pointercancel",ce),{canvas:o,ramp:g,load(k,Y,R){h=k,T=nt(T,null),I=nt(I,null),et(Y,R),lt()},build(k){_=k,ct()},caliper:wt,fit:q,rise(){N=r?0:performance.now(),gt()},setDrawing(k){K=k,d.enabled=!k||X,o.style.cursor=""},hold(k){X=k,d.enabled=!K||k,o.style.cursor=k?"grab":""},turn(k,Y){let R=new Hi().setFromVector3(c.position.clone().sub(d.target));R.theta+=k*.12,R.phi=Math.min(Math.PI/2-.04,Math.max(.05,R.phi+Y*.08)),c.position.setFromSpherical(R).add(d.target),d.update(),rt(),gt()},dolly(k){let Y=c.position.clone().sub(d.target);Y.setLength(Math.min(d.maxDistance,Math.max(d.minDistance,Y.length()*k))),c.position.copy(d.target).add(Y),d.update(),rt(),gt()},camera:()=>({position:c.position.toArray(),target:d.target.toArray()}),setCamera({position:k,target:Y}){q(!0),c.position.fromArray(k),d.target.fromArray(Y),dt=!0,d.update(),gt()},capture(k,Y){let R=$,Z=s(h.side);N=0,$t(performance.now()),$=[R[0]+(Z.l-Z.r)/2-(k.l-k.r)/2,R[1]+(Z.t-Z.b)/2-(k.t-k.b)/2],C(),se();let O=Y(o,a.getPixelRatio());return $=R,C(),gt(),O},screenOf(k,Y){let[R,Z]=h.pos(k,Y),O=te(R,h.hy(h.view.values[k][Y].v),Z),J=o.getBoundingClientRect();return c.updateMatrixWorld(),O.project(c),[J.left+(O.x+1)/2*J.width,J.top+(1-O.y)/2*J.height]},frames:()=>a.info.render.frame,destroy(){xt=!1,cancelAnimationFrame(Q),pt.disconnect(),d.dispose(),[w,y,U,P,T,I].forEach(k=>k&&nt(k,null)),a.dispose(),a.forceContextLoss(),o.remove()}}}var Uu=()=>({rows:[],cols:[],cells:[],solo:null}),T_="Este valor mudou depois do desenho. O traço pode estar fora do lugar.",Pe=(i,...t)=>S("button",{type:"button",class:"btn",...i},...t),_i=i=>S("span",{class:"txt"},i);async function Nu(i,t,e={}){gr();let{readOnly:n=!1}=e,s=je(t.chart),r=Gc(s,t.order),a=s.kind==="lines",o=s.kind==="matrix",l=ji(s,r.range),c=Ei(s),d=(D,A)=>Si(s,s.values[D][A],l),f=matchMedia("(prefers-reduced-motion: reduce)").matches,u={hidden:{...Uu(),...structuredClone(t.hidden||{})},strokes:structuredClone(t.strokes||{}),stale:!!t.stale_strokes,shape:t.shape||"surface",colors:Mi(s)?t.colors||"chart":"value",colorsSeen:!!t.colors_seen,axis:"r",draw:!1,original:!1,pick:null},p=()=>o?u.shape:a?"lines":"bars",g=()=>u.strokes[p()]??=[],x=D=>D==="r"?s.rows:s.cols,m=a?"curva":o?"bloco":"barra",h={},_=(D,...A)=>S("div",{class:"seg",role:"group","aria-label":D},A);h.surface=Pe({title:"Superfície (V)",onclick:()=>H.shape("surface")},Nt("spline"),_i("Superfície")),h.blocks=Pe({title:"Blocos (V)",onclick:()=>H.shape("blocks")},Nt("box"),_i("Blocos")),h.turn=Pe({id:"modeTurn",title:"Girar (D alterna)",onclick:()=>H.draw(!1)},Nt("rotate-3d"),_i("Girar")),h.pencil=Pe({id:"modeDraw",class:"btn hand",title:"Desenhar (D)",onclick:()=>H.draw(!0)},Nt("pencil"),_i("Desenhar")),h.originalBtn=Pe({id:"origBtn",title:"Ver original (O)",onclick:()=>H.original()},Nt("image"),_i("Original")),h.colors=Pe({id:"colorsBtn",disabled:!Mi(s),title:Mi(s)?"Cores do gráfico original ou por valor (P)":"Restaure a leitura para pegar as cores do gráfico",onclick:()=>H.colors()},Nt("palette"),_i("Cores do gráfico")),h.undo=Pe({id:"undo",class:"btn quiet",onclick:()=>H.undo()},Nt("undo-2"),"Desfazer"),h.clear=Pe({id:"clear",class:"btn quiet",onclick:()=>H.clear()},Nt("trash-2"),"Limpar"),h.drawbar=S("div",{class:"drawbar",id:"drawbar",hidden:!0},S("i",{class:"ink"}),S("span",{},"Arraste sobre o gráfico. Segure Espaço para girar."),h.undo,h.clear),h.stale=S("div",{class:"stale",role:"status",hidden:!0},Nt("triangle-alert"),S("span",{},T_),Pe({class:"btn quiet square","aria-label":"Fechar aviso",onclick:()=>{u.stale=!1,Q(),mt()}},Nt("x")));let w=Hc(s);h.trouble=S("div",{class:"stale",id:"colorWarning",role:"status",hidden:!0},Nt("triangle-alert"),S("span",{},w.join(" ")),Pe({class:"btn",id:"useValueColors",onclick:()=>H.colors("value")},"Usar cores por valor"),Pe({class:"btn quiet square","aria-label":"Fechar aviso de cores",onclick:()=>{u.colorsSeen=!0,Q(),mt()}},Nt("x"))),h.rows=Pe({data:{axis:"r"},onclick:()=>{u.axis="r",Q()}}),h.cols=Pe({data:{axis:"c"},hidden:a,onclick:()=>{u.axis="c",Q()}}),h.all=Pe({id:"all",title:"Mostrar todas (T)",onclick:()=>H.all()},"Todas"),h.count=S("p",{class:"count small muted",id:"count","aria-live":"polite"}),h.list=S("ul",{class:"list",id:"list"}),h.pick=S("div",{id:"pick","aria-live":"polite",hidden:!0}),h.original=S("div",{id:"orig",role:"img","aria-label":"Recorte original",hidden:!0}),h.notch=S("i",{class:"notch",hidden:!0});let y=r.range.ticks.map(D=>S("span",{style:{bottom:`${r.frac(D)*100}%`}},_r(s,D))),U=s.title||"Gráfico sem título";h.keys=bc(n),h.host=S("div",{id:"gl"});let P=t.caption&&!n?S("button",{type:"button",id:"crop3d",onclick:()=>e.onCrop?.()},t.caption):null,T=S("section",{class:"screen",id:"s3d"},S("div",{class:"topbar"},S("div",{class:"title"},S("h1",{id:"t3d",title:U},U),P,n&&S("span",{},"Feito com chart-to-3d")),o&&_("Forma",h.surface,h.blocks),!n&&_("Modo do mouse",h.turn,h.pencil),h.colors,t.original&&h.originalBtn,Pe({id:"center",title:"Centralizar (C)",onclick:()=>v.fit()},Nt("locate-fixed"),_i("Centralizar")),e.onCheck&&Pe({id:"toCheck",title:"Conferir valores",onclick:()=>e.onCheck()},Nt("list"),_i("Valores")),e.onExport&&Pe({id:"exportBtn",class:"btn primary",title:"Exportar (E)",onclick:()=>e.onExport()},Nt("download"),"Exportar"),Pe({id:"keysBtn",class:"btn quiet square","aria-label":"Atalhos de teclado",title:"Atalhos (?)",onclick:()=>h.keys.showModal()},Nt("keyboard"))),h.drawbar,S("div",{class:"warnings"},h.stale,h.trouble),S("aside",{class:"features","aria-label":"Itens do gráfico"},S("div",{class:`seg ${a?"single":""}`,role:"group","aria-label":"Lista"},h.rows,h.cols),S("div",{class:"stepper"},Pe({id:"prev",class:"btn square","aria-label":"Anterior",title:"Anterior (J)",onclick:()=>H.step(-1)},Nt("chevron-left")),Pe({id:"next",class:"btn square","aria-label":"Próxima",title:"Próxima (K)",onclick:()=>H.step(1)},Nt("chevron-right")),h.all),h.count,h.list),S("div",{class:"right"},h.pick,h.original,S("div",{class:"scale","aria-hidden":"true"},s.log&&S("span",{class:"log"},"escala log"),S("div",{class:"ticks"},y),h.bar=S("div",{class:"bar"},h.notch))),n&&S("p",{class:"viewer-hint"},"Arraste para girar, role para aproximar e clique em um valor para ver o número."));i.append(h.host,T,h.keys);let I=D=>({l:232+(D<0?74:34),r:u.original?380+(D<0?52:110):236+(D<0?0:16),t:u.draw?104:72,b:26}),v;try{v=await Du(h.host,{still:f,area:I,onPick:D=>{u.pick=D,xt()},onStroke:D=>{g().push(D),K(),Q(),mt()},onCamera:()=>mt()})}catch(D){throw h.host.remove(),T.remove(),h.keys.remove(),D}let b=a?r.xTicks.map(D=>$e(D,r.dom[1]-r.dom[0])):r.X;v.load(r,r.range.ticks.map(D=>_r(s,D)),b);let L=(D,A)=>Mr(u.hidden,D,A),$=(D,A)=>Un(s,u.hidden,D,A),G=D=>a?r.order:x(D).map((A,at)=>at),N=()=>["r","c"].reduce((D,A)=>D+x(A).filter((at,ot)=>!L(A,ot)).length,0)+u.hidden.cells.length;function X(){if(u.colors==="chart"&&!o)return Array(17).fill([.42,.47,.52]);let D=Qa(s,r,u.colors,v.ramp);return Array.from({length:17},(A,at)=>D(0,0,at/16*r.H))}function K(){let D=u.colors==="chart"&&!o&&s.colors.some(A=>xr(Ki(A))<to);v.build({paint:Qa(s,r,u.colors,v.ramp),edge:D?"#8794a1":"#000",hidden:u.hidden,shape:u.shape,strokes:g(),doubts:c})}function dt(D){let A=u.axis,at=x(A)[D]||(a?"curva sem nome":"sem nome"),ot=L(A,D),ht=u.hidden.solo?.[0]===A&&u.hidden.solo[1]===D,ut=c.some(wt=>wt[A==="r"?0:1]===D);return S("li",{class:`row ${ot?"":"off"} ${ht?"solo":""}`},S("button",{type:"button",class:"label",data:{i:D},title:at,"aria-pressed":String(ht),"aria-label":`Isolar ${at}`,onclick:()=>H.isolate(D)},(a||!o&&A==="c"&&u.colors==="chart")&&S("i",{class:"swatch",style:{background:s.colors[D]}}),at),ut&&Nt("triangle-alert","warn"),S("button",{type:"button",class:"eye",data:{eye:D},title:ot?"Ocultar":"Mostrar","aria-label":`${ot?"Ocultar":"Mostrar"} ${at}`,onclick:()=>H.toggle(D)},Nt(ot?"eye":"eye-off")))}function Q(){let D=x(u.axis),A=D.filter((C,M)=>L(u.axis,M)).length,at=u.hidden.cells.length,ot=a?["Curvas"]:o?["Linhas","Colunas"]:["Categorias","Séries"];h.rows.textContent=`${ot[0]} ${s.rows.length}`,a||(h.cols.textContent=`${ot[1]} ${s.cols.length}`);let ht=(C,M)=>C.setAttribute("aria-pressed",String(!!M));ht(h.rows,u.axis==="r"),ht(h.cols,u.axis==="c"),ht(h.surface,u.shape==="surface"),ht(h.blocks,u.shape==="blocks"),ht(h.turn,!u.draw),ht(h.pencil,u.draw),ht(h.originalBtn,u.original),ht(h.colors,u.colors==="chart"),h.trouble.hidden=!w.length||u.colors!=="chart"||u.colorsSeen,h.bar.style.background=`linear-gradient(to top, ${X().map(C=>`rgb(${C.map(M=>Math.round(M*255))})`)})`,h.drawbar.hidden=!u.draw,h.original.hidden=!u.original,document.body.classList.toggle("drawing",u.draw),h.undo.disabled=h.clear.disabled=!g().length,h.stale.hidden=!(u.stale&&Object.values(u.strokes).some(C=>C.length)),h.count.textContent=`Mostrando ${A} de ${D.length}`+(at?`, ${at} ${Ue(at,"valor oculto","valores ocultos")}`:""),h.all.disabled=!N();let ut=document.activeElement?.closest?.("#list button"),wt=ut&&(ut.dataset.i?`[data-i="${ut.dataset.i}"]`:`[data-eye="${ut.dataset.eye}"]`),ct=h.list.scrollTop;h.list.replaceChildren(...G(u.axis).map(dt)),h.list.scrollTop=ct,wt&&h.list.querySelector(wt)?.focus({preventScroll:!0}),xt()}function xt(){let D=u.pick&&$(...u.pick)?u.pick:null;if(h.pick.hidden=h.notch.hidden=!D,D){let[A,at]=D,ot=vr(s,A,at),ht=!o||u.shape==="blocks";h.pick.replaceChildren(S("div",{class:"who muted"},S("span",{},si(s,A,at)),S("button",{type:"button","aria-label":"Desmarcar",title:"Desmarcar (Esc)",onclick:()=>{u.pick=null,xt()}},Nt("x"))),S("p",{class:"val"},d(A,at)),S("p",{class:"muted small"},`Origem: ${yr(s,A,at)}`),...ot?[S("p",{class:"why"},Nt("triangle-alert"),S("span",{},ot))]:[],...ht?[Pe({id:"hideOne",onclick:()=>H.hide()},Nt("eye-off"),`Ocultar ${o?"este":"esta"} ${m}`)]:[]),h.notch.style.bottom=`${r.frac(s.values[A][at].v)*100}%`}u.original&&h.original.replaceChildren(pr(t.original,t.box,...D?gt(s.values[D[0]][D[1]].box):[])),v.caliper(D,D&&d(...D),D&&a?$e(s.x[D[0]][D[1]],r.dom[1]-r.dom[0]):null)}function gt(D){if(!D)return[];let[A,at,ot,ht]=D,ut=(t.box[2]-t.box[0])/364;return a?[["#fff",4.5],["#000",2]].map(([wt,ct])=>Kt("circle",{cx:(A+ot)/2,cy:(at+ht)/2,r:6*ut,fill:"none",stroke:wt,"stroke-width":ct*ut})):[["#fff",4.5],["#000",2]].map(([wt,ct])=>Kt("rect",{x:A-ut,y:at-ut,width:ot-A+2*ut,height:ht-at+2*ut,fill:"none",stroke:wt,"stroke-width":ct*ut}))}let It=()=>{K(),Q(),mt()},$t=0,se=()=>({hidden:structuredClone(u.hidden),strokes:structuredClone(u.strokes),stale_strokes:u.stale,shape:u.shape,colors:u.colors,colors_seen:u.colorsSeen,camera:v.camera(),order:r.order||[]});function nt(){$t&&(clearTimeout($t),$t=0,e.onChange?.(se()))}function mt(){n||!e.onChange||!v||(clearTimeout($t),$t=setTimeout(nt,400))}let Et=D=>D==="r"?u.hidden.rows:u.hidden.cols,H={step(D){let A=G(u.axis),at=u.hidden.solo?.[0]===u.axis?A.indexOf(u.hidden.solo[1]):-1,ot=at<0?D>0?0:A.length-1:(at+D+A.length)%A.length;u.hidden.solo=[u.axis,A[ot]],It(),h.list.querySelector(".solo")?.scrollIntoView({block:"nearest"})},isolate(D){let A=u.hidden.solo?.[0]===u.axis&&u.hidden.solo[1]===D;u.hidden.solo=A?null:[u.axis,D],It()},toggle(D){if(u.hidden.solo?.[0]===u.axis){let ot=u.hidden.solo[1];Et(u.axis).splice(0,1/0,...x(u.axis).map((ht,ut)=>ut).filter(ht=>ht!==ot))}u.hidden.solo=null;let A=Et(u.axis),at=A.indexOf(D);at<0?A.push(D):A.splice(at,1),It()},all(){u.hidden=Uu(),It()},shape(D){o&&(u.shape=D||(u.shape==="surface"?"blocks":"surface"),It())},colors(D){Mi(s)&&(u.colors=D||(u.colors==="chart"?"value":"chart"),It())},draw(D=!u.draw){n||(u.draw=D,v.setDrawing(D),Q())},original(){t.original&&(u.original=!u.original,Q(),v.fit())},hide(){!u.pick||o&&u.shape==="surface"||(a?(u.hidden.solo&&(u.hidden.solo=null),u.hidden.rows.includes(u.pick[0])||u.hidden.rows.push(u.pick[0])):u.hidden.cells.push([...u.pick]),u.pick=null,It())},undo(){g().pop()&&It()},clear(){u.strokes[p()]=[],It()},move(D,A){u.pick=a?ft(D,A):tt(D,A),xt()}};function tt(D,A){let at=s.rows.length,ot=s.cols.length,[ht,ut]=o?[A,D]:[D,A],[wt,ct]=u.pick||[0,0];if(!u.pick&&$(wt,ct))return[wt,ct];for(let C=0;C<at*ot;C++){if(wt=(wt+ht+at)%at,ct=(ct+ut+ot)%ot,$(wt,ct))return[wt,ct];if(u.pick&&wt===u.pick[0]&&ct===u.pick[1])break}if(u.pick)return u.pick;for(wt=0;wt<at;wt++)for(ct=0;ct<ot;ct++)if($(wt,ct))return[wt,ct];return null}function ft(D,A){let at=r.order,ot=ct=>s.values[ct].map((C,M)=>M).filter(C=>$(ct,C));if(!u.pick||!$(...u.pick)){let ct=at.find(C=>ot(C).length);return ct==null?null:[ct,ot(ct)[0]]}let[ht,ut]=u.pick;if(D){let ct=ot(ht),C=ct.indexOf(ut)+D;return ct[C]==null?u.pick:[ht,ct[C]]}let wt=s.x[ht][ut];for(let ct=1;ct<=at.length;ct++){let C=at[(at.indexOf(ht)+A*ct+at.length*ct)%at.length],M=ot(C);if(M.length)return[C,M.reduce((q,lt)=>Math.abs(s.x[C][lt]-wt)<Math.abs(s.x[C][q]-wt)?lt:q,M[0])]}return u.pick}let _t={j:()=>H.step(-1),k:()=>H.step(1),t:()=>H.all(),v:()=>H.shape(),d:()=>H.draw(),o:()=>H.original(),p:()=>H.colors(),c:()=>v.fit(),h:()=>H.hide(),e:()=>e.onExport?.(),"+":()=>v.dolly(.88),"=":()=>v.dolly(.88),"-":()=>v.dolly(1.14),"?":()=>h.keys.showModal(),escape:()=>{u.draw?H.draw(!1):(u.pick=null,xt())}};function V(D){if(mr(D))return;let A=D.key.toLowerCase();if((D.ctrlKey||D.metaKey)&&A==="z"){D.preventDefault(),H.undo();return}if(D.ctrlKey||D.metaKey||D.altKey)return;if(A===" "&&u.draw&&!D.target.closest?.("button")){D.preventDefault(),v.hold(!0);return}if((D.key==="Home"||D.key==="End")&&a){D.preventDefault();let ot=u.pick?.[0]??r.order[0],ht=s.values[ot].map((ut,wt)=>wt).filter(ut=>$(ot,ut));ht.length&&(u.pick=[ot,D.key==="Home"?ht[0]:ht.at(-1)],xt());return}let at={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[D.key];if(at){D.preventDefault(),D.shiftKey?v.turn(...at):H.move(...at);return}_t[A]?.()}let et=D=>{D.key===" "&&v.hold(!1)};return document.addEventListener("keydown",V),document.addEventListener("keyup",et),Q(),K(),t.camera?v.setCamera(t.camera):v.fit(!0),v.rise(),{setMode(D){D==="draw"||D==="turn"?H.draw(D==="draw"):H.shape(D)},toPNG:()=>v.capture({l:92,r:104,t:60,b:26},(D,A)=>Yc(D,A,{title:U,ramp:X(),log:s.log,ticks:r.range.ticks.map(at=>[r.frac(at),_r(s,at)]),note:[N()&&`${N()} ${Ue(N(),"item oculto","itens ocultos")}`,c.length&&`${c.length} para conferir`].filter(Boolean).join(", ")})),work:se,flush:nt,counts:()=>({hidden:N(),doubts:c.length,accepted:s.values.flat().filter(D=>D.accepted?.length).length,stretches:a&&c.some(([D,A])=>Dn(s,D,A)[1]>A)}),screenOf:v.screenOf,frames:v.frames,destroy(){nt(),document.removeEventListener("keydown",V),document.removeEventListener("keyup",et),document.body.classList.remove("drawing"),v.destroy(),h.host.remove(),T.remove(),h.keys.remove()}}}function bc(i){let t=[[["J","K"],"Anterior, próxima"],[["T"],"Mostrar todas"],[["←","→","↑","↓"],"Mudar o valor selecionado"],[["Shift + setas"],"Girar"],[["+","-"],"Aproximar, afastar"],[["H"],"Ocultar barra, bloco ou curva"],[["V"],"Superfície ou blocos"],[["O"],"Ver original"],[["P"],"Cores do gráfico ou por valor"],[["C"],"Centralizar"],[["Home","End"],"Primeiro, último ponto da curva"],[["Esc"],"Fechar ou desmarcar"],[["?"],"Esta lista"]],e=[[["D"],"Desenhar ou girar"],[["Espaço"],"Girar durante o desenho"],[["Ctrl","Z"],"Desfazer traço"],[["N"],"Próxima dúvida"],[["Enter"],"Confirmar valor"],[["X"],"Ajustar eixo"],[["M"],"Marcar à mão"],[["PgUp","PgDn"],"Trocar de imagem"],[["G"],"Recolher imagens"],[["E"],"Exportar"]];return S("dialog",{id:"keysDlg","aria-labelledby":"keysH"},S("form",{method:"dialog"},S("header",{},S("h2",{id:"keysH"},"Atalhos de teclado"),S("button",{class:"btn quiet square","aria-label":"Fechar"},Nt("x"))),S("div",{class:"body"},S("dl",{class:"keys"},(i?t:[...t,...e]).flatMap(([n,s])=>[S("dt",{},n.map(r=>S("kbd",{},r))),S("dd",{},s)])))))}var Ps=class extends Error{constructor(t){super(t),this.code=t}};async function An(i,t,e,n={},s="json"){let r;try{r=await fetch(`/api${t}`,{method:i,...n,...e===void 0?{}:{body:JSON.stringify(e),headers:{"Content-Type":"application/json"}}})}catch{throw new Ps("offline")}if(!r.ok)throw new Ps((await r.json().catch(()=>({}))).error||"unknown");return s==="blob"?r.blob():r.json()}var ti=i=>`/images/${i}`,Xe={folder:()=>An("GET","/folder"),openFolder:i=>An("POST","/folder",{path:i}),pickFolder:()=>An("POST","/folder/pick"),file:i=>`/api${ti(i)}/file`,panels:i=>An("GET",`${ti(i)}/panels`),read:(i,t,e,n)=>An("POST",`${ti(i)}/read`,{box:t,kind:e,stacking:n}),manual:(i,t,e)=>An("POST",`${ti(i)}/manual`,{box:t,marks:e}),exported:(i,t,e)=>An("GET",`${ti(i)}/export/${t}?original=${e}`,void 0,{},"blob"),accept:(i,t)=>An("POST",`${ti(i)}/accept`,{stacking:t}),works:i=>An("GET",`${ti(i)}/work`),load:(i,t)=>An("GET",`${ti(i)}/work/${t}`),save:(i,t,e,n)=>An("PUT",`${ti(i)}/work/${t}`,e,{keepalive:!!n})},A_={offline:"O programa foi fechado. Abra de novo pelo atalho.",image_gone:"Esta imagem mudou ou não está mais na pasta.",unreadable_image:"Este arquivo não abre como imagem. Ele pode estar incompleto.",folder_not_found:"Esta pasta não existe. Confira o caminho ou use “Escolher pasta”.",no_permission:"O Windows não deixou abrir esta pasta. Escolha outra.",not_saved:"As últimas mudanças ainda não foram salvas, então o arquivo sairia desatualizado. Tente de novo.",bad_box:"Este recorte é pequeno demais. Desenhe um maior."},ei=i=>A_[i.code]||"Algo deu errado no programa. Tente de novo.";var Ou={asked:"falta dizer se as barras se somam",failed:"não deu para ler",skipped:"tipo sem suporte"};function ku({images:i,run:t,done:e,errorText:n}){let s="ask",r=!1,a=`${i.length} ${Ue(i.length,"imagem","imagens")}`,o=S("select",{class:"field",id:"batchStacking"},[["","Deixar para eu responder"],["overlaid","Tratar como sobrepostas"],["stacked","Tratar como empilhadas"]].map(([g,x])=>S("option",{value:g},x))),l=S("h2",{id:"batchH"},"Validar todas sem conferir?"),c=S("div",{class:"body batch","aria-live":"polite"}),d=S("footer"),f=S("dialog",{id:"batchDlg","aria-labelledby":"batchH",oncancel:g=>{s==="run"&&(g.preventDefault(),r=!0)},onclose:()=>{f.remove(),e(s!=="ask")}},S("header",{},l),c,d),u=(g,x,m,h)=>S("button",{type:"button",class:`btn ${h?"primary":"quiet"}`,id:g,onclick:m},x);c.append(S("p",{},`O programa vai ler ${a} e aceitar todos os valores, inclusive os que ele não leu com certeza.`),S("div",{class:"notice doubt"},Nt("triangle-alert"),S("span",{},"Pode haver número errado sem nenhum aviso em amarelo. As correções que você já fez são mantidas, e dá para rever as dúvidas depois, em “Valores”.")),S("div",{},S("label",{for:"batchStacking"},"Quando não der para saber se as barras são sobrepostas ou empilhadas"),o)),d.append(u("batchCancel","Cancelar",()=>f.close()),u("batchGo","Validar todas",p,!0));async function p(){s="run";let g=S("i"),x=S("p",{class:"muted"}),m=u("batchStop","Parar",()=>{r=!0,m.disabled=!0,m.textContent="Parando"}),h=S("div",{class:"progress",role:"progressbar","aria-label":"Imagens validadas","aria-valuemin":0,"aria-valuemax":i.length},g);l.textContent="Validando",c.replaceChildren(x,h),d.replaceChildren(m);let _=[],w=0,y=0,U="";for(let P of i){if(r)break;x.textContent=`${y+1} de ${i.length}: ${P.name}`;try{let T=await t(P,o.value||null);w+=T.charts;let I=Object.keys(Ou).filter(v=>T[v]).map(v=>`${Ou[v]} (${T[v]})`);!T.charts&&!I.length&&I.push("nenhum gráfico encontrado"),I.length&&_.push([P.name,I.join(", ")])}catch(T){if(T.code==="offline"){U=n(T);break}_.push([P.name,n(T)])}y++,g.style.width=`${y/i.length*100}%`,h.setAttribute("aria-valuenow",y)}s="end",l.textContent=U?"A validação parou":y<i.length?"Validação interrompida":"Pronto",c.replaceChildren(...[U&&S("p",{},U),S("p",{id:"batchResult"},`${w} ${Ue(w,"gráfico validado","gráficos validados")} em ${y} de ${a}.`),_.length>0&&S("div",{},S("p",{class:"muted"},"Ficou de fora:"),S("ul",{class:"batch-list"},_.map(([P,T])=>S("li",{},S("b",{},P),`: ${T}`))))].filter(Boolean)),d.replaceChildren(u("batchClose","Fechar",()=>f.close(),!0))}document.body.append(f),f.showModal()}var zu="#6b7787";function Vu(i,t,e=null){return{chart:i,box:t,stacking:e,hidden:{rows:[],cols:[],cells:[],solo:null},strokes:{},stale_strokes:!1,camera:null,shape:"surface",order:i.kind==="lines"?Ns(je(i)):[]}}var ka=(i,t)=>i.log?Math.log(t):t;function vi(i,t){let[[e,n],[s,r]]=i.anchors;return e+(ka(i,t)-ka(i,n))/(ka(i,r)-ka(i,n))*(s-e)}function Fa(i,t){let[[e,n],[s,r]]=i.anchors,a=(t-e)/(s-e);return i.log?n*(r/n)**a:n+a*(r-n)}function en({anchors:i,log:t}){if(i?.length!==2)return!1;let[[e,n],[s,r]]=i;return[e,n,s,r].every(Number.isFinite)&&Math.abs(e-s)>=1&&n!==r&&(!t||n>0&&r>0)}var Hu=i=>i.kind!=="matrix"&&en(i.y_axis)&&(i.kind!=="lines"||en(i.x_axis));function Gu(i,t,e){let{chart:n}=i,s=n[`${t}_axis`],r={...s,...e};if(!en(r))return!1;let a=l=>Fa(r,vi(s,l)),o=l=>+a(l).toPrecision(6);if(t==="x")for(let l of n.curves)for(let c of l.points)c.x=a(c.x);else for(let l of je(n).values.flat())l.v==null||l.edited||!["axis","manual"].includes(l.source)||n.kind==="bars"&&!l.box||s.log&&l.v<=0||(l.v=C_(i,s,l)?l.v*Fu(r)/Fu(s):a(l.v));return r.lo=o(s.lo>0||!s.log?s.lo:s.anchors[0][1]),r.hi=o(s.hi),r.lo>r.hi&&([r.lo,r.hi]=[r.hi,r.lo]),r.ticks=s.ticks.filter(l=>!s.log||l>0).map(o).sort((l,c)=>l-c),n[`${t}_axis`]=r,Is(i),!0}var Fu=({anchors:[[i,t],[e,n]]})=>(n-t)/(e-i);function C_(i,t,e){if(i.stacking!=="stacked"||t.log)return!1;let n=vi(t,0),s=i.chart.horizontal?[e.box[0],e.box[2]]:[e.box[1],e.box[3]];return Math.min(...s.map(r=>Math.abs(r-n)))>1.5&&Math.abs(Math.abs(s[0]-s[1])-Math.abs(vi(t,e.v)-n))<3}var Wu=(i,t,e)=>i.kind==="lines"?i.curves[t]?.points[e]?.y:i.values[t]?.[e];function Is(i){Object.values(i.strokes).some(t=>t.length)&&(i.stale_strokes=!0)}function Xu(i,t,e,n){let s=Wu(i.chart,t,e),r=i.chart.y_axis;return!Number.isFinite(n)||r.log&&n<=0?!1:(s.v===n&&s.edited||(Object.assign(s,{v:n,edited:!0,doubts:[],accepted:[]}),Is(i)),!0)}function $u(i,t,e){let[n,s]=Dn(je(i.chart),t,e);return Array.from({length:s-n+1},(r,a)=>Wu(i.chart,t,n+a))}function qu(i,t,e){for(let n of $u(i,t,e))n.doubts=[]}function Yu(i,t,e){for(let n of $u(i,t,e))Object.assign(n,{v:null,edited:!0,doubts:[],accepted:[]});Is(i)}function Zu(i){for(let t of je(i.chart).values.flat())t.accepted?.length&&(t.doubts=[...new Set([...t.doubts,...t.accepted])],t.accepted=[])}function Ku(i,t,e,n){let{chart:s}=i;s.kind==="lines"?s.curves[e].name=n:(t==="r"?s.rows:s.cols)[e]=n;let r=s.kind==="lines",a=r?s.curves[e].points.map(d=>d.y):t==="r"?s.values[e]:s.values.map(d=>d[e]),o=r?[]:t==="r"?s.values.map(d=>d):s.cols.map((d,f)=>s.values.map(u=>u[f])),l=d=>d.length>0&&d.every(f=>f.doubts.includes("name_ocr"));if(!(!r&&!l(a)||o.length>1&&o.every(l)))for(let d of a)d.doubts=d.doubts.filter(f=>f!=="name_ocr")}var Bu=()=>({v:null,source:"manual",doubts:[],edited:!0,box:null});function Ju(i,t,e){let{chart:n}=i;t==="r"?(n.rows.push(e),n.values.push(n.cols.map(Bu))):(n.cols.push(e),n.colors.length&&n.colors.push(zu),n.values.forEach(s=>s.push(Bu()))),Is(i)}function ju(i,t,e,n,s=""){let{chart:r}=i;if(![e,n].every(Number.isFinite)||r.y_axis.log&&n<=0||r.x_axis.log&&e<=0)return null;t==null&&(t=r.curves.length,r.curves.push({name:s,color:zu,markers:!0,points:[]}),r.colors=r.curves.map(c=>c.color),i.order.length&&(i.order=[...i.order,t]));let{points:a}=r.curves[t],o={v:n,source:"manual",doubts:[],edited:!0,box:null},l=a.findIndex(c=>c.x>=e);return l<0&&(l=a.length),a[l]?.x===e?a[l].y={...o,box:a[l].y.box}:(a.splice(l,0,{x:e,y:o}),td(i,"c",c=>c[0]===t&&c[1]>=l?[c[0],c[1]+1]:c)),Is(i),[t,l]}function Qu(i,t,e){let{chart:n}=i,s=n.kind==="lines",r=s?n.curves:t==="r"?n.rows:n.cols;if(r.length<2)return!1;r.splice(e,1),s?n.colors=n.curves.map(f=>f.color):t==="r"?n.values.splice(e,1):(n.colors.length&&n.colors.splice(e,1),n.values.forEach(f=>f.splice(e,1)));let a=f=>f>e?f-1:f,o=t==="r"?0:1,{hidden:l}=i,c=t==="r"?"rows":"cols";l[c]=l[c].filter(f=>f!==e).map(a);let d=f=>f[o]===e?null:o?[f[0],a(f[1])]:[a(f[0]),f[1]];return l.cells=l.cells.map(d).filter(Boolean),l.solo?.[0]===t&&(l.solo=l.solo[1]===e?null:[t,a(l.solo[1])]),s&&(i.order=i.order.filter(f=>f!==e).map(a)),td(i,t,d),Is(i),!0}function td(i,t,e){for(let[n,s]of Object.entries(i.strokes))i.strokes[n]=s.map(r=>({...r,parts:r.parts.map(e)})).filter(r=>r.parts.every(Boolean))}function ed(i,t=0){let e=i.x.flat(),n=Math.max(...e)-Math.min(...e)||1,s=i.x[0],r=(o,l,c)=>{let d=o.reduce((f,u,p)=>Math.abs(u-l)<Math.abs(o[f]-l)?p:f,0);return o.length&&Math.abs(o[d]-l)<=c?d:null};if(i.markers.every(o=>!o)){let o=Math.min(...e),l=Math.max(...e),c=i.xTicks.filter(f=>f>=o-.01*n&&f<=l+.01*n);return{single:!1,long:!0,rows:(c.length>2?c:Array.from({length:9},(f,u)=>o+(l-o)*u/8)).map(f=>({x:f,at:i.x.map(u=>r(u,f,.015*n))}))}}return i.markers.every(Boolean)&&i.x.every(o=>o.length===s.length&&o.every((l,c)=>Math.abs(l-s[c])<.004*n))?{single:!1,long:!1,rows:s.map((o,l)=>({x:o,at:i.x.map(()=>l)}))}:{single:!0,long:!1,rows:i.x[t].map((o,l)=>({x:o,at:[l]}))}}function Mc(i){let t=i.map((n,s)=>s).filter(n=>i[n].v!=null);if(!t.length)return null;let e=n=>t.reduce((s,r)=>n(i[r].v,i[s].v)?r:s,t[0]);return[e((n,s)=>n<s),e((n,s)=>n>s),t.at(-1)]}var cr=(i,t,e)=>Math.min(e,Math.max(t,i)),R_=i=>[(i[0]+i[2])/2,(i[1]+i[3])/2];function hr(i,t){let e=()=>{removeEventListener("pointermove",i),removeEventListener("pointerup",e),removeEventListener("pointercancel",e),t?.()};addEventListener("pointermove",i),addEventListener("pointerup",e),addEventListener("pointercancel",e)}function nd(i,t,e){let[n,s,r,a]=t,o=r-n,l=a-s,c=Kt("svg",{id:"svg",role:"group","aria-label":"Imagem original com os valores lidos"}),d=[n,s,o,l],f=()=>!0,u=m=>new DOMPoint(m.clientX,m.clientY).matrixTransform(c.getScreenCTM().inverse());function p(){if(!c.isConnected)return;let m=c.getBoundingClientRect(),h=1/Math.min(m.width/d[2],m.height/d[3])||1;c.setAttribute("viewBox",d.join(" ")),c.replaceChildren(Kt("clipPath",{id:"clip"},Kt("rect",{x:n,y:s,width:o,height:l})),Kt("image",{href:i.src,width:i.width,height:i.height,"clip-path":"url(#clip)"})),e(c,h)}function g(m,h){let[_,w,y,U]=d;if(!m)d=[n,s,o,l];else{let P=cr(y*m,o/8,o),T=P/y,I=h||{x:_+y/2,y:w+U/2};d=P===o?[n,s,o,l]:[I.x-(I.x-_)*T,I.y-(I.y-w)*T,P,U*T]}p()}c.addEventListener("wheel",m=>{m.preventDefault(),g(m.deltaY>0?1.15:.87,u(m))},{passive:!1}),c.addEventListener("pointerdown",m=>{if(m.button||!f(m)||d[2]>=o)return;let h=[m.clientX,m.clientY];hr(_=>{let w=d[2]/c.clientWidth;d=[d[0]-(_.clientX-h[0])*w,d[1]-(_.clientY-h[1])*w,d[2],d[3]],h=[_.clientX,_.clientY],p()})});let x=new ResizeObserver(p);return x.observe(c),{svg:c,at:u,zoom:g,repaint:p,box:t,panWhen:m=>{f=m},destroy:()=>x.disconnect()}}function id(i,t,e){let n=[],s=[],r=a=>!n.some(o=>a[0]<o[0]+o[2]&&o[0]<a[0]+a[2]&&a[1]<o[1]+o[3]&&o[1]<a[1]+a[3]);return{add(a,o,l,c){let d=(a.length*7.2+8)*t,f=15*t,u=l.map(g=>g(d,f)).map(([g,x])=>[Math.min(e-d-2*t,g),x,d,f]),p=u.find(r)||c&&u[0];p&&(n.push(p),s.push([a,p,o]))},draw(){for(let[a,[o,l,c,d],f]of s.reverse())i.append(Kt("g",{class:`tag${f}`},Kt("rect",{x:o,y:l,width:c,height:d,rx:2*t,"stroke-width":t}),Kt("text",{x:o+4*t,y:l+11.3*t,"font-size":11*t},a)))}}}var sd=i=>(i.doubts.length?" doubt":"")+(i.edited?" edited":"");function P_(i,t,e){if(!t.box)return null;let n=i.y_axis,s=[...t.box];if(i.kind!=="bars"||!t.edited||t.v==null||e||!en(n)||n.log&&t.v<=0)return s;let r=n.log?null:vi(n,0),a=vi(n,t.v),[o,l]=i.horizontal?[0,2]:[1,3],c=r??(i.horizontal?s[o]:s[l]);return s[o]=Math.min(c,a),s[l]=Math.max(c,a),s}function rd(i,t,e,{view:n,chart:s,stacked:r,on:a,dec:o,select:l}){let c=n.values.flat().some(g=>g.source==="printed"),d=s.kind==="matrix"||c,f=n.values.flatMap((g,x)=>g.map((m,h)=>({r:x,c:h,cell:m,box:P_(s,m,r),on:a?.[0]===x&&a[1]===h}))).filter(g=>g.box),u=g=>g.on?0:g.cell.doubts.length?1:2,p=id(t,e,i.box[2]);for(let{r:g,c:x,cell:m,box:h,on:_}of f.sort((w,y)=>u(w)-u(y))){let[w,y,U,P]=h,T=sd(m)+(_?" on":""),I=s.kind==="bars"&&Math.min(U-w,P-y)<6*e?3*e:0,v=s.horizontal?I:0,b=s.horizontal?0:I,L=Kt("rect",{class:`box${T}`,"data-cell":`${g}-${x}`,x:w-v,y:y-b,width:U-w+2*v,height:P-y+2*b},Kt("title",{},`${si(n,g,x)}: ${Si(n,m,o)}`));if(L.addEventListener("click",()=>l(g,x,!0)),t.append(L),d&&!T)continue;let $=m.v==null?"vazio":Ln(n,m,o),G=c&&!s.horizontal?30*e:2*e;p.add($,T,[(N,X)=>s.horizontal?[U+4*e,(y+P-X)/2]:[(w+U-N)/2,y-X-G]],_)}p.draw()}var Ba=i=>i.map((t,e)=>t?`${e&&i[e-1]?"L":"M"}${t}`:"").join("");function ad(i,t,e,{view:n,chart:s,on:r,dec:a,select:o,shown:l,spans:c}){let d=(w,y)=>{let U=n.values[w][y];return U.v==null?null:[vi(s.x_axis,n.x[w][y]),vi(s.y_axis,U.v)]},f=(w,y)=>d(w,y)||(n.values[w][y].box?R_(n.values[w][y].box):null),u=w=>n.values[w].map((y,U)=>d(w,U)),p=(...w)=>t.append(...w),g=r&&f(...r);for(let[w,y,U]of c){let P=Ba(u(w).slice(y,U+1));p(Kt("path",{class:"span edge",d:P}),Kt("path",{class:"span",d:P}))}r&&p(Kt("path",{class:"readline",d:Ba(u(r[0]))}),Kt("path",{class:"readline core",d:Ba(u(r[0]))}));let x=(w,y)=>p(Kt("circle",{class:`ring ${y}`,cx:w[0],cy:w[1],r:(y==="on"?9:7)*e}));n.values.forEach((w,y)=>{if(!n.markers[y]){let U=Kt("path",{class:"hit",d:Ba(u(y)),"stroke-width":14*e},Kt("title",{},n.rows[y]));U.addEventListener("click",P=>{let T=i.at(P).x,I=w.map((v,b)=>b).filter(v=>f(y,v));o(y,I.reduce((v,b)=>Math.abs(f(y,b)[0]-T)<Math.abs(f(y,v)[0]-T)?b:v,I[0]),!0)}),p(U);return}w.forEach((U,P)=>{let T=f(y,P);if(!T)return;U.doubts.length&&x(T,""),U.edited&&x(T,"edited");let I=Kt("circle",{class:"hit","data-cell":`${y}-${P}`,cx:T[0],cy:T[1],r:8*e},Kt("title",{},`${si(n,y,P)}: ${Si(n,U,a)}`));I.addEventListener("click",()=>{let v=n.values.flatMap((L,$)=>n.markers[$]?L.map((G,N)=>[$,N]):[]).filter(L=>{let $=f(...L);return $&&Math.hypot($[0]-T[0],$[1]-T[1])<5*e}),b=r?v.findIndex(L=>L[0]===r[0]&&L[1]===r[1]):-1;o(...v[(b+1)%v.length],!0)}),p(I)})}),g&&x(g,"on");let m=id(t,e,i.box[2]),h=new Set,_=r?[[...r,!0]]:[];n.values.forEach((w,y)=>{n.markers[y]&&w.forEach((U,P)=>U.doubts.length&&_.push([y,P]))}),r&&l(r[0]).forEach(w=>_.push([r[0],w]));for(let[w,y,U]of _){let P=n.values[w][y],T=f(w,y),I=P.v==null?"vazio":Ln(n,P,a),v=T&&[...T.map(Math.round),I].join();!T||h.has(v)||(h.add(v),m.add(I,sd(P)+(U?" on":""),[(b,L)=>[T[0]-b/2,T[1]-L-11*e],b=>[T[0]-b/2,T[1]+11*e]],U))}m.draw()}function za(i,t,e,n,s){let[r,a,o,l]=i.box;n.forEach((c,d)=>{let f=c.v==null?"?":$e(c.v,Math.abs(c.v)||1)+(c.unit||""),u=Math.max(40,f.length*8+14)*e,p=c.across?c.p:o+8*e+u/2,g=c.across?a-16*e:c.p,x=_=>Kt("line",c.across?{class:_,x1:c.p,x2:c.p,y1:a-8*e,y2:l}:{class:_,y1:c.p,y2:c.p,x1:r,x2:o+8*e}),m=Kt("g",{class:`ruler${c.across?"":" v"}`,tabindex:0,role:"slider","aria-label":`${c.name}, em ${f}`,"aria-valuenow":Math.round(c.p),"data-ruler":d},x("grab"),x(""),Kt("rect",{x:p-u/2,y:g-10*e,width:u,height:20*e,rx:3*e,"stroke-width":e}),Kt("text",{x:p,y:g+4*e,"font-size":11*e},f)),h=_=>s(d,c.across?cr(_,r,o):cr(_,a,l));m.addEventListener("pointerdown",_=>{_.preventDefault(),_.stopPropagation();let w=i.at(_),y=c.p;hr(U=>{let P=i.at(U);h(y+(c.across?P.x-w.x:P.y-w.y))})}),m.addEventListener("click",_=>_.stopPropagation()),m.addEventListener("keydown",_=>{let w={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[_.key];w&&(_.preventDefault(),_.stopPropagation(),h(c.p+w*(_.shiftKey?5:.5)),t.querySelector(`[data-ruler="${d}"]`)?.focus())}),t.append(m)})}function od(i,t,e,n,s){let{x0:r,y0:a,x1:o,y1:l,rows:c,cols:d}=n,f=(u,p,g,x)=>t.append(Kt("line",{class:"gridline",x1:u,y1:p,x2:g,y2:x}));for(let u=0;u<=d;u++)f(r+(o-r)*u/d,a,r+(o-r)*u/d,l);for(let u=0;u<=c;u++)f(r,a+(l-a)*u/c,o,a+(l-a)*u/c);for(let[u,p]of[["x0","y0"],["x1","y0"],["x0","y1"],["x1","y1"]]){let g=Kt("rect",{class:"corner","data-corner":`${u}${p}`,x:n[u]-7*e,y:n[p]-7*e,width:14*e,height:14*e});g.addEventListener("pointerdown",x=>{x.preventDefault(),x.stopPropagation(),hr(m=>{let h=i.at(m),_=i.box;n[u]=cr(h.x,_[0],_[2]),n[p]=cr(h.y,_[1],_[3]),s()})}),t.append(g)}}var Va=["#1f77b4","#ff7f0e","#2ca02c","#d62728","#9467bd","#8c564b","#e377c2","#7f7f7f","#bcbd22","#17becf","#393b79","#637939"],Ha=5,ld=[["bars","Barras"],["matrix","Matriz"],["lines","Linhas"]],Sc=(i,...t)=>S("button",{type:"button",class:"btn",...i},...t),I_=i=>i.split(`
`).map(t=>t.trim()).filter(Boolean),cd=i=>$e(i,Math.abs(i)||1);function hd({panel:i,sheet:t,box:e,image:n,chart:s,kind:r,done:a,rerender:o}){let[l,c,d,f]=e,u=d-l,p=f-c,g=(H,tt,ft)=>H&&en(H)?{anchors:H.anchors.map(_t=>[..._t]),log:H.log,suffix:H.suffix||""}:{anchors:[[tt,null],[ft,null]],log:!1,suffix:H?.suffix||""},x=s?.kind===r?s:null,m=x?.values?.[0]?.[0]?.box,h=x?.values?.at(-1)?.at(-1)?.box,_={kind:r,across:!!x?.horizontal,x:g(x?.x_axis,l+.15*u,l+.85*u),y:g(x?.y_axis,...x?.horizontal?[l+.15*u,l+.85*u]:[c+.85*p,c+.15*p]),rows:x?.kind==="bars"?x.rows:["1","2","3"],cols:x?.kind==="bars"?x.cols.map((H,tt)=>H||`série ${tt+1}`):["valor"],tops:[],grid:{x0:m?.[0]??l+.15*u,y0:m?.[1]??c+.15*p,x1:h?.[2]??l+.8*u,y1:h?.[3]??c+.85*p,rows:x?.rows?.length||5,cols:x?.cols?.length||5,lo:"",hi:""},curves:x?.kind==="lines"?x.curves.map(H=>({name:H.name,color:H.color,points:[]})):[{name:"curva 1",color:Va[0],points:[]}],curve:0,error:"",busy:!1},w=(H,tt)=>({id:H,name:tt,get anchors(){return _[H].anchors},get log(){return _[H].log}}),y=()=>_.kind==="lines"?[w("x","Eixo x"),w("y","Eixo y")]:[w("y","Eixo")],U=()=>y().every(en),P=()=>_.rows.length*_.cols.length,T=()=>_.kind==="matrix"?!0:U()&&(_.kind==="bars"?P()>0&&_.tops.length===P():_.curves.some(H=>H.points.length>1)),I=H=>en(_.y)?cd(Fa(_.y,_.kind==="bars"&&_.across?H[0]:H[1]))+_.y.suffix:"?",v=null;function b(H,tt){let ft={..._[H.id],...tt};return tt.anchors&&(ft.anchors=tt.anchors.map(([_t,V])=>[_t,Number.isFinite(V)?V:null])),_[H.id]=ft,gt(),ft.anchors.some(_t=>_t[1]==null)||en(ft)}let L=(H,tt,ft,..._t)=>S("section",{},S("h2",{},ft&&Nt("check"),`${H}. ${tt}`),_t),$=(H,tt,ft,_t)=>S("label",{},H,S("textarea",{class:"field",id:tt,rows:Math.min(5,Math.max(2,ft.length)),spellcheck:"false",oninput:V=>{_[_t]=I_(V.target.value),_.tops.length=Math.min(_.tops.length,P()),gt()}},ft.join(`
`)));function G(){let H=_.kind==="lines";return L(1,H?"Dois pontos de cada eixo":"Dois pontos do eixo",!1,S("p",{class:"muted"},H?"Arraste as linhas até dois números de cada eixo.":"Arraste as linhas até dois números do eixo."),_.kind==="bars"&&S("label",{class:"line-label"},"Barras",S("select",{class:"field",id:"across",onchange:tt=>{_.across=tt.target.selectedIndex===1,_.y.anchors=_.y.anchors.map(([,ft],_t)=>[_.across?l+(_t?.85:.15)*u:c+(_t?.15:.85)*p,ft]),_.tops=[],o()}},S("option",{selected:!_.across},"Verticais"),S("option",{selected:_.across},"Horizontais"))),wc(y(),b),S("label",{class:"line-label"},"Unidade",S("input",{class:"field",id:"suffix",value:_.y.suffix,placeholder:"opcional, por exemplo %",oninput:tt=>{_.y.suffix=tt.target.value.trim(),gt()}})))}function N(){return[G(),L(2,"Nomes",!1,S("p",{class:"muted"},"Escreva um nome por linha."),S("div",{class:"pair"},$("Categorias","rowNames",_.rows,"rows"),$("Séries","colNames",_.cols,"cols"))),S("section",{id:"clicks"})]}function X(){return[G(),S("section",{id:"clicks"})]}function K(){let H=(ft,_t)=>S("label",{},ft,S("input",{class:"field",type:"number",min:1,max:50,id:`grid-${_t}`,value:_.grid[_t],oninput:V=>{_.grid[_t]=Math.max(1,Math.min(50,parseInt(V.target.value,10)||1)),t.repaint()}})),tt=(ft,_t)=>S("label",{},ft,S("input",{class:"field",inputmode:"decimal",id:`grid-${_t}`,value:_.grid[_t],oninput:V=>{_.grid[_t]=V.target.value,V.target.setAttribute("aria-invalid",String(!!V.target.value.trim()&&Number.isNaN(wi(V.target.value))))}}));return[L(1,"Enquadre a matriz",!1,S("p",{class:"muted"},"Arraste os quatro cantos até a borda das células.")),L(2,"Informe o tamanho",!1,S("p",{class:"muted"},"As linhas laranja precisam cair entre as células."),S("div",{class:"pair"},H("Linhas","rows"),H("Colunas","cols"))),L(3,"Informe a escala de cores",!1,S("p",{class:"muted"},"Use o menor e o maior número da escala ao lado da matriz. Se as células têm números escritos, deixe vazio."),S("div",{class:"pair"},tt("Mínimo","lo"),tt("Máximo","hi")))]}function dt(){let H=_.tops.length,tt=P(),ft=_t=>`${_.rows[Math.floor(_t/_.cols.length)]}, ${_.cols[_t%_.cols.length]}`;return[S("h2",{},H>=tt&&tt>0&&Nt("check"),`3. ${_.across?"Ponta":"Topo"} de cada barra`),S("p",{class:"muted"},tt?H>=tt?"Todas as barras foram marcadas.":[`Agora clique ${_.across?"na ponta":"no topo"} de: `,S("b",{class:"strong"},ft(H))]:"Escreva os nomes acima."),S("ol",{class:"marks"},_.tops.map((_t,V)=>S("li",{},S("span",{},ft(V)),S("span",{class:"by-hand"},I(_t)))))]}function Q(){let H=_.curves[_.curve];return[S("h2",{},"2. Pontos de cada curva"),S("p",{class:"muted"},"Clique nos pontos de ",S("b",{class:"strong curve-now"},H.name||"curva sem nome"),", em qualquer ordem. O programa liga os pontos pelo x."),S("ul",{class:"curves"},_.curves.map((tt,ft)=>S("li",{},S("button",{type:"button","aria-pressed":String(ft===_.curve),onclick:()=>{_.curve=ft,gt()}},S("i",{class:"swatch",style:{background:tt.color}}),S("span",{class:ft===_.curve?"curve-now":null},tt.name||"curva sem nome"),S("span",{},`${tt.points.length} ${Ue(tt.points.length,"ponto","pontos")}`))))),S("label",{class:"line-label"},"Nome",S("input",{class:"field",id:"curveName",value:H.name,oninput:tt=>{H.name=tt.target.value,i.querySelectorAll(".curve-now").forEach(ft=>{ft.textContent=H.name||"curva sem nome"})}})),Sc({id:"addCurve",disabled:_.curves.length>=12,onclick:()=>{let tt=_.curves.length;_.curves.push({name:`curva ${tt+1}`,color:Va[tt],points:[]}),_.curve=tt,gt()}},Nt("plus"),"Adicionar curva"),S("ol",{class:"marks"},[...H.points].sort((tt,ft)=>tt[0]-ft[0]).map(tt=>S("li",{},S("span",{},en(_.x)?cd(Fa(_.x,tt[0])):"?"),S("span",{class:"by-hand"},I(tt)))))]}function xt(){let H=S("div",{class:"head"},S("label",{for:"markKind"},"Tipo"),S("select",{class:"field",id:"markKind",onchange:ft=>{[_.kind]=ld[ft.target.selectedIndex],_.error="",o()}},ld.map(([ft,_t])=>S("option",{selected:ft===_.kind},_t)))),tt={bars:N,matrix:K,lines:X}[_.kind]();v=_.kind==="matrix"?null:S("div",{class:"loupe",id:"loupe","aria-hidden":"true"}),i.replaceChildren(...[H,S("div",{class:"manual-steps"},tt),v,S("p",{class:"field-error mark-error",role:"alert",hidden:!0}),S("div",{class:"foot"})].filter(Boolean)),$t((l+d)/2,(c+f)/2),gt()}function gt(){let H=i.querySelector("#clicks"),tt=i.querySelector(".foot"),ft=i.querySelector(".mark-error");H?.replaceChildren(...(_.kind==="bars"?dt():Q()).filter(Boolean)),ft.hidden=!_.error,ft.replaceChildren(Nt("triangle-alert"),S("span",{},_.error));let _t=_.kind==="bars"?_.tops:_.curves[_.curve].points;tt.replaceChildren(...[_.kind!=="matrix"&&Sc({class:"btn quiet",id:"undoMark",disabled:!_t.length,onclick:It},Nt("undo-2"),"Desfazer"),_.kind==="bars"&&S("span",{class:"muted count-marks"},`${_.tops.length} de ${P()}`),Sc({class:"btn primary",id:"finish",disabled:!T()||_.busy,onclick:Et},_.kind==="matrix"?"Ler a matriz":"Concluir")].filter(Boolean)),t.repaint()}function It(){(_.kind==="bars"?_.tops:_.curves[_.curve].points).pop(),gt()}function $t(H,tt){v&&Object.assign(v.style,{backgroundImage:`url("${n.src}")`,backgroundSize:`${n.width*Ha}px ${n.height*Ha}px`,backgroundPosition:`${v.clientWidth/2-H*Ha}px ${v.clientHeight/2-tt*Ha}px`})}let se=H=>tt=>{i.contains(i.querySelector(".foot"))&&i.querySelector("#markKind")&&H(tt,t.at(tt))};t.svg.onpointermove=se((H,tt)=>$t(tt.x,tt.y)),t.svg.onclick=se((H,tt)=>{_.kind==="matrix"||tt.x<l||tt.x>d||tt.y<c||tt.y>f||(_.kind==="bars"?_.tops.length<P()&&_.tops.push([tt.x,tt.y]):_.curves[_.curve].points.push([tt.x,tt.y]),_.error="",gt())});function nt(H,tt){if(_.kind==="matrix"){od(t,H,tt,_.grid,t.repaint);return}let ft=y().flatMap(_t=>_t.anchors.map(([V,et],D)=>({p:V,v:et,i:D,id:_t.id,name:`Linha ${D+1}, ${_t.name.toLowerCase()}`,across:_t.id==="x"||_.kind==="bars"&&_.across,unit:_t.id==="y"?_.y.suffix:""})));if(za(t,H,tt,ft,(_t,V)=>{let et=ft[_t];_[et.id].anchors[et.i][0]=V,gt()}),_.kind==="bars"){for(let[_t,V]of _.tops)H.append(Kt("g",{class:"mark",transform:`translate(${_t} ${V})`},Kt("path",{d:_.across?`M0 ${-12*tt}V${12*tt}`:`M${-19*tt} 0H${19*tt}`}),Kt("circle",{r:4*tt})));return}_.curves.forEach((_t,V)=>{let et=[..._t.points].sort((A,at)=>A[0]-at[0]),D=et.map((A,at)=>`${at?"L":"M"}${A}`).join("");V===_.curve&&H.append(Kt("path",{class:"readline",d:D}),Kt("path",{class:"readline core",d:D}));for(let A of et)H.append(Kt("g",{class:"mark",transform:`translate(${A})`},Kt("circle",{r:(V===_.curve?4.5:3)*tt})))})}function mt(){let H=s?.title||"",tt=V=>({points:V.anchors,log:V.log,suffix:V.suffix});if(_.kind==="bars")return{kind:"bars",title:H,axis:tt(_.y),horizontal:_.across,rows:_.rows,cols:_.cols,colors:x?.colors.length===_.cols.length?x.colors:_.cols.map((V,et)=>Va[et%Va.length]),tops:_.tops};if(_.kind==="lines")return{kind:"lines",title:H,x_axis:tt(_.x),y_axis:tt(_.y),curves:_.curves.filter(V=>V.points.length)};let ft=_.grid,_t=[ft.lo,ft.hi].map(V=>wi(V));return{kind:"matrix",title:H,grid:[ft.x0,ft.y0,ft.x1,ft.y1],rows:ft.rows,cols:ft.cols,limits:_t.every(Number.isFinite)&&_t[0]!==_t[1]?_t:null}}async function Et(){_.busy=!0,gt(),await a(mt()),_.busy=!1,i.isConnected&&i.querySelector(".mark-error")&&gt()}return{render:xt,paint:nt,clicks:()=>_.kind!=="matrix",started:()=>_.tops.length>0||_.curves.some(H=>H.points.length),error(H){_.error=H,gt()}}}var L_={error_bars:"barras de erro",negative_bars:"barras negativas",band:"faixa sombreada",second_axis:"segundo eixo y"},D_="Eixo logarítmico não pode ter zero nem número negativo. Troque o número da linha 1.",pn=(i,...t)=>S("button",{type:"button",class:"btn",...i},...t),ud=(i,t)=>`${i}-${t}`;function wc(i,t){let e=S("p",{class:"field-error",id:"logError",role:"alert",hidden:!0},Nt("triangle-alert"),S("span",{},D_)),n=i.flatMap(s=>[S("span",{},s.name),...s.anchors.map((r,a)=>S("input",{class:"field",inputmode:"decimal",value:r[1]==null?"":$e(r[1],Math.abs(r[1])||1),"aria-label":`${s.name}, linha ${a+1}`,"data-axis":`${s.id}${a}`,onfocus:o=>o.target.select(),oninput:o=>{let l=wi(o.target.value),c=s.anchors.map((f,u)=>u===a?[f[0],l]:[...f]),d=Number.isFinite(l)&&t(s,{anchors:c})!==!1;o.target.setAttribute("aria-invalid",String(!d))}})),S("select",{class:"field","aria-label":`Escala: ${s.name}`,"data-log":s.id,onchange:r=>{let a=r.target.selectedIndex===1,o=a&&s.anchors.some(l=>l[1]!=null&&l[1]<=0);e.hidden=!o,(o||t(s,{log:a})===!1)&&(r.target.selectedIndex=s.log?1:0)}},S("option",{selected:!s.log},"Linear"),S("option",{selected:s.log},"Logarítmica"))]);return[S("div",{class:"axis-rows"},n),e]}function dd(i,t,e,n={}){let{work:s}=t,r=n.mode||"",a=null,o=null,l=0,c,d,f=null,u=!1,p=()=>s.chart.kind==="lines",g=()=>s.chart.kind==="matrix",x={};x.title=S("input",{class:"name",id:"checkTitle","aria-label":"Título do gráfico",placeholder:"Gráfico sem título",oninput:V=>{s.chart.title=V.target.value,e.save()}}),x.axis=pn({id:"axisBtn",class:"btn hand",onclick:()=>tt.axis()},Nt("move-horizontal"),S("span",{class:"txt"},"Ajustar eixo")),x.manual=pn({id:"manualBtn",class:"btn hand",title:"Marcar à mão (M)",onclick:()=>tt.manual()},Nt("crosshair"),S("span",{class:"txt"},"Marcar à mão")),x.restore=pn({id:"restore",title:"Restaurar leitura",onclick:()=>e.restore()},Nt("rotate-ccw"),S("span",{class:"txt"},"Restaurar leitura")),x.go=pn({id:"go3d",class:"btn primary",onclick:()=>e.view3d()},"Ver em 3D"),x.panel=S("aside",{class:"panel",id:"panel","aria-label":"Valores lidos"});let m=nd(t.image,t.box,(V,et)=>{if(r==="manual"){f.paint(V,et);return}let D={view:c,chart:s.chart,stacked:s.stacking==="stacked",on:a,dec:d,select:H};p()?en(s.chart.x_axis)&&en(s.chart.y_axis)&&ad(m,V,et,{...D,shown:T,spans:U()}):rd(m,V,et,D),r==="axis"&&za(m,V,et,se(),Et)}),h=(V,et,D)=>pn({class:`btn quiet${D?"":" square"}`,"aria-label":et,onclick:()=>m.zoom(V)},D||Nt(et.startsWith("Dim")?"minus":"plus"));x.sheet=S("div",{class:"sheet",id:"sheet"},m.svg,S("div",{class:"zoom"},h(1.25,"Diminuir imagem"),h(0,"Ajustar à tela","Ajustar à tela"),h(.8,"Aumentar imagem")));let _=S("section",{class:"screen solid check",id:"sCheck"},S("div",{class:"topbar"},S("div",{class:"title"},x.title,S("button",{type:"button",id:"checkCrop",onclick:()=>e.crop()},t.crop)),x.axis,x.manual,x.restore,x.go),x.sheet,x.panel);i.append(_),m.panWhen(V=>r!=="manual"&&!V.target.closest(".box, .hit"));function w(){c=je(s.chart),d=ji(c,Os(c))}let y=()=>c.values.flat().some(V=>V.v>=1e3),U=()=>Ei(c).map(([V,et])=>[V,...Dn(c,V,et)]).filter(V=>V[2]>V[1]),P=()=>ed(c,l),T=V=>{let et=P();return et.rows.map(D=>D.at[et.single?0:V]).filter(D=>D!=null&&(!et.single||V===l))},I=(V,et)=>x.panel.querySelector(`.cell[data-k="${ud(V,et)}"]`),v=()=>{u=!0,e.save()};function b(){let V=r==="manual";s&&w(),_.classList.toggle("wide",!V&&g()),_.classList.toggle("many",!V&&p()&&c.rows.length>3&&!P().single),x.sheet.classList.toggle("marking",V&&f.clicks()),x.title.value=s?.chart.title||"",x.title.disabled=!s||V;let et=!s||V||!Hu(s.chart);x.axis.disabled=et,x.axis.title=!s||V?"Ajustar eixo":g()?"Matriz não tem eixo de valor":et?"Este gráfico não tem eixo: os valores vêm dos números escritos":"Ajustar eixo (X)",x.axis.setAttribute("aria-pressed",String(r==="axis")),x.manual.setAttribute("aria-pressed",String(V)),x.manual.disabled=!s,x.go.disabled=x.restore.disabled=!s||V,V?f.render():L(),m.repaint()}function L(){let{chart:V}=s,et=V.notices.map(D=>L_[D]).filter(Boolean);x.doubts=S("div",{id:"doubtBar"}),x.inspect=S("div",{class:"inspect",id:"inspect","aria-live":"polite"}),x.panel.replaceChildren(S("div",{class:"head"},S("label",{for:"type"},"Tipo"),$()),x.doubts,...et.map(D=>S("div",{class:"notice-row"},S("div",{class:"notice doubt"},Nt("triangle-alert"),S("span",{},`Este gráfico tem ${D}, que o programa ainda não lê. Confira os valores.`)))),S("div",{class:"table-scroll"},p()?dt():K(),Q()),S("div",{class:"legend"},S("span",{},S("i",{style:{border:"1.5px dashed var(--doubt)"}}),"Conferir"),S("span",{class:"by-hand"},"12,3 ",S("span",{class:"muted"},"Editado à mão")),p()&&c.log&&S("span",{},"Eixo y log"),c.unit&&S("span",{},`Valores em ${c.unit}`)),x.inspect),xt()}function $(){let{chart:V,stacking:et}=s,A=[...et?[["bars","overlaid","Barras sobrepostas"],["bars","stacked","Barras empilhadas"]]:[["bars",null,"Barras"]],["matrix",null,"Matriz"],["lines",null,"Linhas"]],at=A.findIndex(ot=>ot[0]===V.kind&&(ot[1]||null)===(et||null));return S("select",{class:"field",id:"type",onchange:async ot=>{let[ht,ut]=A[ot.target.selectedIndex];ot.target.selectedIndex=at,await G("Trocar o tipo?","O gráfico será lido de novo e as correções feitas à mão serão perdidas.","Trocar")&&e.reread(ht,ut)}},A.map((ot,ht)=>S("option",{selected:ht===at},ot[2])))}let G=(...V)=>u||c.values.flat().some(et=>et.edited)?e.confirm(...V):!0,N=(V,et,D,A,at)=>S("input",{class:"name",value:D,title:D,placeholder:"sem nome","aria-label":`Nome d${A} ${et+1}`,"data-name":`${V}${et}`,style:at?{borderBottom:`3px solid ${at}`}:{},onfocus:()=>{o=[V,et],a=null,gt(),m.repaint()},oninput:ot=>{Ku(s,V,et,ot.target.value),ot.target.title=ot.target.value,w(),v(),xt()}}),X=(V,et)=>S("input",{class:"cell",inputmode:"decimal",placeholder:"vazio","data-k":ud(V,et),"aria-label":si(c,V,et)+(c.unit?`, em ${c.unit}`:""),onfocus:()=>{(a?.[0]!==V||a[1]!==et)&&H(V,et)},oninput:D=>{if(!Xu(s,V,et,wi(D.target.value,y()))){D.target.classList.add("bad");return}v(),xt(D.target),m.repaint()},onblur:D=>{D.target.classList.contains("bad")&&xt()},onkeydown:D=>{D.key==="Enter"&&(D.preventDefault(),D.target.classList.contains("bad")||tt.confirm())}});function K(){let{chart:V}=s,et=g(),D=c.cols.length>9;return S("table",{"aria-label":"Valores",class:D?"wide-table":null,style:D?{width:`${128+c.cols.length*56}px`}:{}},S("colgroup",{},S("col",{style:{width:`${et?128:c.cols.length>2?84:128}px`}})),S("thead",{},S("tr",{},S("th",{class:"xval"}),c.cols.map((A,at)=>S("th",{scope:"col"},N("c",at,A,et?"a coluna":"a série",V.colors[at]))))),S("tbody",{},c.rows.map((A,at)=>S("tr",{},S("th",{scope:"row",class:"xval"},N("r",at,A,et?"a linha":"a categoria")),c.cols.map((ot,ht)=>S("td",{},X(at,ht)))))))}function dt(){let V=P(),et=V.single?[l]:c.rows.map((ht,ut)=>ut),D=Math.max(...c.x.flat())-Math.min(...c.x.flat()),A=et.length>6,at=V.single&&S("div",{class:"head flush"},S("label",{for:"curve"},"Curva"),S("select",{class:"field",id:"curve",onchange:ht=>{l=ht.target.selectedIndex,a=null,b()}},c.rows.map((ht,ut)=>S("option",{selected:ut===l},ht||"curva sem nome")))),ot=V.long&&S("tbody",{class:"stats"},["Mínimo","Máximo","Último"].map((ht,ut)=>S("tr",{},S("th",{scope:"row",class:"xval"},ht),et.map(wt=>S("td",{},S("button",{type:"button",class:"stat","data-stat":`${ut}-${wt}`,onclick:()=>{let ct=Mc(c.values[wt]);ct&&H(wt,ct[ut])}}))))));return[at,S("table",{"aria-label":"Valores",class:A?"wide-table":null,style:A?{width:`${74+et.length*72}px`}:{}},S("colgroup",{},S("col",{style:{width:"74px"}})),S("thead",{},S("tr",{},S("th",{class:"xval muted small"},s.chart.x_axis.label||"x"),et.map(ht=>S("th",{scope:"col"},N("r",ht,c.rows[ht],"a curva",c.colors[ht]))))),S("tbody",{},V.rows.map(ht=>S("tr",{},S("th",{scope:"row",class:"xval"},$e(ht.x,D)),ht.at.map((ut,wt)=>S("td",{},ut==null?null:X(et[wt],ut)))))),ot)]}function Q(){let V=(at,ot)=>{Ju(s,at,ot),v(),b(),x.panel.querySelector(`[data-name="${at}${(at==="r"?c.rows:c.cols).length-1}"]`)?.select()},et=(at,ot,ht)=>pn({class:"btn quiet small",id:at,onclick:ht},Nt("plus"),ot);if(p())return S("div",{class:"adders"},et("addPoint","Ponto ou curva",()=>{a=o=null,r="point",gt(),m.repaint()}));let[D,A]=g()?["Linha","Coluna"]:["Categoria","Série"];return S("div",{class:"adders"},et("addRow",D,()=>V("r",`${D} ${c.rows.length+1}`)),et("addCol",A,()=>V("c",`${A} ${c.cols.length+1}`)))}function xt(V=null){w();for(let ot of x.panel.querySelectorAll(".cell")){let ht=c.values[ot.dataset.k.split("-")[0]][ot.dataset.k.split("-")[1]];ot.className="cell"+(ht.doubts.length?" doubt":"")+(ht.edited?" edited":""),ot!==V&&(ot.value=ht.v==null?"":Ln(c,ht,d))}for(let ot of x.panel.querySelectorAll(".stat")){let[ht,ut]=ot.dataset.stat.split("-").map(Number),wt=Mc(c.values[ut]),ct=c.x[ut].at(-1)-c.x[ut][0];ot.replaceChildren(...wt?[S("span",{class:"muted small"},`em ${$e(c.x[ut][wt[ht]],ct)} `),Ln(c,c.values[ut][wt[ht]],d)]:["vazio"])}let et=c.values.flat().filter(ot=>ot.accepted?.length).length,D=Ei(c).length,A=p()&&c.markers.every(ot=>!ot),at=A?["trecho","trechos"]:["valor","valores"];x.doubts.className=`doubts${D?"":" none"}`,x.doubts.replaceChildren(...D?[Nt("triangle-alert"),S("span",{},`${D} ${at[D>1?1:0]} para conferir`),pn({id:"nextDoubt",title:"Próxima dúvida (N)",onclick:()=>tt.next()},D>1?"Ver próximo":`Ver ${at[0]}`)]:et?[Nt("check"),S("span",{},`${et} ${Ue(et,"valor aceito","valores aceitos")} sem conferir`),pn({id:"review",onclick:()=>{Zu(s),v(),xt(),m.repaint(),tt.next()}},"Rever")]:[Nt("check"),S("span",{},"Nada para conferir")]),(!V||!x.inspect.contains(V))&&gt()}function gt(){let V=(...ct)=>x.inspect.replaceChildren(...ct.flat().filter(Boolean)),et=(ct,...C)=>S("p",{class:ct},...C);if(r==="axis"){let ct=p();V(et("",S("b",{},ct?"Ajustar eixos":"Ajustar eixo")),et("muted","Arraste cada linha até um número do eixo e escreva esse número aqui. Os valores que você editou à mão não mudam."),wc($t(),(C,M)=>nt(C.id,M)));return}if(r==="point"){V(It());return}if(o){let[ct,C]=o,M=ct==="r"?c.rows:c.cols,q=p()?"curva":g()?ct==="r"?"linha":"coluna":ct==="r"?"categoria":"série";V(et("muted",`Nome da ${q}`),et("",S("b",{},M[C]||"sem nome")),S("div",{class:"actions"},pn({class:"btn quiet",id:"removeLine",disabled:M.length<2,onclick:()=>{Qu(s,ct,C),o=null,l=0,v(),b()}},Nt("trash-2"),`Apagar ${q}`)));return}if(!a){V(et("muted",`Clique em ${p()?"um ponto da curva":g()?"uma célula":"uma barra"} ou em um valor para achar o par.`));return}let[D,A]=a,at=c.values[D][A],ot=vr(c,D,A),[ht,ut]=Dn(c,D,A);V(et("muted",si(c,D,A)),S("p",{},S("span",{class:"val"},Si(c,at,d))," ",S("span",{class:"muted"},`Origem: ${yr(c,D,A)}`)),ot&&et("why",Nt("triangle-alert"),S("span",{},ot)),!I(D,A)&&S("label",{class:"loose"},"Valor",X(D,A)),S("div",{class:"actions"},ot&&pn({class:"btn primary",id:"confirm",onclick:()=>tt.confirm()},Nt("check"),"Confirmar"),pn({class:"btn quiet",id:"erase",disabled:at.v==null,onclick:()=>{Yu(s,D,A),v(),xt(),m.repaint()}},Nt("trash-2"),ut>ht?"Apagar trecho":"Apagar valor")));let wt=x.inspect.querySelector(".loose input");wt&&(wt.className="cell"+(at.doubts.length?" doubt":"")+(at.edited?" edited":""),wt.value=at.v==null?"":Ln(c,at,d))}function It(){let V=(A,at,ot={})=>S("label",{},A,S("input",{class:"field",id:at,...ot})),et=V("Nome","newName",{value:`curva ${c.rows.length+1}`});et.hidden=!0;let D=S("select",{class:"field",id:"newCurve",onchange:()=>{et.hidden=D.selectedIndex<c.rows.length}},[...c.rows.map(A=>A||"curva sem nome"),"Nova curva"].map(A=>S("option",{},A)));return S("form",{novalidate:!0,class:"point-form",onsubmit:A=>{A.preventDefault();let at=A.target,ot=["newX","newY"].map(wt=>at.querySelector(`#${wt}`)),ht=ot.map(wt=>wi(wt.value,wt.id==="newY"&&y()));ot.forEach((wt,ct)=>wt.setAttribute("aria-invalid",String(!Number.isFinite(ht[ct]))));let ut=ju(s,D.selectedIndex<c.rows.length?D.selectedIndex:null,...ht,at.querySelector("#newName").value);ut&&(r="",[l]=ut,v(),b(),H(...ut,!0))}},S("p",{},S("b",{},"Adicionar ponto")),S("div",{class:"pair"},S("label",{},"Curva",D),et),S("div",{class:"pair"},V("x","newX",{inputmode:"decimal"}),V("Valor","newY",{inputmode:"decimal"})),S("div",{class:"actions"},S("button",{class:"btn primary"},"Adicionar"),pn({class:"btn quiet",onclick:()=>{r="",gt()}},"Cancelar")))}let $t=()=>(p()?[["x","Eixo x"],["y","Eixo y"]]:[["y","Eixo"]]).map(([V,et])=>({id:V,name:et,get anchors(){return s.chart[`${V}_axis`].anchors},get log(){return s.chart[`${V}_axis`].log}})),se=()=>$t().flatMap(V=>V.anchors.map(([et,D],A)=>({p:et,v:D,i:A,id:V.id,name:`Linha ${A+1}, ${V.name.toLowerCase()}`,across:V.id==="x"||s.chart.horizontal,unit:V.id==="y"?c.unit:""})));function nt(V,et){if(!Gu(s,V,et))return!1;if(v(),p()){let D=document.activeElement?.dataset?.axis,A=document.activeElement?.selectionStart;D?(xt(document.activeElement),mt()):L(),D&&A!=null&&document.activeElement.setSelectionRange?.(A,A)}else xt(document.activeElement);return m.repaint(),!0}function mt(){let V=P(),et=Math.max(...c.x.flat())-Math.min(...c.x.flat());[...x.panel.querySelectorAll("tbody:not(.stats) th")].forEach((D,A)=>{V.rows[A]&&(D.textContent=$e(V.rows[A].x,et))})}function Et(V,et){let D=se()[V];nt(D.id,{anchors:s.chart[`${D.id}_axis`].anchors.map((A,at)=>at===D.i?[et,A[1]]:[...A])})}function H(V,et,D){if(a=[V,et],o=null,r==="point"&&(r=""),p()&&P().single&&l!==V&&(l=V,L()),gt(),m.repaint(),!D)return;let A=I(V,et)||x.inspect.querySelector(".loose input");A?.focus(),A?.select(),A?.scrollIntoView({block:"nearest",inline:"nearest"})}let tt={axis(){x.axis.disabled||(r=r==="axis"?"":"axis",a=o=null,b())},async manual(){if(!x.manual.disabled){if(r==="manual"){if(f.started()&&!await e.confirm("Sair da marcação?","As marcas que você fez serão perdidas.","Sair"))return;f=null,r=""}else ft(s.chart.kind);b()}},next(){if(!s||r==="manual")return;let V=Ei(c);if(!V.length)return;r&&(r="",b());let et=a?V.findIndex(([D,A])=>D===a[0]&&A===Dn(c,...a)[0]):-1;H(...V[(et+1)%V.length],!0)},confirm(){if(!a)return;let V=c.values[a[0]][a[1]].doubts.length;V&&(qu(s,...a),v()),xt(),m.repaint(),V&&Ei(c).length?tt.next():document.activeElement?.blur?.()},move(V,et){if(!a||r)return;let[D,A]=a,[at,ot]=p()?[D+et,A+V]:[D+et,A+V];if(p()&&et&&c.values[at]){let ht=c.x[D][A];H(at,c.x[at].reduce((ut,wt,ct)=>Math.abs(wt-ht)<Math.abs(c.x[at][ut]-ht)?ct:ut,0));return}c.values[at]?.[ot]&&H(at,ot)}};function ft(V){r="manual",a=o=null,f=hd({panel:x.panel,sheet:m,box:t.box,image:t.image,chart:s?.chart,kind:V,done:e.marked,rerender:b})}function _t(V){let et=V.target.matches?.("input, select, textarea")||document.querySelector("dialog[open]");if(V.key==="Escape"&&!document.querySelector("dialog[open]")){et?V.target.blur():r&&r!=="manual"?(r="",b()):s&&r!=="manual"&&(a=o=null,gt(),m.repaint());return}let D=V.key.toLowerCase()==="n"&&V.target.matches?.(".cell");if(et&&!D||V.ctrlKey||V.metaKey||V.altKey||document.querySelector("dialog[open]"))return;let A={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[V.key];if(A){tt.move(...A);return}if(V.key==="Enter"&&!V.target.closest?.("button")){V.preventDefault(),tt.confirm();return}let at={n:tt.next,x:tt.axis,m:tt.manual}[V.key.toLowerCase()];at&&(V.preventDefault(),at())}return document.addEventListener("keydown",_t),(!s||r==="manual")&&ft(n.kind||s?.chart.kind||"bars"),b(),{destroy(){document.removeEventListener("keydown",_t),m.destroy(),_.remove()},losing:()=>s?G("Restaurar a leitura?","As correções feitas à mão neste gráfico serão perdidas.","Restaurar"):!0,markError:V=>f?.error(V)}}var fd=i=>i.replace(/[\\/:*?"<>|\u0000-\u001f]/g,"-").replace(/[. ]+$/,"").trim()||"grafico";function U_(i,t){let e=S("a",{href:URL.createObjectURL(i),download:t});document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),6e4)}function pd({name:i,counts:t,make:e,toast:n,errorText:s}){let{hidden:r,doubts:a,accepted:o}=t,l=t.stretches?Ue(a,"trecho","trechos"):Ue(a,"valor","valores"),c=(v,b,L)=>S("label",{class:"radio"},S("input",{type:"radio",name:"fmt",value:v,checked:v==="html",autofocus:v==="html",onchange:()=>T(!0)}),S("b",{},b),S("span",{},L)),d=S("input",{type:"checkbox",checked:!0}),f=S("label",{class:"tick",id:"incOrig"},d,S("span",{},"Incluir o recorte original da imagem")),u=S("span"),p=S("div",{class:"notice",id:"hiddenNotice",hidden:!r},Nt("eye-off"),u),g=S("div",{class:"notice doubt",id:"doubtNotice",hidden:!a},Nt("triangle-alert"),S("span",{},`${a} ${l} ainda ${Ue(a,"não foi conferido e vai marcado","não foram conferidos e vão marcados")} no arquivo.`)),x=S("div",{class:"notice",id:"blindNotice",hidden:!o},Nt("triangle-alert"),S("span",{},`${o} ${Ue(o,"valor foi aceito","valores foram aceitos")} sem conferir. Quem abrir o HTML só vê isso ao clicar no valor.`)),m=S("input",{class:"field",id:"fname",spellcheck:"false"}),h=S("span"),_=S("button",{class:"btn primary",id:"download"},Nt("download"),h),w=S("p",{class:"field-error",role:"alert",hidden:!0},Nt("triangle-alert"),S("span")),y=()=>P.close(),U=()=>P.querySelector('[name="fmt"]:checked').value,P=S("dialog",{id:"exportDlg","aria-labelledby":"exportH",onclose:()=>P.remove()},S("form",{method:"dialog",onsubmit:I},S("header",{},S("h2",{id:"exportH"},"Exportar gráfico"),S("button",{type:"button",class:"btn quiet square","aria-label":"Fechar",onclick:y},Nt("x"))),S("div",{class:"body"},S("fieldset",{"aria-label":"Formato"},c("html","HTML interativo","Para abrir no PC, sem internet e sem instalar nada. Dá para girar, isolar e ver os valores."),c("png","Imagem PNG","A vista atual, com título, eixos e escala. Boa para ver no celular.")),f,p,g,x,S("div",{},S("label",{for:"fname"},"Nome do arquivo"),m),w),S("footer",{},S("button",{type:"button",class:"btn quiet",onclick:y},"Cancelar"),_)));function T(v){let b=U()==="html",L=v?m.value.replace(/\.(html|png)$/i,""):`${fd(i.replace(/\.[^.]+$/,""))}-3d`;m.value=`${L}.${b?"html":"png"}`,h.textContent=b?"Baixar HTML":"Baixar PNG",f.hidden=!b,u.textContent=b?`${r} ${Ue(r,"item está oculto, mas vai","itens estão ocultos, mas vão")} no arquivo. Quem abrir pode mostrar tudo em “Todas”.`:`${r} ${Ue(r,"item oculto não aparece","itens ocultos não aparecem")} na imagem.`}async function I(v){v.preventDefault();let b=U(),L=`${fd(m.value.replace(/\.(html|png)$/i,""))}.${b}`;_.disabled=!0,w.hidden=!0;try{U_(await(b==="html"?e.html(d.checked):e.png()),L),P.close(),n(`${L} baixado.`)}catch($){w.hidden=!1,w.lastChild.textContent=s($),_.disabled=!1}}document.body.append(P),T(),P.showModal()}var hn=(i,...t)=>S("button",{type:"button",class:"btn",...i},...t),_d={bars:["chart-column","Barras"],matrix:["grid-3x3","Matriz"],lines:["chart-line","Linhas"],scatter:["ban","Dispersão"],other:["ban","Outro tipo"]},Ga=i=>["bars","matrix","lines"].includes(i),Wa=(i,t)=>(i.append(t),{destroy:()=>t.remove()});function N_(){let i=(n,s,r)=>{let o=n*Math.cos(.62)+r*Math.sin(.62),l=-n*Math.sin(.62)+r*Math.cos(.62),c=900/(17-l);return`${(o*c).toFixed(1)} ${(-(s-2.2)*c+l*c*.42).toFixed(1)}`},t=[],e=(n,s)=>t.push(`M${i(...n)}L${i(...s)}`);for(let n=-5;n<=5;n++)e([n,0,-4],[n,0,4]),Math.abs(n)<=4&&e([-5,0,n],[5,0,n]);for(let n=0;n<=5;n++)e([-5,n,-4],[5,n,-4]),e([-5,n,-4],[-5,n,4]);for(let n of[[-5,-4],[5,-4],[-5,4]])e([n[0],0,n[1]],[n[0],5,n[1]]);return Kt("svg",{class:"empty-grid",viewBox:"-520 -330 1040 720","aria-hidden":"true"},Kt("path",{d:t.join("")}))}function vd(i,t,e){let n=t.path&&!t.images.length,s=t.path?.split(/[\\/]/).filter(Boolean).at(-1),r=S("input",{class:"field",id:"path",autocomplete:"off",spellcheck:"false",placeholder:"D:\\graficos",value:t.path||""}),a=S("p",{class:"field-error",id:"pathError",role:"alert",hidden:!0},Nt("triangle-alert"),S("span")),o=f=>{a.hidden=!f,a.lastChild.textContent=f||"",r.setAttribute("aria-invalid",String(!!f)),f&&r.setAttribute("aria-describedby","pathError")},l=hn({class:"btn primary",id:"chooseFolder",onclick:()=>c(e.pick,!0)},Nt("folder-open"),n?"Escolher outra pasta":"Escolher pasta");async function c(f,u){o(""),l.disabled=!0;let p=l.lastChild.textContent;u&&(l.lastChild.textContent="Escolha na janela que abriu");try{await f()}catch(g){o(ei(g))}l.disabled=!1,l.lastChild.textContent=p}let d=S("form",{id:"pathForm",novalidate:!0,onsubmit:f=>{f.preventDefault();let u=r.value.trim();u?c(()=>e.open(u)):o("Cole o caminho de uma pasta.")}},S("label",{for:"path"},"Ou cole o caminho da pasta"),S("div",{class:"path-row"},r,S("button",{class:"btn"},"Abrir")),a);return Wa(i,S("section",{class:"screen",id:"sFolder"},N_(),S("span",{class:"wordmark"},"chart-to-3d"),S("div",{class:"intro"},S("h1",{id:"folderTitle"},n?"Esta pasta não tem PNG nem JPG":"Veja seus gráficos de barras, linhas e matrizes em 3D"),S("p",{class:"muted",id:"folderText"},n?`A pasta “${s}” foi aberta, mas não há imagens no primeiro nível. Subpastas não são lidas. Escolha a pasta em que as imagens estão.`:"Escolha a pasta onde estão as imagens. O programa lê PNG e JPG do primeiro nível, sem entrar em subpastas."),S("div",{class:"row-actions"},l,t.images.length>0&&hn({class:"btn quiet",id:"back",onclick:e.back},"Voltar")),d,S("p",{class:"muted small"},"As imagens não são alteradas e nada sai deste computador."))))}function yd(i,t,e,n,s=!1){let{width:r,height:a}=t,o=([y,U,P,T])=>({left:`${y/r*100}%`,top:`${U/a*100}%`,width:`${(P-y)/r*100}%`,height:`${(T-U)/a*100}%`}),l=e.length,c=S("p",{class:"muted",id:"cropHelp"}),d=hn({class:"btn hand",id:"drawCrop",onclick:()=>m(!u)},Nt("crop"),"Desenhar recorte"),f=hn({class:"btn primary",id:"openCrop",hidden:!0,onclick:()=>n.draw(p)},"Abrir recorte"),u=!1,p=null,g=null,x=S("div",{id:"cropWrap",style:{width:`min(100%, 1240px, calc((100vh - 390px) * ${r/a}))`,aspectRatio:`${r/a}`}},S("img",{src:t.src,alt:`Imagem ${t.name}`,draggable:"false"}),e.map((y,U)=>{let P=y.saved||Ga(y.kind),[T,I]=y.kind?_d[y.kind]:["crop","Recorte seu"];return S("button",{type:"button",class:`crop${P?"":" no"}`,style:o(y.box),"aria-disabled":P?null:"true",onclick:()=>n.open(y)},S("span",{},Nt(T),`${U+1}. ${I}${y.saved?", já lido":""}`))}));function m(y){u=y,p=null,w.classList.toggle("drawing-crop",u),d.setAttribute("aria-pressed",String(u)),c.textContent=u?"Arraste sobre a imagem para marcar um gráfico. Puxe os cantos para ajustar.":"Clique no gráfico que você quer abrir. Se o contorno estiver errado, desenhe o seu.",h()}function h(){g?.remove(),f.hidden=!p,x.classList.toggle("clipped",!!p),p&&(g=S("div",{id:"myCrop",style:o(p)},S("b"),S("b"),S("b"),S("b")),x.append(g))}x.addEventListener("pointerdown",y=>{if(!u||y.button)return;y.preventDefault();let U=x.getBoundingClientRect(),P=L=>Math.min(1,Math.max(0,L)),T=L=>[P((L.clientX-U.left)/U.width)*r,P((L.clientY-U.top)/U.height)*a],I=g?[...g.children].indexOf(y.target):-1,[v,b]=I>=0?[p[I%2?0:2],p[I>1?1:3]]:T(y);hr(L=>{let[$,G]=T(L),N=[Math.min(v,$),Math.min(b,G),Math.max(v,$),Math.max(b,G)];N[2]-N[0]>=40&&N[3]-N[1]>=40&&(p=N,h())})});let _=l?`${l} ${Ue(l,"gráfico encontrado","gráficos encontrados")}`:"nenhum gráfico encontrado",w=S("section",{class:"screen solid",id:"sCrop"},S("div",{class:"topbar"},S("div",{class:"title"},S("h1",{},"Escolha um gráfico"),S("span",{id:"cropFile"},`${t.name}, ${_}`)),d,f),S("div",{class:"canvas-area"},x,c));return m(s||!l),Wa(i,w)}function Xa(i,t,...e){return Wa(i,S("section",{class:"screen",id:"sMessage"},S("div",{class:`message${t?"":" alone"}`},t&&S("div",{class:"pic"},t),S("div",{"aria-live":"polite"},e))))}var $a=(i,t)=>pr({...i,x:0,y:0},t||[0,0,i.width,i.height]),md={bars:["Achar as barras","Ler nomes e números","Medir pelo eixo"],matrix:["Achar as células","Ler nomes e números","Comparar com a escala de cores"],lines:["Achar as curvas","Ler nomes e números","Medir pelos dois eixos"]};function Ec(i,t,{box:e,kind:n,caption:s},r){return Xa(i,t.width&&$a(t,e),S("h1",{},e?"Lendo o gráfico":"Procurando gráficos"),S("p",{class:"muted"},s),S("div",{class:"progress waiting",role:"progressbar","aria-label":"Leitura"},S("i")),e&&md[n]&&S("ol",{class:"steps"},md[n].map(a=>S("li",{},Nt("circle-dashed"),a))),r&&S("div",{class:"actions"},hn({onclick:r},"Cancelar")))}var gd={no_axis:{lines:"O programa não achou as marcas do eixo, então não sabe quanto vale cada ponto.",bars:"O programa não achou as marcas do eixo, então não sabe quanto vale cada barra."},no_bars:"O programa não achou barras neste recorte.",no_lines:"O programa não achou curvas neste recorte.",too_many_curves:"Há mais de 12 curvas neste gráfico.",no_cells:"O programa não achou as células da matriz.",matrix_too_large:"A matriz tem mais de 50 linhas ou colunas, que é o limite do programa.",no_color_scale:"As células não têm números escritos e o programa não achou a escala de cores.",no_plot:"O programa não achou um gráfico neste recorte."},xd={bars:"Você pode marcar dois pontos do eixo e o topo de cada barra. Leva cerca de um clique por barra.",matrix:"Você pode enquadrar a matriz e informar o tamanho e a escala de cores.",lines:"Você pode marcar dois pontos de cada eixo e os pontos de cada curva."},Tc=(i,t)=>{let e=gd[i]||gd.no_plot;return typeof e=="string"?e:e[t]||e.bars};function bd(i,t,e,n,s,r){return Xa(i,$a(t,e),S("h1",{},"Não deu para ler este gráfico"),S("p",{class:"muted"},Tc(n,s)),S("p",{class:"muted"},xd[s]||xd.bars),S("div",{class:"actions"},hn({class:"btn primary",onclick:r.manual},"Marcar à mão"),hn({onclick:r.crop},"Refazer recorte"),hn({class:"btn quiet",onclick:r.again},"Ler de novo")))}function Md(i,t,e,n,s){return Xa(i,$a(t,e),S("h1",{},n==="scatter"?"Este é um gráfico de dispersão":"O programa não reconheceu este gráfico"),S("p",{class:"muted"},"O programa lê barras, linhas e matrizes. Dispersão, boxplot, pizza e imagens que já são 3D ficam de fora."),S("p",{class:"muted"},"Se houver barras, linhas ou uma matriz nesta imagem, desenhe um recorte em volta."),S("div",{class:"actions"},hn({class:"btn primary",onclick:s.crop},"Desenhar recorte"),s.next&&hn({onclick:s.next},"Próxima imagem")),S("p",{class:"muted small read-as"},"O programa errou o tipo? Ler como:"),S("div",{class:"actions tight"},["bars","lines","matrix"].map(r=>hn({class:"btn quiet",onclick:()=>s.as(r)},_d[r][1]))))}function Sd(i,t,e){return Xa(i,null,S("h1",{},"Não deu para abrir"),S("p",{class:"muted"},ei(t)),S("div",{class:"actions"},hn({class:"btn primary",onclick:e.again},"Tentar de novo"),hn({onclick:e.folder},"Trocar pasta")))}function wd(i,t,{overlaid:e,stacked:n},s){let r=je(e),a=je(n),o=Math.max(...[r,a].map(N=>ji(N,Os(N)))),l=(N,X,K)=>N.values[X][K].v??0,c=N=>r.cols.map((X,K)=>K).filter(X=>Math.abs(l(r,N,X)-l(a,N,X))>1e-9),d=N=>r.values[N].every(X=>!X.doubts.length),f=N=>Math.min(...r.cols.map((X,K)=>l(a,N,K)))*(d(N)?1:.1),u=r.rows.map((N,X)=>X).filter(N=>c(N).length),p=u.reduce((N,X)=>f(X)>f(N)?X:N,u[0]??0),g=N=>r.cols[N]||`série ${N+1}`,x=ks(r.cols.map((N,X)=>g(X))),m=c(p)[0]??0,h=r.cols.map((N,X)=>X).find(N=>N!==m)??0,_=Math.max(...r.cols.map((N,X)=>l(r,p,X))),w=(N,X)=>Ln(N,N.values[p][X],o)+N.unit,y=178,U=150/_,P=212/r.cols.length,T=N=>Kt("svg",{viewBox:"0 0 300 206","aria-hidden":"true"},r.cols.map((X,K)=>{let dt=44+P*(K+.5),Q=y-l(N,p,K)*U;return[Kt("rect",{x:dt-23,y:Q,width:46,height:y-Q,fill:e.colors[K]||"#5c8aa6",stroke:"#a3afbc","stroke-width":.5}),Kt("text",{x:dt,y:Q-8,"text-anchor":"middle"},w(N,K)),Kt("text",{class:"t2",x:dt,y:198,"text-anchor":"middle"},x[K])]}),Kt("path",{d:`M30 ${y}H270`,stroke:"#a3afbc"})),I=r.values[p].map(N=>N.box).filter(Boolean),v=.12*Math.max(...I.flatMap(N=>[N[2]-N[0],N[3]-N[1]]),60),b=[0,1,2,3].map(N=>(N<2?Math.min:Math.max)(...I.map(X=>X[N]))),L=I.length?[Math.max(0,b[0]-v),Math.max(0,b[1]-v),Math.min(t.width,b[2]+v),Math.min(t.height,b[3]+v)]:null,$=r.cols.length===2,G=(N,X,K,dt)=>S("button",{type:"button",class:"option","data-a":N,onclick:()=>s(N)},S("b",{},X),S("span",{class:"muted"},K),T(dt));return Wa(i,S("section",{class:"screen",id:"sAsk"},S("div",{class:"ask"},S("div",{class:"pic",role:"img","aria-label":`Barra de ${r.rows[p]} no original`},$a(t,L)),S("div",{},S("h1",{},"As cores da mesma barra se somam?"),S("p",{class:"lead muted"},`Na imagem, barras sobrepostas e empilhadas ficam iguais. A resposta muda os valores da série “${g(m)}” e vale para o gráfico todo. Veja como fica ${r.rows[p]}:`),S("div",{class:"options"},G("overlaid","Não, estão sobrepostas",$?`As duas começam no zero. “${g(m)}” vai até o topo.`:"Todas começam no zero.",r),G("stacked","Sim, estão empilhadas",`${$?`“${g(m)}” começa onde “${g(h)}” termina.`:"Cada uma começa onde a outra termina."} O total é ${w(r,m)}.`,a)),S("p",{class:"muted small ask-hint"},"Na dúvida, procure no texto do gráfico se uma série faz parte da outra. Dá para trocar depois, na conferência.")))))}var Cn=document.getElementById("main"),qa=S("div",{id:"toast",role:"status",hidden:!0}),vt={folder:{path:null,images:[]},ref:null,image:null,panels:null,saved:[],box:null,kind:null,panel:null,work:null,name:""},Ie=null,Pc=0,Ed=0;function $i(i){qa.textContent=i,qa.hidden=!1,clearTimeout(Ed),Ed=setTimeout(()=>{qa.hidden=!0},5e3)}function Pn(i){return Ie?.destroy(),Ie=null,Ka(),vt.name=i,Ya.hidden=i==="folder"||!vt.folder.images.length,++Pc}var Rn=i=>i!==Pc;async function qi(i,t,e){try{return await t()}catch(n){if(Rn(i))return;Pn("error"),Ie=Sd(Cn,n,{again:e,folder:ja});return}}var Xi=null,Ac=0,dr=Promise.resolve();function Ic(){vt.work&&(Xi={id:vt.ref.id,panel:vt.panel,work:vt.work},clearTimeout(Ac),Ac=setTimeout(Ka,250))}function Ka(i=!1){if(!Xi)return;let{id:t,panel:e,work:n}=Xi,s=structuredClone(n);Xi=null,clearTimeout(Ac);let r=async()=>{try{let a=await Xe.save(t,e,s,i),o=vt.folder.images.find(l=>l.id===t);o&&(o.status=a,fr(o))}catch(a){$i(`Não deu para salvar. ${ei(a)}`),!Xi&&vt.work&&vt.ref?.id===t&&vt.panel===e&&(Xi={id:t,panel:e,work:vt.work})}};i===!0?r():dr=dr.then(r)}async function Cc(){if(Ka(),await dr,Xi)throw new Ps("not_saved")}addEventListener("pagehide",()=>Ka(!0));var Ja=S("div",{class:"items"}),Td=S("b"),Ad=S("span",{class:"muted small"}),ur=S("button",{type:"button",class:"btn quiet square toggle",id:"stripToggle",onclick:()=>Lc()}),Ya=S("nav",{id:"strip","aria-label":"Imagens da pasta",hidden:!0},S("button",{type:"button",class:"folder-btn",id:"changeFolder",title:"Trocar pasta",onclick:()=>ja()},S("span",{},Nt("folder-open"),Td),Ad,S("span",{class:"muted small"},"Trocar pasta")),Ja,S("button",{type:"button",class:"btn",id:"acceptAll",title:"Ler e aceitar todas as imagens sem conferir",onclick:()=>k_()},Nt("check"),"Validar todas"),ur);function Lc(i=!Ya.classList.contains("closed")){Ya.classList.toggle("closed",i);let t=i?"Mostrar imagens":"Recolher imagens";ur.replaceChildren(Nt(i?"chevron-up":"chevron-down")),ur.setAttribute("aria-expanded",String(!i)),ur.setAttribute("aria-label",t),ur.title=`${t} (G)`}var O_={unread:["","circle-dashed","Não lido"],check:["doubt","triangle-alert",""],accepted:["","check","Aceito sem conferir"],done:["done","check","Conferido"],unsupported:["","ban","Sem suporte"]};function fr(i){let t=Ja.querySelector(`[data-id="${i.id}"]`),[e,n,s]=O_[i.status.state],r=i.status.doubts,a=s||`${r} para conferir`;t&&(t.title=`${i.name}: ${a}`,t.setAttribute("aria-label",`${i.name}, ${a}`),t.querySelector(".state").replaceWith(S("span",{class:`state ${e}`},Nt(n),e==="doubt"&&String(r))),i.id===vt.ref?.id?t.setAttribute("aria-current","true"):t.removeAttribute("aria-current"))}function Cd(){let{path:i,images:t}=vt.folder;Td.textContent=i?.split(/[\\/]/).filter(Boolean).at(-1)||"",Ad.textContent=`${t.length} ${t.length===1?"imagem":"imagens"}`,Ja.replaceChildren(...t.map(e=>S("button",{type:"button",class:"thumb","data-id":e.id,onclick:()=>Yi(e)},S("i",{},S("img",{src:Xe.file(e.id),alt:"",loading:"lazy",decoding:"async"})),S("span",{class:"cap"},S("span",{},e.name),S("span",{class:"state"}))))),t.forEach(fr)}function Rc(i){vt.folder=i,vt.ref=vt.work=null,Cd(),i.images.length?Yi(i.images[0]):ja()}function ja(){Pn("folder"),Ie=vd(Cn,vt.folder,{pick:async()=>{let i=await Xe.pickFolder();i&&Rc(i)},open:async i=>Rc(await Xe.openFolder(i)),back:()=>Yi(vt.ref||vt.folder.images[0])})}async function k_(){if(!document.querySelector("dialog[open]")){try{Ie?.flush?.(),await Cc()}catch(i){$i(ei(i));return}ku({images:vt.folder.images,errorText:ei,run:async(i,t)=>{vt.work&&(Pn("batch"),vt.work=null,await Cc());let e=await Xe.accept(i.id,t);return i.status=e.status,fr(i),e},done:i=>{i&&Yi(vt.ref||vt.folder.images[0])}})}}function F_(i){return new Promise((t,e)=>{let n=new Image;n.onload=()=>t({width:n.naturalWidth,height:n.naturalHeight}),n.onerror=()=>e(Object.assign(new Error("image"),{code:"unreadable_image"})),n.src=i})}var Rd=i=>i.split("-").map(Number);async function Yi(i,t=!1){let e=Pn("loading"),n=()=>Yi(i,t),s=Xe.file(i.id),r=vt.image?.id!==i.id;Object.assign(vt,{ref:i,work:null,box:null,panel:null,kind:null},r?{panels:null,image:null}:{}),vt.folder.images.forEach(fr),Ja.querySelector("[aria-current]")?.scrollIntoView({block:"nearest",inline:"nearest"}),await dr;let a=await qi(e,async()=>({size:vt.image||await F_(s),saved:await Xe.works(i.id)}),n);if(!(!a||Rn(e))){if(vt.image={id:i.id,name:i.name,src:s,width:a.size.width,height:a.size.height},vt.saved=a.saved,vt.saved.length&&!t){Dc(vt.saved[0],!0);return}await Pd(e,n)&&(vt.panels.length===1&&!vt.saved.length&&!t?bi(vt.panels[0].box,vt.panels[0].kind):yi(t))}}async function Pd(i,t){if(vt.panels)return!0;Ie?.destroy(),Ie=Ec(Cn,vt.image,{caption:vt.image.name});let e=await qi(i,()=>Xe.panels(vt.ref.id),t);return!e||Rn(i)?!1:(vt.panels=e.panels,e.panels.length&&!e.panels.some(n=>Ga(n.kind))&&vt.ref.status.state==="unread"&&(vt.ref.status={state:"unsupported",doubts:0},fr(vt.ref)),!0)}var Id=()=>{let i=vt.panels?.findIndex(t=>t.id===vt.panel)??-1;return i<0?vt.ref.name:`${vt.ref.name}, recorte ${i+1}`};async function yi(i=!1){let t=Pn("crop");if(!await Pd(t,()=>yi(i)))return;await dr;let e=await qi(t,()=>Xe.works(vt.ref.id),()=>yi(i));if(!e||Rn(t))return;vt.saved=e,Ie?.destroy();let n=vt.panels.map(r=>({...r,saved:e.includes(r.id)})),s=e.filter(r=>!vt.panels.some(a=>a.id===r)).map(r=>({id:r,box:Rd(r),kind:null,saved:!0}));Ie=yd(Cn,vt.image,[...n,...s],{open:r=>{r.saved?Dc(r.id):Ga(r.kind)?bi(r.box,r.kind):Ld(r.box,r.kind)},draw:r=>bi(r)},i)}async function Dc(i,t){let e=Pn("loading"),n=()=>Dc(i,t),s=await qi(e,()=>Xe.load(vt.ref.id,i),n);if(!(Rn(e)||s===void 0)){if(!s){bi(Rd(i));return}s.chart.kind==="lines"&&!s.order.length&&(s.order=Ns(je(s.chart))),Object.assign(vt,{panel:i,work:s,box:s.box,kind:s.chart.kind}),t?Dd():Ls()}}async function bi(i,t,e){let n=Pn("reading");Object.assign(vt,{box:i,kind:t||null,work:null}),Ie=Ec(Cn,vt.image,{box:i,kind:t,caption:vt.ref.name},()=>yi());let s=await qi(n,()=>Xe.read(vt.ref.id,i,t,e),()=>bi(i,t,e));if(!s||Rn(n))return;vt.panel=s.panel_id,vt.panels?.forEach(a=>{!vt.kind&&a.id===vt.panel&&(vt.kind=a.kind)});let{reading:r}=s;if(r.type==="chart"){Za(r,e||null);return}if(r.type==="unsupported"){Ld(i,r.kind);return}if(Pn(r.type),r.type==="needs_stacking"){Ie=wd(Cn,vt.image,r,a=>Za(r[a],a));return}Ie=bd(Cn,vt.image,i,r.reason,r.kind||vt.kind,{manual:()=>Ls({mode:"manual",kind:r.kind||vt.kind}),crop:()=>yi(!0),again:()=>bi(i,t,e)})}function Za(i,t){Object.assign(vt,{work:Vu(i,vt.box,t),kind:i.kind}),Ic(),Ls()}function Ld(i,t){Pn("unsupported");let e=Ud(1);vt.box=i,Ie=Md(Cn,vt.image,i,t,{crop:()=>yi(!0),next:e&&(()=>Yi(e)),as:n=>bi(i,n)})}function B_(i,t,e){return new Promise(n=>{let s=S("dialog",{"aria-labelledby":"askH",onclose:()=>{let r=s.returnValue==="ok";s.remove(),n(r)}},S("form",{method:"dialog"},S("header",{},S("h2",{id:"askH"},i)),S("div",{class:"body"},S("p",{},t)),S("footer",{},S("button",{class:"btn quiet",value:"cancel",autofocus:!0},"Cancelar"),S("button",{class:"btn primary",value:"ok"},e))));document.body.append(s),s.showModal()})}function Ls(i){let t=Pn("check");Ie=dd(Cn,{image:vt.image,box:vt.box,crop:Id(),work:vt.work},{save:Ic,toast:$i,confirm:B_,view3d:Dd,crop:()=>yi(),reread:(e,n)=>bi(vt.box,e,n),restore:async()=>{if(!await Ie.losing())return;let{box:e,work:n}=vt,s=await qi(t,()=>Xe.read(vt.ref.id,e,n.chart.kind,n.stacking),()=>Ls());if(!(!s||Rn(t))){if(s.reading.type!=="chart"){$i("Este gráfico foi marcado à mão, então não há leitura para restaurar.");return}Za(s.reading,n.stacking),$i("Leitura original restaurada.")}},marked:async e=>{let n;try{n=await Xe.manual(vt.ref.id,vt.box,e)}catch(s){Rn(t)||Ie.markError(ei(s));return}if(!Rn(t)){if(n.reading.type!=="chart"){Ie.markError(Tc(n.reading.reason,e.kind));return}vt.panel=n.panel_id,Za(n.reading,null)}}},i)}async function Dd(){let i=Pn("3d"),{work:t,image:e}=vt;try{let n=await Nu(Cn,{...t,original:{src:e.src,x:0,y:0,width:e.width,height:e.height},caption:Id()},{onChange:s=>{Object.assign(t,s),vt.work===t&&Ic()},onCheck:()=>Ls(),onCrop:()=>yi(),onExport:()=>pd({name:vt.ref.name,counts:Ie.counts(),toast:$i,errorText:ei,make:{png:()=>Ie.toPNG(),html:async s=>(Ie.flush(),await Cc(),Xe.exported(vt.ref.id,vt.panel,s))}})});if(Rn(i)){n.destroy();return}Ie=n,document.body.dataset.ready=String(i)}catch(n){if(console.error(n),Rn(i))return;Ls(),$i("Este navegador não conseguiu abrir o 3D. Atualize o navegador ou ative a aceleração de vídeo.")}}function Ud(i){let{images:t}=vt.folder,e=t.findIndex(n=>n.id===vt.ref?.id);return t.length>1&&e>=0?t[(e+i+t.length)%t.length]:null}document.addEventListener("keydown",i=>{if(!(mr(i)||i.ctrlKey||i.metaKey||i.altKey||vt.name==="folder")){if(i.key==="PageUp"||i.key==="PageDown"){let t=Ud(i.key==="PageUp"?-1:1);t&&(i.preventDefault(),Yi(t))}else if(i.key.toLowerCase()==="g")Lc();else if(i.key==="?"&&vt.name!=="3d"){let t=bc(!1);t.addEventListener("close",()=>t.remove()),document.body.append(t),t.showModal()}}});new EventSource("/api/alive");gr();Cn.append(qa);document.body.append(Ya);Lc(!1);(async function i(){let t=Pc,e=await qi(t,Xe.folder,i);e&&(e.images.length?Rc(e):(vt.folder=e,Cd(),ja()))})();
