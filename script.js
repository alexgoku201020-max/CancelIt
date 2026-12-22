document.querySelector(".container")?.animate(
  [
    { opacity: 0, transform: "translateY(12px)" },
    { opacity: 1, transform: "translateY(0)" }
  ],
  { duration: 700, easing: "ease-out" }
);
