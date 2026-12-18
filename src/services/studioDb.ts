import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';

export type InquirySource =
  | 'boq-form'
  | 'estimate-drawer'
  | 'callback-modal'
  | 'vr-tour'
  | '2d-planner';

export type InquiryStatus = 'new' | 'visited' | 'quoted' | 'closed';

export interface InquiryRecord {
  id: string;
  refCode: string;
  source: InquirySource;
  clientName: string;
  phone: string;
  email?: string;
  city?: string;
  scope: string;
  preferredSlot?: string;
  indicativeTotal?: number;
  totalSqFt?: number;
  floorPlanName?: string;
  floorPlanSize?: string;
  floorPlanThumb?: string;
  sharedLayoutId?: string;
  itemSummary?: string;
  status: InquiryStatus;
  studioNotes?: string;
  ownerUid: string | null;
  createdAt?: Date | null;
}

export interface SaveInquiryInput {
  refCode: string;
  source: InquirySource;
  clientName: string;
  phone: string;
  email?: string;
  city?: string;
  scope: string;
  preferredSlot?: string;
  indicativeTotal?: number;
  totalSqFt?: number;
  floorPlanName?: string;
  floorPlanSize?: string;
  floorPlanThumb?: string;
  sharedLayoutId?: string;
  itemSummary?: string;
}

export interface SharedLayoutModulePayload {
  typeId: string;
  label: string;
  shortLabel: string;
  xMm: number;
  yMm: number;
  widthMm: number;
  depthMm: number;
  heightMm: number;
  rotation: 0 | 90 | 180 | 270;
  color: string;
  ratePerSqFt: number;
}

export interface SharedLayoutRecord {
  id: string;
  presetId: 'whole-house' | 'l-kitchen' | 'walkin-wardrobe' | 'living-media';
  roomName: string;
  roomWidthMm: number;
  roomDepthMm: number;
  totalSqFt: number;
  indicativeAmount: number;
  modules: SharedLayoutModulePayload[];
  ownerUid: string | null;
  createdAt?: Date | null;
}

const cleanStr = (val: string | undefined, maxLen: number) =>
  (val ?? '').trim().slice(0, maxLen);

const sanitizeRefCode = (raw: string) =>
  raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 32) || 'RZM-1000';

export async function createFloorPlanThumbnail(file: File): Promise<string | undefined> {
  if (!file.type.startsWith('image/') && !/\.(png|jpe?g|webp)$/i.test(file.name)) {
    return undefined;
  }
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const maxDim = 760;
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          resolve(undefined);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.62);
        URL.revokeObjectURL(objectUrl);
        resolve(dataUrl.length <= 210000 ? dataUrl : undefined);
      } catch {
        URL.revokeObjectURL(objectUrl);
        resolve(undefined);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(undefined);
    };
    img.src = objectUrl;
  });
}

export async function saveInquiryToFirestore(input: SaveInquiryInput): Promise<string> {
  const path = 'inquiries';
  const docRef = doc(collection(db, path));

  const payload: Record<string, unknown> = {
    refCode: sanitizeRefCode(input.refCode),
    source: input.source,
    clientName: cleanStr(input.clientName, 100),
    phone: cleanStr(input.phone, 24),
    scope: cleanStr(input.scope, 120) || 'Whole-House Consultation',
    status: 'new',
    studioNotes: '',
    ownerUid: auth.currentUser?.uid ?? null,
    createdAt: serverTimestamp(),
  };

  const email = cleanStr(input.email, 120);
  if (email) payload.email = email;

  const city = cleanStr(input.city, 80);
  if (city) payload.city = city;

  const slot = cleanStr(input.preferredSlot, 80);
  if (slot) payload.preferredSlot = slot;

  if (typeof input.indicativeTotal === 'number' && Number.isFinite(input.indicativeTotal)) {
    payload.indicativeTotal = Math.max(0, Math.min(100000000, Math.round(input.indicativeTotal)));
  }

  if (typeof input.totalSqFt === 'number' && Number.isFinite(input.totalSqFt)) {
    payload.totalSqFt = Math.max(0, Math.min(50000, Math.round(input.totalSqFt)));
  }

  const fpName = cleanStr(input.floorPlanName, 180);
  if (fpName) payload.floorPlanName = fpName;

  const fpSize = cleanStr(input.floorPlanSize, 32);
  if (fpSize) payload.floorPlanSize = fpSize;

  if (input.floorPlanThumb && input.floorPlanThumb.length <= 215000) {
    payload.floorPlanThumb = input.floorPlanThumb;
  }

  const layoutId = cleanStr(input.sharedLayoutId, 128);
  if (layoutId) payload.sharedLayoutId = layoutId;

  const summary = cleanStr(input.itemSummary, 1200);
  if (summary) payload.itemSummary = summary;

  try {
    await setDoc(docRef, payload);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${path}/${docRef.id}`);
  }
}

export async function listInquiries(isAdminUser: boolean): Promise<InquiryRecord[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const path = 'inquiries';
  try {
    const q = isAdminUser
      ? query(collection(db, path), orderBy('createdAt', 'desc'), limit(50))
      : query(
          collection(db, path),
          where('ownerUid', '==', uid),
          limit(30)
        );
    const snap = await getDocs(q);
    const list: InquiryRecord[] = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        refCode: String(data.refCode ?? d.id),
        source: (data.source as InquirySource) || 'boq-form',
        clientName: String(data.clientName ?? ''),
        phone: String(data.phone ?? ''),
        email: data.email ? String(data.email) : undefined,
        city: data.city ? String(data.city) : undefined,
        scope: String(data.scope ?? ''),
        preferredSlot: data.preferredSlot ? String(data.preferredSlot) : undefined,
        indicativeTotal:
          typeof data.indicativeTotal === 'number' ? data.indicativeTotal : undefined,
        totalSqFt: typeof data.totalSqFt === 'number' ? data.totalSqFt : undefined,
        floorPlanName: data.floorPlanName ? String(data.floorPlanName) : undefined,
        floorPlanSize: data.floorPlanSize ? String(data.floorPlanSize) : undefined,
        floorPlanThumb: data.floorPlanThumb ? String(data.floorPlanThumb) : undefined,
        sharedLayoutId: data.sharedLayoutId ? String(data.sharedLayoutId) : undefined,
        itemSummary: data.itemSummary ? String(data.itemSummary) : undefined,
        status: (data.status as InquiryStatus) || 'new',
        studioNotes: data.studioNotes ? String(data.studioNotes) : '',
        ownerUid: data.ownerUid ? String(data.ownerUid) : null,
        createdAt:
          data.createdAt instanceof Timestamp ? data.createdAt.toDate() : null,
      };
    });
    return list.sort((a, b) => {
      const ta = a.createdAt ? a.createdAt.getTime() : 0;
      const tb = b.createdAt ? b.createdAt.getTime() : 0;
      return tb - ta;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: InquiryStatus,
  studioNotes: string
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      studioNotes: cleanStr(studioNotes, 800),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiryRecord(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveSharedLayoutToFirestore(input: {
  presetId: SharedLayoutRecord['presetId'];
  roomName: string;
  roomWidthMm: number;
  roomDepthMm: number;
  totalSqFt: number;
  indicativeAmount: number;
  modules: SharedLayoutModulePayload[];
}): Promise<string> {
  const path = 'shared_layouts';
  const docRef = doc(collection(db, path));
  const payload = {
    presetId: input.presetId,
    roomName: cleanStr(input.roomName, 100) || 'Custom Modular Layout',
    roomWidthMm: Math.max(1200, Math.min(30000, Math.round(input.roomWidthMm))),
    roomDepthMm: Math.max(1200, Math.min(30000, Math.round(input.roomDepthMm))),
    totalSqFt: Math.max(0, Math.min(50000, Math.round(input.totalSqFt))),
    indicativeAmount: Math.max(0, Math.min(100000000, Math.round(input.indicativeAmount))),
    modules: input.modules.slice(0, 40),
    ownerUid: auth.currentUser?.uid ?? null,
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(docRef, payload);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${path}/${docRef.id}`);
  }
}

export async function loadSharedLayoutFromFirestore(
  layoutId: string
): Promise<SharedLayoutRecord | null> {
  if (!/^[a-zA-Z0-9_-]{3,128}$/.test(layoutId)) return null;
  const path = `shared_layouts/${layoutId}`;
  try {
    const snap = await getDoc(doc(db, 'shared_layouts', layoutId));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      id: snap.id,
      presetId:
        (data.presetId as SharedLayoutRecord['presetId']) || 'whole-house',
      roomName: String(data.roomName ?? 'Shared Layout'),
      roomWidthMm: Number(data.roomWidthMm ?? 4600),
      roomDepthMm: Number(data.roomDepthMm ?? 3600),
      totalSqFt: Number(data.totalSqFt ?? 0),
      indicativeAmount: Number(data.indicativeAmount ?? 0),
      modules: Array.isArray(data.modules)
        ? (data.modules as SharedLayoutModulePayload[])
        : [],
      ownerUid: data.ownerUid ? String(data.ownerUid) : null,
      createdAt:
        data.createdAt instanceof Timestamp ? data.createdAt.toDate() : null,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}
