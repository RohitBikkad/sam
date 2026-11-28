// Auth & Customer Dashboard Context (prototype with localStorage persistence)
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type PetProfile = {
  id: string;
  type: 'Dog' | 'Cat' | 'Bird' | 'Fish' | 'Other';
  breed: string;
  name: string;
  gender: 'Male' | 'Female' | 'Others';
  dob: string;
  vaccinated: 'Yes' | 'No';
};

export type AddressData = {
  firstName: string;
  lastName: string;
  company?: string;
  street1: string;
  street2?: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
};

export type UserAccount = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  provider: 'email' | 'google';
  billingAddress?: AddressData;
  shippingAddress?: AddressData;
  pets: PetProfile[];
};

type AuthContextValue = {
  user: UserAccount | null;
  signInWithEmail: (email: string, name?: string) => void;
  signInWithGoogle: () => void;
  registerCustomer: (data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  }) => void;
  signOut: () => void;
  updateProfile: (data: { firstName: string; lastName: string; email: string; phone: string }) => void;
  saveAddress: (kind: 'billing' | 'shipping', addr: AddressData) => void;
  addPet: (pet: Omit<PetProfile, 'id'>) => void;
  updatePet: (pet: PetProfile) => void;
  deletePet: (id: string) => void;
};

const STORAGE_KEY = 'mrsam_auth_v1';

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as UserAccount) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, [user]);

  const signInWithEmail = useCallback((email: string, name?: string) => {
    const derivedFirst = name || email.split('@')[0] || 'Pet Parent';
    setUser(prev =>
      prev && prev.email === email
        ? prev
        : {
            firstName: derivedFirst.charAt(0).toUpperCase() + derivedFirst.slice(1),
            lastName: '',
            email,
            phone: '+91 98335 00959',
            provider: 'email',
            pets: [
              {
                id: 'pet-sample-1',
                type: 'Dog',
                breed: 'Labrador',
                name: 'Jonny',
                gender: 'Male',
                dob: '2018-10-10',
                vaccinated: 'Yes',
              },
            ],
          }
    );
  }, []);

  const signInWithGoogle = useCallback(() => {
    setUser({
      firstName: 'Aman',
      lastName: 'Yadav',
      email: 'aman.yadav@gmail.com',
      phone: '9833500959',
      provider: 'google',
      pets: [
        {
          id: 'pet-sample-1',
          type: 'Dog',
          breed: 'Labrador',
          name: 'Jonny',
          gender: 'Male',
          dob: '2018-10-10',
          vaccinated: 'Yes',
        },
      ],
    });
  }, []);

  const registerCustomer = useCallback(
    (data: { firstName: string; lastName: string; email: string; phone: string }) => {
      setUser({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        provider: 'email',
        pets: [],
      });
    },
    []
  );

  const signOut = useCallback(() => setUser(null), []);

  const updateProfile = useCallback(
    (data: { firstName: string; lastName: string; email: string; phone: string }) => {
      setUser(u => (u ? { ...u, ...data } : null));
    },
    []
  );

  const saveAddress = useCallback((kind: 'billing' | 'shipping', addr: AddressData) => {
    setUser(u => {
      if (!u) return null;
      return kind === 'billing'
        ? { ...u, billingAddress: addr }
        : { ...u, shippingAddress: addr };
    });
  }, []);

  const addPet = useCallback((pet: Omit<PetProfile, 'id'>) => {
    setUser(u => {
      if (!u) return null;
      const newPet: PetProfile = { ...pet, id: `pet-${Date.now()}` };
      return { ...u, pets: [...u.pets, newPet] };
    });
  }, []);

  const updatePet = useCallback((pet: PetProfile) => {
    setUser(u => {
      if (!u) return null;
      return { ...u, pets: u.pets.map(p => (p.id === pet.id ? pet : p)) };
    });
  }, []);

  const deletePet = useCallback((id: string) => {
    setUser(u => {
      if (!u) return null;
      return { ...u, pets: u.pets.filter(p => p.id !== id) };
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        signInWithEmail,
        signInWithGoogle,
        registerCustomer,
        signOut,
        updateProfile,
        saveAddress,
        addPet,
        updatePet,
        deletePet,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

