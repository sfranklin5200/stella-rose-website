/*
 * ============================================================
 *  STELLA ROSE COLLECTIONS: EDIT YOUR CONTENT HERE
 * ============================================================
 *
 *  This is the only file you need to change to update the
 *  Collections page. The page layout reads everything from here.
 *
 *  Quick rules:
 *  - Keep the quote marks around text: "like this".
 *  - Keep the commas at the end of each line.
 *  - Any text that starts with "[PLACEHOLDER" is shown on the page
 *    with a dotted underline so you can spot what is unfinished.
 *    Replace the whole thing, brackets included.
 *  - To add an image, upload it to the website folder and put its
 *    path in "src", for example "/images/collection-1.jpg".
 *    Leave "src" empty ("") to show no image.
 *    Keep images under about 300 KB (JPG or WebP, ~1200px wide)
 *    so the page stays fast on phones.
 *  - Leave a "buttonUrl" empty ("") and the button shows but
 *    cannot be clicked. No payments or checkout are connected.
 *
 *  Availability options (use exactly one of these words):
 *    "available"     shows "Available"
 *    "limited"       shows "Limited"
 *    "coming-soon"   shows "Coming soon"
 *    "sold-out"      shows "Sold out" and disables the button
 *  You can override the wording with "availabilityLabel".
 *
 *  Card color ("theme"), use exactly one of these words:
 *    "purple"      deep purple
 *    "crimson"     dark crimson
 *    "cranberry"   bright cranberry (the standout card)
 *    "gold"        champagne gold (the Inner Circle)
 * ============================================================
 */

window.STELLA_COLLECTIONS = {

  /* ---------- Top of the page ---------- */
  hero: {
    eyebrow: "The Stella Rose Collection",
    heading: "Collections",
    subheading: "Explore the Stella Rose collection.",
    // Optional hero image. Leave src empty ("") to show the rose ornament instead.
    image: {
      src: "/collections/collections-hero.jpg",
      alt: "Dark roses, burgundy velvet ribbon and gold candle holders"
    }
  },

  /* ---------- Collection cards (shown in this order) ---------- */
  collections: [
    {
      name: "[PLACEHOLDER: Collection name]",
      price: 25,
      description: "[PLACEHOLDER: Short description of this collection.]",
      includes: [
        "[PLACEHOLDER: Included item]",
        "[PLACEHOLDER: Included item]"
      ],
      image: { src: "", alt: "" },
      theme: "purple",
      availability: "coming-soon",
      availabilityLabel: "",
      featured: false,      // true = highlighted border, like a "most popular" pick
      badge: "",            // optional small ribbon, e.g. "New"
      buttonText: "[PLACEHOLDER: Button text]",
      buttonUrl: ""
    },
    {
      name: "[PLACEHOLDER: Collection name]",
      price: 50,
      description: "[PLACEHOLDER: Short description of this collection.]",
      includes: [
        "[PLACEHOLDER: Included item]",
        "[PLACEHOLDER: Included item]"
      ],
      image: { src: "", alt: "" },
      theme: "crimson",
      availability: "coming-soon",
      availabilityLabel: "",
      featured: false,
      badge: "",
      buttonText: "[PLACEHOLDER: Button text]",
      buttonUrl: ""
    },
    {
      name: "[PLACEHOLDER: Collection name]",
      price: 75,
      description: "[PLACEHOLDER: Short description of this collection.]",
      includes: [
        "[PLACEHOLDER: Included item]",
        "[PLACEHOLDER: Included item]"
      ],
      image: { src: "", alt: "" },
      theme: "cranberry",
      availability: "coming-soon",
      availabilityLabel: "",
      featured: true,
      badge: "[PLACEHOLDER: Ribbon text]",
      buttonText: "[PLACEHOLDER: Button text]",
      buttonUrl: ""
    },
    {
      name: "Inner Circle",
      price: 150,
      description: "[PLACEHOLDER: Short description of this collection.]",
      includes: [
        "[PLACEHOLDER: Included item]",
        "[PLACEHOLDER: Included item]"
      ],
      image: { src: "", alt: "" },
      theme: "gold",
      availability: "coming-soon",
      availabilityLabel: "",
      featured: false,
      badge: "",
      buttonText: "[PLACEHOLDER: Button text]",
      buttonUrl: ""
    }
  ],

  /* ---------- Frequently asked questions ---------- */
  faq: [
    { question: "[PLACEHOLDER: Question]", answer: "[PLACEHOLDER: Answer]" },
    { question: "[PLACEHOLDER: Question]", answer: "[PLACEHOLDER: Answer]" },
    { question: "[PLACEHOLDER: Question]", answer: "[PLACEHOLDER: Answer]" }
  ],

  /* ---------- Policy sections ----------
     Each one is a title plus a list of paragraphs.
     Nothing here has been decided yet. Please have your final
     terms, refund and privacy wording reviewed before launch. */
  policies: [
    {
      id: "turnaround",
      title: "Turnaround times",
      paragraphs: ["[PLACEHOLDER: How long each collection takes to be delivered.]"]
    },
    {
      id: "terms",
      title: "Terms and conditions",
      paragraphs: ["[PLACEHOLDER: General terms and conditions.]"]
    },
    {
      id: "refunds",
      title: "Cancellations and refunds",
      paragraphs: ["[PLACEHOLDER: Cancellation and refund policy.]"]
    },
    {
      id: "privacy",
      title: "Privacy",
      paragraphs: ["[PLACEHOLDER: How customer information is collected, used and protected.]"]
    }
  ],

  /* ---------- Contact ----------
     "type" can be "email", "link" or "text". */
  contact: {
    title: "Contact",
    intro: "[PLACEHOLDER: A short line inviting people to get in touch.]",
    items: [
      { label: "Email", type: "email", value: "" },
      { label: "[PLACEHOLDER: Other contact method]", type: "text", value: "" }
    ]
  }
};
