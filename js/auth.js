import { getUser } from "./api.js";

let currentUser = null;

export async function fetchUser() {
  currentUser = await getUser();
  return currentUser;
}

export function isUserLoggedIn() {
  return currentUser !== null;
}

export function getCurrentUser() {
  return currentUser;
}

export function logout() {
  currentUser = null;
  localStorage.removeItem("token");
}

export async function updateNavbarState() {
  const loggedOut = document.querySelector(".logged-out");
  const loggedIn = document.querySelector(".logged-in");
  const userName = document.querySelector(".user-name");

  if (!loggedOut || !loggedIn) return;

  if (isUserLoggedIn()) {
    loggedOut.style.display = "none";
    loggedIn.style.display = "flex";
    userName.textContent = currentUser?.name || "User";
  } else {
    loggedOut.style.display = "flex";
    loggedIn.style.display = "none";
  }

  const logoutButton = document.querySelector(".logout-button");
  if (logoutButton) {
    logoutButton.addEventListener("click", (e) => {
      e.preventDefault();
      logout();
      updateNavbarState();
    });
  }
}
