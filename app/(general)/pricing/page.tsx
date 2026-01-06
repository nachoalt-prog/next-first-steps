import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing Title',
  description: 'Esta es la página de precios de mi servicio',
  keywords: ['About Page', 'Ignacio', 'Información', '...']
};

export default function PricingPage() {
  return (
    <>
      <span className='text-7xl'>Pricing Page</span>
    </>
  )
}