import Brand from "@/components/Header/Brand";
import Container from "@/components/Container/Container";

import styles from "./Header.module.css";

const Header = () => {
  return (
    <div className={styles.header}>
      <Container className={styles.container}>
				<div style={{ position: "relative" }}>
        	<Brand />
				</div>
      </Container>
    </div>
  );
};

export default Header;
