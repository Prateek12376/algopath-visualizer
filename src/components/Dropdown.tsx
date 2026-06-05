import { useState, type ReactNode } from 'react'

type DropdownProps = {
  label: string
  children: ReactNode
  disabled?: boolean
}

export const Dropdown = ({ label, children, disabled }: DropdownProps) => {
  const [open, setOpen] = useState(false)

  return (
    <div className="dropdown">
      <button
        className="nav-action"
        disabled={disabled}
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        {label}
        <span className="caret">▾</span>
      </button>
      {open && (
        <div className="dropdown-menu" onClick={() => setOpen(false)}>
          {children}
        </div>
      )}
    </div>
  )
}
