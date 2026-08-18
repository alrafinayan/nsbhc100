"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegistration() {
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js")
          .then((registration) => {
            console.log("NSH-100 PWA ServiceWorker registered successfully:", registration.scope);
          })
          .catch((error) => {
            console.warn("NSH-100 PWA ServiceWorker registration failed:", error);
          });
      });
    }
  }, []);

  return null;
}
