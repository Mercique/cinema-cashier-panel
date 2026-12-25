export function breadcrumbs(title) {
  return `
    <nav class="breadcrumbs" aria-label="Хлебные крошки">
      <a href="/">Главная</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${title}</span>
    </nav>
  `;
}
