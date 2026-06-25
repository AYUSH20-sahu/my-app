import {useLocation, useNavigate, useParams} from 'react-router-dom'

const withRouter = WrappedComponent => {
  const ComponentWithRouter = props => {
    const location = useLocation()
    const navigate = useNavigate()
    const params = useParams()

    const history = {
      push: to => navigate(to),
      replace: to => navigate(to, {replace: true}),
      goBack: () => navigate(-1),
    }

    const match = {params}

    return (
      <WrappedComponent
        {...props}
        history={history}
        location={location}
        match={match}
      />
    )
  }

  return ComponentWithRouter
}

export default withRouter
