// DrawRef Firebase SDK adapter (Auth + Firestore), loaded by draw.html after firebase-config.js.
const FirebaseService = (() => {
  const state = { app:null, auth:null, db:null, sdk:null, user:null, ready:false, error:null, listeners:new Set() };
  const emit=()=>state.listeners.forEach(fn=>fn(state.user));
  function configured(){const c=window.DRAWREF_FIREBASE_CONFIG;return !!(c?.apiKey&&c?.authDomain&&c?.projectId&&c?.appId&&!String(c.apiKey).includes('YOUR_'))}
  async function init(){
    if(!configured()){state.error='missing-config';return false}
    try{
      const [appSdk,authSdk,dbSdk]=await Promise.all([
        import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js'),
        import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js')
      ]);
      state.app=appSdk.getApps().length?appSdk.getApp():appSdk.initializeApp(window.DRAWREF_FIREBASE_CONFIG);
      state.auth=authSdk.getAuth(state.app);state.db=dbSdk.getFirestore(state.app);state.sdk={...authSdk,...dbSdk};
      authSdk.onAuthStateChanged(state.auth,user=>{state.user=user||null;emit()});state.ready=true;return true;
    }catch(e){state.error=e;console.error('[Firebase] init failed',e);return false}
  }
  async function signInGoogle(){if(!state.ready)throw new Error('Firebase 未就緒，請檢查 firebase-config.js 與網路連線');const p=new state.sdk.GoogleAuthProvider();return state.sdk.signInWithPopup(state.auth,p)}
  async function signInEmail(email,password){if(!state.ready)throw new Error('Firebase 未就緒');return state.sdk.signInWithEmailAndPassword(state.auth,email,password)}
  async function createEmail(email,password){if(!state.ready)throw new Error('Firebase 未就緒');return state.sdk.createUserWithEmailAndPassword(state.auth,email,password)}
  async function signOut(){if(state.auth)await state.sdk.signOut(state.auth)}
  function onAuth(fn){state.listeners.add(fn);fn(state.user);return()=>state.listeners.delete(fn)}
  async function saveScene(id,data){if(!state.user)throw new Error('請先登入');const ref=state.sdk.doc(state.db,'users',state.user.uid,'scenes',String(id));await state.sdk.setDoc(ref,{...data,updatedAt:state.sdk.serverTimestamp()},{merge:true})}
  async function listScenes(){if(!state.user)throw new Error('請先登入');const q=state.sdk.query(state.sdk.collection(state.db,'users',state.user.uid,'scenes'),state.sdk.orderBy('updatedAt','desc'));const snap=await state.sdk.getDocs(q);return snap.docs.map(d=>({id:d.id,...d.data()}))}
  async function deleteScene(id){if(!state.user)throw new Error('請先登入');await state.sdk.deleteDoc(state.sdk.doc(state.db,'users',state.user.uid,'scenes',String(id)))}
  async function savePose(id,data){if(!state.user)throw new Error('請先登入');const ref=state.sdk.doc(state.db,'users',state.user.uid,'poses',String(id));await state.sdk.setDoc(ref,{...data,updatedAt:state.sdk.serverTimestamp()},{merge:true})}
  async function listPoses(){if(!state.user)throw new Error('請先登入');const q=state.sdk.query(state.sdk.collection(state.db,'users',state.user.uid,'poses'),state.sdk.orderBy('updatedAt','desc'));const snap=await state.sdk.getDocs(q);return snap.docs.map(d=>({id:d.id,...d.data()}))}
  async function deletePose(id){if(!state.user)throw new Error('請先登入');await state.sdk.deleteDoc(state.sdk.doc(state.db,'users',state.user.uid,'poses',String(id)))}
  return {state,init,signInGoogle,signInEmail,createEmail,signOut,onAuth,saveScene,listScenes,deleteScene,savePose,listPoses,deletePose};
})();
window.DrawRefFirebase=FirebaseService;
