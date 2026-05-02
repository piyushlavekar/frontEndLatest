import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme, setTheme } from '../store/slices/themeSlice.js';

export const useTheme = () => {
  const mode = useSelector((s) => s.theme.mode);
  const dispatch = useDispatch();
  return {
    mode,
    isDark: mode === 'dark',
    toggle: () => dispatch(toggleTheme()),
    set: (m) => dispatch(setTheme(m)),
  };
};
