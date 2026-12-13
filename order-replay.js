// Local, synthetic order. Sequence numbers start at 1 and belong to this order.
// Money is kept in integer cents. The total is the authoritative value.
export const order = {id:'ORD-104', quantity:100};
const first  = {orderId:order.id, seq:1, execution:'E01', quantity:40, priceCents:10000};
const second = {orderId:order.id, seq:2, execution:'E02', quantity:35, priceCents:10100};
const third  = {orderId:order.id, seq:3, execution:'E03', quantity:25, priceCents:9900};
export const scenarios = [
  [first, {...first}, second, third],
  [first, third, second],
  [first, third]
];
function requirePositive(n) {
  if (!Number.isSafeInteger(n) || n < 1) throw new RangeError('Expected a positive safe integer');
}
export function replay(events, target = order) {
  requirePositive(target.quantity);
  const executions = new Map(), pending = new Map(), steps = [];
  let next = 1, filled = 0, totalCents = 0, received = 0;
  for (const e of events) {
    if (!target.id || e.orderId !== target.id) throw new Error('Unexpected order ID');
    if (typeof e.execution !== 'string' || !e.execution.trim()) throw new Error('Missing execution ID');
    [e.seq,e.quantity,e.priceCents].forEach(requirePositive);
    received += e.quantity;
    requirePositive(received);
    const old = executions.get(e.execution);
    let action;
    if (old) {
      if (['seq','quantity','priceCents'].some(k => old[k] !== e[k])) throw new Error('Conflicting execution');
      action = 'Duplicate ignored';
    } else {
      if (e.seq < next || pending.has(e.seq)) throw new Error('Sequence collision');
      executions.set(e.execution,e);
      pending.set(e.seq,e);
      const before = next;
      while (pending.has(next)) {
        const fill = pending.get(next);
        filled += fill.quantity;
        if (filled > target.quantity) throw new Error('Overfill');
        totalCents += fill.quantity * fill.priceCents;
        requirePositive(totalCents);
        pending.delete(next++);
      }
      action = before === next ? 'Waiting for #'+next :
        next > before + 1 ? 'Applied #'+before+' to #'+(next-1) : 'Applied';
    }
    steps.push({event:e, action, filled, totalCents, received, buffered:pending.size});
  }
  const missing = pending.size ? next : null;
  return {steps, received, filled, remaining:target.quantity-filled, totalCents,
    missing, complete:filled===target.quantity && !missing};
}
