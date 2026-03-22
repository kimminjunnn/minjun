import Link from "next/link";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.page}>
      <h1>메인 페이지</h1>

      <Link href="/playground" className={styles.button}>
        Route Playground
      </Link>
    </div>
  );
}
