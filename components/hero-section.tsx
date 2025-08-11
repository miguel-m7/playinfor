import { Button } from "@/components/ui/button"
import { Phone, MapPin } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-red-500 bg-clip-text text-transparent">
            Tecnologia e Confiança
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Especialistas em manutenção, conserto e venda de computadores e periféricos. Atendemos a Asa Norte com
            qualidade e agilidade há mais de 10 anos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
              <Phone className="mr-2 h-5 w-5" />
              Ligar Agora
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-8 py-3 bg-transparent"
            >
              <MapPin className="mr-2 h-5 w-5" />
              Como Chegar
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
