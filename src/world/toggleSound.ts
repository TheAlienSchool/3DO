import { startSound, stopSound } from './sound'
import { getWorld, setWorld } from './store'

export const toggleSound = () => {
  const sound = !getWorld().sound
  if (sound) startSound(Math.round(getWorld().chapter ?? 0))
  else stopSound()
  setWorld({ sound })
}
