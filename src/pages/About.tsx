import { useTranslation } from 'react-i18next'

function About() {
    const { t } = useTranslation()

    return (
        <section className="mx-auto max-w-7xl px-6 py-16">

            <h1 className="text-4xl font-bold md:text-5xl">
                {t('about.title')}
            </h1>

        </section>
    )
}

export default About