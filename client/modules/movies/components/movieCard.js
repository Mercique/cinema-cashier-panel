export function movieCard({ id, title, poster, format, genre }) {
  const card = document.createElement("a");
  card.className = "movie-card";
  card.href = `/films/${id}`;
  card.innerHTML = `
    <img alt="">
    <div class="movie-caption">
      <h2></h2>
      <p><strong></strong><span></span></p>
    </div>
  `;

  const image = card.querySelector("img");
  image.onerror = () => image.remove();
  image.src = poster;
  card.querySelector("h2").textContent = title;
  card.querySelector("strong").textContent = format;
  card.querySelector("span").textContent = genre;
  return card;
}
