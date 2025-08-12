export interface Seller {
  name: string;
  avatar: string;
  rating: number;
  reviews: number;
  isVerified: boolean;
  memberSince: string;
  listingsCount: number;
  verifications: {
    email: boolean;
    phone: boolean;
    id: boolean;
  }
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  category: string;
  description: string;
  images: { url: string; hint: string }[];
  seller: Seller;
  location: string;
  postedDate: string;
  tags: string[];
  isFeatured?: boolean;
}

export const mockUser: Seller = {
  name: 'Priya',
  avatar: 'https://placehold.co/100x100.png',
  rating: 4.8,
  reviews: 12,
  isVerified: true,
  memberSince: 'June 2023',
  listingsCount: 3,
  verifications: {
    email: true,
    phone: true,
    id: false,
  },
};

export const mockListings: Listing[] = [
  {
    id: '1',
    title: 'Hero Sprint Hybrid Bicycle',
    price: 8500,
    category: 'Bicycles',
    description: 'Barely used Hero Sprint bicycle, perfect for city commuting and light trails. Features a lightweight frame, 21-speed Shimano gears, and front suspension. Selling because I am upgrading to a professional road bike.',
    images: [
      { url: 'https://placehold.co/600x400.png', hint: 'bicycle outdoors' },
      { url: 'https://placehold.co/600x400.png', hint: 'bicycle wheel' },
      { url: 'https://placehold.co/600x400.png', hint: 'bicycle handlebars' },
    ],
    seller: mockUser,
    location: 'Mumbai, India',
    postedDate: '2 days ago',
    tags: ['#bicycle', '#hero', '#cycling'],
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Used Apple iPhone 13 Pro, 256GB',
    price: 65000,
    category: 'Smartphones',
    description: 'Excellent condition iPhone 13 Pro in Sierra Blue. 256GB storage. No scratches or dents. Battery health at 92%. Comes with original box and cable.',
    images: [{ url: 'https://placehold.co/600x400.png', hint: 'smartphone technology' }],
    seller: { ...mockUser, name: 'Rohan', avatar: 'https://placehold.co/100x100.png' },
    location: 'Delhi, India',
    postedDate: '5 hours ago',
    tags: ['#apple', '#iphone', '#smartphone'],
  },
  {
    id: '3',
    title: 'Modern Leather Sofa',
    price: 25000,
    category: 'Furniture',
    description: '3-seater leather sofa in a deep brown color. Comfortable and stylish, perfect for any modern living room. Minor wear and tear, but in great overall condition. Dimensions: 80" W x 35" D x 32" H.',
    images: [{ url: 'https://placehold.co/600x400.png', hint: 'sofa livingroom' }, { url: 'https://placehold.co/600x400.png', hint: 'leather couch' }],
    seller: { ...mockUser, name: 'Anjali' },
    location: 'Bangalore, India',
    postedDate: '1 week ago',
    tags: ['#sofa', '#furniture', '#leather'],
  },
  {
    id: '4',
    title: 'Sony WH-1000XM4 Headphones',
    price: 18000,
    category: 'Electronics',
    description: 'Industry-leading noise canceling headphones. Amazing sound quality. Used for 6 months, in perfect working condition. Includes carrying case and all accessories.',
    images: [{ url: 'https://placehold.co/600x400.png', hint: 'headphones product' }],
    seller: { ...mockUser, name: 'Vikram', avatar: 'https://placehold.co/100x100.png', isVerified: false, rating: 4.5 },
    location: 'Chennai, India',
    postedDate: '1 day ago',
    tags: ['#sony', '#headphones', '#audio'],
  },
  {
    id: '5',
    title: 'Vintage Film Camera',
    price: 7000,
    category: 'Cameras',
    description: 'A beautiful vintage 35mm film camera. A collector\'s item that is also fully functional. Perfect for photography enthusiasts.',
    images: [{ url: 'https://placehold.co/600x400.png', hint: 'vintage camera' }],
    seller: { ...mockUser, name: 'Meera', avatar: 'https://placehold.co/100x100.png' },
    location: 'Kolkata, India',
    postedDate: '3 days ago',
    tags: ['#camera', '#vintage', '#photography'],
  },
  {
    id: '6',
    title: 'Hardcover Book Collection - Sci-Fi',
    price: 2500,
    category: 'Books',
    description: 'Collection of 10 classic sci-fi novels in hardcover. Includes works by Asimov, Clarke, and Herbert. All in great condition.',
    images: [{ url: 'https://placehold.co/600x400.png', hint: 'books shelf' }],
    seller: { ...mockUser, name: 'Arjun', avatar: 'https://placehold.co/100x100.png' },
    location: 'Hyderabad, India',
    postedDate: '4 days ago',
    tags: ['#books', '#scifi', '#reading'],
  },
  {
    id: '7',
    title: 'Acoustic Guitar',
    price: 4500,
    category: 'Musical Instruments',
    description: 'Yamaha F310 acoustic guitar. Great for beginners. Good sound, well-maintained. Comes with a soft case.',
    images: [{ url: 'https://placehold.co/600x400.png', hint: 'acoustic guitar' }],
    seller: { ...mockUser, name: 'Sunita' },
    location: 'Pune, India',
    postedDate: '6 days ago',
    tags: ['#guitar', '#music', '#yamaha'],
  },
  {
    id: '8',
    title: 'Designer Handbag',
    price: 12000,
    category: 'Fashion',
    description: 'Authentic designer handbag. Leather, with gold-tone hardware. Spacious interior. Lightly used, in excellent condition.',
    images: [{ url: 'https://placehold.co/600x400.png', hint: 'designer handbag' }, { url: 'https://placehold.co/600x400.png', hint: 'fashion accessory' }],
    seller: { ...mockUser, name: 'Pooja' },
    location: 'Jaipur, India',
    postedDate: '10 days ago',
    tags: ['#fashion', '#handbag', '#designer'],
    isFeatured: true
  },
];

export const categories = [
  "Smartphones",
  "Laptops",
  "Furniture",
  "Bicycles",
  "Cars",
  "Motorcycles",
  "Fashion",
  "Electronics",
  "Home Appliances",
  "Books",
  "Sports & Hobbies",
  "Musical Instruments",
  "Cameras",
  "Real Estate",
  "Jobs"
];
