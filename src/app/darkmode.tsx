// Your ModeToggle component remains the same.
"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Label } from "@/components/ui/label"
import { CustomSwitch } from "@/components/ui/custom-switch"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const isDarkMode = theme === "dark"

  const handleToggle = (checked: boolean) => {
    setTheme(checked ? "dark" : "light")
  }

  return (
    <div className="flex items-center space-x-2">
      <Label htmlFor="theme-toggle"></Label>
      <CustomSwitch
        id="theme-toggle"
        checked={isDarkMode}
        onCheckedChange={handleToggle}
      >
        <div className="relative h-full w-full flex items-center justify-center">
          <Sun className="h-4 w-4 text-primary transition-all scale-100 data-[state=checked]:scale-0" />
          <Moon className="h-4 w-4 text-primary absolute transition-all scale-0 data-[state=checked]:scale-100" />
        </div>
      </CustomSwitch>
    </div>
  )
}