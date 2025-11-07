// src/services/articulos.js
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase"; // asegúrate de exportar db en firebase.js

const articulosCol = collection(db, "articulos");

export async function listarArticulos() {
  const q = query(articulosCol, orderBy("creadoEn", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function eliminarArticulo(id) {
  const ref = doc(db, "articulos", id);
  await deleteDoc(ref);
}

export async function crearArticulo(data) {
  const docRef = await addDoc(articulosCol, {
    ...data,
    creadoEn: serverTimestamp(),
  });
  return docRef.id;
}

export async function obtenerArticulo(id) {
  const ref = doc(db, "articulos", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) throw new Error("Artículo no encontrado");
  return { id: snap.id, ...snap.data() };
}

export async function actualizarArticulo(id, data) {
  const ref = doc(db, "articulos", id);
  await updateDoc(ref, { ...data, actualizadoEn: serverTimestamp() });
}
