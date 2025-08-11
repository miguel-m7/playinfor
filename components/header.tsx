"use client"

import { Button } from "@/components/ui/button"
import { Monitor, Menu, X } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-red-900/20 bg-[#181818]/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Monitor className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-white">
              Play <span className="text-red-500">Infor</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#servicos" className="text-gray-300 hover:text-red-500 transition-colors">
              Serviços
            </a>
            <a href="#sobre" className="text-gray-300 hover:text-red-500 transition-colors">
              Sobre
            </a>
            <a href="#contato" className="text-gray-300 hover:text-red-500 transition-colors">
              Contato
            </a>
            <Button className="bg-red-600 hover:bg-red-700 text-white">Orçamento</Button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-red-900/20 pt-4">
            <div className="flex flex-col space-y-4">
              <a href="#servicos" className="text-gray-300 hover:text-red-500 transition-colors">
                Serviços
              </a>
              <a href="#sobre" className="text-gray-300 hover:text-red-500 transition-colors">
                Sobre
              </a>
              <a href="#contato" className="text-gray-300 hover:text-red-500 transition-colors">
                Contato
              </a>
              <Button className="bg-red-600 hover:bg-red-700 text-white w-full">Orçamento</Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
