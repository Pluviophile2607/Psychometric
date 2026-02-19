export type Domain = 'Logical' | 'Growth Mindset' | 'Interpersonal' | 'Motivation' | 'Technical/Creative';

export interface Question {
  id: number;
  text: string;
  domain: Domain;
  options: { label: string; value: number }[];
}

export const questions: Question[] = [
  // Logical
  {
    id: 1,
    text: "If all Zorks are Gorks, and some Gorks are Torks, are all Zorks Torks?",
    domain: 'Logical',
    options: [
      { label: "Yes", value: 0 },
      { label: "No", value: 5 },
      { label: "Cannot determine", value: 10 },
      { label: "Only if Gorks are Zorks", value: 2 },
    ],
  },
  {
    id: 2,
    text: "What comes next in the sequence: 2, 6, 12, 20, 30, ...?",
    domain: 'Logical',
    options: [
      { label: "40", value: 5 },
      { label: "42", value: 10 },
      { label: "38", value: 0 },
      { label: "44", value: 2 },
    ],
  },
  {
    id: 3,
    text: "Which pattern completes the grid? (Abstract visual setup implied)",
    domain: 'Logical',
    options: [
      { label: "Pattern A", value: 10 },
      { label: "Pattern B", value: 0 },
      { label: "Pattern C", value: 5 },
      { label: "Pattern D", value: 2 },
    ],
  },
  {
    id: 4,
    text: "If X is the brother of the son of Y's son, how is X related to Y?",
    domain: 'Logical',
    options: [
      { label: "Grandson", value: 10 },
      { label: "Son", value: 5 },
      { label: "Brother", value: 0 },
      { label: "Nephew", value: 2 },
    ],
  },
  {
    id: 5,
    text: "A train leaves Station A at 60mph. Another leaves Station B at 80mph towards A. When they meet, which is closer to A?",
    domain: 'Logical',
    options: [
      { label: "Train from A", value: 0 },
      { label: "Train from B", value: 0 },
      { label: "They are equidistant", value: 10 },
      { label: "Depends on time", value: 0 },
    ],
  },

  // Growth Mindset
  {
    id: 6,
    text: "When you encounter a difficult problem you can't solve immediately, you:",
    domain: 'Growth Mindset',
    options: [
      { label: "Give up and move to something else", value: 0 },
      { label: "Ask for help immediately", value: 4 },
      { label: "Try different strategies until one works", value: 10 },
      { label: "Feel frustrated but keep trying randomly", value: 6 },
    ],
  },
  {
    id: 7,
    text: "Failure is:",
    domain: 'Growth Mindset',
    options: [
      { label: "A limit of my abilities", value: 0 },
      { label: "An opportunity to learn", value: 10 },
      { label: "Something to avoid at all costs", value: 2 },
      { label: "Embarrassing", value: 1 },
    ],
  },
  {
    id: 8,
    text: "You receive critical feedback on your work. You:",
    domain: 'Growth Mindset',
    options: [
      { label: "Ignore it", value: 0 },
      { label: "Defend your work aggressively", value: 2 },
      { label: "Analyze it to improve", value: 10 },
      { label: "Feel personally attacked", value: 1 },
    ],
  },
  {
    id: 9,
    text: "When seeing someone else succeed, you feel:",
    domain: 'Growth Mindset',
    options: [
      { label: "Jealous", value: 0 },
      { label: "Indifferent", value: 4 },
      { label: "Inspired", value: 10 },
      { label: "Threatened", value: 2 },
    ],
  },
  {
    id: 10,
    text: "Intelligence is:",
    domain: 'Growth Mindset',
    options: [
      { label: "Fixed at birth", value: 0 },
      { label: "Can be developed with effort", value: 10 },
      { label: "Depends on genetics only", value: 2 },
      { label: "Mostly luck", value: 1 },
    ],
  },

  // Interpersonal
  {
    id: 11,
    text: "In a group project, a team member is not contributing. You:",
    domain: 'Interpersonal',
    options: [
      { label: "Do their work for them", value: 4 },
      { label: "Complain to the teacher/boss", value: 2 },
      { label: "Talk to them privately to understand why", value: 10 },
      { label: "Ignore them", value: 0 },
    ],
  },
  {
    id: 12,
    text: "Someone is explaining an idea you disagree with. You:",
    domain: 'Interpersonal',
    options: [
      { label: "Interrupt to correct them", value: 2 },
      { label: "Listen fully before responding", value: 10 },
      { label: "Zone out", value: 0 },
      { label: "Nod but don't listen", value: 4 },
    ],
  },
  {
    id: 13,
    text: "You notice a friend looks upset. You:",
    domain: 'Interpersonal',
    options: [
      { label: "Avoid them until they are happy", value: 0 },
      { label: "Ask if they want to talk", value: 10 },
      { label: "Tell them to cheer up", value: 2 },
      { label: "Pretend not to notice", value: 1 },
    ],
  },
  {
    id: 14,
    text: "When persuading others, you rely on:",
    domain: 'Interpersonal',
    options: [
      { label: "Facts and logic only", value: 6 },
      { label: "Emotional appeal only", value: 4 },
      { label: "A mix of empathy and logic", value: 10 },
      { label: "Loud arguments", value: 0 },
    ],
  },
  {
    id: 15,
    text: "Conflict resolution is best handled by:",
    domain: 'Interpersonal',
    options: [
      { label: "Avoiding the conflict", value: 0 },
      { label: "Finding a win-win solution", value: 10 },
      { label: "Winning the argument", value: 2 },
      { label: "Compromising on values", value: 4 },
    ],
  },

  // Motivation
  {
    id: 16,
    text: "What drives you to complete a task?",
    domain: 'Motivation',
    options: [
      { label: "Fear of punishment", value: 2 },
      { label: "Reward/Money", value: 5 },
      { label: "Personal satisfaction/Goal", value: 10 },
      { label: "Peer pressure", value: 1 },
    ],
  },
  {
    id: 17,
    text: "When you have free time, you prefer to:",
    domain: 'Motivation',
    options: [
      { label: "Sleep/Relax only", value: 4 },
      { label: "Work on a passion project", value: 10 },
      { label: "Watch TV excessively", value: 2 },
      { label: "Complain about boredom", value: 0 },
    ],
  },
  {
    id: 18,
    text: "Setting goals is:",
    domain: 'Motivation',
    options: [
      { label: "Useless, life is unpredictable", value: 0 },
      { label: "Good for big things only", value: 5 },
      { label: "Essential for progress", value: 10 },
      { label: " stressful", value: 2 },
    ],
  },
  {
    id: 19,
    text: "When faced with a boring task, you:",
    domain: 'Motivation',
    options: [
      { label: "Procrastinate", value: 2 },
      { label: "Find a way to make it interesting or just get it done", value: 10 },
      { label: "Delegate it if possible", value: 6 },
      { label: "Don't do it", value: 0 },
    ],
  },
  {
    id: 20,
    text: "Success to you means:",
    domain: 'Motivation',
    options: [
      { label: "Being rich", value: 5 },
      { label: "Being famous", value: 4 },
      { label: "Achieving personal potential", value: 10 },
      { label: "Not having to work", value: 0 },
    ],
  },

  // Technical/Creative
  {
    id: 21,
    text: "You need to design a poster. You start by:",
    domain: 'Technical/Creative',
    options: [
      { label: "Looking for templates", value: 5 },
      { label: "Sketching ideas on paper", value: 10 },
      { label: "Asking someone else", value: 2 },
      { label: "Just putting text on a background", value: 3 },
    ],
  },
  {
    id: 22,
    text: "When learning a new software tool, you:",
    domain: 'Technical/Creative',
    options: [
      { label: "Read the manual first", value: 6 },
      { label: "Experiment and click around", value: 10 },
      { label: "Wait for a course", value: 4 },
      { label: "Give up if not intuitive", value: 0 },
    ],
  },
  {
    id: 23,
    text: "Solving a technical bug requires:",
    domain: 'Technical/Creative',
    options: [
      { label: "Luck", value: 2 },
      { label: "Systematic checking", value: 10 },
      { label: "Rewriting everything", value: 4 },
      { label: "Asking on forums immediately", value: 6 },
    ],
  },
  {
    id: 24,
    text: "Creativity is:",
    domain: 'Technical/Creative',
    options: [
      { label: "Only for artists", value: 0 },
      { label: "Connecting unrelated ideas", value: 10 },
      { label: "Making things look pretty", value: 5 },
      { label: "Innate talent only", value: 2 },
    ],
  },
  {
    id: 25,
    text: "You are given a broken toaster. You:",
    domain: 'Technical/Creative',
    options: [
      { label: "Buy a new one", value: 2 },
      { label: "Take it apart to see how it works", value: 10 },
      { label: "Call a repairman", value: 5 },
      { label: "Throw it away", value: 0 },
    ],
  },
];
