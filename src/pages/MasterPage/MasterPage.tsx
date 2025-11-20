import { Box, Container } from '@mui/material';
import { Navigation } from '../../common/components/Navigation/Navigation';
import { Button } from '../../common/components/Button/Button';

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
          <Button>Click me!</Button>
        </Container>
      </Box>
    </Box>
  );
}

export default MasterPage;
