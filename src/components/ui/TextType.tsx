"use client";
import { useState, useEffect, useRef, useMemo } from 'react'

export interface TextTypeProps {
  text?: string | string[]
  texts?: string[]
  typingSpeed?: number
  pauseDuration?: number
  showCursor?: boolean
  cursorCharacter?: string
  deletingSpeed?: number
  variableSpeedEnabled?: boolean
  variableSpeedMin?: number
  variableSpeedMax?: number
  cursorBlinkDuration?: number
  className?: string
  onComplete?: () => void
}

export function TextType({
  text,
  texts,
  typingSpeed = 75,
  pauseDuration = 1500,
  showCursor = true,
  cursorCharacter = '_',
  deletingSpeed = 50,
  variableSpeedEnabled = false,
  variableSpeedMin = 60,
  variableSpeedMax = 120,
  cursorBlinkDuration = 0.5,
  className = '',
  onComplete,
}: TextTypeProps) {
  // Normalize string inputs into an array of lines
  const stringList = useMemo(() => {
    const list: string[] = []
    if (texts && Array.isArray(texts)) {
      list.push(...texts)
    } else if (Array.isArray(text)) {
      list.push(...text)
    } else if (typeof text === 'string') {
      list.push(text)
    } else {
      list.push('Text typing effect')
    }
    return list
  }, [text, texts])

  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [cursorVisible, setCursorVisible] = useState(true)

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Cursor blinking interval
  useEffect(() => {
    if (!showCursor) return
    const blinkInterval = setInterval(() => {
      setCursorVisible((v) => !v)
    }, cursorBlinkDuration * 1000)

    return () => clearInterval(blinkInterval)
  }, [showCursor, cursorBlinkDuration])

  // Reset when text changes
  const stringListKey = stringList.join('|||')
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setCurrentTextIndex(0)
      setDisplayText('')
      setIsDeleting(false)
    })
    return () => window.cancelAnimationFrame(id)
  }, [stringListKey])

  // Typing state machine
  useEffect(() => {
    const fullText = stringList[currentTextIndex % stringList.length] || ''

    const getSpeed = () => {
      if (isDeleting) return deletingSpeed
      if (variableSpeedEnabled) {
        return Math.floor(
          Math.random() * (variableSpeedMax - variableSpeedMin + 1) + variableSpeedMin
        )
      }
      return typingSpeed
    }

    if (!isDeleting && displayText === fullText) {
      // Completed typing one full string
      if (stringList.length === 1) {
        onComplete?.()
        return
      }
      timerRef.current = setTimeout(() => {
        setIsDeleting(true)
      }, pauseDuration)
    } else if (isDeleting && displayText === '') {
      // Completed deleting
      timerRef.current = setTimeout(() => {
        setIsDeleting(false)
        setCurrentTextIndex((idx) => (idx + 1) % stringList.length)
      }, 0)
    } else {
      // Step typing or deleting
      timerRef.current = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting
            ? fullText.substring(0, prev.length - 1)
            : fullText.substring(0, prev.length + 1)
        )
      }, getSpeed())
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [
    displayText,
    isDeleting,
    currentTextIndex,
    stringList,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    variableSpeedEnabled,
    variableSpeedMin,
    variableSpeedMax,
    onComplete,
  ])

  return (
    <span className={`inline-flex items-center font-mono ${className}`}>
      <span>{displayText}</span>
      {showCursor && (
        <span
          className="inline-block transition-opacity select-none font-bold"
          style={{
            opacity: cursorVisible ? 1 : 0,
            marginLeft: '2px',
          }}
        >
          {cursorCharacter}
        </span>
      )}
    </span>
  )
}

export default TextType
