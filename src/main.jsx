import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Redux
import { Provider } from 'react-redux'
import { store } from './app/store.js'

// firebase
import { auth } from './utils/firebase.js'
import { onAuthStateChanged } from 'firebase/auth'
import { setUser, clearUser, setInitialized } from './features/auth/authSlice.js'

onAuthStateChanged(auth, (user) => {
  if (user) {
    store.dispatch(setUser({
      uid: user.uid,
      email: user.email,
    }));
  } else {
    store.dispatch(clearUser())
  }
  store.dispatch(setInitialized(true));
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
