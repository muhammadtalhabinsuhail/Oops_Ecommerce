const SESSION_KEY = 'shopzone_session_id';

/** One anonymous cart identity per browser, persisted in localStorage.
 * When you add real login later, swap this for the logged-in user's id and
 * the backend cart lookup switches from SessionId to UserId — see
 * IShop_CartService's doc comment on the backend. */
export function getSessionId(): string {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}
