import { Box, Container } from '@mui/material';
import { useState } from 'react';
import { Button } from '../../common/components/Button/Button';
import { Checkbox } from '../../common/components/Checkbox/Checkbox';
import { Dialog } from '../../common/components/Dialog/Dialog';
import { Drawer } from '../../common/components/Drawer/Drawer';
import { Dropdown } from '../../common/components/Dropdown/Dropdown';
import { Input } from '../../common/components/Input/Input';
import { LoginForm } from '../../common/components/LoginForm/LoginForm';
import { Navigation } from '../../common/components/Navigation/Navigation';
import { Footer } from '../../common/components/Footer/Footer';
import { RadioButton } from '../../common/components/RadioButton/RadioButton';
// import { TransferList } from '../../common/components/TransferList/TransferList';
// import { Table } from '../../common/components/Table/Table';
// import { useTableService } from '../../common/components/Table/services/useTableService';
import { ECheckboxType } from '../../common/types/checkbox.types';
import { EDrawerAnchor, EDrawerVariant } from '../../common/types/drawer.types';

function MasterPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  // const {
  //   tableData: { headers, rows },
  // } = useTableService();

  const handleOpenDrawer = () => {
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
  };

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
            <Button onClick={handleOpenDrawer}>Open Drawer</Button>
            <Drawer
              open={drawerOpen}
              onClose={handleCloseDrawer}
              drawerAnchor={EDrawerAnchor.Left}
              drawerVariant={EDrawerVariant.Temporary}
              title='Drawer Title'
              contentText='Drawer Content Text'
            />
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

      <Footer />
    </Box>
  );
}

export default MasterPage;
