# Project Specification Document

## MUI Components Showcase

## Packages/Libraries Used

### Core Framework

- `react`: ^19.2.0
- `react-dom`: ^19.2.0

### UI Framework

- `@mui/material`: ^7.3.5
- `@mui/icons-material`: ^7.3.5
- `@emotion/react`: ^11.14.0
- `@emotion/styled`: ^11.14.1

### Utilities

- `classnames`: ^2.5.1

### Build Tools

- `vite`: ^7.2.2
- `typescript`: ~5.9.3
- `@vitejs/plugin-react`: ^5.1.0

### Styling

- `sass`: ^1.94.2

### Development Tools

- `eslint`: ^9.39.1
- `typescript-eslint`: ^8.46.3
- `babel-plugin-react-compiler`: ^1.0.0

## Command to Start Development Server

```bash
npm run dev
```

Alternative: `vite` (direct command)

## MUI Theme File Location

```
src/common/styles/theme.tsx
```

## MUI Styles Application Methods

The project uses four different approaches to apply MUI styles (for demonstration purposes):

### 1. By SCSS Modules (.module.scss)

Example:

```tsx
import styles from './Button.module.scss';
<MuiButton className={classnames(styles.customButton, styles.small)} />;
```

### 2. By useTheme Hook

Uses the `useTheme()` hook to access theme values in components

Example:

```tsx
import { useTheme } from '@mui/material/styles';
const theme = useTheme();
const color = theme.palette.text.primary;
```

Used in: Checkbox.tsx, RadioButton.tsx, CustomList.tsx

### 3. By sx Props with Theme

Uses sx prop with theme values accessed via useTheme hook

Example:

```tsx
const theme = useTheme();
<MuiFormControlLabel
  sx={{
    color: theme.palette.text.primary,
    fontSize: theme.typography.body2.fontSize,
    marginLeft: theme.spacing(1),
  }}
/>;
```

Used in: Checkbox.tsx, RadioButton.tsx, CustomList.tsx

### 4. By sx Props without Theme

Uses sx prop with direct CSS values (not using theme)

Example:

```tsx
<MuiButton
  sx={{
    '&.MuiButton-root': {
      margin: 0,
    },
  }}
/>
```

Used in: Button.tsx, Checkbox.tsx, RadioButton.tsx

## Project Structure

```
mui-components-showcase/
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── app/
    │   ├── App.tsx
    │   ├── index.css
    │   └── main.tsx
    ├── common/
    │   ├── components/
    │   │   ├── Button/
    │   │   │   ├── Button.module.scss
    │   │   │   └── Button.tsx
    │   │   ├── Checkbox/
    │   │   │   ├── Checkbox.module.scss
    │   │   │   ├── Checkbox.tsx
    │   │   │   └── services/
    │   │   │       └── useCheckboxStylesService.tsx
    │   │   ├── CommonComponentsBlock/
    │   │   │   ├── CommonComponentsBlock.module.scss
    │   │   │   ├── CommonComponentsBlock.tsx
    │   │   │   ├── components/
    │   │   │   │   ├── ChangeBackground/
    │   │   │   │   │   └── ChangeBackground.tsx
    │   │   │   │   └── DrawerAndDialogBlock/
    │   │   │   │       └── DrawerAndDialogBlock.tsx
    │   │   │   └── services/
    │   │   │       └── useCommonComponentsService.ts
    │   │   ├── Dialog/
    │   │   │   ├── components/
    │   │   │   │   ├── DialogActions/
    │   │   │   │   │   └── DialogActions.tsx
    │   │   │   │   ├── DialogContent/
    │   │   │   │   │   └── DialogContent.tsx
    │   │   │   │   └── DialogTitle/
    │   │   │   │       └── DialogTitle.tsx
    │   │   │   ├── Dialog.module.scss
    │   │   │   └── Dialog.tsx
    │   │   ├── Drawer/
    │   │   │   ├── Drawer.module.scss
    │   │   │   └── Drawer.tsx
    │   │   ├── Dropdown/
    │   │   │   ├── Dropdown.module.scss
    │   │   │   └── Dropdown.tsx
    │   │   ├── Footer/
    │   │   │   ├── Footer.module.scss
    │   │   │   └── Footer.tsx
    │   │   ├── Input/
    │   │   │   ├── Input.module.scss
    │   │   │   └── Input.tsx
    │   │   ├── LoginForm/
    │   │   │   ├── components/
    │   │   │   │   ├── LoginButton/
    │   │   │   │   │   └── LoginButton.tsx
    │   │   │   │   ├── Password/
    │   │   │   │   │   └── Password.tsx
    │   │   │   │   └── UserType/
    │   │   │   │       └── UserType.tsx
    │   │   │   ├── LoginForm.tsx
    │   │   │   └── services/
    │   │   │       └── useLoginFormService.ts
    │   │   ├── LoginFormBlock/
    │   │   │   ├── LoginFormBlock.module.scss
    │   │   │   └── LoginFormBlock.tsx
    │   │   ├── Navigation/
    │   │   │   ├── Navigation.tsx
    │   │   │   └── services/
    │   │   │       └── useNavigationService.ts
    │   │   ├── RadioButton/
    │   │   │   ├── RadioButton.tsx
    │   │   │   └── services/
    │   │   │       └── useRadioButtonStylesService.tsx
    │   │   ├── Table/
    │   │   │   ├── Table.module.scss
    │   │   │   └── Table.tsx
    │   │   ├── TableBlock/
    │   │   │   ├── services/
    │   │   │   │   └── useTableBlockService.tsx
    │   │   │   ├── TableBlock.module.scss
    │   │   │   └── TableBlock.tsx
    │   │   ├── TooltipWithChild/
    │   │   │   └── TooltipWithChild.tsx
    │   │   ├── TransferList/
    │   │   │   ├── components/
    │   │   │   │   ├── CustomList/
    │   │   │   │   │   └── CustomList.tsx
    │   │   │   │   └── CustomListArrowControls/
    │   │   │   │       └── CustomListArrowControls.tsx
    │   │   │   ├── services/
    │   │   │   │   ├── useTransferListDataService.tsx
    │   │   │   │   └── useTransferListStylesService.tsx
    │   │   │   ├── TransferList.module.scss
    │   │   │   └── TransferList.tsx
    │   │   └── TransferListBlock/
    │   │       ├── services/
    │   │       │   └── useTransferListService.ts
    │   │       ├── TransferListBlock.module.scss
    │   │       └── TransferListBlock.tsx
    │   ├── styles/
    │   │   ├── colors.constants.ts
    │   │   ├── colors.variables.scss
    │   │   └── theme.tsx
    │   ├── types/
    │   │   ├── button.types.ts
    │   │   ├── checkbox.types.ts
    │   │   ├── common.types.ts
    │   │   ├── dialog.types.ts
    │   │   ├── drawer.types.ts
    │   │   ├── dropdown.types.ts
    │   │   ├── input.types.ts
    │   │   ├── label.types.ts
    │   │   ├── navigation.types.ts
    │   │   ├── radioButton.types.ts
    │   │   ├── table.types.ts
    │   │   ├── tooltip.types.ts
    │   │   ├── transferList.types.ts
    │   │   └── user.types.ts
    │   └── utils/
    │       └── transfer.utils.ts
    └── pages/
        └── MasterPage/
            └── MasterPage.tsx
```

## Summary

- **Framework**: React 19.2.0 with TypeScript
- **UI Library**: Material-UI (MUI) v7.3.5
- **Build Tool**: Vite
- **Styling Approach**: Mixed: SCSS Modules + MUI sx prop + useTheme hook
- **Theme Location**: `src/common/styles/theme.tsx`
- **Dev Command**: `npm run dev`
