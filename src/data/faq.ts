export interface FAQItem {
  id: string;
  category: "counseling" | "visas" | "costs" | "universities" | "general";
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: "f1",
    category: "general",
    question: "What services do you provide?",
    answer: "We offer end-to-end overseas education guidance: 1-on-1 profile evaluation, country selection, university shortlisting, statement of purpose (SOP) & essay mentoring, application filing, scholarship negotiation, visa processing with mock interviews, and pre-departure/post-arrival onboarding across 25+ countries."
  },
  {
    id: "f2",
    category: "costs",
    question: "Do you really provide 100% free counseling?",
    answer: "Yes! Our initial counseling and application guidance is designed to be transparent with zero hidden advisory charges. Speak with our team to understand any university application fees or third-party costs (tests, visa fees, translations) that apply to your destination."
  },
  {
    id: "f3",
    category: "universities",
    question: "Which countries and universities do you support?",
    answer: "We support over 25 destination countries including the USA, UK, Canada, Australia, Germany, France, Ireland, Netherlands, New Zealand, Singapore, UAE, Switzerland, Italy, Spain, Austria, Poland, Hungary, and more, guiding applications across accredited public and private universities."
  },
  {
    id: "f4",
    category: "counseling",
    question: "How can I get started?",
    answer: "Getting started is simple. Submit an enquiry on our Contact page or click 'Let’s talk' anywhere on the site. An advisor will follow up to schedule your personalized profile discussion and country planning session."
  },
  {
    id: "f5",
    category: "visas",
    question: "What is your student visa success rate?",
    answer: "Ideation Education Services has maintained a 98.4% visa approval rate across 300+ guided applications since 2015. Our advisors conduct careful financial verification, review sponsor affidavits, and run 1-on-1 mock interview prep before your appointment."
  },
  {
    id: "f6",
    category: "costs",
    question: "Are there low-cost or tuition-free countries to study abroad?",
    answer: "Yes! Germany offers tuition-free higher education at all public universities. Italy provides regional DSU scholarships that cover 100% tuition plus €6,000+ living grants. Hungary offers the Stipendium Hungaricum full scholarship, and public universities in Austria and France offer very low tuition fees (€1,000 - €3,000/year)."
  },
  {
    id: "f7",
    category: "visas",
    question: "Can I work while studying abroad?",
    answer: "In almost all our 25 partner countries, international students are legally allowed to work part-time (typically 20 hours per week during academic semesters, and full-time 40 hours per week during vacations and holidays). Countries like Australia offer 48 hours per fortnight, and Germany allows 140 full days per year."
  },
  {
    id: "f8",
    category: "counseling",
    question: "I have backlogs or a low GPA. Can I still study abroad?",
    answer: "Yes. Many reputed international universities evaluate applicants holistically. If your GPA is lower, we offset it by highlighting strong work experience, portfolio projects, GRE/GMAT scores, and a compelling, reflective Statement of Purpose that explains your academic growth."
  }
];
