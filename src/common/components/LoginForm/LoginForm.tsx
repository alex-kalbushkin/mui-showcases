import { Box, Paper } from '@mui/material';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Checkbox } from '../Checkbox/Checkbox';
import { Dialog } from '../Dialog/Dialog';
import { Dropdown, IDropdownOption } from '../Dropdown/Dropdown';
import { Input } from '../Input/Input';
import { RadioButton } from '../RadioButton/RadioButton';
import { EButtonType } from '../../types/button.types';
import { ECheckboxType } from '../../types/checkbox.types';
import {
  EDialogSize,
  EDialogType,
  IDialogAction,
} from '../../types/dialog.types';
import { EDropdownType } from '../../types/dropdown.types';
import { EInputType } from '../../types/input.types';
import { ERadioButtonType } from '../../types/radioButton.types';
import { ECommonSize } from '../../types/common.types';

export const LoginForm = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [country, setCountry] = useState('');
  const [userType, setUserType] = useState('individual');
  const [rememberMe, setRememberMe] = useState(false);

  const countryOptions: IDropdownOption[] = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' },
  ];

  const handleLogin = () => {
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  const dialogActions: IDialogAction[] = [
    {
      title: 'Close',
      buttonType: EButtonType.Common,
      onClick: handleCloseDialog,
    },
  ];

  return (
    <>
      <Paper
        sx={{
          padding: 4,
          maxWidth: 500,
          margin: '0 auto',
          backgroundColor: (theme) => theme.palette.background.paper,
        }}
      >
        <Box
          component='form'
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          <Input
            inputType={EInputType.WithLabel}
            label='Email'
            placeholder='Enter your email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            inputSize={ECommonSize.Medium}
            fullWidth
          />

          <Input
            inputType={EInputType.WithLabel}
            label='Password'
            placeholder='Enter your password'
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            inputSize={ECommonSize.Medium}
            fullWidth
          />

          <Dropdown
            dropdownType={EDropdownType.WithLabel}
            label='Country'
            placeholder='Select country'
            options={countryOptions}
            value={country}
            onChange={(e) => setCountry(e.target.value as string)}
            dropdownSize={ECommonSize.Medium}
            fullWidth
          />

          <Box
            sx={{
              display: 'flex',
              gap: 2,
            }}
          >
            <RadioButton
              radioButtonType={ERadioButtonType.WithLabel}
              label='Individual'
              name='userType'
              checked={userType === 'individual'}
              onChange={(_, checked) => {
                if (checked) {
                  setUserType('individual');
                }
              }}
            />
            <RadioButton
              radioButtonType={ERadioButtonType.WithLabel}
              label='Business'
              name='userType'
              checked={userType === 'business'}
              onChange={(_, checked) => {
                if (checked) {
                  setUserType('business');
                }
              }}
            />
          </Box>

          <Checkbox
            checkboxType={ECheckboxType.WithLabel}
            label='Remember me'
            checked={rememberMe}
            onChange={(_, checked) => setRememberMe(checked)}
          />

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
              tooltip='Login!'
              onClick={handleLogin}
            >
              Login
            </Button>
          </Box>
        </Box>
      </Paper>

      <Dialog
        open={isDialogOpen}
        onClose={handleCloseDialog}
        dialogSize={EDialogSize.Small}
        dialogType={EDialogType.Confirmation}
        contentText="You're successfully logged in"
        actions={dialogActions}
        showCloseButton={false}
      />
    </>
  );
};
