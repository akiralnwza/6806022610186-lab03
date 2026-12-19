import "./EquipmentRow.css";
import type { Equipment } from "../types";

interface RowProps {
  item: Equipment;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentRow({
  item,
  onBorrow,
  onReturn,
  onRemove,
}: RowProps) {
  const isFree = item.status === "available";

  return (
    <li className={isFree ? "row free" : "row busy"}>
      <span>
        {item.name} · {isFree ? "ว่าง" : `${item.borrowedBy}ยืม`}
      </span>
      {isFree ? (
        <button type="button" onClick={() => onBorrow(item.id)}>
          ยืม
        </button>
      ) : (
        <button type="button" onClick={() => onReturn(item.id)}>
          คืน
        </button>
      )}
      <button type="button" onClick={() => onRemove(item.id)}>
        ลบ
      </button>
    </li>
  );
}

