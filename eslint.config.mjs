import next from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/**", "node_modules/**", "public/**", "next-env.d.ts", "drizzle/**"] },
  ...next,
  ...typescript,
  {
    rules: {
      // Existing components read browser state after mounting on purpose
      "react-hooks/set-state-in-effect": "warn",
      "react/no-unescaped-entities": "off",
    },
  },
];

export default config;
