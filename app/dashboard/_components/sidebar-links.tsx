"use client"

import Link from 'next/link';
import { Layout, Library } from "lucide-react";
import { usePathname } from 'next/navigation';

const links = [
    {
        name: 'Dashboard',
        href: '/dashboard',
        icon: Layout
    },
    {
        name: 'Courses',
        href: '/dashboard/courses',
        icon: Library,
    },
];

function SidebarLinks() {
    const pathname = usePathname()

    return (
        <>
            {links.map((link) => {
                const LinkIcon = link.icon
                return (
                    <Link
                        key={link.name}
                        href={link.href}
                        className={`
             flex h-12 grow items-center gap-2 rounded-md bg-card p-3 text-sm font-medium md:flex-none md:justify-start md:p-2 md:px-3
             ${
                pathname === link.href 
                ? 'bg-card-foreground text-background' : 'hover:bg-accent'}
             `}
                    >
                        <LinkIcon className="w-6" />
                        <p>{link.name}</p>
                    </Link>
                )
            })}
        </>
    )
}

export default SidebarLinks
