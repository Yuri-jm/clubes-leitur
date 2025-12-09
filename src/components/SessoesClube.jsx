import { useParams } from "react-router-dom";
import { useClubes } from "../context/ClubesContext";

export default function SessoesClube() {
  const { id } = useParams();
  const { clubes, carregando } = useClubes();

  if (carregando) {
    return <p>Carregando sessões...</p>;
  }

  const clube = clubes.find((c) => c.id === id);

  if (!clube) {
    return <p>Clube não encontrado.</p>;
  }

  if (!clube.sessoes || clube.sessoes.length === 0) {
    return <p>Este clube ainda não possui sessões cadastradas.</p>;
  }

  return (
    <div>
      <h2>Sessões de Leitura</h2>
      <ul>
        {clube.sessoes.map((sessao) => (
          <li key={sessao.id}>
            <p>
              <strong>Data:</strong>{" "}
              {new Date(sessao.data).toLocaleString()}
            </p>
            <p>
              <strong>Livro discutido:</strong> {sessao.livroDiscutido}
            </p>
            <p>
              <strong>Participantes:</strong> {sessao.participantes}
            </p>
            <p>
              <strong>Tópicos:</strong>{" "}
              {sessao.topicosAbordados.join(", ")}
            </p>
            <p>
              <strong>Ata:</strong> {sessao.ata}
            </p>
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}
