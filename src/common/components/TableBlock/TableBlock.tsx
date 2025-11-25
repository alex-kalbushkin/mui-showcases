import { Box, Typography } from '@mui/material';
import classnames from 'classnames';
import { Table } from '../Table/Table';
import { ECommonSize } from '../../types/common.types';
import { useTableBlockService } from './services/useTableBlockService';

import styles from './TableBlock.module.scss';

interface ITableBlockProps {
  className?: string;
}

export const TableBlock = ({ className = '' }: ITableBlockProps) => {
  const { tableData } = useTableBlockService();

  return (
    <Box className={classnames(styles.baseComponentsBlock, className)}>
      <Typography variant='h5' className={styles.title}>
        Table
      </Typography>

      <Box className={styles.tableContainer}>
        <Table
          columns={tableData.headers}
          rows={tableData.rows}
          tableSize={ECommonSize.Medium}
        />
      </Box>
    </Box>
  );
};
