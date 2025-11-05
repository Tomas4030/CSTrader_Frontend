export async function getUser() {
  try {
    // substituir o URL pelo endpoint real
    const response = await fetch("../mock-user.json");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erro ao buscar utilizador:", error);
    return null;
  }
}
