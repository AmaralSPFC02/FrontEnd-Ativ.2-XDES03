"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Filme } from "@/tipos/filme";
import { createFilme, updateFilme } from "@/services/filme.services";
import "./FilmeForm.css";

interface Props { filme?: Filme; }

export default function FilmeForm({ filme }: Props) {
  const router = useRouter();
  const [titulo, setTitulo] = useState(filme?.titulo ?? "");
  const [imagem, setImagem] = useState(filme?.imagem ?? "");
  const [nota, setNota] = useState(filme?.nota ?? 1);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setCarregando(true);
    try {
      const payload = { titulo, imagem, nota };
      if (filme) await updateFilme(filme.id, payload);
      else await createFilme(payload);
      router.push("/");
      router.refresh();
    } catch (error) {
      setErro(error instanceof Error ? error.message : "Erro ao salvar filme");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="filme-form">
      <h1>{filme ? "Editar filme" : "Novo filme"}</h1>
      {erro && <p className="erro-form">{erro}</p>}
      <div className="form-input"><label>Título</label><input type="text" onChange={(e) => setTitulo(e.target.value)} value={titulo} placeholder="Título" required /></div>
      <div className="form-input"><label>Nota</label><input type="number" min={1} max={5} step={0.5} onChange={(e) => setNota(Number(e.target.value))} value={nota} placeholder="Nota" required /></div>
      <div className="form-input"><label>Imagem</label><input type="url" onChange={(e) => setImagem(e.target.value)} value={imagem} placeholder="URL da imagem" required /></div>
      <button type="submit" disabled={carregando}>{carregando ? "Salvando..." : filme ? "Editar" : "Cadastrar"}</button>
    </form>
  );
}
