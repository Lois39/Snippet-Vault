import type React from "react"
import { notFound } from "next/navigation"
import { ComponentsNav } from "@/components/components-nav"

export default function ComponentLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { category: string }
}) {
  const validCategories = [
    "cards",
    "alerts",
    "buttons",
    "toasts",
    "modals",
    "loaders",
    "inputs",
    "accordions",
    "experimental",
  ]

  if (!validCategories.includes(params.category)) {
    notFound()
  }

  return (
    <div className="container mx-auto py-6 px-4 md:px-6">
      <ComponentsNav category={params.category} />
      <div className="mt-6">{children}</div>
    </div>
  )
}
