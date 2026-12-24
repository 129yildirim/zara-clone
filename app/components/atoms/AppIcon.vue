<script setup lang="ts">
import { computed, type Component } from 'vue';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CreditCard,
  Edit2,
  Eye,
  EyeOff,
  Filter,
  Globe,
  Heart,
  HelpCircle,
  Home,
  Info,
  List,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Minus,
  Package,
  Phone,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Tag,
  Trash2,
  Truck,
  User,
  X,
} from '@lucide/vue';

export type IconName =
  | 'search'
  | 'bag'
  | 'heart'
  | 'user'
  | 'menu'
  | 'close'
  | 'chevron-right'
  | 'chevron-left'
  | 'chevron-down'
  | 'chevron-up'
  | 'plus'
  | 'minus'
  | 'trash'
  | 'star'
  | 'check'
  | 'check-circle'
  | 'alert'
  | 'filter'
  | 'sliders'
  | 'arrow-right'
  | 'arrow-left'
  | 'map-pin'
  | 'card'
  | 'truck'
  | 'package'
  | 'logout'
  | 'eye'
  | 'eye-off'
  | 'edit'
  | 'lock'
  | 'mail'
  | 'phone'
  | 'help'
  | 'refresh'
  | 'rotate'
  | 'sparkles'
  | 'list'
  | 'home'
  | 'globe'
  | 'shield'
  | 'info'
  | 'tag';

const ICON_MAP: Record<IconName, Component> = {
  search: Search,
  bag: ShoppingBag,
  heart: Heart,
  user: User,
  menu: Menu,
  close: X,
  'chevron-right': ChevronRight,
  'chevron-left': ChevronLeft,
  'chevron-down': ChevronDown,
  'chevron-up': ChevronUp,
  plus: Plus,
  minus: Minus,
  trash: Trash2,
  star: Star,
  check: Check,
  'check-circle': CheckCircle,
  alert: AlertCircle,
  filter: Filter,
  sliders: SlidersHorizontal,
  'arrow-right': ArrowRight,
  'arrow-left': ArrowLeft,
  'map-pin': MapPin,
  card: CreditCard,
  truck: Truck,
  package: Package,
  logout: LogOut,
  eye: Eye,
  'eye-off': EyeOff,
  edit: Edit2,
  lock: Lock,
  mail: Mail,
  phone: Phone,
  help: HelpCircle,
  refresh: RefreshCw,
  rotate: RotateCcw,
  sparkles: Sparkles,
  list: List,
  home: Home,
  globe: Globe,
  shield: ShieldCheck,
  info: Info,
  tag: Tag,
};

interface Props {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  filled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: 18,
  strokeWidth: 1.5,
  filled: false,
});

const iconComponent = computed(() => ICON_MAP[props.name]);
</script>

<template>
  <component
    :is="iconComponent"
    :size="props.size"
    :stroke-width="props.strokeWidth"
    :fill="props.filled ? 'currentColor' : 'none'"
    aria-hidden="true"
    class="z-icon"
  />
</template>

<style scoped>
.z-icon {
  flex-shrink: 0;
  display: inline-block;
  vertical-align: middle;
}
</style>
