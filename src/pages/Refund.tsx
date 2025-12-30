import { CATEGORIES, categories_keys } from '../utils/CATEGORIES'
import { Select } from '../components/Select'
import { Upload } from '../components/Upload'
import { Input } from '../components/Input'
import { use, useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { useNavigate, useParams } from 'react-router'
import fileSvg from '../assets/icons/file.svg'
import { z, ZodError } from 'zod'
import { api } from '../services/api'
import { AxiosError } from 'axios'
import { formatCurrency } from '../utils/formatCurrency'

const refundSchema = z.object({
  name: z.string().min(3, { message: 'Nome deve ter pelo menos 3 caracteres' }),
  category: z.string().min(1, { message: 'Categoria é obrigatória' }),
  amount: z.coerce
    .number({ message: 'Valor deve ser um número válido' })
    .positive({ message: 'Valor deve ser positivo' }),
})

export function Refund() {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [fileURL, setFileURL] = useState<string | null>(null)

  const navigate = useNavigate()
  const params = useParams<{ id: string }>()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (params.id) {
      return navigate(-1)
    }

    try {
      setIsLoading(true)

      if (!file) {
        return alert('selecione um arquivo de comprovante')
      }

      const fileUploadForm = new FormData()
      fileUploadForm.append('file', file)

      const response = await api.post('/uploads', fileUploadForm)

      const data = refundSchema.parse({
        name,
        category,
        amount: amount.replace(',', '.'),
      })

      await api.post('/refunds', {
        ...data,
        filename: response.data.filename,
      })

      navigate('/confirm', { state: { fromSubmit: true } })
    } catch (error) {
      console.log(error)

      if (error instanceof ZodError) {
        return alert(error.issues[0].message)
      }

      if (error instanceof AxiosError) {
        return alert(error.response?.data.message)
      }

      alert('Erro ao enviar solicitação')
    } finally {
      setIsLoading(false)
    }
  }

  async function fetchRefund(id: string) {
    try {
      const response = await api.get<RefundAPIResponse>(`/refunds/${id}`)

      setName(response.data.name)
      setCategory(response.data.category)
      setAmount(formatCurrency(response.data.amount))
      setFileURL(response.data.filename)
    } catch (error) {
      console.log(error)

      if (error instanceof AxiosError) {
        alert(error.response?.data.message)
      }

      alert('Não foi possível carregar')
    }
  }

  useEffect(() => {
    if (params.id) {
      fetchRefund(params.id)
    }
  }, [params.id])

  return (
    <form
      onSubmit={onSubmit}
      className="bg-gray-500 w-full rounded-xl flex flex-col p-10 gap-6 lg:min-w-lg"
    >
      <header>
        <h1 className="text-xl font-bold text-gray-100">
          Solicitação de reembolso
        </h1>
        <p className="text-sm text-gray-200 mt-2 mb-4">
          Dados da despesa para solicitar reembolso
        </p>
      </header>

      <Input
        required
        legend="nome da solicitação"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={!!params.id}
      />

      <div className="flex gap-4">
        <Select
          required
          legend="categoria"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          disabled={!!params.id}
        >
          {categories_keys.map((category) => (
            <option key={category} value={category}>
              {CATEGORIES[category].name}
            </option>
          ))}
        </Select>

        <Input
          legend="valor"
          required
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          disabled={!!params.id}
        />
      </div>

      {params.id && fileURL ? (
        <a
          href={`http://localhost:3333/uploads/${fileURL}`}
          target="_blank"
          className="cursor-pointer text-sm text-green-100 font-semibold flex items-center justify-center gap-2 my-6 hover:opacity-70 transition ease-linear"
        >
          <img src={fileSvg} alt="ícone do arquivo" />
          Abrir comprovante
        </a>
      ) : (
        <Upload
          filename={file && file.name}
          onChange={(e) => e.target.files && setFile(e.target.files[0])}
        />
      )}

      <Button type="submit" isLoading={isLoading}>
        {params.id ? 'Voltar' : 'Enviar'}
      </Button>
    </form>
  )
}
