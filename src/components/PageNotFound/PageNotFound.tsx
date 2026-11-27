import { ERROR_MESSAGES } from '@constant';

export function PageNotFound() {
    return (
        <div>
            <h1>{ERROR_MESSAGES.GLOBAL.NOT_FOUND}</h1>
        </div>
    );
}
