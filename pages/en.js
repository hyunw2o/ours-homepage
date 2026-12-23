import StudioHome from '../components/StudioHome'
import { STUDIO_CONTENT } from '../components/studioContent'

export default function HomeEn(props) {
  return <StudioHome {...props} content={STUDIO_CONTENT.en} />
}
