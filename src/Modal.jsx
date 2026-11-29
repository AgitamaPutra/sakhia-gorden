import React, { useLayoutEffect, useRef } from 'react'
import Icon from './Icons.jsx'

export default function Modal({ titleId, onClose, className = '', children }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const dialog = ref.current
    const previousFocus = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true })
      }
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-labelledby={titleId}
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="dialog-inner">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Tutup">
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  )
}
