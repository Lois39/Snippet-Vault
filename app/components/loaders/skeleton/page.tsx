import { ComponentDetail } from "@/components/component-detail"
import { SkeletonLoader } from "@/components/examples/loaders/skeleton-loader"

export default function SkeletonLoaderPage() {
  return (
    <ComponentDetail
      title="Skeleton Loader"
      description="A placeholder loading animation for content that is still loading."
      component={<SkeletonLoader />}
      sourceCode={`'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function SkeletonLoader() {
  const [isLoading, setIsLoading] = useState(true)
  
  const toggleLoading = () => {
    setIsLoading(prev => !prev)
  }
  
  return (
    <div className="flex flex-col space-y-6 p-6 bg-background rounded-xl shadow-lg border border-border w-full max-w-md">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Content Card</h3>
        <Button onClick={toggleLoading} size="sm">
          {isLoading ? 'Show Content' : 'Show Skeleton'}
        </Button>
      </div>
      
      <div className="space-y-4">
        {isLoading ? (
          <>
            {/* Profile skeleton */}
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 rounded-full bg-muted animate-pulse"></div>
              <div className="space-y-2">
                <div className="h-4 w-24 bg-muted rounded animate-pulse"></div>
                <div className="h-3 w-32 bg-muted rounded animate-pulse"></div>
              </div>
            </div>
            
            {/* Content skeleton */}
            <div className="space-y-2">
              <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
              <div className="h-4 w-5/6 bg-muted rounded animate-pulse"></div>
              <div className="h-4 w-4/6 bg-muted rounded animate-pulse"></div>
            </div>
            
            {/* Image skeleton */}
            <div className="h-48 w-full bg-muted rounded-lg animate-pulse"></div>
            
            {/* Actions skeleton */}
            <div className="flex justify-between">
              <div className="h-8 w-20 bg-muted rounded animate-pulse"></div>
              <div className="h-8 w-20 bg-muted rounded animate-pulse"></div>
              <div className="h-8 w-20 bg-muted rounded animate-pulse"></div>
            </div>
          </>
        ) : (
          <>
            {/* Actual content */}
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-pink-500 to-violet-500 flex items-center justify-center text-white font-bold">
                JS
              </div>
              <div>
                <p className="font-medium">Jane Smith</p>
                <p className="text-sm text-muted-foreground">Posted 2 hours ago</p>
              </div>
            </div>
            
            <p>Just finished building this amazing new component library. Check out the preview below!</p>
            
            <div className="h-48 w-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white">
              Component Preview Image
            </div>
            
            <div className="flex justify-between">
              <Button variant="ghost" size="sm">
                Like
              </Button>
              <Button variant="ghost" size="sm">
                Comment
              </Button>
              <Button variant="ghost" size="sm">
                Share
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}`}
    />
  )
}
