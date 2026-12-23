function makeCard(item) {
  const external = item.url.startsWith("http");

  return `
    <a class="resource-link ${item.color}" href="${item.url}"
       ${external ? 'target="_blank" rel="noopener noreferrer"' : ""}>
      <strong>${item.name}</strong>
      <span class="description">${item.description}</span>
      <span class="visit">Visit website →</span>
    </a>
  `;
}

document.getElementById("featured").innerHTML =
  SETTINGS.featured.map(makeCard).join("");

document.getElementById("resources").innerHTML =
  SETTINGS.resources.map(makeCard).join("");