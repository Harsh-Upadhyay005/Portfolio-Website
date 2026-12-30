"use client"

// Adapted from https://chanhdai.com/components/fluid-gradient-text
// MIT license in fluid-gradient-text.LICENSE
import { useId } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"

export type FluidGradientTextProps = {
  /** Text content rendered inside the SVG. */
  text: string
  /**
   * SVG viewBox width used to scale the gradient and text layout.
   * @default 1200
   * */
  svgViewBoxWidth?: number
  /**
   * SVG viewBox height used as the base text size.
   * @default 300
   * */
  svgViewBoxHeight?: number
}

export function FluidGradientText({
  text,
  svgViewBoxWidth = 1200,
  svgViewBoxHeight = 300,
}: FluidGradientTextProps) {
  const gradientId = useId()
  const reduced = useReducedMotion()
  const gradientX1Raw = useMotionValue(0.5)
  const position = useTransform(gradientX1Raw, [0, 1], [0, svgViewBoxWidth])
  const gradientX1 = useSpring(
    position,
    {
      stiffness: 150,
      damping: 25,
    }
  )

  const handlePointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const containerRect = event.currentTarget.getBoundingClientRect()
    gradientX1Raw.set(
      (event.clientX - containerRect.left) / containerRect.width
    )
  }

  const reset = () => {
    gradientX1Raw.set(0.5)
  }

  return (
    <div
      className="relative w-full touch-pan-y select-none"
      onPointerDown={handlePointer}
      onPointerMove={handlePointer}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onPointerUp={event => { if (event.pointerType !== "mouse") reset() }}
    >
      <svg
        className="block w-full overflow-visible"
        viewBox={`0 0 ${svgViewBoxWidth} ${svgViewBoxHeight}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <text
          x="50%"
          y="45%"
          textAnchor="middle"
          dominantBaseline="central"
          textLength={svgViewBoxWidth * .97}
          lengthAdjust="spacingAndGlyphs"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="2"
          fill={`url(#${gradientId})`}
          style={{
            fontFamily: "var(--font-nunito), Helvetica, Arial, sans-serif",
            fontSize: svgViewBoxHeight * .91,
            fontWeight: 850,
            letterSpacing: "-.035em",
          }}
        >
          {text}
        </text>
        <defs>
          <motion.linearGradient
            id={gradientId}
            x1={reduced ? position : gradientX1}
            y1="0"
            x2={svgViewBoxWidth / 2}
            y2={svgViewBoxHeight}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.12" stopColor="currentColor" stopOpacity="0.09" />
            <stop offset="0.6" stopColor="currentColor" stopOpacity="0.65" />
            <stop offset="1" stopColor="currentColor" />
          </motion.linearGradient>
        </defs>
      </svg>
    </div>
  )
}
