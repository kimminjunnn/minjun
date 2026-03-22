"use client";

import { useState } from "react";
import mockData from "@/data/mockData";
import AccordionItemCss from "./AccordionItemCss";
import styles from "./Accordion.module.scss";

const Accordion = () => {
  const [currentTabId, setCurrentTabId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setCurrentTabId((prevId) => (prevId === id ? null : id));
  };

  return (
    <>
      <ul className={styles.list}>
        {mockData.map(({ id, title, description }) => (
          <AccordionItemCss
            key={id}
            title={title}
            description={description}
            current={currentTabId === id}
            toggle={() => toggleItem(id)}
          />
        ))}
      </ul>
    </>
  );
};

export default Accordion;
