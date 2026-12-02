'use client'
import { usePathname } from "next/navigation"
import Link from 'next/link'
import { cn } from "cn"
import { Suspense } from "react"

type NavProps = {
    href: string
    children: React.ReactNode
    className?: string
}

export default function NavLinks({ ...props }: NavProps) {
    return (
        <Suspense
            fallback={
                <Link href={props.href} className={props.className} prefetch>
                    {props.children}
                </Link>
            }
        >
            <ActiveLink href={props.href} className={props.className}>
                {props.children}
            </ActiveLink>
        </Suspense>
    )
}

function ActiveLink({ ...props }: NavProps) {
    const pathname = usePathname()

    return (
        <Link
            prefetch
            href={props.href}
            className={cn(
                "nav-link",
                props.className,
                pathname === (props.href) && "nav-active-link"
            )}
        >
            {props.children}
        </Link >
    )
}
