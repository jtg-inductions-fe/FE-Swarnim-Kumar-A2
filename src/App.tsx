import SearchAppBar from 'components/header';
import { Route, Routes } from 'react-router';

import { ERROR_MESSAGES } from '@constant';

function Home() {
    return (
        <div>
            <h1>Home Page</h1>{' '}
            {/*To redirect to relevant pages once authentication is enabled*/}
        </div>
    );
}

function PageNotFound() {
    return (
        <div>
            <h1>{ERROR_MESSAGES.GLOBAL.NOT_FOUND}</h1>
        </div>
    );
}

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
