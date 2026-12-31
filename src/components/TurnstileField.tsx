"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
      theme?: "light" | "dark" | "auto";
    },
  ) => string;
  reset: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/** Renders Cloudflare Turnstile only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set. */
export default function TurnstileField({
  onToken,
}: {
  onToken: (token: string) => void;
}) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);

  useEffect(() => {
    if (!siteKey || !container.current) return;
    let attempts = 0;
    let timer: number | undefined;

    const render = () => {
      if (!window.turnstile || !container.current) {
        if (attempts++ < 40) timer = window.setTimeout(render, 150);
        return;
      }
      if (widget.current) return;
      widget.current = window.turnstile.render(container.current, {
        sitekey: siteKey,
        theme: "dark",
        callback: onToken,
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    };

    render();
    return () => {
      if (timer) window.clearTimeout(timer);
      if (widget.current && window.turnstile) window.turnstile.reset(widget.current);
      widget.current = null;
    };
  }, [siteKey, onToken]);

  if (!siteKey) return null;

  return (
    <div className="mt-5">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
      />
      <div ref={container} className="cf-turnstile" />
    </div>
  );
}
