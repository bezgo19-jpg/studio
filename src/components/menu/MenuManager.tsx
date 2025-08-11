'use client';

import { useState } from 'react';
import type { Butcher, MenuItem, MenuCategory } from '@/lib/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';

interface MenuManagerProps {
  initialButcherData: Butcher;
  onSave: (menu: MenuCategory[]) => Promise<void>;
}

export default function MenuManager({ initialButcherData, onSave }: MenuManagerProps) {
  const [menu, setMenu] = useState<MenuCategory[]>(initialButcherData.menu);
  const [isSaving, setIsSaving] = useState(false);

  const handleItemChange = (
    categoryIndex: number,
    itemIndex: number,
    field: keyof MenuItem,
    value: any
  ) => {
    const newMenu = JSON.parse(JSON.stringify(menu)); // Deep copy
    (newMenu[categoryIndex].items[itemIndex] as any)[field] = value;
    setMenu(newMenu);
  };
  
  const handleNosChange = (
    categoryIndex: number,
    itemIndex: number,
    field: 'minWeight' | 'maxWeight',
    value: any
  ) => {
    const newMenu = JSON.parse(JSON.stringify(menu)); // Deep copy
    const item = newMenu[categoryIndex].items[itemIndex];
    if (!item.nosDetails) {
        item.nosDetails = { minWeight: 0, maxWeight: 0 };
    }
    item.nosDetails[field] = parseFloat(value) || 0;
    setMenu(newMenu);
  };

  const handleSubmit = async () => {
    setIsSaving(true);
    await onSave(menu);
    setIsSaving(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Manage Your Menu</CardTitle>
          <CardDescription>
            Update prices, availability, and other details for your items. Click
            "Save Menu" at the bottom to apply changes.
          </CardDescription>
        </CardHeader>
      </Card>

      <Accordion type="multiple" defaultValue={menu.map(cat => cat.name)} className="w-full space-y-4">
        {menu.map((category, catIndex) => (
          <AccordionItem key={category.name} value={category.name} className="border-none">
            <AccordionTrigger className="rounded-lg bg-card px-4 text-lg font-headline hover:no-underline">
              {category.name}
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
                {category.items.map((item, itemIndex) => (
                  <Card key={item.name} className="overflow-hidden">
                    <CardHeader className="p-4">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-base">{item.name}</CardTitle>
                        <div className="flex items-center space-x-2">
                           <Label htmlFor={`available-switch-${catIndex}-${itemIndex}`} className="text-sm">Available</Label>
                            <Switch
                            id={`available-switch-${catIndex}-${itemIndex}`}
                            checked={item.available}
                            onCheckedChange={(checked) =>
                                handleItemChange(catIndex, itemIndex, 'available', checked)
                            }
                            aria-label="Availability"
                            />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4 p-4 pt-0">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor={`unit-${catIndex}-${itemIndex}`}>Unit</Label>
                           <Select
                            value={item.unit}
                            onValueChange={(value) => handleItemChange(catIndex, itemIndex, 'unit', value)}>
                            <SelectTrigger id={`unit-${catIndex}-${itemIndex}`}>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="weight">Weight (kg)</SelectItem>
                                <SelectItem value="nos">Nos.</SelectItem>
                            </SelectContent>
                           </Select>
                        </div>
                         <div>
                          <Label htmlFor={`size-${catIndex}-${itemIndex}`}>Size</Label>
                           <Select
                            value={item.size}
                            onValueChange={(value) => handleItemChange(catIndex, itemIndex, 'size', value)}>
                            <SelectTrigger id={`size-${catIndex}-${itemIndex}`}>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All</SelectItem>
                                <SelectItem value="small">Small</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="big">Big</SelectItem>
                                <SelectItem value="-">-</SelectItem>
                            </SelectContent>
                           </Select>
                        </div>
                      </div>

                      {item.unit === 'weight' ? (
                        <div>
                          <Label htmlFor={`price-${catIndex}-${itemIndex}`}>Selling Price (per kg)</Label>
                          <Input
                            id={`price-${catIndex}-${itemIndex}`}
                            type="number"
                            value={item.price}
                            onChange={(e) =>
                              handleItemChange(catIndex, itemIndex, 'price', parseFloat(e.target.value) || 0)
                            }
                            placeholder="e.g., 299"
                          />
                        </div>
                      ) : (
                        <div className="grid grid-cols-3 gap-2">
                             <div>
                                <Label htmlFor={`min-weight-${catIndex}-${itemIndex}`} className="text-xs">Min Wt(g)</Label>
                                <Input id={`min-weight-${catIndex}-${itemIndex}`} type="number" placeholder="Min" value={item.nosDetails?.minWeight || ''} onChange={(e) => handleNosChange(catIndex, itemIndex, 'minWeight', e.target.value)} />
                             </div>
                              <div>
                                <Label htmlFor={`max-weight-${catIndex}-${itemIndex}`} className="text-xs">Max Wt(g)</Label>
                                <Input id={`max-weight-${catIndex}-${itemIndex}`} type="number" placeholder="Max" value={item.nosDetails?.maxWeight || ''} onChange={(e) => handleNosChange(catIndex, itemIndex, 'maxWeight', e.target.value)} />
                             </div>
                              <div>
                                <Label htmlFor={`price-nos-${catIndex}-${itemIndex}`} className="text-xs">Price/kg</Label>
                                <Input id={`price-nos-${catIndex}-${itemIndex}`} type="number" placeholder="Price" value={item.price} onChange={(e) => handleItemChange(catIndex, itemIndex, 'price', parseFloat(e.target.value) || 0)} />
                             </div>
                        </div>
                      )}

                    </CardContent>
                  </Card>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="sticky bottom-0 mt-6 flex justify-end bg-background/80 py-4 backdrop-blur-sm">
        <Button onClick={handleSubmit} size="lg" disabled={isSaving}>
            <Save className="mr-2 h-5 w-5"/>
            {isSaving ? 'Saving...' : 'Save Menu'}
        </Button>
      </div>
    </div>
  );
}
