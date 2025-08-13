import {
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../../utils/firebase';

const AuthService = {
    register: async (email, password) => {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    },
    
    login: async (email, password) => {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    },

    logout: async () => {
        await signOut(auth);
    },

    listen: (callback) => {
        return onAuthStateChanged(auth, callback);
    }
}

export default AuthService