import { useState, useRef, useLayoutEffect } from "react";

export default function DescricaoClubeExpandivel({ descricao }) {
  const [expandido, setExpandido] = useState(false);
  const [altura, setAltura] = useState(0);
  const conteudoRef = useRef(null);

  useLayoutEffect(() => {
    if (conteudoRef.current) {
      const alturaReal = conteudoRef.current.scrollHeight;
      setAltura(alturaReal);
    }
  }, [descricao]);

  const alturaVisivel = expandido ? altura : 60;

  return (
    <div>
      <div
        style={{
          height: alturaVisivel,
          overflow: "hidden",
          transition: "height 0.3s ease",
          border: "1px solid #ccc",
          padding: "8px",
          borderRadius: "4px",
          boxSizing: "border-box",
        }}
      >
        <p ref={conteudoRef}>{descricao}</p>
      </div>

      <button
        type="button"
        onClick={() => setExpandido((prev) => !prev)}
        style={{ marginTop: "8px" }}
      >
        {expandido ? "Mostrar mais" : "Mostrar menos"}
      </button>
    </div>
  );
}
