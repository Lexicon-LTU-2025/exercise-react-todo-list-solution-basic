import { useEffect, useRef, useState, type FormEventHandler } from 'react';
import { useList } from '../../useList';
import type { ITodo } from '../../types';
import { Todo } from '../todo';

export const App = () => {
  const todos = useList<ITodo>('todos', []);

  // Make the input CONTROLLED - react 'owns' the state
  // const [value, setValue] = useState<string>('');

  // UN-CONTROLLED input - useRef, the DOM 'owns' the state.
  const inputRef = useRef<HTMLInputElement>(null);

  const handleOnSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    // With CONTROLLED input
    // const newTodo = {
    //   todo: value,
    // };

    // With UN-CONTROLLED input
    const newTodo: ITodo = {
      id: Math.random(), // Math.random() is not the best thing to use but it works for this example
      content: inputRef.current!.value,
    };

    console.log('Submitted', newTodo);
    todos.actions.add(newTodo);
    inputRef.current!.value = '';
  };

  useEffect(() => {
    console.log('App was rendered');
  });

  return (
    <>
      <form className="new-todo-form" onSubmit={handleOnSubmit}>
        <div>
          <label htmlFor="">Todo name</label>
          {/* CONTROLLED input */}
          {/* <input onChange={(e) => setValue(e.target.value)} type="text" value={value} /> */}

          {/* UN-CONTROLLED input */}
          <input ref={inputRef} type="text" />

          <button type="submit">Save</button>
        </div>
      </form>
      <section className="todo-list">
        {todos.list.length === 0 ? (
          <p>No todos...</p>
        ) : (
          todos.list.map((todo) => (
            <Todo key={todo.id} onMove={todos.actions.move} onRemove={todos.actions.remove} todo={todo} />
          ))
        )}
      </section>
    </>
  );
};

export default App;
