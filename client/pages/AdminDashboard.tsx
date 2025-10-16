import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, User, signOut } from "firebase/auth";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
} from "firebase/firestore";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, LogOut, CheckCircle } from "lucide-react";

interface Complaint {
  id: string;
  ngoName: string;
  ngoEmail: string;
  complaintType: string;
  description: string;
  location: string;
  status: "new" | "reviewing" | "resolved";
  timestamp: Timestamp;
  priority: "low" | "medium" | "high";
}

export default function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        navigate("/ngo-auth");
        return;
      }
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (!user) return;

    let isMounted = true;
    const q = query(collection(db, "complaints"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!isMounted) return;
        const data: Complaint[] = [];
        snapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() } as Complaint);
        });
        setComplaints(data);
      },
      (error) => {
        if (!isMounted) return;
        console.error("Error fetching complaints:", error);
      },
    );

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [user]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-red-500";
      case "reviewing":
        return "bg-yellow-500";
      case "resolved":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-red-500 bg-red-100";
      case "medium":
        return "border-yellow-500 bg-yellow-100";
      case "low":
        return "border-green-500 bg-green-100";
      default:
        return "border-gray-500 bg-gray-100";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            {user && (
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{user.email}</span>
                <span className="text-xs text-muted-foreground">admin</span>
              </div>
            )}
          </div>
          <Button onClick={handleLogout} variant="outline" size="sm">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Live Complaints</h2>
            <p className="text-muted-foreground mb-6">
              {complaints.length} complaint{complaints.length !== 1 ? "s" : ""}{" "}
              total
            </p>
          </div>

          {complaints.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <AlertCircle className="w-12 h-12 text-muted-foreground mb-4" />
                <p className="text-lg text-muted-foreground">
                  No complaints received yet
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {complaints.map((complaint) => (
                <Card
                  key={complaint.id}
                  className={`border-l-4 ${getPriorityColor(complaint.priority)}`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <CardTitle className="text-lg">
                            {complaint.ngoName}
                          </CardTitle>
                          <Badge
                            className={`${getStatusColor(complaint.status)} text-white`}
                          >
                            {complaint.status}
                          </Badge>
                          <Badge variant="outline">{complaint.priority}</Badge>
                        </div>
                        <CardDescription className="mt-2">
                          {complaint.ngoEmail}
                        </CardDescription>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                        {complaint.timestamp instanceof Timestamp
                          ? complaint.timestamp.toDate().toLocaleString()
                          : new Date(complaint.timestamp).toLocaleString()}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-sm mb-1">Type</h4>
                      <p className="text-sm text-muted-foreground">
                        {complaint.complaintType}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-1">Location</h4>
                      <p className="text-sm text-muted-foreground">
                        {complaint.location}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-1">
                        Description
                      </h4>
                      <p className="text-sm text-foreground whitespace-pre-wrap">
                        {complaint.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
