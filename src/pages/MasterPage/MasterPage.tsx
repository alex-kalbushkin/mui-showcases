import { Box, Container } from '@mui/material';
import { Navigation } from '../../common/components/Navigation/Navigation';
import { Footer } from '../../common/components/Footer/Footer';
import { CommonComponentsBlock } from '../../common/components/CommonComponentsBlock/CommonComponentsBlock';
import { LoginFormBlock } from '../../common/components/LoginFormBlock/LoginFormBlock';
import { TableBlock } from '../../common/components/TableBlock/TableBlock';

function MasterPage() {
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
          <CommonComponentsBlock />

          <LoginFormBlock />

          <TableBlock />
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default MasterPage;
