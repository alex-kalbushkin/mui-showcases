import { Box } from '@mui/material';
import { RadioButton } from '../../../RadioButton/RadioButton';
import { ERadioButtonType } from '../../../../types/radioButton.types';
import { EUserRole } from '../../../../types/user.types';

interface IUserTypeProps {
  userType: EUserRole;
  setUserType: (userType: EUserRole) => void;
}

export const UserType = ({ userType, setUserType }: IUserTypeProps) => {
  const { Admin, User } = EUserRole;
  const { WithLabel } = ERadioButtonType;

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
      }}
    >
      <RadioButton
        radioButtonType={WithLabel}
        label={User}
        name='userType'
        checked={userType === User}
        onChange={(_, checked) => {
          if (checked) {
            setUserType(User);
          }
        }}
      />
      <RadioButton
        radioButtonType={WithLabel}
        label={Admin}
        name='userType'
        checked={userType === Admin}
        onChange={(_, checked) => {
          if (checked) {
            setUserType(Admin);
          }
        }}
      />
    </Box>
  );
};
