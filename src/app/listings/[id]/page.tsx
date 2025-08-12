import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { mockListings, mockUser } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Star, MessageCircle, MapPin, Tag, Calendar, ShieldCheck } from "lucide-react";
import { ARIcon } from "@/components/icons/ARIcon";
import { AISafetyTip } from "./AISafetyTip";

export default function ListingDetailPage({ params }: { params: { id: string } }) {
  const listing = mockListings.find((l) => l.id === params.id);

  if (!listing) {
    notFound();
  }
  
  const seller = listing.seller;

  return (
    <div className="container mx-auto py-12">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-2">
          {/* Image Carousel */}
          <Carousel className="w-full rounded-lg overflow-hidden shadow-lg mb-8">
            <CarouselContent>
              {listing.images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-video relative">
                    <Image 
                      src={image.url} 
                      alt={`${listing.title} image ${index + 1}`} 
                      fill
                      className="object-cover"
                      data-ai-hint={image.hint}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>

          {/* Listing Details Card */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                    <Badge variant="secondary" className="mb-2">{listing.category}</Badge>
                    <CardTitle className="text-3xl font-bold font-headline">{listing.title}</CardTitle>
                  </div>
                  <p className="text-4xl font-bold text-primary">₹{listing.price.toLocaleString('en-IN')}</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-sm text-muted-foreground mb-6 space-x-4">
                <div className="flex items-center"><MapPin className="h-4 w-4 mr-1.5" /> {listing.location}</div>
                <div className="flex items-center"><Calendar className="h-4 w-4 mr-1.5" /> Posted {listing.postedDate}</div>
              </div>
              <h3 className="font-semibold text-lg mb-2">Description</h3>
              <p className="text-foreground/80 whitespace-pre-wrap mb-6">{listing.description}</p>

              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-muted-foreground" />
                {listing.tags.map(tag => (
                  <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Seller Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Seller Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={seller.avatar} alt={seller.name} />
                  <AvatarFallback>{seller.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <Link href="/profile" className="font-bold text-lg hover:text-primary transition-colors">{seller.name}</Link>
                  <div className="flex items-center text-sm">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span>{seller.rating} ({seller.reviews} reviews)</span>
                  </div>
                  {seller.isVerified && <Badge className="mt-1 bg-green-100 text-green-800 hover:bg-green-100"><ShieldCheck className="h-4 w-4 mr-1"/>Verified Seller</Badge>}
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <Button size="lg" className="w-full">
                  <MessageCircle className="mr-2 h-5 w-5" /> Chat with Seller
                </Button>
                {(listing.category === 'Furniture' || listing.category === 'Electronics') && (
                  <Button variant="outline" className="w-full">
                    <ARIcon className="mr-2 h-5 w-5" /> View in Your Space
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* AI Safety Tip */}
          <AISafetyTip category={listing.category} />
        </div>
      </div>
    </div>
  );
}
