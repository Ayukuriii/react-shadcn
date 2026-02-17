import {
  LayoutDashboard,
  History,
  Wrench,
  LogOutIcon,
  Coins,
  Plus,
  User,
  Users,
  Clock,
  Settings,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '../ui/sidebar'
import { Button } from '../ui/button'
import suwenengLogoBrown from '@/assets/images/suweneng-logo.png'
import { useState } from 'react'

/** Main app navigation items. Add href or onClick when wiring up routing/actions. */
const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Order History', icon: History },
  { label: 'Commission Report', icon: Coins },
  { label: 'Services', icon: Wrench },
  { label: 'Additional Services', icon: Plus },
  { label: 'Therapists', icon: User },
  { label: 'Customers', icon: Users },
  { label: 'Session Limit', icon: Clock },
  { label: 'Settings', icon: Settings },
]

export function AppSidebar() {
  const [activeItem, setActiveItem] = useState(navItems[0])
  const handleClick = (label) => {
    console.log(label)
    setActiveItem(label)
  }

  return (
    <Sidebar>
      {/* header */}
      <SidebarHeader>
        <img
          src={suwenengLogoBrown}
          alt="Logo"
          className="w-full h-20 object-contain"
        />
      </SidebarHeader>

      {/* content */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu className={'mt-4 text-white text-lg font-medium'}>
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    className={`hover:bg-secondary hover:text-black cursor-pointer ${activeItem === item.label ? 'bg-secondary text-black' : ''}`}
                    onClick={() => handleClick(item.label)}
                  >
                    <Icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      {/* footer */}
      <SidebarFooter>
        <Button
          className={
            'w-full justify-start cursor-pointer bg-white text-black hover:bg-secondary hover:text-black'
          }
        >
          <LogOutIcon />
          Log out
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}
