import globals from "globals";
import tseslint from "typescript-eslint";

const defineConfig = [
  { files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], languageOptions: { globals: globals.node }},
  tseslint.configs.recommended].flat()
export default defineConfig;
