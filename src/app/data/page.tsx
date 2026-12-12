import { SEED_DATA } from '@/data/seed-data';

export const metadata = {
  title: 'HomeChef Hub - Data',
  description: 'ER diagram, data dictionary, retention, export/delete flow, hosting region, sovereignty statement, seed summary',
};

export default function DataPage() {
  return (
    <main className="min-h-screen bg-background p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground">
            Data & Database
          </h1>
          <p className="text-lg text-muted-foreground">
            Complete data model, schemas, and export/delete flow for HomeChef Hub.
          </p>
        </header>

        {/* Seed Summary */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Seed Data Summary
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-border bg-card">
                <h4 className="font-semibold text-foreground">Chefs</h4>
                <p className="text-muted-foreground text-sm">
                  6 chef profiles with varied cuisines (Bengali, Mexican, Middle Eastern,
                  Asian Fusion, Portuguese, Urdu), verification statuses, and languages.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-border bg-card">
                <h4 className="font-semibold text-foreground">Menu Items</h4>
                <p className="text-muted-foreground text-sm">
                  30+ dishes across all chefs, with Bengali, Mexican, Middle Eastern,
                  Asian Fusion, Portuguese, and Urdu cuisine items. Includes dietary tags,
                  allergen flags, and bilingual names/descriptions.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-border bg-card">
                <h4 className="font-semibold text-foreground">Orders</h4>
                <p className="text-muted-foreground text-sm">
                  15 orders in varied statuses (requested, confirmed, preparing, ready,
                  out_for_delivery, delivered, cancelled). Mixed payment statuses.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-border bg-card">
                <h4 className="font-semibold text-foreground">Reviews</h4>
                <p className="text-muted-foreground text-sm">
                  5 customer reviews rating chefs 3-5 stars with comments.
                </p>
              </div>
            </div>
          </div>

          {/* Data Dictionary */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Data Dictionary
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-border bg-card">
                    <th className="p-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Field
                    </th>
                    <th className="p-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Type
                    </th>
                    <th className="p-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="p-3">users.id</td>
                    <td className="p-3">UUID</td>
                    <td className="p-3">Unique user identifier</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3">chef_profiles.id</td>
                    <td className="p-3">UUID</td>
                    <td className="p-3">Unique chef profile identifier</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3">menu_items.id</td>
                    <td className="p-3">UUID</td>
                    <td className="p-3">Unique menu item identifier</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3">orders.id</td>
                    <td className="p-3">UUID</td>
                    <td className="p-3">Unique order identifier</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3">ai_audit_log.id</td>
                    <td className="p-3">UUID</td>
                    <td className="p-3">Unique AI usage audit identifier</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3">regulation_chunks.id</td>
                    <td className="p-3">UUID</td>
                    <td className="p-3">Unique regulation chunk identifier</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Retention & Sovereignty */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Data Retention
            </h2>
            <div className="p-4 rounded-xl border border-border bg-card">
                <p className="text-sm text-muted-foreground">
                  <strong>AI Audit Log:</strong> Retained for 365 days (configurable). Entries
                  are append-only with automatic trimming after 100 entries in current
                  in-memory implementation. Production would use persistent storage with
                  configurable TTL.
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  <strong>Admin Action Log:</strong> Retained for 365 days. All decisions
                  documented with reasons for compliance and accountability.
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  <strong>Chef Memories:</strong> Past price history retained per chef
                  (max 20 entries). Language and cuisine preferences persisted.
                </p>
              </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Hosting & Sovereignty
            </h2>
            <div className="p-4 rounded-xl border border-border bg-card">
              <h4 className="font-semibold text-foreground mb-3">Hosting Region</h4>
              <p className="text-muted-foreground text-sm">
                Primary deployment on Vercel with US region. Data is stored in-memory
                during this demo session and does not persist beyond the session
                duration. Production deployment would require explicit data sovereignty
                configuration.
              </p>
              <h4 className="font-semibold text-foreground mb-3">Sovereignty Statement</h4>
              <p className="text-sm text-muted-foreground">
                HomeChef Hub processes data related to food business operations. All
                chef and customer data is handled in accordance with applicable data
                protection regulations. The platform does not store credit card
                information, personal addresses beyond service radius, or other
                sensitive financial data. Menu item prices, ingredient costs, and
                order histories are the primary data types processed.
              </p>
            </div>
          </div>
        </section>

        {/* Export/Delete Flow */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Data Export & Delete Flow
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-border bg-card text-center">
              <div className="text-3xl font-bold text-primary mb-2">📤</div>
              <h4 className="font-medium text-foreground">Export Data</h4>
              <p className="text-muted-foreground text-sm">
                Administrators can export audit logs, order histories, and compliance
                documents via the CSV export feature on the /audit page. Chef data
                export available upon request with 30-day notice.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-card text-center">
              <div className="text-3xl font-bold text-red-500 mb-2">🗑️</div>
              <h4 className="font-medium text-foreground">Delete Data</h4>
              <p className="text-muted-foreground text-sm">
                Data deletion requests are processed per applicable regulations.
                Chef profiles and associated data can be removed via admin action.
                Audit entries are retained per retention policy even after chef
                profile deletion for compliance purposes.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-card text-center">
              <div className="text-3xl font-bold text-blue-500 mb-2">🔒</div>
              <h4 className="font-medium text-foreground">Data Security</h4>
              <p className="text-muted-foreground text-sm">
                All data in transit protected. No secrets in code. Environment
                variables via .env.example only. Rate limiting on AI calls.
                Input validation with Zod on all endpoints.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}