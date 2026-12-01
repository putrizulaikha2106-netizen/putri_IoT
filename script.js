// Tombol untuk mengganti mode terang dan mode gelap.
const themeButton = document.querySelector("#themeButton");
const root = document.documentElement;

// Terapkan tema tersimpan; jika belum ada, gunakan mode terang.
const savedTheme = localStorage.getItem("smart-home-theme");
root.dataset.theme = savedTheme === "dark" ? "dark" : "light";

function updateThemeButton() {
  const isDark = root.dataset.theme === "dark";
  themeButton.textContent = isDark ? "☀️ Mode terang" : "🌙 Mode gelap";
}

updateThemeButton();

themeButton.addEventListener("click", () => {
  const isDark = root.dataset.theme === "dark";
  const nextTheme = isDark ? "light" : "dark";

  root.dataset.theme = nextTheme;
  localStorage.setItem("smart-home-theme", nextTheme);
  updateThemeButton();
});

// Tombol perangkat mengubah status masing-masing kartu.
document.querySelectorAll(".device-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const isOn = button.getAttribute("aria-pressed") === "true";
    const nextIsOn = !isOn;
    const card = button.closest(".device-card");
    const status = card.querySelector(".device-status");
    const deviceName = card.querySelector("h3").textContent;

    button.setAttribute("aria-pressed", String(nextIsOn));

    // Kunci pintu menggunakan status terkunci/terbuka.
    if (deviceName === "Kunci pintu") {
      status.textContent = nextIsOn ? "Status: Terkunci" : "Status: Tidak terkunci";
      button.textContent = nextIsOn ? "Buka kunci" : "Kunci pintu";
      return;
    }

    status.textContent = nextIsOn ? "Status: Menyala" : "Status: Mati";
    button.textContent = nextIsOn ? "Matikan" : "Nyalakan";
  });
});