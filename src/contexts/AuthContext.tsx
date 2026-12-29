import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User, Role } from '../types';
import { getItem, setItem } from '../utils/storage';
import { defaultUsers } from '../data/seed';

interface AuthContextType {
  user: User | null;
  users: User[];
  login: (username: string, password: string) => boolean;
  logout: () => void;
  hasRole: (role: Role) => boolean;
  isAdmin: boolean;
  addUser: (user: User) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => getItem<User | null>('dolce_current_user', null));
  const [users, setUsers] = useState<User[]>(() => {
    const stored = getItem<User[]>('dolce_users', []);
    return stored.length > 0 ? stored : defaultUsers;
  });

  useEffect(() => { setItem('dolce_users', users); }, [users]);
  useEffect(() => { setItem('dolce_current_user', user); }, [user]);

  function login(username: string, password: string): boolean {
    const found = users.find(u => u.username === username && u.password === password);
    if (found) { setUser(found); return true; }
    return false;
  }

  function logout() { setUser(null); }
  function hasRole(role: Role) { return user?.role === role; }
  function addUser(u: User) { setUsers(prev => [...prev, u]); }
  function updateUser(u: User) {
    setUsers(prev => prev.map(x => x.id === u.id ? u : x));
    if (user?.id === u.id) setUser(u);
  }
  function deleteUser(id: string) { setUsers(prev => prev.filter(x => x.id !== id)); }

  return (
    <AuthContext.Provider value={{ user, users, login, logout, hasRole, isAdmin: user?.role === 'admin', addUser, updateUser, deleteUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
