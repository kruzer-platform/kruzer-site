/** How a piece of a diagram looks in one step. Without a state it is idle. */
export type State = 'on';

export interface Step<Piece extends string> {
  caption: string;
  pieces: Partial<Record<Piece, State>>;
}

export interface Diagram<Piece extends string = string> {
  id: string;
  pieces: readonly Piece[];
  steps: readonly Step<Piece>[];
}

/** Checks at compile time that the steps only name pieces of the diagram. */
export function defineDiagram<const Piece extends string>(diagram: {
  id: string;
  pieces: readonly Piece[];
  steps: readonly Step<NoInfer<Piece>>[];
}): Diagram<Piece> {
  return diagram;
}

/** Attributes that tell the engine the state of an element in each step, starting at step 1. */
export function stateAttributes(states: readonly (State | undefined)[]) {
  return { 'data-states': states.map((state) => state ?? '').join(','), 'data-state': states[0] };
}

export function pieceAttributes<Piece extends string>(diagram: Diagram<Piece>, piece: Piece) {
  return stateAttributes(diagram.steps.map((step) => step.pieces[piece]));
}
