const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;
const simpleInterest = (P, r, t) => {
  return P * r * t;
};
const compoundInterest = (P, R, N, t) => {
  return P * Math.pow(1 + R / N, N * t);
};
