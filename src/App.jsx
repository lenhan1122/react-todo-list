import { useState, useEffect } from 'react'
import './App.css'

function App() {
  //Khởi tạo state từ LocalStorage (nếu có)
  const [list, setList] = useState(() => {
    const savedList = localStorage.getItem("my_todos");
    return savedList ? JSON.parse(savedList) : []; 
    // Nếu có dữ liệu cũ thì chuyển từ String sang Array, nếu không thì để mảng rỗng
  });
  
  const [todo, setTodo] = useState("");

  //Tự động lưu vào LocalStorage mỗi khi mảng 'list' thay đổi
  useEffect(() => {
    localStorage.setItem("my_todos", JSON.stringify(list));
    // Lưu mảng dưới dạng chuỗi (String)
  }, [list]); // Đoạn code này chạy mỗi khi 'list' biến động
  
  const handleAddTodo = () => {
    if (!todo.trim()) return;
    setList([...list, { id: Date.now(), text: todo, completed: false }]);
    setTodo("");
  };

  const deleteTodo = (id) => setList(list.filter(item => item.id !== id));
  
  const toggleComplete = (id) => {
    setList(list.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  return (
    <div className="todo-container">
      <h1>🚀 Intern Tasks</h1>
      <div className="input-group">
        <input 
          type="text" 
          value={todo} 
          onChange={(e) => setTodo(e.target.value)}
          placeholder="Việc cần làm hôm nay..."
        />
        <button className="btn-add" onClick={handleAddTodo}>Thêm</button>
      </div>

      <ul className="todo-list">
        {list.map((item) => (
          <li key={item.id} className="todo-item">
            <span 
              className={`todo-text ${item.completed ? 'completed' : ''}`}
              onClick={() => toggleComplete(item.id)}
            >
              {item.completed ? '✅ ' : '⏳ '} {item.text}
            </span>
            <button className="btn-delete" onClick={() => deleteTodo(item.id)}>
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;