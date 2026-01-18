const { useState, useEffect } = React;

function App() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);
    const [answered, setAnswered] = useState(false);
    const [quizComplete, setQuizComplete] = useState(false);

    const currentQ = questions3[currentQuestion];
    const progress = ((currentQuestion + 1) / questions3.length) * 100;

    const handleAnswer = (answerIndex) => {
        if (answered) return;

        setSelectedAnswer(answerIndex);
        setAnswered(true);

        if (answerIndex === currentQ.correct) {
            setScore(prev => prev + 1);
        }
    };

    const handleNext = () => {
        if (currentQuestion < questions3.length - 1) {
            setCurrentQuestion(prev => prev + 1);
            setSelectedAnswer(null);
            setAnswered(false);
        } else {
            setQuizComplete(true);
        }
    };

    const handleRestart = () => {
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setAnswered(false);
        setScore(0);
        setQuizComplete(false);
    };

    const getOptionStyle = (index) => {
        if (!answered) {
            return selectedAnswer === index
                ? 'bg-blue-600 border-blue-400 text-white'
                : 'bg-white/10 border-white/20 text-white hover:bg-white/20';
        }

        if (index === currentQ.correct) {
            return 'bg-green-600 border-green-400 text-white';
        }

        if (selectedAnswer === index && index !== currentQ.correct) {
            return 'bg-red-600 border-red-400 text-white';
        }

        return 'bg-white/5 border-white/10 text-white/50';
    };

    if (quizComplete) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 max-w-lg w-full border border-white/20 shadow-2xl">
                    <div className="text-center">
                        <div className="text-6xl mb-6">🎉</div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            จบเกมแล้ว!
                        </h1>
                        <div className="bg-white/10 rounded-2xl p-6 mb-6">
                            <p className="text-xl text-white/80 mb-2">คะแนนของคุณ</p>
                            <p className="text-5xl font-bold text-white">
                                {score} / {questions3.length}
                            </p>
                            <p className="text-lg text-white/60 mt-2">
                                ({Math.round((score / questions3.length) * 100)}%)
                            </p>
                        </div>
                        <button
                            onClick={handleRestart}
                            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-4 px-8 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                        >
                            เล่นใหม่อีกครั้ง
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 py-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 md:p-10 max-w-3xl w-full border border-white/20 shadow-2xl">
                <div className="mb-6">
                    <div className="flex flex-wrap justify-center gap-2 mb-4">
                        <a href="index.html" className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white text-sm font-medium transition-all">
                            ควิซ 1
                        </a>
                        <a href="index2.html" className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white text-sm font-medium transition-all">
                            ควิซ 2
                        </a>
                        <a href="index3.html" className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white text-sm font-medium transition-all">
                            ควิซ 3
                        </a>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-white/80 font-medium">
                            ข้อที่ {currentQuestion + 1} / {questions3.length}
                        </span>
                        <span className="text-white/80 font-medium">
                            คะแนน: {score}
                        </span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                        <div
                            className="bg-gradient-to-r from-pink-500 to-purple-600 h-full rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>

                <div className="mb-8">
                    <h2 className="text-xl md:text-2xl font-semibold text-white leading-relaxed">
                        {currentQ.question}
                    </h2>
                </div>

                <div className="space-y-3 mb-8">
                    {currentQ.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswer(index)}
                            disabled={answered}
                            className={`w-full p-4 md:p-5 rounded-xl border-2 text-left transition-all duration-300 transform ${answered ? '' : 'hover:scale-[1.02] active:scale-[0.98]'
                                } ${getOptionStyle(index)}`}
                        >
                            <div className="flex items-start gap-3">
                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
                                    {String.fromCharCode(65 + index)}
                                </span>
                                <span className="flex-1 pt-0.5 text-base md:text-lg">
                                    {option}
                                </span>
                            </div>
                        </button>
                    ))}
                </div>

                {answered && (
                    <div className="space-y-4">
                        {selectedAnswer !== currentQ.correct && (
                            <div className="bg-green-500/20 border border-green-500/50 rounded-xl p-4">
                                <p className="text-green-300 font-medium flex items-center gap-2">
                                    <span className="text-xl">✓</span>
                                    คำตอบที่ถูกต้อง: {String.fromCharCode(65 + currentQ.correct)}. {currentQ.options[currentQ.correct]}
                                </p>
                            </div>
                        )}

                        <button
                            onClick={handleNext}
                            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-4 px-8 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                        >
                            {currentQuestion < questions3.length - 1 ? 'ข้อถัดไป →' : 'ดูผลลัพธ์'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
