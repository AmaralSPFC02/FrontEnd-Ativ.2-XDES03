import { Filme, CreateFilmeDTO, UpdateFilmeDTO } from "@/tipos/filme";

const API_URL = "http://localhost:3001";

async function tratarResposta(response: Response) {
  if (!response.ok) {
    let message = "Erro na requisição";

    try {
      const erro = await response.json();
      message = erro.message ?? message;
    } catch {}

    throw new Error(message);
  }

  const text = await response.text();

  if (!text) {
    return null;
  }

  return JSON.parse(text);
}

export async function getFilmes(): Promise<Filme[]> {
  const response = await fetch(`${API_URL}/filmes`);
  return await tratarResposta(response);
}

export async function getFilme(id: string): Promise<Filme> {
  const response = await fetch(`${API_URL}/filmes/${id}`);
  return await tratarResposta(response);
}

export async function createFilme(filme: CreateFilmeDTO): Promise<void> {
  const response = await fetch(`${API_URL}/filmes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(filme),
  });

  await tratarResposta(response);
}

export async function updateFilme(id: number, filme: UpdateFilmeDTO): Promise<void> {
  const response = await fetch(`${API_URL}/filmes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(filme),
  });

  await tratarResposta(response);
}

export async function deleteFilme(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/filmes/${id}`, {
    method: "DELETE",
  });

  await tratarResposta(response);
}
