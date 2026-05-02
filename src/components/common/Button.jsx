import clsx from 'clsx';
import { motion } from 'framer-motion';

const styles = {
  primary: 'btn-primary',
  ghost: 'btn-ghost',
  outline: 'btn-outline',
};

export default function Button({
  variant = 'primary',
  className,
  children,
  as: Comp = 'button',
  ...rest
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -1 }}
      className={clsx(styles[variant], className)}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
