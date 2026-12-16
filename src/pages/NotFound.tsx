import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function NotFound() {
    const { t } = useTranslation()

    return (
        <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">

            <h1 className="bg-linear-to-r from-primary to-secondary bg-clip-text text-9xl font-bold text-transparent">
                404
            </h1>

            <h2 className="mt-6 text-3xl font-semibold">
                {t('notFound.title')}
            </h2>

            <Link
                to="/"
                className="mt-8 rounded-xl bg-primary px-6 py-3 text-white transition-colors hover:bg-primary-hover"
            >
                {t('notFound.back')}
            </Link>

        </section>
    )
}

export default NotFound