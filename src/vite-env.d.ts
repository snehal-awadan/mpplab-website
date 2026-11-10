// #declare module "*.jpg";
// #declare module "*.png";
// #declare module "*.jpeg";
// #declare module "*.svg";


// declare module "*.jpg" { const content: string; export default content }
// declare module "*.jpeg" { const content: string; export default content }
// declare module "*.png" { const content: string; export default content }
// declare module "*.svg" { const content: string; export default content }
// declare module "*.webp" { const content: string; export default content }


/// <reference types="vite/client" />

// Vite env typing - add VITE_ variables you use here
interface ImportMetaEnv {
  readonly VITE_RAG_CHAT_URL?: string;
  // add other VITE_... env vars as needed
  readonly [key: string]: string | undefined;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}