"use client";

import "./page.css";
import Counter from "@/widgets/Counter/Counter";
import { useAlerts } from "@/features/alerts";

export default function CountersPage() {
  const { dispatch } = useAlerts();
  return (
    <div className="app-container">
      <Counter counterName={"Тарас"} />
      <Counter counterName={"Женя"} />
      <button
        onClick={() =>
          dispatch({ type: "SHOW_SUCCESS", payload: { message: "Успех" } })
        }
      >
        Успех
      </button>
      <button
        onClick={() =>
          dispatch({ type: "SHOW_ERROR", payload: { message: "Ошибка" } })
        }
      >
        Ошибка
      </button>
      <button
        onClick={() =>
          dispatch({
            type: "SHOW_WARNING",
            payload: { message: "Предупреждение" },
          })
        }
      >
        Предупреждение
      </button>
      <button
        onClick={() =>
          dispatch({ type: "SHOW_INFO", payload: { message: "Информация" } })
        }
      >
        Информация
      </button>
    </div>
  );
}
