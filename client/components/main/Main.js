import { MoviesList } from "../../modules/movies/index.js";

export function Main({ films, status }) {
  return `
    <main class="home-page">
      ${MoviesList({ films, status })}
    </main>
  `;
}
