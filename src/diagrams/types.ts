/** How a piece looks in one step: active, blocked, gone or still to come. Without a state it is idle. */
export type State = 'on' | 'bad' | 'off' | 'todo';

export interface Step<Piece extends string> {
  caption: string;
  pieces: Partial<Record<Piece, State>>;
}

export interface Diagram<Piece extends string = string> {
  id: string;
  /** The step shown when nothing moves: without JavaScript or with reduced motion. */
  still?: number;
  pieces: readonly Piece[];
  steps: readonly Step<Piece>[];
}

/** Checks at compile time that the steps only name pieces of the diagram. */
export function defineDiagram<const Piece extends string>(diagram: {
  id: string;
  still?: number;
  pieces: readonly Piece[];
  steps: readonly Step<NoInfer<Piece>>[];
}): Diagram<Piece> {
  return diagram;
}

/** Attributes that tell the engine the state of an element in each step, and its state at rest. */
export function stateAttributes(states: readonly (State | undefined)[], still = 0) {
  return {
    'data-states': states.map((state) => state ?? '').join(','),
    'data-state': states[still],
  };
}

export function pieceAttributes<Piece extends string>(diagram: Diagram<Piece>, piece: Piece) {
  return stateAttributes(
    diagram.steps.map((step) => step.pieces[piece]),
    diagram.still,
  );
}
