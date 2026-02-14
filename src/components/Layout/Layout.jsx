import Header from '../Header/Header'
import { Outlet } from 'react-router-dom'
import Hero from '../Hero/Hero'
import Brend from '../../pages/Brend'
import Cards from '../Cards/Card'
import Card from '../Cards/Card'


function Layout() {
  return (
    <>
      <Header />
      <Hero/>
      <Brend/>
      <Outlet />
      <Card/>
      <Card/>
      <Card/>
    </>
  )
}

export default Layout