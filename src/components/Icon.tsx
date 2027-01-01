import type { CSSProperties } from 'react';
import {
  Activity, AlignVerticalSpaceAround, ClipboardCheck, ArrowRight, Baby, Bandage, Bolt, Bone, BookOpen, Bookmark, BookmarkCheck,
  Calculator, ChevronLeft, ChevronRight, CircleCheck, CircleDot, Clock, Compass, Disc, Download, ExternalLink, Video,
  FileText, FlaskConical, Footprints, Gauge, Hand, History, House, Info, Layers, Library, Lightbulb, ListTree, Menu,
  Microscope, Moon, PersonStanding, RefreshCw, Route, ScanLine, Search, Settings, Shield, Siren, Sun, TriangleAlert,
  User, X, Zap, Dumbbell, Quote, Scale, Stethoscope, Mic, Check, Sparkles, Newspaper, AlertTriangle, CheckCircle2, Flag, LogIn, LogOut, Mail, Send, ShieldCheck, Users, UserRound, Bell, Share2, Flame, Medal, Trophy, Brain, RotateCcw, ChevronDown, Ruler, Scissors, Star, RotateCw, Accessibility, Anchor, Apple, ArrowLeftRight, Ban, BedDouble, Blend, Bot, Bug, Circle, CircleDashed, CircleX, Droplet, Heart, Hourglass, Link, Lock, Monitor, Move, Pill, Repeat, ShieldAlert, Shuffle, Square, Timer, TimerReset, Triangle, Unlink, Waves, ArrowUp, ArrowDown, CornerUpLeft, CornerUpRight, MoveHorizontal, Undo2, GraduationCap, Sprout, Mountain, Wrench, Image as ImageIcon, type LucideIcon
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Activity, AlignVerticalSpaceAround, ClipboardCheck, ArrowRight, Baby, Bandage, Bolt, Bone, BookOpen, Bookmark, BookmarkCheck,
  Calculator, ChevronLeft, ChevronRight, CircleCheck, CircleDot, Clock, Compass, Disc, Download, ExternalLink, Video,
  FileText, FlaskConical, Footprints, Gauge, Hand, History, House, Info, Layers, Library, Lightbulb, ListTree, Menu,
  Microscope, Moon, PersonStanding, RefreshCw, Route, ScanLine, Search, Settings, Shield, Siren, Sun, TriangleAlert,
  User, X, Zap, Dumbbell, Quote, Scale, Stethoscope, Mic, Check, Sparkles, Newspaper, AlertTriangle, CheckCircle2, Flag, LogIn, LogOut, Mail, Send, ShieldCheck, Users, UserRound, Bell, Share2, Flame, Medal, Trophy, Brain, RotateCcw, ChevronDown, Ruler, Scissors, Star, RotateCw, Accessibility, Anchor, Apple, ArrowLeftRight, Ban, BedDouble, Blend, Bot, Bug, Circle, CircleDashed, CircleX, Droplet, Heart, Hourglass, Link, Lock, Monitor, Move, Pill, Repeat, ShieldAlert, Shuffle, Square, Timer, TimerReset, Triangle, Unlink, Waves, ArrowUp, ArrowDown, CornerUpLeft, CornerUpRight, MoveHorizontal, Undo2, GraduationCap, Sprout, Mountain, Wrench, Image: ImageIcon
};

export function Icon({ name, size = 20, className, strokeWidth = 1.8, style }: { name: string; size?: number; className?: string; strokeWidth?: number; style?: CSSProperties }) {
  const C = ICONS[name] ?? CircleDot;
  return <C size={size} className={className} strokeWidth={strokeWidth} style={style} aria-hidden="true" />;
}
