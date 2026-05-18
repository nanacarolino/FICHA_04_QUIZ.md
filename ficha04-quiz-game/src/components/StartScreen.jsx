/**
 * Propósito: atua como a interface inicial de configuração, reunindo os controlos de formulário para capturar a identidade do jogador e a dificuldade pretendida antes de efetuar o arranque oficial do jogo.
 * Produz/Devolve: um cartão de configuração com inputs de texto controlados, um menu select para a dificuldade, alertas visuais em caso de falha na validação e um botão de ação para submissão do formulário.
 * @param {object} props - objeto imutável que centraliza os valores dos estados e as respetivas funções de mutação delegadas pelo pai.
 * @param {string} props.playerName - o estado textual atual com o nome do utilizador para preenchimento controlado do input.
 * @param {(name: string) => void} props.onPlayerNameChange - callback acionado a cada tecla premida pelo utilizador para propagar o novo nome para o estado do pai.
 * @param {string} props.difficulty - a dificuldade atualmente ativa no estado para refletir a opção correta na tag select.
 * @param {(difficulty: string) => void} props.onDifficultyChange - callback invocado na alteração do select para atualizar a dificuldade na raiz da aplicação.
 * @param {boolean} props.canStartGame - expressão lógica que dita se os critérios mínimos de preenchimento foram atingidos para habilitar a interface.
 * @param {() => void} props.onStartGame - função executada pelo clique do utilizador que dá o sinal de arranque e despoleta o fluxo assíncrono no App.
 * @returns {JSX.Element} elementos HTML em formato JSX que dão forma ao ecrã de boas-vindas e parametrização do jogo.
 */
function StartScreen({
    // Valores controlados pelo componente pai.
    // O StartScreen não guarda estado próprio para estes campos; apenas mostra e comunica alterações.
    playerName,
    onPlayerNameChange,
    difficulty,
    onDifficultyChange,

    // Validação também vem do pai, porque depende da regra da app.
    // Isto evita duplicar a mesma regra em dois componentes diferentes.
    canStartGame,

    // Callback chamado quando o jogador tenta começar.
    // O filho não muda gameStatus diretamente; pede ao App para decidir.
    onStartGame,
}) {
    return (
        <section className="quiz-card">
            <h2>Preparar jogo</h2>

            <label className="form-row">
                Nome do jogador
                {/*
                  O filho mostra o valor recebido por props e usa o callback
                  para pedir ao pai que atualize o state.
                  Isto é o fluxo normal do React: dados descem, ações sobem.
                */}
                <input
                    type="text"
                    value={playerName}
                    onChange={(event) => onPlayerNameChange(event.target.value)}
                    placeholder="Ex.: Ana"
                />
            </label>

            <label className="form-row">
                Dificuldade
                {/*
                  Mesma ideia do input: valor recebido por props,
                  atualização comunicada ao pai por callback.
                  O select não decide a dificuldade global sozinho.
                */}
                <select
                    value={difficulty}
                    onChange={(event) => onDifficultyChange(event.target.value)}
                >
                    <option value="easy">Fácil</option>
                    <option value="medium">Média</option>
                    <option value="hard">Difícil</option>
                </select>
            </label>

            {!canStartGame && (
                // A mensagem usa a validação calculada no pai.
                // Assim, o botão e o texto de erro obedecem exatamente à mesma condição.
                <p className="error-text">
                    Escreve pelo menos 2 caracteres no nome.
                </p>
            )}

            <div className="button-row">
                {/*
                  O clique sobe para o pai. O componente filho não decide
                  sozinho quando o jogo começa.
                  Esta separação deixa o componente reutilizável e fácil de testar.
                */}
                <button
                    type="button"
                    className="button-primary"
                    onClick={onStartGame}
                    disabled={!canStartGame}
                >
                    Começar jogo
                </button>
            </div>
        </section>
    );
}

export default StartScreen;