import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth, db } from './firebase'
import { doc, setDoc, getDoc } from 'firebase/firestore'

const googleProvider = new GoogleAuthProvider()
const facebookProvider = new FacebookAuthProvider()

// Sign up with email and password
export const signUp = async (email, password, displayName) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    const user = userCredential.user

    // Update profile
    await updateProfile(user, { displayName })

    // Create user document in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      email: user.email,
      displayName: displayName,
      role: 'user',
      language: 'ar',
      authMethod: 'email',
      avatar: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      preferences: {
        notificationsEnabled: true,
        emailUpdates: true,
        twoFactorEnabled: false,
      },
    })

    return user
  } catch (error) {
    throw new Error(error.message)
  }
}

// Sign in with email and password
export const signIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    return userCredential.user
  } catch (error) {
    throw new Error(error.message)
  }
}

// Sign in with Google
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider)
    const user = result.user

    // Check if user exists in Firestore, if not create
    const userRef = doc(db, 'users', user.uid)
    const userSnap = await getDoc(userRef)

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        email: user.email,
        displayName: user.displayName,
        role: 'user',
        language: 'ar',
        authMethod: 'google',
        avatar: user.photoURL,
        createdAt: new Date(),
        updatedAt: new Date(),
        preferences: {
          notificationsEnabled: true,
          emailUpdates: true,
          twoFactorEnabled: false,
        },
      })
    }

    return user
  } catch (error) {
    throw new Error(error.message)
  }
}

// Sign in with Facebook
export const signInWithFacebook = async () => {
  try {
    const result = await signInWithPopup(auth, facebookProvider)
    const user = result.user

    // Check if user exists in Firestore, if not create
    const userRef = doc(db, 'users', user.uid)
    const userSnap = await getDoc(userRef)

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        email: user.email,
        displayName: user.displayName,
        role: 'user',
        language: 'ar',
        authMethod: 'facebook',
        avatar: user.photoURL,
        createdAt: new Date(),
        updatedAt: new Date(),
        preferences: {
          notificationsEnabled: true,
          emailUpdates: true,
          twoFactorEnabled: false,
        },
      })
    }

    return user
  } catch (error) {
    throw new Error(error.message)
  }
}

// Sign out
export const logOut = async () => {
  try {
    await signOut(auth)
  } catch (error) {
    throw new Error(error.message)
  }
}

// Send password reset email
export const sendPasswordReset = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email)
  } catch (error) {
    throw new Error(error.message)
  }
}

// Get current user
export const getCurrentUser = () => {
  return auth.currentUser
}

// Listen to auth changes
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      // Fetch user data from Firestore
      try {
        const userRef = doc(db, 'users', user.uid)
        const userSnap = await getDoc(userRef)
        if (userSnap.exists()) {
          callback({ ...user, ...userSnap.data() })
        } else {
          callback(user)
        }
      } catch (error) {
        console.error('Error fetching user data:', error)
        callback(user)
      }
    } else {
      callback(null)
    }
  })
}

// Get user data from Firestore
export const getUserData = async (uid) => {
  try {
    const userRef = doc(db, 'users', uid)
    const userSnap = await getDoc(userRef)
    return userSnap.exists() ? userSnap.data() : null
  } catch (error) {
    throw new Error(error.message)
  }
}
