import styles from "./AccordionItem.module.scss";

type AccordionItemProps = {
  title: string;
  description: string;
  current: boolean;
  toggle: () => void;
};

const AccordionItemCss = ({
  title,
  description,
  current,
  toggle,
}: AccordionItemProps) => {
  return (
    <li
      className={`${styles.item} ${styles.item2} ${current ? styles.current : ""}`}
    >
      <button type="button" className={styles.button} onClick={toggle}>
        {title}
        <span className={current ? styles.iconOpen : styles.icon}>+</span>
      </button>
      <div className={styles.content}>{description}</div>
    </li>
  );
};

export default AccordionItemCss;
