import { Box, Container } from '@mui/material';
import { Button } from '../../common/components/Button/Button';
import { Checkbox } from '../../common/components/Checkbox/Checkbox';
import { Dialog } from '../../common/components/Dialog/Dialog';
import { Dropdown } from '../../common/components/Dropdown/Dropdown';
import { Input } from '../../common/components/Input/Input';
import { LoginForm } from '../../common/components/LoginForm/LoginForm';
import { Navigation } from '../../common/components/Navigation/Navigation';
import { RadioButton } from '../../common/components/RadioButton/RadioButton';
// import { TransferList } from '../../common/components/TransferList/TransferList';
// import { Table } from '../../common/components/Table/Table';
// import { useTableService } from '../../common/components/Table/services/useTableService';
import { ECheckboxType } from '../../common/types/checkbox.types';

function MasterPage() {
  // const {
  //   tableData: { headers, rows },
  // } = useTableService();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Box
        component='header'
        sx={{
          width: '100%',
        }}
      >
        <Navigation />
      </Box>

      <Box
        component='main'
        sx={{
          flexGrow: 1,
          width: '100%',
        }}
      >
        <Container maxWidth='lg' sx={{ py: 4 }}>
          <>
            <Button>Click me!</Button>
            <Checkbox label='Check me' checkboxType={ECheckboxType.WithLabel} />
            <Dropdown options={[]} />
            <Dialog open={false} onClose={() => {}} />
            <Input />
            <RadioButton />
            <LoginForm />
            {/* <Table columns={headers} rows={rows} /> */}

            {/* <Box sx={{ mt: 4 }}>
              <Typography variant='h5' sx={{ mb: 2 }}>
                Transfer List Component Example
              </Typography>
              <TransferList
                transferListSize={ECommonSize.Medium}
                transferListColor={ETransferListColor.Primary}
                transferListVariant={ETransferListVariant.Standard}
                leftTitle='Available Items'
                rightTitle='Selected Items'
                leftItems={transferListLeftItems}
                rightItems={transferListRightItems}
              />
            </Box> */}
          </>
        </Container>
      </Box>
    </Box>
  );
}

export default MasterPage;
