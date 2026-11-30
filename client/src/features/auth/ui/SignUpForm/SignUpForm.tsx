"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./SignUpForm.css";
import FormInput from "@/shared/ui/FormInput/FormInput";
import UserApi from "@/entities/user/api/UserApi";
import { setAccessToken } from "@/shared/lib/axiosInstance";
import { useAppDispatch } from "@/shared/hooks/useReduxHooks";
import { registerThunk } from "@/entities/user/api/UserThunk";

export default function SignUpForm() {
  const initialValue = { name: "", email: "", password: "" };
  const router = useRouter();

  const dispatch = useAppDispatch();

  const [signUpData, setSignUpData] = useState(initialValue);

  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSignUpData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  async function signUpHandler(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const action = await dispatch(registerThunk(signUpData));

    if (registerThunk.rejected.match(action)) {
      return;
    }

    router.push("/");
    setSignUpData(initialValue);
  }

  return (
    <div>
      <form className="form" onSubmit={signUpHandler}>
        <FormInput
          placeholder=" "
          name="name"
          type="text"
          required
          onChange={inputHandler}
          value={signUpData.name}
          label="Имя"
        />
        <FormInput
          placeholder=" "
          name="email"
          type="email"
          required
          onChange={inputHandler}
          value={signUpData.email}
          label="Почта"
        />
        <FormInput
          placeholder=" "
          name="password"
          type="password"
          required
          onChange={inputHandler}
          value={signUpData.password}
          label="Пароль"
        />
        <button className="form-action-button">Зарегистрироваться</button>
      </form>
    </div>
  );
}
