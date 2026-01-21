import { useState } from 'react';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { todoListState, todoListFilterState } from '../state/atoms/todoAtoms';
import { filteredTodoListState } from '../state/selectors/todoSelectors';
import TodoItem from './TodoItem.jsx';

const TodoMain = () => {
  const [inputValue, setInputValue] = useState('');

  const todoList = useRecoilValue(filteredTodoListState);
  const setTodoList = useSetRecoilState(todoListState);
  const [filter, setFilter] = useRecoilState(todoListFilterState);

  const addItem = () => {
    if (inputValue.trim() === '') return;

    setTodoList((oldTodoList) => [
      ...oldTodoList,
      { id: Date.now(), text: inputValue, isComplete: false },
    ]);

    setInputValue('');
  };

  return (
    <div className="todo-container">
      <h1>Professional Task Manager</h1>

      <div className="filter-section">
        <span>Filtrar por:</span>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="Mostrar Todos">Todos</option>
          <option value="Concluídos">Concluídos</option>
          <option value="Pendentes">Pendentes</option>
        </select>
      </div>

      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="O que precisa ser feito?"
        />
        <button onClick={addItem}>Adicionar</button>
      </div>

      <ul className="todo-list">
        {todoList.map((item) => (
          <TodoItem key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
};

export default TodoMain;

