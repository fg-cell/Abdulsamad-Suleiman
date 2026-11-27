import type { SiteContent } from "@/content/site";

export type AssistantAnswer = {
  answer: string;
  sources: string[];
};

const stopWords = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "can",
  "could",
  "do",
  "does",
  "for",
  "from",
  "has",
  "have",
  "he",
  "her",
  "his",
  "how",
  "i",
  "in",
  "is",
  "it",
  "me",
  "my",
  "of",
  "on",
  "or",
  "she",
  "tell",
  "that",
  "the",
  "their",
  "them",
  "there",
  "these",
  "they",
  "this",
  "to",
  "was",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "with",
  "would",
  "you",
  "your",
]);

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(value: string): string[] {
  return normalize(value)
    .split(" ")
    .filter((token) => token.length > 2 && !stopWords.has(token));
}

function score(question: string, keywords: string[]): number {
  const q = normalize(question);
  const qTokens = tokens(question);
  let total = 0;

  for (const keyword of keywords) {
    const k = normalize(keyword);
    if (k && q.includes(k)) total += 5 + k.split(" ").length;
    const kTokens = tokens(keyword);
    for (const token of kTokens) {
      if (qTokens.includes(token)) total += 1;
    }
  }

  return total;
}

function bestMatch<T>(
  question: string,
  items: T[],
  keywords: (item: T) => string[],
): T | undefined {
  let best: T | undefined;
  let bestScore = 0;
  for (const item of items) {
    const itemScore = score(question, keywords(item));
    if (itemScore > bestScore) {
      best = item;
      bestScore = itemScore;
    }
  }
  return bestScore >= 5 ? best : undefined;
}

export function answerPortfolioQuestion(
  question: string,
  content: SiteContent,
): AssistantAnswer {
  const q = normalize(question);
  const profile = content.profile;
  const projects = content.projects;
  const skills = content.skills;

  if (/(who|about|bio|biography|abdussamad|suleiman)/.test(q)) {
    return {
      answer: `${profile.name} is a ${profile.shortBio} He is currently studying at ${content.education.institution}. His stated focus is on ${content.education.interests.join(", ")}.`,
      sources: ["Profile", "About", "Education"],
    };
  }

  if (/(project|built|build|work|portfolio|case study)/.test(q)) {
    const project = bestMatch(question, projects, (p) => [
      p.name,
      p.category,
      p.tagline,
      p.description,
      ...p.technologies,
    ]);

    if (project) {
      return {
        answer: `${project.name} — ${project.tagline}. Status: ${project.status}. ${project.description} Key technologies: ${project.technologies.join(", ")}.`,
        sources: [`Project: ${project.name}`],
      };
    }

    return {
      answer: `The portfolio currently includes ${projects
        .map((p) => `${p.name} (${p.status})`)
        .join(", ")}. Each project is documented with its problem, approach, architecture, lessons, and roadmap.`,
      sources: projects.map((p) => `Project: ${p.name}`),
    };
  }

  if (/(technolog|skill|stack|language|framework|tool|code)/.test(q)) {
    const category = bestMatch(question, skills, (c) => [
      c.name,
      c.description,
      ...c.skills.map((s) => s.name),
    ]);

    if (category) {
      return {
        answer: `${category.name}: ${category.skills
          .map((s) => `${s.name} (${s.level.toLowerCase()})`)
          .join(", ")}. ${category.description}`,
        sources: [`Expertise: ${category.name}`],
      };
    }

    return {
      answer: `The technical map covers ${skills
        .map((c) => c.name)
        .join(", ")}. Each technology includes a description, practical application, related projects, and a qualitative experience level — not invented percentages.`,
      sources: skills.map((s) => `Expertise: ${s.name}`),
    };
  }

  if (/(learn|learning|currently|study|studying|master)/.test(q)) {
    const group = bestMatch(question, content.learning.groups, (g) => [
      g.title,
      g.description,
      ...g.items,
    ]);

    if (group) {
      return {
        answer: `${group.title}: ${group.items.join("; ")}.`,
        sources: [`Learning: ${group.title}`],
      };
    }

    return {
      answer: content.learning.groups
        .map((g) => `${g.title}: ${g.items.join(", ")}.`)
        .join(" "),
      sources: ["Learning journey"],
    };
  }

  if (/(ai|artificial intelligence|llm|agent|machine learning)/.test(q)) {
    const aiCategory = skills.find((c) => c.id === "ai");
    if (aiCategory) {
      return {
        answer: `Yes — AI is a core area of exploration. ${aiCategory.description} The toolkit includes ${aiCategory.skills
          .map((s) => `${s.name} (${s.level.toLowerCase()})`)
          .join(", ")}. This is a learning and building area, not a claim of production-scale experience.`,
        sources: [`Expertise: ${aiCategory.name}`, "Learning journey"],
      };
    }
  }

  if (/(research|experiment|note|article)/.test(q)) {
    const entry = bestMatch(question, content.research, (r) => [
      r.title,
      r.category,
      r.summary,
      ...r.tags,
    ]);

    if (entry) {
      return {
        answer: `${entry.title} — ${entry.summary} Status: ${entry.status}.`,
        sources: [`Research: ${entry.title}`],
      };
    }

    return {
      answer: `The research lab currently contains: ${content.research
        .map((r) => `${r.title} (${r.status.toLowerCase()})`)
        .join(", ")}. These are notes and questions in progress, not finished claims.`,
      sources: content.research.map((r) => `Research: ${r.title}`),
    };
  }

  if (/(education|university|college|school|degree|futb|babura)/.test(q)) {
    return {
      answer: `${profile.name} studies at ${content.education.institution}, ${content.education.department}, as an ${content.education.level.toLowerCase()}. Academic interests include ${content.education.interests.join(", ")}.`,
      sources: ["Education"],
    };
  }

  if (/(experience|nexim|bank|internship|job|work history)/.test(q)) {
    return {
      answer: `${content.experience.company} — ${content.experience.department}. ${content.experience.summary} Role and duration details are pending confirmation and can be updated in the admin studio.`,
      sources: ["Experience"],
    };
  }

  if (/(contact|email|reach|hire|collaborat|connect|linkedin|github)/.test(q)) {
    return {
      answer: `You can reach ${profile.firstName} at ${profile.email}. ${content.contact.collaboration} Professional links: ${profile.socials
        .map((s) => `${s.label} (${s.url})`)
        .join(", ")}.`,
      sources: ["Contact", "Social links"],
    };
  }

  if (/(resume|cv|download)/.test(q)) {
    return {
      answer: `A resume is available at ${profile.resumeUrl}. It is generated from the current portfolio content, so the public copy stays consistent with the site.`,
      sources: ["Resume"],
    };
  }

  if (/(philosophy|ambition|goal|future|career)/.test(q)) {
    return {
      answer: `The stated philosophy is: “${content.about.philosophy}” Career ambitions include ${content.about.ambitions.join(
        " ",
      )}`,
      sources: ["About"],
    };
  }

  if (/(beyond|hobb|interest|personal|life|book)/.test(q)) {
    return {
      answer: `${content.beyond.intro} ${content.beyond.pillars
        .map((p) => `${p.title}: ${p.description}`)
        .join(" ")}`,
      sources: ["Beyond technology"],
    };
  }

  return {
    answer:
      "I can answer from the verified portfolio content — about Abdussamad, his education, technical focus, projects, research, learning journey, and contact details. I don't have that specific detail yet, and I won't invent it. Try asking about a project, a technology, or how to get in touch.",
    sources: ["Verified portfolio content"],
  };
}