"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from 'next/navigation'
import { 
  Menu, 
  Users, 
  UserMinus,
  ChevronLeft,
  ChevronRight,
  Info,
  Edit
} from "lucide-react"

interface SidebarProps {
  className?: string
}

interface SidebarItemProps {
  icon: React.ComponentType<{ className?: string }>
  label: string
  isActive?: boolean
  onClick?: () => void
  collapsed?: boolean
  hasDropdown?: boolean
}

const SidebarItem = ({ icon: Icon, label, isActive, onClick, collapsed, hasDropdown }: SidebarItemProps) => {
  return (
    <Button
      variant={isActive ? "secondary" : "ghost"}
      className={cn(
        "w-full justify-start gap-2 h-10",
        collapsed ? "px-2" : "px-3",
        isActive && "bg-secondary"
      )}
      onClick={onClick}
      title={collapsed ? label : undefined}
    >
      <Icon className="h-4 w-4 flex-shrink-0" />
      {!collapsed && <span className="truncate">{label}</span>}
    </Button>
  )
}

const AddCreatorItem = ({ collapsed }: { collapsed?: boolean }) => {
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false)
  const [tiktokUsername, setTiktokUsername] = React.useState("")
  const [realName, setRealName] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isMounted, setIsMounted] = React.useState(false)

  React.useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleToggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!tiktokUsername.trim() || !realName.trim()) {
      alert('Please fill in both TikTok Username and Real Name')
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Success - reset form and close dropdown
      setTiktokUsername("")
      setRealName("")
      setIsDropdownOpen(false)
      alert(`Creator ${realName} (@${tiktokUsername}) added successfully! (Demo mode - changes not persisted)`)
      
    } catch (error) {
      console.error('Error adding creator:', error)
      alert(`Error adding creator: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-2">
      <Button
        variant="ghost"
        className={cn(
          "w-full justify-start gap-2 h-10",
          collapsed ? "px-2" : "px-3"
        )}
        onClick={handleToggleDropdown}
        title={collapsed ? "Add Creator" : undefined}
      >
        <Users className="h-4 w-4 flex-shrink-0" />
        {!collapsed && <span className="truncate">Add Creator</span>}
      </Button>
      
      {isMounted && isDropdownOpen && !collapsed && (
        <div className="px-2 pb-4 space-y-4 bg-muted/50 rounded-md mx-1">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="tiktok-username" className="text-xs font-medium">
                TikTok Username
              </Label>
              <Input
                id="tiktok-username"
                type="text"
                placeholder="Enter TikTok username"
                value={tiktokUsername}
                onChange={(e) => setTiktokUsername(e.target.value)}
                className="h-8 text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="real-name" className="text-xs font-medium">
                Real Name
              </Label>
              <Input
                id="real-name"
                type="text"
                placeholder="Enter real name"
                value={realName}
                onChange={(e) => setRealName(e.target.value)}
                className="h-8 text-sm"
              />
            </div>
            <Button 
              type="submit" 
              size="sm" 
              className="w-full h-7 text-xs" 
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Adding...' : 'Add Creator'}
            </Button>
          </form>
        </div>
      )}
    </div>
  )
}

const RemoveCreatorItem = ({ collapsed }: { collapsed?: boolean }) => {
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false)
  const [tiktokUsername, setTiktokUsername] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isMounted, setIsMounted] = React.useState(false)

  React.useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleToggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!tiktokUsername.trim()) {
      alert('Please enter a TikTok Username to remove')
      return
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to remove creator @${tiktokUsername}? This will delete all their data and cannot be undone.`
    )

    if (!confirmDelete) {
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Success - reset form and close dropdown
      setTiktokUsername("")
      setIsDropdownOpen(false)
      alert(`Creator @${tiktokUsername} has been removed successfully! (Demo mode - changes not persisted)`)
      
    } catch (error) {
      console.error('Error removing creator:', error)
      alert(`Error removing creator: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-2">
      <Button
        variant="ghost"
        className={cn(
          "w-full justify-start gap-2 h-10",
          collapsed ? "px-2" : "px-3"
        )}
        onClick={handleToggleDropdown}
        title={collapsed ? "Remove Creator" : undefined}
      >
        <UserMinus className="h-4 w-4 flex-shrink-0" />
        {!collapsed && <span className="truncate">Remove Creator</span>}
      </Button>
      
      {isMounted && isDropdownOpen && !collapsed && (
        <div className="px-2 pb-4 space-y-4 bg-red-50 rounded-md mx-1 border border-red-200">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="remove-tiktok-username" className="text-xs font-medium text-red-700">
                TikTok Username to Remove
              </Label>
              <Input
                id="remove-tiktok-username"
                type="text"
                placeholder="Enter TikTok username"
                value={tiktokUsername}
                onChange={(e) => setTiktokUsername(e.target.value)}
                className="h-8 text-sm border-red-200 focus:border-red-400"
              />
            </div>
            <Button 
              type="submit" 
              size="sm" 
              className="w-full h-7 text-xs bg-red-600 hover:bg-red-700" 
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Removing...' : 'Remove Creator'}
            </Button>
          </form>
        </div>
      )}
    </div>
  )
}


const ModifyPromptItem = ({ collapsed }: { collapsed?: boolean }) => {
  const router = useRouter()

  const handleClick = () => {
    router.push('/modify-prompt')
  }

  return (
    <Button
      variant="ghost"
      className={cn(
        "w-full justify-start gap-2 h-10",
        collapsed ? "px-2" : "px-3"
      )}
      onClick={handleClick}
      title={collapsed ? "Modify Prompt" : undefined}
    >
      <Edit className="h-4 w-4 flex-shrink-0" />
      {!collapsed && <span className="truncate">Modify Prompt</span>}
    </Button>
  )
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <div className={cn(
      "flex h-full flex-col border-r bg-background transition-all duration-300",
      collapsed ? "w-16" : "w-64",
      className
    )}>
      {/* Header */}
      <div className="flex h-16 items-center justify-between px-3 border-b">
        {!collapsed && (
          <h2 className="text-lg font-semibold tracking-tight">
            Creator Dashboard
          </h2>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 p-0"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex-1 space-y-1 p-2">
        <AddCreatorItem collapsed={collapsed} />
        <RemoveCreatorItem collapsed={collapsed} />
        <ModifyPromptItem collapsed={collapsed} />
      </div>

      <Separator />

      {/* Footer */}
      <div className="p-2">
        <div className={cn(
          "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground",
          collapsed && "justify-center"
        )}>
          {!collapsed && <span>v1.0.0</span>}
        </div>
      </div>
    </div>
  )
}

export function MobileSidebar() {
  const [open, setOpen] = React.useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 md:hidden">
          <Menu className="h-4 w-4" />
          <span className="sr-only">Open sidebar</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex h-16 items-center px-4 border-b">
            <h2 className="text-lg font-semibold tracking-tight">
              Creator Dashboard
            </h2>
          </div>

          {/* Navigation */}
          <div className="flex-1 space-y-1 p-2">
            <AddCreatorItem />
            <RemoveCreatorItem />
            <ModifyPromptItem />
          </div>

          <Separator />

          {/* Footer */}
          <div className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>v1.0.0</span>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
