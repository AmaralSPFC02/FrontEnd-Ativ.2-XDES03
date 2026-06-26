"use client";

import { Filme } from "@/tipos/filme";
import Link from "next/link";
import Image from "next/image";
import "./FilmeCard.css";

interface FilmeCardProps { filme: Filme; onDelete: (id: number) => void; }

export default function FilmeCard({ filme, onDelete }: FilmeCardProps) {
  return (
    <article className="card">
      <Image src={filme.imagem} alt={filme.titulo} width={300} height={450} unoptimized />
      <h2>{filme.titulo}</h2>
      <p>Nota: {filme.nota}</p>
      <div className="btn-acoes">
        <Link href={`/filmes/${filme.id}`}>Editar</Link>
        <button type="button" onClick={() => onDelete(filme.id)}>Deletar</button>
      </div>
    </article>
  );
}
