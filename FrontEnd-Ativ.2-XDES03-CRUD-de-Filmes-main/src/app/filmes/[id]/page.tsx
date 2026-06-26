"use client";

import FilmeForm from "@/componentes/FilmeForm/FilmeForm";
import { getFilme } from "@/services/filme.services";
import { Filme } from "@/tipos/filme";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditarFilmePage() {
  const params = useParams();
  const router = useRouter();
  const [filme, setFilme] = useState<Filme | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarFilme() {
      try {
        const idParam = params.id;
        const id = Array.isArray(idParam) ? idParam[0] : idParam;
        if (!id) {
          router.push("/");
          return;
        }
        const dados = await getFilme(id);
        setFilme(dados);
      } catch (error) {
        setErro(error instanceof Error ? error.message : "Erro ao carregar filme");
      } finally {
        setCarregando(false);
      }
    }

    carregarFilme();
  }, [params.id, router]);

  if (carregando) return <p>Carregando filme...</p>;
  if (erro) return <p>{erro}</p>;
  if (!filme) return <p>Filme não encontrado.</p>;
  return <FilmeForm filme={filme} />;
}
