export enum ECommonSize {
  Small = 'small',
  Medium = 'medium',
  Large = 'large',
}

export type TSmallOrMediumSize = Exclude<ECommonSize, ECommonSize.Large>;

export enum ECommonTheme {
  Dark = 'dark',
  Light = 'light',
}

export enum ENavigationSectionId {
  Common = 'common',
  Login = 'login',
  Table = 'table',
  Transfer = 'transfer',
}
