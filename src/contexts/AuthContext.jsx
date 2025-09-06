import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged,
  GoogleAuthProvider 
} from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';
import api from '../config/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Get the token
          const token = await firebaseUser.getIdToken();
          localStorage.setItem('firebaseToken', token);
          
          // Sync with backend database
          const photoURL = firebaseUser.photoURL || firebaseUser.providerData?.[0]?.photoURL || null;
          const displayName = firebaseUser.displayName || firebaseUser.providerData?.[0]?.displayName || firebaseUser.email || 'User';
          
          // Call backend to sync user data
          const response = await api.post('/auth/firebase-auth', {
            firebaseUid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName,
            photoURL
          });
          
          // Use backend user data (includes role and other fields)
          const userData = {
            uid: firebaseUser.uid,
            email: response.data.user.email,
            displayName: response.data.user.displayName,
            photoURL: response.data.user.photoURL,
            role: response.data.user.role,
            id: response.data.user.id
          };
          
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
        } catch (error) {
          console.error('Error syncing user with backend:', error);
          // Fallback to Firebase data only
          const photoURL = firebaseUser.photoURL || firebaseUser.providerData?.[0]?.photoURL || null;
          const displayName = firebaseUser.displayName || firebaseUser.providerData?.[0]?.displayName || firebaseUser.email || 'User';
          const userData = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName,
            photoURL,
            role: 'user' // Default role
          };
          
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
        }
      } else {
        setUser(null);
        localStorage.removeItem('firebaseToken');
        localStorage.removeItem('user');
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const loginWithGoogle = async () => {
    try {
      setLoading(true);
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();
      localStorage.setItem('firebaseToken', token);
      
      // Sync with backend database
      const photoURL = result.user.photoURL || result.user.providerData?.[0]?.photoURL || null;
      const displayName = result.user.displayName || result.user.providerData?.[0]?.displayName || result.user.email || 'User';
      
      try {
        // Call backend to sync user data
        const response = await api.post('/auth/firebase-auth', {
          firebaseUid: result.user.uid,
          email: result.user.email,
          displayName,
          photoURL
        });
        
        // Use backend user data (includes role and other fields)
        const userData = {
          uid: result.user.uid,
          email: response.data.user.email,
          displayName: response.data.user.displayName,
          photoURL: response.data.user.photoURL,
          role: response.data.user.role,
          id: response.data.user.id
        };
        
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        
        toast.success('Successfully logged in!');
        return result;
      } catch (backendError) {
        console.error('Backend sync error:', backendError);
        // Fallback to Firebase data only
        const userData = {
          uid: result.user.uid,
          email: result.user.email,
          displayName,
          photoURL,
          role: 'user' // Default role
        };
        
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        
        toast.success('Logged in (offline mode)');
        return result;
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Failed to login. Please try again.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      localStorage.removeItem('firebaseToken');
      localStorage.removeItem('user');
      toast.success('Successfully logged out!');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Failed to logout. Please try again.');
    }
  };

  const value = {
    user,
    loading,
    loginWithGoogle,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
