"use client"

import Image, { type ImageProps } from "next/image"
import * as React from "react"
import { cn } from "@/frontend/lib/utils"

function Avatar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar"
      className={cn(
        "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-slate-200 bg-slate-100",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({ className, alt = "", sizes = "40px", ...props }: ImageProps) {
  return (
    <Image
      data-slot="avatar-image"
      className={cn("aspect-square h-full w-full object-cover", className)}
      alt={alt}
      fill
      sizes={sizes}
      {...props}
    />
  )
}

function AvatarFallback({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-fallback"
      className={cn(
        "flex h-full w-full items-center justify-center rounded-full bg-slate-100 font-bold text-slate-500 text-xs uppercase",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback }
