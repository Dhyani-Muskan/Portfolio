import { Badge } from '@/components/ui/badge';
import { LucideIcon } from 'lucide-react';

interface SkillTagProps {
  icon: LucideIcon;
  label: string;
}

export default function SkillTag({ icon: Icon, label }: SkillTagProps) {
  return (
    <Badge
      variant="secondary"
      className="px-4 py-2 text-sm font-medium flex items-center gap-2 hover-elevate cursor-default"
      data-testid={`skill-${label.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Badge>
  );
}
