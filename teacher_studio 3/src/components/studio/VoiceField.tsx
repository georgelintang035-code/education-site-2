// VoiceField — a labelled textarea/input with an optional mic button.
import { Mic, MicOff } from "lucide-react";
import { useVoiceInput } from "@/hooks/useVoiceInput";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface VoiceFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
}

export default function VoiceField({
  id, label, value, onChange, placeholder, multiline, rows = 3,
}: VoiceFieldProps) {
  const { isListening, isSupported, start, stop } = useVoiceInput((text) => {
    // Append spoken text to existing value
    onChange(value ? `${value} ${text}` : text);
  });

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label htmlFor={id} className="text-sm font-medium">{label}</Label>
        {isSupported && (
          <Button
            type="button"
            size="sm"
            variant={isListening ? "destructive" : "outline"}
            className="h-8 gap-1.5"
            onClick={isListening ? stop : start}
          >
            {isListening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
            {isListening ? "Stop" : "Speak"}
          </Button>
        )}
      </div>
      {multiline ? (
        <Textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          className="resize-none"
        />
      ) : (
        <Input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
      {isListening && (
        <p className="text-xs text-blue-600 animate-pulse">Listening… speak now</p>
      )}
    </div>
  );
}
