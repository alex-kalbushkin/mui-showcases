import { Box, Typography } from '@mui/material';
import classnames from 'classnames';
import { LoginForm } from '../LoginForm/LoginForm';

import styles from './LoginFormBlock.module.scss';

interface ILoginFormBlockProps {
  className?: string;
}

export const LoginFormBlock = ({ className = '' }: ILoginFormBlockProps) => {
  return (
    <Box className={classnames(styles.baseComponentsBlock, className)}>
      <Typography variant='h5' className={styles.title}>
        Login
      </Typography>

      <Box className={styles.formContainer}>
        <LoginForm />
      </Box>
    </Box>
  );
};
