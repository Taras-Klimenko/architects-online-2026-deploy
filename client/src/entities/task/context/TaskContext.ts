"use client"

import { createContext } from "react";
import { TaskContextType } from "../model";


export const TaskContext = createContext<TaskContextType | undefined>(undefined);