"use client";

import { categories, menuItems } from "@/data/menu";
import { useMenuStore } from "@/store/menu-store";

export function LeftPanel() {
  const selectedItemId = useMenuStore((s) => s.selectedItemId);
  const setSelectedItemId = useMenuStore((s) => s.setSelectedItemId);

  return (
    <aside className="rounded-2xl border border-white/10 bg-panel/70 p-4">
      <h2 className="mb-3 text-sm uppercase tracking-[0.2em] text-zinc-400">Categories</h2>
      <div className="space-y-4">
        {categories.map((category) => (
          <div key={category}>
            <p className="mb-2 text-xs text-zinc-500">{category}</p>
            <div className="space-y-2">
              {menuItems
                .filter((item) => item.category === category)
                .map((item) => (
                  <button
                    key={item.id}
                    className={`w-full rounded-xl border px-3 py-2 text-left text-sm transition ${
                      selectedItemId === item.id
                        ? "border-amber-400/70 bg-amber-500/15"
                        : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                    onClick={() => setSelectedItemId(item.id)}
                  >
                    <p>{item.name}</p>
                    <p className="text-xs text-zinc-400">${item.price.toFixed(2)}</p>
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export function RightPanel() {
  const selectedItemId = useMenuStore((s) => s.selectedItemId);
  const extraCheese = useMenuStore((s) => s.extraCheese);
  const removeOnions = useMenuStore((s) => s.removeOnions);
  const cameraMode = useMenuStore((s) => s.cameraMode);
  const setExtraCheese = useMenuStore((s) => s.setExtraCheese);
  const setRemoveOnions = useMenuStore((s) => s.setRemoveOnions);
  const setCameraMode = useMenuStore((s) => s.setCameraMode);

  const item = menuItems.find((i) => i.id === selectedItemId)!;

  return (
    <aside className="rounded-2xl border border-white/10 bg-panel/70 p-4">
      <h2 className="text-xl font-semibold">{item.name}</h2>
      <p className="mt-1 text-zinc-400">${item.price.toFixed(2)}</p>

      <div className="mt-5">
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-zinc-500">Ingredients</p>
        <ul className="space-y-1 text-sm text-zinc-200">
          {item.ingredients.map((ing) => (
            <li key={ing.id} className="flex justify-between rounded-md bg-white/5 px-2 py-1">
              <span>{ing.name}</span>
              <span className="text-zinc-400">{ing.calories} kcal</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Variants</p>
        <label className="flex items-center justify-between rounded-md border border-white/10 p-2 text-sm">
          Extra Cheese
          <input type="checkbox" checked={extraCheese} onChange={(e) => setExtraCheese(e.target.checked)} />
        </label>
        <label className="flex items-center justify-between rounded-md border border-white/10 p-2 text-sm">
          Remove Onions
          <input type="checkbox" checked={removeOnions} onChange={(e) => setRemoveOnions(e.target.checked)} />
        </label>
      </div>

      <div className="mt-5 space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Camera Mode</p>
        <div className="grid grid-cols-2 gap-2">
          {(["default", "table"] as const).map((mode) => (
            <button
              key={mode}
              className={`rounded-md border px-2 py-2 text-sm capitalize ${
                cameraMode === mode ? "border-amber-400 bg-amber-400/20" : "border-white/10 bg-white/5"
              }`}
              onClick={() => setCameraMode(mode)}
            >
              {mode === "default" ? "Default 3D" : "Table View"}
            </button>
          ))}
        </div>
      </div>

      <button className="mt-6 w-full rounded-xl bg-amber-500 px-4 py-3 font-medium text-black transition hover:bg-amber-400">
        Add to cart
      </button>
    </aside>
  );
}
