import React from "react";
import "./Header.css";
import Link from "next/link";
import UserApi from "@/entities/user/api/UserApi";
import { setAccessToken } from "@/shared/lib/axiosInstance";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useReduxHooks";
import { logoutThunk } from "@/entities/user/api/UserThunk";

export default function Header() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);

  async function logoutHandler() {
    dispatch(logoutThunk());
  }

  return (
    <header>
      <nav>
        <Link href="/" className="navlink">
          Домашняя
        </Link>
        <Link href="/tasks" className="navlink">
          Задачи
        </Link>
        <Link href="/counters" className="navlink">
          Счётчики
        </Link>
        <Link href="/chat" className="navlink">
          Чат
        </Link>
        {user?.id ? (
          <>
            <Link href="/auth" className="navlink" onClick={logoutHandler}>
              Выход
            </Link>
            <p>{user?.name}</p>
          </>
        ) : (
          <Link href="/auth" className="navlink">
            Вход
          </Link>
        )}
      </nav>
    </header>
  );
}
