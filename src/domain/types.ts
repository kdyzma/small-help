export type TaskStatus =
  | "opublikowane"
  | "przyjete"
  | "w_trakcie"
  | "zgloszone_wykonanie"
  | "zakonczone"
  | "anulowane"
  | "nieaktywne";

export type Role = "zlecajacy" | "pomocnik";
export type Actor = Role | "system";

export type Action =
  | "przyjmij_zadanie"
  | "akceptuj_kandydata"
  | "rozpocznij"
  | "zglos_wykonanie"
  | "potwierdz_wykonanie"
  | "zwroc_do_realizacji"
  | "anuluj_przed_przyjeciem"
  | "anuluj_po_przyjeciu"
  | "wygas_ogloszenie"
  | "auto_potwierdz";

export type DeadlineType = "dowolny" | "okno_odbioru" | "termin_koncowy";
