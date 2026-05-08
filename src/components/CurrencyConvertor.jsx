import React, { useState } from 'react';
import './currency-convertor.css';

const CurrencyConverter = () => {
    const [amount, setAmount] = useState(1);
    const [from, setFrom] = useState("USD");
    const [to, setTo] = useState("INR");
    const [result, setResult] = useState(0);

    const convertCurrency = async () => {
        try {
            const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
            const data = await res.json();
            const rate = data.rates[to];
            setResult((amount * rate).toFixed(2));
        } catch (error) {
            alert("API Error! Please try again later.");
        }
    };

    return (
        <div className="currencyConvertor">
            <div className="converter-card">
                <h2 className="title">Global Exchange</h2>

                <div className="input-group">
                    <label>Amount</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </div>

                <div className="selection-group">
                    <div className="select-box">
                        <label>From</label>
                        <select value={from} onChange={(e) => setFrom(e.target.value)}>
                            <option value="USD">USD - USA</option>
                            <option value="INR">INR - India</option>
                            <option value="EUR">EUR - Europe</option>
                            <option value="GBP">GBP - UK</option>
                            <option value="AED">AED - Dubai</option>
                            <option value="JPY">JPY - Japan</option>
                            <option value="CAD">CAD - Canada</option>
                            <option value="AUD">AUD - Australia</option>
                        </select>
                    </div>

                    <div className="select-box">
                        <label>To</label>
                        <select value={to} onChange={(e) => setTo(e.target.value)}>
                            <option value="INR">INR - India</option>
                            <option value="USD">USD - USA</option>
                            <option value="EUR">EUR - Europe</option>
                            <option value="GBP">GBP - UK</option>
                            <option value="AED">AED - Dubai</option>
                            <option value="JPY">JPY - Japan</option>
                            <option value="CAD">CAD - Canada</option>
                            <option value="AUD">AUD - Australia</option>
                        </select>
                    </div>
                </div>

                <div className="result-area">
                    <p>Converted Amount:</p>
                    <h1>{result} {to}</h1>
                </div>

                <button className="convert-btn" onClick={convertCurrency}>
                    GET EXCHANGE RATE
                </button>
            </div>
        </div>
    );
};

export default CurrencyConverter;