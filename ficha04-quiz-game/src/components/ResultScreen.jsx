import ScoreBadge from "./ScoreBadge.jsx";

/**
 * Propósito: este componente encarrega-se de apresentar de forma clara e isolada o resumo final da prestação do utilizador após a conclusão de todas as perguntas, exibindo a dificuldade e uma medalha de mérito.
 * Produz/Devolve: um painel final com uma saudação e medalha dinâmicas, identificação do jogador, pontuação via ScoreBadge, métricas de acerto e a dificuldade jogada.
 * @param {object} props - propriedades com os dados processados e as ações que são passadas de cima pelo componente App.
 * @param {string} props.playerName - nome limpo do jogador que serve para personalizar e contextualizar a mensagem.
 * @param {object} props.stats - objeto de estatísticas contendo o total de acertos, pontuação, percentagem e o boolean de vitória.
 * @param {string} props.difficulty - a dificuldade atual do jogo vinda do estado pai para apresentação.
 * @param {() => void} props.onReset - função callback que reverte o estado global do jogo para "idle".
 * @returns {JSX.Element} uma estrutura em formato JSX com a ficha de desempenho e as ações de recomeço do quiz.
 */
function ResultScreen({ playerName, stats, difficulty, onReset }) {
    // medalha conforme a percentagem final
    let medal = "🥉";
    if (stats.percentage >= 80) {
        medal = "🥇";
    } else if (stats.percentage >= 60) {
        medal = "🥈";
    }

    // mapeamento simples para mostrar a dificuldade em português
    const difficultyLabels = {
        easy: "Fácil",
        medium: "Média",
        hard: "Difícil",
    };

    return (
        <section className="quiz-card">
            <h2>
                {stats.victory ? "Objetivo atingido!" : "Tenta novamente!"} {medal}
            </h2>
            <p>Jogador: {playerName}</p>
            
            {/* uso do componente ScoreBadge */}
            <p>
                Pontuação: <ScoreBadge score={stats.score} />
            </p>
            
            <p>
                Certas: {stats.correctAnswers} de {stats.totalQuestions}
            </p>
            <p>Percentagem: {stats.percentage}%</p>
            
            {/* mostrar a dificuldade no ecrã final */}
            <p>Dificuldade: <strong>{difficultyLabels[difficulty] || difficulty}</strong></p>

            <button type="button" className="button-primary" onClick={onReset}>
                Voltar ao início
            </button>
        </section>
    );
}

export default ResultScreen;