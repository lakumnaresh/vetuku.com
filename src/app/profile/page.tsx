import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ListingCard } from "@/components/common/ListingCard";
import { mockListings, mockUser } from "@/lib/data";
import { Mail, Phone, ShieldCheck, Star } from "lucide-react";

export default function ProfilePage() {
  const userListings = mockListings.filter(
    (listing) => listing.seller.name === mockUser.name
  );

  return (
    <div className="container mx-auto py-12">
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start gap-8">
            <Avatar className="w-32 h-32 border-4 border-background shadow-lg">
              <AvatarImage src={mockUser.avatar} alt={mockUser.name} />
              <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-grow">
              <h1 className="text-4xl font-bold font-headline">{mockUser.name}</h1>
              <p className="text-muted-foreground">Member since {mockUser.memberSince}</p>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center text-lg">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1.5" />
                  <span className="font-bold">{mockUser.rating}</span>
                  <span className="text-muted-foreground ml-1">({mockUser.reviews} reviews)</span>
                </div>
              </div>
              <div className="mt-4">
                <Button>Edit Profile</Button>
              </div>
            </div>
            <div className="w-full md:w-auto">
              <Card className="bg-secondary/50">
                  <CardHeader><CardTitle className="text-lg">Verifications</CardTitle></CardHeader>
                  <CardContent className="space-y-3">
                      <div className={`flex items-center ${mockUser.verifications.email ? 'text-green-600' : 'text-muted-foreground'}`}>
                          <Mail className="h-5 w-5 mr-3"/>
                          <span>Email Verified</span>
                          {mockUser.verifications.email && <ShieldCheck className="h-5 w-5 ml-auto"/>}
                      </div>
                       <div className={`flex items-center ${mockUser.verifications.phone ? 'text-green-600' : 'text-muted-foreground'}`}>
                          <Phone className="h-5 w-5 mr-3"/>
                          <span>Phone Verified</span>
                           {mockUser.verifications.phone && <ShieldCheck className="h-5 w-5 ml-auto"/>}
                      </div>
                       <div className={`flex items-center ${mockUser.verifications.id ? 'text-green-600' : 'text-muted-foreground'}`}>
                          <ShieldCheck className="h-5 w-5 mr-3"/>
                          <span>ID Verified</span>
                           {mockUser.verifications.id && <ShieldCheck className="h-5 w-5 ml-auto"/>}
                      </div>
                  </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-3xl font-bold mb-6 font-headline">Active Listings ({userListings.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {userListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    </div>
  );
}
