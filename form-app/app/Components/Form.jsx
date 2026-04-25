"use client";
import React from "react";

const Form = () => {
const [name, setName] = React.useState("");
const [email, setEmail] = React.useState("");
const [courseSelection, setCourseSelection] = React.useState("");
const [password, setPassword] = React.useState("");
const [confirmPassword, setConfirmPassword] = React.useState("");

return (
<div className="min-h-screen bg-gray-50 dark:bg-white-100 px-4">

{/* Header */}
<div className="py-4">
<h1 className="text-xl md:text-2xl font-semibold text-black dark:text-black text-center p-4 font-serif">Hope Tech Hub
</h1>
</div>

{/* Form Container */}
<div className="flex items-center justify-center">
<form className="w-full max-w-md bg-white dark:bg-gray-900 p-6 md:p-8 rounded-xl shadow-md space-y-4">
    <h1 className="text-xl md:text-xl font-bold text-white font-serif">Course Enrollment Form</h1>

<input
type="text"
placeholder="Name"
value={name}
onChange={(e) => setName(e.target.value)}
className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-800 dark:focus:ring-white"
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e) => setEmail(e.target.value)}
className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-800 dark:focus:ring-white"
/>

<select
value={courseSelection}
onChange={(e) => setCourseSelection(e.target.value)}
className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-gray-800 dark:text-black focus:outline-none focus:ring-2 focus:ring-gray-800 dark:focus:ring-white"
>
<option value="">Select a course</option>
<option value="web development">Web Development</option>
<option value="data science">Data Science</option>
<option value="design">UI/UX Design</option>
</select>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e) => setPassword(e.target.value)}
className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-800 dark:focus:ring-white"
/>

<input
type="password"
placeholder="Confirm Password"
value={confirmPassword}
onChange={(e) => setConfirmPassword(e.target.value)}
className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-800 dark:focus:ring-white"
/>

<p className="text-sm text-gray-600 dark:text-gray-300">
Hello, {name}! Welcome
</p>

<p className="text-sm">
{confirmPassword === ""
? ""
: confirmPassword === password
? <span className="text-green-500">✅ Passwords match</span>
: <span className="text-red-500">❌ Passwords do not match</span>}
</p>

<button
type="submit"
className="w-full py-2 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-700 transition duration-300 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-300"
>
Register
</button>
</form>
</div>

</div>
);
};

export default Form;