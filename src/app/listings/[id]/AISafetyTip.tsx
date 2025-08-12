'use client';

import { useState, useEffect } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, X } from "lucide-react";
import { getSafetyTipAction } from "@/lib/actions";
import { Skeleton } from "@/components/ui/skeleton";

export function AISafetyTip({ category }: { category: string }) {
  const [tip, setTip] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTip = async () => {
      const result = await getSafetyTipAction(category);
      if (result.error) {
        setError(result.error);
      } else if (result.tip) {
        setTip(result.tip);
      }
      setIsLoading(false);
    };

    fetchTip();
  }, [category]);

  if (!isVisible) return null;

  if (isLoading) {
    return (
        <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle className="font-bold">AI Safety Tip</AlertTitle>
            <AlertDescription className="space-y-2 mt-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </AlertDescription>
        </Alert>
    );
  }

  if (error || !tip) return null;

  return (
    <Alert className="relative bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-200">
      <Lightbulb className="h-4 w-4 text-blue-500" />
      <button onClick={() => setIsVisible(false)} className="absolute top-2 right-2 p-1 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900">
        <X className="h-4 w-4" />
        <span className="sr-only">Dismiss</span>
      </button>
      <AlertTitle className="font-bold">AI Safety Tip</AlertTitle>
      <AlertDescription>
        {tip}
      </AlertDescription>
    </Alert>
  );
}
