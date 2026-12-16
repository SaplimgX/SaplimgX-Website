import { HashRouter, Routes, Route } from 'react-router-dom'

import Layout from './components/layout/Layout'

import Home from './pages/Home'
import About from './pages/About'
import ModsAndPacks from './pages/minecraft/ModsAndPacks'
import Login from './pages/admin/Login'
import NotFound from './pages/NotFound'

function App() {
    return (
        <HashRouter>

            <Routes>

                <Route element={<Layout />}>

                    <Route index element={<Home />} />

                    <Route
                        path="/minecraft/mods-and-packs"
                        element={<ModsAndPacks />}
                    />

                    <Route
                        path="/about"
                        element={<About />}
                    />

                    <Route
                        path="/admin"
                        element={<Login />}
                    />

                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Route>

            </Routes>

        </HashRouter>
    )
}

export default App