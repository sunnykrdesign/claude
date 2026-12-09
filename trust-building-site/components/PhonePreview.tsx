'use client';

import { useEffect } from 'react';
import { bindPhonePreview } from '@/lib/phonePreview';

let loading: Promise<unknown> | null = null;
/** Load the <phone-in-hand> component the first time the preview is opened. */
const ensure = () => loading ??= new Promise((ok, fail) => {
  const s = document.createElement('script');
  s.src = '/phone-in-hand/phone-in-hand.js'; s.onload = ok; s.onerror = fail;
  document.head.append(s);
});

/**
 * V5, screens wider than a phone: a button beside the version toggle that shows the current page at phone size,
 * running live inside a phone held in a hand. Hidden on small screens and inside the preview itself.
 */
export function PhonePreview() {
  useEffect(() => bindPhonePreview({
    ensure, assets: '/phone-in-hand/assets/',
    fill: phone => phone.setAttribute('src', location.pathname),
  }), []);
  return (
    <>
      <button type="button" className="ppv-btn v5-only" data-phone-preview="1" aria-haspopup="dialog">
        <svg viewBox="0 0 12 18" width="10" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x=".75" y=".75" width="10.5" height="16.5" rx="2.5" /><path d="M4.5 14.5h3" strokeLinecap="round" /></svg>
        Phone preview
      </button>
    </>
  );
}

/** The dialog the preview opens in. Rendered after the toggle bar so the static preview can lift it out with it. */
export function PhonePreviewDialog() {
  return (
    <dialog className="ppv" aria-label="Phone preview">
      <div className="ppv__stage" data-ppv-stage="1" />
      <div className="ppv__modes" role="group" aria-label="Preview style">
        <button type="button" data-ppv-hand="on" aria-pressed="true">In hand</button>
        <button type="button" data-ppv-hand="off" aria-pressed="false">Phone only</button>
      </div>
      <button type="button" className="ppv__close" data-ppv-close="1">Close</button>
    </dialog>
  );
}
