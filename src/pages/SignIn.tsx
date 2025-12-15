import { Button } from "../components/Button"
import { Input } from "../components/Input"
import { useState } from "react"
import type React from "react"

export function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()

    console.log(email, password)
  }

  return (
    <form onSubmit={onSubmit} className='w-full flex flex-col gap-4'>
      <Input onChange={(e) => setEmail(e.target.value)} required legend='e-mail' type='email' placeholder='seu@email.com' />

      <Input onChange ={(e) => setPassword(e.target.value)} required legend='senha' type='password' placeholder='Senha' />

      <Button isLoading={isLoading} type='submit'>Entrar</Button>

      <a href='/signup' className='text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear'>Criar conta</a>
    </form>
  )
}