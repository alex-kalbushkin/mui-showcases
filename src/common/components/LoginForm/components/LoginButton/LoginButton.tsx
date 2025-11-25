import { Box } from '@mui/material';
import { Button } from '../../../Button/Button';
import { EButtonType } from '../../../../types/button.types';
import { ECommonSize } from '../../../../types/common.types';

interface ILoginButtonProps {
  isFormValid: boolean;
  handleLogin: () => void;
}

export const LoginButton = ({
  isFormValid,
  handleLogin,
}: ILoginButtonProps) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'flex-end',
        marginTop: 2,
      }}
    >
      <Button
        buttonType={EButtonType.Common}
        buttonSize={ECommonSize.Medium}
        tooltip={isFormValid ? 'Login' : 'Please, fill in all required fields'}
        disabled={!isFormValid}
        onClick={handleLogin}
      >
        Login
      </Button>
    </Box>
  );
};
