// The "Phone preview" button (V5, desktop): opens a dialog showing the phone version of the
// page running inside the <phone-in-hand> component (public/phone-in-hand/). Plain DOM, so the
// static preview build can use it too.

type Phone = HTMLElement & { frame: HTMLIFrameElement };

export type PhonePreviewOptions = {
  /** Make sure the <phone-in-hand> element is defined. */
  ensure: () => Promise<unknown>;
  /** Folder with hand-back.jpg and hand-front.png. */
  assets: string;
  /** Point the phone at the page to show. */
  fill: (phone: Phone) => void;
};

/** Wires the button, the dialog's close button and its "In hand / Phone only" switch. Returns a cleanup. */
export function bindPhonePreview({ ensure, assets, fill }: PhonePreviewOptions) {
  const dialog = () => document.querySelector<HTMLDialogElement>('dialog.ppv');
  const empty = (d: HTMLDialogElement) => d.querySelector('[data-ppv-stage]')!.replaceChildren();

  const onClick = async (e: MouseEvent) => {
    const t = e.target as Element, d = dialog();
    if (!d) return;
    if (t.closest('[data-ppv-close]')) { d.close(); return; }
    const mode = t.closest<HTMLElement>('[data-ppv-hand]');
    if (mode) {
      const phone = d.querySelector('phone-in-hand');
      if (mode.dataset.ppvHand === 'off') phone?.setAttribute('hand', 'off'); else phone?.removeAttribute('hand');
      d.querySelectorAll('[data-ppv-hand]').forEach(b => b.setAttribute('aria-pressed', String(b === mode)));
      return;
    }
    if (!t.closest('[data-phone-preview]')) return;
    await ensure();
    const phone = document.createElement('phone-in-hand') as Phone;
    phone.setAttribute('assets', assets);
    phone.setAttribute('label', 'This page at phone size');
    empty(d);
    d.querySelector('[data-ppv-stage]')!.append(phone);
    d.querySelectorAll('[data-ppv-hand]').forEach(b => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.ppvHand === 'on')));
    d.showModal();
    fill(phone);
  };
  // Closing (button, Escape) removes the phone so the page inside stops running.
  const onClose = (e: Event) => { if (e.target === dialog()) empty(e.target as HTMLDialogElement); };

  document.addEventListener('click', onClick);
  document.addEventListener('close', onClose, true);
  return () => { document.removeEventListener('click', onClick); document.removeEventListener('close', onClose, true); };
}
