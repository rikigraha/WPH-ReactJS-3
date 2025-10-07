import { useState, type ChangeEvent } from "react";

const useInput = (initValue: string = "") => {
  const [value, setValue] = useState(initValue);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const reset = () => {
    setValue(initValue);
  };

  return {
    value,
    onChange,
    reset,
  };
};

export default useInput;