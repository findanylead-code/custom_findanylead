"use client";

import { useEffect, useRef, useState } from "react";

const CAL_URL = "https://tidycal.com/findanylead/cold-email-outreach";

export default function BookingModal() {
  const [show, setShow] = useState(false);
  const shownRef = useRef(false);

  useEffect(() => {
    // Trigger: appears after 3 seconds
    const timer = setTimeout(() => {
      if (!shownRef.current) {
        shownRef.current = true;
        setShow(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  // Close on Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setShow(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function close() {
    setShow(false);
  }

  return (
    <div
      className={`modal-overlay${show ? " show" : ""}`}
      id="bookingModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="modal">
        <button className="modal-close" aria-label="Close" onClick={close}>
          &times;
        </button>
        <div className="m-eyebrow">Free · Risk-Free</div>
        <h3 id="modalTitle">
          Let&apos;s book your
          <br />
          first <em>2 meetings Free</em>
        </h3>
        <p>
          Grab a quick call and we&apos;ll map a cold outreach system that fills
          your calendar.
        </p>
        <a
          href={CAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          onClick={() => setTimeout(close, 100)}
        >
          Book a Call
        </a>
        <div className="m-guarantee">★ Zero risk. Zero obligation.</div>
        <br />
        <button className="m-dismiss" onClick={close}>
          No thanks, I&apos;ll keep browsing
        </button>
      </div>
    </div>
  );
}
