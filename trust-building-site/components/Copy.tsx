/** Text that changed with the updated copy: V4 shows `v4`, earlier versions keep `old`. */
export function Copy({ old, v4 }: { old: React.ReactNode; v4: React.ReactNode }) {
  return <><span className="pre-v4">{old}</span><span className="v4-only">{v4}</span></>;
}
