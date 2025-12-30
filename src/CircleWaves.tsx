import './CircleWaves.css'

import { motion } from 'motion/react'

type CircleWavesProps = {
    maxRadius: number;
    nOfRings: number;
    ringThickness: number
}

const CircleWaves: React.FC<CircleWavesProps> = ({ maxRadius, nOfRings, ringThickness }) => {
    const rings = []
    const gapBetweenRings = (maxRadius - (nOfRings * ringThickness * 2)) / (nOfRings - 1)
    console.log(gapBetweenRings)
    for (let i = 0; i < nOfRings; i++) {
        rings.push(
            <motion.span
                initial={{
                    transform: 'translateZ(0px)'
                }}
                animate={{
                    transform: 'translateZ(50px)'
                }}
                transition={{
                    repeat: Infinity,
                    repeatType: 'mirror',
                    delay: i * 0.1,
                    ease: 'easeInOut',
                    duration: 0.7,
                }}
                style={{
                    position: 'absolute',
                    inset: `${i * ((ringThickness + gapBetweenRings)/2)}px`,
                    borderRadius: '50%',
                    border: `${ringThickness}px solid white`,
                    boxSizing: 'border-box',
                    boxShadow: '0 5px 0 #ccc, 0 -5px 0 #ccc',
                    transform: 'translateZ(50px)'
                }}
            >
            </motion.span>
        )
    }

    return (
        <div 
            style={{
                position: 'relative',
                width: maxRadius,
                height: maxRadius,
                backgroundColor: 'red',
                transformStyle: 'preserve-3d',
                perspective: '1000px',
                transform: 'rotateX(60deg)'
            }}
        >
            {rings}
            <div className='banana'></div>
        </div>
    )
}

export default CircleWaves