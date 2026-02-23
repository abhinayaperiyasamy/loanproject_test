import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [customers, setCustomers] = useState([]);
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/customers/")
      .then(res => {
        setCustomers(res.data);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://127.0.0.1:8000/api/payments/", {
      account_number: accountNumber,
      payment_amount: amount
    }).then(res => {
      setMessage("Payment Successful!");
    }).catch(err => {
      setMessage("Payment Failed!");
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Loan Details</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Account No</th>
            <th>Issue Date</th>
            <th>Interest</th>
            <th>Tenure</th>
            <th>EMI Due</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c, index) => (
            <tr key={index}>
              <td>{c.account_number}</td>
              <td>{c.issue_date}</td>
              <td>{c.interest_rate}</td>
              <td>{c.tenure}</td>
              <td>{c.emi_due}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Make Payment</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Account Number"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="number"
          placeholder="EMI Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">Pay EMI</button>
      </form>

      <h3>{message}</h3>
    </div>
  );
}

export default App;