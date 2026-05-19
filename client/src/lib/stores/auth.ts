import { writable } from 'svelte/store';

export type user = {
  user_id: number;
  user_email: string;
  user_type: number;
};

type AuthState = {
  user: user | null;
  initialized: boolean;
};

const initialState: AuthState = {
  user: null,
  initialized: false
};

function createAuth() {
  const { subscribe, set, update } = writable<AuthState>(initialState);

  return {
    subscribe,

    setUser: (user: user | null) =>
      update(state => ({
        ...state,
        user
      })),

    logout: async () => {
      await fetch('http://localhost:5000/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });

      set({ user: null, initialized: true });
    },

    checkAuth: async () => {
      try {
        const res = await fetch('http://localhost:5000/api/user/me', {
          credentials: 'include'
        });

        if (!res.ok) {
          set({ user: null, initialized: true });
          return;
        }

        const data = await res.json();

        set({
          user: data,
          initialized: true
        });

      } catch {
        set({ user: null, initialized: true });
      }
    }
  };
}

export const auth = createAuth();