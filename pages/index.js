import StudioHome from '../components/StudioHome'
import { STUDIO_CONTENT } from '../components/studioContent'

export default function Home(props) {
  return <StudioHome {...props} content={STUDIO_CONTENT.ko} />
}
