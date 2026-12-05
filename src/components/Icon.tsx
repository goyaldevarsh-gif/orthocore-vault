import {
  Siren, BedDouble, Bandage, Stethoscope, Scissors, Bone, Scale, ScanLine, ClipboardList, Wrench, Calculator,
  Home, Library, Bookmark, BookmarkCheck, LayoutGrid, Search, X, ChevronRight, ChevronLeft, AlertTriangle, ShieldAlert,
  Lightbulb, BookOpen, Copy, Check, ListTree, ArrowUp, Settings, Info, FileText, Clock, Star, StarOff, Image as ImageIcon,
  RotateCcw, Route, StickyNote, Trash2, ExternalLink, Activity, Brain, HeartPulse, Printer, Share2, GitBranch, Sparkles, Mic, ArrowRight, GraduationCap, CheckCircle2, LogIn, LogOut, Mail, Users, Flag, RefreshCw, ShieldCheck, UserRound, Send
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import type { ComponentType } from 'react';

const ICONS: Record<string, ComponentType<LucideProps>> = {
  Siren, BedDouble, Bandage, Stethoscope, Scissors, Bone, Scale, ScanLine, ClipboardList, Wrench, Calculator,
  Home, Library, Bookmark, BookmarkCheck, LayoutGrid, Search, X, ChevronRight, ChevronLeft, AlertTriangle, ShieldAlert,
  Lightbulb, BookOpen, Copy, Check, ListTree, ArrowUp, Settings, Info, FileText, Clock, Star, StarOff, ImageIcon,
  RotateCcw, Route, StickyNote, Trash2, ExternalLink, Activity, Brain, HeartPulse, Printer, Share2, GitBranch, Sparkles, Mic, ArrowRight, GraduationCap, CheckCircle2, LogIn, LogOut, Mail, Users, Flag, RefreshCw, ShieldCheck, UserRound, Send
};

export function Icon({ name, size = 20, ...rest }: { name: string } & LucideProps) {
  const C = ICONS[name] ?? Info;
  return <C size={size} strokeWidth={2} aria-hidden {...rest} />;
}
