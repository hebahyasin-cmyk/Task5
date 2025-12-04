import "./Results.css"
import IllustrationEmpty from "/src/assets/images/illustration-empty.svg";
export default function ResultsEmpty() {
  return (
    <div className="results-container">
      <img src={IllustrationEmpty} alt="" />
      <span className="results-title">Results shown here</span>
      <p className="results-description">Complete the form and click "calculate repayments" to see what your monthly repayments would be</p>
    </div>
  );
}
