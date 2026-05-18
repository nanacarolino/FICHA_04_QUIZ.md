const MYMEMORY_API_URL = "https://api.mymemory.translated.net/get";
const SOURCE_LANGUAGE = "en";
const TARGET_LANGUAGE = "pt-PT";

/**
 * Propósito: envia uma string de texto individual para a API MyMemory para efetuar a sua tradução do inglês para o português de Portugal (pt-PT).
 * Produz/Devolve: o texto traduzido pela API ou, em caso de falha na resposta ou ausência de dados, devolve o próprio texto original em inglês como salvaguarda.
 * @param {string} text - o bloco de texto (enunciado ou resposta) em inglês que necessita de ser submetido para tradução.
 * @param {AbortSignal} signal - mecanismo de controlo usado para interromper o pedido HTTP assíncrono caso o utilizador cancele ou reinicie o jogo.
 * @returns {Promise<string>} uma Promise que resolve com a string traduzida para português ou com o texto original em inglês em caso de erro.
 */
async function translateTextToPortuguese(text, signal) {
    // Proteção simples: se o texto estiver vazio, não vale a pena chamar a API.
    // Evita pedidos inúteis e reduz o risco de atingir limites gratuitos.
    if (!text.trim()) return text;

    // A MyMemory usa query string, por isso URLSearchParams ajuda a codificar o texto.
    // Isto é importante porque perguntas podem ter espaços, símbolos e pontuação.
    const params = new URLSearchParams({
        q: text,
        langpair: `${SOURCE_LANGUAGE}|${TARGET_LANGUAGE}`,
    });

    // Cada tradução é um pedido GET.
    // O signal segue junto para permitir cancelar traduções pendentes se o jogo mudar.
    const response = await fetch(`${MYMEMORY_API_URL}?${params}`, { signal });

    if (!response.ok) {
        throw new Error("Não foi possível traduzir o texto.");
    }

    const data = await response.json();

    // responseData.translatedText é o campo principal usado pela API.
    // Se ele não existir, devolvemos o texto original como fallback local.
    // O objetivo é melhorar a experiência, não impedir o jogo por causa da tradução.
    return data.responseData?.translatedText || text;
}

/**
 * Propósito: isola e agrupa todos os campos textuais de uma única pergunta para realizar a sua tradução paralela através do Promise.all.
 * Produz/Devolve: um novo objeto de pergunta com exatamente a mesma estrutura interna do formato da app, mas com os seus textos já convertidos para português.
 * @param {object} question - o objeto de pergunta normalizado contendo as strings originais em inglês.
 * @param {AbortSignal} signal - sinalizador de aborto propagado para cancelar as múltiplas requisições paralelas associadas a esta pergunta.
 * @returns {Promise<object>} uma Promise que resolve num objeto contendo a pergunta e as opções traduzidas, ou o objeto original se ocorrer uma falha na API.
 */
export async function translateQuestionToPortuguese(question, signal) {
    try {
        // Juntamos todos os textos da pergunta numa lista.
        // Traduzir pergunta e respostas em conjunto mantém o formato interno fácil de reconstruir.
        const textsToTranslate = [
            question.question,
            question.correctAnswer,
            ...question.incorrectAnswers,
        ];

        // Traduzimos os textos da mesma pergunta em paralelo.
        // Isto torna cada pergunta mais rápida do que traduzir pergunta, certa e erradas uma a uma.
        const translatedTexts = await Promise.all(
            textsToTranslate.map((text) =>
                translateTextToPortuguese(text, signal),
            ),
        );

        const [
            translatedQuestion,
            translatedCorrectAnswer,
            ...translatedIncorrectAnswers
        ] = translatedTexts;

        return {
            ...question,
            question: translatedQuestion,
            correctAnswer: translatedCorrectAnswer,
            incorrectAnswers: translatedIncorrectAnswers,
        };
    } catch (error) {
        // AbortError deve continuar a subir para o useEffect cancelar corretamente.
        // Se engolíssemos este erro, a app poderia tratar um cancelamento como tradução falhada normal.
        if (error.name === "AbortError") throw error;

        // Se a tradução falhar, mantemos a pergunta original em inglês.
        // Este fallback preserva o jogo mesmo quando a segunda API está indisponível.
        return question;
    }
}

/**
 * Propósito: percorre de forma sequencial a lista completa de perguntas obtidas para traduzi-las uma a uma, minimizando a sobrecarga de pedidos simultâneos à API gratuita de tradução.
 * Produz/Devolve: um array final contendo todas as perguntas processadas e traduzidas de forma segura para consumo na interface da aplicação.
 * @param {object[]} questions - o array de objetos com todas as perguntas normalizadas em inglês capturadas da Open Trivia DB.
 * @param {AbortSignal} signal - o token de cancelamento que percorre o ciclo para interromper de imediato as operações caso o estado do jogo mude.
 * @returns {Promise<object[]>} uma Promise que devolve a lista de perguntas modificadas para português, mantendo a estabilidade do quiz.
 */
export async function translateQuestionsToPortuguese(questions, signal) {
    const translatedQuestions = [];

    // Usamos ciclo sequencial para ser mais simpático com a API gratuita.
    // Dentro de cada pergunta, os 5 textos continuam a ser traduzidos em paralelo.
    // É um compromisso: menos pressão sobre a API, mas ainda com alguma velocidade por pergunta.
    for (const question of questions) {
        const translatedQuestion = await translateQuestionToPortuguese(
            question,
            signal,
        );

        translatedQuestions.push(translatedQuestion);
    }

    return translatedQuestions;
}