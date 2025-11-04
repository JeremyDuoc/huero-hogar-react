import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import toast from 'react-hot-toast';


const MOCK_USERS_DB = [
  {
    id: '1',
    nombre: 'Admin Huerto',
    correo: 'admin@example.com',
    password: 'admin123',
    direccion: 'Av. Siempre Viva 123',
    telefono: '+56912345678',
    fechaRegistro: new Date('2024-10-01T10:00:00Z').toISOString(),
    role: 'admin'
  },
  {
    id: '2',
    nombre: 'Cliente Ejemplo',
    correo: 'cliente@example.com',
    password: 'cliente123',
    direccion: 'Calle Falsa 123',
    telefono: '+56987654321',
    fechaRegistro: new Date('2024-11-05T14:30:00Z').toISOString(),
    role: 'customer'
  }
];


type User = {
  id: string;
  nombre: string;
  correo: string;
  direccion: string;
  telefono: string;
  role: 'admin' | 'customer';
  fechaRegistro?: string; 
};


type AuthContextType = {
  currentUser: User | null;
  users: User[]; // 
  login: (correo: string, pass: string) => boolean;
  logout: () => void;

};

const AuthContext = createContext<AuthContextType>(null!);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  

  const cleanUsers: User[] = MOCK_USERS_DB.map(user => ({
    id: user.id,
    nombre: user.nombre,
    correo: user.correo,
    direccion: user.direccion,
    telefono: user.telefono,
    role: user.role as 'admin' | 'customer',
    fechaRegistro: user.fechaRegistro
  }));

  useEffect(() => {

    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('currentUser');
        setCurrentUser(null);
      }
    } else {
      setCurrentUser(null);
    }
  }, []);

  const login = (correo: string, pass: string): boolean => {
    const foundUser = MOCK_USERS_DB.find(
      (user) => user.correo === correo && user.password === pass
    );

    if (foundUser) {
      const userData: User = {
        id: foundUser.id,
        nombre: foundUser.nombre,
        correo: foundUser.correo,
        direccion: foundUser.direccion,
        telefono: foundUser.telefono,
        role: foundUser.role as 'admin' | 'customer'
      };
      
      setCurrentUser(userData);
      localStorage.setItem('currentUser', JSON.stringify(userData));
      toast.success(`¡Bienvenido de vuelta, ${foundUser.nombre}!`);
      return true;
    } else {
      setCurrentUser(null);
      return false;
    }
  };

  const logout = () => {
    
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    toast.success('¡Sesión cerrada con éxito!');
  };
  

  const value = {
    currentUser,
    users: cleanUsers, 
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}