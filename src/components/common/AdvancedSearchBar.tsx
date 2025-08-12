import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Camera, Mic, Search } from "lucide-react"

export function AdvancedSearchBar() {
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Search for cars, furniture, phones and more..."
        className="w-full pl-12 pr-32 h-14 text-md rounded-full shadow-lg"
      />
      <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-2">
        <Button variant="ghost" size="icon" className="rounded-full">
            <Mic className="h-5 w-5" />
            <span className="sr-only">Search by voice</span>
        </Button>
        <Button variant="ghost" size="icon" className="rounded-full">
            <Camera className="h-5 w-5" />
            <span className="sr-only">Search by image</span>
        </Button>
      </div>
    </div>
  )
}
