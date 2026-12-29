import React from 'react'
import { AlertTriangle } from 'lucide-react'

export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onCancel()}>
      <div className="modal-content max-w-sm flex flex-col">
        <div className="p-5 sm:p-6 text-center">
          <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle size={22} className="text-rose-500"/>
          </div>
          <h3 className="font-display text-lg mb-2">Confirm Delete</h3>
          <p className="text-sm text-ink-600/70 font-body leading-relaxed">{message||'Are you sure? This cannot be undone.'}</p>
        </div>
        <div className="flex gap-3 p-4 sm:p-5 border-t-2 border-ink-800/10">
          <button onClick={onCancel}  className="btn-secondary flex-1">Cancel</button>
          <button onClick={onConfirm} className="btn-danger flex-1">Delete</button>
        </div>
      </div>
    </div>
  )
}
