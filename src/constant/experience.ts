export interface ExperienceItem {
  role: string;
  year: string;
  location?: string;
  description: string[];
  company: string;
  technologies: string[];
  url?: string;
}

export const experienceData: ExperienceItem[] = [
  {
    role: "AI / NPN Analyst Intern",
    year: "March 2026 – June 2026",
    location: "Infopark, Kochi, Kerala, India",
    description: [
      "Engineered modular Python applications and backend automation scripts deployed on AWS Linux instances to eliminate manual execution and ensure deterministic data processing pipelines.",
      "Formulated and optimized relational SQL queries across multi-table datasets, establishing database normalization, indexing structures, and validation rules to improve query throughput.",
      "Completed hands-on training in AWS, PySpark, Cloud Fundamentals, and ETL pipeline workflows for scalable data engineering and analytics.",
      "Implemented automated unit test suites using pytest and participated in cross-functional Agile code reviews using multi-branch Git workflows.",
    ],
    company: "Cognizant",
    technologies: [
      "Python",
      "AWS",
      "PySpark",
      "SQL",
      "ETL",
      "Cloud Fundamentals",
      "Linux",
      "pytest",
      "Git",
    ],
    url: "https://www.cognizant.com/",
  },
  {
    role: "Software Development Intern",
    year: "May 2025 – June 2025",
    location: "Technopark, Thiruvananthapuram, Kerala, India",
    description: [
      "Developed modular application features adhering to strict Object-Oriented Programming principles and clean architecture standards.",
      "Owned end-to-end feature delivery within two-week Agile sprints, handling specification design, module implementation, and systematic regression debugging.",
      "Managed multi-branch Git version control workflows, resolving merge conflicts and collaborating closely with senior developers.",
    ],
    company: "iDynamics Software Pvt. Ltd.",
    technologies: ["OOP", "Clean Architecture", "Agile / Scrum", "Git", "C#", ".NET"],
    url: "https://www.idynamics.com/",
  },
];
