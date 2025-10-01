export interface Question {
    question: string,
    options: string[];
    answer: string
}

export const originalQuestions: Question[] = [
  {
    question: "Which law relates the pressure and volume of a gas at constant temperature?",
    options: ["Charles's Law", "Boyle's Law", "Avogadro's Law", "Newton's Law"],
    answer: "Boyle's Law"
  },
  {
    question: "What is the integration of 1 / (1 + x²)?",
    options: ["ln|x|", "arctan(x)", "x²/2", "1/x"],
    answer: "arctan(x)"
  },
  {
    question: "Which organelle is known as the 'powerhouse of the cell'?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
    answer: "Mitochondria"
  },
  {
    question: "Which of the following elements has the smallest atomic radius?",
    options: ["Sodium", "Fluorine", "Chlorine", "Lithium"],
    answer: "Fluorine"
  },
  {
    question: "Who proposed the uncertainty principle?",
    options: ["Einstein", "Bohr", "Schrödinger", "Heisenberg"],
    answer: "Heisenberg"
  },
  {
    question: "What is the time complexity of binary search in a sorted array?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    answer: "O(log n)"
  },
  {
    question: "Which trigonometric identity equals 1 + tan²(x)?",
    options: ["sec²(x)", "cosec²(x)", "cot²(x)", "sin²(x)"],
    answer: "sec²(x)"
  },
  {
    question: "Which gas is most responsible for the greenhouse effect?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Ozone"],
    answer: "Carbon Dioxide"
  },
  {
    question: "How many valence electrons does Carbon have?",
    options: ["2", "4", "6", "8"],
    answer: "4"
  },
  {
    question: "Which sorting algorithm has the best average-case time complexity?",
    options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"],
    answer: "Merge Sort"
  },
  {
    question: "In which year did Alan Turing propose the Turing Machine?",
    options: ["1936", "1922", "1950", "1945"],
    answer: "1936"
  },
  {
    question: "Which vitamin helps in blood clotting?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin K", "Vitamin D"],
    answer: "Vitamin K"
  },
  {
    question: "What is the unit of electrical resistance?",
    options: ["Ohm", "Ampere", "Volt", "Watt"],
    answer: "Ohm"
  },
  {
    question: "Which set is countable?",
    options: ["Real numbers", "Rational numbers", "Irrational numbers", "Transcendental numbers"],
    answer: "Rational numbers"
  },
  {
    question: "What is the oxidation number of oxygen in H₂O₂ (hydrogen peroxide)?",
    options: ["-2", "-1", "0", "+1"],
    answer: "-1"
  },
  {
    question: "Which part of the brain controls breathing?",
    options: ["Cerebrum", "Medulla Oblongata", "Cerebellum", "Pons"],
    answer: "Medulla Oblongata"
  },
  {
    question: "Which metal is liquid at room temperature?",
    options: ["Gallium", "Mercury", "Lead", "Bismuth"],
    answer: "Mercury"
  },
  {
    question: "What is the formula of gravitational force?",
    options: ["F = ma", "F = G(m1m2)/r²", "F = qE", "F = mv²/r"],
    answer: "F = G(m1m2)/r²"
  },
  {
    question: "Which data structure uses FIFO (First In First Out)?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: "Queue"
  },
  {
    question: "What is the SI unit of power?",
    options: ["Joule", "Watt", "Newton", "Pascal"],
    answer: "Watt"
  }
];