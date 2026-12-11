import { createContext } from 'react';

type NotificationContextValue = {
    showError: (error: unknown) => void;
};

const NotificationContext = createContext<NotificationContextValue | null>(
    null,
);

export { NotificationContext };
