export const fetchWordData = async(word) => {
    const responce = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);

    const data = await responce.json();
    if (!data || !data[0]) {
        throw new Error("Слово не найдено");
    }

    const wordData = data[0]
    return {
        word: wordData.word,
        meaning: wordData.meanings[0].definitions[0].definition
    }
}