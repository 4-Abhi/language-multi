import { useEffect, useRef } from "react";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: typeof google;
  }
}

// Declare 'google' as a global variable
declare var google: any;

export const useGoogleTranslate = () => {
  useEffect(() => {
    const SCRIPT_SRC =
      "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";

    // Avoid adding script multiple times
    const existingScript = document.querySelector(
      `script[src="${SCRIPT_SRC}"]`
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }

    // Define callback used by Google Translate script
    (window as any).googleTranslateElementInit = () => {
      if (typeof google === "undefined" || !google.translate) return;

      new google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,fr,hi,es,bho",
        },
        "google_translate_element"
      );
    };

    return () => {
      // Remove script only if it's still in the DOM
      const script = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
      if (script?.parentNode) {
        script.parentNode.removeChild(script);
      }

      // Clean up global function
      delete (window as any).googleTranslateElementInit;
    };
  }, []);
};
