import { Sparkles, Twitter, Facebook, Instagram } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
                <Sparkles className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg font-headline">ClassifyAI</span>
            </Link>
            <p className="text-sm">The intelligent way to buy and sell.</p>
            <div className="flex space-x-4">
                <Link href="#" className="hover:text-primary"><Twitter size={20} /></Link>
                <Link href="#" className="hover:text-primary"><Facebook size={20} /></Link>
                <Link href="#" className="hover:text-primary"><Instagram size={20} /></Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-primary">FAQ</Link></li>
              <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/categories/electronics" className="hover:text-primary">Electronics</Link></li>
              <li><Link href="/categories/furniture" className="hover:text-primary">Furniture</Link></li>
              <li><Link href="/categories/vehicles" className="hover:text-primary">Vehicles</Link></li>
              <li><Link href="/categories/fashion" className="hover:text-primary">Fashion</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="/cookies" className="hover:text-primary">Cookie Policy</Link></li>
              <li><Link href="/safety" className="hover:text-primary">Safety Tips</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm">
          <p>&copy; {year} ClassifyAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
