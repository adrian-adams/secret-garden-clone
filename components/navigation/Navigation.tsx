import Image from 'next/image'
import Link from 'next/link'
import { routes } from '@/lib/routes'
import DesktopNav from '@/components/navigation/DesktopNav'
import MobileNav from '@/components/navigation/MobileNav'
import sgLogo from '@/public/secret-garden/sg-logo.webp'

export default function Navigation() {
    return (
        <header className='fixed top-0 left-0 z-50 bg-transparent p-4 w-full backdrop-blur-3xl'>
            <nav className='relative flex flex-row items-center justify-between rounded-3xl p-4 bg-sg-200'>
                <div className='flex items-center justify-between w-25 md:w-40'>
                    <Link
                        href={routes.home()}
                        target='_self'
                    >
                        <Image
                            src={sgLogo}
                            alt="Secret Garden"
                            loading='eager'
                            placeholder='blur'
                            width={0}
                            height={0}
                            className='object-cover hover:scale-115 transition-all duration-500 ease-in-out'
                        />
                    </Link>
                </div>
                <div>
                    <DesktopNav />
                    <MobileNav />
                </div>
            </nav>
        </header>
    )
}
