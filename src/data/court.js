export const courts = [
  "5v5_A",
  "5v5_B",
  "5v5_C",
  "7v7_A",
  "7v7_B",
];

export const overlaps = {
  "7v7_A": ["5v5_A", "5v5_B"],
  "7v7_B": ["5v5_B", "5v5_C"],

  "5v5_A": ["7v7_A"],
  "5v5_B": ["7v7_A", "7v7_B"],
  "5v5_C": ["7v7_B"],
};