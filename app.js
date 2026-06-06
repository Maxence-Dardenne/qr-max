// --- CONFIGURATION INITIALE DU QR CODE ---
const qrCode = new QRCodeStyling({
  width: 300,
  height: 300,
  type: "svg",
  data: "https://maxence-dardenne.github.io",
  dotsOptions: {
    color: "#0066FF",
    type: "square"
  },
  backgroundOptions: {
    color: "#FFFFFF",
  },
  imageOptions: {
    crossOrigin: "anonymous",
    margin: 6,
    imageSize: 0.4
  },
  cornersSquareOptions: {
    type: "square",
    color: "#0066FF"
  }
});

// Éléments du DOM
const previewContainer = document.getElementById("qr-preview");
const qrTextInput = document.getElementById("qr-text");
const dotsTypeSelect = document.getElementById("dots-type");
const dotsColorInput = document.getElementById("dots-color");
const colorValueLabel = document.querySelector(".color-value");
const cornersTypeSelect = document.getElementById("corners-type");
const qrLogoInput = document.getElementById("qr-logo");

// Initialisation de l'affichage
qrCode.append(previewContainer);

// --- FONCTIONS DE MISE À JOUR EN TEMPS RÉEL ---
function updateQRCode() {
  const textValue = qrTextInput.value.trim() || "https://maxence-dardenne.github.io";
  const dotsType = dotsTypeSelect.value;
  const dotsColor = dotsColorInput.value;
  const cornersType = cornersTypeSelect.value;

  colorValueLabel.innerText = dotsColor.toUpperCase();

  qrCode.update({
    data: textValue,
    dotsOptions: {
      type: dotsType,
      color: dotsColor
    },
    cornersSquareOptions: {
      type: cornersType,
      color: dotsColor
    },
    cornersDotOptions: {
      type: cornersType === "square" ? "square" : "dot",
      color: dotsColor
    }
  });
}

// Écouteurs d'événements sur les contrôles
qrTextInput.addEventListener("input", updateQRCode);
dotsTypeSelect.addEventListener("change", updateQRCode);
cornersTypeSelect.addEventListener("change", updateQRCode);

dotsColorInput.addEventListener("input", () => {
  colorValueLabel.innerText = dotsColorInput.value.toUpperCase();
  updateQRCode();
});

// Gestion de l'upload de l'image (Logo central)
qrLogoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) {
    qrCode.update({ image: "" });
    return;
  }

  const reader = new FileReader();
  reader.onload = (event) => {
    qrCode.update({
      image: event.target.result
    });
  };
  reader.readAsDataURL(file);
});

// --- ENREGISTREMENT ET EXPORTATION ---
document.getElementById("download-png").addEventListener("click", () => {
  qrCode.download({ name: "qrmax-export", extension: "png" });
});

document.getElementById("download-svg").addEventListener("click", () => {
  qrCode.download({ name: "qrmax-export", extension: "svg" });
});

// --- GESTION DU THÈME (LIGHT / DARK) ---
const themeToggle = document.getElementById("theme-toggle");
const html = document.documentElement;

themeToggle.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  html.setAttribute("data-theme", newTheme);
});