import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Brain, 
  GraduationCap, 
  Stethoscope,
  CheckCircle,
  Play,
  ClipboardList,
  ArrowRight,
  Users,
  TrendingUp
} from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Stethoscope className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">MedTrain Pro</h1>
                <p className="text-sm text-muted-foreground">Healthcare Training Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-success/10 text-success hover:bg-success/20">
                <CheckCircle className="h-3 w-3 mr-1" />
                Active Session
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Welcome to Your Training Dashboard
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose your learning path to enhance your healthcare skills and knowledge through 
            interactive training modules designed for medical professionals.
          </p>
        </div>

        {/* Main Options Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {/* Skill Training Card */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <GraduationCap className="h-8 w-8" />
              </div>
              <CardTitle className="text-2xl mb-2">Skill Training</CardTitle>
              <CardDescription className="text-base">
                Practice and master essential healthcare procedures through structured learning modules
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                  <ClipboardList className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">Checklist</div>
                    <div className="text-sm text-muted-foreground">Interactive procedure checklists</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                  <Play className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">Practice</div>
                    <div className="text-sm text-muted-foreground">Hands-on skill practice</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-medium">OSCE</div>
                    <div className="text-sm text-muted-foreground">Objective clinical examination</div>
                  </div>
                </div>
              </div>
              <Link to="/skill-training">
                <Button className="w-full mt-6 group" size="lg">
                  Start Skill Training
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Cognitive Course Card */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-accent/20">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto bg-accent/10 text-accent p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Brain className="h-8 w-8" />
              </div>
              <CardTitle className="text-2xl mb-2">Cognitive Course</CardTitle>
              <CardDescription className="text-base">
                Enhance your clinical reasoning and decision-making through advanced coursework
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                  <BookOpen className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-medium">Interactive Modules</div>
                    <div className="text-sm text-muted-foreground">Comprehensive learning units</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-medium">Progress Tracking</div>
                    <div className="text-sm text-muted-foreground">Monitor your advancement</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-medium">Assessments</div>
                    <div className="text-sm text-muted-foreground">Validate your knowledge</div>
                  </div>
                </div>
              </div>
              <Link to="/cognitive-course">
                <Button variant="outline" className="w-full mt-6 group border-accent text-accent hover:bg-accent hover:text-accent-foreground" size="lg">
                  Start Cognitive Course
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary mb-1">150+</div>
              <div className="text-sm text-muted-foreground">Training Modules</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-accent mb-1">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-success mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">Access Available</div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
