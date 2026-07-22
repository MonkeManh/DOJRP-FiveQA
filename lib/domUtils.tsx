import React from 'react'

export const handleInputKeydown = (
	e: React.KeyboardEvent<HTMLInputElement>,
	callback?: () => void
) => {
	if (e.nativeEvent.isComposing) return
	if (
		e.key !== 'ArrowRight' ||
		e.altKey ||
		e.ctrlKey ||
		e.metaKey ||
		e.shiftKey
	)
		return

	const el = e.currentTarget
	const { selectionStart, selectionEnd, value } = el

	if (
		selectionStart !== null &&
		selectionEnd !== null &&
		selectionStart === selectionEnd &&
		selectionEnd === value.length
	) {
		e.preventDefault()
		if (callback) {
			callback()
		}
	}
}

export const handleKeyDown = (
	e: React.KeyboardEvent,
	callback?: () => void
) => {
	if (e.key === 'ArrowRight' || e.key === 'Enter') {
		e.preventDefault()
		const active = document.activeElement as HTMLElement | null
		if (!active) return
		active.click()
		if (callback) {
			callback()
		}
		return
	}
}
