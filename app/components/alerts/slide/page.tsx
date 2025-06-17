"use client"

import { useState } from "react"
import { SlideBanner } from "@/components/examples/alerts/slide-banner"
import { ComponentDetail } from "@/components/component-detail"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

const code = `"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, AlertTriangle, Info, CheckCircle } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type BannerType = "info" | "warning" | "success"

interface SlideBannerProps {
  type?: BannerType
  title: string
  message: string
  position?: "top" | "bottom"
  onClose?: () => void
}

export function SlideBanner({
  type = "info",
  title,
  message,
  position = "top",
  onClose,
}: SlideBannerProps) {
  const [isVisible, setIsVisible] = useState(true)

  const handleClose = () => {
    setIsVisible(false)
    if (onClose) {
      setTimeout(onClose, 500)
    }
  }

  const getBannerStyles = () => {
    switch (type) {
      case "info":
        return "bg-blue-500 text-white"
      case "warning":
        return "bg-amber-500 text-white"
      case "success":
        return "bg-green-500 text-white"
    }
  }

  const getBannerIcon = () => {
    switch (type) {
      case "info":
        return <Info className="h-5 w-5" />
      case "warning":
        return <AlertTriangle className="h-5 w-5" />
      case "success":
        return <CheckCircle className="h-5 w-5" />
    }
  }

  return (
    <div className="relative w-full">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className={cn(
              "w-full p-4 shadow-lg flex items-center justify-between",
              getBannerStyles(),
              position === "top" ? "rounded-b-lg" : "rounded-t-lg"
            )}
            initial={{ y: position === "top" ? -100 : 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: position === "top" ? -100 : 100, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
          >
            <div className="flex items-center gap-3">
              {getBannerIcon()}
              <div>
                <h4 className="font-medium">{title}</h4>
                <p className="text-sm opacity-90">{message}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}`

export default function SlideBannerPage() {
  const [banners, setBanners] = useState<
    { id: number; type: "info" | "warning" | "success"; position: "top" | "bottom" }[]
  >([])
  const [nextId, setNextId] = useState(1)
  const [position, setPosition] = useState<"top" | "bottom">("top")

  const addBanner = (type: "info" | "warning" | "success") => {
    setBanners((prev) => [...prev, { id: nextId, type, position }])
    setNextId((prev) => prev + 1)
  }

  const removeBanner = (id: number) => {
    setBanners((prev) => prev.filter((banner) => banner.id !== id))
  }

  const getBannerProps = (type: "info" | "warning" | "success") => {
    switch (type) {
      case "info":
        return {
          title: "Information",
          message: "This is an informational message for your attention.",
        }
      case "warning":
        return {
          title: "Warning",
          message: "Please be aware of this important warning.",
        }
      case "success":
        return {
          title: "Success",
          message: "Your action has been completed successfully.",
        }
    }
  }

  return (
    <ComponentDetail
      title="Slide-in Banner"
      description="Alert banners that slide in from the top or bottom of the screen, providing important information without disrupting the user flow."
      component={
        <div className="w-full space-y-6">
          <div className="flex flex-col gap-4">
            <RadioGroup
              defaultValue="top"
              value={position}
              onValueChange={(value) => setPosition(value as "top" | "bottom")}
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="top" id="top" />
                <Label htmlFor="top">Top</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="bottom" id="bottom" />
                <Label htmlFor="bottom">Bottom</Label>
              </div>
            </RadioGroup>

            <div className="flex flex-wrap gap-2">
              <Button onClick={() => addBanner("info")} variant="outline" className="border-blue-500">
                Info Banner
              </Button>
              <Button onClick={() => addBanner("warning")} variant="outline" className="border-amber-500">
                Warning Banner
              </Button>
              <Button onClick={() => addBanner("success")} variant="outline" className="border-green-500">
                Success Banner
              </Button>
            </div>
          </div>

          <div className="relative h-[300px] border rounded-lg overflow-hidden bg-muted/30">
            <div className="absolute top-0 left-0 right-0 z-10">
              {banners
                .filter((banner) => banner.position === "top")
                .map((banner) => (
                  <SlideBanner
                    key={banner.id}
                    type={banner.type}
                    position={banner.position}
                    {...getBannerProps(banner.type)}
                    onClose={() => removeBanner(banner.id)}
                  />
                ))}
            </div>

            <div className="h-full flex items-center justify-center p-4 text-center">
              <p className="text-muted-foreground">
                Content area. Click the buttons above to show banners that slide in from the top or bottom.
              </p>
            </div>

            <div className="absolute bottom-0 left-0 right-0 z-10">
              {banners
                .filter((banner) => banner.position === "bottom")
                .map((banner) => (
                  <SlideBanner
                    key={banner.id}
                    type={banner.type}
                    position={banner.position}
                    {...getBannerProps(banner.type)}
                    onClose={() => removeBanner(banner.id)}
                  />
                ))}
            </div>
          </div>
        </div>
      }
      code={code}
      usage="Use these banners to display important announcements, alerts, or success messages that require user attention. The slide-in animation makes them noticeable without being too disruptive, and they can be positioned at the top or bottom of the screen depending on your design needs."
    />
  )
}
