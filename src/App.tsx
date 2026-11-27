import { Home, PageNotFound, SearchAppBar } from 'components/index';
import { Route, Routes } from 'react-router';

export default function App() {
    return (
        <div>
            <SearchAppBar></SearchAppBar>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="*" element={<PageNotFound />} />
            </Routes>
        </div>
    );
}
