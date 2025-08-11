'use client';

import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { butchers } from '@/lib/data';
import type { Butcher } from '@/lib/types';
import MenuManager from '@/components/menu/MenuManager';

export default function MenuPage() {
  const { user } = useContext(AuthContext);
  const [butcherData, setButcherData] = useState<Butcher | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const currentButcher = butchers.find((b) => b.id === user.id);
      if (currentButcher) {
        setButcherData(currentButcher);
      }
      setLoading(false);
    }
  }, [user]);

  if (loading || !butcherData) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent" />
      </div>
    );
  }

  return <MenuManager initialButcherData={butcherData} />;
}
