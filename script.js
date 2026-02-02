const { useState } = React;

function App() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState('');

    const addTask = () => {
        if (input.trim() !== '') {
            const newTask = {
                id: Date.now(),
                text: input,
                completed: false
            };
            setTasks([...tasks, newTask]);
            setInput('');
        }
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    };

    return (
        <div className="app">
            <h1>📝 Moja To-Do Lista</h1>
            
            <div className="input-container">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Unesite novi zadatak..."
                />
                <button onClick={addTask}>
                    Dodaj Zadatak
                </button>
            </div>

            {tasks.length === 0 ? (
                <p className="empty-message">
                    🎉 Nema zadataka! Dodajte prvi zadatak iznad.
                </p>
            ) : (
                <ul className="task-list">
                    {tasks.map(task => (
                        <li key={task.id} className="task-item">
                            <span className="task-text">{task.text}</span>
                            <button
                                className="delete-btn"
                                onClick={() => deleteTask(task.id)}
                            >
                                Obriši
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {tasks.length > 0 && (
                <div style={{ marginTop: '20px', textAlign: 'center', color: '#666' }}>
                    Ukupno zadataka: <strong>{tasks.length}</strong>
                </div>
            )}
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);