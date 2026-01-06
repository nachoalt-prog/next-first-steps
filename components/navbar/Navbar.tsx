import { HomeIcon } from '@primer/octicons-react'
import Link from 'next/link'
import { ActiveLink } from '../active-link/ActiveLink'

const navItems = [
  { path: '/about', text: 'About' },
  { path: '/pricing', text: 'Pricing' },
  { path: '/contact', text: 'Contact' },
]

export const Navbar = async () => {
  return (
    <nav className='flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded'>

      <Link className='flex items-center' href={'/'}>
        <HomeIcon size={16} className='mr-2' />
        <span>Home</span>
      </Link>

      <div className='flex flex-1'></div>

      {
        navItems.map(navItem => (
          <ActiveLink key={navItem.path} {...navItem} />

          // <Link key={navItem.path} className='mr-2' href={navItem.path}>{navItem.text}</Link>
        ))
      }
    </nav>
  )
}