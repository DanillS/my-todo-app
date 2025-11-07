import { Todo } from "@/types/todo";


const TodoItem = ({ task, isCompleted }: Todo )=> {
    return (
        <li className={`flex items-center justify-between p-3 border rounded-md ${isCompleted ? 'bg-green-100 line-through text-gray-500' : 'bg-gray-50'}`}>
            <span className="text-lg">{task}</span>
            {/* Кнопки для удаления и переключения статуса */}
            <div>
                <button className="ml-2 text-sm bg-blue-500 hover:bg-blue-600 text-white font-bold py-1 px-3 rounded">
                    {isCompleted ? 'Не выполнено' : 'Выполнено'}
                </button>
                <button className="ml-2 text-sm bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded">
                Удалить
                </button>
            </div>
        </li>
    )
}

export default TodoItem