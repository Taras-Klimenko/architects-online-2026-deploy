import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className="app-container">
      <h1>Синий кит</h1>
      <Image src="/whale.jpg" alt="Кит" width={500} height={300}/>
    </div>
  );
}
