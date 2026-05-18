/**
 * Propósito: tem como objetivo fornecer um feedback visual imediato ao jogador enquanto a aplicação aguarda a resposta assíncrona da Open Trivia DB e processa as respetivas traduções em background.
 * Produz/Devolve: um ecrã de espera simples com títulos e parágrafos informativos que contextualizam a lentidão natural decorrente do uso combinado de duas APIs externas.
 * @returns {JSX.Element} uma estrutura JSX minimalista contendo as mensagens textuais de carregamento a serem inseridas na shell principal.
 */
function LoadingState() {
    return (
        <section className="quiz-card">
            <h2>A preparar perguntas...</h2>
            <p className="muted">
                A carregar perguntas e a tentar traduzir para português.
            </p>
        </section>
    );
}

export default LoadingState;