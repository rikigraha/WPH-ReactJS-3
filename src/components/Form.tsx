import React, { useState } from "react";

// Form versi tidak direkomendasikan (menggunakan onClick pada button)
const IncorrectForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleClick = () => {
    console.log(`Name: ${name}, Email: ${email}`);
  };

  return (
    <div>
      <label htmlFor="name">name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <label htmlFor="email">email</label>
      <input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleClick}>submit</button>
    </div>
  );
};

// Form versi direkomendasikan (menggunakan onSubmit pada form)
const CorrectForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(`Name: ${name}, Email: ${email}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <label htmlFor="email">email</label>
      <input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit">submit</button>
    </form>
  );
};

// Komponen utama yang merender kedua versi form
const Form = () => {
  return (
    <div>
      <IncorrectForm />
      <CorrectForm />
    </div>
  );
};

export default Form;