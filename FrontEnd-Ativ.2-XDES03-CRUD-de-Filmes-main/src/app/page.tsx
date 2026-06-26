"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "@/app/page.module.css";
import FilmeGrid from "@/componentes/FilmesGrid/FilmesGrid";
import { getFilmes } from "@/services/filme.services";
import { Filme } from "@/tipos/filme";

export default function Home() {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarFilmes() {
    try {
      setErro("");
      const dados = await getFilmes();
      setFilmes(dados);
    } catch (error) {
      setErro(error instanceof Error ? error.message : "Erro ao carregar filmes");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarFilmes();
  }, []);

  return (
    <section className={styles.home}>
      <div className={styles.homeHeader}>
        <div>
          <h1>Filmes do Amaral</h1>
          <p>CRUD de filmes em tema tricolor: branco, vermelho e preto</p>
        </div>

        <Link href="/filmes/criar" className={styles.btnAdd}>
          + Adicionar
        </Link>
      </div>

      {carregando && <p>Carregando filmes...</p>}
      {erro && <p className={styles.mensagemErro}>{erro}</p>}
      {!carregando && !erro && <FilmeGrid filmes={filmes} onReload={carregarFilmes} />}
    </section>
  );
}
