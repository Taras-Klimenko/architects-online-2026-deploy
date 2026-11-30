"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./SignInForm.css";
import FormInput from "@/shared/ui/FormInput/FormInput";
import UserApi from "@/entities/user/api/UserApi";
import { setAccessToken } from "@/shared/lib/axiosInstance";
import { useAppDispatch } from "@/shared/hooks/useReduxHooks";
import { loginThunk } from "@/entities/user/api/UserThunk";

export default function SignInForm() {
  const initialValue = { email: "", password: "" };
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [signInData, setSignInData] = useState(initialValue);

  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSignInData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  async function loginHandler(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const action = await dispatch(loginThunk(signInData));

    if (loginThunk.rejected.match(action)) {
      return;
    }

    router.push("/");
    setSignInData(initialValue);
  }

  return (
    <div>
      <form className="form" onSubmit={loginHandler}>
        <FormInput
          placeholder=" "
          name="email"
          type="email"
          required
          onChange={inputHandler}
          value={signInData.email}
          label="Почта"
        />
        <FormInput
          placeholder=" "
          name="password"
          type="password"
          required
          onChange={inputHandler}
          value={signInData.password}
          label="Пароль"
        />
        <button className="form-action-button">Войти</button>
      </form>
    </div>
  );
}
