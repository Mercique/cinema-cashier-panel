import stylistic from "@stylistic/eslint-plugin";

export default [
  {
    files: ["client/**/*.js", "server/**/*.js"],
    plugins: { "@stylistic": stylistic },
    rules: {
      "@stylistic/key-spacing": ["error", { align: "value" }],
    },
  },
];
