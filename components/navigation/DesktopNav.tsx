import { homeSiteNav } from '@/lib/routes'
import NavLinks from './NavLinks'

export default function DesktopNav() {

    return (
        <ul className='hidden md:flex flex-row items-center justify-center gap-4'>
            {homeSiteNav?.map(i => (
                <li key={i.label}>
                    <NavLinks href={i.href}>
                        {i.label}
                    </NavLinks>
                </li>
            ))}
        </ul>
    )
}
