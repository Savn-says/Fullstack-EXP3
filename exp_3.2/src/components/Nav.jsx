import { Link, useLocation } from 'react-router-dom'

function Nav() {
  const location = useLocation()

  return (
    <nav>
      <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
      <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link>
      <Link to="/accounts" className={location.pathname === '/accounts' ? 'active' : ''}>Accounts</Link>
      <Link to="/transactions" className={location.pathname === '/transactions' ? 'active' : ''}>Transactions</Link>
    </nav>
  )
}

export default Nav
