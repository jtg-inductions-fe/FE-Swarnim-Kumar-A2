import { useDispatch, useSelector } from 'react-redux';

import { AppDispatch, RootState } from './store';

const useAppDispatch = useDispatch.withTypes<AppDispatch>();
const useAppSelector = useSelector.withTypes<RootState>();

const useIsAuthenticated = () =>
    useAppSelector((state) => state.authReducer.isAuthenticated);

export { useAppDispatch, useAppSelector, useIsAuthenticated };
