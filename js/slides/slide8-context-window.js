window.PRESENTATION_SLIDES = window.PRESENTATION_SLIDES || [];

window.PRESENTATION_SLIDES.push({
  id: "slide-8",
  title: "Context Window palyginimas",
  subtitle: "Kiek informacijos modeliai gali laikyti vienu metu",
  styleVariant: "context-comparison",
  chartImage: {
    src: "./media/Context_window.png",
    alt: "Context window chart"
  },
  comparisonColumns: [
    "Modelis",
    "Tokenai (Context Window)",
    "A4 puslapių ekvivalentas",
    "Fizinis informacijos mastas"
  ],
  modelComparison: [
    {
      model: "Gemini 3.1 Pro",
      tokens: "1,000,000",
      pages: "~1,500 puslapių",
      volume: "Visa medicininės literatūros lentyna arba 8-10 romanų."
    },
    {
      model: "Gemini 3.1 Flash",
      tokens: "1,000,000",
      pages: "~1,500 puslapių",
      volume: "Tas pats kiekis, bet su mažesniu samprotavimo gyliu."
    },
    {
      model: "GPT-5.4 Thinking",
      tokens: "400,000",
      pages: "~600 puslapių",
      volume: "Didelė disertacija arba 3-4 pilnos ligos istorijos."
    },
    {
      model: "GPT-5.3 Instant",
      tokens: "128,000",
      pages: "~180-200 puslapių",
      volume: "Didelės klinikos metinė ataskaita."
    }
  ]
});
