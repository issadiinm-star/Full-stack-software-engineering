
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Issa Mohamed Dubow",
  location: "Garissa, Kenya",
  goals: [
    "Become a professional full-stack software engineer",
    "Learn programming and software development",
    "Build healthcare technology solutions like AfyaTrack",
    "Develop applications that help my community"
  ],
  githubUrl: "https://github.com/issadiinm-star"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
