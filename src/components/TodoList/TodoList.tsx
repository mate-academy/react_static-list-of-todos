import { TodoInfo } from '../TodoInfo';
import { Todo } from '../../types/Todo';

export const TodoList: React.FC<{ todos: Array<Todo> }> = ({ todos }) => {
  return (
    <section className="TodoList">
      {todos.map(todo => {
        return <TodoInfo key={todo.id} todo={todo} />;
      })}
    </section>
  );
};
