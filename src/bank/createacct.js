  import { useState } from "react";

  function CreateAccount({ accounts, setAccounts }) {
    const [name, setName] = useState("");
    const [dob, setDob] = useState("");
    const [gender, setGender] = useState("");
    const [email, setEmail] = useState("");
    const [state, setState] = useState("");
    const [city, setCity] = useState("");
    const [balance, setBalance] = useState("");
    const [aadhaar, setAadhaar] = useState("");
    const [pan, setPan] = useState("");
    const [password, setPassword] = useState("");
    const [accType, setAccType] = useState("");   

    const stateCityData = {
      TamilNadu: ["Chennai", "Tirupur", "Coimbatore", "Madurai", "Trichy"],
      Kerala: ["Kochi", "Trivandrum", "Kozhikode"],
      Karnataka: ["Bangalore", "Mysore", "Mangalore"],
      AndhraPradesh: ["Vijayawada", "Vizag", "Guntur"],
    };

    const generateAccountNumber = () => {
      const bankCode = "10";
      const branchCode = Math.floor(100 + Math.random() * 900);
      const customer = Math.floor(100000 + Math.random() * 900000);
      return bankCode + branchCode + customer;
    };

    const handleSubmit = (e) => {
      e.preventDefault();

      if (aadhaar.length !== 12) {
        alert("Aadhaar number must be exactly 12 digits");
        return;
      }

      if (pan.length !== 8) {
        alert("PAN number must be exactly 8 characters");
        return;
      }

      if (password.length !== 4) {
        alert("Password must be exactly 4 digits");
        return;
      }

      const newAccount = {
        id: generateAccountNumber(),
        name: name.trim(),
        dob,
        gender,
        email,
        aadhaar,
        pan,
        state,
        city,
        balance: Number(balance),
        password,
        type: accType,          
        transactions: []
      };

      const updated = [...accounts, newAccount];
      setAccounts(updated);
      localStorage.setItem("accounts", JSON.stringify(updated));

      alert(
        `Account Created 🎉
  Account Number: ${newAccount.id}
  Name: ${newAccount.name}
  Type: ${newAccount.type}`
      );

      setName("");
      setDob("");
      setGender("");
      setEmail("");
      setAadhaar("");
      setPan("");
      setState("");
      setCity("");
      setBalance("");
      setPassword("");
      setAccType("");   
    };

    return (
      <div className="page-center">
        <div className="account-card">
          <h2>Create Account</h2>

          <form onSubmit={handleSubmit} className="account-form">
            <input
              placeholder="Full Name"
              value={name}
              onChange={(e) => {
                if (/^[A-Za-z\s]*$/.test(e.target.value)) {
                  setName(e.target.value);
                }
              }}
              required
            />

            <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} required />

            <select value={gender} onChange={(e) => setGender(e.target.value)} required>
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Aadhaar Number"
              value={aadhaar}
              maxLength={12}
              onChange={(e) => {
                if (/^\d*$/.test(e.target.value)) setAadhaar(e.target.value);
              }}
              required
            />

            <input
              type="text"
              placeholder="PAN Number"
              value={pan}
              maxLength={8}
              onChange={(e) => setPan(e.target.value.toUpperCase())}
              required
            />

            <select
              value={state}
              onChange={(e) => {
                setState(e.target.value);
                setCity("");
              }}
              required
            >
              <option value="">Select State</option>
              {Object.keys(stateCityData).map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              disabled={!state}
              required
            >
              <option value="">Select City</option>
              {state &&
                stateCityData[state].map((ct) => (
                  <option key={ct} value={ct}>{ct}</option>
                ))}
            </select>

            <input
              type="number"
              placeholder="Initial Balance"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              required
            />

            
            <select
              value={accType}
              onChange={(e) => setAccType(e.target.value)}
              required
            >
              <option value="">Account Type</option>
              <option value="Saving">Saving</option>
              <option value="Current">Current</option>
            </select>

            <input
              type="password"
              placeholder="Password"
              value={password}
              maxLength={4}
              onChange={(e) => {
                if (/^\d*$/.test(e.target.value)) setPassword(e.target.value);
              }}
              required
            />

            <button className="primary-btn">Create Account</button>
          </form>
        </div>
      </div>
    );
  }

  export default CreateAccount;