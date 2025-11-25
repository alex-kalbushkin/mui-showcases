import {
  TableProps as MuiTableProps,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import classnames from 'classnames';
import { ReactNode } from 'react';
import {
  ETableStickyHeader,
  ETableVariant,
  ITableColumn,
  ITableRow,
} from '../../types/table.types';
import { ECommonSize, TSmallOrMediumSize } from '../../types/common.types';

import styles from './Table.module.scss';

interface ITableProps<
  T extends Record<string, unknown> = Record<string, unknown>
> extends Omit<MuiTableProps, 'size' | 'stickyHeader'> {
  tableSize?: TSmallOrMediumSize;
  tableVariant?: ETableVariant;
  tableStickyHeader?: ETableStickyHeader;
  columns: ITableColumn<T>[];
  rows: ITableRow<T>[];
  className?: string;
  containerClassName?: string;
  children?: ReactNode;
}

export const Table = <
  T extends Record<string, unknown> = Record<string, unknown>
>({
  tableSize = ECommonSize.Medium,
  tableVariant = ETableVariant.Standard,
  tableStickyHeader = ETableStickyHeader.Disabled,
  columns,
  rows,
  className = '',
  containerClassName = '',
  children,
  ...muiProps
}: ITableProps<T>) => {
  const { Small, Medium } = ECommonSize;
  const { Outlined } = ETableVariant;
  const { Enabled } = ETableStickyHeader;

  const tableCalculatedClassnames: Record<string, boolean> = {
    [styles.small]: tableSize === Small,
    [styles.medium]: tableSize === Medium,
    [styles.outlined]: tableVariant === Outlined,
    [styles.stickyHeader]: tableStickyHeader === Enabled,
  };

  const isStickyHeader = tableStickyHeader === Enabled;

  return (
    <TableContainer
      component={Paper}
      className={classnames(styles.tableContainer, containerClassName)}
    >
      <MuiTable
        {...muiProps}
        size={tableSize}
        stickyHeader={isStickyHeader}
        className={classnames(
          styles.customTable,
          tableCalculatedClassnames,
          className
        )}
      >
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={column.id}
                align={column.align || 'left'}
                style={{ minWidth: column.minWidth }}
                className={styles.tableHeadCell}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((row) => (
            <TableRow hover key={row.id} className={styles.tableBodyRow}>
              {columns.map((column) => {
                const value = row.data[column.id];
                return (
                  <TableCell
                    key={String(column.id)}
                    align={column.align || 'left'}
                    className={styles.tableBodyCell}
                  >
                    {column.format
                      ? column.format(value, row.data)
                      : String(value ?? '')}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
        {children}
      </MuiTable>
    </TableContainer>
  );
};
