import {Navigate} from 'react-router-dom'
import Cookie from 'js-cookie'

const ProtectedRoute = props => {
  const token = Cookie.get('jwt_token')
  const {component: Component} = props

  if (token === undefined) {
    return <Navigate to="/login" replace />
  }

  return <Component />
}

export default ProtectedRoute
