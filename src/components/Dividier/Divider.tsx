import styles from "./Divider.module.css";

interface DividerProps {
  orientation: "horizontal" | "vertical";
  size?: string;
}

const Divider = ({ orientation, size = "100%" }: DividerProps) => {
  return (
    <div
      aria-hidden="true"
      className={styles[orientation]}
      style={{ "--divider-size": size } as React.CSSProperties}
    />
  );
};

export default Divider;
