import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Gamepad2 } from 'lucide-react'

function Home() {
    const { t } = useTranslation()

    return (
        <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-6">

            {/* Paarse achtergrondgloed */}
            <div className="pointer-events-none absolute -left-40 -top-40 h-125 w-125 rounded-full bg-primary/15 blur-[150px]" />

            {/* Blauwe achtergrondgloed */}
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-125 w-125 rounded-full bg-secondary/15 blur-[150px]" />

            <div className="relative z-10 max-w-4xl text-center">

                <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10">
                    <Gamepad2 size={40} className="text-primary" />
                </div>

                <h1 className="bg-linear-to-r from-primary to-secondary bg-clip-text text-5xl font-bold text-transparent md:text-8xl">
                    SaplimgX
                </h1>

                <h2 className="mt-6 text-2xl font-semibold md:text-3xl">
                    {t('home.welcome')}
                </h2>

                <p className="mt-4 text-xl text-text-secondary">
                    {t('home.subtitle')}
                </p>

                <p className="mx-auto mt-4 max-w-2xl text-text-secondary">
                    {t('home.description')}
                </p>

                <Link
                    to="/minecraft/mods-and-packs"
                    className="mt-10 inline-flex items-center gap-3 rounded-xl bg-primary px-8 py-4 font-semibold text-white transition-all hover:-translate-y-1 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/25"
                >
                    {t('home.explore')}
                    <ArrowRight size={20} />
                </Link>

            </div>

        </section>
    )
}

export default Home