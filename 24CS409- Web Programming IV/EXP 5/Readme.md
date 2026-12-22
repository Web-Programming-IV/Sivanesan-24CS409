Exno:5 
FORM VALIDATION AND ERROR HANDLING IN 
REACT 
 
Aim 
To implement client-side form validation and server error handling in React for the 
PharmaStock Connect "Add employee" form, using controlled components, state management 
and event handlers. 
 
Algorithm 
1. Create a functional component named AddEmployeeForm that receives the shop ID 
as a prop. 
2. Define the form fields (name, email, phone, password, confirm password) and render 
them using the map() function. 
3. Store the field values, error messages, touched fields, busy status, server error and 
success message using the useState hook. 
4. Create a validate() function that checks required fields, email format, Indian mobile 
number format, password length and strength, and password match. 
5. Update the field value in an onChange handler and re-validate the field once it has 
been touched. 
6. Mark a field as touched and display its error message in an onBlur handler. 
7. On form submission, prevent the default action, validate all fields and stop if any error 
exists. 
8. If the form is valid, send the data to the backend API and disable the submit button 
while the request is running. 
9. Handle server errors: show a duplicate email error (409) under the email field and any 
other error in a message banner. 
10. Display a success message and reset the form after the employee is added, then run 
the application and verify each case. 
 
Software Required 
• MongoDB 
• Node.js 
• Express.js 
• React 
 
Program 
1. Add Employee Form – pages/owner/AddEmployeeForm.jsx 
import { useState } from "react"; 
import api from "../../services/api"; 
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
const PHONE_RE = /^(\+91)?[6-9]\d{9}$/; 
const FIELDS = [ 
["name", "Full name", "text"], 
["email", "Email", "email"], 
["phone", "Phone number", "tel"], 
["password", "Password", "password"], 
["confirm", "Confirm password", "password"], 
]; 
// Validate all fields and return an object of error messages 
const validate = (v) => { 
const e = {}; 
if (!v.name.trim()) e.name = "Name is required"; 
else if (v.name.trim().length < 2) e.name = "Name must be at least 2 characters"; 
if (!v.email.trim()) e.email = "Email is required"; 
else if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address"; 
if (!v.phone.trim()) e.phone = "Phone number is required"; 
else if (!PHONE_RE.test(v.phone.trim())) 
e.phone = "Enter a valid 10-digit Indian mobile number"; 
if (!v.password) e.password = "Password is required"; 
else if (v.password.length < 8) e.password = "Password must be at least 8 characters"; 
else if (!/[A-Za-z]/.test(v.password) || !/\d/.test(v.password)) 
e.password = "Password must contain letters and numbers"; 
if (v.confirm !== v.password) e.confirm = "Passwords do not match"; 
return e; 
}; 
const empty = { name: "", email: "", phone: "", password: "", confirm: "" }; 
export default function AddEmployeeForm({ shopId }) { 
const [values, setValues] = useState(empty); 
const [errors, setErrors] = useState({}); 
const [touched, setTouched] = useState({}); 
const [busy, setBusy] = useState(false); 
const [serverError, setServerError] = useState(""); 
const [success, setSuccess] = useState(""); 
const handleChange = (e) => { 
const next = { ...values, [e.target.name]: e.target.value }; 
setValues(next); 
if (touched[e.target.name]) setErrors(validate(next)); 
}; 
const handleBlur = (e) => { 
setTouched({ ...touched, [e.target.name]: true }); 
setErrors(validate(values)); 
}; 
const handleSubmit = async (e) => { 
e.preventDefault(); 
setServerError(""); 
setSuccess(""); 
const found = validate(values); 
setErrors(found); 
setTouched(Object.fromEntries(FIELDS.map(([name]) => [name, true]))); 
if (Object.keys(found).length) return; 
setBusy(true); 
try { 
const { confirm, ...payload } = values; 
await api.post(`/shops/${shopId}/employees`, payload); 
setSuccess("Employee added successfully"); 
setValues(empty); 
setTouched({}); 
setErrors({}); 
} catch (err) { 
const message = err.response?.data?.message || "Unable to add employee"; 
if (err.response?.status === 409) setErrors({ email: message }); 
else setServerError(message); 
} finally { 
setBusy(false); 
} 
}; 
return ( 
<form onSubmit={handleSubmit} noValidate 
className="w-full max-w-md rounded-xl bg-white p-8 shadow"> 
<h1 className="text-2xl font-bold">Add employee</h1> 
<p className="mb-6 text-slate-500">Create an employee account for your shop</p> 
{serverError && ( 
<p className="mb-4 rounded bg-red-50 p-3 text-sm text-red
700">{serverError}</p> 
)} 
{success && ( 
<p className="mb-4 rounded bg-green-50 p-3 text-sm text-green
700">{success}</p> 
)} 
{FIELDS.map(([name, label, type]) => { 
const showError = touched[name] && errors[name]; 
return ( 
<label key={name} className="mb-4 block text-sm font-medium"> 
{label} 
<input name={name} type={type} value={values[name]} 
onChange={handleChange} onBlur={handleBlur} 
className={`mt-1 w-full rounded border p-2 ${ 
showError ? "border-red-500" : "border-slate-300" 
}`} /> 
{showError && <span className="text-xs text-red
600">{errors[name]}</span>} 
</label> 
); 
})} 
<button disabled={busy} 
className="mt-2 w-full rounded bg-brand-600 p-2 text-white disabled:opacity
60"> 
{busy ? "Saving…" : "Add employee"} 
</button> 
</form> 
); 
} 
2. Using the Form – owner employees page 
import AddEmployeeForm from "./AddEmployeeForm"; 
// Inside the owner employees page 
<AddEmployeeForm shopId={shop._id} /> 

Result 
Thus, form validation and error handling were implemented successfully in React for the 
Pharma Stock Connect "Add employee" form. The form displayed field-level validation errors, 
handled the server's duplicate email error and showed a success message for valid data.  
