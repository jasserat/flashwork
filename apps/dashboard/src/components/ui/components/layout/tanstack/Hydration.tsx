'use client';
import { useEffect, useState } from 'react';

interface IHydration {
  children: React.ReactNode;
}
export const Hydration = ({ children }: IHydration) => {
  const [isHydrated, setHydration] = useState(false);

  useEffect(() => {
    setHydration(true);
  }, []);

  if (isHydrated) return children;
  else return null;
};
