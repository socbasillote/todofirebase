import { addTodo, toggleTodo, editTodo, deleteTodo, setTodos } from '../../features/todos/todosSlice'
import { updateBackgroundColor, updateQuote, setSettings } from '../../features/settings/settingsSlice';
import TodoService from '../../features/todos/TodoService';
import SettingsService from '../../features/settings/SettingsService';

// Simple debounce helper to prevent excessive writes
const debounce = (fn, delay = 300) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};

export const firebaseSync = (store) => (next) => {
  const debouncedTodosSync = debounce(async (uid, todos) => {
    if (!uid) return;

    const safeTodos = todos.filter(todo =>
      todo?.id && typeof todo.text === 'string' && todo.text.trim() !== ''
    );

    try {
      await TodoService.setTodos(uid, safeTodos);
    } catch (error) {
      console.error('Error syncing todos:', error);
    }
  }, 500);

  const debouncedSettingsSync = debounce(async (uid, settings) => {
    if (!uid) return;

    const safeSettings = {
      backgroundColor: settings.backgroundColor || '#ffffff',
      quote: settings.quote?.trim() || ''
    };

    try {
      await SettingsService.setSettings(uid, safeSettings);
    } catch (error) {
      console.error('Error syncing settings:', error);
    }
    
  }, 500);

  return (action) => {
    const result = next(action);

    const state = store.getState();
    const uid = state.auth.user?.uid;

    // Sync todos
    const todoActions = [addTodo.type, toggleTodo.type, editTodo.type, deleteTodo.type, setTodos.type];
    if (todoActions.includes(action.type)) {
      debouncedTodosSync(uid, state.todos.list);
    }

    // Sync settings
    const settingsActions = [updateBackgroundColor.type, updateQuote.type, setSettings.type];
    if (settingsActions.includes(action.type)) {
      debouncedSettingsSync(uid, {
        backgroundColor: state.settings.backgroundColor,
        quote: state.settings.quote,
      });
    }

    return result;
  };
};
