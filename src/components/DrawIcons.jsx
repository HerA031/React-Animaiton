import React from 'react'
import './DrawIcons.css'
import { icons } from '../data/icons'
const DrawIcons = () => {
    return (
        <section className='draw-icons'>
            {icons.map((icon) => (
                <svg key={icon.id} className={icon.id}
                    viewBox={icon.viewBox}    >
                    <path d={icon.d} />
                </svg>
            ))}
        </section>
    )
}

export default DrawIcons