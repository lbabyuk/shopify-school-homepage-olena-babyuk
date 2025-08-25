const FOOTER_DETAILS_INFO = [
  {
    title: "Resources",
    links: [
      { text: "Find a Store", href: "#" },
      { text: "Nike Journal", href: "#" },
      { text: "Become a Member", href: "#" },
      { text: "Feedback", href: "#" },
      { text: "Promo Codes", href: "#" },
    ],
  },
  {
    title: "Help",
    links: [
      { text: "Get Help", href: "#" },
      { text: "Order Status", href: "#" },
      { text: "Shipping and Delivery", href: "#" },
      { text: "Returns", href: "#" },
      { text: "Payment Options", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { text: "About Nike", href: "#" },
      { text: "News", href: "#" },
      { text: "Careers", href: "#" },
      { text: "Investors", href: "#" },
      { text: "Sustainability", href: "#" },
    ],
  },
  {
    title: "Menu",
    links: [
      { text: "New & Featured", href: "#" },
      { text: "Men", href: "#" },
      { text: "Women", href: "#" },
      { text: "Kids", href: "#" },
    ],
  },
];

const createFooterDetails = () => {
  const container = document.querySelector(".footer-nav-details");
  if (!container) return;
  container.innerHTML = FOOTER_DETAILS_INFO.map(
    (detail) => `
        <details>
          <summary>${detail.title}</summary>
          <ul class="footer-nav-list">
            ${detail.links
              .map(
                (link) => `
              <li class="footer-list-item">
                <a class="footer-link" href="${link.href}">${link.text}</a>
              </li>
            `
              )
              .join("")}
          </ul>
        </details>
      `
  ).join("");
};

const createFooterNavigation = () => {
  const wrapper = document.querySelector(".footer-nav-wrapper");
  if (!wrapper) return;
  wrapper.innerHTML = FOOTER_DETAILS_INFO.map(
    (detail) => `
         <div class="footer-nav">
          <p class="footer-nav-title">${detail.title}</p>
          <ul class="footer-nav-list">
            ${detail.links
              .map(
                (link) => `
              <li class="footer-list-item">
                <a class="footer-link" href="${link.href}">${link.text}</a>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      `
  ).join("");
};

const initFooter = () => {
  createFooterDetails();
  createFooterNavigation();
};

initFooter();
