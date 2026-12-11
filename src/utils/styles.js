export const sharedStyles = {
  borderRadius: {
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    full: "rounded-full",
  },
  borderColor: {
    default: "border-[var(--border)]",
    hover: "hover:border-[var(--border)]",
    focus: "focus-within:border-[var(--focus)] ",
    error: "border-[var(--error)]",
    success: "border-[var(--success)]",
    warning: "border-[var(--warning)]",
  },
  shadow: {
    none: "shadow-none",
    input: "shadow-sm",
  },
};

export const fieldWrapperStyles = {
  base: "flex min-w-0 items-center gap-2 border transition-colors duration-150 focus-within:border-[var(--focus)] focus-within:hover:border-[var(--focus)]",
  variant: {
    outlined: `bg-[var(--color-surface)] ${sharedStyles.borderColor.default} ${sharedStyles.shadow.input}`,
    subtle: `bg-transparent ${sharedStyles.borderColor.default} ${sharedStyles.shadow.none}`,
    filled:
      "border-transparent bg-[var(--disabled-bg)] focus-within:border-[var(--focus)]",
    default:
      "border-transparent bg-transparent focus-within:border-[var(--focus)]",
  },
  size: {
    sm: "min-h-6 px-3 py-1.5",
    md: "min-h-11 px-3.5 py-2",
    lg: "min-h-12 px-4 py-2.5",
  },
  status: {
    error:
      "data-[state=error]:border-[var(--error)] focus-within:data-[state=error]:border-[var(--error)]",
    success:
      "data-[state=success]:border-[var(--success)] focus-within:data-[state=success]:border-[var(--success)]",
    warning:
      "data-[state=warning]:border-[var(--warning)] focus-within:data-[state=warning]:border-[var(--warning)]",
  },
};

export const inputElementStyles = {
  base: "font-poppins min-w-0 flex-1 border-0 bg-transparent text-[var(--color-text)] outline-none placeholder:text-[var(--color-placeholder)] focus:outline-none disabled:cursor-not-allowed disabled:text-[var(--color-text-secondary)] read-only:cursor-default",
  compactField: "py-0! text-small",
  size: {
    sm: "py-1.5",
    md: "py-2",
    lg: "py-2.5",
  },
};

export const inputStyles = {
  icon: "pointer-events-none inline-flex shrink-0 items-center justify-center text-[var(--color-text-secondary)]",
  content:
    "pointer-events-none whitespace-nowrap text-[var(--color-text-secondary)]",
  action:
    "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--disabled-bg)] hover:text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]",
};

export const imageUploadStyles = {
  picker:
    "flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[var(--border)] bg-[var(--color-background)] px-3 py-3 text-small font-medium text-[var(--color-primary-dark)] transition-colors hover:border-[var(--focus)] hover:bg-[var(--color-primary-light)]/30 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus)] peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
  preview: "relative size-20 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--disabled-bg)]",
  removeButton: "absolute! end-1 top-1 size-7! bg-[var(--color-surface)] text-[var(--color-text)]! shadow-sm hover:bg-[var(--color-background)] disabled:opacity-50",
};

export const buttonStyles = {
  solid: {
    base: `inline-flex items-center justify-center gap-2 ${sharedStyles.borderRadius.lg} bg-[var(--color-primary)] text-small font-medium text-[var(--color-surface)] shadow-sm transition-colors hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:cursor-not-allowed disabled:opacity-50`,
    size: {
      sm: "min-h-9 px-3",
      md: "min-h-11 px-4",
      lg: "min-h-12 px-5",
    },
    icon: "inline-flex shrink-0 items-center justify-center text-[var(--color-surface)] [&>svg]:size-4",
  },
  transparent: {
    base: `inline-flex items-center justify-center gap-2 rounded-md border ${sharedStyles.borderColor.default} bg-transparent text-small font-medium text-[var(--color-text)] shadow-sm transition-colors hover:bg-[var(--color-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:cursor-not-allowed disabled:opacity-50`,
    size: {
      sm: "min-h-9 px-3",
      md: "min-h-11 px-4",
      lg: "min-h-12 px-5",
    },
    icon: "inline-flex shrink-0 items-center justify-center text-[var(--focus)] [&>svg]:size-4",
  },
  transparentGreen: {
    base: `inline-flex items-center justify-center gap-2 ${sharedStyles.borderRadius.full} border border-[var(--success)]/30 bg-[var(--color-primary-light)] text-small font-medium text-[var(--color-primary-dark)] shadow-sm transition-colors hover:border-[var(--success)]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:cursor-not-allowed disabled:opacity-50`,
    size: {
      sm: "min-h-9 px-3",
      md: "min-h-11 px-5",
      lg: "min-h-12 px-6",
    },
    icon: "inline-flex shrink-0 items-center justify-center text-[var(--color-primary-dark)] [&>svg]:size-4",
  },
};

export const checkboxStyles = {
  base: "size-4 shrink-0 cursor-pointer accent-[var(--focus)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:cursor-not-allowed",
};

export const badgeStyles = {
  base: "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium",
  dot: "size-2 shrink-0 rounded-full bg-current",
  color: {
    success:
      "border-[var(--success)]/30 bg-[var(--color-primary-light)] text-[var(--color-primary-dark)]",
    neutral:
      "border-[var(--border)] bg-[var(--disabled-bg)] text-[var(--color-text-secondary)]",
    primary:
      "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-surface)]",
    error: "border-[var(--error)]/30 bg-[var(--error)]/10 text-[var(--error)]",
  },
};

const tableBarSurface =
  "bg-linear-to-r from-[var(--color-light-brown)] via-[var(--color-surface)] to-[var(--color-light-brown)]";

export const dataTableStyles = {
  panel:
    "min-w-0 rounded-xl border border-[var(--border)]/75 bg-[var(--color-surface)] shadow-sm",
  header: "grid gap-1 px-3 pt-4 @min-[40rem]:px-5",
  title: "text-heading-3 font-semibold text-[var(--color-text)]",
  description: "text-small text-[var(--color-text-secondary)]",
  toolbar: `flex flex-wrap items-center justify-between gap-3 px-3 py-3 first:rounded-t-xl @min-[40rem]:px-5 ${tableBarSurface}`,
  search: "min-w-0 max-w-[38rem] flex-[1_1_22rem]",
  searchField:
    "min-h-11 px-2.5 py-1 focus-within:ring-2 focus-within:ring-[var(--color-primary)]/15",
  searchIcon:
    "inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-[var(--color-primary-light)]/45 text-[var(--color-primary)]",
  searchInput: "py-1 text-small [&::-webkit-search-cancel-button]:hidden",
  field: "min-h-9! bg-[var(--color-surface)] shadow-none!",
  actions:
    "ms-auto flex flex-wrap items-center justify-start gap-2 @min-[48rem]:justify-end",
  toolbarButton:
    "whitespace-nowrap bg-[var(--color-surface)] text-extra-small! shadow-none!",
  toolbarSolidButton: "whitespace-nowrap text-extra-small!",
  filters:
    "grid grid-cols-[repeat(auto-fill,min(100%,13rem))] items-end gap-x-4 gap-y-3 border-t border-[var(--border)]/65 bg-[var(--color-surface)] px-3 py-3 text-extra-small @min-[40rem]:px-5",
  selectionSummary:
    "m-0 border-t border-[var(--border)]/65 px-3 py-2 text-extra-small text-[var(--color-text-secondary)] @min-[40rem]:px-5",
  error:
    "m-0 border-t border-[var(--border)]/65 px-3 py-2 text-small text-[var(--error)] @min-[40rem]:px-5",
  scroll:
    "w-full overflow-x-auto overscroll-x-contain focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-[var(--focus)]",
  table: "w-full min-w-[52rem] border-separate border-spacing-0 text-left",
  headingCell:
    "whitespace-nowrap border-y border-[var(--border)]/65 bg-[var(--color-surface)] px-3 py-2.5 text-extra-small font-semibold text-[var(--color-primary-dark)]",
  selectionHeadingCell:
    "w-11 border-b border-[var(--border)] bg-[var(--color-surface)] px-3 py-3 text-center",
  serialHeadingCell:
    "w-14 whitespace-nowrap border-b border-[var(--border)] bg-[var(--color-surface)] px-2 py-3 text-center text-small font-medium text-[var(--color-primary-dark)]",
  selectionCell:
    "w-11 border-b border-[var(--border)] bg-[var(--color-surface)] px-3 py-3.5 text-center group-hover:bg-[var(--color-primary-light)]/30",
  serialCell:
    "w-14 whitespace-nowrap border-b border-[var(--border)] bg-[var(--color-surface)] px-2 py-3.5 text-center text-small font-medium text-[var(--color-primary-dark)] group-hover:bg-[var(--color-primary-light)]/30",
  cell: "border-b border-[var(--border)]/45 px-3 py-3 align-middle text-extra-small text-[var(--color-text)]",
  row: "group bg-[var(--color-surface)] transition-colors hover:bg-[var(--color-primary-light)]/80",
  selectedRow: "bg-[var(--color-primary-light)]/30!",
  rowClickable: "cursor-pointer",
  alignment: {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  },
  sortButton:
    "inline-flex min-h-7 cursor-pointer items-center gap-1.5 bg-transparent p-0 [font:inherit] text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]",
  sortIcon: "size-3.5 shrink-0",
  selectionSummaryText: "font-medium text-[var(--color-text)]",
  emptyCell: "p-0",
  emptyState: "min-h-56",
  footer: `rounded-b-xl border-t border-[var(--border)]/65 px-3 py-3 @min-[40rem]:px-5 ${tableBarSurface}`,
  pagination: "flex flex-wrap items-center justify-between gap-x-4 gap-y-3",
  paginationSummary: "m-0 text-small text-[var(--color-text-secondary)]",
  paginationControls:
    "flex w-full flex-wrap items-center justify-between gap-1.5 md:w-auto",
  paginationSizeLabel:
    "flex flex-wrap items-center gap-2 text-small text-[var(--color-text-secondary)]",
  paginationPages: "flex flex-wrap items-center gap-1.5",
  pageSizeSelect: "w-[4.5rem] min-w-[4.5rem] min-h-9 pr-2",
  pageButton:
    "inline-flex min-h-9 min-w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--color-surface)] px-1.5 text-small text-[var(--color-text-secondary)] transition-colors enabled:hover:bg-[var(--color-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:cursor-not-allowed disabled:opacity-45 aria-[current=page]:border-[var(--color-primary-hover)] aria-[current=page]:bg-[var(--color-primary)] aria-[current=page]:text-[var(--color-surface)] aria-[current=page]:enabled:hover:bg-[var(--color-primary-hover)]",
  pageButtonIcon: "size-3.5",
  paginationEllipsis: "px-0.5 text-[var(--color-text-secondary)]",
  checkbox: "align-middle",
  body: "[&>tr:last-child>td]:border-b-0",
  skeletonCell: "border-b border-[var(--border)] px-4 py-3.5",
  skeletonSelectionCell:
    "w-11 border-b border-[var(--border)] bg-[var(--color-surface)] px-3 py-3.5 text-center",
  skeletonSerialCell:
    "w-14 border-b border-[var(--border)] bg-[var(--color-surface)] px-2 py-3.5 text-center",
  skeletonLine:
    "block h-3.5 w-3/5 animate-pulse rounded-full bg-[var(--disabled-bg)]",
  skeletonNumber:
    "block h-3.5 w-1/2 animate-pulse rounded-full bg-[var(--disabled-bg)]",
  skeletonCheckbox:
    "mx-auto block size-4 animate-pulse rounded-sm bg-[var(--disabled-bg)]",
  skeletonLineAlternate: "w-4/5",
  campaignDetails: "grid min-w-[13rem] gap-0.5",
  campaignName: "text-small font-medium text-[var(--color-primary-dark)]",
  campaignCategory: "text-small text-[var(--color-text-secondary)]",
  raised: "grid justify-items-end gap-0.5",
  raisedAmount: "font-semibold text-[var(--color-primary-dark)]",
};

export const dropdownStyles = {
  trigger:
    "flex min-w-0 flex-1 items-center justify-between gap-2 text-left text-small text-[var(--color-text)] outline-none placeholder:text-[var(--color-placeholder)] disabled:cursor-not-allowed",
  searchInput:
    "min-w-0 flex-1 bg-transparent text-small text-[var(--color-text)] outline-none placeholder:text-[var(--color-placeholder)] disabled:cursor-not-allowed",
  menu: "absolute left-0 z-50 max-h-72 w-full overflow-y-auto rounded-md border border-[var(--border)] bg-[var(--color-surface)] py-1 shadow-md [scrollbar-color:var(--focus)_transparent] [scrollbar-width:thin]",
  menuPlacement: {
    bottom: "top-full mt-1",
    top: "bottom-full mb-1",
  },
  option:
    "flex w-full cursor-pointer items-center whitespace-normal break-words px-3 py-2 text-left text-small text-[var(--color-text)]",
  optionActive: "bg-[var(--color-primary-light)]",
  optionSelected: "bg-[var(--color-primary-light)] font-medium",
  optionDisabled: "cursor-not-allowed opacity-50",
  message: "px-3 py-2 text-small text-[var(--color-text-secondary)]",
};

export const datePickerStyles = {
  wrapper: "relative min-w-0",
  fitWrapper: "w-fit",
  disabled: "cursor-not-allowed bg-[var(--disabled-bg)] opacity-70",
  open: "border-[var(--focus)]",
  control: `${fieldWrapperStyles.base} ${fieldWrapperStyles.variant.outlined}`,
  trigger:
    "flex min-w-0 flex-1 items-center gap-2 text-left text-xs text-[var(--color-text)] outline-none disabled:cursor-not-allowed",
  placeholder: "text-[var(--color-placeholder)]",
  triggerText: "min-w-0 flex-1 truncate text-base",
  selectedValue: "text-[var(--color-text)]",
  icon: inputStyles.icon,
  clearButton: inputStyles.action,
  overlay:
    "fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[var(--color-text)]/50 px-4 py-6",
  dialog: `w-full max-w-sm overflow-hidden ${sharedStyles.borderRadius.lg} bg-[var(--color-surface)] shadow-2xl`,
  header:
    "flex items-start justify-between gap-3 bg-[var(--focus)] px-4 py-3 text-[var(--color-surface)]",
  title: "text-small font-semibold",
  subtitle: "mt-1 text-xs text-[var(--color-surface)]/80",
  closeButton: `inline-flex size-7 shrink-0 items-center justify-center ${sharedStyles.borderRadius.md} border border-[var(--color-surface)]/30 text-[var(--color-surface)] transition-colors hover:bg-[var(--color-surface)]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-surface)]`,
  body: "p-4",
  navigation: "flex items-center justify-between gap-2",
  navigationButton: `inline-flex size-8 items-center justify-center ${sharedStyles.borderRadius.md} border ${sharedStyles.borderColor.default} bg-[var(--color-surface)] text-[var(--focus)] transition-colors hover:bg-[var(--color-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]`,
  monthYearGroup: "flex min-w-0 items-center gap-2",
  monthYearSelect: `h-8 min-w-0 ${sharedStyles.borderRadius.md} border ${sharedStyles.borderColor.default} bg-[var(--color-surface)] px-2 text-xs text-[var(--color-text)] outline-none focus:border-[var(--focus)]`,
  summary:
    "mt-3 flex min-h-8 items-center justify-end gap-2 text-xs font-medium text-[var(--color-text)]",
  rangeSeparator: "text-[var(--focus)]",
  calendar: "mt-3",
  weekdayGrid: "grid grid-cols-7",
  weekday:
    "flex h-7 items-center justify-center text-xs font-medium text-[var(--color-text-secondary)]",
  dayGrid: "grid grid-cols-7 gap-y-1",
  day: `mx-auto inline-flex size-8 items-center justify-center ${sharedStyles.borderRadius.md} text-xs text-[var(--color-text)] transition-colors hover:bg-[var(--color-background)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus)]`,
  dayOutside: "text-[var(--color-text-secondary)] opacity-50",
  daySelected:
    "!bg-[var(--focus)] font-semibold !text-[var(--color-surface)] hover:!bg-[var(--color-primary-hover)]",
  dayInRange: "bg-[var(--color-primary-light)] text-[var(--color-text)]",
  dayToday: "border border-[var(--focus)]",
  dayDisabled:
    "cursor-not-allowed text-[var(--color-placeholder)] opacity-50 hover:bg-transparent",
  timeSection: `mt-3 border-t ${sharedStyles.borderColor.default} pt-3`,
  timeLabel: "mb-1.5 block text-xs font-medium text-[var(--color-text)]",
  timeInput: `h-9 w-full ${sharedStyles.borderRadius.md} border ${sharedStyles.borderColor.default} bg-[var(--color-surface)] px-3 text-xs text-[var(--color-text)] outline-none focus:border-[var(--focus)]`,
  footer: `mt-4 flex flex-wrap items-center justify-between gap-2 border-t ${sharedStyles.borderColor.default} pt-3`,
  footerActions: "ml-auto flex items-center gap-2",
  secondaryButton: `inline-flex h-8 items-center justify-center ${sharedStyles.borderRadius.md} border ${sharedStyles.borderColor.default} bg-[var(--color-surface)] px-2.5 text-xs font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:cursor-not-allowed disabled:opacity-50`,
  clearSelectionButton: `inline-flex h-8 items-center justify-center ${sharedStyles.borderRadius.md} border border-[var(--error)]/30 bg-[var(--color-surface)] px-2.5 text-xs font-medium text-[var(--error)] transition-colors hover:bg-[var(--color-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--error)]`,
  primaryButton: `inline-flex h-8 items-center justify-center ${sharedStyles.borderRadius.md} bg-[var(--focus)] px-3 text-xs font-semibold text-[var(--color-surface)] transition-colors hover:bg-[var(--color-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:cursor-not-allowed disabled:opacity-50`,
};

export const loaderStyles = {
  container:
    "flex min-h-32 w-full flex-col items-center justify-center gap-2 text-[var(--color-text-secondary)]",
  fullScreen: "fixed inset-0 z-[200] min-h-screen bg-[var(--color-surface)]/80",
  icon: "animate-spin text-[var(--focus)]",
  size: {
    sm: "size-5",
    md: "size-8",
    lg: "size-10",
  },
  label: "text-small",
};

export const emptyStateStyles = {
  container:
    "flex min-h-48 w-full flex-col items-center justify-center gap-4 px-4 py-8 text-center",
  image: "h-40 w-40 max-w-full object-contain",
  label: "text-body text-[var(--color-text-secondary)]",
};

export const summaryCardStyles = {
  card: "group relative flex min-w-0 min-h-[6.5rem] flex-col justify-between overflow-hidden rounded-xl border border-gray-200/80 bg-[var(--color-surface)] px-3.5 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.035)] transition-all duration-200 hover:border-[var(--color-primary-light)] hover:shadow-[0_5px_14px_rgba(21,128,61,0.08)]",
  header: "flex min-w-0 items-start justify-between gap-2",
  title:
    "min-w-0 truncate text-small font-semibold text-[var(--color-text-secondary)]",
  iconWrapper:
    "absolute right-0 top-0 flex size-9 items-center justify-center rounded-bl-xl rounded-tr-xl text-white",
  icon: "inline-flex items-center justify-center [&>svg]:size-4",
  value:
    "mt-1 truncate text-heading-3 font-bold tracking-tight text-[var(--color-primary-dark)]",
  description:
    "mt-1 line-clamp-1 text-small text-[var(--color-text-secondary)]",
};

export const toastStyles = {
  container:
    "pointer-events-none fixed right-4 top-4 z-[100] flex w-[min(24rem,calc(100vw_-_2rem))] flex-col gap-3 sm:right-6 sm:top-6",
  toast:
    "pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg",
  variant: {
    success:
      "border-0 bg-[var(--color-surface)] text-[var(--color-primary-dark)]",
    default: "border-0 bg-[var(--color-surface)] text-[var(--color-text)]",
  },
  icon: "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-sm font-bold",
  iconVariant: {
    success: "bg-[var(--color-primary)] text-white",
    error: "bg-red-100 text-[var(--error)]",
    default: "bg-black/5 text-[var(--color-primary)]",
  },
  errorIcon: "size-4",
  message: "min-w-0 flex-1 text-sm leading-5",
  dismiss:
    "-mr-1 -mt-1 rounded p-1 text-lg leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]",
  dismissVariant: {
    success:
      "text-[var(--color-primary-dark)] hover:bg-[var(--color-primary)]/10",
    default: "text-[var(--color-text-secondary)] hover:bg-black/5",
  },
};

export const cx = (...classNames) => classNames.filter(Boolean).join(" ");
