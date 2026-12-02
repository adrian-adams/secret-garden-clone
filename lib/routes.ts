import { type Route } from "next";


export const routes = {
    home: () => '/' as Route,
    about: () => '/about' as Route,
    shop: () => '/shop' as Route,
    cart: () => '/cart' as Route,
    delivery_and_returns: () => '/delivery-and-returns' as Route,
    privacy_policy: () => '/privacy-policy' as Route,
    tcs: () => 'terms-and-consitions' as Route
} as const

type SiteLocations = "Site Nav" | "Footer" | "Cart"

type SiteNavProps = {
    label: string
    href: string
    target?: React.HTMLAttributeAnchorTarget
    location?: SiteLocations[]
}

export const siteNavigation: SiteNavProps[] = [
    { label: 'Home', href: routes.home(), target: '_self', location: ['Site Nav'] },
    { label: 'About', href: routes.about(), target: '_self' },
    { label: 'Shop', href: routes.shop(), target: '_self', location: ['Site Nav'] },
    { label: 'Cart', href: routes.cart(), target: '_self', location: ['Site Nav', 'Cart'] },
    { label: 'Delivery & Returns', href: routes.delivery_and_returns(), target: '_self', location: ['Footer'] },
    { label: 'Privacy Policy', href: routes.privacy_policy(), target: '_self', location: ['Footer'] },
    { label: 'Terms & Conditions', href: routes.tcs(), target: '_self', location: ['Footer'] },
]

export const homeSiteNav: SiteNavProps[] = 
    siteNavigation?.filter(i => i.location?.includes('Site Nav')) ?? []

export const footerPolicyNav: SiteNavProps[] = 
    siteNavigation?.filter(i => i.location?.includes('Footer')) ?? []