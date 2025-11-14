
const img = document.getElementById("albumCover");

img.addEventListener("load", () => {
    const v = new Vibrant(img);
    const palette = v.swatches();

    const color1 = palette.Vibrant?.getHex() || "#222";
    const color2 = palette.Muted?.getHex() || "#555";

    document.body.style.background = `linear-gradient(37deg, ${color1}, ${color2})`;

    console.log("Image loaded:", img);
    console.log("Palette: ", palette);
});