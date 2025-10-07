import React, { useReducer, type ChangeEvent, type FormEvent } from 'react';

// Tentukan initialState untuk form
type FormState = {
  name: string;
  email: string;
  password: string;
};

const initialFormState: FormState = {
  name: '',
  email: '',
  password: '',
};

// Definisikan ActionType untuk setiap tindakan yang mungkin diambil
type FormAction =
  | { type: 'UPDATE_FIELD'; field: keyof FormState; value: string }
  | { type: 'RESET' };

// Reducer function untuk form
function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return { ...state, [action.field]: action.value }; // Update berdasarkan field yang diberikan
    case 'RESET':
      return initialFormState; // Reset semua input ke initialState
    default: {
      const _exhaustiveCheck: never = action;
      throw new Error(`Unhandled action type: ${_exhaustiveCheck}`);
    }
  }
}

export const FormWithReducer: React.FC = () => {
  const [state, dispatch] = useReducer(formReducer, initialFormState);

  // Handler untuk setiap perubahan input
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'UPDATE_FIELD',
      field: e.target.name as keyof FormState,
      value: e.target.value,
    });
  };

  // Handler untuk submit form
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form Data:', state);
    // Lakukan submit atau tindakan lain di sini
    dispatch({ type: 'RESET' }); // Reset setelah submit
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={state.name}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={state.email}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          value={state.password}
          onChange={handleChange}
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
};