export interface IBodyTableRow {
  has_checkbox?: boolean;
  table_row_classnames?: string;
  selected?: (ids: (string | number)[]) => void;
  ids?: (string | number)[];
  data: {
    id: number;
    cells: {
      content: React.ReactNode;
      tdClassNames?: string;
    }[];
  }[];
}

export interface IHeadingTableRow {
  has_checkbox?: boolean;
  table_row_classnames?: string;
  onCheck?: (value: boolean) => void;
  checked?: boolean;
  cells: (
    | string
    | {
        name: string;
        tdWidth?: string;
        tdClassNames?: string;
      }
  )[];
}

export interface IHeadingTableData
  extends React.TdHTMLAttributes<HTMLTableDataCellElement> {
  name: string;
  tdWidth?: string;
  onChangeCheckBox?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  checked?: boolean;
}

export interface IBodyTableData
  extends React.TableHTMLAttributes<HTMLTableDataCellElement> {
  tdContent: React.ReactNode;
  onChangeCheckBox?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  checked?: boolean;
}

export interface IMainTable {
  has_checkbox?: boolean;
  selected?: (ids: (string | number)[]) => void;
  heading: Omit<IHeadingTableRow, 'has_checkbox'>;
  body: Omit<IBodyTableRow, 'has_checkbox'>;
}
