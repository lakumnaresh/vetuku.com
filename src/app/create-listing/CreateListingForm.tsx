'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles, UploadCloud } from 'lucide-react';
import { generateDescriptionAction, suggestPriceAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { categories } from '@/lib/data';
import Image from 'next/image';

const listingSchema = z.object({
  title: z.string().min(5, { message: 'Title must be at least 5 characters long.' }),
  category: z.string({ required_error: 'Please select a category.' }),
  price: z.preprocess(
    (a) => parseFloat(z.string().parse(a)),
    z.number().positive({ message: 'Price must be a positive number.' })
  ),
  description: z.string().min(20, { message: 'Description must be at least 20 characters long.' }),
  tags: z.string().optional(),
});

type ListingFormValues = z.infer<typeof listingSchema>;

export function CreateListingForm() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [isSuggestingPrice, setIsSuggestingPrice] = useState(false);
  const [priceSuggestion, setPriceSuggestion] = useState('');

  const form = useForm<ListingFormValues>({
    resolver: zodResolver(listingSchema),
    defaultValues: {
      title: '',
      price: 0,
      description: '',
      tags: '',
    },
  });

  const handleGenerateDescription = async () => {
    setIsGeneratingDesc(true);
    const formData = new FormData();
    formData.append('title', form.getValues('title'));
    formData.append('category', form.getValues('category'));
    
    const result = await generateDescriptionAction(formData);
    if (result.error) {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    } else if (result.description) {
      form.setValue('description', result.description);
      toast({ title: 'Success', description: 'Description generated!' });
    }
    setIsGeneratingDesc(false);
  };

  const handleSuggestPrice = async () => {
    setIsSuggestingPrice(true);
    const formData = new FormData();
    formData.append('title', form.getValues('title'));
    formData.append('category', form.getValues('category'));
    formData.append('description', form.getValues('description'));

    const result = await suggestPriceAction(formData);
    if (result.error) {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
    } else if (result.suggestion) {
        setPriceSuggestion(result.suggestion);
        toast({ title: 'Price Suggestion', description: `We suggest: ${result.suggestion}`});
    }
    setIsSuggestingPrice(false);
  };

  const onSubmit = (data: ListingFormValues) => {
    startTransition(() => {
      console.log(data);
      toast({
        title: "Listing Submitted!",
        description: "Your ad has been successfully posted.",
      });
      form.reset();
      setPriceSuggestion('');
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Upload Photos</CardTitle>
            <CardDescription>Start by uploading photos. Our AI will try to suggest details for you.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-muted rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary transition-colors">
              <UploadCloud className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="font-semibold mb-1">Click to upload or drag and drop</p>
              <p className="text-sm text-muted-foreground">SVG, PNG, JPG or GIF (max. 800x400px)</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Listing Details</CardTitle>
            <CardDescription>Provide the essential details for your item.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Used Apple iPhone 13 Pro, 256GB" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                    <div className="flex justify-between items-center">
                        <FormLabel>Description</FormLabel>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={handleGenerateDescription}
                            disabled={isGeneratingDesc || !form.getValues('title') || !form.getValues('category')}
                        >
                            {isGeneratingDesc ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4 text-accent" />}
                            Generate with AI
                        </Button>
                    </div>
                    <FormControl>
                        <Textarea rows={6} placeholder="Describe your item in detail..." {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Set Your Price</CardTitle>
            </CardHeader>
            <CardContent>
                <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Price (₹)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g., 15000" {...field} />
                        </FormControl>
                        <FormDescription>
                            <Button
                                type="button"
                                variant="link"
                                className="p-0 h-auto"
                                onClick={handleSuggestPrice}
                                disabled={isSuggestingPrice || !form.getValues('title') || !form.getValues('category')}
                            >
                                {isSuggestingPrice ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                                Get AI Price Suggestion
                            </Button>
                            {priceSuggestion && <span className="ml-2 font-medium text-primary">{priceSuggestion}</span>}
                        </FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </CardContent>
        </Card>

        <Button type="submit" size="lg" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Post Ad
        </Button>
      </form>
    </Form>
  );
}
