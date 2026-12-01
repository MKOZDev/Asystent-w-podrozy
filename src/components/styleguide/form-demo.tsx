"use client";

import { useId, useState } from "react";
import { Chip } from "@/components/shared/chip";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const destinations = ["Włochy", "Hiszpania", "Portugalia", "Grecja", "Chorwacja"] as const;
const months = ["Styczeń 2027", "Luty 2027", "Marzec 2027", "Kwiecień 2027", "Maj 2027"] as const;

function FormDemo() {
  const id = useId();
  const [picked, setPicked] = useState<string[]>(["Portugalia"]);
  const [unsure, setUnsure] = useState(false);

  const toggle = (value: string) =>
    setPicked((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );

  return (
    <div className="grid gap-8 rounded-band bg-white p-6 shadow-form sm:p-12">
      <fieldset className="m-0 grid gap-3 border-0 p-0">
        <legend className="mb-3 font-sans text-ui font-semibold text-ink-900">
          Kierunek (chipy)
        </legend>
        <div className="flex flex-wrap gap-2.5">
          {destinations.map((value) => (
            <Chip key={value} selected={picked.includes(value)} onClick={() => toggle(value)}>
              {value}
            </Chip>
          ))}
          <Chip dashed selected={unsure} onClick={() => setUnsure((v) => !v)}>
            Nie wiem – zaproponuj mi
          </Chip>
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid content-start gap-2">
          <Label htmlFor={`${id}-city`}>Miasto wylotu</Label>
          <Input id={`${id}-city`} placeholder="np. Warszawa, Kraków, Gdańsk" />
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor={`${id}-email`}>E-mail</Label>
          <Input
            id={`${id}-email`}
            type="email"
            defaultValue="anna.kowalska@"
            aria-invalid="true"
            aria-describedby={`${id}-email-error`}
          />
          <span id={`${id}-email-error`} className="text-sm font-medium text-danger-600">
            Sprawdź adres e-mail – na niego wyślę plan PDF.
          </span>
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor={`${id}-month`}>Przybliżony miesiąc wyjazdu</Label>
          <Select>
            <SelectTrigger id={`${id}-month`}>
              <SelectValue placeholder="Wybierz miesiąc" />
            </SelectTrigger>
            <SelectContent>
              {months.map((month) => (
                <SelectItem key={month} value={month}>
                  {month}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor={`${id}-disabled`}>Pole nieaktywne</Label>
          <Input id={`${id}-disabled`} disabled defaultValue="+48 600 123 456" />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor={`${id}-notes`}>
          Dodatkowe uwagi <span className="font-normal text-ink-500">(opcjonalnie)</span>
        </Label>
        <Textarea
          id={`${id}-notes`}
          placeholder="Np. nie lubimy długich przejazdów, podróżujemy z wózkiem, ważna jest dobra kuchnia…"
        />
      </div>

      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-input bg-danger-50 px-4 py-3.5 text-ui font-medium text-danger-800"
      >
        <span
          aria-hidden="true"
          className="grid size-5 flex-none place-items-center rounded-full bg-danger-600 text-xs font-bold text-white"
        >
          !
        </span>
        Zaznacz przynajmniej jeden kierunek albo wybierz „Nie wiem – zaproponuj mi”.
      </div>

      <div className="grid gap-3.5">
        <div className="flex items-start gap-3">
          <Checkbox id={`${id}-terms`} defaultChecked className="mt-px" />
          <Label htmlFor={`${id}-terms`} className="leading-normal font-normal">
            Akceptuję Regulamin usługi. <span className="text-danger-600">*</span>
          </Label>
        </div>
        <div className="flex items-start gap-3">
          <Checkbox id={`${id}-privacy`} aria-invalid="true" className="mt-px" />
          <Label htmlFor={`${id}-privacy`} className="leading-normal font-normal">
            Zapoznałem/-am się z Polityką prywatności. <span className="text-danger-600">*</span>
          </Label>
        </div>
      </div>
    </div>
  );
}

export { FormDemo };
