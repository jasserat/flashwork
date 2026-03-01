import cn from "classnames";
import { IHeadingTableData } from "../interfaces";
import { CheckBox } from "../../../inputs/checkbox";
import { ArrowUpAndDownIcon } from "@/assets/icons/components/arrow";

/**
 * A table header cell component.
 * 
 * @param {IHeadingTableData} props - The properties of the component.
 * @param {string} props.name - The name of the column.
 * @param {string} [props.tdWidth] - The width of the cell.
 * @param {(e: React.ChangeEvent<HTMLInputElement>) => void} [props.onChangeCheckBox] - The callback when the checkbox changes.
 * @returns {React.ReactElement} A styled table header cell component.
 * @description this component accepts a name, a width (optional) and a callback when a checkbox is changed (optional)
 * @example <HeadingTableData
                name="Name"
                tdWidth="30%"
                onChangeCheckBox={(e) => console.log(e)}
            />
 */
export const HeadingTableData = ({
  name,
  tdWidth,
  onChangeCheckBox,
  checked,
  ...tdProps
}: IHeadingTableData) => {
  return (
    <td {...tdProps} style={{ width: tdWidth }}>
      <div className={cn("flex items-center justify-between")}>
        <div className={cn("flex items-center gap-[10px]")}>
          {onChangeCheckBox ? (
            <CheckBox onChange={(e) => onChangeCheckBox(e)} checked={checked} />
          ) : null}
          <span>{name}</span>
        </div>
        <ArrowUpAndDownIcon className={cn("size-[14px] fill-grey-scale-400")} />
      </div>
    </td>
  );
};
