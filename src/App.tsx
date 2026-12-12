import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CategoryIcon } from './components/CategoryIcon';
import { PinInspector } from './components/PinInspector';
import { PinModal } from './components/PinModal';
import { Sidebar } from './components/Sidebar';
import { SpoilerSettingsModal } from './components/SpoilerSettingsModal';
import {
  FULL_MAP_HEIGHT,
  FULL_MAP_WIDTH,
  TiledMapLayer,
} from './components/TiledMapLayer';
import {
  CATEGORIES,
  CATEGORY_MAP,
  DEFAULT_SPOILER_SETTINGS,
  getCategoryDisplay,
  getLeonidaGridCell,
  getLeonidaRegion,
  SAMPLE_PINS,
} from './data/categories';
import {
  CategoryId,
  FogRevealPoint,
  MapPin,
  SpoilerSettings,
} from './types';

const STORAGE_KEY = 'gta6_leonida_pins_v1';
const SPOILER_STORAGE_KEY = 'gta6_leonida_spoiler_v3';
const FOG_STORAGE_KEY = 'gta6_leonida_fog_v1';
const IMG_WIDTH = FULL_MAP_WIDTH;
const IMG_HEIGHT = FULL_MAP_HEIGHT;
const MIN_SCALE = 0.03;
const MAX_SCALE = 1.8;

function generateId(): string {
  return `pin_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function loadSavedPins(): MapPin[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadSpoilerSettings(): SpoilerSettings {
  try {
    const raw = localStorage.getItem(SPOILER_STORAGE_KEY);
    if (!raw) return DEFAULT_SPOILER_SETTINGS;
    return { ...DEFAULT_SPOILER_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SPOILER_SETTINGS;
  }
}

function loadFogPoints(): FogRevealPoint[] {
  try {
    const raw = localStorage.getItem(FOG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [pins, setPins] = useState<MapPin[]>(loadSavedPins);
  const [spoilerSettings, setSpoilerSettings] =
    useState<SpoilerSettings>(loadSpoilerSettings);
  const [fogPoints, setFogPoints] = useState<FogRevealPoint[]>(loadFogPoints);
  const [spoilerModalOpen, setSpoilerModalOpen] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [visibleCategories, setVisibleCategories] = useState<Set<CategoryId>>(
    () => new Set(CATEGORIES.map((c) => c.id))
  );
  const [statusFilter, setStatusFilter] = useState<'all' | 'found' | 'todo'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null);

  // Interactive Modes
  const [addMode, setAddMode] = useState(false);
  const [fogRevealMode, setFogRevealMode] = useState(false);
  const [quickAddCategory, setQuickAddCategory] = useState<CategoryId>('container');
  const [movingPinId, setMovingPinId] = useState<string | null>(null);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [editingPin, setEditingPin] = useState<MapPin | null>(null);
  const [pendingCoords, setPendingCoords] = useState({
    x: 50,
    y: 50,
    gridCell: 'G5',
    region: 'Leonida',
  });

  // Hover readout
  const [hoverInfo, setHoverInfo] = useState<{
    gridCell: string;
    region: string;
  } | null>(null);

  // Toast feedback
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  // Viewport Pan & Zoom State
  const viewportRef = useRef<HTMLDivElement>(null);
  const [viewportSize, setViewportSize] = useState({ width: 1200, height: 850 });
  const [fitScale, setFitScale] = useState(0.05);
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 0.05 });
  const [isDragging, setIsDragging] = useState(false);
  const animFrameRef = useRef<number | null>(null);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const animateTransformTo = useCallback(
    (target: { x: number; y: number; scale: number }, durationMs = 260) => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      setTransform((start) => {
        const startTime = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - startTime) / durationMs);
          const ease = 1 - Math.pow(1 - t, 3);
          setTransform({
            x: start.x + (target.x - start.x) * ease,
            y: start.y + (target.y - start.y) * ease,
            scale: start.scale + (target.scale - start.scale) * ease,
          });
          if (t < 1) {
            animFrameRef.current = requestAnimationFrame(step);
          } else {
            animFrameRef.current = null;
          }
        };
        animFrameRef.current = requestAnimationFrame(step);
        return start;
      });
    },
    []
  );

  // Persist state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pins));
    } catch {
      // ignore
    }
  }, [pins]);

  useEffect(() => {
    try {
      localStorage.setItem(SPOILER_STORAGE_KEY, JSON.stringify(spoilerSettings));
    } catch {
      // ignore
    }
  }, [spoilerSettings]);

  useEffect(() => {
    try {
      localStorage.setItem(FOG_STORAGE_KEY, JSON.stringify(fogPoints));
    } catch {
      // ignore
    }
  }, [fogPoints]);

  // Turn off fog reveal tool if fogOfWar gets disabled
  const fogActive = spoilerSettings.enabled && spoilerSettings.fogOfWar;
  useEffect(() => {
    if (!fogActive) setFogRevealMode(false);
  }, [fogActive]);

  // Fit map to viewport on first mount
  const fitToScreen = useCallback((animate = false) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const rect = vp.getBoundingClientRect();
    setViewportSize({ width: rect.width, height: rect.height });
    const pad = 24;
    const scaleX = (rect.width - pad * 2) / IMG_WIDTH;
    const scaleY = (rect.height - pad * 2) / IMG_HEIGHT;
    const scale = Math.min(Math.max(Math.min(scaleX, scaleY), MIN_SCALE), 1.0);
    setFitScale(scale);
    const x = (rect.width - IMG_WIDTH * scale) / 2;
    const y = (rect.height - IMG_HEIGHT * scale) / 2;
    if (animate) {
      animateTransformTo({ x, y, scale });
    } else {
      setTransform({ x, y, scale });
    }
  }, [animateTransformTo]);

  useEffect(() => {
    fitToScreen(false);
    const vp = viewportRef.current;
    if (!vp) return;
    const ro = new ResizeObserver(() => {
      const rect = vp.getBoundingClientRect();
      setViewportSize({ width: rect.width, height: rect.height });
    });
    ro.observe(vp);
    return () => ro.disconnect();
  }, [fitToScreen]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (e.key === 'Escape') {
        setAddMode(false);
        setFogRevealMode(false);
        setMovingPinId(null);
        setModalOpen(false);
        setSpoilerModalOpen(false);
      } else if (e.key === '0') {
        fitToScreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fitToScreen]);

  const hideTerms = spoilerSettings.enabled && spoilerSettings.hideGameTerms;
  const hideRegions = spoilerSettings.enabled && spoilerSettings.hideRegionNames;

  // Filtered pins
  const filteredPins = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pins.filter((pin) => {
      if (!visibleCategories.has(pin.category)) return false;
      if (statusFilter !== 'all' && pin.status !== statusFilter) return false;
      if (
        spoilerSettings.enabled &&
        pin.isSpoiler &&
        spoilerSettings.spoilerPinMode === 'hide'
      ) {
        return false;
      }
      if (q) {
        const cat = CATEGORY_MAP[pin.category];
        const disp = getCategoryDisplay(cat, hideTerms);
        const hay = [
          pin.title,
          pin.notes,
          pin.gridCell,
          hideRegions ? '' : pin.region,
          pin.requirement || '',
          pin.customLabel || '',
          disp.name,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    pins,
    visibleCategories,
    statusFilter,
    searchQuery,
    spoilerSettings,
    hideTerms,
    hideRegions,
  ]);

  const selectedPin = useMemo(
    () => filteredPins.find((p) => p.id === selectedPinId) || null,
    [filteredPins, selectedPinId]
  );

  // Convert client mouse position to normalized map percentage (0..100)
  const clientToMapPct = useCallback(
    (clientX: number, clientY: number) => {
      const vp = viewportRef.current;
      if (!vp) return null;
      const rect = vp.getBoundingClientRect();
      const mapX = (clientX - rect.left - transform.x) / transform.scale;
      const mapY = (clientY - rect.top - transform.y) / transform.scale;
      const xPct = (mapX / IMG_WIDTH) * 100;
      const yPct = (mapY / IMG_HEIGHT) * 100;
      if (xPct < 0 || xPct > 100 || yPct < 0 || yPct > 100) return null;
      return {
        x: Math.round(xPct * 100) / 100,
        y: Math.round(yPct * 100) / 100,
        gridCell: getLeonidaGridCell(xPct, yPct),
        region: getLeonidaRegion(xPct, yPct),
      };
    },
    [transform]
  );

  // Zoom around a point in viewport coordinates
  const zoomAt = useCallback((factor: number, clientX?: number, clientY?: number) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const rect = vp.getBoundingClientRect();
    const cx = clientX !== undefined ? clientX - rect.left : rect.width / 2;
    const cy = clientY !== undefined ? clientY - rect.top : rect.height / 2;

    setTransform((prev) => {
      const nextScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, prev.scale * factor));
      const ratio = nextScale / prev.scale;
      const nextX = cx - (cx - prev.x) * ratio;
      const nextY = cy - (cy - prev.y) * ratio;
      return { x: nextX, y: nextY, scale: nextScale };
    });
  }, []);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    zoomAt(factor, e.clientX, e.clientY);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      originX: transform.x,
      originY: transform.y,
    };
    setIsDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const coords = clientToMapPct(e.clientX, e.clientY);
    if (coords) {
      setHoverInfo({ gridCell: coords.gridCell, region: coords.region });
    } else {
      setHoverInfo(null);
    }

    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
    }
    setTransform((prev) => ({
      ...prev,
      x: dragRef.current.originX + dx,
      y: dragRef.current.originY + dy,
    }));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    setIsDragging(false);

    if (!wasMoved) {
      const coords = clientToMapPct(e.clientX, e.clientY);

      if (fogRevealMode && fogActive && coords) {
        setFogPoints((prev) => [...prev, { x: coords.x, y: coords.y, radius: 9 }]);
        showToast(`Bölge açıldı (${coords.gridCell})`);
        return;
      }

      if (movingPinId && coords) {
        setPins((prev) =>
          prev.map((p) =>
            p.id === movingPinId
              ? {
                  ...p,
                  x: coords.x,
                  y: coords.y,
                  gridCell: coords.gridCell,
                  region: coords.region,
                }
              : p
          )
        );
        setMovingPinId(null);
        showToast(`Konum güncellendi (${coords.gridCell})`);
        return;
      }

      if (addMode && coords) {
        setPendingCoords(coords);
        setModalMode('create');
        setEditingPin(null);
        setModalOpen(true);
        setAddMode(false);
        return;
      }

      if ((e.target as HTMLElement).closest('.map-pin') === null) {
        setSelectedPinId(null);
      }
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const coords = clientToMapPct(e.clientX, e.clientY);
    if (!coords) return;
    setPendingCoords(coords);
    setModalMode('create');
    setEditingPin(null);
    setModalOpen(true);
    setAddMode(false);
    setFogRevealMode(false);
    setMovingPinId(null);
  };

  // Fly to a specific pin
  const flyToPin = useCallback(
    (pin: MapPin) => {
      const vp = viewportRef.current;
      if (!vp) return;
      const rect = vp.getBoundingClientRect();
      const targetScale = Math.max(transform.scale, 0.35);
      const px = (pin.x / 100) * IMG_WIDTH;
      const py = (pin.y / 100) * IMG_HEIGHT;
      const x = rect.width / 2 - px * targetScale;
      const y = rect.height / 2 - py * targetScale;
      animateTransformTo({ x, y, scale: targetScale }, 320);
      setSelectedPinId(pin.id);
    },
    [transform.scale, animateTransformTo]
  );

  // CRUD handlers
  const handleSavePin = (
    data: Omit<MapPin, 'id' | 'createdAt'>,
    existingId?: string
  ) => {
    if (existingId) {
      setPins((prev) =>
        prev.map((p) => (p.id === existingId ? { ...p, ...data } : p))
      );
      setSelectedPinId(existingId);
      showToast('İşaretçi güncellendi');
    } else {
      const newPin: MapPin = {
        ...data,
        id: generateId(),
        createdAt: Date.now(),
      };
      setPins((prev) => [newPin, ...prev]);
      setVisibleCategories((prev) => {
        const next = new Set(prev);
        next.add(newPin.category);
        return next;
      });
      setSelectedPinId(newPin.id);
      showToast(`${newPin.title} haritaya eklendi`);
    }
    setModalOpen(false);
  };

  const handleToggleStatus = (id: string) => {
    setPins((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === 'found' ? 'todo' : 'found' }
          : p
      )
    );
  };

  const handleDeletePin = (id: string) => {
    setPins((prev) => prev.filter((p) => p.id !== id));
    if (selectedPinId === id) setSelectedPinId(null);
    showToast('İşaretçi silindi');
  };

  const handleEditPin = (pin: MapPin) => {
    setEditingPin(pin);
    setPendingCoords({
      x: pin.x,
      y: pin.y,
      gridCell: pin.gridCell,
      region: pin.region,
    });
    setModalMode('edit');
    setModalOpen(true);
  };

  const handleStartMove = (pin: MapPin) => {
    setMovingPinId(pin.id);
    setAddMode(false);
    setFogRevealMode(false);
    showToast('Haritada yeni konuma tıklayın (İptal: ESC)');
  };

  const handleToggleCategory = (id: CategoryId) => {
    setVisibleCategories((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleQuickAddCategory = (catId: CategoryId) => {
    setQuickAddCategory(catId);
    setAddMode(true);
    setFogRevealMode(false);
    setMovingPinId(null);
    const disp = getCategoryDisplay(CATEGORY_MAP[catId], hideTerms);
    showToast(`${disp.shortName} eklemek için haritada bir noktaya tıklayın`);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(pins, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gta6-leonida-pins-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('İşaretçiler JSON olarak indirildi');
  };

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error('Invalid format');
        setPins(parsed);
        showToast(`${parsed.length} işaretçi içe aktarıldı`);
      } catch {
        showToast('Geçersiz JSON dosyası');
      }
    };
    reader.readAsText(file);
  };

  const handleLoadSamples = () => {
    const seeded: MapPin[] = SAMPLE_PINS.map((sp, idx) => ({
      ...sp,
      id: `sample_${Date.now()}_${idx}`,
      createdAt: Date.now() - idx * 1000,
    }));
    setPins((prev) => [...seeded, ...prev]);
    setVisibleCategories(new Set(CATEGORIES.map((c) => c.id)));
    showToast(`${seeded.length} örnek GTA 6 işaretçisi yüklendi`);
  };

  const handleClearAll = () => {
    if (window.confirm('Haritadaki tüm işaretçileri silmek istediğinize emin misiniz?')) {
      setPins([]);
      setSelectedPinId(null);
      showToast('Tüm işaretçiler temizlendi');
    }
  };

  const cursorClass =
    movingPinId || fogRevealMode
      ? 'cursor-move-pin'
      : addMode
      ? 'cursor-add-pin'
      : isDragging
      ? 'cursor-grabbing'
      : 'cursor-grab';

  const quickAddDisplay = getCategoryDisplay(
    CATEGORY_MAP[quickAddCategory],
    hideTerms
  );

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onToggleOpen={() => setSidebarOpen((o) => !o)}
        pins={pins}
        filteredPins={filteredPins}
        visibleCategories={visibleCategories}
        spoilerSettings={spoilerSettings}
        onOpenSpoilerSettings={() => setSpoilerModalOpen(true)}
        onToggleCategory={handleToggleCategory}
        onShowAllCategories={() =>
          setVisibleCategories(new Set(CATEGORIES.map((c) => c.id)))
        }
        onHideAllCategories={() => setVisibleCategories(new Set())}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedPinId={selectedPinId}
        onSelectPin={flyToPin}
        onQuickAddCategory={handleQuickAddCategory}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onLoadSamples={handleLoadSamples}
        onClearAll={handleClearAll}
      />

      <main className="map-stage">
        {/* Top Floating Action Bar */}
        <div className="top-hud">
          <button
            type="button"
            className={`hud-add-btn ${addMode ? 'active' : ''}`}
            onClick={() => {
              setAddMode((m) => !m);
              setFogRevealMode(false);
              setMovingPinId(null);
            }}
          >
            <span className="hud-plus">{addMode ? '✕' : '+'}</span>
            <span>
              {addMode ? 'Ekleme Modunu Kapat' : 'Haritaya İşaretçi Ekle'}
            </span>
          </button>

          {fogActive && (
            <button
              type="button"
              className={`hud-fog-btn ${fogRevealMode ? 'active' : ''}`}
              onClick={() => {
                setFogRevealMode((m) => !m);
                setAddMode(false);
                setMovingPinId(null);
              }}
              title="Haritada keşfettiğin bölgelerin sisini aç"
            >
              🌫️ {fogRevealMode ? 'Sis Açma: AÇIK' : 'Sis Aç'}
            </button>
          )}

          <button
            type="button"
            className={`hud-spoiler-btn ${
              spoilerSettings.enabled ? 'active' : ''
            }`}
            onClick={() => setSpoilerModalOpen(true)}
            title="Spoiler ayarlarını aç"
          >
            <span>{spoilerSettings.enabled ? '🛡️' : '⚠️'}</span>
            <span>
              {spoilerSettings.enabled ? 'Spoiler: KAPALI' : 'Spoiler: AÇIK'}
            </span>
          </button>

          <div className="hud-tip">
            İpucu: Haritada herhangi bir yere <strong>Sağ Tıklayarak</strong>{' '}
            hızlıca işaretçi bırakabilirsin.
          </div>
        </div>

        {/* Mode Banner */}
        {(addMode || movingPinId || fogRevealMode) && (
          <div className="mode-banner">
            {movingPinId ? (
              <>
                <span>📍 Taşıma Modu: Yeni konuma tıkla</span>
                <button type="button" onClick={() => setMovingPinId(null)}>
                  İptal
                </button>
              </>
            ) : fogRevealMode ? (
              <>
                <span>
                  🌫️ Sis Açma Modu: Keşfettiğin bölgelere tıklayarak sisi kaldır
                </span>
                <button type="button" onClick={() => setFogRevealMode(false)}>
                  Bitir
                </button>
              </>
            ) : (
              <>
                <span>
                  🎯 İşaretleme Modu ({quickAddDisplay.shortName}): Haritada
                  istediğin noktaya tıkla
                </span>
                <button type="button" onClick={() => setAddMode(false)}>
                  İptal
                </button>
              </>
            )}
          </div>
        )}

        {/* Interactive Pan/Zoom Map Viewport */}
        <div
          ref={viewportRef}
          className={`map-viewport ${cursorClass}`}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onContextMenu={handleContextMenu}
        >
          {/* Multi-resolution 11K Deep-Zoom Tile Layer */}
          <TiledMapLayer
            offsetX={transform.x}
            offsetY={transform.y}
            scale={transform.scale}
            viewportWidth={viewportSize.width}
            viewportHeight={viewportSize.height}
          />

          {/* Optional Fog of War Overlay */}
          {fogActive && (
            <svg
              className="fog-overlay"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              style={{
                left: transform.x,
                top: transform.y,
                width: IMG_WIDTH * transform.scale,
                height: IMG_HEIGHT * transform.scale,
              }}
            >
              <defs>
                <filter id="fog-blur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.2" />
                </filter>
                <mask id="fog-mask">
                  <rect x="0" y="0" width="100" height="100" fill="white" />
                  <g filter="url(#fog-blur)">
                    {pins.map((p) => (
                      <ellipse
                        key={`fog_pin_${p.id}`}
                        cx={p.x}
                        cy={p.y}
                        rx={8.5}
                        ry={6.2}
                        fill="black"
                      />
                    ))}
                    {fogPoints.map((pt, i) => (
                      <ellipse
                        key={`fog_pt_${i}`}
                        cx={pt.x}
                        cy={pt.y}
                        rx={pt.radius}
                        ry={pt.radius * 0.73}
                        fill="black"
                      />
                    ))}
                  </g>
                </mask>
              </defs>
              <rect
                x="0"
                y="0"
                width="100"
                height="100"
                fill="rgba(4, 15, 26, 0.88)"
                mask="url(#fog-mask)"
              />
            </svg>
          )}

          {/* Rendered Markers in crisp 1:1 native screen coordinates */}
          {filteredPins.map((pin) => {
            const screenX = transform.x + (pin.x / 100) * IMG_WIDTH * transform.scale;
            const screenY = transform.y + (pin.y / 100) * IMG_HEIGHT * transform.scale;
            if (
              screenX < -60 ||
              screenX > viewportSize.width + 60 ||
              screenY < -60 ||
              screenY > viewportSize.height + 60
            ) {
              return null;
            }
            const cat = CATEGORY_MAP[pin.category];
            const accent =
              pin.category === 'custom' && pin.customColor
                ? pin.customColor
                : cat.color;
            const isSelected = pin.id === selectedPinId;
            const isMoving = pin.id === movingPinId;
            const isBlurred =
              spoilerSettings.enabled &&
              pin.isSpoiler &&
              spoilerSettings.spoilerPinMode === 'blur';

            return (
              <button
                key={pin.id}
                type="button"
                className={`map-pin ${isSelected ? 'selected' : ''} ${
                  pin.status === 'found' ? 'is-found' : 'is-todo'
                } ${isMoving ? 'is-moving' : ''}`}
                style={
                  {
                    left: screenX,
                    top: screenY,
                    '--pin-color': accent,
                    transform: 'translate(-50%, -100%)',
                  } as React.CSSProperties
                }
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPinId(pin.id);
                }}
              >
                <span className="pin-head">
                  <CategoryIcon
                    category={pin.category}
                    customSymbol={pin.customSymbol}
                    size={16}
                  />
                  {pin.status === 'found' && (
                    <span className="pin-check" title="Bulundu">
                      ✓
                    </span>
                  )}
                </span>
                <span className="pin-stem" />
                <span className="pin-tooltip">
                  {isBlurred ? '🛡️ Spoiler Gizlendi' : pin.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom-Left Coordinate HUD */}
        <div className="coord-hud">
          <span className="coord-cell">
            {hoverInfo ? hoverInfo.gridCell : '—'}
          </span>
          <span className="coord-region">
            {hideRegions
              ? 'Spoilersız Konum'
              : hoverInfo
              ? hoverInfo.region
              : 'Leonida Haritası'}
          </span>
          <span className="coord-zoom">
            {Math.round((transform.scale / fitScale) * 100)}%
          </span>
        </div>

        {/* Bottom-Right Zoom Controls */}
        <div className="zoom-controls">
          <button
            type="button"
            onClick={() => zoomAt(1.35)}
            title="Yakınlaştır"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => zoomAt(1 / 1.35)}
            title="Uzaklaştır"
          >
            −
          </button>
          <button
            type="button"
            onClick={() => fitToScreen(true)}
            title="Haritayı Sığdır (0)"
          >
            ⌖
          </button>
        </div>

        {/* Selected Pin Inspector */}
        {selectedPin && (
          <PinInspector
            pin={selectedPin}
            spoilerSettings={spoilerSettings}
            onToggleStatus={handleToggleStatus}
            onEdit={handleEditPin}
            onStartMove={handleStartMove}
            onDelete={handleDeletePin}
            onClose={() => setSelectedPinId(null)}
          />
        )}

        {/* Toast Notification */}
        {toast && <div className="toast-pill">{toast}</div>}
      </main>

      {/* Add / Edit Pin Modal */}
      <PinModal
        isOpen={modalOpen}
        mode={modalMode}
        initialPin={editingPin}
        coords={pendingCoords}
        defaultCategory={quickAddCategory}
        spoilerSettings={spoilerSettings}
        onSave={handleSavePin}
        onClose={() => setModalOpen(false)}
      />

      {/* Spoiler Settings Modal */}
      <SpoilerSettingsModal
        isOpen={spoilerModalOpen}
        settings={spoilerSettings}
        fogPointCount={fogPoints.length}
        onUpdate={setSpoilerSettings}
        onClearFog={() => {
          setFogPoints([]);
          showToast('Keşif sisi sıfırlandı');
        }}
        onClose={() => setSpoilerModalOpen(false)}
      />
    </div>
  );
}
