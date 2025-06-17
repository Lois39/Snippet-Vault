import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <h1 className="text-6xl font-bold">404</h1>
      <h2 className="text-2xl mt-4">Component Not Found</h2>
      <p className="text-muted-foreground mt-2 max-w-md">
        The component you're looking for doesn't exist or has been moved to a different location.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Return Home</Link>
      </Button>
    </div>
  )
}
