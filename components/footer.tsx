import { Monitor } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black/40 border-t border-red-900/20 py-12 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Monitor className="h-6 w-6 text-red-500" />
            <span className="text-xl font-bold text-white">
              Play <span className="text-red-500">Infor</span>
            </span>
          </div>
          <p className="text-gray-400 text-center md:text-right">
            © 2024 Play Infor. Todos os direitos reservados.
            <br />
            Asa Norte 207/208, Bloco A, Loja 12 - Brasília/DF
          </p>
        </div>
      </div>
    </footer>
  )
}
