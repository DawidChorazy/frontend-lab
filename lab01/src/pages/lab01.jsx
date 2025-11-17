import '../App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import ProfileCardGrid from '../components/ProfileCardGrid'
import { people } from '../module-data'

function Lab01() {
  return (
    <>
      <ProfileCardGrid columns={3} people={people} />
    </>
  )
}

export default Lab01
