import Box from '@mui/material/Box';
import { ITableColumn, ITableRow } from '../../../types/table.types';
import { EUserRole, EUserStatus, IUserData } from '../../../types/user.types';
import {
  ERROR_MAIN,
  SUCCESS_MAIN,
  TEXT_PRIMARY,
} from '../../../styles/colors.constants';

export function useTableBlockService() {
  const { Admin, Moderator, User } = EUserRole;
  const { Active, Inactive } = EUserStatus;

  const UserStatus = ({ status }: { status: EUserStatus }) => (
    <Box
      component='span'
      sx={{
        padding: '4px 8px',
        borderRadius: '4px',
        backgroundColor: status === Active ? SUCCESS_MAIN : ERROR_MAIN,
        color: TEXT_PRIMARY,
        fontSize: '0.75rem',
      }}
    >
      {status}
    </Box>
  );

  const tableHeaders: ITableColumn<IUserData>[] = [
    { id: 'id', label: 'ID', minWidth: 50 },
    { id: 'name', label: 'Name', minWidth: 150 },
    { id: 'email', label: 'Email', minWidth: 200 },
    { id: 'role', label: 'Role', minWidth: 100 },
    {
      id: 'status',
      label: 'Status',
      minWidth: 100,
      align: 'center',
      format: (value: unknown) => {
        const status = String(value ?? '') as EUserStatus;

        return <UserStatus status={status} />;
      },
    },
  ];

  const tableRows: ITableRow<IUserData>[] = [
    {
      id: 1,
      data: {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@example.com',
        role: User,
        status: Active,
      },
    },
    {
      id: 2,
      data: {
        id: 2,
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        role: Moderator,
        status: Active,
      },
    },
    {
      id: 3,
      data: {
        id: 3,
        name: 'Bob Johnson',
        email: 'bob.johnson@example.com',
        role: User,
        status: Inactive,
      },
    },
    {
      id: 4,
      data: {
        id: 4,
        name: 'Alice Williams',
        email: 'alice.williams@example.com',
        role: User,
        status: Inactive,
      },
    },
    {
      id: 5,
      data: {
        id: 5,
        name: 'Alex Ka',
        email: 'alex-ka@example.com',
        role: Admin,
        status: Active,
      },
    },
  ];

  const tableData = {
    headers: tableHeaders,
    rows: tableRows,
  };

  return { tableData };
}
