export type Project = {
  name: string;
  context: string;
  tech: string[];
  link: string;
  description: string;
};

export type Education = {
  school: string;
  degree: string;
  location: string;
  period: string;
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type Hobby = {
  name: string;
  description: string;
};

export const profile = {
  name: "István Kiss",
  title: "Computer Science MSc student",
  email: "istvankiss616@gmail.com | t73n0w@inf.elte.hu",
  location: "Keszthely, Hungary",
  github: "https://github.com/thebuddha1",
};

export const summary =
  "Computer Science graduate with strong theoretical and practical foundations. I primarily focus on expanding my expertise in C# / .NET, Java, and web architectures, while remaining eager to learn new technologies. I strive for precise, independent execution and well-thought-out architectural design, while consistently finding the most effective role within a team to match my skills. My goal is to launch my professional career in a dynamic and welcoming development team, that is encouraging of growth.";

// EXPERIENCE: hidden for now.
export const showExperience = false;

export const experience: Experience[] = [
  // {
  //   company: "",
  //   role: "",
  //   location: "",
  //   period: "",
  //   highlights: [],
  // },
];

export const projects: Project[] = [
  {
    name: "QuizGame",
    context: "Individual university assignment",
    tech: ["C#", ".NET", "Entity Framework", "MSSQL", "ASP.NET Identity", "SignalR", "React", "xUnit"],
    link: "https://github.com/thebuddha1/QuizGame-.net",
    description: "RESTful, real-time quiz application featuring authentication and user management.",
  },
  {
    name: "Gengaku",
    context: "BSc thesis",
    tech: ["PHP", "Laravel", "Laravel Jetstream", "Laravel Blade", "CSS", "HTML", "JavaScript", "npm", "Composer", "MySQL"],
    link: "https://github.com/thebuddha1/GenGaku",
    description: "Real-time updating quiz-based language learning website with authentication.",
  },
  {
    name: "Kétkeréken",
    context: "University team project + individual testing project",
    tech: ["PHP", "Laravel", "Laravel Blade", "HTML", "CSS", "JavaScript", "GraphWalker", "PHPUnit", "MTR"],
    link: "https://github.com/thebuddha1/Modelling-and-Testing---Homework---T73N0W",
    description:
      "Website implementing CRUD operations and real-time list filtering, with business logic verified through Model-Based Testing (MBT).",
  },
  {
    name: "Library",
    context: "Personal project",
    tech: ["Java", "OOP"],
    link: "https://github.com/thebuddha1/java-lib-proj",
    description: "Object-oriented implementation of a book management and membership system.",
  },
];

export const education: Education[] = [
  {
    school: "Eötvös Loránd University – Faculty of Informatics (ELTE IK)",
    degree: "Computer Science MSc (Full-time)",
    location: "Budapest",
    period: "09/2025 – Present",
  },
  {
    school: "Eötvös Loránd University – Savaria University Centre (ELTE SEK)",
    degree: "Computer Science BSc",
    location: "Szombathely",
    period: "09/2021 – 06/2024",
  },
];

export const skills: SkillGroup[] = [
  { label: "Core technologies", items: ["C# / .NET", "ASP.NET Identity", "Entity Framework", "SignalR"] },
  { label: "Proficient", items: ["Java", "PHP / Laravel", "MySQL", "MSSQL", "JavaScript", "HTML", "CSS"] },
  { label: "Basic", items: ["C++", "Python", "Haskell", "Agda", "Coq"] },
  {
    label: "Architecture & design",
    items: ["MVC", "RESTful API", "ORM", "Layered Architecture", "OOP", "Component-based design", "DI / IoC"],
  },
  { label: "Testing", items: ["Unit", "Integration", "Model-Based Testing (MBT)"] },
  { label: "Methodologies", items: ["Agile", "Requirements elicitation and analysis"] },
  { label: "Soft skills", items: ["Logical thinking", "Fast adaptability", "Precise independent work"] },
];

export const languages = [{ language: "English", level: "C1 – Advanced (monolingual language exam)" }];


export const hobbies: Hobby[] = [
  { name: "", description: "" },
];