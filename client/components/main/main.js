import { movies } from "../../modules/movies/index.js";

export function main() {
  return `
    <main>
      ${movies()}
    </main>
  `;
}
