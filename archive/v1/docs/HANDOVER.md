# OrthoCore Vault: final handover (Hinglish, priority order)

## 1. Images (ChatGPT se banwani hain): 31 pending
- Poori numbered list + har ek ka prompt, size aur exact file name: `docs/IMAGE_BRIEFS.md` (search karke dekh sakte ho).
- Priority 1 (#1 to #18): trauma figures. Priority 2 (#19 to #24): dressings. Priority 3 (#25 to #30): implants. #31: dermatome chart.
- Har image: ChatGPT me prompt paste, size dekar generate, result ko prompt ke notes se check karo.

### Image app me kaise lagani hai
1. File ko exact naam se `public/assets/<folder>/<id>.webp` me save karo (png ya jpg bhi chalega).
2. Repo me `npm run assets` chalao (files link hoti hain, docs refresh hote hain).
3. Commit aur push karo. Topic me image "AI-generated, not yet checked" tag ke saath dikhegi.
4. Consultant check ke baad asset entry me `status: 'reviewed'` kar do.

## 2. Consultant verification (sab topics Draft hain)
Poori list: `docs/CONTENT_REVIEW.md` (har topic ke checkpoints). Sign off: topic file me `review.status` ko `consultant-reviewed` karo, `reviewer` aur `reviewedOn` daalo.
Pehle in par dhyan do (standard knowledge se likhe, kisi cited page se verify nahi):
- MESS ke point values (Johansen 1990 se match karna hai; threshold 7 aur Ottawa knee web se confirm hue).
- Spine cards: TLICS aur cervical classification.
- K-wire sizes, Winquist ka mention, ABI threshold.
- Dressing cards ke kuch practical points.
- Nayi approaches (shoulder, elbow/forearm/wrist, knee/pelvis, spine): deltoid-split 5 cm, Thompson/Henry nerve rules, Kocher pronation, pelvic windows.
- Naye case quizzes (27 topics): answers consultant se verify karwane hain.
- Escalation wording sab jagah "on-call orthopaedic consultant" hai.

## 3. Firebase aur App Check (tumhe karna hai)
Poora guide: `docs/FIREBASE_AI_PLAN.md`. Baaki bacha:
1. reCAPTCHA Enterprise site key banao (domain `goyaldevarsh-gif.github.io`) aur repo Variable me daalo.
2. Authentication me authorised domain add karo.
3. `firestore.rules` Firestore me publish karo.
4. AI Logic me Gemini Developer API on karo (key app me mat daalna).
5. Billing kabhi link karo to budget alert lagao.
6. Pehli sign-in ke baad Firestore `users` me apna `role` `admin` kar do.

## 4. Permissions, books, gaps
- "Suture Like a Surgeon" ka author permission (licence) lena baaki hai, use hone se pehle.
- Dermatome image `fig-dermatomes` dobara generate karni hai (status: needed).
- Handbook of Fractures ke text me page numbers nahi the, isliye chapter se cite kiya hai.
- Hoppenfeld approaches: sirf contents/planes paraphrase kiye, page-level check nahi hua.
- Baaki books (Apley, McRae, Essential Orthopedics, Orthobiologics, Tips and Tricks) abhi sirf samajhne ke liye use hui, koi chapter wholesale nahi daala.
