import ResultsCard from "./ResultsCard";

export default function ResultsActive({total=0, monthly=0}) {
  return (
    <div className="results-container active">
          <span className="results-title">Your results</span>
          <p className="results-description">Your results are shown below based on the information you provided. To adjust the results, edit the form and click "calculate repayments" again.</p>
          <ResultsCard total={total} monthly={monthly}/>
    </div>
  );
}
