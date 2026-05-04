import { useState, useEffect, useRef } from 'react'
const KIOSK_W = 1014
const KIOSK_H = 1802
export default function KioskShell({ children }) {
    const [scale, setScale] = useState(1)
    const [offset, setOffset] = useState({ x: 0, y: 0 })

    useEffect(() => {
        const compute = () => {
            const scaleX = window.innerWidth / KIOSK_W
            const scaleY = window.innerHeight / KIOSK_H
            const s = Math.min(scaleX, scaleY)
            const x = (window.innerWidth - KIOSK_W * s) / 2
            const y = (window.innerHeight - KIOSK_H * s) / 2
            setScale(s)
            setOffset({ x, y })
        }
        compute()
        window.addEventListener('resize', compute)
        return () => window.removeEventListener('resize', compute)
    }, [])

    return (
        <div style={{ background: '#000', width: '100vw', height: '100vh', overflow: 'hidden', position: 'fixed', inset: 0 }}>
            <div style={{ width: KIOSK_W, height: KIOSK_H, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'absolute', left: offset.x, top: offset.y, overflow: 'hidden', }}>
                {children}
            </div>
        </div>
    )
}