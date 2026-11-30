import { Icon } from 'src/Components/Elements/Icon'

type IconProps = { size?: number; className?: string }

// Paths copied from bootstrap-icons (node_modules/bootstrap-icons/icons/*.svg).
// Add more icons the same way: find the icon there and copy its <path d="...">.

export const CheckIcon = (props: IconProps) => (
  <Icon
    {...props}
    path="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425z"
  />
)

export const CloseIcon = (props: IconProps) => (
  <Icon
    {...props}
    path="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"
  />
)

export const ChevronDownIcon = (props: IconProps) => (
  <Icon
    {...props}
    path="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
  />
)

export const ChevronUpIcon = (props: IconProps) => (
  <Icon
    {...props}
    path="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z"
  />
)
