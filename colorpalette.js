
const img = document.getElementById("albumCover");

img.addEventListener("load", () => {
    const Vibrant = new Vibrant(img);
    const palette = Vibrant.swatches();

    const color1 = palette.Vibrant?.gethex() || "#222";
    const color2 = palette.Muted?.gethex() || "#555";

    document.body.style.background = `linear-gradient(37deg, ${color1}, ${color2})`;

    console.log("Image loaded:", img);
    console.log("Palette: ", palette);
});