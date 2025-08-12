import type { Listing } from "@/lib/data"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link href={`/listings/${listing.id}`} className="group block">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-200 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0 relative">
          <div className="aspect-w-4 aspect-h-3">
            <Image
              src={listing.images[0].url}
              alt={listing.title}
              width={400}
              height={300}
              className="object-cover w-full h-full"
              data-ai-hint={listing.images[0].hint}
            />
          </div>
          {listing.isFeatured && (
            <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">
              Featured
            </Badge>
          )}
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg font-semibold leading-tight mb-2 group-hover:text-primary transition-colors">
            {listing.title}
          </CardTitle>
          <p className="text-2xl font-bold text-primary">
            ₹{listing.price.toLocaleString('en-IN')}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0 text-sm text-muted-foreground flex items-center">
          <MapPin className="h-4 w-4 mr-2 shrink-0" />
          <span className="truncate">{listing.location}</span>
        </CardFooter>
      </Card>
    </Link>
  )
}
