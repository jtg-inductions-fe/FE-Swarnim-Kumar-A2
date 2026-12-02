import { Header } from 'components/index';
import { Home, PageNotFound } from 'pages/index';
import { Route, Routes } from 'react-router';

export default function App() {
    return (
        <div>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="*" element={<PageNotFound />} />
            </Routes>
        </div>
    );
}
