"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, ClipboardCheck, History, Clock, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useFirestore } from "@/firebase/provider";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

export default function ServiceTicketsPage() {
  const { toast } = useToast();
  const db = useFirestore();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"new" | "history">("new");

  // Form states
  const [facility, setFacility] = useState("");
  const [serial, setSerial] = useState("");
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [contact, setContact] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;
    
    setLoading(true);
    
    const ticketData = {
      facilityName: facility,
      serialNumber: serial,
      title,
      description: desc,
      priority,
      contactEmail: contact,
      status: 'open',
      createdAt: serverTimestamp(),
    };

    addDoc(collection(db, 'service-tickets'), ticketData)
      .then(() => {
        setLoading(false);
        toast({
          title: "Ticket Submitted Successfully",
          description: "Your reference has been logged. A technician will contact you shortly.",
        });
        // Reset form
        setFacility("");
        setSerial("");
        setTitle("");
        setPriority("medium");
        setContact("");
        setDesc("");
      })
      .catch(async (error) => {
        setLoading(false);
        const permissionError = new FirestorePermissionError({
          path: 'service-tickets',
          operation: 'create',
          requestResourceData: ticketData,
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  };

  const mockTickets = [
    { id: "T-001", title: "MRI Cooling System Noise", status: "in-progress", date: "2023-10-24", serial: "X7000-A22" },
    { id: "T-002", title: "Biopsy Forceps Calibration", status: "resolved", date: "2023-10-20", serial: "FOR-921" },
    { id: "T-003", title: "Ventilator Battery Error", status: "closed", date: "2023-10-15", serial: "BFV-550" },
  ];

  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="space-y-4">
          <Badge className="bg-primary text-white border-none">Clinical Support</Badge>
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Service Tickets.</h1>
          <p className="text-lg text-muted-foreground">Manage your facility's maintenance and repair requests in one place.</p>
        </div>
        <div className="flex bg-muted p-1 rounded-2xl">
          <Button 
            variant={activeTab === "new" ? "default" : "ghost"} 
            className="rounded-xl px-6"
            onClick={() => setActiveTab("new")}
          >
            New Request
          </Button>
          <Button 
            variant={activeTab === "history" ? "default" : "ghost"} 
            className="rounded-xl px-6"
            onClick={() => setActiveTab("history")}
          >
            Track History
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {activeTab === "new" ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <Card className="shadow-2xl border-none rounded-[3rem]">
                <CardHeader className="p-8 md:p-12 pb-4">
                  <CardTitle className="text-2xl">Submit Maintenance Request</CardTitle>
                  <CardDescription>Provide detailed information for faster technician assignment.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 md:p-12 pt-0">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="facility">Facility Name</Label>
                        <Input 
                          id="facility" 
                          placeholder="City Medical Center" 
                          required 
                          className="h-12"
                          value={facility}
                          onChange={(e) => setFacility(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="serial">Equipment Serial Number</Label>
                        <Input 
                          id="serial" 
                          placeholder="e.g. CP-X7000-123" 
                          required 
                          className="h-12"
                          value={serial}
                          onChange={(e) => setSerial(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="title">Issue Summary</Label>
                      <Input 
                        id="title" 
                        placeholder="Brief title of the problem" 
                        required 
                        className="h-12"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Priority Level</Label>
                        <Select value={priority} onValueChange={setPriority}>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low - Routine Check</SelectItem>
                            <SelectItem value="medium">Medium - Operational Issue</SelectItem>
                            <SelectItem value="high">High - Critical Performance</SelectItem>
                            <SelectItem value="critical">Critical - Patient Safety/Downtime</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contact">Contact Email</Label>
                        <Input 
                          id="contact" 
                          type="email" 
                          placeholder="engineer@facility.org" 
                          required 
                          className="h-12"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="desc">Detailed Description</Label>
                      <Textarea 
                        id="desc" 
                        placeholder="Describe symptoms, error codes, and when it occurred..." 
                        className="min-h-[150px]" 
                        required 
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full h-14 bg-secondary text-white font-bold" disabled={loading}>
                      {loading ? (
                        <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Transmitting...</>
                      ) : (
                        <><ClipboardCheck className="mr-2 h-5 w-5" /> Submit Service Ticket</>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="bg-primary text-primary-foreground border-none rounded-[2.5rem] overflow-hidden">
                <CardContent className="p-8 space-y-6 relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  <Clock className="w-12 h-12 text-secondary" />
                  <h3 className="text-xl font-bold">Uptime Promise</h3>
                  <p className="text-sm opacity-80 leading-relaxed">
                    All high-priority clinical tickets are reviewed within 2 hours. Our field engineers typically arrive on-site within 24-48 business hours for registered AMC facilities.
                  </p>
                </CardContent>
              </Card>

              <div className="p-8 border-2 border-dashed rounded-[2.5rem] space-y-4">
                <AlertTriangle className="w-8 h-8 text-secondary" />
                <h4 className="font-bold text-primary">Emergency?</h4>
                <p className="text-xs text-muted-foreground">For immediate life-safety machinery failure, call our 24/7 technical hotline:</p>
                <div className="text-xl font-bold text-primary">+1 (555) 000-CLOCK</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom duration-500">
            {mockTickets.map((t) => (
              <Card key={t.id} className="border-border/50 hover:border-primary/30 transition-colors rounded-[2rem] overflow-hidden shadow-sm">
                <CardContent className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="flex gap-6 items-center">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                      t.status === 'resolved' ? 'bg-emerald-50 text-emerald-600' : 
                      t.status === 'in-progress' ? 'bg-amber-50 text-amber-600' : 'bg-muted text-muted-foreground'
                    }`}>
                      {t.status === 'resolved' ? <CheckCircle2 className="w-6 h-6" /> : <History className="w-6 h-6" />}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-muted-foreground">{t.id}</span>
                        <h4 className="font-bold text-primary">{t.title}</h4>
                      </div>
                      <p className="text-xs text-muted-foreground">Equipment: <span className="text-primary font-medium">{t.serial}</span> • Opened on {t.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <Badge variant="outline" className={`capitalize px-4 py-1 rounded-full ${
                      t.status === 'resolved' ? 'border-emerald-200 text-emerald-700 bg-emerald-50' : 
                      t.status === 'in-progress' ? 'border-amber-200 text-amber-700 bg-amber-50' : ''
                    }`}>
                      {t.status}
                    </Badge>
                    <Button variant="ghost" size="sm" className="ml-auto text-primary">View Details &rarr;</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
