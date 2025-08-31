import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Play, 
  Stethoscope,
  Construction,
  ArrowRight,
  Clock,
  Users,
  Target
} from "lucide-react";

export default function Practice() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Link to="/skill-training">
                <Button variant="ghost" size="sm" className="mr-2">
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
              </Link>
              <div className="bg-accent text-accent-foreground p-2 rounded-lg">
                <Stethoscope className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Hands-on Practice</h1>
                <p className="text-sm text-muted-foreground">Interactive skill simulations</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-warning/10 text-warning">
              <Construction className="h-3 w-3 mr-1" />
              Coming Soon
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8">
            <div className="bg-accent/10 text-accent p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
              <Play className="h-12 w-12" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Practice Module Coming Soon
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We're developing interactive simulations and hands-on practice scenarios 
              to help you build practical healthcare skills in a safe environment.
            </p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>What to Expect</CardTitle>
              <CardDescription>
                Features planned for the Practice module
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <Target className="h-8 w-8 text-accent mx-auto mb-2" />
                  <h3 className="font-medium mb-1">Interactive Simulations</h3>
                  <p className="text-sm text-muted-foreground">
                    Realistic practice scenarios
                  </p>
                </div>
                <div className="text-center p-4">
                  <Clock className="h-8 w-8 text-accent mx-auto mb-2" />
                  <h3 className="font-medium mb-1">Real-time Feedback</h3>
                  <p className="text-sm text-muted-foreground">
                    Instant performance guidance
                  </p>
                </div>
                <div className="text-center p-4">
                  <Users className="h-8 w-8 text-accent mx-auto mb-2" />
                  <h3 className="font-medium mb-1">Progress Tracking</h3>
                  <p className="text-sm text-muted-foreground">
                    Monitor skill development
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <p className="text-muted-foreground">
              In the meantime, explore our other training modules:
            </p>
            <div className="flex justify-center space-x-4">
              <Link to="/skill-training/checklist">
                <Button variant="outline">
                  Try Interactive Checklist
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/skill-training">
                <Button>
                  Back to Skill Training
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
