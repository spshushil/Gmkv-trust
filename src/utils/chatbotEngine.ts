import { teamMembers } from "../data/team";
import { chatbotData } from "../data/chatbot";

export type ReplyResult =
  | {
      type: "member";
      data: (typeof teamMembers)[number];
    }
  | {
      type: "faq";
      data: (typeof chatbotData)[number];
    }
  | null;

export function findBestReply(question: string): ReplyResult {
  const input = question.toLowerCase();

  for (const member of teamMembers) {
    const searchStrings = [
      member.name.en.toLowerCase(),
      member.name.ta,
      member.role.en.toLowerCase(),
      member.role.ta,
      member.id.toLowerCase(),
    ];

    if (
      searchStrings.some(
        (text) => input.includes(text.toLowerCase()) || text.toLowerCase().includes(input)
      )
    ) {
      return {
        type: "member",
        data: member,
      };
    }
  }

  for (const faq of chatbotData) {
    if (faq.keywords.some((k) => input.includes(k.toLowerCase()))) {
      return {
        type: "faq",
        data: faq,
      };
    }
  }

  return null;
}