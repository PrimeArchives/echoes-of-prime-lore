import {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "../types"

import Gallery, { galleryAfterDOMLoaded } from "./gallery/Gallery"
import ArchiveCard from "./ArchiveCard"
import Navigation from "./navigation/navigation"
import Messages from "./messages/messages"
import Objectives from "./objectives/objectives"
import AudioArchive, { audioArchiveAfterDOMLoaded } from "./audio/AudioArchive"
import PrimeAuth, { primeAuthAfterDOMLoaded } from "./PrimeAuth"
import Universe from "./universe/universe"
import Interactive, {
  interactiveAfterDOMLoaded,
} from "./interactive/Interactive"


const primeMessageSummaryScript = String.raw`
(() => {
  const STATE_KEY = "__primeMessageSummaryState"

  if (!window[STATE_KEY]) {
    window[STATE_KEY] = {
      installed: false,
      loading: false,
    }
  }

  const state = window[STATE_KEY]

  const getSummaries = () =>
    document.querySelectorAll(
      "[data-prime-message-summary]",
    )

  const setSummary = (text, status) => {
    getSummaries().forEach((summary) => {
      if (!(summary instanceof HTMLElement)) return

      summary.textContent = text
      summary.dataset.state = status
    })
  }

  const getPublishedMessageIds = () => {
    const ids = new Set()

    document
      .querySelectorAll(
        ".prime-mail-item[data-message-id]",
      )
      .forEach((item) => {
        if (!(item instanceof HTMLElement)) return

        const messageId = item.dataset.messageId

        if (messageId) {
          ids.add(messageId)
        }
      })

    return ids
  }

  const refresh = async () => {
    if (state.loading) return

    const summaries = getSummaries()
    if (summaries.length === 0) return

    state.loading = true

    try {
      const response = await fetch(
        "/api/messages/read-state",
        {
          method: "GET",
          credentials: "same-origin",
        },
      )

      const contentType =
        response.headers.get("content-type") ?? ""

      if (
        !response.ok ||
        !contentType.includes("application/json")
      ) {
        throw new Error("Message API unavailable")
      }

      const data = await response.json()

      if (data?.authenticated !== true) {
        setSummary(
          "SIGN IN FOR STATUS",
          "guest",
        )
        return
      }

      const readIds = new Set(
        Array.isArray(data?.read_message_ids)
          ? data.read_message_ids
          : [],
      )

      const messageIds =
        getPublishedMessageIds()

      let unread = 0

      messageIds.forEach((messageId) => {
        if (!readIds.has(messageId)) {
          unread += 1
        }
      })

      if (unread > 0) {
        setSummary(
          String(unread).padStart(2, "0") +
            " UNREAD",
          "unread",
        )
      } else {
        setSummary(
          "ALL READ",
          "clear",
        )
      }
    } catch (_) {
      setSummary(
        "STATUS OFFLINE",
        "offline",
      )
    } finally {
      state.loading = false
    }
  }

  const scheduleRefresh = () => {
    window.setTimeout(
      () => void refresh(),
      0,
    )
  }

  if (!state.installed) {
    state.installed = true

    document.addEventListener(
      "prime-auth-changed",
      scheduleRefresh,
    )

    document.addEventListener(
      "prime-message-read-state-changed",
      scheduleRefresh,
    )

    document.addEventListener(
      "nav",
      scheduleRefresh,
    )

    document.addEventListener(
      "render",
      scheduleRefresh,
    )
  }

  scheduleRefresh()
})()
`


const primeArchiveSignalScript = String.raw`
;(() => {
 const key="__primeArchiveSignalGate";
 if(window[key])return;window[key]=true;
 let loading=false;
 async function refresh(){
  const roots=[...document.querySelectorAll('[data-prime-archive-gateway]')];
  if(!roots.length||loading)return;loading=true;
  try{
   const response=await fetch('/api/frostgale/signal',{cache:'no-store',credentials:'same-origin'});
   if(!response.ok)return;
   const data=await response.json();
   for(const root of roots){
    if(!root.isConnected)continue;
    const lost=typeof data.signalLost==='boolean'?data.signalLost:root.dataset.defaultLost==='true';
    root.querySelector('[data-prime-signal-screen]').hidden=!lost;
    root.querySelector('[data-prime-archive-content]').hidden=lost;
   }
  }catch{}finally{loading=false;}
 }
 document.addEventListener('nav',refresh);
 document.addEventListener('render',refresh);
 document.addEventListener('prime-archive-signal-changed',refresh);
 window.addEventListener('focus',refresh);
 setInterval(()=>{if(!document.hidden)refresh();},3000);
 refresh();
})();
`

const PRIME_SIGNAL_LOST = true

const SignalLost = () => (
  <main class="prime-signal-lost" role="status" aria-live="polite">
    <style
      dangerouslySetInnerHTML={{
        __html: `
          .prime-signal-lost {
            position: fixed;
            z-index: 999999;
            inset: 0;
            display: grid;
            place-items: center;
            padding: 1.25rem;
            box-sizing: border-box;
            overflow: hidden;
            background:
              radial-gradient(circle at 50% 42%, rgba(255, 74, 95, 0.07), transparent 28rem),
              linear-gradient(180deg, #070a0e 0%, #030507 100%);
            color: #dbe4ea;
            font-family: var(--codeFont);
          }

          .prime-signal-lost::before {
            position: absolute;
            inset: 0;
            pointer-events: none;
            background: repeating-linear-gradient(
              0deg,
              rgba(255,255,255,0.018) 0,
              rgba(255,255,255,0.018) 1px,
              transparent 1px,
              transparent 4px
            );
            content: "";
          }

          .prime-signal-lost__frame {
            position: relative;
            z-index: 1;
            width: min(900px, 100%);
            padding: clamp(1.4rem, 4vw, 2.8rem);
            box-sizing: border-box;
            border: 1px solid rgba(255, 78, 99, 0.32);
            border-radius: 10px;
            background: linear-gradient(180deg, rgba(17,22,28,0.94), rgba(8,11,15,0.98));
            box-shadow:
              0 28px 90px rgba(0,0,0,0.58),
              inset 0 0 45px rgba(255,74,95,0.025);
          }

          .prime-signal-lost__header,
          .prime-signal-lost__footer {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 1rem;
          }

          .prime-signal-lost__header {
            padding-bottom: 1rem;
            border-bottom: 1px solid rgba(255,78,99,0.16);
          }

          .prime-signal-lost__eyebrow,
          .prime-signal-lost__stamp,
          .prime-signal-lost__status dt,
          .prime-signal-lost__footer,
          .prime-signal-lost__attempt {
            text-transform: uppercase;
            letter-spacing: 0.12em;
          }

          .prime-signal-lost__eyebrow {
            margin: 0 0 0.35rem;
            color: #778895;
            font-size: 0.52rem;
            font-weight: 900;
          }

          .prime-signal-lost__header strong {
            color: #d9e3e9;
            font-size: 0.82rem;
          }

          .prime-signal-lost__stamp {
            color: #ff596e;
            font-size: 0.48rem;
            font-weight: 900;
          }

          .prime-signal-lost__core {
            padding: clamp(2rem, 6vw, 4.5rem) 0 2.6rem;
            text-align: center;
          }

          .prime-signal-lost__code {
            display: inline-block;
            margin-bottom: 0.8rem;
            color: #ff596e;
            font-size: 0.5rem;
            font-weight: 900;
            letter-spacing: 0.18em;
            text-transform: uppercase;
          }

          .prime-signal-lost h1 {
            margin: 0;
            color: #ff6679;
            font-size: clamp(3.3rem, 10vw, 7.4rem);
            line-height: 0.9;
            letter-spacing: -0.055em;
            text-shadow: 0 0 20px rgba(255,74,95,0.18);
          }

          .prime-signal-lost__subtitle {
            margin: 1.25rem auto 0;
            color: #a7b3bc;
            font-size: clamp(0.78rem, 2vw, 1rem);
            letter-spacing: 0.08em;
            text-transform: uppercase;
          }

          .prime-signal-lost__status {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            margin: 0;
            border-top: 1px solid rgba(255,78,99,0.13);
            border-bottom: 1px solid rgba(255,78,99,0.13);
          }

          .prime-signal-lost__status > div {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            min-width: 0;
            padding: 0.8rem 0.9rem;
            border-right: 1px solid rgba(255,78,99,0.08);
            border-bottom: 1px solid rgba(255,78,99,0.08);
          }

          .prime-signal-lost__status > div:nth-child(2n) {
            border-right: 0;
          }

          .prime-signal-lost__status > div:nth-last-child(-n + 2) {
            border-bottom: 0;
          }

          .prime-signal-lost__status dt {
            color: #697a86;
            font-size: 0.43rem;
            font-weight: 900;
          }

          .prime-signal-lost__status dd {
            margin: 0;
            color: #d4dee4;
            font-size: 0.6rem;
            font-weight: 800;
            text-align: right;
          }

          .prime-signal-lost__status dd[data-error="true"] {
            color: #ff6a7c;
          }

          .prime-signal-lost__attempt {
            display: flex;
            justify-content: center;
            gap: 0.8rem;
            margin-top: 1.6rem;
            color: #738591;
            font-size: 0.48rem;
            font-weight: 800;
          }

          .prime-signal-lost__dots span {
            display: inline-block;
            width: 5px;
            height: 5px;
            margin-left: 0.28rem;
            border-radius: 50%;
            background: #ff596e;
            animation: primeSignalPulse 1.35s ease-in-out infinite;
          }

          .prime-signal-lost__dots span:nth-child(2) { animation-delay: 0.18s; }
          .prime-signal-lost__dots span:nth-child(3) { animation-delay: 0.36s; }

          .prime-signal-lost__footer {
            margin-top: 1.6rem;
            color: #5f707c;
            font-size: 0.43rem;
            font-weight: 800;
          }

          .prime-signal-lost__footer strong { color: #8a9aa5; }

          @keyframes primeSignalPulse {
            0%, 100% { opacity: 0.18; transform: translateY(0); }
            50% { opacity: 0.95; transform: translateY(-2px); }
          }

          @media all and (max-width: 650px) {
            .prime-signal-lost__status { grid-template-columns: 1fr; }

            .prime-signal-lost__status > div,
            .prime-signal-lost__status > div:nth-child(2n),
            .prime-signal-lost__status > div:nth-last-child(-n + 2) {
              border-right: 0;
              border-bottom: 1px solid rgba(255,78,99,0.08);
            }

            .prime-signal-lost__status > div:last-child { border-bottom: 0; }
            .prime-signal-lost__footer { flex-direction: column; }
          }

          @media (prefers-reduced-motion: reduce) {
            .prime-signal-lost__dots span { animation: none; }
          }
        `,
      }}
    />

    <section class="prime-signal-lost__frame">
      <header class="prime-signal-lost__header">
        <div>
          <p class="prime-signal-lost__eyebrow">PRIME ARCHIVES TERMINAL</p>
          <strong>PAT-03 // OFFLINE MODE</strong>
        </div>
        <span class="prime-signal-lost__stamp">ERROR // 0x13</span>
      </header>

      <div class="prime-signal-lost__core">
        <span class="prime-signal-lost__code">ARCHIVE NETWORK UNREACHABLE</span>
        <h1>SIGNAL LOST</h1>
        <p class="prime-signal-lost__subtitle">
          Relay path unavailable. Positional lock could not be established.
        </p>
      </div>

      <dl class="prime-signal-lost__status">
        <div><dt>LAST KNOWN RELAY</dt><dd>VIREX-9</dd></div>
        <div><dt>ARCHIVE UPLINK</dt><dd data-error="true">LOST</dd></div>
        <div><dt>POSITIONAL DATA</dt><dd data-error="true">UNKNOWN</dd></div>
        <div><dt>LOCAL CACHE</dt><dd>DEGRADED</dd></div>
        <div><dt>TIME SYNC</dt><dd data-error="true">FAILED</dd></div>
        <div><dt>ENVIRONMENTAL FEED</dt><dd>NO CARRIER</dd></div>
      </dl>

      <div class="prime-signal-lost__attempt">
        ATTEMPTING RECONNECTION
        <span class="prime-signal-lost__dots" aria-hidden="true">
          <span></span><span></span><span></span>
        </span>
      </div>

      <footer class="prime-signal-lost__footer">
        <span>Prime Archives network services unavailable</span>
        <strong>FIRMWARE 1.5</strong>
      </footer>
    </section>
  </main>
)

const PrimeOS: QuartzComponent = (props: QuartzComponentProps) => {
  // A real Quartz page type routes /interface here, before the archive outage gate.
  if (String(props.fileData?.slug ?? "").replace(/\/$/, "") === "interface") {
    return (
      <main class="prime-field-interface" aria-label="Frostgale lokale interface">
        <style dangerouslySetInnerHTML={{ __html: `
          body[data-slug="interface"] { background: #030e19; }
          body[data-slug="interface"] #quartz-body {
            display: block; width: 100%; max-width: 1200px; margin: auto; padding: 0;
          }
          body[data-slug="interface"] .sidebar,
          body[data-slug="interface"] .page-header,
          body[data-slug="interface"] footer { display: none; }
          body[data-slug="interface"] .center { margin: 0; width: 100%; }
          .prime-field-interface { background: #030e19; min-height: 100dvh; padding: 12px; }
          .prime-field-interface__close {
            display: block; color: #69f9e1; padding: 12px 16px;
            font: 14px var(--codeFont, monospace); min-height: 44px;
          }
        ` }} />
        <a href="/" class="prime-field-interface__close" data-no-popover="true">← TERUG NAAR START</a>
        <Interactive />
      </main>
    )
  }

  return (
    <div data-prime-archive-gateway data-default-lost={String(PRIME_SIGNAL_LOST)}>
      <style dangerouslySetInnerHTML={{__html: `[data-prime-archive-gateway] > [hidden] { display: none !important; }`}} />
      <div data-prime-signal-screen hidden={!PRIME_SIGNAL_LOST}><SignalLost /></div>
      <div data-prime-archive-content hidden={PRIME_SIGNAL_LOST}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            /*
             * The boot sequence is hidden during normal PrimeOS use.
             * It is only activated when arriving at /archives#prime-boot.
             */
            .prime-boot {
              display: none !important;
            }

            .prime-boot:target {
              display: grid !important;
            }

            #universe-toggle:checked ~ .prime-app--universe {
              display: block;
            }

            .archive-card__inline-online {
              display: inline-flex;
              align-items: center;
              gap: 0.45rem;
              color: #73f5ae;
              font-family: var(--codeFont);
              font-size: inherit;
              font-weight: 800;
              letter-spacing: inherit;
              text-transform: uppercase;
            }

            .archive-card__inline-online::before {
              width: 7px;
              height: 7px;
              flex: 0 0 7px;
              border-radius: 50%;
              background: #73f5ae;
              box-shadow: 0 0 10px rgba(115, 245, 174, 0.72);
              content: "";
            }

            #messages-toggle:checked ~ .prime-app--messages {
              display: block;
            }

            #gallery-toggle:checked ~ .prime-app--gallery { display: block; }

            #audio-toggle:checked ~ .prime-app--audio {
              display: block;
            }

            #objectives-toggle:checked ~ .prime-app--objectives {
              display: block;
            }

            #interactive-toggle:checked ~ .prime-app--interactive {
              display: block;
            }

            .archive-dashboard__system-panel {
              display: flex;
              width: min(340px, 100%);
              flex-direction: column;
              gap: 0.85rem;
            }

            .archive-dashboard__system-panel
              .archive-dashboard__device {
              width: 100%;
              margin: 0;
            }

            .archive-message-status {
              color: #718392;
              font-family: var(--codeFont);
              font-size: 0.52rem;
              font-weight: 900;
              letter-spacing: 0.1em;
              text-transform: uppercase;
            }

            .archive-message-status[data-state="unread"] {
              color: #8fe6ff;
              text-shadow: 0 0 12px rgba(100, 215, 255, 0.28);
            }

            .archive-message-status[data-state="clear"] {
              color: #74c69d;
            }

            .archive-message-status[data-state="guest"] {
              color: #778895;
            }

            .archive-message-status[data-state="offline"] {
              color: #ff7f91;
            }

            @media all and (max-width: 800px) {
              .archive-dashboard__system-panel {
                width: 100%;
              }
            }

            .prime-audio {
              width: min(1320px, calc(100% - 2rem));
              margin: 1.25rem auto 2rem;
              color: #d7e0e7;
            }

            .prime-audio__header {
              display: flex;
              align-items: flex-end;
              justify-content: space-between;
              gap: 1.5rem;
              padding: 1.25rem 1.4rem 1rem;
              border: 1px solid rgba(255, 191, 92, 0.18);
              border-bottom: 0;
              border-radius: 14px 14px 0 0;
              background:
                radial-gradient(circle at 15% 0%, rgba(255, 191, 92, 0.08), transparent 32rem),
                linear-gradient(180deg, rgba(28, 26, 22, 0.96), rgba(13, 16, 20, 0.98));
            }

            .prime-audio__eyebrow,
            .prime-audio__status span,
            .prime-audio-panel__label,
            .prime-audio-track__meta,
            .prime-audio-deck__stamp,
            .prime-audio-controls__time,
            .prime-audio-detail dt,
            .prime-audio-detail__footer {
              font-family: var(--codeFont);
              text-transform: uppercase;
              letter-spacing: 0.11em;
            }

            .prime-audio__eyebrow {
              margin: 0 0 0.3rem;
              color: #ffbf5c;
              font-size: 0.58rem;
              font-weight: 900;
            }

            .prime-audio__header h1 {
              margin: 0;
              color: #f4f1e8;
              font-size: clamp(2.5rem, 5vw, 4.6rem);
              line-height: 0.94;
            }

            .prime-audio__subtitle {
              max-width: 650px;
              margin: 0.75rem 0 0;
              color: #9eabb5;
              font-size: 0.9rem;
            }

            .prime-audio__status {
              display: flex;
              align-items: center;
              gap: 0.55rem;
              color: #b8c3cc;
              font-size: 0.56rem;
              font-weight: 800;
              white-space: nowrap;
            }

            .prime-audio__status::before {
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background: #ffbf5c;
              box-shadow: 0 0 12px rgba(255, 191, 92, 0.7);
              content: "";
            }

            .prime-audio__workspace {
              display: grid;
              grid-template-columns: minmax(255px, 0.72fr) minmax(430px, 1.35fr) minmax(260px, 0.78fr);
              min-height: 590px;
              overflow: hidden;
              border: 1px solid rgba(255, 191, 92, 0.18);
              border-radius: 0 0 14px 14px;
              background: #080b0f;
              box-shadow: 0 22px 65px rgba(0, 0, 0, 0.3);
            }

            .prime-audio__radio {
              position: absolute;
              width: 1px;
              height: 1px;
              opacity: 0;
              pointer-events: none;
            }

            .prime-audio-panel {
              min-width: 0;
            }

            .prime-audio-panel--library {
              border-right: 1px solid rgba(255, 191, 92, 0.12);
              background:
                linear-gradient(180deg, rgba(24, 25, 25, 0.96), rgba(10, 13, 16, 0.98));
            }

            .prime-audio-panel--detail {
              border-left: 1px solid rgba(255, 191, 92, 0.12);
              background:
                linear-gradient(180deg, rgba(21, 22, 22, 0.96), rgba(9, 12, 15, 0.98));
            }

            .prime-audio-panel__heading {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 1rem;
              padding: 0.85rem 1rem;
              border-bottom: 1px solid rgba(255, 191, 92, 0.1);
            }

            .prime-audio-panel__label {
              color: #ffbf5c;
              font-size: 0.5rem;
              font-weight: 900;
            }

            .prime-audio-panel__count {
              color: #667582;
              font-family: var(--codeFont);
              font-size: 0.5rem;
            }

            .prime-audio-library {
              display: flex;
              flex-direction: column;
            }

            .prime-audio-track {
              position: relative;
              display: block;
              padding: 1rem 1rem 0.95rem 1.15rem;
              border-bottom: 1px solid rgba(255, 191, 92, 0.075);
              cursor: pointer;
              transition: background 120ms ease, box-shadow 120ms ease;
            }

            .prime-audio-track:hover {
              background: rgba(255, 191, 92, 0.045);
            }

            .prime-audio-track__top {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 0.75rem;
            }

            .prime-audio-track strong {
              overflow: hidden;
              color: #d9e0e5;
              font-size: 0.78rem;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .prime-audio-track p {
              overflow: hidden;
              margin: 0.28rem 0 0 !important;
              color: #7f8c97;
              font-size: 0.72rem;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .prime-audio-track__meta {
              flex: 0 0 auto;
              color: #6a7884;
              font-size: 0.42rem;
            }

            .prime-audio-track__type {
              display: inline-block;
              margin-top: 0.55rem;
              padding: 0.2rem 0.38rem;
              border: 1px solid rgba(255, 191, 92, 0.2);
              border-radius: 3px;
              color: #c99d55;
              font-family: var(--codeFont);
              font-size: 0.4rem;
              font-weight: 800;
              letter-spacing: 0.09em;
              text-transform: uppercase;
            }

            #prime-audio-track-dakka:checked ~ .prime-audio__workspace
              label[for="prime-audio-track-dakka"],
            #prime-audio-track-echo:checked ~ .prime-audio__workspace
              label[for="prime-audio-track-echo"] {
              background:
                linear-gradient(90deg, rgba(255, 191, 92, 0.11), rgba(255, 191, 92, 0.02));
              box-shadow: inset 3px 0 0 #ffbf5c;
            }

            .prime-audio-stage {
              display: flex;
              min-width: 0;
              flex-direction: column;
              padding: clamp(1.25rem, 2.5vw, 2rem);
              background:
                radial-gradient(circle at 50% 40%, rgba(255, 191, 92, 0.055), transparent 28rem),
                linear-gradient(180deg, #0e1114, #07090c);
            }

            .prime-audio-deck__stamp {
              display: flex;
              justify-content: space-between;
              gap: 1rem;
              margin-bottom: 1rem;
              color: #6d7b84;
              font-size: 0.46rem;
              font-weight: 800;
            }

            .prime-audio-cassette {
              position: relative;
              width: min(620px, 100%);
              margin: auto;
              padding: clamp(1rem, 2.5vw, 1.6rem);
              border: 1px solid #4a4538;
              border-radius: 13px;
              background:
                linear-gradient(165deg, #302d26, #1c1b17 55%, #141410);
              box-shadow:
                0 26px 50px rgba(0, 0, 0, 0.4),
                inset 0 0 0 3px #161713,
                inset 0 0 35px rgba(0, 0, 0, 0.7);
            }

            .prime-audio-cassette::before,
            .prime-audio-cassette::after {
              position: absolute;
              top: 12px;
              width: 8px;
              height: 8px;
              border: 1px solid #77705c;
              border-radius: 50%;
              background: #0a0b09;
              content: "";
            }

            .prime-audio-cassette::before {
              left: 12px;
            }

            .prime-audio-cassette::after {
              right: 12px;
            }

            .prime-audio-cassette__label {
              padding: 0.85rem 1rem 0.72rem;
              border: 1px solid #b2a276;
              border-radius: 5px 5px 0 0;
              background:
                linear-gradient(rgba(76, 64, 43, 0.08), rgba(76, 64, 43, 0.08)),
                #d8c99f;
              color: #17150f;
              box-shadow: inset 0 -8px 0 rgba(116, 77, 34, 0.08);
            }

            .prime-audio-cassette__label-top {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 1rem;
              font-family: var(--codeFont);
              font-size: 0.52rem;
              font-weight: 900;
              letter-spacing: 0.11em;
            }

            .prime-audio-cassette__title {
              margin-top: 0.45rem;
              overflow: hidden;
              font-size: clamp(1rem, 2vw, 1.25rem);
              font-weight: 850;
              letter-spacing: 0.03em;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .prime-audio-cassette__window {
              display: grid;
              grid-template-columns: 88px minmax(70px, 1fr) 88px;
              align-items: center;
              gap: 1rem;
              min-height: 125px;
              padding: 1rem;
              border: 1px solid #706a58;
              border-top: 0;
              border-radius: 0 0 5px 5px;
              background: #090a08;
            }

            .prime-audio-cassette__reel {
              position: relative;
              width: 72px;
              height: 72px;
              justify-self: center;
              border: 9px double #8d8268;
              border-radius: 50%;
              background: #171815;
              box-shadow:
                inset 0 0 0 10px #080907,
                0 0 0 2px #2b2b24;
            }

            .prime-audio-cassette__reel::before {
              position: absolute;
              inset: 14px;
              border: 2px dashed #aca082;
              border-radius: 50%;
              content: "";
            }

            .prime-audio-cassette__tape {
              height: 38px;
              border: 1px solid #3a382f;
              border-radius: 18px;
              background:
                linear-gradient(180deg, #161713, #050604);
              box-shadow: inset 0 0 14px #000;
            }

            .prime-audio-cassette__footer {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 1rem;
              margin-top: 1rem;
              color: #787261;
              font-family: var(--codeFont);
              font-size: 0.44rem;
              font-weight: 800;
              letter-spacing: 0.1em;
            }

            .prime-audio-controls {
              width: min(620px, 100%);
              margin: 1.35rem auto 0;
            }

            .prime-audio-controls__progress {
              position: relative;
              height: 5px;
              overflow: hidden;
              border-radius: 999px;
              background: #22272b;
            }

            .prime-audio-controls__progress span {
              display: block;
              width: 34%;
              height: 100%;
              background: #ffbf5c;
              box-shadow: 0 0 12px rgba(255, 191, 92, 0.45);
            }

            .prime-audio-controls__time {
              display: flex;
              justify-content: space-between;
              margin-top: 0.42rem;
              color: #63717c;
              font-size: 0.42rem;
            }

            .prime-audio-controls__buttons {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 0.65rem;
              margin-top: 1rem;
            }

            .prime-audio-button {
              display: grid;
              width: 42px;
              height: 34px;
              place-items: center;
              border: 1px solid #494840;
              border-radius: 4px;
              background: linear-gradient(180deg, #252620, #11130f);
              color: #9c9785;
              font-family: var(--codeFont);
              font-size: 0.72rem;
              box-shadow: inset 0 0 8px rgba(0, 0, 0, 0.5);
            }

            .prime-audio-button--primary {
              width: 54px;
              border-color: rgba(255, 191, 92, 0.45);
              color: #ffbf5c;
            }

            .prime-audio-detail {
              padding: 1.15rem;
            }

            .prime-audio-detail__record {
              display: none;
            }

            #prime-audio-track-dakka:checked ~ .prime-audio__workspace
              .prime-audio-detail__record[data-audio-record="dakka"],
            #prime-audio-track-echo:checked ~ .prime-audio__workspace
              .prime-audio-detail__record[data-audio-record="echo"] {
              display: block;
            }

            .prime-audio-detail h2 {
              margin: 0.35rem 0 0.5rem;
              color: #f1eee5;
              font-size: 1.35rem;
            }

            .prime-audio-detail__classification {
              margin: 0 0 1.15rem;
              color: #8e9ba5;
              font-size: 0.75rem;
            }

            .prime-audio-detail dl {
              display: grid;
              gap: 0.8rem;
              margin: 0;
            }

            .prime-audio-detail dl > div {
              padding-bottom: 0.65rem;
              border-bottom: 1px solid rgba(255, 191, 92, 0.075);
            }

            .prime-audio-detail dt {
              margin-bottom: 0.18rem;
              color: #6d7c87;
              font-size: 0.42rem;
              font-weight: 900;
            }

            .prime-audio-detail dd {
              margin: 0;
              color: #cbd4da;
              font-size: 0.72rem;
            }

            .prime-audio-detail__footer {
              margin-top: 1.5rem;
              padding: 0.7rem;
              border: 1px dashed rgba(255, 191, 92, 0.17);
              color: #9b7c4d;
              font-size: 0.43rem;
              line-height: 1.7;
            }

            .prime-audio-stage__dakka,
            .prime-audio-stage__echo {
              display: none;
            }

            #prime-audio-track-dakka:checked ~ .prime-audio__workspace
              .prime-audio-stage__dakka,
            #prime-audio-track-echo:checked ~ .prime-audio__workspace
              .prime-audio-stage__echo {
              display: contents;
            }

            @media all and (max-width: 1040px) {
              .prime-audio__workspace {
                grid-template-columns: 280px minmax(0, 1fr);
              }

              .prime-audio-panel--detail {
                display: none;
              }
            }

            @media all and (max-width: 700px) {
              .prime-audio {
                width: calc(100% - 1rem);
              }

              .prime-audio__header {
                align-items: flex-start;
                flex-direction: column;
              }

              .prime-audio__workspace {
                display: block;
                min-height: 0;
              }

              .prime-audio-panel--library {
                max-height: 230px;
                overflow-y: auto;
                border-right: 0;
                border-bottom: 1px solid rgba(255, 191, 92, 0.12);
              }

              .prime-audio-stage {
                padding: 1rem;
              }

              .prime-audio-cassette__window {
                grid-template-columns: 64px minmax(50px, 1fr) 64px;
              }

              .prime-audio-cassette__reel {
                width: 54px;
                height: 54px;
              }
            }
          `,
        }}
      />

      <script
        dangerouslySetInnerHTML={{
          __html: primeMessageSummaryScript,
        }}
      />

      <input
        id="universe-toggle"
        class="prime-app-toggle"
        type="checkbox"
        aria-hidden="true"
      />

      <input
        id="navigation-toggle"
        class="prime-app-toggle"
        type="checkbox"
        aria-hidden="true"
      />

      <input
        id="messages-toggle"
        class="prime-app-toggle"
        type="checkbox"
        aria-hidden="true"
      />

      <input id="gallery-toggle" class="prime-app-toggle" type="checkbox" aria-hidden="true" />

      <input
        id="audio-toggle"
        class="prime-app-toggle"
        type="checkbox"
        aria-hidden="true"
      />

      <input
        id="objectives-toggle"
        class="prime-app-toggle"
        type="checkbox"
        aria-hidden="true"
      />

      <input
        id="interactive-toggle"
        class="prime-app-toggle"
        type="checkbox"
        aria-hidden="true"
      />

      <div
        id="prime-boot"
        class="prime-boot"
        aria-hidden="true"
      >
        <div class="prime-boot__screen">
          <p class="prime-boot__device">
            PAT-03
          </p>

          <h1>
            Prime Archives Terminal
          </h1>

          <div class="prime-boot__log">
            <p>
              Initializing hardware...
            </p>

            <p>
              Loading local cache...
            </p>

            <p>
              Synchronizing archives...
            </p>

            <p class="prime-boot__online">
              Connection established.
            </p>
          </div>

          <div class="prime-boot__progress">
            <span></span>
          </div>
        </div>
      </div>

      <main class="archive-dashboard">
        <header class="archive-dashboard__header">
          <div>
            <p class="archive-dashboard__eyebrow">
              Prime Archives Terminal
            </p>

            <h1>
              Archive Index
            </h1>

            <p class="archive-dashboard__subtitle">
              Public records and field tools available to Echo Squad.
            </p>
          </div>

          <div class="archive-dashboard__system-panel">
            <PrimeAuth />

            <dl class="archive-dashboard__device">
              <div>
                <dt>
                  Operative
                </dt>

                <dd data-prime-operative>
                  UNAUTHENTICATED
                </dd>
              </div>

              <div>
                <dt>
                  Access Level
                </dt>

                <dd data-prime-clearance>
                  PUBLIC
                </dd>
              </div>

              <div>
                <dt>
                  Firmware
                </dt>

                <dd>
                  1.5
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <section class="archive-dashboard__section">
          <div class="archive-dashboard__section-heading">
            <p>
              Database modules
            </p>

            <h2>
              Public Archives
            </h2>
          </div>

          <div class="archive-dashboard__grid">
            <label
              for="universe-toggle"
              class="archive-card prime-app-launcher"
            >
              <div class="archive-card-top">
                <span class="archive-label">
                  DATABASE MODULE
                </span>

                <span
                  class="archive-led"
                  aria-hidden="true"
                ></span>
              </div>

              <div class="archive-card-header">
                <div class="archive-card-icon">
                  ◉
                </div>

                <div>
                  <h3>
                    Universe
                  </h3>

                  <p>
                    History, worlds and cosmic knowledge.
                  </p>
                </div>
              </div>

              <div class="archive-card-footer">
                <span class="archive-card__inline-online">
                  ONLINE
                </span>

                <span class="archive-open">
                  OPEN →
                </span>
              </div>
            </label>

            <ArchiveCard
              title="Locations"
              description="Cities, stations, planets and known regions."
              href="/02-locations/"
              icon="⌖"
              status="Online"
            />

            <ArchiveCard
              title="Personnel"
              description="Known contacts, figures and hostile actors."
              href="/03-personnel/"
              icon="◇"
              status="Online"
            />

            <ArchiveCard
              title="Factions"
              description="Organizations, powers and political actors."
              href="/04-factions/"
              icon="△"
              status="Online"
            />

            <ArchiveCard
              title="Systems"
              description="Aether, technology and universal systems."
              href="/07-systems/"
              icon="⚙"
              status="Online"
            />


          </div>
        </section>

        <section class="archive-dashboard__section">
          <div class="archive-dashboard__section-heading">
            <p>
              Portable applications
            </p>

            <h2>
              Field Tools
            </h2>
          </div>

          <div class="archive-dashboard__grid archive-dashboard__grid--tools">
            <label
              for="navigation-toggle"
              class="archive-card tool prime-app-launcher"
            >
              <div class="archive-card-top">
                <span class="archive-label">
                  FIELD APPLICATION
                </span>

                <span
                  class="archive-led"
                  aria-hidden="true"
                ></span>
              </div>

              <div class="archive-card-header">
                <div class="archive-card-icon">
                  ⌁
                </div>

                <div>
                  <h3>
                    Navigation
                  </h3>

                  <p>
                    Maps and known destinations.
                  </p>
                </div>
              </div>

              <div class="archive-card-footer">
                <span>
                  AVAILABLE
                </span>

                <span class="archive-open">
                  OPEN →
                </span>
              </div>
            </label>



            <label
              for="messages-toggle"
              class="archive-card tool prime-app-launcher"
            >
              <div class="archive-card-top">
                <span class="archive-label">
                  FIELD APPLICATION
                </span>

                <span
                  class="archive-led"
                  aria-hidden="true"
                ></span>
              </div>

              <div class="archive-card-header">
                <div class="archive-card-icon">
                  ✉
                </div>

                <div>
                  <h3>
                    Messages
                  </h3>

                  <p>
                    Incoming and archived transmissions.
                  </p>
                </div>
              </div>

              <div class="archive-card-footer">
                <span
                  class="archive-message-status"
                  data-prime-message-summary
                >
                  CHECKING...
                </span>

                <span class="archive-open">
                  OPEN →
                </span>
              </div>
            </label>

            <label for="gallery-toggle" class="archive-card tool prime-app-launcher" role="button" tabIndex={0} aria-label="Gallery openen">
              <div class="archive-card-top"><span class="archive-label">BEELDARCHIEF</span><span class="archive-led" aria-hidden="true"></span></div>
              <div class="archive-card-header"><div class="archive-card-icon">▧</div><div><h3>Gallery</h3><p>Beelden uit jullie avontuur.</p></div></div>
              <div class="archive-card-footer"><span>BESCHIKBAAR</span><span class="archive-open">OPEN →</span></div>
            </label>

            <label
              for="audio-toggle"
              class="archive-card tool prime-app-launcher"
            >
              <div class="archive-card-top">
                <span class="archive-label">
                  FIELD APPLICATION
                </span>

                <span
                  class="archive-led"
                  aria-hidden="true"
                ></span>
              </div>

              <div class="archive-card-header">
                <div class="archive-card-icon">
                  ◫
                </div>

                <div>
                  <h3>
                    Audio Archive
                  </h3>

                  <p>
                    Recovered songs and echo fragments.
                  </p>
                </div>
              </div>

              <div class="archive-card-footer">
                <span>
                  AVAILABLE
                </span>

                <span class="archive-open">
                  OPEN →
                </span>
              </div>
            </label>

            <label
              for="objectives-toggle"
              class="archive-card tool prime-app-launcher"
            >
              <div class="archive-card-top">
                <span class="archive-label">
                  FIELD APPLICATION
                </span>

                <span
                  class="archive-led"
                  aria-hidden="true"
                ></span>
              </div>

              <div class="archive-card-header">
                <div class="archive-card-icon">
                  ◎
                </div>

                <div>
                  <h3>
                    Objectives
                  </h3>

                  <p>
                    Current tasks and recovered mission data.
                  </p>
                </div>
              </div>

              <div class="archive-card-footer">
                <span>
                  AVAILABLE
                </span>

                <span class="archive-open">
                  OPEN →
                </span>
              </div>
            </label>
          </div>
        </section>

        <footer class="archive-dashboard__status">
          <div>
            <span>
              Archive integrity
            </span>

            <strong>
              84%
            </strong>
          </div>

          <div>
            <span>
              Signal
            </span>

            <strong>
              Stable
            </strong>
          </div>

          <div>
            <span>
              Access Level
            </span>

            <strong data-prime-clearance>
              PUBLIC
            </strong>
          </div>

          <div>
            <span>
              Network
            </span>

            <strong>
              Online
            </strong>
          </div>
        </footer>
      </main>

      <section
        class="prime-app prime-app--universe"
        aria-label="Universe database"
      >
        <div class="prime-app__shell">
          <header class="prime-app__topbar">
            <div>
              <span class="prime-app__system">
                PAT-03 / DATABASE MODULE
              </span>

              <strong>
                Universe
              </strong>
            </div>

            <label
              for="universe-toggle"
              class="prime-app__close"
              aria-label="Return to Archive Index"
              title="Return to Archive Index"
            >
              ×
            </label>
          </header>

          <Universe allFiles={props.allFiles ?? []} />
        </div>
      </section>

      <section
        class="prime-app prime-app--navigation"
        aria-label="Navigation application"
      >
        <div class="prime-app__shell">
          <header class="prime-app__topbar">
            <div>
              <span class="prime-app__system">
                PAT-03 / FIELD APPLICATION
              </span>

              <strong>
                Navigation
              </strong>
            </div>

            <label
              for="navigation-toggle"
              class="prime-app__close"
              aria-label="Return to Archive Index"
              title="Return to Archive Index"
            >
              ×
            </label>
          </header>

          <Navigation allFiles={props.allFiles ?? []} />
        </div>
      </section>

      <section
        class="prime-app prime-app--messages"
        aria-label="Messages application"
      >
        <div class="prime-app__shell">
          <header class="prime-app__topbar">
            <div>
              <span class="prime-app__system">
                PAT-03 / FIELD APPLICATION
              </span>

              <strong>
                Messages
              </strong>
            </div>

            <label
              for="messages-toggle"
              class="prime-app__close"
              aria-label="Return to Archive Index"
              title="Return to Archive Index"
            >
              ×
            </label>
          </header>

          <Messages allFiles={props.allFiles ?? []} />
        </div>
      </section>

      <section
        class="prime-app prime-app--objectives"
        aria-label="Objectives application"
      >
        <div class="prime-app__shell">
          <header class="prime-app__topbar">
            <div>
              <span class="prime-app__system">
                PAT-05 / FIELD APPLICATION
              </span>

              <strong>
                Objectives
              </strong>
            </div>

            <label
              for="objectives-toggle"
              class="prime-app__close"
              aria-label="Return to Archive Index"
              title="Return to Archive Index"
            >
              ×
            </label>
          </header>

          <Objectives allFiles={props.allFiles ?? []} />
        </div>
      </section>

      <section class="prime-app prime-app--gallery" aria-label="Gallery">
        <div class="prime-app__shell">
          <header class="prime-app__topbar"><div><span class="prime-app__system">PAT-06 / BEELDARCHIEF</span><strong>Gallery</strong></div><label for="gallery-toggle" class="prime-app__close" role="button" tabIndex={0} aria-label="Terug naar Archives" title="Terug naar Archives">×</label></header>
          <Gallery allFiles={props.allFiles ?? []} />
        </div>
      </section>

      <section
        class="prime-app prime-app--audio"
        aria-label="Audio Archive application"
      >
        <div class="prime-app__shell">
          <header class="prime-app__topbar">
            <div>
              <span class="prime-app__system">
                PAT-04 / FIELD APPLICATION
              </span>

              <strong>
                Audio Archive
              </strong>
            </div>

            <label
              for="audio-toggle"
              class="prime-app__close"
              aria-label="Return to Archive Index"
              title="Return to Archive Index"
            >
              ×
            </label>
          </header>

          <AudioArchive allFiles={props.allFiles ?? []} />
        </div>
      </section>
      </div>
    </div>
  )
}


PrimeOS.afterDOMLoaded =
  primeArchiveSignalScript +
  "\n;\n" +
  primeAuthAfterDOMLoaded +
  "\n;\n" +
  galleryAfterDOMLoaded +
  "\n;\n" +
  audioArchiveAfterDOMLoaded +
  "\n;\n" +
  interactiveAfterDOMLoaded +
  "\n;\n" +
  String.raw`
(() => {
  const applyNavigationHash = (attempt = 0) => {
    // Old bookmarks must leave /archives rather than expose its dashboard.
    if (window.location.hash === "#interface" &&
        window.location.pathname.replace(/\/$/, "") === "/archives") {
      window.location.replace("/interface")
      return
    }
    const match = window.location.hash.match(/^#navigation([a-z0-9-]+)$/i)
    if (!match) return

    const locationId = match[1].toLowerCase()

    const navigationToggle = document.getElementById("navigation-toggle")
    const locationToggle = document.getElementById(
      "navigation-location-virex-9-" + locationId,
    )

    if (
      !(navigationToggle instanceof HTMLInputElement) ||
      !(locationToggle instanceof HTMLInputElement)
    ) {
      if (attempt < 12) {
        window.setTimeout(() => applyNavigationHash(attempt + 1), 75)
      }
      return
    }

    navigationToggle.checked = true
    navigationToggle.dispatchEvent(new Event("change", { bubbles: true }))

    locationToggle.checked = true
    locationToggle.dispatchEvent(new Event("change", { bubbles: true }))
  }

  const run = () => {
    window.setTimeout(() => applyNavigationHash(), 0)
  }

  run()

  window.addEventListener("hashchange", run)
  document.addEventListener("nav", run)
  document.addEventListener("render", run)

  window.addCleanup?.(() => {
    window.removeEventListener("hashchange", run)
    document.removeEventListener("nav", run)
    document.removeEventListener("render", run)
  })
})()
`

export default (() => PrimeOS) satisfies QuartzComponentConstructor