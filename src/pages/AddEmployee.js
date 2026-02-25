import { useState } from "react";
import api from "../api";

export default function AddEmployee() {

  const [form, setForm] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    department: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => {
    api.post("employees/", form)
      .then(() => {
        alert("Employee Added");
        window.location.href = "/";
      })
      .catch(err => {
        alert(JSON.stringify(err.response.data));
      });
  };

  return (
    <div>
      <h2>Add Employee</h2>

      <input name="employee_id" placeholder="Employee ID" onChange={handleChange} /><br /><br />
      <input name="full_name" placeholder="Full Name" onChange={handleChange} /><br /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br /><br />
      <input name="department" placeholder="Department" onChange={handleChange} /><br /><br />

      <button onClick={submit}>Add Employee</button>
    </div>
  );
}