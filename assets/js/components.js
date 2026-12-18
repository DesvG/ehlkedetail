/**
 * Ehlke Detail — Renderização Dinâmica de Componentes do Portfólio e Lightbox
 */
export function createMediaCardHTML(item) {
  const isVideo = item.type === 'video';
  const mediaElement = isVideo
    ? `<video
         src="${item.src}"
         poster="${item.poster}"
         preload="metadata"
         muted
         playsinline
         aria-label="${item.alt}">
       </video>
       <span class="media-play-badge" aria-hidden="true">▶</span>`
    : `<img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" />`;

  return `
    <article
      class="media-card"
      data-id="${item.id}"
      data-category="${item.category}"
      tabindex="0"
      role="button"
      aria-label="Ampliar ${item.title}">
      ${mediaElement}
      <div class="media-card-overlay">
        <span class="media-tag">${item.categoryLabel}</span>
        <h3 class="media-title">${item.title}</h3>
      </div>
    </article>
  `;
}

export function renderGallery(container, items, activeFilter = 'todos') {
  const filtered =
    activeFilter === 'todos'
      ? items
      : items.filter((item) => item.category === activeFilter);

  container.innerHTML = filtered.map(createMediaCardHTML).join('');
}

export function renderLightboxContent(mediaContainer, captionContainer, item) {
  if (item.type === 'video') {
    mediaContainer.innerHTML = `
      <video
        src="${item.src}"
        poster="${item.poster}"
        controls
        autoplay
        playsinline>
      </video>
    `;
  } else {
    mediaContainer.innerHTML = `<img src="${item.src}" alt="${item.alt}" />`;
  }

  captionContainer.textContent = item.title;
}