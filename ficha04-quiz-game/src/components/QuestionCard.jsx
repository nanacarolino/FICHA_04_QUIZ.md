import TimerBar from "./TimerBar.jsx";

/**
 * Propósito: lida exclusivamente com a apresentação isolada de uma pergunta ativa do quiz, renderizando os botões das opções e reagindo à descida do relógio para estruturar a fase interativa do jogo.
 * Produz/Devolve: uma interface com o progresso numerado do quiz, uma barra de progresso temporal, o enunciado do desafio, uma grelha de quatro opções de escolha múltipla e um botão de transição forçada em caso de timeout.
 * @param {object} props - conjunto imutável de propriedades e funções controladas que o componente recebe do App para gerir a interação.
 * @param {object} props.question - objeto que contém a estrutura de dados da pergunta que está ativa no momento.
 * @param {string[]} props.answers - lista contendo todas as opções de resposta já baralhadas de forma imutável pelo componente pai para evitar reordenações indesejadas a cada segundo.
 * @param {number} props.questionNumber - o número sequencial ordinal da pergunta que o utilizador está a responder.
 * @param {number} props.totalQuestions - a quantidade máxima de perguntas que compõem a sessão de jogo atual.
 * @param {number} props.timeLeft - o número de segundos que ainda restam antes do bloqueio definitivo dos botões de resposta.
 * @param {(answer: string) => void} props.onAnswer - função callback que envia a string correspondente à opção clicada pelo jogador de volta para a lógica do App.
 * @param {() => void} props.onTimeout - função de notificação que avisa o pai de que o temporizador bateu no zero e que o progresso deve ser penalizado.
 * @returns {JSX.Element} um bloco de cartões complexo que renderiza o estado interativo ou o estado de tempo esgotado de uma pergunta.
 */
function QuestionCard({
    // Dados da pergunta atual.
    // Estes valores são apenas lidos; o QuestionCard não altera a pergunta.
    question,
    answers,
    questionNumber,
    totalQuestions,

    // Estado visual/controlado pelo pai.
    // timeLeft decide se os botões ainda estão ativos e que feedback aparece.
    timeLeft,

    // Callbacks para comunicar ações ao pai.
    // O componente não sabe calcular pontuação; apenas informa o que aconteceu.
    onAnswer,
    onTimeout,
}) {
    return (
        <section className="quiz-card">
            <p>
                Pergunta {questionNumber} de {totalQuestions}
            </p>

            <TimerBar timeLeft={timeLeft} />

            <h2>{question.question}</h2>

            <div className="answer-grid">
                {answers.map((answer) => (
                    /*
                      Cada resposta gera um botão independente.
                      O clique envia a resposta escolhida para o App.
                      A key usa o texto da resposta porque, nesta pergunta, cada opção deve ser única.
                    */
                    <button
                        key={answer}
                        type="button"
                        className="answer-button"
                        onClick={() => onAnswer(answer)}
                        disabled={timeLeft === 0}
                    >
                        {answer}
                    </button>
                ))}
            </div>

            {timeLeft === 0 && (
                // Este bloco só aparece quando já não é possível responder.
                // Separar este estado visual evita cliques tardios depois do tempo terminar.
                <div className="button-row">
                    <p className="error-text">Tempo esgotado.</p>
                    {/*
                      O pai decide como tratar uma pergunta sem resposta.
                      Aqui apenas comunicamos que o tempo acabou.
                      Isto mantém a regra de pontuação concentrada no App.
                    */}
                    <button
                        type="button"
                        className="button-secondary"
                        onClick={onTimeout}
                    >
                        Avançar
                    </button>
                </div>
            )}
        </section>
    );
}

export default QuestionCard;