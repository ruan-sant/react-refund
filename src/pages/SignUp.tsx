import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { useNavigate } from 'react-router'
import { api } from '../services/api'
import { AxiosError } from 'axios'
import { z, ZodError } from 'zod'
import { useState } from 'react'
import type React from 'react'

const signUpSchema = z
  .object({
    name: z.string().trim().min(2, { message: 'Informe o nome' }),
    email: z.email({ message: 'Email inválido' }),
    password: z
      .string()
      .min(6, { message: 'Senha deve ter pelo menos 6 caracteres' }),
    confirmPassword: z.string({ message: 'Confirme a senha' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  })

export function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setconfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()

    try {
      setIsLoading(true)

      const data = signUpSchema.parse({
        name,
        email,
        password,
        confirmPassword,
      })

      await api.post('users', data)

      alert('Usuário cadastrado com sucesso')
      navigate('/')
    } catch (error) {
      console.log(error)

      if (error instanceof ZodError) {
        return alert(error.issues[0].message)
      }

      if (error instanceof AxiosError) {
        return alert(error.response?.data.message)
      }

      alert('Erro ao cadastrar usuário')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full flex flex-col gap-4">
      <Input
        onChange={(e) => setName(e.target.value)}
        required
        legend="name"
        placeholder="Seu nome"
      />

      <Input
        onChange={(e) => setEmail(e.target.value)}
        required
        legend="e-mail"
        type="email"
        placeholder="seu@email.com"
      />

      <Input
        onChange={(e) => setPassword(e.target.value)}
        required
        legend="senha"
        type="password"
        placeholder="Senha"
      />

      <Input
        onChange={(e) => setconfirmPassword(e.target.value)}
        required
        legend="confirmação da senha"
        type="password"
        placeholder="Confirme sua senha"
      />

      <Button isLoading={isLoading} type="submit">
        Cadastrar
      </Button>

      <a
        href="/"
        className="text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear"
      >
        Já tenho uma conta
      </a>
    </form>
  )
}
