import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Gamepad2, Menu, X, LogIn, Globe } from 'lucide-react'

function Navbar() {
    const { t, i18n } = useTranslation()
    const [menuOpen, setMenuOpen] = useState(false)

    const navigation = [
        { path: '/', label: 'nav.home' },
        { path: '/minecraft/mods-and-packs', label: 'nav.minecraft' },
        { path: '/about', label: 'nav.about' }
    ]

    const toggleLanguage = () => {
        i18n.changeLanguage(
            i18n.language === 'nl' ? 'en' : 'nl'
        )
    }

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">

            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center gap-3"
                    onClick={() => setMenuOpen(false)}
                >
                    <div className="rounded-xl bg-linear-to-br from-primary to-secondary p-2.5">
                        <Gamepad2 size={26} className="text-white" />
                    </div>

                    <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-2xl font-bold text-transparent">
                        SaplimgX
                    </span>
                </Link>

                {/* Desktop navigatie */}
                <div className="hidden items-center gap-8 md:flex">

                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) =>
                                `font-medium transition-colors ${
                                    isActive
                                        ? 'text-primary'
                                        : 'text-text-secondary hover:text-text-primary'
                                }`
                            }
                        >
                            {t(item.label)}
                        </NavLink>
                    ))}

                </div>

                {/* Desktop knoppen */}
                <div className="hidden items-center gap-4 md:flex">

                    <button
                        onClick={toggleLanguage}
                        aria-label="Change language"
                        className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 transition-colors hover:border-primary"
                    >
                        <Globe size={18} />
                        {i18n.language.toUpperCase()}
                    </button>

                    <Link
                        to="/admin"
                        className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 font-medium text-white transition-colors hover:bg-primary-hover"
                    >
                        <LogIn size={18} />
                        {t('nav.login')}
                    </Link>

                </div>

                {/* Mobiele menuknop */}
                <button
                    className="md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </nav>

            {/* Mobiele navigatie */}
            {menuOpen && (
                <div className="space-y-4 border-t border-border bg-background p-6 md:hidden">

                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                `block rounded-lg p-3 ${
                                    isActive
                                        ? 'bg-primary/10 text-primary'
                                        : 'text-text-secondary hover:bg-surface'
                                }`
                            }
                        >
                            {t(item.label)}
                        </NavLink>
                    ))}

                    <button
                        onClick={toggleLanguage}
                        className="flex w-full items-center gap-3 rounded-lg border border-border p-3"
                    >
                        <Globe size={20} />
                        {i18n.language === 'nl' ? 'English' : 'Nederlands'}
                    </button>

                    <Link
                        to="/admin"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 rounded-lg bg-primary p-3 text-white"
                    >
                        <LogIn size={20} />
                        {t('nav.login')}
                    </Link>

                </div>
            )}

        </header>
    )
}

export default Navbar