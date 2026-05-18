/**
 * Propósito: serve para isolar a interface de falhas da aplicação, permitindo que o utilizador recupere de um erro no carregamento da API ao oferecer caminhos alternativos sem bloquear a experiência de jogo.
 * Produz/Devolve: um painel visual estilizado que exibe dinamicamente o texto do erro capturado e disponibiliza dois botões de ação para alterar o fluxo de execução.
 * @param {object} props - objeto que agrupa os dados textuais do erro e os mecanismos de controlo de estado cedidos pelo pai.
 * @param {string} props.message - texto descritivo que detalha o motivo exato pelo qual a ligação à API falhou.
 * @param {() => void} props.onUseLocalQuestions - callback executado quando o jogador opta por ignorar a API e ativar o banco de dados interno de perguntas.
 * @param {() => void} props.onReset - callback que despoleta o regresso seguro ao menu inicial de configuração da app.
 * @returns {JSX.Element} um elemento de secção reativo estruturado com mensagens informativas e botões de recuperação.
 */
function ErrorState({ message, onUseLocalQuestions, onReset }) {
    return (
        <section className="quiz-card">
            <h2>Não foi possível começar o jogo</h2>

            {/* A mensagem vem do App, porque o erro nasce no pedido à API.
                O componente de erro não deve inventar a causa da falha. */}
            <p className="error-text">{message}</p>
            <p className="muted">
                Podes voltar ao início ou continuar com as perguntas locais da
                ficha.
            </p>

            {/*
              O filho não decide como recuperar do erro.
              Apenas chama os callbacks recebidos do pai.
              Assim, a recuperação continua centralizada no App.
            */}
            <div className="button-row">
                <button
                    type="button"
                    className="button-primary"
                    onClick={onUseLocalQuestions}
                >
                    Usar perguntas locais
                </button>

                <button
                    type="button"
                    className="button-secondary"
                    onClick={onReset}
                >
                    Voltar ao início
                </button>
            </div>
        </section>
    );
}

export default ErrorState;