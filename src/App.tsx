import { useState } from 'react';

import './App.css';

type TODO = {
  text: string;
  id: number;
};

function App() {
  const [todo, setTodo] = useState<TODO[]>([]);
  const [textTodo, setTextTodo] = useState('');

  const handleAddTodo = () => {
    if (textTodo.trim().length > 0) {
      setTodo((prev) => {
        return [
          ...prev,
          {
            text: textTodo,
            id: Date.now(),
          },
        ];
      });
      setTextTodo('');
    }
  };

  const handleCompleteTodo = (id: number) => {
    setTodo((prev) => prev.filter((item) => item.id !== id));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  return (
    <div>
      <h1
        style={{
          fontSize: '1rem',
          color: '#000',
        }}
      >
        TODO
      </h1>
      <div style={{ position: 'relative' }}>
        <input
          style={{
            padding: '8px 12px',
            width: '100%',
          }}
          placeholder="Add Todo"
          onChange={(e) => setTextTodo(e.target.value)}
          onKeyDown={(e) => handleKeyDown(e)}
          value={textTodo}
        />
        <button
          style={{
            position: 'absolute',
            top: '0px',
            right: '0px',
            height: '100%',
            cursor: 'pointer',
          }}
          onClick={handleAddTodo}
        >
          Add Todo
        </button>
      </div>

      <ul style={{}}>
        {todo.map(({ id, text }) => {
          return (
            <li
              style={{
                border: '1px solid #0000001a',
                textAlign: 'start',
                background: '#f2f3f4',
                padding: '8px 12px',
                display: 'flex',
                justifyContent: 'space-between',
              }}
              key={id}
              onClick={() => handleCompleteTodo(id)}
            >
              {text}
              <button>Completed</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
