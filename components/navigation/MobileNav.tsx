'use client'

import { useState, useEffect } from 'react'
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer"
import { homeSiteNav } from '@/lib/routes'
import NavLinks from './NavLinks'
import { SquareMenu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'

export default function MobileNav() {
    const [openNav, setOpenNav] = useState(false)
    const pathname = usePathname()

    useEffect(() => {
        setOpenNav(false)
    }, [pathname])

    return (
        <div className='block md:hidden'>
            <Drawer direction='right' open={openNav} onOpenChange={setOpenNav}>
                <DrawerTrigger aria-label='Open menu'>
                    <SquareMenu aria-hidden className='size-8 stroke-sg-900' />
                </DrawerTrigger>
                <DrawerContent className='flex flex-col'>
                    <DrawerHeader className='flex flex-row items-center justify-between'>
                        <DrawerTitle>Secret Garden</DrawerTitle>
                        <DrawerClose aria-label='Close menu'>
                            <X aria-hidden />
                        </DrawerClose>
                    </DrawerHeader>
                    <ul className='flex-1 flex flex-col justify-center items-center gap-4'>
                        {homeSiteNav.map(i => (
                            <li key={i.label}>
                                <NavLinks href={i.href}>{i.label}</NavLinks>
                            </li>
                        ))}
                    </ul>
                </DrawerContent>
            </Drawer>
        </div>
    )
}