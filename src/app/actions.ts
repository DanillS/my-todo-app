'use server'

import { revalidatePath } from "next/cache"
import { Todo } from "@/types/todo"

// Imitation darabase on server
const serverTodos: Todo[] = [
    { id: '1', task: 'Изучить App Router in Next.js', isCompleted: false, createdAt: new Date() },
    { id: '2', task: 'Создать Todo List', isCompleted: false, createdAt: new Date() }

]