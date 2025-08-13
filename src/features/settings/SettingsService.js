import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../utils/firebase';

const SettingsService = {
  getSettings: async (uid) => {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() && docSnap.data().settings ? docSnap.data().settings : { backgroundColor: 'white', quote: '' };
  },

  setSettings: async (uid, settings) => {
    const userDoc = doc(db, 'users', uid);
    await setDoc(userDoc, { settings }, { merge: true });
  }
};

export default SettingsService;
