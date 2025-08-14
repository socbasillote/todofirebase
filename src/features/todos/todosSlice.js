import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import TodoService from './TodoService';

// Async thunk to fetch todos for a user
export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async (uid, thunkAPI) => {
    try {
      const todos =  await TodoService.getTodos(uid);

      return todos
        .filter(todo => todo?.id && typeof todo.text === 'string')
        .map(todo => ({
          ...todo,
          text: todo.text.trim() || 'Untitled Task',
          completed: !!todo.completed,
          timestamp: todo.timestamp ?? Date.now()
        }));
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {
    setTodos(state, action) {
      state.list = action.payload;
      state.loading = false;
    },
    addTodo(state, action) {
      const text = action.payload.text?.trim();
      if (!text || state.list.some(todo => todo.text.toLowerCase() === text.toLowerCase())) {
        return;
      }
      const newTodo = {
        id: action.payload.id || Date.now().toString(),
        text: action.payload.text,
        completed: false,
        timestamp: action.payload.timestamp ?? Date.now()
      } 
      state.list.push(newTodo);
    },
    toggleTodo(state, action) {
      const todo = state.list.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    editTodo(state, action) {
      const { id, text } = action.payload;
      const trimmedText = text?.trim();
      if (!trimmedText) return;
      const todo = state.list.find((t) => t.id === id);
      if (todo) todo.text = text;
    },
    deleteTodo(state, action) {
      state.list = state.list.filter((t) => t.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setTodos, addTodo, toggleTodo, editTodo, deleteTodo } = todosSlice.actions;
export default todosSlice.reducer;
