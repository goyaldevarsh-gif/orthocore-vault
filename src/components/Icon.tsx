import {
  Activity, AlignVerticalSpaceAround, ArrowRight, Baby, Bandage, Bolt, Bone, BookOpen, Bookmark, BookmarkCheck,
  Calculator, ChevronLeft, ChevronRight, CircleCheck, CircleDot, Clock, Compass, Disc, Download, ExternalLink,
  FileText, FlaskConical, Footprints, Gauge, Hand, History, House, Info, Layers, Library, Lightbulb, ListTree, Menu,
  Microscope, Moon, PersonStanding, RefreshCw, Route, ScanLine, Search, Settings, Shield, Siren, Sun, TriangleAlert,
  User, X, Zap, Dumbbell, Quote, Scale, Stethoscope, type LucideIcon
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Activity, AlignVerticalSpaceAround, ArrowRight, Baby, Bandage, Bolt, Bone, BookOpen, Bookmark, BookmarkCheck,
  Calculator, ChevronLeft, ChevronRight, CircleCheck, CircleDot, Clock, Compass, Disc, Download, ExternalLink,
  FileText, FlaskConical, Footprints, Gauge, Hand, History, House, Info, Layers, Library, Lightbulb, ListTree, Menu,
  Microscope, Moon, PersonStanding, RefreshCw, Route, ScanLine, Search, Settings, Shield, Siren, Sun, TriangleAlert,
  User, X, Zap, Dumbbell, Quote, Scale, Stethoscope
};

export function Icon({ name, size = 20, className, strokeWidth = 1.8 }: { name: string; size?: number; className?: string; strokeWidth?: number }) {
  const C = ICONS[name] ?? CircleDot;
  return <C size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
