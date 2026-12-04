import {
  BedDouble, Building2, Castle, Coffee, FerrisWheel, Heart, Landmark, LayoutGrid, Leaf,
  Package, Palette, ShoppingBag, Ship, Ticket, TrainFront, TreePalm, UtensilsCrossed, Waves, House,
} from 'lucide-react'

// 아이콘 공통 스타일: 선 두께 2, 기본 회색(#5B5A5A) — CSS의 .ic 클래스로 지정
export const CATEGORY_ICON = {
  역사: Castle,
  자연: Leaf,
  도시: Building2,
  문화: Palette,
  체험: FerrisWheel,
}

export const REGION_ICON = {
  서울: Landmark,
  부산: Waves,
  제주: TreePalm,
  경주: Castle,
  강릉: Coffee,
  전주: House,
  여수: Ship,
  즐겨찾기: Heart,
  전체: LayoutGrid,
}

export const EXPENSE_ICON = {
  activity: Ticket,
  transport: TrainFront,
  lodging: BedDouble,
  food: UtensilsCrossed,
  shopping: ShoppingBag,
  etc: Package,
}

/** 회색 선 아이콘 + 노란 원 포인트 (Figma 퀵메뉴 스타일) */
export function DuoIcon({ icon: Icon, size = 30 }) {
  return (
    <span className="duo-icon" style={{ '--s': `${size}px` }} aria-hidden="true">
      <span className="duo-dot" />
      <Icon size={size} strokeWidth={2} />
    </span>
  )
}
