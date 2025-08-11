'use client';

import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { getButcherMenu, updateButcherMenu } from '@/services/sheetService';
import type { Butcher, MenuCategory } from '@/lib/types';
import MenuManager from '@/components/menu/MenuManager';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';


export default function MenuPage() {
  const { user } = useContext(AuthContext);
  const [butcherData, setButcherData] = useState<Butcher | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchMenu() {
        if (user) {
            try {
                setLoading(true);
                setError(null);
                const menu = await getButcherMenu(user.id);
                setButcherData({ ...user, menu });
            } catch(err) {
                console.error("Failed to fetch menu:", err);
                setError("Failed to load menu data from the sheet.");
            } finally {
                setLoading(false);
            }
        }
    }
    fetchMenu();
  }, [user]);
  
  const handleSaveMenu = async (updatedMenu: MenuCategory[]) => {
      if (!user) return;
      try {
        await updateButcherMenu(user.id, updatedMenu);
        toast({
            title: 'Menu Updated',
            description: 'Your menu has been successfully saved.',
        });
        setButcherData(prev => prev ? {...prev, menu: updatedMenu} : null);
      } catch (err) {
          console.error("Failed to save menu:", err);
          toast({
            variant: 'destructive',
            title: 'Save Failed',
            description: 'Could not save the menu to the sheet.',
          });
      }
  }

  if (loading || !user) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent" />
      </div>
    );
  }
  
  if (error) {
      return (
        <div className="flex h-full items-center justify-center text-center text-destructive">
             <div className="space-y-2">
                <h2 className="text-xl font-bold">An Error Occurred</h2>
                <p>{error}</p>
            </div>
        </div>
      )
  }

  if (!butcherData) {
       return (
          <div className="flex h-full items-center justify-center">
            <p>No menu data found for this user.</p>
          </div>
        );
  }

  return <MenuManager initialButcherData={butcherData} onSave={handleSaveMenu} />;
}
