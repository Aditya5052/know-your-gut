"use client";

import { useEffect } from "react";

function newsletterMailto(email: string) {
  const subject = encodeURIComponent("Newsletter signup");
  const body = encodeURIComponent(`Please add ${email} to the Know Your Gut newsletter.`);
  window.location.href = `mailto:hello@knowyourgut.org?subject=${subject}&body=${body}`;
}

export default function FooterEnhancer() {
  useEffect(() => {
    const submitNewsletter = () => {
      const input = document.querySelector<HTMLInputElement>(".kyg-newsletter-email");
      if (!input) return;

      if (!input.checkValidity()) {
        input.reportValidity();
        return;
      }

      const email = input.value.trim();
      if (email) newsletterMailto(email);
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const button = target?.closest<HTMLElement>('[data-name="Button"]');
      if (button?.textContent?.trim().replace(/\s+/g, " ") !== "Subscribe") return;

      event.preventDefault();
      event.stopPropagation();
      submitNewsletter();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.classList.contains("kyg-newsletter-email") || event.key !== "Enter") return;

      event.preventDefault();
      submitNewsletter();
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, []);

  return null;
}
