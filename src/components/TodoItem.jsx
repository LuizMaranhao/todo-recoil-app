import { useRecoilState } from 'recoil';
import { todoListState } from '../state/atoms/todoAtoms';

const TodoItem = ({ item }) => {
  const [todoList, setTodoList] = useRecoilState(todoListState);
  const index = todoList.findIndex((listItem) => listItem === item);

  const deleteItem = () => {
    const newList = [
      ...todoList.slice(0, index),
      ...todoList.slice(index + 1),
    ];
    setTodoList(newList);
  };

  const toggleItemCompletion = () => {
    const newList = [
      ...todoList.slice(0, index),
      { ...item, isComplete: !item.isComplete },
      ...todoList.slice(index + 1),
    ];
    setTodoList(newList);
  };

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={item.isComplete}
        onChange={toggleItemCompletion}
      />
      <span className={item.isComplete ? 'completed' : ''}>
        {item.text}
      </span>
      <button className="delete-btn" onClick={deleteItem}>
        Excluir
      </button>
    </li>
  );
};

export default TodoItem;
