import React, {useState} from 'react';

const WordCard = () => {
    const [word, setWord] = useState('');
    const [meaning, setMeaning] = useState('');
    const [loading, setLoading] = useState(false);
    const [showTranslation, setShowTranslation] = useState(false);
    const [inputValue, setInputValue] = useState('');

    const words = ['hello', 'world', 'cat', 'music', 'code']

    const loadWord = async () => {
        const randomWord = words[Math.floor(Math.random() * words.length)];

        setLoading(true);
        setShowTranslation(true);

        try {

            const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${randomWord}`)

            const data = await response.json();

            const WordData = data[0]
            const meaningWord = WordData.meanings[0].definitions[0].definition;
            console.log(meaning)

            setWord(WordData.word);
            setMeaning(meaningWord)
        } catch (error) {
            alert("Ошибка загрузки слова: " + error.message);
        } finally {
            setLoading(false);
        }
    }

    const loadWords = async () => {
        const inputWorld = inputValue.toLowerCase();

        try {
            const responses = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${inputWorld}`)
            const data = await responses.json()

            const WordData = data[0]
            const meaning = WordData.meanings[0].definitions[0].definition;

            setMeaning(meaning)
            setWord(WordData.word);
            setInputValue('')

            console.log(meaning)
        } catch (error) {
            alert("Слово не найдено");
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="bg-[#b56576]/80 p-8 rounded-xl shadow-2xl max-w-md mx-auto text-center mt-10">
            {/* Заголовок */}
            <h2 className='text-2xl font-bold text-[#eaac8b]'>
                {loading ? "Loading..." : word || "CLick on the button"}
            </h2>
            {/* Перевод типо */}
            {showTranslation &&
                <p className="text-lg text-[#eaac8b]">{meaning}</p>}

            {/* Кнопки */}
            <div className="mt-6 space-y-3">
                <button
                    onClick={() => setShowTranslation(!showTranslation)}
                    disabled={!word}
                    className="w-full bg-[#355070] border-2 border-[#240046] text-white py-2 rounded-md hover:bg-[#e56b6f] disabled:opacity-50"
                >
                    {showTranslation ? "Hide meaning" : "Show meaning"}
                </button>
                <button
                    onClick={loadWord}
                    disabled={loading}
                    className="w-full bg-[#355070] text-white border-2 border-[#240046] py-2 rounded-md hover:bg-[#e56b6f] disabled:opacity-50"
                >
                    {loading ? "Load word..." : "Next word"}
                </button>
            </div>
            <input type="text"
                   value={inputValue}
                   onChange={e => setInputValue(e.target.value)}
            placeholder="Enter word here"
            className="w-full text-[#240046] font-medium py-2 rounded-md bg-[#eaac8b] mt-4 px-4 border-2 active:outline-none focus:outline-none"
            />
            <button
            className="bg-[#355070] mt-4 px-10 py-2 rounded-md hover:bg-[#e56b6f] text-white font-medium border-2 border-[#240046]"
            onClick={loadWords}
            >
                Find
            </button>
        </div>
    );
};

export default WordCard;