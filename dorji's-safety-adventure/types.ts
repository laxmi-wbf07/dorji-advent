
export enum TouchType {
  SAFE = 'SAFE',
  WARNING = 'WARNING'
}

export interface Scenario {
  id: string;
  npcName: string;
  npcColor: string;
  title: string;
  description: string;
  options: {
    type: TouchType;
    label: string;
    feedback: string;
  }[];
}

export interface Vector2 {
  x: number;
  y: number;
}

export interface GameObject {
  pos: Vector2;
  width: number;
  height: number;
  color: string;
}

export interface Platform extends GameObject {}

export interface NPC extends GameObject {
  id: string;
  name: string;
  scenarioId: string;
  interacted: boolean;
}

export interface Player extends GameObject {
  vel: Vector2;
  isJumping: boolean;
  integrity: number;
}
