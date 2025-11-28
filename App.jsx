import React, { useState } from 'react';
import { Book, Smile, Award, Zap, ChevronRight, RefreshCw, Info, Heart, Star, Sparkles, Ghost, Moon, ExternalLink } from 'lucide-react';

// --- DATA LAYER ---

const QUIZ_DATA = [
  {
    id: 1,
    question: "Как наши предки — древние славяне — называли всех кукол одним словом?",
    options: [
      { text: "Тильда", isCorrect: false },
      { text: "Цацки", isCorrect: true },
      { text: "Трапиенс", isCorrect: false }
    ],
    explanation: "В старину «цаца» обозначало детские нехитрые игрушки, при добавлении суффикса -к- получилось уменьшительное слово «цацка»."
  },
  {
    id: 2,
    question: "В какой стране в восемнадцатом веке Праздник кукол стал государственным?",
    options: [
      { text: "Германия", isCorrect: false },
      { text: "Франция", isCorrect: false },
      { text: "Япония", isCorrect: true }
    ],
    explanation: "В Японии отмечается Хинамацури (или «Праздник кукол»), который стал государственным в XVIII веке. Проходит 3 марта."
  },
  {
    id: 3,
    question: "Есть в мире кукла по имени Панвава («здоровый, полный ребенок»). Ее делают из глины. Такая кукла достигает полуметра в высоту, одета в кафтан, расписанный пионами, а в руках часто держит крупный персик. В какой стране «живет» Панвава?",
    options: [
      { text: "Индия", isCorrect: false },
      { text: "Китай", isCorrect: true },
      { text: "Тайланд", isCorrect: false }
    ],
    explanation: "Это китайская традиция. Пион и персик — символы благополучия и долголетия в Китае."
  },
  {
    id: 4,
    question: "Театр на воде – завораживающее зрелище.  Сценой служит водоем, а сами актеры, находясь по пояс в воде за плетеными бамбуковыми ширмами, управляют куклами-персонажами. В какой стране зародился и существует такой театр кукол?",
    options: [
      { text: "Италия", isCorrect: false },
      { text: "Корея", isCorrect: false },
      { text: "Вьетнам", isCorrect: true }
    ],
    explanation: "Зародился в XI веке в дельте Красной реки (Вьетнам). Придумали крестьяне, чтобы развлечься в сезон дождей."
  },
  {
    id: 5,
    question: "Первыми роботами были… куклы. Самой известной стал «Игрок на флейте». Эта кукла, выполненная в человеческий рост, действительно могла играть на флейте. В «программу» робота было заложено целых 12 мелодий! А в каком веке это произошло?",
    options: [
      { text: "19", isCorrect: false },
      { text: "18", isCorrect: true },
      { text: "20", isCorrect: false }
    ],
    explanation: "Кукла «Игрок на флейте» Жака Вокансона была изготовлена примерно в 1738 году (XVIII век)."
  },
  {
    id: 6,
    question: "«И в тот же миг, откуда ни возьмись, со всех сторон повалили к Жене игрушки. Первыми, конечно, прибежали куклы, громко хлопая глазами, и пища без передышки: «папа-мама», «папа-мама» (отрывок)",
    options: [
      { text: "Барби улыбается", author: "Людмила Петрушевская", isCorrect: false },
      { text: "Площадь картонных часов", author: "Леонид Яхнин", isCorrect: false },
      { text: "Цветик-семицветик", author: "Валентин Катаев", isCorrect: true }
    ],
    explanation: "Это классический момент из «Цветика-семицветика», когда Женя загадала, чтобы все игрушки мира были её."
  },
  {
    id: 7,
    question: "После школы Кайман работает в магазине фарфоровых кукол. Стоять за прилавком - не самое ее любимое занятие. Поэтому она придумывает себе развлечение - наблюдать за богачами и потешаться над ними. В один прекрасный день в магазин заходит Ксандер",
    options: [
      { text: "Ледяная Шарлотта", author: "Алекс Белл", isCorrect: false },
      { text: "Расстояние между нами", author: "Кейси Уэст", isCorrect: true },
      { text: "Кукла в примерочной", author: "Агата Кристи", isCorrect: false }
    ],
    explanation: "Романтическая история Кейси Уэст «Расстояние между нами»."
  },
  {
    id: 8,
    question: "Четыре подруги ночуют на заброшенном чердаке старинного дома и при свете свечей слушают историю о маленькой девочке с золотыми волосами, таинственном призраке, жестокой мести и разбитой фарфоровой кукле.",
    options: [
      { text: "Месть куклы", author: "Шэрон Саймон", isCorrect: false },
      { text: "Жозефина и её куклы", author: "Миссис Крэддок", isCorrect: false },
      { text: "Куклы на чердаке", author: "Анна Дубчак", isCorrect: true }
    ],
    explanation: "Книга Анны Дубчак «Куклы на чердаке»."
  },
  {
    id: 9,
    question: "Забравшись на территорию заброшенного детского лагеря, когда-то принадлежавшего фабрике игрушек, двое ребят не ожидали встретить там десятки старых кукол. Зато их появления кое-кто ждал.",
    options: [
      { text: "Мои друзья с планеты Игрушек", author: "Наталья Риттина", isCorrect: false },
      { text: "Пробуждение куклы", author: "Лена Обухова", isCorrect: true },
      { text: "Совет для куклы", author: "Наталья Щерба", isCorrect: false }
    ],
    explanation: "Мистический детектив Лены Обуховой «Пробуждение куклы»."
  },
  {
    id: 10,
    question: "Он искал особенную девочку — ту, которая не любит играть с куклами. А Флоранс всегда чувствовала себя особенной…",
    options: [
      { text: "Кукла крымского мага", author: "Мария Спасская", isCorrect: false },
      { text: "Кукла Маниту", author: "Гай Н. Смит", isCorrect: false },
      { text: "Комната кукол", author: "Майя Илиш", isCorrect: true }
    ],
    explanation: "Это сюжет книги Майи Илиш «Комната кукол»."
  },
  {
    id: 11,
    question: "В доме Крэнстонов произошел печальный инцидент: маленькая госпожа Гвендолен упала и сломала фарфоровую куклу Нину, которая была у неё в руке. Было решено отнести  ее кукольному мастеру, мистеру Пюклеру.",
    options: [
      { text: "Кукольник", author: "Родриго Кортес", isCorrect: false },
      { text: "Призрак куклы", author: "Фрэнсис Марион Кроуфорд", isCorrect: true },
      { text: "Кукла", author: "Александр Варго", isCorrect: false }
    ],
    explanation: "Классический рассказ Фрэнсиса Марион Кроуфорда «Призрак куклы»."
  },
  {
    id: 12,
    question: "Зак, Поппи и Элис дружат с самого детства. Они только и делают, что целыми днями воображают новые миры,полные чудес и приключений. Но однажды чудеса проникают в настоящую жизнь друзей.",
    options: [
      { text: "Орден желтого дятла", author: "Монтейру Лобату", isCorrect: false },
      { text: "Костяная кукла", author: "Холли Блэк", isCorrect: true },
      { text: "Дьявольские куклы мадам Мэндилип", author: "Абрахам Мэррит", isCorrect: false }
    ],
    explanation: "Книга Холли Блэк «Костяная кукла»."
  }
];

const BOOKS_LIST = [
  { 
    title: "Цветик-семицветик", 
    author: "Валентин Катаев", 
    color: "bg-red-500", 
    url: "https://spblib.ru/catalog/-/books/13110368-tsvetik-semitsvetik" 
  },
  { 
    title: "Расстояние между нами", 
    author: "Кейси Уэст", 
    color: "bg-blue-400", 
    url: "https://spblib.ru/catalog/-/books/11109535-the-distange-between-us" 
  },
  { 
    title: "Куклы на чердаке", 
    author: "Анна Дубчак", 
    color: "bg-purple-600", 
    url: "https://spblib.ru/catalog/-/books/10895172-kukly-na-cherdake" 
  },
  { 
    title: "Пробуждение куклы", 
    author: "Лена Обухова", 
    color: "bg-gray-700", 
    url: "https://spblib.ru/catalog/-/books/13072546-probuzhdeniye-kukly" 
  },
  { 
    title: "Костяная кукла", 
    author: "Холли Блэк", 
    color: "bg-emerald-600", 
    url: "https://spblib.ru/catalog/-/books/11036366-doll-bones" 
  },
  { 
    title: "Русские обережные куклы", 
    author: "Юлия Моргуновская", 
    color: "bg-amber-600", 
    url: "https://spblib.ru/catalog/-/books/11117559-russkiye-oberezhnyye-kukly" 
  },
  { 
    title: "Барби. История одной куклы", 
    author: "Адам Гвеллер", 
    color: "bg-pink-500", 
    url: "https://spblib.ru/catalog/-/books/13062465-barbi-istoriya-odnoy-kukly" 
  },
  { 
    title: "Куклы", 
    author: "Елена Артамонова", 
    color: "bg-indigo-500", 
    url: "https://spblib.ru/catalog/-/books/11132635-kukly" 
  }
];

const PREDICTIONS = [
  "Будь осторожна с желаниями, как Женя из книги «Цветик-семицветик» (Валентин Катаев).",
  "Тебя ждет тайна старого дома, совсем как в романе «Куклы на чердаке» (Анна Дубчак).",
  "Скоро ты откроешь в себе дар, подобно герою «Игрока на флейте» (Жак Вокансон).",
  "Иногда чудеса страшнее реальности, напоминает нам «Костяная кукла» (Холли Блэк).",
  "Любовь можно найти даже в магазине игрушек, как в книге «Расстояние между нами» (Кейси Уэст).",
  "Ты особенная, как Флоранс из «Комнаты кукол» (Майя Илиш)."
];

// --- COMPONENTS (SCALED UP & FONT STYLED) ---

const BookCard = ({ title, author, color, url }) => (
  <a 
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className={`relative group w-40 h-56 ${color} rounded-xl shadow-lg transform transition-all hover:-translate-y-2 hover:rotate-1 cursor-pointer flex flex-col justify-between p-4 no-underline`}
  >
    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity rounded-xl"></div>
    <div className="absolute top-2 right-2 text-white/40 group-hover:text-white/80 transition-colors">
       <ExternalLink size={16} />
    </div>
    <div className="h-full border-l-[3px] border-white/30 pl-3 flex flex-col justify-center mt-2">
      <h3 className="text-white font-bold text-sm leading-tight mb-2 drop-shadow-sm line-clamp-3 font-mazurka tracking-wide">{title}</h3>
      <p className="text-white/90 text-xs italic line-clamp-2 font-din">{author}</p>
    </div>
  </a>
);

const ResultBadge = ({ score, total }) => {
  let title = "Новичок";
  let color = "bg-gray-500";
  let icon = <Smile size={60} />;
  
  if (score > total * 0.5) { title = "Любитель"; color = "bg-blue-500"; icon = <Heart size={60} />; }
  if (score > total * 0.8) { title = "Мастер"; color = "bg-purple-500"; icon = <Star size={60} />; }
  if (score === total) { title = "Легенда"; color = "bg-yellow-500"; icon = <Award size={60} />; }

  return (
    <div className="flex items-center gap-6 bg-white p-6 rounded-3xl shadow-md border border-gray-100">
      <div className={`p-6 rounded-full ${color} text-white shadow-xl`}>
        {icon}
      </div>
      <div className="text-left">
        <h2 className="text-3xl font-bold text-gray-800 mb-1 font-mazurka">{title}</h2>
        <p className="text-xl text-gray-500 font-medium font-din">Счет: {score} / {total}</p>
      </div>
    </div>
  );
};

// --- PERSONALITY TEST COMPONENT ---
const DollPersonalityTest = () => {
  const [step, setStep] = useState('start');
  const [traits, setTraits] = useState({ mystic: 0, classic: 0, tech: 0 });

  const questions = [
    {
      id: 'q1',
      text: "Какой звук тебе ближе?",
      answers: [
        { text: "Шорох старых страниц", type: "mystic" },
        { text: "Тиканье часов", type: "tech" },
        { text: "Шелест шелкового платья", type: "classic" }
      ]
    },
    {
      id: 'q2',
      text: "Где бы ты спрятала секрет?",
      answers: [
        { text: "В музыкальной шкатулке", type: "classic" },
        { text: "На пыльном чердаке", type: "mystic" },
        { text: "В коде программы", type: "tech" }
      ]
    },
    {
      id: 'q3',
      text: "Твой идеальный спутник?",
      answers: [
        { text: "Молчаливый наблюдатель", type: "mystic" },
        { text: "Изобретатель", type: "tech" },
        { text: "Принц/Принцесса", type: "classic" }
      ]
    }
  ];

  const results = {
    mystic: { title: "Тряпичная Энн", desc: "Ты хранишь тайны и теплые воспоминания. Снаружи простая, но внутри — целый мир.", icon: <Ghost className="text-purple-500" size={50} /> },
    classic: { title: "Фарфоровая Леди", desc: "Изящество и традиции. Ты ценишь красоту, но можешь быть хрупкой, если тебя не беречь.", icon: <Sparkles className="text-pink-500" size={50} /> },
    tech: { title: "Механический Виртуоз", desc: "Ты сложнее, чем кажешься. Твой ум работает как идеальный механизм Вокансона.", icon: <Zap className="text-yellow-500" size={50} /> }
  };

  const handleAnswer = (type) => {
    const newTraits = { ...traits, [type]: traits[type] + 1 };
    setTraits(newTraits);
    
    if (step === 'start') setStep(0);
    else if (step === 2) {
      const maxTrait = Object.keys(newTraits).reduce((a, b) => newTraits[a] > newTraits[b] ? a : b);
      setStep('result:' + maxTrait);
    } else {
      setStep(step + 1);
    }
  };

  if (step === 'start') {
    return (
      <div 
        onClick={() => setStep(0)}
        className="h-full min-h-[350px] bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white cursor-pointer hover:scale-[1.02] transition-transform flex flex-col items-center justify-center text-center shadow-inner"
      >
        <Sparkles size={64} className="mb-6 text-yellow-300 animate-pulse" />
        <h3 className="text-3xl font-bold mb-3 font-mazurka">Бонус: Какая ты кукла?</h3>
        <p className="text-indigo-200 text-lg font-din">Пройди секретный тест</p>
      </div>
    );
  }

  if (typeof step === 'string' && step.startsWith('result:')) {
    const resultKey = step.split(':')[1];
    const result = results[resultKey];
    return (
      <div className="h-full min-h-[350px] bg-white border-[6px] border-indigo-100 rounded-3xl p-8 flex flex-col items-center justify-center text-center animate-fade-in">
        <div className="mb-6 bg-indigo-50 p-4 rounded-full">{result.icon}</div>
        <h3 className="text-3xl font-bold text-indigo-900 mb-3 font-mazurka">{result.title}</h3>
        <p className="text-gray-600 text-lg leading-relaxed font-din">{result.desc}</p>
        <button 
          onClick={() => { setStep('start'); setTraits({ mystic: 0, classic: 0, tech: 0 }); }}
          className="mt-6 text-sm text-indigo-500 uppercase font-bold tracking-widest hover:text-indigo-700 hover:underline font-din"
        >
          Переиграть
        </button>
      </div>
    );
  }

  const currentQ = questions[step];

  return (
    <div className="h-full min-h-[350px] bg-indigo-50 rounded-3xl p-8 flex flex-col justify-center animate-fade-in relative overflow-hidden border border-indigo-100">
      <div className="absolute top-0 left-0 w-full h-2 bg-gray-200">
        <div className="h-full bg-indigo-500 transition-all duration-300" style={{ width: `${((step + 1) / 3) * 100}%` }}></div>
      </div>
      <h3 className="text-2xl font-bold text-indigo-900 mb-8 text-center leading-snug font-din">{currentQ.text}</h3>
      <div className="space-y-4">
        {currentQ.answers.map((ans, i) => (
          <button 
            key={i}
            onClick={() => handleAnswer(ans.type)}
            className="w-full bg-white hover:bg-indigo-100 text-indigo-900 text-lg font-semibold py-4 px-6 rounded-2xl transition-colors text-left flex justify-between items-center group shadow-sm font-din"
          >
            {ans.text}
            <ChevronRight size={24} className="opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  
  const [prediction, setPrediction] = useState("Нажми на шар, чтобы узнать судьбу...");
  const [isPredicting, setIsPredicting] = useState(false);

  const handlePredict = () => {
    setIsPredicting(true);
    setPrediction("Листаем страницы судеб...");
    setTimeout(() => {
      setPrediction(PREDICTIONS[Math.floor(Math.random() * PREDICTIONS.length)]);
      setIsPredicting(false);
    }, 1500);
  };

  const handleStart = () => {
    setScreen('quiz');
    setCurrentQ(0);
    setScore(0);
    setShowExplanation(false);
  };

  const handleRestart = () => {
    setScreen('welcome');
    setCurrentQ(0);
    setScore(0);
    setShowExplanation(false);
    setSelectedOption(null);
  };

  const handleAnswer = (isCorrect, idx) => {
    if (showExplanation) return;
    setSelectedOption(idx);
    setShowExplanation(true);
    if (isCorrect) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (currentQ < QUIZ_DATA.length - 1) {
      setCurrentQ(c => c + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setScreen('results');
    }
  };

  // Fonts Injection
  const styles = (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@300;400;700&family=Ruslan+Display&display=swap');
      
      .font-din {
        font-family: 'PFDinTextPro', 'Roboto Condensed', sans-serif;
      }
      .font-mazurka {
        font-family: 'ofont.ru_Graceful Mazurka', 'Ruslan Display', cursive;
      }
    `}</style>
  );

  // --- WELCOME SCREEN ---
  if (screen === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-indigo-900 flex flex-col items-center justify-center p-6 font-din relative overflow-hidden">
        {styles}
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute top-10 left-10 text-white animate-pulse"><Star size={20}/></div>
          <div className="absolute bottom-20 right-20 text-white animate-bounce"><Moon size={30}/></div>
          <div className="absolute top-1/2 left-1/3 text-purple-300 animate-ping"><Sparkles size={16}/></div>
        </div>

        <div className="max-w-7xl w-full bg-white/10 backdrop-blur-lg rounded-[50px] shadow-2xl border border-white/10 overflow-hidden flex flex-col md:flex-row min-h-[700px]">
          
          {/* Left: Intro */}
          <div className="md:w-3/5 p-16 flex flex-col justify-center text-white relative bg-gradient-to-br from-indigo-800/80 to-purple-900/80">
            <span className="text-yellow-400 font-mono text-base tracking-[0.2em] uppercase mb-6 font-bold">Библиотека «Ржевская»</span>
            <h1 className="text-6xl md:text-8xl font-normal mb-8 leading-none drop-shadow-lg font-mazurka">Тайны <br/> Кукол</h1>
            <p className="text-indigo-100 text-2xl mb-12 font-light leading-relaxed max-w-2xl">
              От глиняных оберегов до механических чудес. Пройди путь сквозь века и страницы книг.
            </p>
            
            <button 
              onClick={handleStart}
              className="group bg-white text-indigo-900 font-bold py-6 px-12 rounded-3xl shadow-xl hover:bg-yellow-400 hover:scale-105 transition-all flex items-center gap-4 w-max font-din"
            >
              <span className="text-2xl">Начать путешествие</span>
              <ChevronRight size={32} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          {/* Right: Oracle */}
          <div className="md:w-2/5 bg-black/20 p-16 flex flex-col items-center justify-center text-center relative border-l border-white/5">
             <div 
               onClick={handlePredict}
               className={`w-56 h-56 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_60px_rgba(168,85,247,0.5)] flex items-center justify-center cursor-pointer hover:scale-105 transition-all mb-10 relative group ${isPredicting ? 'animate-spin-slow' : ''}`}
             >
               <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-full transition-opacity"></div>
               <Sparkles size={80} className="text-white drop-shadow-lg" />
             </div>
             
             <h3 className="text-white font-bold text-3xl mb-4 font-mazurka">Спроси у Куклы</h3>
             <div className="min-h-[120px] flex items-center justify-center">
               <p className={`text-indigo-200 text-xl italic px-8 transition-all duration-500 leading-relaxed font-din ${isPredicting ? 'opacity-50 blur-sm' : 'opacity-100'}`}>
                 "{prediction}"
               </p>
             </div>
          </div>
        </div>
      </div>
    );
  }

  // --- RESULTS SCREEN ---
  if (screen === 'results') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6 font-din overflow-y-auto">
        {styles}
        <div className="max-w-7xl w-full space-y-8">
          
          {/* Header Score */}
          <div className="flex flex-col md:flex-row gap-8 justify-between items-center bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
             <div className="flex-grow">
               <ResultBadge score={score} total={QUIZ_DATA.length} />
             </div>
             <button 
                onClick={handleRestart}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-5 rounded-2xl font-bold transition-colors flex items-center gap-3 text-lg whitespace-nowrap"
              >
                <RefreshCw size={24} /> Начать заново
              </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Bookshelf */}
            <div className="md:col-span-2 bg-white rounded-[40px] p-10 shadow-sm border border-gray-100">
              <h3 className="text-3xl font-normal text-gray-800 mb-8 flex items-center gap-3 font-mazurka tracking-wide">
                <Book size={32} className="text-indigo-600" /> 
                Книги из викторины
              </h3>
              <div className="flex flex-wrap gap-6 justify-center md:justify-start">
                {BOOKS_LIST.map((book, i) => (
                  <BookCard key={i} {...book} />
                ))}
              </div>
            </div>

            {/* Bonus Test */}
            <div className="md:col-span-1 h-full">
               <DollPersonalityTest />
            </div>
          </div>

          <div className="text-center opacity-40 py-8">
            <p className="text-sm uppercase tracking-[0.3em] font-bold">Библиотека «Ржевская» • 2025</p>
          </div>

        </div>
      </div>
    );
  }

  // --- QUIZ SCREEN ---
  const question = QUIZ_DATA[currentQ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 font-din relative">
      {styles}
      <div className="absolute top-0 left-0 w-full h-[40vh] bg-indigo-900 rounded-b-[60px] shadow-2xl z-0"></div>
      
      <div className="max-w-4xl w-full z-10 relative mt-6">
        {/* Progress */}
        <div className="flex justify-between text-white/90 text-sm md:text-base font-bold mb-4 px-4 uppercase tracking-widest">
          <span>Вопрос {currentQ + 1} / {QUIZ_DATA.length}</span>
          <span>Очки: {score}</span>
        </div>
        
        {/* Card */}
        <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden min-h-[600px] flex flex-col">
          <div className="p-10 pb-4">
             {/* Use decorative font for question */}
             <h2 className="text-3xl md:text-4xl font-normal text-gray-800 leading-tight font-mazurka">{question.question}</h2>
          </div>

          <div className="px-10 pb-8 flex-grow flex flex-col gap-4 justify-center">
            {question.options.map((opt, idx) => {
              let btnClass = "border-[3px] border-gray-100 hover:border-indigo-100 hover:bg-indigo-50 text-gray-700 bg-white shadow-sm";
              if (showExplanation) {
                if (opt.isCorrect) btnClass = "bg-green-50 border-green-500 text-green-800 shadow-md ring-1 ring-green-200";
                else if (selectedOption === idx) btnClass = "bg-red-50 border-red-200 text-red-800 opacity-70";
                else btnClass = "opacity-40 border-transparent grayscale";
              }

              return (
                <button
                  key={idx}
                  disabled={showExplanation}
                  onClick={() => handleAnswer(opt.isCorrect, idx)}
                  className={`w-full text-left p-6 rounded-2xl transition-all duration-300 flex justify-between items-center ${btnClass}`}
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-xl md:text-2xl">{opt.text}</span>
                    {opt.author && <span className="text-base opacity-70 mt-1 text-indigo-900 font-medium">{opt.author}</span>}
                  </div>
                  {showExplanation && opt.isCorrect && <Award size={32} className="text-green-600 flex-shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Explanation Footer */}
          <div className={`bg-slate-50 border-t border-slate-100 transition-all duration-500 overflow-hidden flex-shrink-0 ${showExplanation ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="p-8">
              <div className="flex gap-5 mb-6">
                <div className={`mt-1 flex-shrink-0 ${question.options[selectedOption]?.isCorrect ? 'text-green-600' : 'text-indigo-400'}`}>
                  {question.options[selectedOption]?.isCorrect ? <Smile size={40}/> : <Info size={40} />}
                </div>
                <p className="text-xl text-slate-700 leading-relaxed font-medium">{question.explanation}</p>
              </div>
              <button 
                onClick={handleNext}
                className="w-full bg-indigo-900 text-white py-5 rounded-2xl font-bold hover:bg-indigo-800 transition-colors flex justify-center items-center gap-3 text-xl uppercase tracking-widest shadow-lg"
              >
                {currentQ === QUIZ_DATA.length - 1 ? "Финал" : "Далее"} <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}