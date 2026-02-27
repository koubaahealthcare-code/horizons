import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

/**
 * Reads the signed-in user's role from Firestore:
 *   users/{uid} -> { role: "admin" | "practitioner", practitionerId?: string }
 */
export function useUserRole() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [practitionerId, setPractitionerId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setRole(null);
      setPractitionerId(null);
      setError(null);

      if (!u) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const snap = await getDoc(doc(db, "users", u.uid));
        const data = snap.exists() ? snap.data() : null;

        // Normalize to avoid invisible spaces breaking comparisons
        const normalizedRole = typeof data?.role === "string" ? data.role.trim().toLowerCase() : null;
        setRole(normalizedRole);
        setPractitionerId(typeof data?.practitionerId === "string" ? data.practitionerId.trim() : null);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    });

    return () => unsub();
  }, []);

  return { loading, user, role, practitionerId, error };
}
