
import { useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { CatalogProvider } from './catalog.jsx'
import SiteLayout from './components/SiteLayout.jsx'
import Home from './pages/Home.jsx'
import ProductPage from './pages/ProductPage.jsx'
import NotFound from './pages/NotFound.jsx'
import AdminLayout from './admin/AdminLayout.jsx'
import AdminLogin from './admin/AdminLogin.jsx'
import AdminProducts from './admin/AdminProducts.jsx'
import AdminProductForm from './admin/AdminProductForm.jsx'
import AdminCategories from './admin/AdminCategories.jsx'
import AdminBanners from './admin/AdminBanners.jsx'

function AnnouncementPopup() {
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(() => {
    return !sessionStorage.getItem('announcement-popup-closed')
  })

  useEffect(() => {
    if (!isOpen) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') closePopup()
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  function closePopup() {
    sessionStorage.setItem('announcement-popup-closed', 'true')
    setIsOpen(false)
  }

  if (!isOpen || pathname.startsWith('/admin')) return null

  return (
    <div className="announcement-overlay" onClick={closePopup}>
      <div
        className="announcement-popup"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="announcement-close"
          onClick={closePopup}
          aria-label="დახურვა"
        >
          ×
        </button>
        <img
          src="/ამოვარდეს.png"
          alt="მნიშვნელოვანი განცხადება"
          className="announcement-image"
        />
      </div>
    </div>
  )
}

// Scrolls to #hash targets on every navigation that has one.
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const lastPath = useRef(pathname)

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      )
    } else if (lastPath.current !== pathname) {
      window.scrollTo(0, 0)
    }
    lastPath.current = pathname
  }, [pathname, hash, key])

  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <AnnouncementPopup />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminProducts />} />
          <Route path="products/new" element={<AdminProductForm />} />
          <Route path="products/:id" element={<AdminProductForm />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="banners" element={<AdminBanners />} />
        </Route>
        <Route element={<CatalogProvider><SiteLayout /></CatalogProvider>}>
          <Route index element={<Home />} />
          <Route path="product/:id" element={<ProductPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

