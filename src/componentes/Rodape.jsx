import { pessoa, ano } from "../dados";

function Rodape() {
  return (
    <footer className="rodape">
      <div className="container">
        <p>© {ano} {pessoa.nome} · {pessoa.cidade}</p>
      </div>
    </footer>
  );
}

export default Rodape;
