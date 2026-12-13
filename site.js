const photos = [
  ["03", "Кабинет стоматологии на Тургенева"],
  ["05", "Стоматологические кресла в клинике"],
  ["06", "Стойка регистрации"],
  ["08", "Администратор в холле клиники"],
  ["10", "Интерьер холла клиники"],
  ["01", "Фасад клиники на улице Тургенева"],
];
const image = document.querySelector("#clinic-photo");
const photoCount = document.querySelector("#photo-count");
let currentPhoto = 0;
function showPhoto(offset) {
  currentPhoto = (currentPhoto + offset + photos.length) % photos.length;
  const [id, description] = photos[currentPhoto];
  image.src = "assets/clinic-" + id + ".webp";
  image.alt = description;
  image.classList.toggle("portrait", id === "10");
  photoCount.textContent = (currentPhoto + 1) + " из " + photos.length;
}
document.querySelector("#photo-back").addEventListener("click", () => showPhoto(-1));
document.querySelector("#photo-next").addEventListener("click", () => showPhoto(1));
document.querySelector(".gallery-controls").hidden = false;

const cards = Array.from(document.querySelectorAll(".doctor"));
const filter = document.querySelector("#specialty");
const previous = document.querySelector("#team-back");
const next = document.querySelector("#team-next");
const compact = window.matchMedia("(max-width: 540px)");
let first = 0;
function updateTeam(offset = 0) {
  const size = compact.matches ? 2 : 3;
  const matches = cards.filter(card => !filter.value || card.dataset.specialties.split(" ").includes(filter.value));
  first = Math.max(0, Math.min(first + offset * size, Math.floor((matches.length - 1) / size) * size));
  const visible = matches.slice(first, first + size);
  cards.forEach(card => { card.hidden = !visible.includes(card); });
  previous.disabled = first === 0;
  next.disabled = first + size >= matches.length;
  document.querySelector("#team-count").textContent = (first + 1) + (visible.length > 1 ? "–" + (first + visible.length) : "") + " из " + matches.length;
}
function resetTeam() { first = 0; updateTeam(); }
previous.addEventListener("click", () => updateTeam(-1));
next.addEventListener("click", () => updateTeam(1));
compact.addEventListener("change", resetTeam);
filter.addEventListener("change", resetTeam);
resetTeam();
document.querySelector("#doctor-filter").hidden = false;
document.querySelector(".team-controls").hidden = false;
