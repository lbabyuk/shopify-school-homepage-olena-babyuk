const FAQ_DETAILS_INFO = [
  {
    summary: "What are Nike's delivery options?",
    text: `When you shop Nike online, either in the Nike App or on
                Nike.com, you can return items that are unworn and unwashed and
                still have their product tags attached within 30 days of
                purchase (some exceptions apply). That includes custom Nike By
                You sneakers.`,
  },
  {
    summary: "What is Nike's returns policy?",
    text: `When you shop Nike online, either in the Nike App or on
                Nike.com, you can return items that are unworn and unwashed and
                still have their product tags attached within 30 days of
                purchase (some exceptions apply). That includes custom Nike By
                You sneakers.`,
  },
  {
    summary: "Where is my Nike order?",
    text: `When you shop Nike online, either in the Nike App or on
                Nike.com, you can return items that are unworn and unwashed and
                still have their product tags attached within 30 days of
                purchase (some exceptions apply). That includes custom Nike By
                You sneakers.`,
  },
  {
    summary: "How do I find the right size and fit?",
    text: `When you shop Nike online, either in the Nike App or on
                Nike.com, you can return items that are unworn and unwashed and
                still have their product tags attached within 30 days of
                purchase (some exceptions apply). That includes custom Nike By
                You sneakers.`,
  },
];

const createFaqDetails = () => {
  const faqContainer = document.querySelector("#faq-details");

  faqContainer.innerHTML = FAQ_DETAILS_INFO.map(
    (detail) => `
  <details >
    <summary>${detail.summary}</summary>
    <p>${detail.text}</p>
  </details>
`
  ).join("");

  faqContainer.addEventListener("toggle", (e) => {
    const target = e.target;
    if (target.tagName.toLowerCase() === "details" && target.open) {
      faqContainer.querySelectorAll("details").forEach((other) => {
        if (other !== target) other.removeAttribute("open");
      });
    }
  });
};
createFaqDetails();
