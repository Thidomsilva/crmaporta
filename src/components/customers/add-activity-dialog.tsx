
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { TimelineEvent } from "@/lib/types";
import { Plus } from "lucide-react";
import { useState } from "react";


type AddActivityDialogProps = {
    onAddActivity: (activityData: Omit<TimelineEvent, 'id' | 'date' | 'user'>) => void;
}

export default function AddActivityDialog({ onAddActivity }: AddActivityDialogProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [type, setType] = useState<TimelineEvent['type']>('nota');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = () => {
        if (title && description) {
            onAddActivity({ type, title, description });
            setIsOpen(false);
            setType('nota');
            setTitle('');
            setDescription('');
        }
    }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-1">
            <Plus className="h-4 w-4" />
            Adicionar Atividade
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Adicionar Nova Atividade</DialogTitle>
          <DialogDescription>
            Registre uma nova interação com este cliente.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">
                Tipo
                </Label>
                <Select value={type} onValueChange={(value: TimelineEvent['type']) => setType(value)}>
                    <SelectTrigger className="col-span-3">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="chamada">Chamada</SelectItem>
                        <SelectItem value="email">E-mail</SelectItem>
                        <SelectItem value="reuniao">Reunião</SelectItem>
                        <SelectItem value="nota">Nota</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Título
            </Label>
            <Input id="title" placeholder="Ex: Chamada de acompanhamento" className="col-span-3" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Descrição
            </Label>
            <Textarea id="description" placeholder="Descreva a atividade..." className="col-span-3" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSubmit}>Salvar Atividade</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
