import type { QuartzPluginData } from "../../../plugins/vfile"

type GalleryProps = { allFiles?: QuartzPluginData[] }
export type GalleryItem = { id: string; title: string; image: string; thumbnail: string; alt: string; caption: string; category: string; order: number }
const text = (value: unknown) => typeof value === "string" ? value.trim() : ""

// Only local static image assets; never turn frontmatter into executable URLs.
function imagePath(value: unknown): string {
  const path = text(value)
  if (!path.startsWith("/static/") || path.startsWith("//") || /[\\\u0000-\u001f]/.test(path)) return ""
  try {
    const url = new URL(path, "https://prime.invalid")
    if (url.origin !== "https://prime.invalid" || !url.pathname.startsWith("/static/") || !/\.(?:avif|webp|png|jpe?g|gif|svg)$/i.test(url.pathname)) return ""
    return path
  } catch { return "" }
}

export function galleryItems(allFiles: QuartzPluginData[] = []): GalleryItem[] {
  const items: GalleryItem[] = []
  for (const file of allFiles) {
    const fm = (file.frontmatter ?? {}) as Record<string, unknown>
    const slug = String(file.slug ?? "").toLowerCase()
    if (!slug.startsWith("11-gallery/") || text(fm.type).toLowerCase() !== "gallery" || fm.published !== true || fm.draft === true) continue
    const image = imagePath(fm.image)
    if (!image) continue
    const title = text(fm.title) || "Zonder titel"
    items.push({ id: text(fm.id) || slug, title, image, thumbnail: imagePath(fm.thumbnail) || image, alt: text(fm.imageAlt) || title, caption: text(fm.caption), category: text(fm.galleryCategory), order: typeof fm.galleryOrder === "number" && Number.isFinite(fm.galleryOrder) ? fm.galleryOrder : 1000 })
  }
  return items.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id, "nl", { numeric: true }) || a.title.localeCompare(b.title, "nl"))
}

const css = String.raw`
.prime-app--gallery{display:none;position:fixed;inset:0;z-index:120;overflow:auto;overscroll-behavior:contain;background:#08121c;padding:0}.prime-app--gallery .prime-app__shell{width:min(1100px,100%);max-width:100%;margin:0 auto;min-height:100dvh;background:#08121c}.prime-app--gallery .prime-app__topbar{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;background:#0c1a27;border-bottom:1px solid #3c5264;color:#e3edf4}.prime-app--gallery .prime-app__system{display:block;font:10px var(--codeFont,monospace);color:#9eb8ca;margin-bottom:4px}.prime-app--gallery .prime-app__close{display:flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:8px;color:#e3edf4;border:1px solid #536e82;border-radius:6px;cursor:pointer}
.prime-gallery{background:#08121c;color:#e3edf4;padding:clamp(12px,3vw,24px);min-height:65dvh;font-family:var(--codeFont,monospace)}.prime-gallery *{box-sizing:border-box}.prime-gallery [hidden]{display:none!important}.prime-gallery__head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px}.prime-gallery h2{color:#dceffc;font-size:clamp(22px,6vw,32px);margin:0}.prime-gallery__count{color:#a7becd;font-size:12px;margin:6px 0 0}.prime-gallery select{min-height:44px;background:#152838;color:#e3edf4;border:1px solid #536e82;border-radius:6px;padding:8px;max-width:100%;font:inherit;font-size:12px}.prime-gallery__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(150px,100%),1fr));gap:10px}.prime-gallery__card{display:flex;flex-direction:column;justify-content:flex-start;min-width:0;padding:0;border:1px solid #3c5264;background:#122231;color:inherit;text-align:left;border-radius:8px;overflow:hidden;font:inherit;cursor:pointer;touch-action:manipulation}.prime-gallery__card:hover{border-color:#80ddff}.prime-gallery button:focus-visible,.prime-gallery a:focus-visible,.prime-gallery select:focus-visible{outline:3px solid #80ddff;outline-offset:3px}.prime-gallery__thumb{display:block;flex-shrink:0;width:100%;aspect-ratio:4/3;object-fit:cover;background:#09121c}.prime-gallery__card-label{display:block;padding:10px;font-size:12px;line-height:1.5;overflow-wrap:anywhere;min-height:44px}.prime-gallery__card-label small{display:block;color:#9eb8ca;font-size:10px;margin-top:3px}.prime-gallery__empty{padding:32px 16px;border:1px dashed #3c5264;border-radius:8px;text-align:center;color:#afc4d2;line-height:1.7}.prime-gallery__viewer{position:fixed;inset:0;width:min(96vw,1100px);max-width:96vw;max-height:94dvh;margin:auto;padding:12px;background:#09141f;color:#e3edf4;border:1px solid #80ddff;border-radius:12px;overflow:auto;overscroll-behavior:contain}.prime-gallery__viewer::backdrop{background:#01060de8}.prime-gallery__viewer header{display:flex;align-items:center;justify-content:space-between;gap:10px}.prime-gallery__viewer h3{margin:0;color:#e3edf4;font-size:16px;line-height:1.4;overflow-wrap:anywhere}.prime-gallery__viewer button,.prime-gallery__viewer a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;background:#1a3042;color:#e3edf4;border:1px solid #536e82;border-radius:6px;padding:8px 12px;font:inherit;font-size:13px;text-decoration:none;cursor:pointer;touch-action:manipulation}.prime-gallery__viewer button:disabled{opacity:.4;cursor:default}.prime-gallery__full{display:block;width:100%;height:min(62dvh,720px);object-fit:contain;background:#030a11;margin:12px 0;border-radius:6px;touch-action:pan-y pinch-zoom}.prime-gallery__caption{font-size:13px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;margin:8px 0}.prime-gallery__status{color:#ffd078;font-size:12px;margin:6px 0}.prime-gallery__nav{display:flex;align-items:center;justify-content:space-between;gap:8px}.prime-gallery__position{font-size:12px;color:#b5cddd;white-space:nowrap}.prime-gallery__original{display:flex;justify-content:flex-end;margin-top:10px}@media(max-width:360px){.prime-gallery__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.prime-gallery__viewer{padding:10px}.prime-gallery__nav button{padding:8px;font-size:12px}}
`

export const galleryAfterDOMLoaded = String.raw`
;(() => {
 if(window.__primeGallery20261208)return;window.__primeGallery20261208=true;
 function mount(root){
  if(root.dataset.galleryMounted)return;root.dataset.galleryMounted='true';
  const q=s=>root.querySelector(s),cards=[...root.querySelectorAll('[data-gallery-item]')],dialog=q('[data-gallery-viewer]'),image=q('[data-gallery-full]'),filter=q('[data-gallery-filter]'),toggle=document.getElementById('gallery-toggle');
  let active=null,start=null,disposed=false;
  const visible=()=>cards.filter(c=>!c.hidden);
  function show(card){
   if(!card)return;active=card;
   q('[data-gallery-title]').textContent=card.dataset.title;
   const caption=q('[data-gallery-caption]');caption.textContent=card.dataset.caption||'';caption.hidden=!caption.textContent;
   q('[data-gallery-status]').textContent='Beeld laden…';image.alt=card.dataset.alt;image.src=card.dataset.image;
   q('[data-gallery-original]').href=card.dataset.image;
   const list=visible();q('[data-gallery-position]').textContent=(list.indexOf(card)+1)+' / '+list.length;
   q('[data-gallery-prev]').disabled=list.length<2;q('[data-gallery-next]').disabled=list.length<2;
   if(!dialog.open)dialog.showModal();
  }
  function step(direction){const list=visible();if(!active||!list.length)return;show(list[(list.indexOf(active)+direction+list.length)%list.length]);}
  const click=e=>{const target=e.target.closest('button');if(!target||!root.contains(target))return;if(target.hasAttribute('data-gallery-item'))show(target);else if(target.hasAttribute('data-gallery-close'))dialog.close();else if(target.hasAttribute('data-gallery-prev'))step(-1);else if(target.hasAttribute('data-gallery-next'))step(1);};
  const change=()=>{const category=filter.value;for(const card of cards)card.hidden=category!==''&&card.dataset.category!==category;const count=visible().length;q('[data-gallery-count]').textContent=category?count+' / '+cards.length+' beelden':cards.length+' '+(cards.length===1?'beeld':'beelden');};
  const key=e=>{if(dialog.open&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}};
  const down=e=>{start=e.isPrimary&&e.pointerType==='touch'?{x:e.clientX,y:e.clientY}:null;};
  const up=e=>{if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);};
  const cancel=()=>{start=null;};
  const loaded=()=>{q('[data-gallery-status]').textContent='';};const failed=()=>{q('[data-gallery-status]').textContent='Beeld niet beschikbaar. Probeer het origineel te openen.';};
  const toggleChange=()=>{if(!toggle.checked&&dialog.open)dialog.close();};
  const launcherKey=e=>{const target=e.target.closest?.('label[for="gallery-toggle"]');if(toggle&&target&&(e.key==='Enter'||e.key===' ')){e.preventDefault();toggle.checked=!toggle.checked;toggle.dispatchEvent(new Event('change',{bubbles:true}));}};
  root.addEventListener('click',click);filter.addEventListener('change',change);document.addEventListener('keydown',key);document.addEventListener('keydown',launcherKey);image.addEventListener('load',loaded);image.addEventListener('error',failed);image.addEventListener('pointerdown',down);image.addEventListener('pointerup',up);image.addEventListener('pointercancel',cancel);toggle?.addEventListener('change',toggleChange);
  function cleanup(){if(disposed)return;disposed=true;if(dialog.open)dialog.close();root.removeEventListener('click',click);filter.removeEventListener('change',change);document.removeEventListener('keydown',key);document.removeEventListener('keydown',launcherKey);image.removeEventListener('load',loaded);image.removeEventListener('error',failed);image.removeEventListener('pointerdown',down);image.removeEventListener('pointerup',up);image.removeEventListener('pointercancel',cancel);toggle?.removeEventListener('change',toggleChange);delete root.dataset.galleryMounted;observer.disconnect();}
  const observer=new MutationObserver(()=>{if(!root.isConnected)cleanup();});observer.observe(document.body,{childList:true,subtree:true});window.addCleanup?.(cleanup);
 }
 const boot=()=>document.querySelectorAll('[data-prime-gallery]').forEach(mount);document.addEventListener('nav',boot);document.addEventListener('render',boot);boot();
})();
`

export default function Gallery({ allFiles = [] }: GalleryProps = {}) {
  const items = galleryItems(allFiles)
  const categories = [...new Set(items.map(item => item.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"nl"))
  return <section class="prime-gallery" data-prime-gallery>
    <style dangerouslySetInnerHTML={{ __html: css }} />
    <div class="prime-gallery__head"><div><h2>Gallery</h2><p class="prime-gallery__count" data-gallery-count>{items.length} {items.length===1?"beeld":"beelden"}</p></div>
      <select aria-label="Categorie kiezen" data-gallery-filter hidden={categories.length<2}><option value="">Alle beelden</option>{categories.map(category=><option key={category} value={category}>{category}</option>)}</select>
    </div>
    {items.length===0?<div class="prime-gallery__empty">Nog geen beelden vrijgegeven.</div>:<div class="prime-gallery__grid">{items.map(item=><button type="button" class="prime-gallery__card" key={item.id} data-gallery-item data-image={item.image} data-title={item.title} data-caption={item.caption} data-alt={item.alt} data-category={item.category} aria-label={`${item.title} groot bekijken`}>
      <img class="prime-gallery__thumb" src={item.thumbnail} alt={item.alt} loading="lazy" decoding="async" />
      <span class="prime-gallery__card-label">{item.title}{item.category&&<small>{item.category}</small>}</span>
    </button>)}</div>}
    <dialog class="prime-gallery__viewer" data-gallery-viewer aria-label="Afbeelding bekijken">
      <header><h3 data-gallery-title /><button type="button" data-gallery-close aria-label="Afbeelding sluiten">✕</button></header>
      <img class="prime-gallery__full" data-gallery-full alt="" />
      <p class="prime-gallery__status" data-gallery-status role="status" />
      <p class="prime-gallery__caption" data-gallery-caption hidden />
      <nav class="prime-gallery__nav" aria-label="Door afbeeldingen bladeren"><button type="button" data-gallery-prev>← Vorige</button><span class="prime-gallery__position" data-gallery-position aria-live="polite" /><button type="button" data-gallery-next>Volgende →</button></nav>
      <div class="prime-gallery__original"><a data-gallery-original target="_blank" rel="noopener noreferrer" data-no-popover="true">Open origineel ↗</a></div>
    </dialog>
  </section>
}
