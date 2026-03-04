"use client";

/* eslint-disable react-hooks/refs */
import { useRef } from "react";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  TypedUseSelectorHook,
  useDispatch,
  useSelector,
  Provider,
} from "react-redux";
import globalReducer from "@/state";
import { api } from "@/state/api";
import { setupListeners } from "@reduxjs/toolkit/query";

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";
import createWebStorage from "redux-persist/lib/storage/createWebStorage";

/* REDUX PERSISTENCE */
//  This creates a fake storage for the server to prevent crashes
// It returns an object that looks like localStorage:
// {
//   getItem: function,
//   setItem: function,
//   removeItem: function
// }
// But instead of actually saving anything…
// It just returns empty promises.
const createNoopStorage = () => {
  return {
    getItem(_key: unknown) {
      return Promise.resolve(null);
    },
    setItem(_key: unknown, value: unknown) {
      return Promise.resolve(value);
    },
    removeItem(_key: unknown) {
      return Promise.resolve();
    },
  };
};

const storage =
  typeof window === "undefined"
    ? createNoopStorage() // If server → use fake storage
    : createWebStorage("local"); // If browser → use real localStorage

const persistConfig = {
  key: "root", // Save under key "root"
  storage, // Use localStorage
  whitelist: ["global"], // Only save the "global" reducer
  // So only global state is persisted — NOT your API cache
};

// This creates one big state object like:

// {
//   global: {...},
//   api: {...}
// }

// globalReducer → your custom app state

// api.reducer → RTK Query state
const rootReducer = combineReducers({
  global: globalReducer,
  [api.reducerPath]: api.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer); // This wraps your reducer so it can save/load from localStorage.

/* REDUX STORE */
export const makeStore = () => {
  // This builds the Redux store.
  return configureStore({
    reducer: persistedReducer,
    // Why this exists:
    // Redux normally checks that state is serializable (plain objects).
    // But redux-persist uses special internal actions like:
    // FLUSH, REHYDRATE, etc.
    // If you don’t ignore them, Redux throws warnings.

    // So this telling Redux:
    // "Ignore these special persistence actions."

    // Then:
    // .concat(api.middleware)
    // That enables RTK Query functionality.
    middleware: (getDefault) =>
      getDefault({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }).concat(api.middleware),
  });
};

/* REDUX TYPES */
export type AppStore = ReturnType<typeof makeStore>; // type of your Redux store
export type RootState = ReturnType<AppStore["getState"]>; // type of your Redux state
export type AppDispatch = AppStore["dispatch"]; // typed dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

/* PROVIDER */
export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const storeRef = useRef<AppStore>(null);
  if (storeRef.current === null) {
    storeRef.current = makeStore();
    setupListeners(storeRef.current.dispatch);
  }
  const persistor = persistStore(storeRef.current); // This tells redux-persist to start saving/loading state.

  return (
    <Provider store={storeRef.current}>
      {/* Waits until state is restored from localStorage before rendering UI. */}
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}
