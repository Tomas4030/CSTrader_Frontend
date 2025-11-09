import { fetchUser, updateNavbarState } from "./auth.js";

export async function loadNavbar() {
  const header = document.querySelector("header");
  if (!header) return;

  try {
    const response = await fetch("../components/navbar.html");
    const html = await response.text();
    header.innerHTML = html;

    await fetchUser();
    updateNavbarState();
  } catch (err) {
    console.error("Erro ao carregar navbar:", err);
  }
}
