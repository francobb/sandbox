import { useState } from "preact/hooks";

/*
 Implement a useBoolean hook that manages a boolean state,
 with additional convenience utility methods.
*/
const useBoolean = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);

  const setFalse = () => setValue(false);
  const setTrue = () => setValue(true);

  return {
    setFalse,
    setTrue,
    value
  }
}

export default useBoolean