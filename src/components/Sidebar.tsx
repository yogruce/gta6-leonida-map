import React, { useRef, useState } from 'react';
import {
  CATEGORIES,
  CATEGORY_GROUPS,
  CATEGORY_MAP,
  getCategoryDisplay,
} from '../data/categories';
import { CategoryId, MapPin, SpoilerSettings } from '../types';
import { CategoryIcon } from './CategoryIcon';

interface SidebarProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  pins: MapPin[];
  filteredPins: MapPin[];
  visibleCategories: Set<CategoryId>;
  spoilerSettings: SpoilerSettings;
  onOpenSpoilerSettings: () => void;
  onToggleCategory: (id: CategoryId) => void;
  onShowAllCategories: () => void;
  onHideAllCategories: () => void;
  statusFilter: 'all' | 'found' | 'todo';
  onStatusFilterChange: (f: 'all' | 'found' | 'todo') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedPinId: string | null;
  onSelectPin: (pin: MapPin) => void;
  onQuickAddCategory: (catId: CategoryId) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onLoadSamples: () => void;
  onClearAll: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onToggleOpen,
  pins,
  filteredPins,
  visibleCategories,
  spoilerSettings,
  onOpenSpoilerSettings,
  onToggleCategory,
  onShowAllCategories,
  onHideAllCategories,
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchChange,
  selectedPinId,
  onSelectPin,
  onQuickAddCategory,
  onExportJson,
  onImportJson,
  onLoadSamples,
  onClearAll,
}) => {
  const [activeTab, setActiveTab] = useState<'categories' | 'pins'>('categories');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hideTerms = spoilerSettings.enabled && spoilerSettings.hideGameTerms;
  const hideRegions = spoilerSettings.enabled && spoilerSettings.hideRegionNames;

  const foundCount = pins.filter((p) => p.status === 'found').length;
  const todoCount = pins.length - foundCount;
  const progressPct =
    pins.length > 0 ? Math.round((foundCount / pins.length) * 100) : 0;

  const countsByCategory = pins.reduce<
    Record<string, { total: number; found: number }>
  >((acc, p) => {
    if (!acc[p.category]) acc[p.category] = { total: 0, found: 0 };
    acc[p.category].total += 1;
    if (p.status === 'found') acc[p.category].found += 1;
    return acc;
  }, {});

  const groups: Array<'loot' | 'collectibles' | 'world' | 'custom'> = [
    'loot',
    'collectibles',
    'world',
    'custom',
  ];

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          className="sidebar-reopen-btn"
          onClick={onToggleOpen}
          title="Paneli Aç"
        >
          <span>☰</span>
          <span>Leonida HUD</span>
        </button>
      )}

      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="brand-block">
            <div className="brand-logo">GTA VI</div>
            <div>
              <h1 className="brand-title">LEONIDA MAP</h1>
              <p className="brand-sub">İnteraktif Koleksiyon Takipçisi</p>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleOpen}
            title="Paneli Gizle"
          >
            ⟨
          </button>
        </div>

        {/* Spoiler Shield Status Bar */}
        <button
          type="button"
          className={`spoiler-status-bar ${
            spoilerSettings.enabled ? 'active' : 'off'
          }`}
          onClick={onOpenSpoilerSettings}
        >
          <span className="spoiler-status-left">
            <span>{spoilerSettings.enabled ? '🛡️' : '⚠️'}</span>
            <span>
              Spoiler:{' '}
              <strong>{spoilerSettings.enabled ? 'KAPALI' : 'AÇIK'}</strong>
            </span>
          </span>
          <span className="spoiler-status-action">Ayarlar ⚙</span>
        </button>

        {/* Progress Summary */}
        <div className="progress-card">
          <div className="progress-top">
            <span className="progress-label">İlerleme Durumu</span>
            <span className="progress-pct">{progressPct}%</span>
          </div>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="progress-stats">
            <span>
              <strong>{pins.length}</strong> Toplam
            </span>
            <span className="stat-found">
              <strong>{foundCount}</strong> Bulundu
            </span>
            <span className="stat-todo">
              <strong>{todoCount}</strong> Bekliyor
            </span>
          </div>
        </div>

        {/* Search & Status Filter */}
        <div className="controls-block">
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              className="search-input"
              placeholder={
                hideRegions
                  ? 'Ara: konteyner, saat, G7...'
                  : 'Ara: konteyner, saat, G7, Vice City...'
              }
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear"
                onClick={() => onSearchChange('')}
              >
                ✕
              </button>
            )}
          </div>

          <div className="filter-pills">
            <button
              type="button"
              className={`filter-pill ${statusFilter === 'all' ? 'active' : ''}`}
              onClick={() => onStatusFilterChange('all')}
            >
              Tümü ({pins.length})
            </button>
            <button
              type="button"
              className={`filter-pill ${statusFilter === 'found' ? 'active' : ''}`}
              onClick={() => onStatusFilterChange('found')}
            >
              Bulundu ({foundCount})
            </button>
            <button
              type="button"
              className={`filter-pill ${statusFilter === 'todo' ? 'active' : ''}`}
              onClick={() => onStatusFilterChange('todo')}
            >
              Bekliyor ({todoCount})
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="sidebar-tabs">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            Kategoriler (15)
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'pins' ? 'active' : ''}`}
            onClick={() => setActiveTab('pins')}
          >
            İşaretçilerim ({filteredPins.length})
          </button>
        </div>

        {/* Tab Body */}
        <div className="sidebar-scroll">
          {activeTab === 'categories' ? (
            <div className="categories-pane">
              <div className="cat-bulk-bar">
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={onShowAllCategories}
                >
                  Tümünü Göster
                </button>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={onHideAllCategories}
                >
                  Tümünü Gizle
                </button>
              </div>

              {groups.map((grp) => {
                const groupCats = CATEGORIES.filter((c) => c.group === grp);
                return (
                  <div key={grp} className="cat-group">
                    <div className="cat-group-title">{CATEGORY_GROUPS[grp]}</div>
                    <div className="cat-list">
                      {groupCats.map((cat) => {
                        const isVisible = visibleCategories.has(cat.id);
                        const stat = countsByCategory[cat.id] || {
                          total: 0,
                          found: 0,
                        };
                        const disp = getCategoryDisplay(cat, hideTerms);
                        return (
                          <div
                            key={cat.id}
                            className={`cat-row ${
                              isVisible ? 'visible' : 'hidden'
                            }`}
                            style={
                              { '--cat-color': cat.color } as React.CSSProperties
                            }
                          >
                            <button
                              type="button"
                              className="cat-row-main"
                              onClick={() => onToggleCategory(cat.id)}
                              title={disp.description}
                            >
                              <span className="cat-icon-badge">
                                <CategoryIcon category={cat.id} size={15} />
                              </span>
                              <span className="cat-row-name">{disp.name}</span>
                              <span className="cat-count-badge">
                                {stat.total > 0
                                  ? `${stat.found}/${stat.total}`
                                  : '0'}
                              </span>
                            </button>
                            <button
                              type="button"
                              className="cat-quick-add"
                              title={`Haritada ${disp.shortName} işaretle`}
                              onClick={() => onQuickAddCategory(cat.id)}
                            >
                              +
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="pins-pane">
              {filteredPins.length === 0 ? (
                <div className="empty-pins">
                  <p>Henüz eşleşen bir işaretçi yok.</p>
                  <span>
                    Haritada herhangi bir yere <strong>Sağ Tıkla</strong> veya
                    üstteki <strong>+ İşaretçi Ekle</strong> modunu aç.
                  </span>
                  {pins.length === 0 && !hideTerms && (
                    <button
                      type="button"
                      className="btn-sample"
                      onClick={onLoadSamples}
                    >
                      ✨ Örnek GTA 6 İşaretçilerini Yükle
                    </button>
                  )}
                </div>
              ) : (
                <div className="pin-list">
                  {filteredPins.map((pin) => {
                    const cat = CATEGORY_MAP[pin.category];
                    const accent =
                      pin.category === 'custom' && pin.customColor
                        ? pin.customColor
                        : cat.color;
                    const isBlurred =
                      spoilerSettings.enabled &&
                      pin.isSpoiler &&
                      spoilerSettings.spoilerPinMode === 'blur';
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        className={`pin-list-item ${
                          selectedPinId === pin.id ? 'selected' : ''
                        } ${pin.status === 'found' ? 'found' : ''}`}
                        onClick={() => onSelectPin(pin)}
                      >
                        <span
                          className="pin-list-icon"
                          style={{
                            color: accent,
                            borderColor: `${accent}55`,
                          }}
                        >
                          <CategoryIcon
                            category={pin.category}
                            customSymbol={pin.customSymbol}
                            size={15}
                          />
                        </span>
                        <div className="pin-list-info">
                          <div className="pin-list-title">
                            {isBlurred ? '🛡️ Spoiler Gizlendi' : pin.title}
                          </div>
                          <div className="pin-list-sub">
                            {pin.gridCell}
                            {!hideRegions && ` • ${pin.region}`}
                          </div>
                        </div>
                        <span
                          className={`pin-list-status ${pin.status}`}
                          title={
                            pin.status === 'found' ? 'Bulundu' : 'Bekliyor'
                          }
                        >
                          {pin.status === 'found' ? '✓' : '◎'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="sidebar-footer">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                onImportJson(f);
                e.target.value = '';
              }
            }}
          />
          <div className="footer-btn-row">
            <button
              type="button"
              className="footer-btn"
              onClick={onExportJson}
              title="İşaretçileri JSON olarak yedekle"
            >
              ⬇ Dışa Aktar
            </button>
            <button
              type="button"
              className="footer-btn"
              onClick={() => fileInputRef.current?.click()}
              title="JSON yedeğini yükle"
            >
              ⬆ İçe Aktar
            </button>
          </div>
          {(!hideTerms || pins.length > 0) && (
            <div className="footer-btn-row">
              {!hideTerms && (
                <button
                  type="button"
                  className="footer-btn subtle"
                  onClick={onLoadSamples}
                >
                  ✨ Örnek Yükle
                </button>
              )}
              {pins.length > 0 && (
                <button
                  type="button"
                  className="footer-btn danger"
                  onClick={onClearAll}
                >
                  🗑 Temizle
                </button>
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
