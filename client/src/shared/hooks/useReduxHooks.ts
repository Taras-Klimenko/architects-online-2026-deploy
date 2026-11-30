import { AppDispatch, RootState } from "@/app/store/store";
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";


// кастомные хуки Redux Toolkit со встроенной типизацией
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppDispatch: () => AppDispatch = useDispatch;