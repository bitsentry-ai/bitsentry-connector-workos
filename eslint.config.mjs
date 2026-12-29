import { createConnectorEslintConfig } from "@bitsentry/connector-sdk/eslint";

export default createConnectorEslintConfig({
  tsconfigRootDir: import.meta.dirname,
});
