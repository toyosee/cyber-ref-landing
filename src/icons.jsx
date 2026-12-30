import {
  Activity, Archive, Atom, BookOpen, Bot, Box, Boxes, Braces, BrickWall, Bug, Building2, Cable, Calculator, CloudCog, Cpu, Crosshair, EthernetPort, FilePen, Files, FlaskConical, FolderTree,
  GraduationCap, HardDrive, Hash, History, House, IdCard, Info, Keyboard, KeyRound, Library, LifeBuoy, ListChecks, ListFilter, Lock, Network, NotebookPen, Package, Repeat, Router, Search,
  MessageCircle, MonitorCog, ScrollText, Settings, Shield, ShieldAlert, ShieldCheck, SlidersHorizontal, Siren, SquareTerminal, Star, Target, Terminal, TriangleAlert, Users, Waypoints,
  Workflow,
} from 'lucide-react'

const categoryIcons = {
  'file-directory-navigation': FolderTree,
  'file-operations': Files,
  'text-editors': FilePen,
  'search-filter': ListFilter,
  'permissions-ownership': Lock,
  'user-group-management': Users,
  'process-management': Cpu,
  networking: Network,
  'package-management': Package,
  'archives-compression': Archive,
  'disk-storage': HardDrive,
  'system-information': Info,
  'service-management-systemd': Settings,
  'monitoring-logs': Activity,
  'firewall-ufw-iptables': BrickWall,
  'kernel-sysctl': SlidersHorizontal,
  'cyber-security-tools-kali': Shield,
  'pipes-redirection-operators': Workflow,
  'shortcuts-tips': Keyboard,
  'virtualbox-management': Box,
  'common-command-patterns': Repeat,
  'safety-reminders': TriangleAlert,
  'netcat-shells': Cable,
  'reverse-shells': SquareTerminal,
  'tunneling-pivoting': Waypoints,
  'windows-administration': MonitorCog,
  'windows-networking-firewall': EthernetPort,
  'windows-event-logs': ScrollText,
  'windows-hardening-defender': ShieldCheck,
  'active-directory-administration': Building2,
  'linux-auditing-incident-response': Siren,
  'ai-security': Bot,
  'aws-security': CloudCog,
  'azure-entra-security': IdCard,
  'api-keys-service-accounts': KeyRound,
  'post-quantum-readiness': Atom,
  'metasploit-framework': Crosshair,
  'password-attacks': Hash,
  'web-app-testing': Bug,
  'network-device-cli': Router,
  'ip-addressing-subnetting': Calculator,
}

const docIcons = {
  '/docs': BookOpen,
  '/docs/unsigned': ShieldAlert,
  '/docs/search': Search,
  '/docs/placeholders': Braces,
  '/docs/home-lab': House,
  '/docs/labs': FlaskConical,
  '/docs/guides': ListChecks,
  '/docs/study': GraduationCap,
  '/docs/notebook': NotebookPen,
  '/docs/packs': Boxes,
  '/docs/favorites': Star,
  '/docs/ask': MessageCircle,
  '/docs/options': Terminal,
  '/docs/library': Library,
  '/docs/scenarios': Target,
  '/docs/troubleshooting': LifeBuoy,
  '/docs/releases': History,
}

export function CategoryIcon({ id }) {
  const Icon = categoryIcons[id] ?? Terminal
  return <Icon className="icon" />
}

export function DocIcon({ path }) {
  const Icon = docIcons[path] ?? BookOpen
  return <Icon className="icon" />
}
