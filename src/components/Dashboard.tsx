import React, { useEffect, useMemo, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { Car, Copy, DollarSign, Mail, Plus, Search, Trash2, UserRound, Wrench, AlertTriangle, CalendarDays } from "lucide-react"

const emptyRecord = {
  id: "",
  customerName: "",
  phone: "",
  email: "",
  status: "Lead",
  appointmentDate: new Date().toISOString().slice(0, 10),
  invoiceStatus: "Unpaid",
  vehicle: "",
  mileage: "",
  vin: "",
  listingLink: "",
  inspectionLocation: "",
  packageName: "Basic Used Car Check",
  travelFee: true,
  quotedPrice: "75",
  customerNotes: "",
  obd2Result: "",
  warningLights: "",
  majorFindings: "",
  redFlags: [],
  goodSigns: "",
  repairsLikelyNeeded: "",
  recommendation: "Proceed with caution",
  finalSummary: "",
  followUp: "",
}

const redFlagOptions = [
  "Check engine light or active codes",
  "Transmission concern",
  "Oil or fluid leak",
  "Rust or frame concern",
  "Suspension or steering issue",
  "Tire or brake concern",
  "Airbag/SRS light",
  "ABS or traction control light",
  "Seller story does not match vehicle condition",
]

const demoRecords = [
  {
    ...emptyRecord,
    id: "demo-1",
    customerName: "Maria Johnson",
    phone: "423-555-0198",
    email: "maria@example.com",
    status: "Inspected",
    invoiceStatus: "Paid",
    vehicle: "2017 Honda Accord",
    mileage: "128,450",
    inspectionLocation: "Chattanooga, TN",
    packageName: "Extended Review",
    quotedPrice: "125",
    obd2Result: "P0420 stored. No active misfire codes found during the scan.",
    warningLights: "Check engine light on.",
    majorFindings: "Catalyst efficiency code present. Minor oil seepage visible near valve cover area. Tires appear usable but should be measured before purchase.",
    redFlags: ["Check engine light or active codes", "Oil or fluid leak"],
    goodSigns: "Vehicle started smoothly. No overheating signs seen during the appointment.",
    repairsLikelyNeeded: "Customer should get an exhaust/catalyst repair estimate and ask seller for emissions history.",
    recommendation: "Negotiate price",
    finalSummary: "The vehicle may still be worth considering, but the check engine light and P0420 code should be priced into the deal.",
    followUp: "Ask seller for repair records and emissions documents.",
  },
]

export default function NoLemonDashboard() {
  const [records, setRecords] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("noLemonDashboardRecords") || "[]")
    } catch {
      return []
    }
  })
  const [activeId, setActiveId] = useState(records[0]?.id || "")
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("All customers")
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    localStorage.setItem("noLemonDashboardRecords", JSON.stringify(records))
  }, [records])

  const active = records.find((r: any) => r.id === activeId) || emptyRecord

  const filtered = useMemo(() => {
    return records.filter((r: any) => {
      const haystack = [r.customerName, r.phone, r.email, r.vehicle, r.vin, r.status, r.recommendation]
        .join(" ")
        .toLowerCase()
      const matchesSearch = haystack.includes(search.toLowerCase())
      const matchesStatus = statusFilter === "All customers" || r.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [records, search, statusFilter])

  const stats = useMemo(() => {
    const paid = records
      .filter((r: any) => r.invoiceStatus === "Paid")
      .reduce((sum: number, r: any) => sum + Number(r.quotedPrice || 0) + (r.travelFee ? 20 : 0), 0)
    return {
      customers: records.length,
      followUps: records.filter((r: any) => r.status === "Follow-up").length,
      reportsReady: records.filter((r: any) => r.finalSummary || r.majorFindings).length,
      paid,
    }
  }, [records])

  const setField = (field: string, value: any) => {
    if (!activeId) {
      const id = crypto.randomUUID()
      const newRecord = { ...emptyRecord, id, [field]: value }
      setRecords((prev: any) => [newRecord, ...prev])
      setActiveId(id)
      return
    }
    setRecords((prev: any) => prev.map((r: any) => (r.id === activeId ? { ...r, [field]: value } : r)))
  }

  const newCustomer = () => {
    const id = crypto.randomUUID()
    const record = { ...emptyRecord, id }
    setRecords((prev: any) => [record, ...prev])
    setActiveId(id)
    setCopied(false)
  }

  const duplicateCustomer = () => {
    if (!activeId) return
    const id = crypto.randomUUID()
    const copy = { ...active, id, customerName: `${active.customerName || "Customer"} Copy` }
    setRecords((prev: any) => [copy, ...prev])
    setActiveId(id)
  }

  const deleteCustomer = () => {
    if (!activeId) return
    const next = records.filter((r: any) => r.id !== activeId)
    setRecords(next)
    setActiveId(next[0]?.id || "")
  }

  const loadDemo = () => {
    setRecords(demoRecords)
    setActiveId(demoRecords[0].id)
  }

  const total = Number(active.quotedPrice || 0) + (active.travelFee ? 20 : 0)

  const emailSubject = `No Lemon Auto Check Summary - ${active.vehicle || "Vehicle Inspection"}`
  const emailBody = `Hello ${active.customerName || ""},\n\nThank you for choosing No Lemon Auto Check. Below is a clear summary of your used car inspection support appointment.\n\nCUSTOMER AND VEHICLE\nCustomer: ${active.customerName || "N/A"}\nVehicle: ${active.vehicle || "N/A"}\nMileage: ${active.mileage || "N/A"}\nVIN: ${active.vin || "N/A"}\nAppointment Date: ${active.appointmentDate || "N/A"}\nLocation: ${active.inspectionLocation || "N/A"}\n\nSERVICE AND PRICE\nPackage: ${active.packageName || "N/A"}\nTravel Fee: ${active.travelFee ? "\$20 travel fee included" : "No travel fee added"}\nTotal: \$${total || 0}\n\nSCAN TOOL / OBD2 RESULT\n${active.obd2Result || "No scan result entered."}\n\nWARNING LIGHTS REVIEWED\n${active.warningLights || "No warning lights entered."}\n\nMAJOR FINDINGS\n${active.majorFindings || "No major findings entered."}\n\nRED FLAGS\n${active.redFlags?.length ? active.redFlags.map((f: string) => `- ${f}`).join("\n") : "No red flags selected."}\n\nGOOD SIGNS\n${active.goodSigns || "No good signs entered."}\n\nREPAIRS OR FOLLOW-UP LIKELY NEEDED\n${active.repairsLikelyNeeded || "No repairs or follow-up entered."}\n\nRECOMMENDATION\n${active.recommendation || "No recommendation entered."}\n\nPLAIN-LANGUAGE SUMMARY\n${active.finalSummary || "No final summary entered."}\n\nNEXT STEPS\n${active.followUp || "No next steps entered."}\n\nImportant reminder: No Lemon Auto Check does not repair vehicles, replace parts, reset warning lights to hide issues, or guarantee that a vehicle will never have future problems. This service is inspection support and red-flag guidance only.\n\nThank you,\nNo Lemon Auto Check\n(423) 805-0154`

  const copyEmail = async () => {
    await navigator.clipboard.writeText(`Subject: ${emailSubject}\n\n${emailBody}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const mailto = `mailto:${encodeURIComponent(active.email || "")}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`

  const toggleRedFlag = (flag: string) => {
    const flags = active.redFlags || []
    const next = flags.includes(flag) ? flags.filter((f: string) => f !== flag) : [...flags, flag]
    setField("redFlags", next)
  }

  return (
    <div className="min-h-screen bg-[#fffaf0] text-slate-900">
      <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-[#0d1b34] text-[#ffb800] rounded-3xl p-4 shadow-lg">
              <Car size={42} />
            </div>
            <div>
              <p className="uppercase tracking-[0.25em] text-xs font-black text-slate-500">Customer tracker</p>
              <h1 className="text-3xl md:text-5xl font-black text-[#0d1b34]">No Lemon Auto Check Dashboard</h1>
              <p className="text-slate-600 text-lg">Manage customers, inspections, red flags, payments, and email reports.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={newCustomer} className="rounded-2xl bg-[#ffb800] text-black hover:bg-[#e6a700] font-black px-5 py-6">
              <Plus className="mr-2" size={18} /> New customer
            </Button>
            <Button onClick={loadDemo} variant="outline" className="rounded-2xl border-[#0d1b34] text-[#0d1b34] font-black px-5 py-6">
              Load demo
            </Button>
            <Button
              onClick={() => {
                setRecords([])
                setActiveId("")
              }}
              variant="outline"
              className="rounded-2xl font-black px-5 py-6"
            >
              Clear all
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <StatCard icon={<UserRound />} label="Customers" value={stats.customers} />
          <StatCard icon={<CalendarDays />} label="Open follow-ups" value={stats.followUps} />
          <StatCard icon={<Mail />} label="Reports ready" value={stats.reportsReady} />
          <StatCard icon={<DollarSign />} label="Paid" value={`\$${stats.paid}`} />
        </div>

        <div className="grid lg:grid-cols-[340px_1fr] gap-6">
          <Card className="rounded-3xl shadow-lg border-[#e4d5ad] bg-white overflow-hidden">
            <CardContent className="p-5 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-slate-400" size={20} />
                <Input className="pl-10 rounded-2xl" placeholder="Search customer" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <SelectTrigger className="rounded-2xl">
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full bg-transparent">
                  {["All customers", "Lead", "Scheduled", "Inspected", "Follow-up", "Paid"].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </SelectTrigger>

              <div className="space-y-3 max-h-[760px] overflow-y-auto pr-1">
                <div className="flex items-center justify-between">
                  <h2 className="font-black text-[#0d1b34] text-xl">Customers</h2>
                  <span className="text-sm text-slate-500">{filtered.length} records</span>
                </div>
                {filtered.length === 0 ? (
                  <div className="rounded-3xl border border-dashed p-8 text-center text-slate-500">No customer records yet.</div>
                ) : (
                  filtered.map((record: any) => (
                    <button
                      key={record.id}
                      onClick={() => {
                        setActiveId(record.id)
                        setCopied(false)
                      }}
                      className={`w-full text-left rounded-3xl border p-4 transition shadow-sm ${
                        activeId === record.id ? "border-[#ffb800] bg-[#fff8dc]" : "border-slate-200 hover:bg-slate-50 bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-black text-[#0d1b34] text-lg">{record.customerName || "Unnamed customer"}</p>
                          <p className="text-sm text-slate-600">{record.vehicle || "No vehicle entered"}</p>
                          <p className="text-xs text-slate-500 mt-1">{record.appointmentDate}</p>
                        </div>
                        <Badge className="bg-[#0d1b34] text-white">{record.status}</Badge>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Badge variant="outline">{record.packageName}</Badge>
                        <Badge className="bg-[#ffb800] text-black">${Number(record.quotedPrice || 0) + (record.travelFee ? 20 : 0)}</Badge>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="rounded-3xl shadow-lg border-[#e4d5ad] bg-white">
              <CardContent className="p-5 md:p-7 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <p className="uppercase tracking-[0.2em] text-xs font-black text-slate-500">Inspection workflow</p>
                    <h2 className="text-3xl font-black text-[#0d1b34]">Customer file</h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={duplicateCustomer} variant="outline" className="rounded-2xl font-black">
                      Duplicate
                    </Button>
                    <Button onClick={deleteCustomer} variant="outline" className="rounded-2xl text-red-600 border-red-200 hover:bg-red-50 font-black">
                      <Trash2 className="mr-2" size={18} />
                      Delete
                    </Button>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <Field label="Customer name" value={active.customerName} onChange={(v) => setField("customerName", v)} />
                  <Field label="Phone number" value={active.phone} onChange={(v) => setField("phone", v)} />
                  <Field label="Email" value={active.email} onChange={(v) => setField("email", v)} />
                  <SelectField label="Status" value={active.status} onChange={(v) => setField("status", v)} options={["Lead", "Scheduled", "Inspected", "Follow-up", "Paid"]} />
                  <Field label="Appointment date" type="date" value={active.appointmentDate} onChange={(v) => setField("appointmentDate", v)} />
                  <SelectField label="Invoice status" value={active.invoiceStatus} onChange={(v) => setField("invoiceStatus", v)} options={["Unpaid", "Partial", "Paid"]} />
                  <Field label="Vehicle year / make / model" value={active.vehicle} onChange={(v) => setField("vehicle", v)} />
                  <Field label="Mileage" value={active.mileage} onChange={(v) => setField("mileage", v)} />
                  <Field label="VIN" value={active.vin} onChange={(v) => setField("vin", v)} />
                  <Field label="Listing or seller link" value={active.listingLink} onChange={(v) => setField("listingLink", v)} />
                  <Field label="Inspection location" value={active.inspectionLocation} onChange={(v) => setField("inspectionLocation", v)} />
                  <SelectField
                    label="Service package"
                    value={active.packageName}
                    onChange={(v) => {
                      setField("packageName", v)
                      setField("quotedPrice", v === "Basic Used Car Check" ? "75" : "125")
                    }}
                    options={["Basic Used Car Check", "Extended Review"]}
                  />
                  <Field label="Quoted price" value={active.quotedPrice} onChange={(v) => setField("quotedPrice", v)} />
                  <label className="flex items-center gap-3 font-black mt-7 text-[#0d1b34]">
                    <input type="checkbox" checked={!!active.travelFee} onChange={(e) => setField("travelFee", e.target.checked)} className="h-5 w-5" />
                    $20 travel fee
                  </label>
                  <div className="rounded-3xl bg-[#0d1b34] text-white p-4">
                    <p className="text-sm text-white/70">Total quote</p>
                    <p className="text-3xl font-black">${total || 0}</p>
                  </div>
                </div>
                <label className="block space-y-1 font-black text-[#0d1b34]">
                  Customer notes
                  <Textarea className="rounded-2xl min-h-24" value={active.customerNotes} onChange={(e) => setField("customerNotes", e.target.value)} placeholder="What did the customer say they are worried about?" />
                </label>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-lg border-[#e4d5ad] bg-white">
              <CardContent className="p-5 md:p-7 space-y-5">
                <div className="flex items-center gap-3">
                  <Wrench className="text-[#0d1b34]" />
                  <h2 className="text-3xl font-black text-[#0d1b34]">Inspection findings</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <SelectField label="Overall recommendation" value={active.recommendation} onChange={(v) => setField("recommendation", v)} options={["Recommended", "Proceed with caution", "Negotiate price", "Not recommended", "Needs mechanic follow-up"]} />
                  <Field label="OBD2 result" value={active.obd2Result} onChange={(v) => setField("obd2Result", v)} />
                  <Area label="Warning lights reviewed" value={active.warningLights} onChange={(v) => setField("warningLights", v)} placeholder="Check engine, ABS, traction control, airbag/SRS, battery, oil..." />
                  <Area label="Major findings" value={active.majorFindings} onChange={(v) => setField("majorFindings", v)} placeholder="Main issues found during the appointment" />
                  <Area label="Repairs likely needed" value={active.repairsLikelyNeeded} onChange={(v) => setField("repairsLikelyNeeded", v)} placeholder="Repair estimate, mechanic inspection, seller records..." />
                  <Area label="Good signs" value={active.goodSigns} onChange={(v) => setField("goodSigns", v)} placeholder="Things that looked okay" />
                  <Area label="Final summary for customer" value={active.finalSummary} onChange={(v) => setField("finalSummary", v)} placeholder="Simple explanation the customer will understand" className="md:col-span-2" />
                  <Area label="Follow-up / next steps" value={active.followUp} onChange={(v) => setField("followUp", v)} placeholder="Questions to ask seller or next step" className="md:col-span-2" />
                </div>
                <div>
                  <p className="font-black text-[#0d1b34] mb-3 flex items-center gap-2">
                    <AlertTriangle size={18} /> Quick red flags
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {redFlagOptions.map((flag) => (
                      <button
                        key={flag}
                        onClick={() => toggleRedFlag(flag)}
                        className={`rounded-full px-4 py-2 text-sm font-black border transition ${
                          active.redFlags?.includes(flag) ? "bg-red-600 text-white border-red-600" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {flag}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl shadow-lg border-[#e4d5ad] bg-[#0d1b34] text-white">
              <CardContent className="p-5 md:p-7 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <p className="uppercase tracking-[0.2em] text-xs font-black text-white/60">Email report</p>
                    <h2 className="text-3xl font-black">Ready to send</h2>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button onClick={copyEmail} className="rounded-2xl bg-[#ffb800] text-black hover:bg-[#e6a700] font-black">
                      <Copy className="mr-2" size={18} />
                      {copied ? "Copied" : "Copy email"}
                    </Button>
                    <a href={mailto}>
                      <Button className="rounded-2xl bg-white text-[#0d1b34] hover:bg-slate-100 font-black">
                        <Mail className="mr-2" size={18} />
                        Open in email app
                      </Button>
                    </a>
                  </div>
                </div>
                <div className="rounded-3xl bg-black/30 p-5 overflow-x-auto">
                  <p className="font-black text-[#ffb800] mb-3">Subject: {emailSubject}</p>
                  <pre className="whitespace-pre-wrap text-sm md:text-base font-sans">{emailBody}</pre>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <Card className="rounded-3xl shadow-md border-[#e4d5ad] bg-white">
      <CardContent className="p-5 flex items-center gap-4">
        <div className="rounded-2xl bg-[#0d1b34] text-[#ffb800] p-3">{icon}</div>
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-slate-500">{label}</p>
          <p className="text-3xl font-black text-[#0d1b34]">{value}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
}) {
  return (
    <label className="space-y-1 font-black text-[#0d1b34] block">
      {label}
      <Input type={type} className="rounded-2xl" value={value || ""} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

function Area({
  label,
  value,
  onChange,
  placeholder,
  className = "",
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder: string
  className?: string
}) {
  return (
    <label className={`space-y-1 font-black text-[#0d1b34] block ${className}`}>
      {label}
      <Textarea className="rounded-2xl min-h-28" value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  )
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
}) {
  return (
    <label className="space-y-1 font-black text-[#0d1b34] block">
      {label}
      <select value={value || options[0]} onChange={(e) => onChange(e.target.value)} className="w-full h-10 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm">
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  )
}