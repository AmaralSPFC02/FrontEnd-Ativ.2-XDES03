"use client";

import FilmeCard from "../FilmeCard/FilmeCard";
import { Filme } from "@/tipos/filme";
import { deleteFilme } from "@/services/filme.services";
import "./FilmeGrid.css";

interface FilmeGridProps { filmes: Filme[]; onReload: () => Promise<void>; }

export default function FilmeGrid({ filmes, onReload }: FilmeGridProps) {
  async function handleDelete(id: number) {
    const confirmar = window.confirm("Deseja realmente deletar este filme?");
    if (!confirmar) return;
    await deleteFilme(id);
    await onReload();
  }

  if (filmes.length === 0) return <p className="lista-vazia">Nenhum filme cadastrado ainda.</p>;

  return <section className="grid">{filmes.map((filme) => <FilmeCard key={filme.id} filme={filme} onDelete={handleDelete} />)}</section>;
}
