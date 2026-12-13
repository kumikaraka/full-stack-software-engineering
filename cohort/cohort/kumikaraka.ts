
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Your Full Name",
  location: "Kenya",
  goals: [
    "Improve my TypeScript skills",
    "Become a better full-stack developer",
    "Build real-world software projects"
  ],
  githubUrl: "https://github.com/kumikaraka"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
