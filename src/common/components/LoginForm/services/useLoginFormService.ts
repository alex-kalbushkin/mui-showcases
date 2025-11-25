import { useState } from 'react';
import { EButtonType } from '../../../types/button.types';
import { IDialogAction } from '../../../types/dialog.types';
import { IDropdownOption } from '../../../types/dropdown.types';
import { EUserType } from '../../../types/user.types';

export function useLoginFormService() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [country, setCountry] = useState('');
  const [userType, setUserType] = useState<EUserType>(EUserType.Individual);
  const [rememberMe, setRememberMe] = useState(false);

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const countryOptions: IDropdownOption[] = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' },
  ];

  const validateEmail = (emailValue: string): string => {
    if (!emailValue) {
      return 'Email is required';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailValue)) {
      return 'Please enter a valid email address';
    }

    return '';
  };

  const validatePassword = (passwordValue: string): string => {
    if (!passwordValue) {
      return 'Password is required';
    }

    const hasUppercase = /[A-Z]/.test(passwordValue);
    const hasDigit = /[0-9]/.test(passwordValue);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(passwordValue);

    if (!hasUppercase) {
      return 'Password must contain at least one uppercase letter';
    }

    if (!hasDigit) {
      return 'Password must contain at least one digit';
    }

    if (!hasSpecialChar) {
      return 'Password must contain at least one special character';
    }

    return '';
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value;
    setEmail(newEmail);

    if (emailTouched) {
      setEmailError(validateEmail(newEmail));
    }
  };

  const handleEmailBlur = () => {
    setEmailTouched(true);
    setEmailError(validateEmail(email));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);

    if (passwordTouched) {
      setPasswordError(validatePassword(newPassword));
    }
  };

  const handlePasswordBlur = () => {
    setPasswordTouched(true);
    setPasswordError(validatePassword(password));
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleLogin = () => {
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);

    setEmailTouched(true);
    setPasswordTouched(true);
    setEmailError(emailErr);
    setPasswordError(passwordErr);

    if (!emailErr && !passwordErr) {
      setIsDialogOpen(true);
    }
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  const isFormValid = !emailError && !passwordError && !!email && !!password;

  const dialogActions: IDialogAction[] = [
    {
      title: 'Close',
      buttonType: EButtonType.Common,
      onClick: handleCloseDialog,
    },
  ];

  return {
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
  };
}
