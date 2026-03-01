export interface IPaginationDetails {
  itemsPerPageList: number[];
  itemsPerPageSelected: number;
  onChangeItemsPerPage: (itemsPerPage: number) => void;
  totalItems: number;
  from: number;
  to: number;
  text?: (
    totalItems: number,
    itemsPerPageSelected: number,
    from: number,
    to: number
  ) => string;
  buttonText?: (itemsPerPageSelected: number) => string;
  itemsPerPageLiClassNames?: string;
}

export interface IPaginationSection {
  pages: number;
  displayedButtons: number;
  page: number;
  setPage: (page: number) => void;
  leftButtonClassNames?: string;
  rightButtonClassNames?: string;
  buttonsClassNames?: string;
}

export interface IPaginationMain {
  paginationSection: IPaginationSection;
  paginationDetails: IPaginationDetails;
}
