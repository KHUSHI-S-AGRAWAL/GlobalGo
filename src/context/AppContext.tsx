import React, { createContext, useState, useContext, ReactNode } from 'react';

export interface Application {
  programId: number;
  universityName: string;
  course: string;
  name: string;
  email: string;
  date: string;
}

export interface User {
  name: string;
  email: string;
}

interface AppContextType {
  user: User | null;
  savedProgramIds: number[];
  appliedPrograms: Application[];
  login: (name: string, email: string) => void;
  logout: () => void;
  updateUser: (name: string, email: string) => void;
  toggleSave: (programId: number) => void;
  applyToProgram: (application: Omit<Application, 'date'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [savedProgramIds, setSavedProgramIds] = useState<number[]>([]);
  const [appliedPrograms, setAppliedPrograms] = useState<Application[]>([]);

  const login = (name: string, email: string) => {
    setUser({ name, email });
  };

  const logout = () => {
    setUser(null);
    setSavedProgramIds([]);
    setAppliedPrograms([]);
  };

  const updateUser = (name: string, email: string) => {
    setUser({ name, email });
    // Update existing applications submitter info to match new user profile details!
    setAppliedPrograms((prev) =>
      prev.map((app) => ({
        ...app,
        name: app.name === user?.name ? name : app.name,
        email: app.email === user?.email ? email : app.email,
      }))
    );
  };

  const toggleSave = (programId: number) => {
    setSavedProgramIds((prev) =>
      prev.includes(programId)
        ? prev.filter((id) => id !== programId)
        : [...prev, programId]
    );
  };

  const applyToProgram = (application: Omit<Application, 'date'>) => {
    const newApp: Application = {
      ...application,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setAppliedPrograms((prev) => [newApp, ...prev]);
  };

  return (
    <AppContext.Provider value={{ user, savedProgramIds, appliedPrograms, login, logout, updateUser, toggleSave, applyToProgram }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
