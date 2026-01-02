"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowRight01Icon,
  ArrowDown01Icon,
  Copy01Icon,
  Mic01Icon,
  GithubIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { cn } from "@/lib/utils"

export function QueryCard() {
  return (
    <Card className="relative flex flex-col gap-2 p-4 shadow-sm rounded-xl border-border/50 bg-background">
      <div className="relative">
        <Textarea
          placeholder="¿Dónde está la lógica de facturación?"
          className="min-h-[72px] w-full resize-none border-0 bg-transparent p-0 text-xl placeholder:text-muted-foreground focus-visible:ring-0 shadow-none leading-relaxed"
        />
      </div>
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="h-8 gap-1 rounded-full px-3 text-xs font-normal"
              >
                Playground
                <HugeiconsIcon icon={ArrowDown01Icon} className="size-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>Playground</DropdownMenuItem>
              <DropdownMenuItem>Debug</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Separator orientation="vertical" className="h-4" />
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
            <HugeiconsIcon icon={Copy01Icon} className="size-4 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
            <HugeiconsIcon icon={Mic01Icon} className="size-4 text-muted-foreground" />
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 gap-2 text-muted-foreground hover:text-foreground"
              >
                <span className="text-xs">Select repository</span>
                <HugeiconsIcon icon={ArrowDown01Icon} className="size-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
               <DropdownMenuItem>baby-fathom</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            size="icon"
            className="h-8 w-8 rounded-full bg-foreground text-background hover:bg-foreground/90"
          >
            <HugeiconsIcon icon={ArrowRight01Icon} className="size-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
