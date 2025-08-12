import { AdvancedSearchBar } from "@/components/common/AdvancedSearchBar";
import { ListingCard } from "@/components/common/ListingCard";
import { Button } from "@/components/ui/button";
import { mockListings } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center my-12 lg:my-24">
        <h1 className="text-4xl lg:text-6xl font-bold tracking-tighter mb-4 font-headline">
          Find anything, intelligently.
        </h1>
        <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          The next-generation marketplace, powered by AI. Search with voice, an image, or text to discover exactly what you're looking for.
        </p>
        <div className="max-w-2xl mx-auto">
          <AdvancedSearchBar />
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold tracking-tight font-headline">Today's Picks For You</h2>
          <Button variant="ghost">
            See All <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {mockListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>
    </div>
  );
}
