import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const domain = "https://aviiportfolio.netlify.app".toString()
export const github = "https://github.com/Ashiish-Agarwal".toString()
