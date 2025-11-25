import { InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Input } from '../../../Input/Input';
import { EInputType } from '../../../../types/input.types';
import { ECommonSize } from '../../../../types/common.types';

interface IPasswordProps {
  isFormValid: boolean;
  showPassword: boolean;
  password: string;
  passwordError: string;
  handlePasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handlePasswordBlur: () => void;
  handleTogglePasswordVisibility: () => void;
}

export const Password = ({
  isFormValid,
  showPassword,
  password,
  passwordError,
  handlePasswordChange,
  handlePasswordBlur,
  handleTogglePasswordVisibility,
}: IPasswordProps) => {
  return (
    <Input
      inputType={EInputType.WithLabel}
      label='Password'
      placeholder='Enter your password'
      tooltip={
        isFormValid
          ? ''
          : 'Password must contains at least one uppercase letter, digit, and special character'
      }
      type={showPassword ? 'text' : 'password'}
      value={password}
      onChange={handlePasswordChange}
      onBlur={handlePasswordBlur}
      error={!!passwordError}
      helperText={passwordError}
      inputSize={ECommonSize.Medium}
      required
      fullWidth
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position='end'>
              <IconButton
                aria-label='toggle password visibility'
                onClick={handleTogglePasswordVisibility}
                edge='end'
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
};
