// ============================================================
// QUIZ DATA
// Each quiz: id, title, category, difficulty, minutesAllowed, questions[]
// Each question: prompt, options[4], correctIndex, explanation
// ============================================================

const QUIZZES = [
  {
    id: "gk-1",
    title: "World Capitals & Geography",
    category: "Geography",
    difficulty: "Easy",
    minutes: 5,
    questions: [
      {
        prompt: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        correctIndex: 2,
        explanation: "Canberra was purpose-built as the capital in 1913 as a compromise between rival cities Sydney and Melbourne."
      },
      {
        prompt: "Which river is the longest in the world?",
        options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
        correctIndex: 1,
        explanation: "The Nile, at roughly 6,650 km, is generally considered the longest river, though the Amazon is the largest by water volume."
      },
      {
        prompt: "Mount Kilimanjaro is located in which country?",
        options: ["Kenya", "Tanzania", "Uganda", "Ethiopia"],
        correctIndex: 1,
        explanation: "Kilimanjaro sits entirely within Tanzania, near the border with Kenya."
      },
      {
        prompt: "Which is the smallest country in the world by area?",
        options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
        correctIndex: 2,
        explanation: "Vatican City covers about 0.49 square kilometers, making it the smallest sovereign state on Earth."
      },
      {
        prompt: "The Sahara Desert is located primarily on which continent?",
        options: ["Asia", "Australia", "Africa", "South America"],
        correctIndex: 2,
        explanation: "The Sahara spans much of North Africa, covering roughly 9 million square kilometers."
      },
      {
        prompt: "Which country has the most time zones?",
        options: ["Russia", "USA", "China", "France"],
        correctIndex: 3,
        explanation: "Including its overseas territories, France spans 12 time zones — more than any other country."
      },
      {
        prompt: "What is the highest mountain in the world?",
        options: ["K2", "Mount Everest", "Kangchenjunga", "Lhotse"],
        correctIndex: 1,
        explanation: "Mount Everest stands at 8,849 meters above sea level, on the border of Nepal and China."
      },
      {
        prompt: "Which strait separates Asia from North America?",
        options: ["Strait of Gibraltar", "Bering Strait", "Strait of Malacca", "Bosphorus"],
        correctIndex: 1,
        explanation: "The Bering Strait separates Russia's Chukotka Peninsula from Alaska."
      }
    ]
  },
  {
    id: "sci-1",
    title: "General Science Basics",
    category: "Science",
    difficulty: "Easy",
    minutes: 5,
    questions: [
      {
        prompt: "What gas do plants primarily absorb for photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        correctIndex: 2,
        explanation: "Plants take in carbon dioxide and, using sunlight, convert it into glucose and oxygen."
      },
      {
        prompt: "What is the chemical symbol for gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        correctIndex: 2,
        explanation: "Au comes from the Latin word for gold, 'aurum'."
      },
      {
        prompt: "How many bones are in the adult human body?",
        options: ["206", "186", "226", "246"],
        correctIndex: 0,
        explanation: "Adults have 206 bones; babies are born with around 270 that fuse together over time."
      },
      {
        prompt: "What planet is known as the Red Planet?",
        options: ["Venus", "Jupiter", "Mars", "Saturn"],
        correctIndex: 2,
        explanation: "Mars appears red due to iron oxide (rust) covering much of its surface."
      },
      {
        prompt: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"],
        correctIndex: 2,
        explanation: "Mitochondria generate most of the cell's supply of ATP, the energy currency of the cell."
      },
      {
        prompt: "Which element has the atomic number 1?",
        options: ["Helium", "Hydrogen", "Lithium", "Oxygen"],
        correctIndex: 1,
        explanation: "Hydrogen, with one proton, is the lightest and simplest element."
      },
      {
        prompt: "What force pulls objects toward the Earth?",
        options: ["Magnetism", "Friction", "Gravity", "Tension"],
        correctIndex: 2,
        explanation: "Gravity is the force of attraction between masses, pulling objects toward Earth's center."
      }
    ]
  },
  {
    id: "hist-1",
    title: "Milestones in World History",
    category: "History",
    difficulty: "Medium",
    minutes: 6,
    questions: [
      {
        prompt: "In which year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correctIndex: 2,
        explanation: "WWII ended in 1945, with Germany surrendering in May and Japan in September."
      },
      {
        prompt: "Who was the first President of the United States?",
        options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
        correctIndex: 2,
        explanation: "George Washington served as the first U.S. President from 1789 to 1797."
      },
      {
        prompt: "The Great Wall of China was primarily built to defend against which group?",
        options: ["Mongol and nomadic invasions", "Japanese forces", "Roman expansion", "Persian armies"],
        correctIndex: 0,
        explanation: "Successive dynasties built and extended the wall mainly to defend against northern nomadic invasions, including the Mongols."
      },
      {
        prompt: "Which empire built the Colosseum?",
        options: ["Greek Empire", "Roman Empire", "Ottoman Empire", "Byzantine Empire"],
        correctIndex: 1,
        explanation: "The Colosseum was completed around 80 AD under the Roman Empire, during the Flavian dynasty."
      },
      {
        prompt: "The French Revolution began in which year?",
        options: ["1769", "1789", "1799", "1804"],
        correctIndex: 1,
        explanation: "The French Revolution began in 1789, starting with events like the storming of the Bastille."
      },
      {
        prompt: "Who is credited with inventing the printing press in Europe?",
        options: ["Leonardo da Vinci", "Johannes Gutenberg", "Isaac Newton", "Galileo Galilei"],
        correctIndex: 1,
        explanation: "Johannes Gutenberg introduced the movable-type printing press in Europe around 1440."
      }
    ]
  },
  {
    id: "tech-1",
    title: "Computers & Technology",
    category: "Technology",
    difficulty: "Medium",
    minutes: 6,
    questions: [
      {
        prompt: "What does 'CPU' stand for?",
        options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Core Processing Utility"],
        correctIndex: 1,
        explanation: "CPU stands for Central Processing Unit — the main component that executes instructions."
      },
      {
        prompt: "Which company developed the Android operating system?",
        options: ["Apple", "Microsoft", "Google", "Samsung"],
        correctIndex: 2,
        explanation: "Google developed and maintains Android, having acquired the original Android Inc. in 2005."
      },
      {
        prompt: "What does 'HTTP' stand for?",
        options: ["HyperText Transfer Protocol", "HyperText Transmission Process", "High Transfer Text Protocol", "Hyperlink Text Transport Protocol"],
        correctIndex: 0,
        explanation: "HTTP, or HyperText Transfer Protocol, is the foundation of data communication on the web."
      },
      {
        prompt: "What does 'RAM' stand for?",
        options: ["Read Access Memory", "Random Access Memory", "Run Access Module", "Rapid Action Memory"],
        correctIndex: 1,
        explanation: "RAM, Random Access Memory, temporarily stores data a computer is actively using."
      },
      {
        prompt: "Which of these is a programming language?",
        options: ["Photoshop", "Python", "Excel", "Figma"],
        correctIndex: 1,
        explanation: "Python is a widely used general-purpose programming language; the others are software applications."
      },
      {
        prompt: "What does 'URL' stand for?",
        options: ["Universal Resource Locator", "Uniform Resource Locator", "United Resource Link", "Unified Reference Locator"],
        correctIndex: 1,
        explanation: "URL stands for Uniform Resource Locator — the address used to locate resources on the web."
      },
      {
        prompt: "Who is widely credited as a co-founder of Microsoft?",
        options: ["Steve Jobs", "Bill Gates", "Larry Page", "Jeff Bezos"],
        correctIndex: 1,
        explanation: "Bill Gates co-founded Microsoft with Paul Allen in 1975."
      }
    ]
  },
  {
    id: "math-1",
    title: "Mental Math & Logic",
    category: "Mathematics",
    difficulty: "Medium",
    minutes: 7,
    questions: [
      {
        prompt: "What is 15% of 200?",
        options: ["20", "25", "30", "35"],
        correctIndex: 2,
        explanation: "15% of 200 = 0.15 × 200 = 30."
      },
      {
        prompt: "What is the value of π (pi) rounded to two decimal places?",
        options: ["3.12", "3.14", "3.16", "3.18"],
        correctIndex: 1,
        explanation: "π is approximately 3.14159, which rounds to 3.14."
      },
      {
        prompt: "If a triangle has angles of 90° and 45°, what is the third angle?",
        options: ["35°", "40°", "45°", "50°"],
        correctIndex: 2,
        explanation: "Angles in a triangle sum to 180°, so 180 − 90 − 45 = 45°."
      },
      {
        prompt: "What is the square root of 144?",
        options: ["11", "12", "13", "14"],
        correctIndex: 1,
        explanation: "12 × 12 = 144, so the square root of 144 is 12."
      },
      {
        prompt: "What is 7 squared?",
        options: ["14", "42", "49", "56"],
        correctIndex: 2,
        explanation: "7 squared (7²) means 7 × 7, which equals 49."
      },
      {
        prompt: "A train travels 60 km in 1.5 hours. What is its average speed?",
        options: ["30 km/h", "40 km/h", "45 km/h", "50 km/h"],
        correctIndex: 1,
        explanation: "Speed = distance ÷ time = 60 ÷ 1.5 = 40 km/h."
      },
      {
        prompt: "What is the next number in the sequence: 2, 4, 8, 16, ?",
        options: ["18", "24", "32", "30"],
        correctIndex: 2,
        explanation: "Each number doubles the previous one, so 16 × 2 = 32."
      }
    ]
  },
  {
    id: "lit-1",
    title: "Literature & Authors",
    category: "Literature",
    difficulty: "Medium",
    minutes: 6,
    questions: [
      {
        prompt: "Who wrote 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        correctIndex: 1,
        explanation: "William Shakespeare wrote 'Romeo and Juliet' around 1594–1596."
      },
      {
        prompt: "Which novel begins with the line 'Call me Ishmael'?",
        options: ["Moby-Dick", "The Great Gatsby", "War and Peace", "Don Quixote"],
        correctIndex: 0,
        explanation: "Herman Melville's 'Moby-Dick' opens with this now-famous line."
      },
      {
        prompt: "Who wrote the 'Harry Potter' series?",
        options: ["J.R.R. Tolkien", "C.S. Lewis", "J.K. Rowling", "Roald Dahl"],
        correctIndex: 2,
        explanation: "J.K. Rowling wrote the seven-book Harry Potter series, published between 1997 and 2007."
      },
      {
        prompt: "'Pride and Prejudice' was written by which author?",
        options: ["Emily Brontë", "Jane Austen", "Virginia Woolf", "George Eliot"],
        correctIndex: 1,
        explanation: "Jane Austen published 'Pride and Prejudice' in 1813."
      },
      {
        prompt: "Which Greek poet is credited with writing the 'Iliad' and the 'Odyssey'?",
        options: ["Sophocles", "Homer", "Aristotle", "Plato"],
        correctIndex: 1,
        explanation: "Homer is traditionally credited as the author of both epic poems."
      },
      {
        prompt: "George Orwell's novel '1984' introduced which term for government surveillance?",
        options: ["Big Brother", "The Matrix", "The Party Eye", "Thought Watch"],
        correctIndex: 0,
        explanation: "'Big Brother' from Orwell's '1984' has become a widely used term for invasive surveillance."
      }
    ]
  },
  {
    id: "sports-1",
    title: "Sports Trivia",
    category: "Sports",
    difficulty: "Easy",
    minutes: 5,
    questions: [
      {
        prompt: "How many players are on a standard soccer team on the field at once?",
        options: ["9", "10", "11", "12"],
        correctIndex: 2,
        explanation: "Each soccer team fields 11 players, including the goalkeeper."
      },
      {
        prompt: "In which sport would you perform a 'slam dunk'?",
        options: ["Volleyball", "Basketball", "Tennis", "Badminton"],
        correctIndex: 1,
        explanation: "A slam dunk is when a basketball player jumps and scores by putting the ball directly through the hoop."
      },
      {
        prompt: "How often are the Summer Olympic Games held?",
        options: ["Every 2 years", "Every 3 years", "Every 4 years", "Every 5 years"],
        correctIndex: 2,
        explanation: "The Summer Olympics are held every four years, a period also known as an Olympiad."
      },
      {
        prompt: "Which country is credited with inventing the sport of cricket?",
        options: ["India", "Australia", "England", "South Africa"],
        correctIndex: 2,
        explanation: "Cricket originated in England, with early forms played as far back as the 16th century."
      },
      {
        prompt: "In tennis, what is a score of zero called?",
        options: ["Nil", "Love", "Zero", "Null"],
        correctIndex: 1,
        explanation: "In tennis scoring, zero points is referred to as 'love'."
      },
      {
        prompt: "How many rings are on the Olympic flag?",
        options: ["4", "5", "6", "7"],
        correctIndex: 1,
        explanation: "The Olympic flag has 5 interlocking rings representing the five inhabited continents."
      }
    ]
  },
  {
    id: "movies-1",
    title: "Movies & Pop Culture",
    category: "Entertainment",
    difficulty: "Easy",
    minutes: 5,
    questions: [
      {
        prompt: "Which studio produced the 'Toy Story' franchise?",
        options: ["DreamWorks", "Pixar", "Illumination", "Blue Sky Studios"],
        correctIndex: 1,
        explanation: "Pixar Animation Studios produced the Toy Story films, starting in 1995."
      },
      {
        prompt: "In 'The Wizard of Oz', what color are Dorothy's iconic shoes?",
        options: ["Silver", "Red", "Gold", "Green"],
        correctIndex: 1,
        explanation: "In the 1939 film, Dorothy's slippers are ruby red (changed from silver in the original book)."
      },
      {
        prompt: "Which actor played Iron Man in the Marvel Cinematic Universe?",
        options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
        correctIndex: 1,
        explanation: "Robert Downey Jr. portrayed Tony Stark / Iron Man across multiple MCU films starting in 2008."
      },
      {
        prompt: "What is the highest-grossing animated film of all time (as of recent records)?",
        options: ["Frozen II", "The Lion King (2019)", "Inside Out 2", "Frozen"],
        correctIndex: 2,
        explanation: "Inside Out 2 (2024) became the highest-grossing animated film, surpassing previous record holders."
      },
      {
        prompt: "Which streaming service produced 'Stranger Things'?",
        options: ["Hulu", "Amazon Prime", "Netflix", "Disney+"],
        correctIndex: 2,
        explanation: "'Stranger Things' is a Netflix original series that premiered in 2016."
      },
      {
        prompt: "Who directed the movie 'Jaws'?",
        options: ["George Lucas", "Steven Spielberg", "Martin Scorsese", "Francis Ford Coppola"],
        correctIndex: 1,
        explanation: "Steven Spielberg directed 'Jaws' in 1975, often credited as the first summer blockbuster."
      }
    ]
  },
  {
    id: "nature-1",
    title: "Animals & Nature",
    category: "Nature",
    difficulty: "Easy",
    minutes: 5,
    questions: [
      {
        prompt: "What is the largest mammal in the world?",
        options: ["African elephant", "Blue whale", "Giraffe", "Polar bear"],
        correctIndex: 1,
        explanation: "The blue whale is the largest animal known to have existed, reaching up to 30 meters in length."
      },
      {
        prompt: "Which bird is known for its inability to fly but can run very fast?",
        options: ["Penguin", "Ostrich", "Kiwi", "Emu"],
        correctIndex: 1,
        explanation: "The ostrich is flightless but can run at speeds up to 70 km/h, making it the fastest bird on land."
      },
      {
        prompt: "How many legs does a spider have?",
        options: ["6", "8", "10", "12"],
        correctIndex: 1,
        explanation: "Spiders are arachnids and have 8 legs, distinguishing them from insects, which have 6."
      },
      {
        prompt: "What do you call a group of lions?",
        options: ["A pack", "A pride", "A herd", "A colony"],
        correctIndex: 1,
        explanation: "A group of lions is called a pride, typically consisting of related females, their cubs, and a few males."
      },
      {
        prompt: "Which gas do humans exhale that plants use for photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        correctIndex: 2,
        explanation: "Humans exhale carbon dioxide, which plants absorb to use in photosynthesis."
      },
      {
        prompt: "What is the fastest land animal?",
        options: ["Lion", "Cheetah", "Horse", "Antelope"],
        correctIndex: 1,
        explanation: "The cheetah can reach speeds of up to 100–120 km/h in short bursts, making it the fastest land animal."
      }
    ]
  },
  {
    id: "gen-1",
    title: "Mixed General Knowledge",
    category: "General Knowledge",
    difficulty: "Hard",
    minutes: 7,
    questions: [
      {
        prompt: "What is the currency of Japan?",
        options: ["Won", "Yuan", "Yen", "Ringgit"],
        correctIndex: 2,
        explanation: "Japan's official currency is the yen (¥)."
      },
      {
        prompt: "Which artist painted the 'Mona Lisa'?",
        options: ["Michelangelo", "Raphael", "Leonardo da Vinci", "Donatello"],
        correctIndex: 2,
        explanation: "Leonardo da Vinci painted the 'Mona Lisa' in the early 16th century."
      },
      {
        prompt: "What is the largest organ in the human body?",
        options: ["Liver", "Heart", "Skin", "Lungs"],
        correctIndex: 2,
        explanation: "The skin is the body's largest organ by surface area and weight."
      },
      {
        prompt: "Which gas makes up the majority of Earth's atmosphere?",
        options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"],
        correctIndex: 2,
        explanation: "Nitrogen makes up about 78% of Earth's atmosphere; oxygen is second at about 21%."
      },
      {
        prompt: "Who proposed the theory of relativity?",
        options: ["Isaac Newton", "Albert Einstein", "Niels Bohr", "Galileo Galilei"],
        correctIndex: 1,
        explanation: "Albert Einstein developed both special relativity (1905) and general relativity (1915)."
      },
      {
        prompt: "Which ocean is the largest by surface area?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correctIndex: 3,
        explanation: "The Pacific Ocean is the largest and deepest of the world's oceans."
      },
      {
        prompt: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correctIndex: 2,
        explanation: "2 is the smallest prime number and the only even prime, since all other even numbers are divisible by 2."
      }
    ]
  }
];

// Expose globally (no module system needed for this simple static site)
window.QUIZZES = QUIZZES;
