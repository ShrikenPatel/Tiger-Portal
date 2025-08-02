import { useContext } from 'react';
import { TodoContext } from '../../contexts/TodoContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Plus } from 'lucide-react';

export function TodoList() {
  const { todos, fetchTodos } = useContext(TodoContext);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Todos</h2>
        <Button onClick={fetchTodos}>
          <Plus className="mr-2 h-4 w-4" />
          New Todo
        </Button>
      </div>

      <div className="space-y-4">
        {todos.map((todo) => (
          <Card key={todo.id}>
            <CardHeader>
              <CardTitle>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id)}
                  className="mr-2"
                />
                {todo.content}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Created: {new Date(todo.created_at).toLocaleDateString()}</span>
                {todo.completed && (
                  <span>Completed: {new Date(todo.completed_at).toLocaleDateString()}</span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
