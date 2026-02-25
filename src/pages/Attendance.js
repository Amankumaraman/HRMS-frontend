import { useEffect, useState } from "react";
import api from "../api";

export default function Attendance() {

  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    employee: "",
    date: "",
    status: "Present",
  });

  useEffect(() => {
    api.get("employees/")
      .then(res => setEmployees(res.data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => {
    api.post("attendance/", form)
      .then(() => alert("Attendance marked"))
      .catch(() => alert("Attendance already marked"));
  };

  return (
    <div>
      <h2>Mark Attendance</h2>

      <select name="employee" onChange={handleChange}>
        <option>Select Employee</option>
        {employees.map(e => (
          <option key={e.id} value={e.id}>
            {e.full_name}
          </option>
        ))}
      </select>

      <br /><br />

      <input type="date" name="date" onChange={handleChange} />

      <br /><br />

      <select name="status" onChange={handleChange}>
        <option>Present</option>
        <option>Absent</option>
      </select>

      <br /><br />

      <button onClick={submit}>Submit</button>
    </div>
  );
}