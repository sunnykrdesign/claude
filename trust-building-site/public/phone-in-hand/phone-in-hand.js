/*
  <phone-in-hand> : shows a live page (or any content) inside a phone held in a hand.

    <script src="phone-in-hand.js"></script>
    <phone-in-hand src="your-page.html" style="height:100vh"></phone-in-hand>

  Attributes
    src      Page to run in the phone. It is loaded in an iframe that is 402 x 818 CSS px (an iPhone 17 Pro screen
             below the status bar), so the page's own phone layout and media queries apply.
             Leave it out to show the element's children instead, e.g. a screenshot <img>.
    hand     "off" shows the phone on its own on a dark backdrop (silver frame), without the hand photo.
    time     Clock text in the status bar. Default "9:41".
    assets   Folder holding hand-back.jpg and hand-front.png. Default: "assets/" next to this script.
    label    Accessible name of the phone screen. Default "Phone preview".

  CSS custom properties (set on the element)
    --pih-bar       status bar background (default #fff): match it to the top of your page
    --pih-bar-ink   status bar text and icons (default #000)
    --pih-backdrop  backdrop behind the photo (default: a lavender gradient matched to the photo's own background)

  Methods
    el.reload()     reloads the page in the phone
    el.frame        the iframe element

  How it is built: the photo of a hand holding a phone sits at the back. A drawn phone covers the photo's own phone exactly
  (the photo is scaled 2.6356x so the two line up), and the fingertips that wrap over the phone's left edge are a second
  cut-out laid on top, so the hand appears to hold the drawn phone. Clicks pass through the fingertips.
  The whole rig is 426 x 898 and is scaled down to fit the element; it is never scaled above 100%.
*/
(() => {
  const scriptBase = new URL('.', (document.currentScript && document.currentScript.src) || location.href);

  const css = `
    :host{display:block;position:relative;overflow:hidden;min-height:420px;
      --pih-bar:#fff;--pih-bar-ink:#000;--pih-backdrop:linear-gradient(125deg,#E7DDEB 0%,#DACDDE 45%,#CCB9D1 100%);
      background:var(--pih-backdrop)}
    :host([hand="off"]){--pih-backdrop:radial-gradient(120% 90% at 50% 0%,#2B2E37 0%,#15171C 55%,#0C0D10 100%)}
    *{box-sizing:border-box}
    .rig{position:absolute;left:50%;top:50%;width:426px;height:898px;margin:-449px 0 0 -213px}

    /* the hand photo (1563 x 1363 once scaled) and the fingertip strip, both positioned against the rig */
    .back,.front{position:absolute;pointer-events:none;user-select:none}
    .back{left:-553px;top:-227px;width:1563px;height:1363px;max-width:none;
      -webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(180deg,transparent,#000 12%,#000 97%,transparent);-webkit-mask-composite:source-in;
      mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(180deg,transparent,#000 12%,#000 97%,transparent);mask-composite:intersect}
    .front{left:-5px;top:-5px;width:76px;height:908px;overflow:hidden}
    .front img{display:block;width:49px;height:908px;max-width:none;filter:drop-shadow(2px 3px 4px rgba(0,0,0,.36))}

    /* the drawn phone */
    .device{position:relative;width:426px;height:898px;padding:12px;border-radius:70px;background:#0A0A0C;
      box-shadow:0 0 0 1.5px #3C3C41,0 0 0 3px #121214}
    .device > i{display:none;position:absolute;width:4px;border-radius:2px;background:linear-gradient(90deg,#8F8B84,#CFCBC4)}
    .device > .bl{left:-10px} .device > .br{right:-10px;transform:scaleX(-1)}
    .b1{top:172px;height:34px} .b2{top:238px;height:62px} .b3{top:314px;height:62px} .b4{top:272px;height:98px} .b5{top:540px;height:54px;opacity:.75}
    .screen{position:relative;width:402px;height:874px;border-radius:58px;overflow:hidden;background:#fff;isolation:isolate}
    .statusbar{display:flex;align-items:center;height:56px;padding-top:6px;background:var(--pih-bar);color:var(--pih-bar-ink);
      font:600 17px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif;letter-spacing:-.01em;user-select:none}
    .statusbar > b,.statusbar > span{flex:1;display:flex;justify-content:center;align-items:center;gap:6px;font-weight:600}
    .statusbar > .island{flex:none;width:124px;height:36px;border-radius:20px;background:#000}
    iframe,.content{display:block;width:402px;height:818px;border:0;background:#fff}
    .content{overflow:auto;scrollbar-width:none} .content::-webkit-scrollbar{display:none}
    ::slotted(img){display:block;width:100%;height:auto}
    [hidden]{display:none !important}
    .home{position:absolute;left:50%;bottom:8px;width:138px;height:5px;margin-left:-69px;border-radius:3px;background:#0A0A0C;pointer-events:none}

    /* hand="off": the phone on its own, silver frame with side buttons and a drop shadow */
    :host([hand="off"]) .back,:host([hand="off"]) .front{display:none}
    :host([hand="off"]) .device{box-shadow:0 0 0 1.5px #77736D,0 0 0 5px #D9D6D0,0 0 0 6.5px #9B978F,0 60px 100px -30px rgba(0,0,0,.85),0 20px 40px -20px rgba(0,0,0,.6)}
    :host([hand="off"]) .device > i{display:block}
  `;

  const html = `
    <div class="rig" part="rig">
      <img class="back" alt="" aria-hidden="true">
      <div class="device" part="device">
        <i class="bl b1"></i><i class="bl b2"></i><i class="bl b3"></i><i class="br b4"></i><i class="br b5"></i>
        <div class="screen">
          <div class="statusbar" aria-hidden="true"><b class="time">9:41</b><span class="island"></span><span>
            <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" width="3" height="12" rx="1"/></svg>
            <svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M1.3 4.2a10.4 10.4 0 0 1 14.4 0"/><path d="M4 7a6.6 6.6 0 0 1 9 0"/><circle cx="8.5" cy="10.2" r="1.2" fill="currentColor" stroke="none"/></svg>
            <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor"/><path d="M25 4.5v4c.8-.3 1.5-1.1 1.5-2s-.7-1.7-1.5-2z" fill="currentColor" opacity=".45"/></svg>
          </span></div>
          <iframe hidden></iframe>
          <div class="content"><slot></slot></div>
          <i class="home" aria-hidden="true"></i>
        </div>
      </div>
      <div class="front" aria-hidden="true"><img alt=""></div>
    </div>
  `;

  class PhoneInHand extends HTMLElement {
    static get observedAttributes() { return ['src', 'hand', 'time', 'assets', 'label']; }
    constructor() {
      super();
      this.attachShadow({ mode: 'open' }).innerHTML = `<style>${css}</style>${html}`;
      this._ro = new ResizeObserver(() => this._fit());
    }
    connectedCallback() { this._ro.observe(this); this._sync(); this._fit(); }
    disconnectedCallback() { this._ro.disconnect(); }
    attributeChangedCallback() { if (this.isConnected) this._sync(); }

    get frame() { return this.shadowRoot.querySelector('iframe'); }
    reload() { const f = this.frame, s = f.getAttribute('src'); if (s) f.setAttribute('src', s); }

    _sync() {
      const $ = s => this.shadowRoot.querySelector(s);
      // the two images of the hand, loaded only when the hand is shown
      if (this.getAttribute('hand') !== 'off') {
        const dir = this.hasAttribute('assets') ? new URL(this.getAttribute('assets').replace(/\/?$/, '/'), document.baseURI) : new URL('assets/', scriptBase);
        const set = (img, file) => { const u = new URL(file, dir).href; if (img.src !== u) img.src = u; };
        set($('.back'), 'hand-back.jpg'); set($('.front img'), 'hand-front.png');
      }
      // what the screen shows: a live page, or the element's own children
      const src = this.getAttribute('src'), f = this.frame;
      if (src) { if (f.getAttribute('src') !== src) f.setAttribute('src', src); }
      else f.removeAttribute('src');
      f.hidden = !src; $('.content').hidden = !!src;
      f.title = this.getAttribute('label') || 'Phone preview';
      $('.time').textContent = this.getAttribute('time') || '9:41';
    }
    _fit() {   // scale the 426 x 898 rig down to the element, leaving a little air; never above 100%
      const k = Math.min(1, (this.clientHeight - 28) / 908, (this.clientWidth - 24) / 440);
      this.shadowRoot.querySelector('.rig').style.transform = k > 0 && k < 1 ? `scale(${k})` : '';
    }
  }
  if (!customElements.get('phone-in-hand')) customElements.define('phone-in-hand', PhoneInHand);
})();
