import React, { useState, useEffect } from 'react';
import {
  CATEGORIES,
  CUSTOM_COLORS,
  CUSTOM_SYMBOLS,
  getCategoryDisplay,
  REQUIREMENT_PRESETS,
  SPOILER_FREE_REQUIREMENT_PRESETS,
} from '../data/categories';
import {
  CategoryId,
  CustomSymbolId,
  MapPin,
  PinStatus,
  SpoilerSettings,
} from '../types';
import { CategoryIcon, CustomSymbolSvg } from './CategoryIcon';

interface PinModalProps {
  isOpen: boolean;
  mode: 'create' | 'edit';
  initialPin?: MapPin | null;
  coords: { x: number; y: number; gridCell: string; region: string };
  defaultCategory?: CategoryId;
  spoilerSettings: SpoilerSettings;
  onSave: (data: Omit<MapPin, 'id' | 'createdAt'>, existingId?: string) => void;
  onClose: () => void;
}

export const PinModal: React.FC<PinModalProps> = ({
  isOpen,
  mode,
  initialPin,
  coords,
  defaultCategory = 'container',
  spoilerSettings,
  onSave,
  onClose,
}) => {
  const [category, setCategory] = useState<CategoryId>(defaultCategory);
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<PinStatus>('found');
  const [requirement, setRequirement] = useState('');
  const [isSpoiler, setIsSpoiler] = useState(false);
  const [customSymbol, setCustomSymbol] = useState<CustomSymbolId>('star');
  const [customColor, setCustomColor] = useState<string>(CUSTOM_COLORS[0]);
  const [customLabel, setCustomLabel] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (mode === 'edit' && initialPin) {
      setCategory(initialPin.category);
      setTitle(initialPin.title);
      setNotes(initialPin.notes);
      setStatus(initialPin.status);
      setRequirement(initialPin.requirement || '');
      setIsSpoiler(Boolean(initialPin.isSpoiler));
      setCustomSymbol(initialPin.customSymbol || 'star');
      setCustomColor(initialPin.customColor || CUSTOM_COLORS[0]);
      setCustomLabel(initialPin.customLabel || '');
    } else {
      setCategory(defaultCategory);
      setTitle('');
      setNotes('');
      setStatus('found');
      setRequirement('');
      setIsSpoiler(false);
      setCustomSymbol('star');
      setCustomColor(CUSTOM_COLORS[0]);
      setCustomLabel('');
    }
  }, [isOpen, mode, initialPin, defaultCategory]);

  if (!isOpen) return null;

  const hideTerms = spoilerSettings.enabled && spoilerSettings.hideGameTerms;
  const hideRegions = spoilerSettings.enabled && spoilerSettings.hideRegionNames;
  const selectedMeta = CATEGORIES.find((c) => c.id === category)!;
  const selectedDisplay = getCategoryDisplay(selectedMeta, hideTerms);
  const presets = hideTerms
    ? SPOILER_FREE_REQUIREMENT_PRESETS
    : REQUIREMENT_PRESETS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalTitle =
      title.trim() ||
      (category === 'custom' && customLabel.trim()
        ? customLabel.trim()
        : `${selectedDisplay.shortName} (${coords.gridCell})`);

    onSave(
      {
        x: coords.x,
        y: coords.y,
        gridCell: coords.gridCell,
        region: coords.region,
        category,
        title: finalTitle,
        notes: notes.trim(),
        status,
        requirement: requirement.trim() || undefined,
        isSpoiler,
        customSymbol: category === 'custom' ? customSymbol : undefined,
        customColor: category === 'custom' ? customColor : undefined,
        customLabel:
          category === 'custom' ? customLabel.trim() || 'Özel İşaretçi' : undefined,
      },
      mode === 'edit' && initialPin ? initialPin.id : undefined
    );
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-header">
          <div>
            <span className="modal-kicker">
              {hideRegions
                ? `Harita Karesi: ${coords.gridCell}`
                : `${coords.gridCell} • ${coords.region}`}
            </span>
            <h2>
              {mode === 'create' ? 'Yeni İşaretçi Ekle' : 'İşaretçiyi Düzenle'}
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Kapat"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-section">
            <label className="form-label">Kategori Seç</label>
            <div className="category-picker-grid">
              {CATEGORIES.map((cat) => {
                const active = cat.id === category;
                const badgeColor =
                  cat.id === 'custom' ? customColor : cat.color;
                const disp = getCategoryDisplay(cat, hideTerms);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`cat-pick-btn ${active ? 'active' : ''}`}
                    style={
                      {
                        '--cat-color': badgeColor,
                      } as React.CSSProperties
                    }
                    onClick={() => setCategory(cat.id)}
                    title={disp.description}
                  >
                    <span className="cat-pick-icon">
                      <CategoryIcon
                        category={cat.id}
                        customSymbol={customSymbol}
                        size={16}
                      />
                    </span>
                    <span className="cat-pick-name">{disp.shortName}</span>
                  </button>
                );
              })}
            </div>
            <p className="cat-hint">
              <strong>{selectedDisplay.name}:</strong>{' '}
              {selectedDisplay.description}
            </p>
          </div>

          {category === 'custom' && (
            <div className="custom-config-box">
              <div className="custom-config-row">
                <div>
                  <label className="form-label">Özel Simge</label>
                  <div className="symbol-grid">
                    {CUSTOM_SYMBOLS.map((sym) => (
                      <button
                        key={sym.id}
                        type="button"
                        className={`symbol-btn ${
                          customSymbol === sym.id ? 'active' : ''
                        }`}
                        style={{ color: customColor }}
                        onClick={() => setCustomSymbol(sym.id)}
                        title={sym.label}
                      >
                        <CustomSymbolSvg symbol={sym.id} size={17} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="form-label">Renk</label>
                  <div className="color-grid">
                    {CUSTOM_COLORS.map((col) => (
                      <button
                        key={col}
                        type="button"
                        className={`color-swatch ${
                          customColor === col ? 'active' : ''
                        }`}
                        style={{ backgroundColor: col }}
                        onClick={() => setCustomColor(col)}
                        aria-label={col}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="form-field">
                <label className="form-label">Özel Etiket (Opsiyonel)</label>
                <input
                  type="text"
                  className="text-input"
                  placeholder="Örn: Gizli Sığınak, Favori Manzara, Tekrar Dön..."
                  value={customLabel}
                  onChange={(e) => setCustomLabel(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="form-row-2">
            <div className="form-field">
              <label className="form-label">Başlık</label>
              <input
                type="text"
                className="text-input"
                placeholder={`Örn: ${selectedDisplay.examples.split(',')[0]}`}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
              />
            </div>

            <div className="form-field">
              <label className="form-label">Durum</label>
              <div className="status-toggle">
                <button
                  type="button"
                  className={`status-btn found ${
                    status === 'found' ? 'active' : ''
                  }`}
                  onClick={() => setStatus('found')}
                >
                  ✓ Bulundu
                </button>
                <button
                  type="button"
                  className={`status-btn todo ${
                    status === 'todo' ? 'active' : ''
                  }`}
                  onClick={() => setStatus('todo')}
                >
                  ◎ Sonra Bakılacak
                </button>
              </div>
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">
              Gereksinim / İpucu Etiketi (Opsiyonel)
            </label>
            <input
              type="text"
              className="text-input"
              placeholder={
                hideTerms
                  ? 'Örn: Kilit açıcı gerekli, Sadece gece...'
                  : 'Örn: Cut-Off Tool gerekli, Sadece gece...'
              }
              value={requirement}
              onChange={(e) => setRequirement(e.target.value)}
            />
            <div className="preset-chips">
              {presets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`preset-chip ${
                    requirement === preset ? 'active' : ''
                  }`}
                  onClick={() =>
                    setRequirement(requirement === preset ? '' : preset)
                  }
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">Notlar</label>
            <textarea
              className="text-area"
              rows={3}
              placeholder="Nasıl ulaşılır, tam nerede, içeride ne çıktı..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <label className="spoiler-flag-row">
            <input
              type="checkbox"
              checked={isSpoiler}
              onChange={(e) => setIsSpoiler(e.target.checked)}
            />
            <span>
              <strong>⚠️ Spoiler İçerir</strong> — Hikâye, gizli mekan veya
              sürpriz içeriyorsa işaretle (Spoilersız Mod açıkken bulanıklaştırılır veya gizlenir)
            </span>
          </label>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              İptal
            </button>
            <button type="submit" className="btn-primary">
              {mode === 'create' ? 'Haritaya İşaretle' : 'Değişiklikleri Kaydet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
