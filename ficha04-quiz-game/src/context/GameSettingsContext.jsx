/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from "react";

const GameSettingsContext = createContext(null);

/**
 * Propósito: serve para centralizar e injetar os estados de configuração globais da aplicação (nome, dificuldade e tema visual), disponibilizando-os para toda a árvore de componentes sem a necessidade de fazer prop drilling.
 * Produz/Devolve: um componente de embrulho (Wrapper) do Context que propaga o objeto de valores memorizado (useMemo) para todos os elementos que forem renderizados no seu interior.
 * @param {object} props - objeto de propriedades padrão que o componente recebe.
 * @param {React.ReactNode} props.children - os componentes filhos e sub-árvores que vão ser encapsulados por este Provider e que ganham permissão para consumir o contexto.
 * @returns {JSX.Element} o elemento Provider nativo do React configurado com o value reativo e injetando os filhos lá dentro.
 */
export function GameSettingsProvider({ children }) {
    // Estes estados deixam de viver no App porque são preferências globais.
    // Vários componentes podem precisar deles, mesmo que não estejam numa relação direta de pai/filho.
    // Context evita passar estas preferências por componentes intermédios que não as usam.
    const [playerName, setPlayerName] = useState("");
    const [difficulty, setDifficulty] = useState("easy");
    const [theme, setTheme] = useState("light");

    const value = useMemo(() => {
        // Este objeto agrupa as preferências globais e as funções que as alteram.
        // Por isso deve conter apenas dados realmente globais e não ações específicas de um componente.
        return {
            playerName,
            setPlayerName,
            difficulty,
            setDifficulty,
            theme,
            toggleTheme: () => {
                // Atualização funcional para depender sempre do tema atual mais recente.
                // Isto é mais seguro do que calcular o próximo tema a partir de uma variável possivelmente antiga.
                setTheme((currentTheme) =>
                    currentTheme === "light" ? "dark" : "light",
                );
            },
        };
        // O objeto só é recriado quando alguma preferência muda.
        // Isto evita criar uma referência nova em todos os renders e reduz re-renders desnecessários dos consumidores.
    }, [playerName, difficulty, theme]);

    return (
        <GameSettingsContext.Provider value={value}>
            {children}
        </GameSettingsContext.Provider>
    );
}

/**
 * Propósito: para abstrair e simplificar o consumo do GameSettingsContext, integrando uma validação de segurança que impede falhas silenciosas caso o hook seja invocado por engano fora do Provider correspondente.
 * Produz/Devolve: o objeto de contexto atualizado com os dados e as respetivas funções de mutação do estado global.
 * @returns {object} um objeto contendo playerName, setPlayerName, difficulty, setDifficulty, theme e a função toggleTheme para manipulação direta da app.
 */
export function useGameSettings() {
    // useContext lê o valor mais próximo fornecido pelo Provider.
    // Se houver vários Providers, React usa o mais próximo na árvore de componentes.
    const context = useContext(GameSettingsContext);

    if (!context) {
        // Erro intencional: ajuda a detetar uso do hook fora do Provider.
        // Falhar cedo com uma mensagem clara é melhor do que devolver undefined e causar erros confusos mais tarde.
        throw new Error(
            "useGameSettings deve ser usado dentro de GameSettingsProvider.",
        );
    }

    return context;
}