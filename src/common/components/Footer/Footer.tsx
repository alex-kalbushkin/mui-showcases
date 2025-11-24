import { Box, Typography, Link } from '@mui/material';
import classnames from 'classnames';
import styles from './Footer.module.scss';

interface IFooterLink {
  label: string;
  href: string;
}

interface IFooterProps {
  copyrightText?: string;
  links?: IFooterLink[];
  className?: string;
}

const DEFAULT_COPYRIGHT_TEXT = `© ${new Date().getFullYear()} MUI Components Showcase. All rights reserved.`;

export const Footer = ({
  copyrightText = DEFAULT_COPYRIGHT_TEXT,
  links = [],
  className = '',
}: IFooterProps) => {
  return (
    <Box component='footer' className={classnames(styles.footer, className)}>
      <Box className={styles.footerContent}>
        <Typography className={styles.footerText}>{copyrightText}</Typography>

        {!!links.length && (
          <Box className={styles.footerLinks}>
            {links.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className={styles.footerLink}
                underline='none'
              >
                {link.label}
              </Link>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};
