const preview = document.getElementById("preview");
const smallImage = document.getElementById("smallImage");
const lens = document.getElementById("lens");
const zoom = document.getElementById("zoom");
const zoomImage = document.getElementById("zoomImage");

// Zoom level
const zoomLevel = 3;

preview.addEventListener("mouseenter", () => {
  lens.style.display = "block";
  zoom.style.display = "block";

  // set zoom dimensions
  zoom.style.width = `${smallImage.clientWidth}px`;
  zoom.style.height = `${smallImage.clientHeight}px`;

  // set lens dimensions
  lens.style.width = `${zoom.clientWidth / zoomLevel}px`;
  lens.style.height = `${zoom.clientHeight / zoomLevel}px`;
});

preview.addEventListener("mouseleave", () => {
  lens.style.display = "none";
  zoom.style.display = "none";
});

preview.addEventListener("mousemove", (e) => {
  const rect = smallImage.getBoundingClientRect();

  // cursor position relative to small image
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // lens dimensions
  const lensW = lens.clientWidth;
  const lensH = lens.clientHeight;

  // clamp lens so it doesn't go outside
  let lensX = x - lensW / 2;
  let lensY = y - lensH / 2;

  if (lensX < 0) lensX = 0;
  if (lensY < 0) lensY = 0;
  if (lensX > rect.width - lensW) lensX = rect.width - lensW;
  if (lensY > rect.height - lensH) lensY = rect.height - lensH;

  // position the lens
  lens.style.left = `${lensX}px`;
  lens.style.top = `${lensY}px`;

  // zoomed image size
  zoomImage.style.width = `${rect.width * zoomLevel}px`;
  zoomImage.style.height = `${rect.height * zoomLevel}px`;

  // move zoomed image inside zoom container
  zoomImage.style.transform = `translate(-${lensX * zoomLevel}px, -${
    lensY * zoomLevel
  }px)`;
});
