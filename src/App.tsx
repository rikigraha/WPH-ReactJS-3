/* eslint-disable @typescript-eslint/no-explicit-any */
// import { useState } from "react";
// import FetchUseEffect from "./components/FetchUseEffect";
// import FetchUseEffectDetail from "./components/FetchUseEffectDetail";
// import Map from "./components/Map";
// import useCounter from "./hooks/useCounter";
import useCounter from "./hooks/useCounter";
import useInput from "./hooks/useInput";
import useFetch from "./hooks/useFetch";
import Form from "./components/Form";
import Form2 from "./components/Form2";
import UseReducerComponent from "./components/UseReducerComponent";
import { FormWithReducer } from "./components/FormWithUseReducer";


// eslint-disable-next-line @typescript-eslint/no-unused-vars
function App() {
  // Gunakan useCounter
  const { count, increment, decrement, reset } = useCounter(0);

  // Gunakan useInput untuk email
  const {
    value: emailValue,
    onChange: onEmailChange,
    reset: resetEmail,
  } = useInput();

  // Gunakan useInput untuk password
  const {
    value: passwordValue,
    onChange: onPasswordChange,
    reset: resetPassword,
  } = useInput();

  const { data, loading, error } = useFetch({
    url: `${import.meta.env.VITE_PUBLIC_API_URL}/users`,
    method: "GET",
  });

  return (
    <>
      {/* Penggunaan useCounter */}
      <div className="flex gap-2 mb-4">
        <button onClick={decrement}>-</button>
        <h1>{count}</h1>
        <button onClick={increment}>+</button>
        <button onClick={reset}>Reset</button>
      </div>

      {/* Penggunaan useInput */}
      <form action="">
        <input
          type="email"
          value={emailValue}
          onChange={onEmailChange}
          placeholder="email"
        />

        <input
          type="password"
          value={passwordValue}
          onChange={onPasswordChange}
          placeholder="password"
        />

        <div className="flex gap-2 mt-2">
          <button type="button" onClick={resetEmail}>
            Reset Email
          </button>
          <button type="button" onClick={resetPassword}>
            Reset Password
          </button>
        </div>
      </form>

      {/* penggunaan useFetch */}
      {loading && <h1>Loading...</h1>}
      {error && <h1>{JSON.stringify(error)}</h1>}
      <ul>
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-explicit-any
        {data.map((user: any) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
        </ul>
        <p>=====================</p>
        {/* Form Tsx */}
        <Form />
        <Form2 />
        <UseReducerComponent />
        <p>=======================</p>
        <UseReducerComponent />
        <p>=======================</p>
        <FormWithReducer />
        <p>========================</p>
        environment variable    
      </>
  );
}

export default App;
