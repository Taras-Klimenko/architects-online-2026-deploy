"use client";

import AppLayout from "./AppLayout";
import { useEffect, useState } from "react";
import { useAppDispatch } from "@/shared/hooks/useReduxHooks";
import { refreshThunk } from "@/entities/user/api/UserThunk";

export default function UserProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(refreshThunk());
  }, []);

  return <AppLayout>{children}</AppLayout>;
}
