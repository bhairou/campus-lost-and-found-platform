# Campus Lost & Found

A smart Campus Lost and Found Platform that helps students report lost and found items, verify ownership through secure evidence-based verification, and track item handovers using a transparent custody chain. Designed to make campus item recovery secure, reliable, and efficient.

1. `cp .env.example .env.local` (MONGODB_URI, JWT_SECRET, STAFF_EMAILS set karo)
2. `npm install && npm run dev`
3. STAFF_EMAILS wale emails se register karoge to staff role milega (handover karne ka access).

Flow: found item report (hidden answer hashed) -> owner claim karta hai -> verify -> staff handover -> hash-linked custody chain.
