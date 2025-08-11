'use client';

import { useState, useContext, useTransition } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { suggestItems } from '@/ai/flows/suggest-items';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockOrders, butchers } from '@/lib/data';
import { Lightbulb, Loader } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

export default function SuggestionsClient() {
  const [isPending, startTransition] = useTransition();
  const [suggestion, setSuggestion] = useState('');
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);

  const handleSuggest = () => {
    if (!user) {
      setError('User not found. Please log in again.');
      return;
    }

    startTransition(async () => {
      setError('');
      setSuggestion('');

      try {
        const butcherData = butchers.find((b) => b.id === user.id);
        const userOrders = mockOrders.filter((o) => o.butcherId === user.id);

        if (!butcherData) {
          setError('Butcher data not found.');
          return;
        }

        // Create mock inventory string from available items
        const butcherInventory = butcherData.menu
          .flatMap((category) => category.items)
          .filter((item) => item.available)
          .map((item) => `${item.name} - Price: ${item.price}`)
          .join('\n');

        // Create mock unfulfilled requests from rejected orders
        const unfulfilledRequests = userOrders
          .filter((order) => order.status === 'rejected')
          .flatMap((order) => order.items)
          .map((item) => `${item.name} - requested quantity: ${item.quantity}`)
          .join('\n');
        
        if (!unfulfilledRequests) {
            setError("No rejected orders found to base suggestions on. AI needs data on unfulfilled requests.");
            return;
        }

        const response = await suggestItems({
          butcherInventory,
          unfulfilledRequests,
        });

        setSuggestion(response.suggestedItems);
      } catch (e: any) {
        console.error(e);
        setError(e.message || 'An unexpected error occurred.');
      }
    });
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>AI-Powered Sales Suggestions</CardTitle>
        <CardDescription>
          Get smart recommendations for items to put on quick sale based on your
          current inventory and past unfulfilled customer requests.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
            <Alert variant="destructive" className="mb-4">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {suggestion ? (
          <div className="prose prose-sm dark:prose-invert rounded-md border bg-muted p-4">
            <h3 className="font-headline text-lg">Suggested Items for Quick Sale:</h3>
            <pre className="whitespace-pre-wrap font-code text-sm">{suggestion}</pre>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center rounded-lg border-2 border-dashed h-48 p-4">
             <Lightbulb className="h-12 w-12 text-muted-foreground mb-4" />
             <p className="text-muted-foreground">Your AI suggestions will appear here.</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleSuggest} disabled={isPending} className="w-full">
          {isPending ? (
            <>
              <Loader className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate Suggestions'
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
