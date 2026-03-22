import Accordion_1 from "@/components/accordion/Accordion_1";
import Accordion_2 from "@/components/accordion/Accordion_2";
import styles from "./page.module.scss";

export default function AccordionPage() {
  return (
    <div className={styles.container}>
      <h1>Page Accordion</h1>

      <div>
        <h2>useState를 통해 선택한 내용만 렌더링하는 방식의 아코디언</h2>
        <Accordion_1 />
        <ul>
          <li>이 경우 검색엔진에 제공할 정보의 질이 떨어짐</li>
        </ul>
      </div>

      <div>
        <h2>CSS로 숨김/보임 처리한 아코디언</h2>
        <Accordion_2 />
        <ul>
          <li>아코디언을 접어도 DOM이 살아있음</li>
          <li>개발자 도구에서 확인 가능</li>
        </ul>
      </div>
    </div>
  );
}
