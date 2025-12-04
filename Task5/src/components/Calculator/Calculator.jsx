import Button from "../buttons/Button";
import "./Calculator.css"
import CalculatorForm from "./CalculatorForm";
import { useForm } from "react-hook-form";

export default function Calculator({resultFunc=()=>{}}) {
  const formMethods = useForm();

  return (
    <div className="calculator-container">
      <div className="calculator-header">
        <h2> Mortgage Calculator</h2>
        <Button
          variant="secondary"
          title="Clear All"
          onClickFun={() => formMethods.reset()}
        />
      </div>

      <CalculatorForm formMethods={formMethods} resultFunc={resultFunc} />
    </div>
  );
}