import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

function Contacto() {
  return (
    <div className="flex justify-center items-center py-12 bg-slate-50">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Contactanos</CardTitle>
          <CardDescription>
            Completá el formulario y nos pondremos en contacto a la brevedad.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nombre</Label>
              <Input id="name" type="text" placeholder="Nombre de la Empresa" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="ejemplo@gmail.com" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Mensaje</Label>
              <Textarea id="message" placeholder="Escribí tu consulta aquí..." required />
            </div>
            <Button type="submit" className="w-full">
              Enviar Mensaje
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Contacto