export const STAGES = [
  { n: 1, name: "New Life", from: 1, to: 10 },
  { n: 2, name: "Walking with God", from: 11, to: 19 },
  { n: 3, name: "My Church Family", from: 20, to: 27 },
  { n: 4, name: "Standing Strong", from: 28, to: 36 },
  { n: 5, name: "Relationships and Home", from: 37, to: 42 },
  { n: 6, name: "Calling, Work and Hope", from: 43, to: 50 },
];
export const stageOf = (num: number) => STAGES.find((s) => num >= s.from && num <= s.to)!;
export const SERIES = "Commit Thou to Faithful Men";
