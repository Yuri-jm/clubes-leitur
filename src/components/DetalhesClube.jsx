import { useParams, Link, NavLink, Outlet } from "react-router-dom";
import { useClubes } from "../context/ClubesContext";
import DescricaoClubeExpandivel from "./DescricaoClubeExpandivel";

export default function DetalhesClube() {
  const { id } = useParams();
  const { clubes, carregando } = useClubes();

  if (carregando) {
    return <p>Carregando detalhes do clube...</p>;
  }

  const clube = clubes.find((c) => c.id === id);

  if (!clube) {
    return (
      <div className="detalhes-container">
        <p>Clube não encontrado.</p>
        <Link className="link-acao" to="/">Voltar para a lista</Link>
      </div>
    );
  }

  return (
    <div className="detalhes-container">

      <h1 className="detalhes-titulo">{clube.nome}</h1>

      <h2 className="subtitulo">Descrição</h2>
      <DescricaoClubeExpandivel descricao={clube.descricao} />

      <div className="info-linha"><strong>Categoria:</strong> {clube.categoria}</div>
      <div className="info-linha"><strong>Status:</strong> {clube.status}</div>
      <div className="info-linha"><strong>Local:</strong> {clube.local}</div>
      <div className="info-linha"><strong>Horário:</strong> {clube.horario}</div>
      <div className="info-linha"><strong>Dias de encontro:</strong> {clube.diasEncontro.join(", ")}</div>
      <div className="info-linha"><strong>Coordenador:</strong> {clube.coordenador}</div>
      <div className="info-linha"><strong>Membros ativos:</strong> {clube.membrosAtivos}</div>

      {clube.livroAtual && (
        <div className="info-linha">
          <strong>Livro atual:</strong> {clube.livroAtual.titulo}
          {clube.livroAtual.autor && ` – ${clube.livroAtual.autor}`}
        </div>
      )}

      <nav className="nav-detalhes">
        

        <NavLink to={`/clube/${clube.id}/sessoes`}>
          Sessões de leitura
        </NavLink>
      </nav>

      <Link className="link-acao" to="/">Voltar para a lista</Link>

      <Outlet />
    </div>
  );
}
