import '../app/styles/App.scss';
import { TodoList } from '../features/TodoList/TodoList';

const App = () => {
  return (
    <div className="container">
      <TodoList />
    </div>
  );
};

export default App;
