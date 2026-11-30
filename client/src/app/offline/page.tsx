"use client";

import "./page.css";

export default function OfflinePage() {
  return (
    <div className="offline-page">
      <div className="offline-card">
        <h1>Нет подключения к интернету</h1>
        <p>
          Похоже, вы сейчас оффлайн. Проверьте соединение с сетью и попробуйте
          обновить страницу.
        </p>
        <button
          type="button"
          className="offline-retry-btn"
          onClick={() => window.location.reload()}
        >
          Попробовать снова
        </button>
      </div>
    </div>
  );
}
