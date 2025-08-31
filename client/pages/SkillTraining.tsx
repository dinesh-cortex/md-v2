import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  ClipboardList, 
  Play, 
  Users, 
  Stethoscope,
  FileText,
  Video,
  Award,
  Clock,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export default function SkillTraining() {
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
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Stethoscope className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Skill Training</h1>
                <p className="text-sm text-muted-foreground">Choose your training module</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              <ClipboardList className="h-3 w-3 mr-1" />
              Training Mode
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Select Your Training Module
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our comprehensive skill training modules designed to enhance your 
            practical healthcare abilities through interactive learning.
          </p>
        </div>

        {/* Training Modules Grid */}
        <div className="grid gap-8 max-w-5xl mx-auto">
          {/* Checklist Module */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/30">
            <div className="md:flex">
              <div className="md:w-2/3">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                      <ClipboardList className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Interactive Checklist</CardTitle>
                      <CardDescription>
                        Step-by-step procedure guidance with multimedia support
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      Create and follow comprehensive checklists for medical procedures. 
                      Generate custom checklists by uploading documents or specifying 
                      functional categories and target audiences.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">
                        <FileText className="h-3 w-3 mr-1" />
                        Document Upload
                      </Badge>
                      <Badge variant="secondary">
                        <Video className="h-3 w-3 mr-1" />
                        Video Guides
                      </Badge>
                      <Badge variant="secondary">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Step Tracking
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>15-45 min duration</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        <span>Certificate eligible</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </div>
              <div className="md:w-1/3 p-6 flex flex-col justify-center">
                <Link to="/skill-training/checklist">
                  <Button className="w-full group" size="lg">
                    Start Checklist
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>

          {/* Practice Module */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-accent/30">
            <div className="md:flex">
              <div className="md:w-2/3">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="bg-accent/10 text-accent p-3 rounded-lg">
                      <Play className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Hands-on Practice</CardTitle>
                      <CardDescription>
                        Interactive simulations for skill development
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      Engage in realistic practice scenarios designed to build muscle memory 
                      and confidence. Practice procedures in a safe, controlled environment 
                      with instant feedback.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">
                        <Play className="h-3 w-3 mr-1" />
                        Simulations
                      </Badge>
                      <Badge variant="secondary">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Real-time Feedback
                      </Badge>
                      <Badge variant="secondary">
                        <Award className="h-3 w-3 mr-1" />
                        Skill Assessment
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>30-60 min sessions</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        <span>Progress tracking</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </div>
              <div className="md:w-1/3 p-6 flex flex-col justify-center">
                <Link to="/skill-training/practice">
                  <Button variant="outline" className="w-full group border-accent text-accent hover:bg-accent hover:text-accent-foreground" size="lg">
                    Start Practice
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>

          {/* OSCE Module */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-warning/30">
            <div className="md:flex">
              <div className="md:w-2/3">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="bg-warning/10 text-warning p-3 rounded-lg">
                      <Users className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">OSCE Examination</CardTitle>
                      <CardDescription>
                        Objective Structured Clinical Examination
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      Take comprehensive practical examinations that test your clinical skills 
                      in standardized scenarios. Receive detailed performance feedback and 
                      areas for improvement.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">
                        <Users className="h-3 w-3 mr-1" />
                        Clinical Scenarios
                      </Badge>
                      <Badge variant="secondary">
                        <Award className="h-3 w-3 mr-1" />
                        Performance Metrics
                      </Badge>
                      <Badge variant="secondary">
                        <FileText className="h-3 w-3 mr-1" />
                        Detailed Reports
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>45-90 min exam</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        <span>Official certification</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </div>
              <div className="md:w-1/3 p-6 flex flex-col justify-center">
                <Link to="/skill-training/osce">
                  <Button variant="outline" className="w-full group border-warning text-warning hover:bg-warning hover:text-warning-foreground" size="lg">
                    Start OSCE
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>

        {/* Bottom Info */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            All modules include progress tracking, performance analytics, and continuing education credits.
          </p>
        </div>
      </main>
    </div>
  );
}
