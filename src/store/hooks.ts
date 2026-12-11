import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch, RootState } from './store';

const useAppDispatch = useDispatch.withTypes<AppDispatch>();
const useAppSelector = useSelector.withTypes<RootState>();

const useIsAuthenticated = () =>
    useAppSelector((state: RootState) => Boolean(state.auth.value));

export { useAppDispatch, useAppSelector, useIsAuthenticated };
