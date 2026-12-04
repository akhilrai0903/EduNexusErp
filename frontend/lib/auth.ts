export interface User {
  id: string;
  email: string;
  role: string;
  tenantId: string;
  schoolId: string;
  firstName?: string;
  lastName?: string;
}

export const setAuth = (token: string, user: User) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }
};

export const getAuth = (): { token: string | null; user: User | null } => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    
    try {
      const user = userStr ? JSON.parse(userStr) : null;
      return { token, user };
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
      // Clear invalid data
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      return { token: null, user: null };
    }
  }
  return { token: null, user: null };
};

export const clearAuth = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

export const isAuthenticated = (): boolean => {
  const { token } = getAuth();
  return !!token;
};

export const getUser = (): User | null => {
  const { user } = getAuth();
  return user;
};

