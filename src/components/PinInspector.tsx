import React, { useEffect, useState } from 'react';
import { CATEGORY_MAP, getCategoryDisplay } from '../data/categories';
import { MapPin, SpoilerSettings } from '../types';
import { CategoryIcon } from './CategoryIcon';

interface PinInspectorProps {
  pin: MapPin;
  spoilerSettings: SpoilerSettings;
  onToggleStatus: (id: string) => void;
  onEdit: (pin: MapPin) => void;
  onStartMove: (pin: MapPin) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

export const PinInspector: React.FC<PinInspectorProps> = ({
  pin,
  spoilerSettings,
  onToggleStatus,
  onEdit,
  onStartMove,
  onDelete,
  onClose,
}) => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setRevealed(false);
  }, [pin.id]);

  const hideTerms = spoilerSettings.enabled && spoilerSettings.hideGameTerms;
  const hideRegions = spoilerSettings.enabled && spoilerSettings.hideRegionNames;
  const isMasked =
    spoilerSettings.enabled &&
    pin.isSpoiler &&
    spoilerSettings.spoilerPinMode === 'blur' &&
    !revealed;

  const cat = CATEGORY_MAP[pin.category];
  const disp = getCategoryDisplay(cat, hideTerms);
  const accent =
    pin.category === 'custom' && pin.customColor ? pin.customColor : cat.color;
  const catTitle =
    pin.category === 'custom' && pin.customLabel ? pin.customLabel : disp.name;

  return (
    <div
      className="inspector-card"
      style={{ '--pin-accent': accent } as React.CSSProperties}
    >
      <div className="inspector-header">
        <div className="inspector-badge" style={{ color: accent }}>
          <CategoryIcon
            category={pin.category}
            customSymbol={pin.customSymbol}
            size={18}
          />
          <span>{catTitle}</span>
        </div>
        <button
          type="button"
          className="icon-btn sm"
          onClick={onClose}
          aria-label="Kapat"
        >
          ✕
        </button>
      </div>

      {isMasked ? (
        <div className="inspector-spoiler-shield">
          <div className="spoiler-shield-icon">🛡️</div>
          <div className="spoiler-shield-title">Spoiler Koruması Aktif</div>
          <p className="spoiler-shield-sub">
            Bu işaretçi <strong>Spoiler İçerir</strong> olarak etiketlenmiş.
            Detayları görmek için aşağıya tıklayabilirsin.
          </p>
          <button
            type="button"
            className="btn-reveal-spoiler"
            onClick={() => setRevealed(true)}
          >
            👁️ Spoileri Göster
          </button>
        </div>
      ) : (
        <>
          <h3 className="inspector-title">
            {pin.title}
            {pin.isSpoiler && (
              <span className="spoiler-inline-tag">⚠️ Spoiler</span>
            )}
          </h3>

          <div className="inspector-meta">
            <span className="meta-pill">
              <strong>{pin.gridCell}</strong>
              {!hideRegions && ` • ${pin.region}`}
            </span>
            <span className={`meta-pill status-${pin.status}`}>
              {pin.status === 'found' ? '✓ Bulundu' : '◎ Sonra Bakılacak'}
            </span>
          </div>

          {pin.requirement && (
            <div className="inspector-req">⚡ {pin.requirement}</div>
          )}

          {pin.notes ? (
            <p className="inspector-notes">{pin.notes}</p>
          ) : (
            <p className="inspector-notes muted">Not eklenmemiş.</p>
          )}
        </>
      )}

      <div className="inspector-actions">
        <button
          type="button"
          className={`btn-toggle-status ${
            pin.status === 'found' ? 'is-found' : ''
          }`}
          onClick={() => onToggleStatus(pin.id)}
        >
          {pin.status === 'found'
            ? 'Bekleyene Al'
            : '✓ Bulundu Olarak İşaretle'}
        </button>
        <div className="inspector-sub-actions">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => onEdit(pin)}
          >
            Düzenle
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => onStartMove(pin)}
          >
            Konumu Taşı
          </button>
          <button
            type="button"
            className="btn-danger-ghost"
            onClick={() => onDelete(pin.id)}
          >
            Sil
          </button>
        </div>
      </div>
    </div>
  );
};
