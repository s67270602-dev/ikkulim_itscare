import React from 'react'
import {useLocation} from 'react-router-dom'
import pages from '../seo.json'

// Only pass a public route key. Never forward any customer data, query or hash.
export default function BookingLink({service='ice', ...props}: React.ComponentProps<'a'> & {service?: 'ice'|'regular'|'quote'}) {
  const path=useLocation().pathname.replace(/\/$/,'') || '/'
  const originPage=Object.hasOwn(pages,path) ? path.slice(1) : ''
  const params=new URLSearchParams({from:'ice'})
  if(originPage) params.set('page',originPage)
  return <a {...props} href={`https://itscare-clean.vercel.app/booking/${service}?${params}`} />
}
