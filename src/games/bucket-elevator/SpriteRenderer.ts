export interface SpriteActionConfig {
  imageUrl: string;
  totalFrames: number;
  frameWidth: number;
  frameHeight: number;
  fps: number;
  loop?: boolean;
  /** Optional vertical pixel offset into a multi-row composite spritesheet. */
  rowOffsetY?: number;
  /** Optional horizontal pixel offset into a spritesheet row. */
  colOffsetX?: number;
}

export interface SpriteAnimationState {
  currentAction: string;
  currentFrame: number;
  timer: number;
}

export class SpriteRenderer {
  private configs: Record<string, SpriteActionConfig>;

  constructor(configs: Record<string, SpriteActionConfig>) {
    this.configs = configs;
  }

  /**
   * Advances the animation state based on delta time (in seconds).
   */
  getNextState(
    currentState: SpriteAnimationState,
    deltaTime: number,
  ): SpriteAnimationState {
    const config = this.configs[currentState.currentAction];
    if (!config || config.totalFrames <= 0 || config.fps <= 0) {
      return currentState;
    }

    const nextState = {...currentState};
    nextState.timer += deltaTime;
    const frameDuration = 1 / config.fps;

    if (nextState.timer >= frameDuration) {
      const framesToAdvance = Math.floor(nextState.timer / frameDuration);
      nextState.timer %= frameDuration;
      const wrappedFrame =
        (nextState.currentFrame + framesToAdvance) % config.totalFrames;

      if (
        config.loop === false &&
        nextState.currentFrame + framesToAdvance >= config.totalFrames
      ) {
        nextState.currentFrame = config.totalFrames - 1;
      } else {
        nextState.currentFrame = wrappedFrame;
      }
    }
    return nextState;
  }

  /**
   * Draws the current frame to the canvas using preloaded images.
   */
  draw(
    ctx: CanvasRenderingContext2D,
    state: SpriteAnimationState,
    x: number,
    y: number,
    width: number,
    height: number,
    loadedImages: Record<string, HTMLImageElement | null>,
  ) {
    const config = this.configs[state.currentAction];
    if (!config) return;

    const img = loadedImages[config.imageUrl];

    if (!img || !img.complete || img.naturalWidth === 0) {
      ctx.save();
      ctx.fillStyle = '#00382B';
      ctx.strokeStyle = '#FDB813';
      ctx.lineWidth = 2;
      ctx.fillRect(x, y, width, height);
      ctx.strokeRect(x, y, width, height);
      ctx.restore();
      return;
    }

    const framesPerRow = Math.max(
      1,
      Math.floor(img.naturalWidth / config.frameWidth),
    );
    const colOffsetX = config.colOffsetX ?? 0;
    const rowOffsetY = config.rowOffsetY ?? 0;
    const sourceX =
      colOffsetX + (state.currentFrame % framesPerRow) * config.frameWidth;
    const sourceY =
      rowOffsetY +
      Math.floor(state.currentFrame / framesPerRow) * config.frameHeight;

    ctx.drawImage(
      img,
      sourceX,
      sourceY,
      config.frameWidth,
      config.frameHeight,
      x,
      y,
      width,
      height,
    );
  }
}
