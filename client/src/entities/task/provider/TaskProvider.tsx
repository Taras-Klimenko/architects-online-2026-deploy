"use client";

import { useReducer } from "react";
import {
  initialTaskState,
  NewTaskType,
  TaskActionType,
  TaskContextType,
  TaskStateType,
} from "../model";
import TaskApi from "../api/TaskApi";
import { TaskContext } from "../context/TaskContext";

function taskReducer(
  state: TaskStateType,
  action: TaskActionType,
): TaskStateType {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };

    case "SET_ERROR":
      return { ...state, error: action.payload };

    case "CLEAR_ERROR":
      return { ...state, error: null };

    case "SET_TASKS":
      return { ...state, tasks: action.payload };

    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.payload] };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task,
        ),
      };

    default:
      return state;
  }
}

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialTaskState);

  async function getAllTasks() {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const response = await TaskApi.getAllTasks();
      dispatch({ type: "SET_TASKS", payload: response.data });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Ошибка при загрузке задач" });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  async function addTask(task: NewTaskType) {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const response = await TaskApi.addTask(task);
      dispatch({ type: "ADD_TASK", payload: response.data });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Ошибка при добавлении задачи" });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  async function deleteTask(id: number) {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      await TaskApi.deleteTask(id);
      dispatch({ type: "DELETE_TASK", payload: id });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Ошибка при удалении задачи" });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  async function updateTask(id: number, task: NewTaskType) {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const response = await TaskApi.updateTask(id, task);
      dispatch({ type: "UPDATE_TASK", payload: response.data });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Ошибка при обновлении задачи" });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  const contextValue: TaskContextType = {
    state,
    dispatch,
    getAllTasks,
    addTask,
    deleteTask,
    updateTask,
  };

  return (
    <TaskContext.Provider value={contextValue}>{children}</TaskContext.Provider>
  );
}
