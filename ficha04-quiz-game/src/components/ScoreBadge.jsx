/**
 * Propósito: apresentar a pontuação final do utilizador num formato destacado e visualmente isolado.
 * Produz/Devolve: um elemento de marcação de texto (span) estilizado com a pontuação.
 * @param {object} props - propriedades do componente.
 * @param {number} props.score - a pontuação numérica obtida pelo jogador.
 * @returns {JSX.Element} um badge visual contendo a pontuação.
 */
function ScoreBadge({ score }) {
    return <span className="score-badge" style={{ fontWeight: "bold", padding: "0.2rem 0.5rem", background: "#e0e0e0", borderRadius: "4px" }}>{score} pts</span>;
}

export default ScoreBadge;