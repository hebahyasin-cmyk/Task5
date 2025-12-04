import Button from "../buttons/Button";
import CalculatorIcon from "/src/assets/images/icon-calculator.svg";
import useMortgageCalculator from "../../hooks/seMortgageCalculator";
import "./Calculator.css";

export default function CalculatorForm({ formMethods, resultFunc }) {
  const { register, handleSubmit, formState } = formMethods;
  const { errors } = formState;
  const { calculateMortgage } = useMortgageCalculator();

  const onSubmit = (data) => {
    console.log("submitted");
    const result = calculateMortgage({
      amount: data.amount,
      rate: data.interest, 
      years: data.term,
      type: data.type,
    });
    console.log(result);
    resultFunc(result);
  };
  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <div className="form-field">
        <label className="form-field-label" htmlFor="amount">
          Mortgage Amount
        </label>
        <div
          className={
            errors.amount
              ? "form-field-input-box error"
              : "form-field-input-box"
          }
        >
          <div
            className={
              errors.amount
                ? "form-field-input-unit error"
                : "form-field-input-unit"
            }
          >
            £
          </div>
          <input
            type="text"
            id="amount"
            {...register("amount", {
              required: "This Field is required",
              pattern: {
                value: /^\d{1,3}(?:[.,]\d{3})*(?:[.,]\d+)?$/,
                message: "Numbers only",
              },
            })}
          />
        </div>
        {errors.amount && (
          <span className="error-message">{errors.amount.message}</span>
        )}
      </div>

      <div className="form-field-container">
        <div className="form-field">
          <label className="form-field-label" htmlFor="term">
            Mortgage Term
          </label>
          <div
            className={
              errors.term
                ? "form-field-input-box error"
                : "form-field-input-box"
            }
          >
            <div
              className={
                errors.term
                  ? "form-field-input-unit error"
                  : "form-field-input-unit"
              }
            >
              years
            </div>
            <input
              type="text"
              id="term"
              {...register("term", {
                required: "This Field is required",
                pattern: {
                  value: /^[0-9]+$/,
                  message: "Numbers only",
                },
              })}
            />
          </div>
          {errors.term && (
            <span className="error-message">{errors.term.message}</span>
          )}
        </div>

        <div className="form-field">
          <label className="form-field-label" htmlFor="interest">
            Interest Rate
          </label>
          <div
            className={
              errors.interest
                ? "form-field-input-box error"
                : "form-field-input-box"
            }
          >
            <div
              className={
                errors.interest
                  ? "form-field-input-unit error"
                  : "form-field-input-unit"
              }
            >
              %
            </div>
            <input
              type="text"
              id="interest"
              {...register("interest", {
                required: "This Field is required",
                pattern: {
                  value: /^\d{1,3}(,\d{3})*(\.\d+)?$/,
                  message: "Numbers only",
                },
              })}
            />
          </div>
          {errors.interest && (
            <span className="error-message">{errors.interest.message}</span>
          )}
        </div>
      </div>

      <div className="form-field">
        <label className="form-field-label" htmlFor="repayment">
          Mortgage Type
        </label>
        <div className="form-field-radio-box">
          <div className="form-field-input-box">
            <input
              type="radio"
              id="repayment"
              {...register("type", {
                required: "This Field is required",
              })}
            />
            <label>Repayment</label>
          </div>
          <div className="form-field-input-box">
            <input
              className="form-field-input-box"
              type="radio"
              id="interest"
              {...register("type", {
                required: "This Field is required",
              })}
            />
            <label htmlFor="interest">Interest Only</label>
          </div>
        </div>
        {errors.type && (
          <span className="error-message">{errors.type.message}</span>
        )}
      </div>

      <Button
        variant="primary"
        title="Calculate Payments"
        type="submit"
        icon={CalculatorIcon}
      />
    </form>
  );
}
