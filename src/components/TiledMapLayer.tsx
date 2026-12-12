import React, { useMemo } from 'react';

export const FULL_MAP_WIDTH = 11738;
export const FULL_MAP_HEIGHT = 16384;
const TILE_SIZE = 512;

interface TileLevel {
  z: number;
  width: number;
  height: number;
  cols: number;
  rows: number;
}

const LEVELS: TileLevel[] = [
  { z: 0, width: 734, height: 1024, cols: 2, rows: 2 },
  { z: 1, width: 1467, height: 2048, cols: 3, rows: 4 },
  { z: 2, width: 2934, height: 4096, cols: 6, rows: 8 },
  { z: 3, width: 5869, height: 8192, cols: 12, rows: 16 },
  { z: 4, width: 11738, height: 16384, cols: 23, rows: 32 },
];

interface TiledMapLayerProps {
  offsetX: number;
  offsetY: number;
  scale: number;
  viewportWidth: number;
  viewportHeight: number;
}

export const TiledMapLayer: React.FC<TiledMapLayerProps> = ({
  offsetX,
  offsetY,
  scale,
  viewportWidth,
  viewportHeight,
}) => {
  const mapScreenW = FULL_MAP_WIDTH * scale;
  const mapScreenH = FULL_MAP_HEIGHT * scale;

  // Choose the crispest zoom level matching physical display pixels (Retina / HiDPI aware)
  const activeLevel = useMemo(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const neededWidth = mapScreenW * dpr;
    for (let i = 0; i < LEVELS.length; i++) {
      if (LEVELS[i].width >= neededWidth * 0.92) {
        return LEVELS[i];
      }
    }
    return LEVELS[LEVELS.length - 1];
  }, [mapScreenW]);

  // Base z=0 tiles (only 4 tiny tiles, always rendered underneath so panning never shows blank gaps)
  const baseTiles = useMemo(() => {
    const lvl = LEVELS[0];
    const items: {
      key: string;
      src: string;
      left: number;
      top: number;
      width: number;
      height: number;
    }[] = [];
    for (let r = 0; r < lvl.rows; r++) {
      for (let c = 0; c < lvl.cols; c++) {
        const pxX0 = c * TILE_SIZE;
        const pxY0 = r * TILE_SIZE;
        const pxW = Math.min(TILE_SIZE, lvl.width - pxX0);
        const pxH = Math.min(TILE_SIZE, lvl.height - pxY0);
        const left = offsetX + (pxX0 / lvl.width) * mapScreenW;
        const top = offsetY + (pxY0 / lvl.height) * mapScreenH;
        const width = (pxW / lvl.width) * mapScreenW + 0.6;
        const height = (pxH / lvl.height) * mapScreenH + 0.6;
        items.push({
          key: `0_${c}_${r}`,
          src: `./tiles/0/${c}_${r}.webp`,
          left,
          top,
          width,
          height,
        });
      }
    }
    return items;
  }, [offsetX, offsetY, mapScreenW, mapScreenH]);

  // Active high-res tiles strictly culled to the visible viewport (+1 tile buffer)
  const activeTiles = useMemo(() => {
    if (activeLevel.z === 0) return [];
    const lvl = activeLevel;
    const screenTileW = (TILE_SIZE / lvl.width) * mapScreenW;
    const screenTileH = (TILE_SIZE / lvl.height) * mapScreenH;

    const minCol = Math.max(0, Math.floor(-offsetX / screenTileW) - 1);
    const maxCol = Math.min(
      lvl.cols - 1,
      Math.ceil((viewportWidth - offsetX) / screenTileW) + 1
    );
    const minRow = Math.max(0, Math.floor(-offsetY / screenTileH) - 1);
    const maxRow = Math.min(
      lvl.rows - 1,
      Math.ceil((viewportHeight - offsetY) / screenTileH) + 1
    );

    const items: {
      key: string;
      src: string;
      left: number;
      top: number;
      width: number;
      height: number;
    }[] = [];

    for (let r = minRow; r <= maxRow; r++) {
      for (let c = minCol; c <= maxCol; c++) {
        const pxX0 = c * TILE_SIZE;
        const pxY0 = r * TILE_SIZE;
        const pxW = Math.min(TILE_SIZE, lvl.width - pxX0);
        const pxH = Math.min(TILE_SIZE, lvl.height - pxY0);
        const left = offsetX + (pxX0 / lvl.width) * mapScreenW;
        const top = offsetY + (pxY0 / lvl.height) * mapScreenH;
        const width = (pxW / lvl.width) * mapScreenW + 0.6;
        const height = (pxH / lvl.height) * mapScreenH + 0.6;
        items.push({
          key: `${lvl.z}_${c}_${r}`,
          src: `./tiles/${lvl.z}/${c}_${r}.webp`,
          left,
          top,
          width,
          height,
        });
      }
    }
    return items;
  }, [activeLevel, offsetX, offsetY, mapScreenW, mapScreenH, viewportWidth, viewportHeight]);

  return (
    <div className="tiled-map-root">
      {/* Map border & drop shadow frame */}
      <div
        className="map-frame-shadow"
        style={{
          left: offsetX,
          top: offsetY,
          width: mapScreenW,
          height: mapScreenH,
        }}
      />

      {/* Base overview tiles (z=0) */}
      {baseTiles.map((t) => (
        <img
          key={t.key}
          src={t.src}
          alt=""
          className="map-tile base-tile"
          draggable={false}
          style={{
            left: t.left,
            top: t.top,
            width: t.width,
            height: t.height,
          }}
        />
      ))}

      {/* Active razor-sharp detail tiles */}
      {activeTiles.map((t) => (
        <img
          key={t.key}
          src={t.src}
          alt=""
          className="map-tile detail-tile"
          draggable={false}
          decoding="async"
          style={{
            left: t.left,
            top: t.top,
            width: t.width,
            height: t.height,
          }}
        />
      ))}
    </div>
  );
};
