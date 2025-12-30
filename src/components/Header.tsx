import logoSvg from '../assets/icons/logo.svg'
import logoutSvg from '../assets/icons/logout.svg'
import { useAuth } from '../hooks/useAuth'

export function Header() {
  const auth = useAuth()

  const name = auth.session?.user.name
  const capitalizedName = name && name[0].toUpperCase() + name.slice(1)

  return (
    <header className="w-full flex justify-between">
      <img src={logoSvg} alt="logo" className="my-8" />

      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-gray-200">
          Olá, {capitalizedName}
        </span>

        <img
          src={logoutSvg}
          alt="ícone logout"
          className="my-8 cursor-pointer hover:opacity-75 transition ease-linear"
          onClick={() => auth.remove()}
        />
      </div>
    </header>
  )
}
