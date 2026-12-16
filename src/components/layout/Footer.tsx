import { useTranslation } from 'react-i18next'

function Footer() {
    const { t } = useTranslation()

    return (
        <footer className="border-t border-border bg-surface/30">

            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">

                <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-xl font-bold text-transparent">
                    SaplimgX
                </span>

                <p className="text-sm text-text-secondary">
                    © {new Date().getFullYear()} SaplimgX. {t('footer.rights')}
                </p>

            </div>

        </footer>
    )
}

export default Footer