export interface Question {
  question: string;
  answer: string;
}
export const questionData: Question[] = [
  {
    question: "How can I place an order on StyleLoom?",
    answer:
      "Ordering is easy! Simply browse our website, add items to your cart, and proceed to checkout. Follow the prompts to enter your details and complete your purchase.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, PayPal, and Apple Pay for fast and secure payments.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping typically takes 5-7 business days. Express options are also available at checkout.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Yes! Once your order ships, you’ll receive a tracking number via email so you can monitor your delivery.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return window for all unused items in their original packaging. Please visit our Returns page for full details.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes, we ship to over 50 countries worldwide. International shipping rates apply and will be shown at checkout.",
  },
];
