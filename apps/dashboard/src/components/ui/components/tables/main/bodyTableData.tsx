import cn from "classnames";
import { CheckBox } from "../../inputs/checkbox";

interface IBodyTableData
  extends React.TableHTMLAttributes<HTMLTableDataCellElement> {
  tdContent: React.ReactNode;
  onChangeCheckBox?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
/**
 * A table body data cell component.
 *
 * @param {React.ReactNode} tdContent - The content of the table cell.
 * @param {(e: React.ChangeEvent<HTMLInputElement>) => void} [onChangeCheckBox] - The function to call when the checkbox is changed.
 * @param {React.TableHTMLAttributes<HTMLTableDataCellElement>} [tdProps] - Additional props to pass to the td element.
 * @returns {JSX.Element} A styled table body cell component.
 * @description the table body cell component is set by default to bg white and border bottom to #F1F2F4
 * and can accept an on change function for a check box, a react node component or just a string
 * @example
 * <BodyTableData
 *     tdContent="Cy Ganderton"
 *     onChangeCheckBox={(e) => console.log(e)}
 * />
 */

export const BodyTableData = ({
  tdContent,
  onChangeCheckBox,
  ...tdProps
}: IBodyTableData) => {
  return (
    <td {...tdProps}>
      <div className={cn("flex items-center gap-[10px]")}>
        {onChangeCheckBox ? (
          <CheckBox
            onChange={onChangeCheckBox}
            containerClassnames={cn("!border-grey-scale-400")}
          />
        ) : null}
        <div>{tdContent}</div>
      </div>
    </td>
  );
};
