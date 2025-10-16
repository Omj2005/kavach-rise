import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle } from "lucide-react";

interface FormData {
  ngoName: string;
  complaintType: string;
  description: string;
  location: string;
  priority: "low" | "medium" | "high";
}

export default function ComplaintsForm() {
  const [formData, setFormData] = useState<FormData>({
    ngoName: "",
    complaintType: "safety",
    description: "",
    location: "",
    priority: "medium",
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!auth.currentUser) {
      setMessage({ type: "error", text: "You must be logged in to submit a complaint" });
      return;
    }

    if (!formData.ngoName || !formData.description || !formData.location) {
      setMessage({ type: "error", text: "Please fill in all required fields" });
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, "complaints"), {
        ngoName: formData.ngoName,
        ngoEmail: auth.currentUser.email,
        complaintType: formData.complaintType,
        description: formData.description,
        location: formData.location,
        priority: formData.priority,
        status: "new",
        timestamp: Timestamp.now(),
      });

      setMessage({ type: "success", text: "Complaint submitted successfully! It will be reviewed shortly." });
      setFormData({
        ngoName: "",
        complaintType: "safety",
        description: "",
        location: "",
        priority: "medium",
      });
    } catch (error) {
      console.error("Error submitting complaint:", error);
      setMessage({ type: "error", text: "Failed to submit complaint. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Submit a Complaint</CardTitle>
        <CardDescription>
          Report safety concerns or incidents to our admin team
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {message && (
            <Alert className={message.type === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}>
              {message.type === "success" ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-600" />
              )}
              <AlertDescription className={message.type === "success" ? "text-green-800" : "text-red-800"}>
                {message.text}
              </AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="ngoName">NGO/Organization Name *</Label>
              <Input
                id="ngoName"
                name="ngoName"
                placeholder="Enter your organization name"
                value={formData.ngoName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="complaintType">Complaint Type *</Label>
              <Select value={formData.complaintType} onValueChange={(value) => handleSelectChange("complaintType", value)}>
                <SelectTrigger id="complaintType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="safety">Safety Concern</SelectItem>
                  <SelectItem value="fraud">Fraud Report</SelectItem>
                  <SelectItem value="abuse">Abuse Report</SelectItem>
                  <SelectItem value="harassment">Harassment</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location/Area *</Label>
              <Input
                id="location"
                name="location"
                placeholder="City, area, or district"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Priority Level *</Label>
              <Select value={formData.priority} onValueChange={(value) => handleSelectChange("priority", value as "low" | "medium" | "high")}>
                <SelectTrigger id="priority">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Please provide detailed information about the complaint..."
              value={formData.description}
              onChange={handleChange}
              rows={6}
              required
            />
          </div>

          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? "Submitting..." : "Submit Complaint"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
