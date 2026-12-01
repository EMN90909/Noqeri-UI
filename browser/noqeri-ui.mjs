/* MIT. Optional browser enhancement; no framework or build dependencies. */
const $=(r,s)=>r.querySelector(s), $$=(r,s)=>Array.from(r.querySelectorAll(s));
const el=(tag,text,attrs={})=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n};
let seq=0;const id=()=>{let x;do{x="nui-enhance-"+(++seq)}while(document.getElementById(x));return x};
const button=(label)=>el("button",label,{type:"button",class:"nui-button nui-button-outline"});
const on=(node,name,fn)=>node.addEventListener(name,fn);
const mounted=new WeakSet();
function each(root,selector,fn){for(const n of $$(root,selector)){if(!mounted.has(n)){fn(n);mounted.add(n)}}}
export function signal(initial){let value=initial;const listeners=new Set();return {get:()=>value,set(next){if(Object.is(value,next))return;value=next;for(const f of [...listeners])f(value)},subscribe(fn){listeners.add(fn);fn(value);return()=>listeners.delete(fn)}}}
export function mount(root=document){
 each(root,"details[data-nui-modal]",node=>{
  const summary=$(node,"summary"),panel=$(node,"section");if(!summary||!panel||!HTMLDialogElement.prototype.showModal)return;
  const opener=button(summary.textContent),dialog=el("dialog",undefined,{class:"nui-native-dialog "+(node.dataset.nuiModal==="drawer"?"nui-native-drawer":"")});
  const heading=$(panel,"h2")||el("h2",summary.textContent);heading.id=heading.id||id();dialog.setAttribute("aria-labelledby",heading.id);
  if(!heading.parentNode)panel.prepend(heading);const close=button("Close");panel.append(close);dialog.append(panel);node.replaceWith(opener,dialog);
  on(opener,"click",()=>{if(!dialog.open){dialog.showModal();close.focus()}});on(close,"click",()=>dialog.close());on(dialog,"close",()=>opener.focus());
 });
 each(root,"details[data-nui-popover]",node=>{
  const summary=$(node,"summary"),content=$(node,"div");if(!summary||!content||!HTMLElement.prototype.showPopover)return;
  const trigger=button(summary.textContent);content.id=content.id||id();content.setAttribute("popover","auto");content.classList.add("nui-native-popover");trigger.setAttribute("popovertarget",content.id);node.replaceWith(trigger,content);
 });
 each(root,"[data-nui-tooltip]",node=>{
  const tip=el("span",node.dataset.nuiTooltip,{id:id(),role:"tooltip",class:"nui-native-tooltip",hidden:""});node.setAttribute("aria-describedby",tip.id);node.append(tip);
  let hovered=false,focused=false,dismissed=false;const update=()=>tip.hidden=dismissed||!(hovered||focused);
  on(node,"pointerenter",()=>{hovered=true;dismissed=false;update()});on(node,"pointerleave",()=>{hovered=false;update()});on(node,"focusin",()=>{focused=true;dismissed=false;update()});on(node,"focusout",()=>{focused=false;update()});on(node,"keydown",e=>{if(e.key==="Escape"){dismissed=true;update()}});
 });
 each(root,"[data-nui-combo]",node=>{
  const select=$(node,"select");if(!select||select.multiple||select.disabled)return;
  const input=el("input",undefined,{type:"text",class:"nui-input",role:"combobox","aria-autocomplete":"list","aria-expanded":"false",autocomplete:"off"});
  const list=el("div",undefined,{id:id(),role:"listbox",class:"nui-combo-list",hidden:""});input.setAttribute("aria-controls",list.id);
  const label=$(node,"label");input.id=id();if(label)label.htmlFor=input.id;else input.setAttribute("aria-label","Search options");
  const options=Array.from(select.options).filter(o=>!o.disabled&&!o.closest("optgroup[disabled]"));let filtered=[],active=-1;
  input.value=select.selectedOptions[0]?.textContent||"";select.hidden=true;select.insertAdjacentElement("afterend",input);input.after(list);
  function close(){list.hidden=true;input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant");active=-1}
  function highlight(i){active=i;$$ (list,"[role=option]").forEach((o,j)=>{o.setAttribute("aria-selected",String(j===i));if(j===i){input.setAttribute("aria-activedescendant",o.id);if(o.offsetTop<list.scrollTop)list.scrollTop=o.offsetTop;else if(o.offsetTop+o.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=o.offsetTop+o.offsetHeight-list.clientHeight}})}
  function choose(o){if(!o)return;select.selectedIndex=o.index;input.value=o.textContent;close();select.dispatchEvent(new Event("input",{bubbles:true}));select.dispatchEvent(new Event("change",{bubbles:true}))}
  function show(q){filtered=options.filter(o=>o.textContent.toLowerCase().includes(q.toLowerCase()));list.replaceChildren();active=-1;input.removeAttribute("aria-activedescendant");filtered.forEach((o,i)=>{const row=el("div",o.textContent,{id:id(),role:"option","aria-selected":"false",class:"nui-combo-option"});on(row,"pointerdown",e=>e.preventDefault());on(row,"click",()=>choose(o));list.append(row)});if(!filtered.length)list.append(el("div","No matches",{role:"status"}));list.hidden=false;input.setAttribute("aria-expanded","true")}
  on(input,"focus",()=>{if(list.hidden)show("")});on(input,"input",()=>{show(input.value);if(filtered.length===1)highlight(0)});on(input,"blur",()=>{input.value=select.selectedOptions[0]?.textContent||"";close()});
  on(input,"keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(list.hidden)show("");if(filtered.length)highlight(active<0?(e.key==="ArrowDown"?0:filtered.length-1):(active+(e.key==="ArrowDown"?1:-1)+filtered.length)%filtered.length)}else if(e.key==="Enter"&&!list.hidden&&(active>=0||filtered.length===1)){e.preventDefault();choose(filtered[active>=0?active:0])}else if(e.key==="Escape"){e.preventDefault();input.value=select.selectedOptions[0]?.textContent||"";close()}});
  on(select,"change",()=>{input.value=select.selectedOptions[0]?.textContent||""});if(select.form)on(select.form,"reset",()=>queueMicrotask(()=>{input.value=select.selectedOptions[0]?.textContent||"";close()}));
 });
 each(root,"[data-nui-dates]",node=>{
  const [a,b]=$$(node,"input[type=date]");if(!a||!b)return;
  const valid=()=>{b.min=a.value;a.max=b.value;b.setCustomValidity(a.value&&b.value&&b.value<a.value?"End date must follow start date":"")};
  on(a,"change",valid);on(b,"change",valid);valid();
 });
 each(root,"[data-nui-editor]",node=>{
  const field=$(node,"textarea");if(!field)return;
  // Markdown source is kept in a real form control; rendered preview uses text nodes only.
  const tools=el("div",undefined,{class:"nui-cluster",role:"group","aria-label":"Formatting"});
  const preview=el("div",undefined,{class:"nui-markdown-preview","aria-label":"Text preview"});
  for(const [name,mark] of [["Bold","**"],["Italic","_"],["Code","\x60"]]){const b=button(name);on(b,"click",()=>{const a=field.selectionStart,z=field.selectionEnd;field.setRangeText(mark+field.value.slice(a,z)+mark,a,z,"select");field.focus();field.dispatchEvent(new Event("input",{bubbles:true}))});tools.append(b)}
  const render=()=>{preview.replaceChildren();for(const line of field.value.split("\n")){const p=el("p");for(const chunk of line.split(/(\*\*[^*]+\*\*|_[^_]+_|\x60[^\x60]+\x60)/g)){const tag=chunk.startsWith("**")&&chunk.endsWith("**")?"strong":chunk.startsWith("_")&&chunk.endsWith("_")?"em":chunk.startsWith("\x60")&&chunk.endsWith("\x60")?"code":null;if(tag)p.append(el(tag,chunk.slice(tag==="strong"?2:1,tag==="strong"?-2:-1)));else p.append(document.createTextNode(chunk))}preview.append(p)}};
  field.before(tools);field.after(preview);on(field,"input",render);render();
 });
 each(root,"[data-nui-carousel]",node=>{
  const slides=$$(node,"article");if(slides.length<2)return;let i=0;const prev=button("Previous"),next=button("Next"),status=el("span",undefined,{role:"status"}),controls=el("div",undefined,{class:"nui-cluster"});
  controls.append(prev,status,next);node.append(controls);node.setAttribute("aria-roledescription","carousel");
  const show=()=>{slides.forEach((s,j)=>{s.hidden=j!==i;s.setAttribute("aria-label",(j+1)+" of "+slides.length)});status.textContent=(i+1)+" / "+slides.length};
  on(prev,"click",()=>{i=(i+slides.length-1)%slides.length;show()});on(next,"click",()=>{i=(i+1)%slides.length;show()});show();
 });
 each(root,"[data-nui-chart]",node=>{
  const table=$(node,"table");if(!table)return;const values=$$(table,"tbody tr").map(r=>[r.cells[0]?.textContent,Number(r.cells[1]?.textContent)]);if(!values.length||values.some(x=>!Number.isFinite(x[1])))return;
  const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 600 "+(values.length*44+24));svg.setAttribute("aria-hidden","true");svg.classList.add("nui-chart");
  const low=Math.min(0,...values.map(x=>x[1])),high=Math.max(0,...values.map(x=>x[1])),scale=v=>160+400*(v-low)/(high-low||1);
  const status=el("p","Select a data point",{role:"status"}),controls=el("div",undefined,{class:"nui-cluster"});
  values.forEach(([label,value],i)=>{const bar=document.createElementNS(ns,"rect"),text=document.createElementNS(ns,"text");bar.setAttribute("x",Math.min(scale(0),scale(value)));bar.setAttribute("y",i*44+5);bar.setAttribute("width",Math.max(1,Math.abs(scale(value)-scale(0))));bar.setAttribute("height","30");bar.setAttribute("rx","4");bar.setAttribute("class","nui-chart-bar");text.setAttribute("x","4");text.setAttribute("y",i*44+25);text.textContent=label;svg.append(bar,text);const b=button(label);const select=()=>{status.textContent=label+": "+value;$$ (svg,"rect").forEach(r=>r.classList.toggle("nui-chart-active",r===bar))};on(b,"click",select);on(b,"focus",select);on(bar,"pointerenter",select);on(bar,"click",select);controls.append(b)});table.before(svg,controls,status);
 });
 each(root,"[data-nui-table]",node=>enhanceTable(node));
 each(root,"[data-nui-command]",node=>{
  const links=$$(node,"a");if(!links.length||!HTMLDialogElement.prototype.showModal)return;
  const opener=button("Open command palette"),dialog=el("dialog",undefined,{class:"nui-native-dialog","aria-label":"Command palette"}),field=el("input",undefined,{class:"nui-input",type:"search","aria-label":"Search commands"}),close=button("Close");
  const list=el("div",undefined,{class:"nui-command-list"});for(const a of links)list.append(a);dialog.append(field,list,close);node.replaceWith(opener,dialog);
  const open=()=>{if(!dialog.open){field.value="";links.forEach(a=>a.hidden=false);dialog.showModal();field.focus()}};
  on(opener,"click",open);on(close,"click",()=>dialog.close());on(dialog,"close",()=>opener.focus());on(field,"input",()=>links.forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(field.value.toLowerCase())));
  on(field,"keydown",e=>{if(e.key==="ArrowDown"){e.preventDefault();links.find(a=>!a.hidden)?.focus()}});
  on(list,"keydown",e=>{if(!["ArrowDown","ArrowUp"].includes(e.key))return;e.preventDefault();const visible=links.filter(a=>!a.hidden),i=visible.indexOf(document.activeElement);if(i===0&&e.key==="ArrowUp")field.focus();else visible[(i+(e.key==="ArrowDown"?1:-1)+visible.length)%visible.length]?.focus()});
 });
 if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add("nui-revealed");observer.unobserve(e.target)}});each(root,"[data-nui-reveal]",n=>observer.observe(n))}
}
function enhanceTable(node){
 const table=$(node,"table"),body=table?.tBodies[0],head=table?.tHead?.rows[0];if(!body||!head)return;
 const rows=Array.from(body.rows),colCount=head.cells.length;if(!colCount)return;
 const filter=el("input",undefined,{type:"search",class:"nui-input","aria-label":"Filter table"}),status=el("p",undefined,{role:"status"}),prev=button("Previous page"),next=button("Next page"),controls=el("div",undefined,{class:"nui-cluster"});controls.append(prev,next,status);
 const size=50;let page=0,column=-1,direction=1;
 const virtual=node.dataset.nuiTable==="virtual";
 let result=[],viewport=null,raf=0;
 const rowHeight=40,overscan=5;
 if(virtual){
   viewport=el("div",undefined,{class:"nui-virtual-viewport",tabindex:"0",role:"region","aria-label":"Scrollable data table"});
   table.before(viewport);viewport.append(table);table.classList.add("nui-virtual-table");
   on(viewport,"scroll",()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;windowRows()})});
 }
 function spacer(count){const tr=el("tr",undefined,{"aria-hidden":"true",class:"nui-virtual-spacer"}),td=el("td",undefined,{colspan:String(colCount)});td.style.height=(count*rowHeight)+"px";tr.append(td);return tr}
 function windowRows(){
   if(!viewport)return;
   const offset=Math.max(0,viewport.scrollTop-(table.caption?.offsetHeight||0)-(table.tHead?.offsetHeight||0));
   const start=Math.min(result.length,Math.max(0,Math.floor(offset/rowHeight)-overscan));
   const end=Math.min(result.length,start+Math.ceil(viewport.clientHeight/rowHeight)+2*overscan);
   const visible=result.slice(start,end);visible.forEach((r,i)=>r.setAttribute("aria-rowindex",String(start+i+2)));
   const content=[];if(start)content.push(spacer(start));content.push(...visible);if(end<result.length)content.push(spacer(result.length-end));
   body.replaceChildren(...content);table.setAttribute("aria-rowcount",String(result.length+1));status.textContent=result.length+" rows; showing "+(result.length?start+1:0)+"–"+end;
 }
 const compare=new Intl.Collator(undefined,{numeric:true,sensitivity:"base"});
 function render(){const q=filter.value.toLowerCase();result=rows.filter(r=>r.textContent.toLowerCase().includes(q));if(column>=0)result.sort((a,b)=>direction*compare.compare(a.cells[column]?.textContent||"",b.cells[column]?.textContent||""));if(virtual){viewport.scrollTop=0;windowRows();return}const max=Math.max(0,Math.ceil(result.length/size)-1);page=Math.min(page,max);body.replaceChildren(...result.slice(page*size,(page+1)*size));prev.disabled=page===0;next.disabled=page>=max;status.textContent=result.length+" rows; page "+(page+1)+" of "+(max+1)}
 Array.from(head.cells).forEach((cell,i)=>{const b=button(cell.textContent);cell.replaceChildren(b);on(b,"click",()=>{direction=column===i?-direction:1;column=i;page=0;Array.from(head.cells).forEach(c=>c.removeAttribute("aria-sort"));cell.setAttribute("aria-sort",direction===1?"ascending":"descending");render()})});
 if(virtual){viewport.before(filter);viewport.after(status)}else{table.before(filter);table.after(controls)}on(filter,"input",()=>{page=0;render()});on(prev,"click",()=>{page--;render()});on(next,"click",()=>{page++;render()});render();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>mount(),{once:true});else mount();
