/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface Window {
  mixpanel: any;
  toggleTheme: () => void;
  twttr?: { widgets?: { load: (element?: Element) => void } };
}
