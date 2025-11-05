import { getUser } from "./api.js";

export async function initAuth() {
  const user = await getUser();

  const loggedOut = document.querySelector(".logged-out");
  const loggedIn = document.querySelector(".logged-in");
  const username = document.querySelector(".user-name");

  if (user && user.loggedIn) {
    loggedOut.style.display = "none";
    loggedIn.style.display = "flex";
    username.textContent = user.username;
  } else {
    loggedOut.style.display = "flex";
    loggedIn.style.display = "none";
  }
}
