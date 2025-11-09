export async function getUser() {
  try {
    const response = await fetch("../mock-user.json"); // endpoint
    if (!response.ok) throw new Error("Erro ao buscar utilizador");
    const data = await response.json();
    return data.user;
  } catch (error) {
    console.error("Erro ao buscar utilizador:", error);
    return null;
  }
}

export async function loginUser(credentials) {
  const response = await fetch("", { // 🔹 endpoint
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) throw new Error("Login falhou");
  return await response.json();
}