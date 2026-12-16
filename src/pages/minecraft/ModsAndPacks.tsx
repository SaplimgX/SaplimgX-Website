import { useTranslation } from 'react-i18next'
import { Blocks } from 'lucide-react'

function ModsAndPacks() {
    const { t } = useTranslation()

    return (
        <section className="mx-auto max-w-7xl px-6 py-16">

            <div className="mb-12">

                <div className="mb-4 flex items-center gap-3 text-primary">
                    <Blocks size={30} />
                    <span>Minecraft</span>
                </div>

                <h1 className="text-4xl font-bold md:text-5xl">
                    {t('minecraft.title')}
                </h1>

                <p className="mt-4 text-lg text-text-secondary">
                    {t('minecraft.description')}
                </p>

            </div>

        </section>
    )
}

export default ModsAndPacks