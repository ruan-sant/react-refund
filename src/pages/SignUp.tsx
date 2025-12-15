import { Button } from "../components/Button"
import { Input } from "../components/Input"
import { useState } from "react"
import type React from "react"

export function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()

    console.log(name, email, password, confirmPassword)
  }

  return (
    <form onSubmit={onSubmit} className='w-full flex flex-col gap-4'>
      <Input onChange={(e) => setName(e.target.value)} required legend='name' placeholder='Seu nome' />

      <Input onChange={(e) => setEmail(e.target.value)} required legend='e-mail' type='email' placeholder='seu@email.com' />

      <Input onChange ={(e) => setPassword(e.target.value)} required legend='senha' type='password' placeholder='Senha' />

      <Input onChange ={(e) => setConfirmPassword(e.target.value)} required legend='confirmação da senha' type='password' placeholder='Confirme sua senha' />

      <Button isLoading={isLoading} type='submit'>Cadastrar</Button>

      <a href='/' className='text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear'>Já tenho uma conta</a>
    </form>
  )
}