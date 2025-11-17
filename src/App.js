import { useState } from 'react';
import styles from './app.module.css';
import { useEffect } from 'react';

export const App = () => {
	const [todos, setTodos] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState('');

	useEffect(() => {
		setIsLoading(true);
		setError('');

		fetch('https://jsonplaceholder.typicode.com/todos')
			.then((response) => {
				if (!response.ok) {
					throw new Error('Ошибка при загрузке данных');
				}
				return response.json();
			})
			.then((loadedTodos) => {
				setTodos(loadedTodos);
			})
			.catch((err) => {
				setError(err.message);
				console.error('Ошибка:', err);
			})
			.finally(() => {
				setIsLoading(false);
			});
	}, []);

	return (
		<div className={styles.app}>
			<header className={styles.header}>
				<h1>Список задач</h1>
			</header>
			<main className={styles.main}>
				{isLoading && <p>Загрузка данных...</p>}
				{error && <p className={styles.p}>Ошибка: {error}</p>}

				{!isLoading && !error && (
					<ul>
						{todos.map((todo) => (
							<li
								key={todo.id}
								className={todo.completed ? styles.completed : ''}
							>
								<label>
									<input type="checkbox" checked={todo.completed} />
									{todo.title}
								</label>
							</li>
						))}
					</ul>
				)}
			</main>
		</div>
	);
};
