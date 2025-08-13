import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../utils/firebase';

const TodoService = {
  getTodos: async (uid) => {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() && docSnap.data().todos ? docSnap.data().todos : [];
  },

  setTodos: async (uid, todos) => {
    const userDoc = doc(db, 'users', uid);
    await setDoc(userDoc, { todos }, { merge: true });
  },

  userDocExists: async (uid) => {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    return docSnap.exists();
  },
};

export default TodoService;
