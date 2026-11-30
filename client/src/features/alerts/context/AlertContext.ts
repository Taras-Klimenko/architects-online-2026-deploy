"use client";

import { createContext } from 'react';
import { AlertContextType } from '../model';


// создание контекста оповещений
// undefined - это значение по умолчанию, которое будет использоваться, если обращаемся к контексту из-за пределов провайдера
export const AlertContext = createContext<AlertContextType | undefined>(undefined)