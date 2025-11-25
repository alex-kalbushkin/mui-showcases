import { Box, Container } from '@mui/material';
import { Navigation } from '../../common/components/Navigation/Navigation';
import { Footer } from '../../common/components/Footer/Footer';
import { CommonComponentsBlock } from '../../common/components/CommonComponentsBlock/CommonComponentsBlock';
import { LoginFormBlock } from '../../common/components/LoginFormBlock/LoginFormBlock';
import { TableBlock } from '../../common/components/TableBlock/TableBlock';
import { TransferListBlock } from '../../common/components/TransferListBlock/TransferListBlock';
import { ENavigationSectionId } from '../../common/types/common.types';

function MasterPage() {
  const { Common, Login, Table, Transfer } = ENavigationSectionId;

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
          pt: '64px', // Account for fixed AppBar height
        }}
      >
        <Container maxWidth='lg' sx={{ py: 4 }}>
          <Box id={Common}>
            <CommonComponentsBlock />
          </Box>

          <Box id={Login}>
            <LoginFormBlock />
          </Box>

          <Box id={Table}>
            <TableBlock />
          </Box>

          <Box id={Transfer}>
            <TransferListBlock />
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default MasterPage;
