/**
 * Propósito: este componente encarrega-se de apresentar de forma clara e isolada o resumo final da prestação do utilizador após a conclusão de todas as perguntas, agindo apenas como uma vista de leitura que consome dados.
 * Produz/Devolve: um painel final com uma saudação dinâmica (baseada no sucesso do objetivo), a identificação do jogador, as métricas de respostas certas, a pontuação acumulada e um botão para reiniciar a sessão de jogo.
 * @param {object} props - propriedades com os dados processados e as ações que são passadas de cima pelo componente App.
 * @param {string} props.playerName - nome limpo do jogador que serve para personalizar e contextualizar a mensagem no ecrã de resultados.
 * @param {object} props.stats - objeto de estatísticas gerado pelo useMemo do pai, contendo o total de acertos, pontuação, percentagem de sucesso e o boolean de vitória.
 * @param {() => void} props.onReset - função callback que reverte o estado global do jogo para "idle" a fim de permitir uma nova partida.
 * @returns {JSX.Element} uma estrutura em formato JSX com a ficha de desempenho e as ações de recomeço do quiz.
 */
function ResultScreen({ playerName, stats, onReset }) {
    return (
        <section className="quiz-card">
            {/* A frase depende de stats.victory, calculado no App com useMemo.
                O ResultScreen só apresenta dados; não recalcula a regra de sucesso. */}
            <h2>{stats.victory ? "Objetivo atingido!" : "Tenta novamente!"}</h2>
            <p>Jogador: {playerName}</p>
            <p>Pontuação: {stats.score}</p>
            <p>
                Certas: {stats.correctAnswers} de {stats.totalQuestions}
            </p>
            <p>Percentagem: {stats.percentage}%</p>

            <button type="button" className="button-primary" onClick={onReset}>
                Voltar ao início
            </button>
        </section>
    );
}

export default ResultScreen;