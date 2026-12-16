import { useTranslation } from 'react-i18next'
import { Shield } from 'lucide-react'

function Login() {
    const { t } = useTranslation()

    return (
        <section className="flex min-h-[70vh] items-center justify-center px-6">

            <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 text-center">

                <Shield
                    size={48}
                    className="mx-auto mb-6 text-primary"
                />

                <h1 className="text-3xl font-bold">
                    {t('admin.login')}
                </h1>

            </div>

        </section>
    )
}

export default Login