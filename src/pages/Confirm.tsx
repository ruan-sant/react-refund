import { Navigate, useLocation } from 'react-router'
import okSvg from '../assets/icons/ok.svg'

export function Confirm() {
  const location = useLocation()

  if (!location.state?.fromSubmit) {
    return <Navigate to="/" />
  }

  return (
    <div className="bg-gray-500 lg:w[512px] rounded-xl flex flex-col items-center p-10 gap-6">
      <h1 className="text-2xl font-bold text-center text-gray-100">
        Solicitação enviada
      </h1>

      <img src={okSvg} alt="ícone de ok" className="w-28" />

      <p className="text-sm text-gray-200 text-center">
        Sua solicitação será analisada em até 48 horas úteis e o setor
        financeiro entrará em contato com você.
      </p>

      <a
        href="/"
        className="p-3 w-full bg-green-100 text-center rounded-lg text-white hover:bg-green-200 transition ease-linear"
      >
        Nova solicitação
      </a>
    </div>
  )
}
