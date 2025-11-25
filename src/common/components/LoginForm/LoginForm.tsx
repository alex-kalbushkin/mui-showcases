import { Box, Paper } from '@mui/material';
import { Checkbox } from '../Checkbox/Checkbox';
import { Dialog } from '../Dialog/Dialog';
import { Dropdown } from '../Dropdown/Dropdown';
import { Input } from '../Input/Input';
import { ECheckboxType } from '../../types/checkbox.types';
import { EDialogSize, EDialogType } from '../../types/dialog.types';
import { EDropdownType } from '../../types/dropdown.types';
import { EInputType } from '../../types/input.types';
import { ECommonSize } from '../../types/common.types';
import { LoginButton } from './components/LoginButton/LoginButton';
import { Password } from './components/Password/Password';
import { UserType } from './components/UserType/UserType';
import { useLoginFormService } from './services/useLoginFormService';

export const LoginForm = () => {
  const { Medium } = ECommonSize;

  const {
    isDialogOpen,
    email,
    password,
    country,
    userType,
    rememberMe,
    showPassword,
    emailError,
    passwordError,
    countryOptions,
    isFormValid,
    dialogActions,
    handleEmailChange,
    handleEmailBlur,
    handlePasswordChange,
    handlePasswordBlur,
    handleTogglePasswordVisibility,
    handleLogin,
    handleCloseDialog,
    setCountry,
    setRememberMe,
    setUserType,
  } = useLoginFormService();

  return (
    <>
      <Paper
        sx={{
          padding: 4,
          width: 450,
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
            tooltip='Enter your email'
            value={email}
            onChange={handleEmailChange}
            onBlur={handleEmailBlur}
            error={!!emailError}
            helperText={emailError}
            inputSize={ECommonSize.Medium}
            required
            fullWidth
          />

          <Password
            isFormValid={isFormValid}
            showPassword={showPassword}
            password={password}
            handlePasswordChange={handlePasswordChange}
            handlePasswordBlur={handlePasswordBlur}
            passwordError={passwordError}
            handleTogglePasswordVisibility={handleTogglePasswordVisibility}
          />

          <Dropdown
            dropdownType={EDropdownType.WithLabel}
            label='Country'
            placeholder='Select country'
            options={countryOptions}
            value={country}
            onChange={(e) => setCountry(e.target.value as string)}
            dropdownSize={Medium}
            fullWidth
          />

          <UserType userType={userType} setUserType={setUserType} />

          <Checkbox
            checkboxType={ECheckboxType.WithLabel}
            label='Remember me'
            checked={rememberMe}
            onChange={(_, checked) => setRememberMe(checked)}
          />

          <LoginButton isFormValid={isFormValid} handleLogin={handleLogin} />
        </Box>
      </Paper>

      <Dialog
        open={isDialogOpen}
        onClose={handleCloseDialog}
        dialogSize={EDialogSize.Small}
        dialogType={EDialogType.Confirmation}
        contentText={`You are successfully logged in as ${email}`}
        actions={dialogActions}
        showCloseButton={false}
        disableRestoreFocus
      />
    </>
  );
};
