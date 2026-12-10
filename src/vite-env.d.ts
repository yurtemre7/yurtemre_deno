/// <reference types="vite/client" />

declare module "*?assets=client" {
  export interface ViteAssets {
    entry: string;
    css: Array<Record<string, string>>;
    js: Array<Record<string, string>>;
    merge: (other: ViteAssets) => ViteAssets;
  }
  const assets: ViteAssets;
  export default assets;
}

declare module "*?assets=ssr" {
  import type { ViteAssets } from "*?assets=client";
  const assets: ViteAssets;
  export default assets;
}
