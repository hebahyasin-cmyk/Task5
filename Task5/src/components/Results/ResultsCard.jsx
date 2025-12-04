import "../Results/ResultsCard.css";

export default function ResultsCard({total=0 ,monthly=0}){
    return (
      <>
        <div className="behind">
          <div className="results-card">
            <div className="card-content">
              <span className="content-header">Your monthly repayments</span>
              <span className="monthly-repayment-value">
                £{monthly.toFixed(2)}
              </span>
            </div>
            <hr className="card-division-line" />
            <div className="card-content">
              <span className="content-header">
                Total you'll repay over the term
              </span>
              <span className="total-value">£{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </>
    );
}