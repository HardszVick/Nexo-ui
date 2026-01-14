import type { HTMLAttributes, PropsWithChildren } from "react";

type props = {
  props: HTMLAttributes<HTMLDivElement>;
};

const Card = (props: PropsWithChildren<props>) => {
  return <div {...props.props}>{props.children}</div>;
};

export default Card;
