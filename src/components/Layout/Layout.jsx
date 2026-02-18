import Header from '../Header/Header'
import { Outlet } from 'react-router-dom'
import Hero from '../Hero/Hero'
import Brend from '../../pages/Brend'
import Include from "../Include/Include"
import Card from '../Cards/Card'
import Style from '../Style/Style'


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
      <Style/>
      <Include/>
    </>
  )
}

export default Layout