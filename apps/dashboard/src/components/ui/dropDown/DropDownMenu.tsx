import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { useEffect, useState } from 'react'
import { UseFormSetValue } from 'react-hook-form'

interface DropdownMenuOption {
  label: string
  value: string
}

interface DropdownMenuProps {
  name: string
  buttonLabel: string
  options: DropdownMenuOption[]
  setValue: UseFormSetValue<any>
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({ name, buttonLabel, options, setValue }) => {
  const [selectedOption, setSelectedOption] = useState<string>('')

  useEffect(() => {
    setValue(name, selectedOption)
  }, [name, selectedOption, setValue])

  return (
    <Menu>
      <MenuButton className="px-4 py-2 bg-blue-500 text-white rounded">
        {selectedOption || buttonLabel}
      </MenuButton>
      <MenuItems>
        {options.map((option) => (
          <MenuItem key={option.value}>
            {({ active }) => (
              <a
                className={`block px-4 py-2 ${active ? 'bg-blue-100' : ''}`}
                onClick={() => setSelectedOption(option.value)}
              >
                {option.label}
              </a>
            )}
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  )
}

export default DropdownMenu
