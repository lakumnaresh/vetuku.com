import { CreateListingForm } from './CreateListingForm';

export default function CreateListingPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12">
      <div className="space-y-4 mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline">Post Your Ad</h1>
        <p className="text-xl text-muted-foreground">
          Let our AI assistant help you create the perfect listing in seconds.
        </p>
      </div>
      <CreateListingForm />
    </div>
  );
}
