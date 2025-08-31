import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Brain, 
  Stethoscope,
  Construction,
  ArrowRight,
  BookOpen,
  TrendingUp,
  CheckCircle
} from "lucide-react";

export default function CognitiveCourse() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Link to="/">
                <Button variant="ghost" size="sm" className="mr-2">
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
              </Link>
              <div className="bg-accent text-accent-foreground p-2 rounded-lg">
                <Stethoscope className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Cognitive Course</h1>
                <p className="text-sm text-muted-foreground">Advanced clinical reasoning training</p>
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
              <Brain className="h-12 w-12" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Cognitive Course Coming Soon
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We're developing comprehensive cognitive training modules to enhance your 
              clinical reasoning, decision-making, and critical thinking skills in healthcare.
            </p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>What to Expect</CardTitle>
              <CardDescription>
                Features planned for the Cognitive Course module
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <BookOpen className="h-8 w-8 text-accent mx-auto mb-2" />
                  <h3 className="font-medium mb-1">Interactive Modules</h3>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive learning units
                  </p>
                </div>
                <div className="text-center p-4">
                  <TrendingUp className="h-8 w-8 text-accent mx-auto mb-2" />
                  <h3 className="font-medium mb-1">Progress Tracking</h3>
                  <p className="text-sm text-muted-foreground">
                    Monitor your advancement
                  </p>
                </div>
                <div className="text-center p-4">
                  <CheckCircle className="h-8 w-8 text-accent mx-auto mb-2" />
                  <h3 className="font-medium mb-1">Assessments</h3>
                  <p className="text-sm text-muted-foreground">
                    Validate your knowledge
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <p className="text-muted-foreground">
              In the meantime, explore our skill training modules:
            </p>
            <div className="flex justify-center space-x-4">
              <Link to="/skill-training">
                <Button variant="outline">
                  Try Skill Training
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/">
                <Button>
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
