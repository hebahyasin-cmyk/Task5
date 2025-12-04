// chatgpt generated this custom hook, but still dumb
// i had to fix many things

export default function useMortgageCalculator() {
  const calculateMortgage = ({ amount, rate, years, type }) => {

    const P = parseInt(amount);
    const annual = parseFloat(rate) / 100;
    const r = annual / 12;
    const n = +(years) * 12;

    if (!P || !r || !n) return null;

    let monthlyPayment = 0;

    if (type === "interest") {
      monthlyPayment = P * r;
    } else {
      monthlyPayment =
        (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
    }

    return {
      monthlyPayment,
      totalRepayment: monthlyPayment * n,
      totalInterest: monthlyPayment * n - P,
    };
  };

  return { calculateMortgage };
}
