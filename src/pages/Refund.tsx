import { categories, categories_keys } from "../utils/categories"
import { Select } from "../components/Select"
import { Upload } from "../components/Upload"
import { Input } from "../components/Input"
import { use, useState } from "react"
import { Button } from "../components/Button"
import { useNavigate, useParams } from "react-router"
import fileSvg from '../assets/icons/file.svg'

export function Refund() {
  const [name, setName] = useState('teste')
  const [amount, setAmount] = useState('34')
  const [category, setCategory] = useState('transport')
  const [isLoading, setIsLoading] = useState(false)
  const [fileName, setFileName] = useState<File | null>(null)

  const navigate = useNavigate()
  const params = useParams<{ id: string }>()

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()

    if(params.id) {
      return navigate(-1)
    }

    console.log(name, amount, category, fileName)
    navigate('/confirm', { state: { fromSubmit: true } })
  }

  return (
    <form onSubmit={onSubmit} className='bg-gray-500 w-full rounded-xl flex flex-col p-10 gap-6 lg:min-w-lg'>
      <header>
        <h1 className='text-xl font-bold text-gray-100'>Solicitação de reembolso</h1>
        <p className='text-sm text-gray-200 mt-2 mb-4'>Dados da despesa para solicitar reembolso</p>
      </header>

      <Input required legend='nome da solicitação' value={name} onChange={(e) => setName(e.target.value)} disabled={!!params.id} />

      <div className='flex gap-4'>
        <Select required legend='categoria' value={category} onChange={(e) => setCategory(e.target.value)} disabled={!!params.id}>
          {
            categories_keys.map((category) => (
              <option key={category} value={category}>
                {categories[category].name}
              </option>
            ))
          }
        </Select>

        <Input legend='valor' required value={amount} onChange={(e) => setAmount(e.target.value)} disabled={!!params.id}/>
      </div>

      {
        params.id ? (<a className='cursor-pointer text-sm text-green-100 font-semibold flex items-center justify-center gap-2 my-6 hover:opacity-70 transition ease-linear'>
          <img src={fileSvg} alt='ícone do arquivo' />Abrir comprovante</a>) : (
          <Upload filename={fileName && fileName.name} onChange={(e) => e.target.files && setFileName(e.target.files[0])}/>
        )
      }

      

      <Button type='submit' isLoading={isLoading}>{params.id ? 'Voltar' : 'Enviar'}</Button>
    </form>
  )
}