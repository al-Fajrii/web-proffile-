let darkmode = localStorage.getItem("darkmode");
const darkButton = document.getElementById("theme-switch-dark");
const lightButton = document.getElementById("theme-switch-light");

const enableDarkmode = () => {
  document.body.classList.add("darkmode");
  localStorage.setItem("darkmode", "active");
  updateButtonStates(true);
};

const disableDarkmode = () => {
  document.body.classList.remove("darkmode");
  localStorage.setItem("darkmode", null);
  updateButtonStates(false);
};

const updateButtonStates = (isDark) => {
  darkButton.classList.toggle("active", isDark);
  lightButton.classList.toggle("active", !isDark);
};

// Set initial state
if (darkmode === "active") {
  enableDarkmode();
} else {
  disableDarkmode();
}

// Dark mode button - only enables dark mode, won't disable it
darkButton.addEventListener("click", () => {
  enableDarkmode(); // Always enable, never disable
});

// Light mode button - only disables dark mode
lightButton.addEventListener("click", () => {
  disableDarkmode();
});
