import React from 'react';
import { SpoilerPinMode, SpoilerSettings } from '../types';

interface SpoilerSettingsModalProps {
  isOpen: boolean;
  settings: SpoilerSettings;
  fogPointCount: number;
  onUpdate: (next: SpoilerSettings) => void;
  onClearFog: () => void;
  onClose: () => void;
}

export const SpoilerSettingsModal: React.FC<SpoilerSettingsModalProps> = ({
  isOpen,
  settings,
  fogPointCount,
  onUpdate,
  onClearFog,
  onClose,
}) => {
  if (!isOpen) return null;

  const setField = <K extends keyof SpoilerSettings>(
    key: K,
    value: SpoilerSettings[K]
  ) => {
    onUpdate({ ...settings, [key]: value });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel spoiler-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-header">
          <div>
            <span className="modal-kicker">GİZLİLİK &amp; KEŞİF KORUMASI</span>
            <h2>🛡️ Spoiler Ayarları</h2>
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

        {/* Master Switch: Show Spoilers (OFF by default) */}
        <div className={`spoiler-master-card ${settings.enabled ? 'on' : 'off'}`}>
          <div>
            <div className="spoiler-master-title">
              Spoiler Göster: {settings.enabled ? 'KAPALI' : 'AÇIK'}
            </div>
            <p className="spoiler-master-desc">
              {settings.enabled
                ? 'Varsayılan koruma aktif: Oyun içi eşya isimleri, bölge adları ve spoiler işaretli notlar gizlenir.'
                : 'Spoiler gösterimi açık: Tüm GTA VI kategori adları, oyun içi terimler ve spoiler işaretli pinler doğrudan görünür.'}
            </p>
          </div>
          <button
            type="button"
            className={`switch-pill ${!settings.enabled ? 'active-warn' : ''}`}
            onClick={() => setField('enabled', !settings.enabled)}
            aria-pressed={!settings.enabled}
            title={
              settings.enabled
                ? 'Spoiler gösterimini aç'
                : 'Spoiler gösterimini kapat'
            }
          >
            <span className="switch-knob" />
          </button>
        </div>

        <div className={`spoiler-options ${settings.enabled ? '' : 'dimmed'}`}>
          {/* Option 1: Hide Game Terms */}
          <label className="spoiler-opt-row">
            <div className="spoiler-opt-info">
              <div className="spoiler-opt-title">
                Oyun İçi İsimleri &amp; İpuçlarını Gizle
              </div>
              <div className="spoiler-opt-sub">
                Kategori adlarını genel hale getirir (örn. özel koleksiyon/alet isimlerini gizler) ve spoiler içeren örnek pin yüklemeyi kapatır.
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.hideGameTerms}
              disabled={!settings.enabled}
              onChange={(e) => setField('hideGameTerms', e.target.checked)}
            />
          </label>

          {/* Option 2: Hide Region Names */}
          <label className="spoiler-opt-row">
            <div className="spoiler-opt-info">
              <div className="spoiler-opt-title">
                Bölge İsimlerini Gizle
              </div>
              <div className="spoiler-opt-sub">
                Koordinat çubuğunda ve kartlarda ilçe/şehir isimleri yerine yalnızca nötr harita karesi (örn. G7) gösterilir.
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.hideRegionNames}
              disabled={!settings.enabled}
              onChange={(e) => setField('hideRegionNames', e.target.checked)}
            />
          </label>

          {/* Option 3: Spoiler-tagged pins */}
          <div className="spoiler-opt-block">
            <div className="spoiler-opt-title">
              “⚠️ Spoiler” İşaretli Pinler Nasıl Gösterilsin?
            </div>
            <div className="spoiler-opt-sub">
              Kendin eklediğin veya dışarıdan içe aktardığın spoiler etiketli pinlerin davranışı:
            </div>
            <div className="spoiler-mode-pills">
              {(
                [
                  { id: 'blur', label: 'Bulanıklaştır (Tıkla Gör)' },
                  { id: 'hide', label: 'Tamamen Gizle' },
                  { id: 'show', label: 'Normal Göster' },
                ] as { id: SpoilerPinMode; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={!settings.enabled}
                  className={`spoiler-mode-btn ${
                    settings.spoilerPinMode === opt.id ? 'active' : ''
                  }`}
                  onClick={() => setField('spoilerPinMode', opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Option 4: Fog of War */}
          <div className="spoiler-opt-block fog-block">
            <label className="spoiler-opt-row inline">
              <div className="spoiler-opt-info">
                <div className="spoiler-opt-title">
                  🌫️ Harita Sis Perdesi (Keşif Modu / Fog of War)
                </div>
                <div className="spoiler-opt-sub">
                  Keşfetmediğin yerleri sisle kapatır. İşaretçi eklediğin her noktanın çevresi ve “Sis Aç” fırçasıyla tıkladığın bölgeler otomatik açılır.
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.fogOfWar}
                disabled={!settings.enabled}
                onChange={(e) => setField('fogOfWar', e.target.checked)}
              />
            </label>
            {settings.enabled && settings.fogOfWar && fogPointCount > 0 && (
              <div className="fog-footer-row">
                <span>{fogPointCount} manuel keşif noktası açıldı</span>
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={onClearFog}
                >
                  Keşif Sisini Sıfırla
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn-primary" onClick={onClose}>
            Kaydet ve Kapat
          </button>
        </div>
      </div>
    </div>
  );
};
