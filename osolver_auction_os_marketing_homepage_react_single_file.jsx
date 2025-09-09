import React from "react";
import { motion } from "framer-motion";
import {
  Gavel,
  FileLock2,
  ShieldCheck,
  Users,
  ClipboardCheck,
  Timer,
  Building2,
  FileText,
  Activity,
  Box,
  Layers3,
  LockKeyhole,
  Globe2,
  ArrowRight,
  Menu,
  CheckCircle2,
} from "lucide-react";

// shadcn/ui components (assumes shadcn is set up in the hosting app)
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

// Utility: simple fade-up animation preset
const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

// Countdown helper for the demo auction tile
function useCountdown(seconds: number) {
  const [time, setTime] = React.useState(seconds);
  React.useEffect(() => {
    if (time <= 0) return;
    const t = setInterval(() => setTime((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [time]);
  const mm = String(Math.floor(time / 60)).padStart(2, "0");
  const ss = String(time % 60).padStart(2, "0");
  return { time, label: `${mm}:${ss}` };
}

// Placeholder brand logo block
function LogoBox({ name }: { name: string }) {
  return (
    <div
      className="h-10 w-28 rounded-xl border bg-white/60 shadow-sm backdrop-blur text-xs flex items-center justify-center text-zinc-500"
      aria-label={`${name} logo placeholder`}
    >
      {name}
    </div>
  );
}

// Feature card item
function Feature({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <Card className="rounded-2xl border-zinc-200/80 shadow-sm">
      <CardHeader className="space-y-2 pb-3">
        <div className="flex items-center gap-2 text-zinc-700">
          <div className="p-2 rounded-xl bg-zinc-100">
            <Icon className="h-5 w-5" aria-hidden />
          </div>
          <CardTitle className="text-base font-semibold">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-zinc-600 leading-relaxed">{desc}</p>
      </CardContent>
    </Card>
  );
}

// Live Auction Preview card
function LiveAuctionPreview() {
  const { label } = useCountdown(9 * 60 + 42); // 09:42 remaining
  const leaderboard = [
    { rank: 1, bidder: "Bidder #A12", amount: "₹ 4,85,000" },
    { rank: 2, bidder: "Bidder #K07", amount: "₹ 4,92,500" },
    { rank: 3, bidder: "Bidder #Z31", amount: "₹ 5,05,000" },
  ];
  return (
    <Card aria-label="Live Auction Preview" className="rounded-2xl border-zinc-200/80 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <Gavel className="h-5 w-5 text-zinc-700" aria-hidden />
          <CardTitle className="text-base">Live Auction Preview</CardTitle>
        </div>
        <div className="flex items-center gap-2 text-sm text-zinc-600">
          <Timer className="h-4 w-4" aria-hidden />
          <span aria-live="polite">{label}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-xl border bg-white/70">
          <div className="grid grid-cols-12 text-xs font-medium text-zinc-500 px-4 py-2">
            <div className="col-span-2">Rank</div>
            <div className="col-span-6">Bidder</div>
            <div className="col-span-4 text-right">Current Quote</div>
          </div>
          <div className="divide-y">
            {leaderboard.map((row) => (
              <div key={row.rank} className="grid grid-cols-12 items-center px-4 py-2 text-sm">
                <div className="col-span-2 flex items-center gap-2">
                  <Badge variant="secondary" aria-label={`Rank ${row.rank}`}>#{row.rank}</Badge>
                </div>
                <div className="col-span-6 text-zinc-700">{row.bidder}</div>
                <div className="col-span-4 text-right font-medium">{row.amount}</div>
              </div>
            ))}
          </div>
        </div>
        <Button aria-label="Join Auction (disabled demo)" className="w-full" disabled>
          Join Auction
        </Button>
      </CardContent>
    </Card>
  );
}

export default function OsolverMarketingPage() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl bg-zinc-900" aria-hidden />
              <a href="#" className="text-sm font-semibold tracking-tight" aria-label="Osolver Auction OS logo">
                Osolver Auction OS
              </a>
            </div>

            <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
              <a href="#product" className="text-sm text-zinc-700 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded px-1">
                Product
              </a>
              <a href="#solutions" className="text-sm text-zinc-700 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded px-1">
                Solutions
              </a>
              <a href="#pricing" className="text-sm text-zinc-700 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded px-1">
                Pricing
              </a>
              <a href="#resources" className="text-sm text-zinc-700 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded px-1">
                Resources
              </a>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Button aria-label="Book demo from navbar" size="sm" className="rounded-xl">
                Book demo
              </Button>
            </div>

            {/* Mobile Nav */}
            <div className="md:hidden">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" aria-label="Open menu">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <SheetHeader>
                    <SheetTitle>Navigation</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 grid gap-4" role="menu" aria-label="Mobile navigation">
                    {[
                      ["Product", "#product"],
                      ["Solutions", "#solutions"],
                      ["Pricing", "#pricing"],
                      ["Resources", "#resources"],
                    ].map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        className="text-base text-zinc-700 hover:text-zinc-900"
                        onClick={() => setOpen(false)}
                        role="menuitem"
                      >
                        {label}
                      </a>
                    ))}
                    <Button className="mt-2" onClick={() => setOpen(false)} aria-label="Book demo from mobile">
                      Book demo
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <motion.div {...fadeUp}>
            <div className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs text-zinc-600 shadow-sm">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
              CPCB/EPR-ready • Audit-first
            </div>
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.05 }}
            className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight"
          >
            Run Transparent Auctions. 100% Tech, Zero Operations.
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="mt-4 max-w-2xl text-lg text-zinc-600"
          >
            Osolver Auction OS is a modern SaaS platform for corporates to run compliant disposals and reverse auctions—end to end—from survey bookings to sealed quotes and live bidding.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button size="lg" className="rounded-xl" aria-label="Book Demo">
              Book Demo
            </Button>
            <Button size="lg" variant="outline" className="rounded-xl" aria-label="View Dashboard Mock">
              View Dashboard Mock
            </Button>
          </motion.div>

          {/* Live Auction Callout aligned with hero */}
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.2 }}
            className="mt-12 grid gap-6 md:grid-cols-2"
          >
            <LiveAuctionPreview />
            <Card className="rounded-2xl border-zinc-200/80 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Activity className="h-5 w-5" aria-hidden />
                  Why Auction OS
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-zinc-600 space-y-3">
                <p>
                  Purpose-built for enterprise disposal workflows: request surveys, collect sealed bids, run timed reverse auctions, and export tamper-evident audit reports.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Role-based access</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> SSO/SAML ready</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Region data residency</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Exportable audit trails</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section aria-label="Global brands & auctioneers" className="border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center text-xs uppercase tracking-wider text-zinc-500 mb-6">Trusted by global brands & auctioneers</div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            {["Acme", "Globex", "Umbrella", "Initech", "Soylent", "Stark"].map((n) => (
              <LogoBox key={n} name={n} />
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT HIGHLIGHTS */}
      <section id="product" className="bg-zinc-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Product highlights</h2>
            <p className="mt-2 text-zinc-600">Everything you need to run compliant, competitive auctions—no ops attachments.</p>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Feature icon={ClipboardCheck} title="Survey Booking" desc="Let vendors schedule site surveys with time slots and requester approvals." />
            <Feature icon={FileText} title="Sealed Quotes" desc="Collect sealed bids with strict deadlines and automated compliance checks." />
            <Feature icon={Gavel} title="Reverse Auction" desc="Time-bound, rule-driven live bidding with anti-sniping extensions." />
            <Feature icon={Layers3} title="Document Repository" desc="Centralize RFPs, photos, and compliance files with versioning." />
            <Feature icon={Activity} title="Audit Dashboard" desc="Full timeline of actions with exportable, tamper-evident logs." />
            <Feature icon={Box} title="White-Label" desc="Use your domain, branding, and email templates across entities." />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="solutions" className="bg-white border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">How it works</h2>
            <p className="mt-2 text-zinc-600">From creation to audit-ready exports in six simple steps.</p>
          </div>
          <div className="mt-8">
            <Tabs defaultValue="create" className="w-full">
              <TabsList aria-label="How it works steps" className="flex flex-wrap">
                <TabsTrigger value="create">Create Auction</TabsTrigger>
                <TabsTrigger value="invite">Invite Vendors</TabsTrigger>
                <TabsTrigger value="survey">Surveys</TabsTrigger>
                <TabsTrigger value="sealed">Sealed Bids</TabsTrigger>
                <TabsTrigger value="live">Live Reverse Auction</TabsTrigger>
                <TabsTrigger value="audit">Audit & Export</TabsTrigger>
              </TabsList>
              <div className="mt-4 grid gap-6 lg:grid-cols-2">
                <TabsContent value="create" className="space-y-4">
                  <Card className="rounded-2xl">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2"><FileText className="h-5 w-5" /> Create Auction</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-zinc-600">
                      Define scope, upload specs, set dates, and choose rules (sealed-only or sealed + reverse auction). Save as draft or publish.
                    </CardContent>
                  </Card>
                  <Card className="rounded-2xl">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2"><Building2 className="h-5 w-5" /> Entities & Branding</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-zinc-600">
                      Configure units, GST details, and white-label settings per business entity.
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="invite">
                  <Card className="rounded-2xl">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2"><Users className="h-5 w-5" /> Invite Vendors</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-zinc-600 space-y-3">
                      <p>Add pre-vetted vendors or paste emails. Configure role-based visibility and NDA acceptance. Track who accepted.</p>
                      <div className="flex gap-2 max-w-md">
                        <Input aria-label="Vendor email" placeholder="vendor@company.com" />
                        <Button aria-label="Send Invite">Send</Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="survey">
                  <Card className="rounded-2xl">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2"><ClipboardCheck className="h-5 w-5" /> Surveys</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-zinc-600">
                      Vendors request time slots; buyers approve or reschedule. Upload photos and notes into the auction folder automatically.
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="sealed">
                  <Card className="rounded-2xl">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2"><FileLock2 className="h-5 w-5" /> Sealed Bids</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-zinc-600">
                      Enforce cutoffs; bids stay encrypted until opening. Auto-validate GST, PAN, and compliance docs.
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="live">
                  <Card className="rounded-2xl">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2"><Gavel className="h-5 w-5" /> Live Reverse Auction</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-zinc-600">
                      Real-time ranking only, no names. Anti-sniping extensions, minimum decrement, and auction pause/resume controls.
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="audit">
                  <Card className="rounded-2xl">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2"><ShieldCheck className="h-5 w-5" /> Audit & Export</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-zinc-600">
                      Export signed reports with timestamps, IPs, and user actions. Hand off to auditors or internal compliance.
                    </CardContent>
                  </Card>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </section>

      {/* COMPLIANCE & SECURITY */}
      <section className="bg-zinc-50 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Compliance & Security</h2>
            <p className="mt-2 text-zinc-600">Built for teams in regulated industries and public sector organizations.</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant="secondary" className="rounded-full"><ShieldCheck className="mr-1 h-3.5 w-3.5" /> CPCB/EPR-ready</Badge>
            <Badge variant="secondary" className="rounded-full"><FileText className="mr-1 h-3.5 w-3.5" /> Audit Trails</Badge>
            <Badge variant="secondary" className="rounded-full"><LockKeyhole className="mr-1 h-3.5 w-3.5" /> Role-Based Access</Badge>
            <Badge variant="secondary" className="rounded-full"><Users className="mr-1 h-3.5 w-3.5" /> SSO / SAML</Badge>
            <Badge variant="secondary" className="rounded-full"><Globe2 className="mr-1 h-3.5 w-3.5" /> Data Residency</Badge>
          </div>
          <ul className="mt-6 grid gap-3 text-sm text-zinc-600 list-disc pl-5">
            <li>Encryption in transit and at rest; least-privilege architecture.</li>
            <li>Per-entity configuration for GST and document retention policies.</li>
            <li>Fine-grained approvals for survey, bid opening, and auction award.</li>
          </ul>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-white border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Pricing</h2>
            <p className="mt-2 text-zinc-600">Simple plans for teams of any size. Contact us for details.</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {["Starter", "Growth", "Enterprise"].map((tier, i) => (
              <Card key={tier} className={`rounded-2xl border-zinc-200/80 shadow-sm ${i===1 ? "ring-1 ring-zinc-200" : ""}`}>
                <CardHeader>
                  <CardTitle className="text-lg">{tier}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-zinc-600">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Unlimited auctions</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Sealed bids + reverse</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Audit exports</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> SSO (Growth+)</li>
                  </ul>
                  <Button className="w-full" aria-label={`Talk to Sales for ${tier}`}>Talk to Sales</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* RESOURCES / FOOTER */}
      <footer id="resources" className="border-t bg-zinc-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-zinc-900" aria-hidden />
                <span className="text-sm font-semibold">Osolver Auction OS</span>
              </div>
              <p className="text-sm text-zinc-600 max-w-xs">
                Software-only platform to run transparent, compliant auctions—no operations bundled.
              </p>
            </div>

            <div>
              <div className="text-sm font-semibold mb-3">Product</div>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li><a href="#product" className="hover:text-zinc-900">Features</a></li>
                <li><a href="#solutions" className="hover:text-zinc-900">How it works</a></li>
                <li><a href="#pricing" className="hover:text-zinc-900">Pricing</a></li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold mb-3">Resources</div>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li><a href="#" className="hover:text-zinc-900">Docs</a></li>
                <li><a href="#" className="hover:text-zinc-900">Security</a></li>
                <li><a href="#" className="hover:text-zinc-900">Status</a></li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold mb-3">Country</div>
              <select aria-label="Country selector" className="w-full rounded-xl border bg-white px-3 py-2 text-sm">
                <option>India</option>
                <option>United Arab Emirates</option>
                <option>Singapore</option>
                <option>United Kingdom</option>
              </select>
              <p className="mt-3 text-[12px] text-zinc-500">Data residency options available.</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t pt-6">
            <p className="text-xs text-zinc-500">© {new Date().getFullYear()} Osolver. All rights reserved.</p>
            <div className="flex items-center gap-4 text-xs text-zinc-600">
              <a href="#" className="hover:text-zinc-900">Privacy</a>
              <a href="#" className="hover:text-zinc-900">Terms</a>
              <a href="#" className="hover:text-zinc-900">GDPR</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
