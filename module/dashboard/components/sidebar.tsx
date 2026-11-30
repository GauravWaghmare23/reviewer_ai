"use client"
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu,SidebarMenuButton, SidebarMenuItem, SidebarSeparator } from '@/components/ui/sidebar'
import Logout from '@/module/auth/logout'
import { useTheme } from 'next-themes'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { useSession } from '@/lib/auth-client'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { BookOpen, Settings, Moon, Sun, LogOut } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import Link from 'next/link'

const DashboardSidebar = () => {
    
    const {theme, setTheme} = useTheme();
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();

    useEffect(()=>{
        setMounted(true);
    },[])

  return (
    <Sidebar collapsible='icon'>

    </Sidebar>
  )
}

export default DashboardSidebar
