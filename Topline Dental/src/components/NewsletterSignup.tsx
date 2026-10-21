import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

export default function NewsletterSignup() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [draftOpened, setDraftOpened] = useState(false);

  const prepareSignup = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "");
    const body = "Hello Topline,\n\nPlease add " + email +
      " to your clinical and product updates mailing list.\n\nThank you.";
    window.location.href = "mailto:carey@toplinedc.com?subject=" +
      encodeURIComponent("Clinical updates subscription request") + "&body=" + encodeURIComponent(body);
    setDraftOpened(true);
  };

  return (
    <>
      <button className="footer-newsletter-trigger" type="button" ref={triggerRef} onClick={() => {
        setDraftOpened(false);
        dialogRef.current?.showModal();
      }}>Request clinical updates</button>
      <dialog className="newsletter-modal newsletter-dialog" ref={dialogRef}
        aria-labelledby="newsletter-modal-title" aria-describedby="newsletter-modal-description"
        onClose={() => triggerRef.current?.focus()}>
        <button type="button" className="newsletter-modal-close" aria-label="Close newsletter signup"
          onClick={() => dialogRef.current?.close()}>Close</button>
        <div className="newsletter-modal-head">
          <p className="newsletter-modal-kicker">Topline Clinical Updates</p>
          <h2 id="newsletter-modal-title">Stay informed. Plan with confidence.</h2>
          <p id="newsletter-modal-description">
            Request equipment news and practical clinic updates by email. Your email app will open
            so you can review and send the request to our team.
          </p>
        </div>
        <form className="newsletter-modal-form" onSubmit={prepareSignup}>
          <label className="newsletter-field" htmlFor="newsletter-email">
            <span>Email address</span>
            <input id="newsletter-email" name="email" type="email" autoComplete="email" required
              placeholder="you@clinic.com" />
          </label>
          <p className="newsletter-privacy">Read our <Link to="/privacy"
            onClick={() => dialogRef.current?.close()}>privacy policy</Link>.</p>
          <button type="submit" className="button newsletter-submit-button">Prepare subscription email</button>
          {draftOpened && <p role="status">Send the draft from your email app to request signup.
            If it did not open, email carey@toplinedc.com directly.</p>}
        </form>
      </dialog>
    </>
  );
}
