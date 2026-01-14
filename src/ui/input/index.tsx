import type { InputHTMLAttributes } from "react";

type props = {
  props: InputHTMLAttributes<HTMLInputElement>;
};
const Input = (props: props) => {
  return <input type="text" {...props} />;
};

export default Input;
