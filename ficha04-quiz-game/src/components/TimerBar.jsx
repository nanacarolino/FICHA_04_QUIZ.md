const QUESTION_TIME_LIMIT = 15;

/**
 * Propósito: este componente tem a responsabilidade exclusiva de traduzir o tempo numérico restante de uma pergunta numa barra de progresso visual fluida e dinâmica, melhorando a experiência de jogo do utilizador.
 * Produz/Devolve: um bloco de UI que exibe os segundos em formato de texto e renderiza um contentor gráfico cuja largura interna encolhe de forma proporcional com base no tempo remanescente.
 * @param {object} props - propriedades recebidas pelo componente para desenhar a barra de contagem decrescente.
 * @param {number} props.timeLeft - o número de segundos que restam para responder à pergunta, usado diretamente no texto e no cálculo da largura da barra.
 * @returns {JSX.Element} uma estrutura JSX composta por indicadores textuais e uma barra interna manipulada por estilos inline dinâmicos.
 */
function TimerBar({ timeLeft }) {
    // Converte segundos restantes em percentagem para controlar a largura da barra.
    // O cálculo fica no componente porque é uma representação visual direta do timeLeft.
    const percentage = (timeLeft / QUESTION_TIME_LIMIT) * 100;

    return (
        <div className="timer">
            <p>Tempo restante: {timeLeft}s</p>
            <div className="timer-bar">
                {/*
                  Este é um caso aceitável de estilo inline:
                  a largura depende de um valor dinâmico calculado em React.
                  As restantes regras visuais continuam no CSS para manter responsabilidades separadas.
                */}
                <div
                    className="timer-bar__fill"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}

export default TimerBar;