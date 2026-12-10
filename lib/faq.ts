export interface FaqItem {
  category: string;
  q: string;
  a: string;
}

export const faqs: FaqItem[] = [
  {
    category: "Buying",
    q: "Do I need an account to buy on Gali?",
    a: "Yes. You create a buyer account, choose your campus and verify your email. Your feed then shows listings from that campus.",
  },
  {
    category: "Buying",
    q: "How do I pay for an item?",
    a: "You pay through Paystack using a card, bank transfer or the options Paystack shows you. All prices are in Naira and the total is shown before you pay.",
  },
  {
    category: "Buying",
    q: "Is my money released to the seller straight away?",
    a: "No. The seller's share is held by our payment partner until you meet, inspect the item and share the handoff code. The seller is only paid after you confirm.",
  },
  {
    category: "Buying",
    q: "What is the handoff code?",
    a: "It is a short code created for your order after payment. Show that you have inspected the item first, then share the code to release the seller's payment.",
  },
  {
    category: "Buying",
    q: "What if the item is not as described?",
    a: "Do not share the handoff code. Open a dispute from your order or contact support through the pill in the app. The funds stay held while the issue is reviewed.",
  },
  {
    category: "Buying",
    q: "What if the seller does not show up?",
    a: "Keep the handoff code. Since payment has not been released, you can cancel the order and request a refund from the order page.",
  },
  {
    category: "Buying",
    q: "How do refunds work?",
    a: "If the order is still within 24 hours and the seller has not been paid, the refund is processed through Paystack automatically. After the seller has been paid, an admin verifies the case and records the Paystack refund reference before it is marked settled.",
  },
  {
    category: "Buying",
    q: "Can I buy from another campus?",
    a: "Your feed is filtered to your active campus. You can change campus from the campus pill in the navigation, and the feed updates with that campus's listings.",
  },
  {
    category: "Buying",
    q: "Why can't I mix items from two campuses in one cart?",
    a: "One order has one handoff location. If you add an item from another campus, the app offers to keep your current cart or clear it and add the new item.",
  },
  {
    category: "Buying",
    q: "Are there extra buyer fees?",
    a: "Buyer protection is shown as free at checkout. The total you see before payment is the amount Paystack charges you.",
  },
  {
    category: "Buying",
    q: "Can I pay with cash?",
    a: "No. Gali uses Paystack so every payment and refund has a record. Cash deals arranged outside the app are not protected.",
  },
  {
    category: "Buying",
    q: "Where can I see my orders?",
    a: "Open the Account area and choose Orders. Each order shows its status, items, handoff details and the actions available to you.",
  },
  {
    category: "Selling",
    q: "Is Gali free for sellers?",
    a: "Yes. There is no plan to buy, no listing fee and no subscription. You only pay a 5% platform fee when a sale completes.",
  },
  {
    category: "Selling",
    q: "How many items can I list?",
    a: "There is no plan-based listing limit and no plan-based photo limit. List what you can deliver on your campus.",
  },
  {
    category: "Selling",
    q: "What can I sell on Gali?",
    a: "Textbooks, gadgets, fashion, food and other items allowed on your campus. If your campus rules disallow it, do not list it.",
  },
  {
    category: "Selling",
    q: "How do I get a verified seller badge?",
    a: "Submit your matriculation number, department, level and student ID from the seller workspace. An admin reviews the details and sets your verification status.",
  },
  {
    category: "Selling",
    q: "When do I get paid?",
    a: "After the buyer confirms the handoff with the code, your share is paid through your registered Paystack payout details. You can see pending and available balances in the seller workspace.",
  },
  {
    category: "Selling",
    q: "Can I edit or remove a listing?",
    a: "Yes. Open Products in the seller workspace to edit price, stock, photos and description, or to delist and delete an item.",
  },
  {
    category: "Selling",
    q: "Can I list different sizes or options?",
    a: "Yes. Variable products with attributes and variations are available to every seller. Set price and stock for each option.",
  },
  {
    category: "Selling",
    q: "How do I choose a handoff zone?",
    a: "Your campus has a list of handoff zones. Choose one in your store settings so buyers know where to meet you.",
  },
  {
    category: "Selling",
    q: "Can I sell on more than one campus?",
    a: "Your store is tied to your main campus. Products carry that campus, and buyers can only combine items from a single campus in one order.",
  },
  {
    category: "Selling",
    q: "Will buyers see my WhatsApp number?",
    a: "Only if you add a phone number to your store. The storefront chat button is then shown for buyers who want to ask about an item.",
  },
  {
    category: "Selling",
    q: "Can I see sales analytics?",
    a: "Yes. The seller workspace shows orders, earnings and commission breakdowns without any plan upgrade.",
  },
  {
    category: "Safety and disputes",
    q: "Is Gali escrow backed?",
    a: "Funds are held by our payment partner and released only after the buyer confirms the handoff. This protects both sides while the deal completes.",
  },
  {
    category: "Safety and disputes",
    q: "How are students verified?",
    a: "Sellers submit campus credentials that an admin reviews. Your campus account also determines which local feed you see.",
  },
  {
    category: "Safety and disputes",
    q: "Can I meet a seller anywhere?",
    a: "Use a public handoff zone on your campus. The order shows the selected zone so both sides know where to meet.",
  },
  {
    category: "Safety and disputes",
    q: "What should I check before sharing the handoff code?",
    a: "Check that the item matches the listing, that it works and that you are satisfied. The code releases payment and cannot be undone.",
  },
  {
    category: "Safety and disputes",
    q: "Does Gali handle order handoff on WhatsApp?",
    a: "No. Payment, handoff codes and refunds happen inside Gali. Sellers may add a WhatsApp button for pre-sale questions about their store.",
  },
  {
    category: "Account",
    q: "What password rules apply?",
    a: "Use at least 10 characters with three character types, and avoid names, email parts or common patterns.",
  },
  {
    category: "Account",
    q: "I did not get a verification email. What do I do?",
    a: "Check your spam folder, then use Resend verification on the sign in screen. If it still does not arrive, report it with the support pill.",
  },
  {
    category: "Account",
    q: "How do I reset my password?",
    a: "Use the reset link on the sign in screen. We send a reset link to your registered email address.",
  },
  {
    category: "Account",
    q: "How do I change my campus?",
    a: "Use the campus pill in the navigation. The feed, categories and handoff zones switch to the campus you choose.",
  },
  {
    category: "Account",
    q: "Are my bank details shown to buyers?",
    a: "No. Payout details are used to pay you after a completed handoff and are not part of your public storefront.",
  },
  {
    category: "Support",
    q: "How do I contact Gali support?",
    a: "Open the support pill in the app, website or admin. It has a WhatsApp link, this FAQ page and a report form.",
  },
  {
    category: "Support",
    q: "How do I report a bug or request a feature?",
    a: "Open the support pill, choose Bug or Feature request, fill in the page, details and email, then send. You will see a confirmation in the same panel.",
  },
  {
    category: "Support",
    q: "Will I get a reply to my report?",
    a: "Reports are stored in the admin support queue and a notification is logged. If a reply is needed, support uses the email you provided.",
  },
  {
    category: "Support",
    q: "Where can I read more guides?",
    a: "Start with How it works on the marketing site and this FAQ. The support pill links to both kinds of help.",
  },
];
