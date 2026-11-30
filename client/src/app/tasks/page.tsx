"use client";

import { useCallback, useEffect, useState } from "react";
import "./page.css";
import TaskApi from "@/entities/task/api/TaskApi";
import TaskCard from "@/entities/task/ui/TaskCard";
import type { Task } from "@/entities/task/model";

import { useTasks } from "@/entities/task";
import { useAppSelector } from "@/shared/hooks/useReduxHooks";

import { useForm, SubmitHandler } from "react-hook-form";
import { TaskSchema, taskSchema } from "@/entities/task/model/taskSchema";
import { zodResolver } from "@hookform/resolvers/zod";

export default function TasksPage() {
  // локальное состояние не нужно - им управляет React Hook Form
  // const [newTask, setNewTask] = useState({ title: "", text: "" });

  // функция для управления локальным состоянием не нужна - им управляет React Hook Form
  // function taskHandler(event: React.ChangeEvent<HTMLInputElement>) {
  //   setNewTask((current) => ({
  //     ...current,
  //     [event.target.name]: event.target.value,
  //   }));
  // }

  const { user } = useAppSelector((state) => state.user);

  const { state, getAllTasks, addTask, deleteTask, updateTask } = useTasks();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskSchema>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: "", text: "" },
    mode: "onChange",
  });

  useEffect(() => {
    getAllTasks();
  }, []);

  // console.log({...register('title')});

  // useEffect(()=> {}) - без массива зависимостей callback в useEffect выполняется при каждом изменении компонента (изменились пропсы, состояние, перерисовался родительский компонент)

  // useEffect(()=> {}, []) - с пустым массивом зависимостей callback в useEffect отработает ровно 1 раз при монтировании компонента в DOM-дерево (при первой отрисовке)

  // useEffect(()=> {}, [state]) - с массивом зависимостей callback в useEffect отработает каждый раз при изменении зависимостей

  // функция для добавления задачи - нужно переработать, event.preventDefault() не нужен
  // async function addTaskHandler(event: React.SubmitEvent<HTMLFormElement>) {
  //   event.preventDefault(); // отключает поведение по умолчанию
  //   await addTask(newTask);

  //   setNewTask({ title: "", text: "" });
  // }

  const addTaskHandler: SubmitHandler<TaskSchema> = async (data) => {
    await addTask(data);
    reset();
  };

  // useCallback - это хук React, который кэширует функцию и не создает ее заново при каждом рендере
  const deleteTaskHandler = useCallback(async function (id: number) {
    await deleteTask(id);
  }, []);

  return (
    <div className="app-container">
      <form onSubmit={handleSubmit(addTaskHandler)} className="task-form">
        <input type="text" {...register("title")} />
        {errors.title && <p>{errors.title.message}</p>}
        <input type="text" {...register("text")} />
        {errors.text && <p>{errors.text.message}</p>}
        <button disabled={isSubmitting}>
          {isSubmitting ? "Добавление..." : "Добавить"}
        </button>
      </form>
      <div className="todo-container">
        {state.tasks.map((task) => (
          <TaskCard
            task={task}
            key={task.id}
            deleteTask={deleteTaskHandler}
            user={user}
          />
        ))}
      </div>
    </div>
  );
}
