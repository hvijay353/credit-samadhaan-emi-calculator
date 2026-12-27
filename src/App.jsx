import { useState } from 'react';
import './App.css';

function App() {

  // Store user input
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [tenure, setTenure] = useState('');

  // Format numbers in Indian currency format
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(amount);
  };

  // Validate inputs
  const errors = {};

  if (loanAmount === '') {
    errors.loanAmount = 'Please enter loan amount';
  } else if (!Number.isFinite(Number(loanAmount)) ||
             Number(loanAmount) <= 0) {
    errors.loanAmount = 'Loan amount must be greater than zero';
  }

  if (interestRate === '') {
    errors.interestRate = 'Please enter interest rate';
  } else if (!Number.isFinite(Number(interestRate)) ||
             Number(interestRate) < 0 ||
             Number(interestRate) > 100) {
    errors.interestRate = 'Interest rate must be between 0 and 100';
  }

  if (tenure === '') {
    errors.tenure = 'Please enter loan tenure';
  } else if (!Number.isFinite(Number(tenure)) ||
             Number(tenure) <= 0 ||
             Number(tenure) > 50) {
    errors.tenure = 'Tenure must be between 0 and 50 years';
  }

  // Check whether all inputs are valid
  const isValid = Object.keys(errors).length === 0;

  // Calculate EMI
  let emi = 0;
  let totalInterest = 0;
  let totalPayment = 0;

  if (isValid) {
    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(tenure);

    const monthlyRate = annualRate / (12 * 100);
    const months = years * 12;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const power = Math.pow(1 + monthlyRate, months);

      emi =
        (principal * monthlyRate * power) /
        (power - 1);
    }

    totalPayment = emi * months;
    totalInterest = totalPayment - principal;
  }

  return (
    <div className="app-container">
      <div className="calculator-card">

        <h1>Loan EMI Calculator</h1>

        <p className="subtitle">
          Calculate your monthly loan repayment
        </p>

        <div className="input-group">
          <label>Loan Amount (₹)</label>

          <input
            type="number"
            min="0"
            step="any"
            placeholder="Enter loan amount"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
          />

          {errors.loanAmount && (
            <p className="error">{errors.loanAmount}</p>
          )}
        </div>

        <div className="input-group">
          <label>Annual Interest Rate (%)</label>

          <input
            type="number"
            min="0"
            max="100"
            step="any"
            placeholder="Enter interest rate"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
          />

          {errors.interestRate && (
            <p className="error">{errors.interestRate}</p>
          )}
        </div>

        <div className="input-group">
          <label>Loan Tenure (Years)</label>

          <input
            type="number"
            min="0"
            max="50"
            step="any"
            placeholder="Enter tenure"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />

          {errors.tenure && (
            <p className="error">{errors.tenure}</p>
          )}
        </div>

        <div className="result-section">

          <h2>Monthly EMI</h2>

          <h1>
            {isValid ? formatCurrency(emi) : '₹0.00'}
          </h1>

          <div className="result-row">
            <span>Principal Amount</span>
            <strong>
              {isValid
                ? formatCurrency(Number(loanAmount))
                : '₹0.00'}
            </strong>
          </div>

          <div className="result-row">
            <span>Total Interest</span>
            <strong>
              {isValid ? formatCurrency(totalInterest) : '₹0.00'}
            </strong>
          </div>

          <div className="result-row">
            <span>Total Payment</span>
            <strong>
              {isValid ? formatCurrency(totalPayment) : '₹0.00'}
            </strong>
          </div>

        </div>

        <p className="footer">
          © 2026 Credit Samadhaan | EMI Calculator
        </p>

      </div>
    </div>
  );
}

export default App;