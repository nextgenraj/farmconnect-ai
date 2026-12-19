"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Sparkles, ShoppingBasket, Leaf, ArrowRight, Pencil, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatPrice, formatFreshnessLabel } from "@/lib/formatters";

export function ProduceCard({ item, role, onAddToCart, onEdit, onDelete }) {
  const isOutOfStock = item.stock <= 0;

  return (
    <Card hover className="flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-soil-50">
        <Image
          src={item.image || "/images/vegetables.svg"}
          alt={`${item.name} from ${item.farmName}`}
          fill
          className="object-cover"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {item.isOrganic && (
            <Badge tone="green">
              <Leaf className="h-3 w-3" aria-hidden="true" />
              Organic
            </Badge>
          )}
          {item.aiAssisted && (
            <Badge tone="purple">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              AI Priced
            </Badge>
          )}
        </div>
        <div className="absolute bottom-3 right-3">
          <Badge tone="stone" className="bg-white/90 backdrop-blur-xs">
            {formatFreshnessLabel(item.harvestDate)}
          </Badge>
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-brand-700">
              {item.category}
            </span>
            <h3 className="mt-0.5 text-base font-semibold text-soil-900 line-clamp-1">
              <Link href={`/produce/${item.id}`} className="hover:text-brand-700">
                {item.name}
              </Link>
            </h3>
          </div>
          <div className="shrink-0 text-right">
            <span className="text-lg font-bold text-soil-900">
              {formatPrice(item.price)}
            </span>
            <span className="block text-xs text-stone-500">per {item.unit}</span>
          </div>
        </div>

        <p className="mt-1.5 flex items-center gap-1 text-xs text-stone-600">
          <MapPin className="h-3.5 w-3.5 text-stone-400" aria-hidden="true" />
          <span className="truncate">
            {item.farmName} · {item.location}
          </span>
        </p>

        <p className="mt-3 line-clamp-2 flex-1 text-sm text-soil-700">
          {item.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-soil-100 pt-3 text-xs">
          <span className={isOutOfStock ? "font-semibold text-red-600" : "text-stone-600"}>
            {isOutOfStock ? "Sold out" : `${item.stock} ${item.unit}s left`}
          </span>
          <Link
            href={`/produce/${item.id}`}
            className="inline-flex items-center gap-1 font-medium text-brand-700 hover:text-brand-800"
          >
            Details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-3 flex gap-2">
          {role === "farmer" && onEdit && onDelete ? (
            <>
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => onEdit(item)}
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                Edit
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => onDelete(item.id)}
                aria-label={`Delete ${item.name}`}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </>
          ) : (
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              disabled={isOutOfStock}
              onClick={() => onAddToCart(item, 1)}
            >
              <ShoppingBasket className="h-4 w-4" aria-hidden="true" />
              {isOutOfStock ? "Out of Stock" : "Add to Basket"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
