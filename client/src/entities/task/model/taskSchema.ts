import { z } from 'zod';

const forbiddenWords = ['спать', 'есть', 'пить', 'удалять аккаунт'];

function noForbiddenWords(value: string): boolean {

    return !forbiddenWords.some(word => value.toLowerCase().includes(word))
}

export const taskSchema = z.object({

    title:
        z
            .string()
            .trim()
            .min(3, { message: 'Название задачи должно быть не менее 3 символов' })
            .max(100, { message: 'Название задачи должно быть не более 100 символов' })
            .refine(noForbiddenWords, { message: 'Название задачи не должно содержать запрещенные слова' }),

    text:
        z
            .string()
            .trim()
            .min(3, { message: 'Описание задачи должно быть не менее 3 символов' })
            .max(100, { message: 'Описание задачи должно быть не более 100 символов' })
            .refine(noForbiddenWords, { message: 'Описание задачи не должно содержать запрещенные слова' })
})

export type TaskSchema = z.infer<typeof taskSchema>;