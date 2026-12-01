interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const me: CohortMember = {
    name: "Jerusalem Fetene Mekonnin",
    location: "Addis Ababa, Ethiopia",
    goals: [
        "master TypeScript",
        "build full-stack web applications",
        "collaborate using Git",
    ],
    githubUrl: "https://github.com/Jerusalem-Fetene-git",
};

function introduce(member: CohortMember): string {
    const goalsList = member.goals.join(", ");
    return `Hi, I'm ${member.name} from ${member.location}, and my goals for this cohort are to ${goalsList}.`;
}

console.log(introduce(me));