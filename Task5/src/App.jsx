import { useState } from 'react'
import './App.css'
import Calculator from './components/Calculator/Calculator'
import ResultsActive from './components/Results/ResultsActive';
import ResultsEmpty from './components/Results/ResultsEmpty';


export default function App() {
  const [result, setResult] = useState(null);

  return (
    <>
      <main>
        <section className="card">
          <Calculator resultFunc={setResult} />
          {result ? (
            <ResultsActive
              total={result.totalRepayment}
              monthly={result.totalInterest}
            />
          ) : (
            <ResultsEmpty />
          )}

          
        </section>
      </main>
    </>
  );
}

