import { useLocation, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  Stethoscope,
  CheckCircle,
  ChevronRight,
  Package,
  Clipboard,
  PlayCircle,
  FileCheck,
  Clock,
  Users,
  Eye
} from "lucide-react";

export default function ChecklistOutline() {
  const location = useLocation();
  const navigate = useNavigate();
  const { source, filename, functionalCategory, targetAudience } = location.state || {};

  // Sample checklist data based on input (serializable data only)
  const checklistData = {
    title: source === 'upload'
      ? `Checklist from ${filename}`
      : `${functionalCategory} Checklist`,
    description: source === 'upload'
      ? `Generated from uploaded document: ${filename}`
      : `Customized for ${targetAudience} - ${functionalCategory}`,
    sections: [
      {
        id: 'equipment',
        title: 'Equipment',
        iconName: 'Package',
        color: 'text-primary',
        bgColor: 'bg-primary/10',
        description: 'Required tools, instruments, and supplies',
        itemCount: source === 'upload' ? 12 : 8,
        estimatedTime: '5 min'
      },
      {
        id: 'pre-procedure',
        title: 'Pre-Procedure',
        iconName: 'Clipboard',
        color: 'text-accent',
        bgColor: 'bg-accent/10',
        description: 'Preparation steps and safety checks',
        itemCount: source === 'upload' ? 15 : 10,
        estimatedTime: '10 min'
      },
      {
        id: 'steps',
        title: 'Procedure Steps',
        iconName: 'PlayCircle',
        color: 'text-warning',
        bgColor: 'bg-warning/10',
        description: 'Main procedure execution steps',
        itemCount: source === 'upload' ? 25 : 18,
        estimatedTime: '20 min'
      },
      {
        id: 'post-procedure',
        title: 'Post-Procedure',
        iconName: 'FileCheck',
        color: 'text-success',
        bgColor: 'bg-success/10',
        description: 'Cleanup, documentation, and follow-up',
        itemCount: source === 'upload' ? 10 : 7,
        estimatedTime: '8 min'
      }
    ]
  };

  // Map to get the actual icon components for display
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Package': return Package;
      case 'Clipboard': return Clipboard;
      case 'PlayCircle': return PlayCircle;
      case 'FileCheck': return FileCheck;
      default: return Package;
    }
  };

  const totalItems = checklistData.sections.reduce((sum, section) => sum + section.itemCount, 0);
  const totalTime = checklistData.sections.reduce((sum, section) => 
    sum + parseInt(section.estimatedTime), 0);

  const handleGenerateChecklist = () => {
    navigate('/skill-training/checklist/editor', { 
      state: { 
        checklistData,
        source,
        filename,
        functionalCategory,
        targetAudience
      } 
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Link to="/skill-training/checklist">
                <Button variant="ghost" size="sm" className="mr-2">
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
              </Link>
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Stethoscope className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Checklist Outline</h1>
                <p className="text-sm text-muted-foreground">Review generated structure</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-accent/10 text-accent">
              <CheckCircle className="h-3 w-3 mr-1" />
              Step 2 of 2
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Checklist Info */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-2xl">{checklistData.title}</CardTitle>
                  <CardDescription className="text-base">
                    {checklistData.description}
                  </CardDescription>
                </div>
                <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Generated
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>~{totalTime} minutes total</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>{totalItems} checklist items</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>4 main sections</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sections Overview */}
          <div className="space-y-6 mb-8">
            <h2 className="text-xl font-semibold text-foreground">Checklist Sections</h2>
            
            <div className="grid gap-4">
              {checklistData.sections.map((section, index) => {
                const Icon = getIconComponent(section.iconName);
                return (
                  <Card key={section.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`${section.bgColor} ${section.color} p-3 rounded-lg`}>
                            <Icon className="h-6 w-6" />
                          </div>
                          <div className="space-y-1">
                            <h3 className="font-semibold text-lg">{section.title}</h3>
                            <p className="text-muted-foreground">{section.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span>{section.itemCount} items</span>
                              <Separator orientation="vertical" className="h-4" />
                              <span>~{section.estimatedTime}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-muted-foreground/50">
                            {String(index + 1).padStart(2, '0')}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Generation Info */}
          <Card className="bg-muted/30 border-dashed">
            <CardContent className="p-6">
              <div className="flex items-start space-x-3">
                <Eye className="h-5 w-5 text-primary mt-1" />
                <div className="space-y-2">
                  <h3 className="font-medium">What's Next?</h3>
                  <p className="text-muted-foreground">
                    Generate your complete checklist to access detailed content including:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• Step-by-step instructions with rich text formatting</li>
                    <li>• Relevant images and visual aids for each section</li>
                    <li>• Short instructional videos where applicable</li>
                    <li>• Interactive editing and regeneration tools</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-center mt-8 space-x-4">
            <Link to="/skill-training/checklist">
              <Button variant="outline">
                Create Different Checklist
              </Button>
            </Link>
            <Button onClick={handleGenerateChecklist} size="lg" className="min-w-[200px]">
              Generate Complete Checklist
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
