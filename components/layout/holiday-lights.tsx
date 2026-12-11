/** Serie de luces navideñas colgando bajo el encabezado. Puramente decorativa. */
const BULBS = 28

export function HolidayLights() {
  return (
    <div className="holiday-lights" aria-hidden="true">
      {Array.from({ length: BULBS }, (_, i) => <i key={i} />)}
    </div>
  )
}
