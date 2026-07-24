export interface ChatData {
  keywords: string[];
  answerEn: string;
  answerTa: string;
  route?: string;
}

export const chatbotData: ChatData[] = [
  {
    keywords: ["membership", "join", "member", "உறுப்பினர்", "உறுப்பினர் சேர"],
    answerEn:
      "You can become a GMVKM Trust member by visiting the Membership page and filling out the registration form.",
    answerTa:
      "GMVKM அறக்கட்டளையின் உறுப்பினராக சேர Membership பக்கத்தில் உள்ள படிவத்தை பூர்த்தி செய்யவும்.",
    route: "/membership",
  },

  {
    keywords: ["donate", "donation", "upi", "நன்கொடை", "கொடை"],
    answerEn:
      "You can support GMVKM Trust through UPI or Bank Transfer. Visit the Donation page for details.",
    answerTa:
      "UPI அல்லது வங்கி பரிமாற்றம் மூலம் நன்கொடை வழங்கலாம். மேலும் தகவலுக்கு Donation பக்கத்தைப் பாருங்கள்.",
    route: "/donate",
  },

  {
  keywords: [
    "gallery",
    "photos",
    "images",
    "photo",
    "pictures",
    "கேலரி",
    "புகைப்படங்கள்",
    "படங்கள்"
  ],
  answerEn:
    "You can explore all photos and memories of GMVKM Trust on our Gallery page.",
  answerTa:
    "GMVKM அறக்கட்டளையின் அனைத்து புகைப்படங்கள் மற்றும் நினைவுகளை Gallery பக்கத்தில் காணலாம்.",
  route: "/gallery",
},

  {
    keywords: ["contact", "phone", "mobile", "email", "தொடர்பு"],
    answerEn:
      "You can contact GMVKM Trust through the Contact page or call the numbers listed there.",
    answerTa:
      "Contact பக்கத்தில் உள்ள தொலைபேசி எண்கள் அல்லது மின்னஞ்சல் மூலம் எங்களை தொடர்புகொள்ளலாம்.",
    route: "/contact",
  },

  {
    keywords: ["branch", "branches", "location", "address", "முகவரி", "கிளை"],
    answerEn:
      "Our branch addresses are available on the Branches page.",
    answerTa:
      "எங்கள் அனைத்து கிளைகளின் முகவரியும் Branches பக்கத்தில் உள்ளது.",
    route: "/branches",
  },

  {
    keywords: ["meditation", "yoga", "training", "தியானம்", "யோகா"],
    answerEn:
      "GMVKM Trust regularly conducts meditation and yoga sessions for all age groups.",
    answerTa:
      "GMVKM அறக்கட்டளை அனைத்து வயதினருக்கும் தியானம் மற்றும் யோகா பயிற்சிகளை நடத்துகிறது.",
  },

  {
    keywords: ["vision", "mission", "about", "about trust", "அறக்கட்டளை"],
    answerEn:
      "GMVKM Trust works towards social service, spiritual growth, youth development, and community welfare.",
    answerTa:
      "GMVKM அறக்கட்டளை சமூக சேவை, ஆன்மீக வளர்ச்சி, இளைஞர் முன்னேற்றம் மற்றும் மக்கள் நலனுக்காக செயல்படுகிறது.",
    route: "/about",
  },

  {
    keywords: ["volunteer", "service", "சேவை", "தன்னார்வலர்"],
    answerEn:
      "You can join us as a volunteer. Visit the Volunteer page or contact our team.",
    answerTa:
      "தன்னார்வலராக இணைய Volunteer பக்கத்தைப் பாருங்கள் அல்லது எங்களை தொடர்புகொள்ளுங்கள்.",
    route: "/volunteer",
  },

  {
    keywords: ["hello", "hi", "vanakkam", "ஹலோ", "வணக்கம்"],
    answerEn:
      "Hello 👋 Welcome to GMVKM Trust. How can I help you today?",
    answerTa:
      "🙏 வணக்கம்! GMVKM அறக்கட்டளைக்கு வரவேற்கிறோம். உங்களுக்கு எப்படி உதவலாம்?",
  },

  {
    keywords: ["thanks", "thank you", "நன்றி"],
    answerEn:
      "You're welcome! 😊 Have a wonderful day.",
    answerTa:
      "நன்றி! 😊 உங்கள் நாள் இனிதாக அமைய வாழ்த்துகள்.",
  },
];