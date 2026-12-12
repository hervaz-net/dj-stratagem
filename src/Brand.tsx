export const contact = "mailto:hello@djstratageminc.com"
export const pricing = contact + "?subject=Team%20pricing"

export function Mark() {
  return <svg aria-hidden="true" width="38" height="36" viewBox="0 0 38 36" fill="#f45821"><path d="M0 32 15 3h8L8 32zm12 0L25 7l4 8-9 17zm12 0 7-13 7 13z"/></svg>
}

export function Wordmark() {
  return <span className="wordmark"><Mark/>D&amp;J Stratagem</span>
}
