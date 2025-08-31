import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  ArrowLeft, 
  Stethoscope,
  Package,
  Clipboard,
  PlayCircle,
  FileCheck,
  RotateCcw,
  Edit3,
  Download,
  Share2,
  Play,
  Image,
  CheckSquare,
  Clock,
  AlertTriangle
} from "lucide-react";

export default function ChecklistEditor() {
  const location = useLocation();
  const { checklistData, source, filename, functionalCategory, targetAudience } = location.state || {};
  const [activeSection, setActiveSection] = useState('equipment');

  // Sample detailed content for each section
  const sectionContent = {
    equipment: {
      items: [
        {
          id: 1,
          text: "Sterile gloves (appropriate size)",
          type: "requirement",
          completed: false,
          hasImage: true,
          hasVideo: false
        },
        {
          id: 2,
          text: "Antiseptic solution (chlorhexidine or iodine)",
          type: "requirement",
          completed: false,
          hasImage: true,
          hasVideo: false
        },
        {
          id: 3,
          text: "Sterile gauze pads (4x4 and 2x2)",
          type: "requirement",
          completed: false,
          hasImage: true,
          hasVideo: false
        },
        {
          id: 4,
          text: "Medical tape or adhesive bandages",
          type: "requirement",
          completed: false,
          hasImage: false,
          hasVideo: false
        },
        {
          id: 5,
          text: "Disposal container for medical waste",
          type: "safety",
          completed: false,
          hasImage: false,
          hasVideo: true
        }
      ]
    },
    'pre-procedure': {
      items: [
        {
          id: 1,
          text: "Verify patient identity using two identifiers",
          type: "safety",
          completed: false,
          hasImage: false,
          hasVideo: true
        },
        {
          id: 2,
          text: "Explain procedure to patient and obtain consent",
          type: "communication",
          completed: false,
          hasImage: false,
          hasVideo: true
        },
        {
          id: 3,
          text: "Perform hand hygiene according to WHO guidelines",
          type: "safety",
          completed: false,
          hasImage: true,
          hasVideo: true
        },
        {
          id: 4,
          text: "Position patient appropriately for procedure",
          type: "preparation",
          completed: false,
          hasImage: true,
          hasVideo: false
        },
        {
          id: 5,
          text: "Ensure adequate lighting and workspace",
          type: "preparation",
          completed: false,
          hasImage: false,
          hasVideo: false
        }
      ]
    },
    steps: {
      items: [
        {
          id: 1,
          text: "Don sterile gloves using proper technique",
          type: "procedure",
          completed: false,
          hasImage: true,
          hasVideo: true
        },
        {
          id: 2,
          text: "Clean the area with antiseptic in circular motion",
          type: "procedure",
          completed: false,
          hasImage: true,
          hasVideo: true
        },
        {
          id: 3,
          text: "Allow antiseptic to dry for minimum 30 seconds",
          type: "timing",
          completed: false,
          hasImage: false,
          hasVideo: false
        },
        {
          id: 4,
          text: "Apply sterile dressing using aseptic technique",
          type: "procedure",
          completed: false,
          hasImage: true,
          hasVideo: true
        },
        {
          id: 5,
          text: "Secure dressing with appropriate tape or bandage",
          type: "procedure",
          completed: false,
          hasImage: true,
          hasVideo: false
        }
      ]
    },
    'post-procedure': {
      items: [
        {
          id: 1,
          text: "Remove gloves and dispose in medical waste",
          type: "cleanup",
          completed: false,
          hasImage: false,
          hasVideo: true
        },
        {
          id: 2,
          text: "Perform hand hygiene again",
          type: "safety",
          completed: false,
          hasImage: false,
          hasVideo: false
        },
        {
          id: 3,
          text: "Document procedure in patient record",
          type: "documentation",
          completed: false,
          hasImage: true,
          hasVideo: false
        },
        {
          id: 4,
          text: "Provide patient instructions for care",
          type: "communication",
          completed: false,
          hasImage: false,
          hasVideo: false
        },
        {
          id: 5,
          text: "Schedule follow-up if required",
          type: "follow-up",
          completed: false,
          hasImage: false,
          hasVideo: false
        }
      ]
    }
  };

  // Map icon names to components
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Package': return Package;
      case 'Clipboard': return Clipboard;
      case 'PlayCircle': return PlayCircle;
      case 'FileCheck': return FileCheck;
      default: return Package;
    }
  };

  // Use sections from checklistData if available, otherwise use defaults
  const sections = checklistData?.sections || [
    { id: 'equipment', title: 'Equipment', iconName: 'Package', color: 'text-primary', bgColor: 'bg-primary/10' },
    { id: 'pre-procedure', title: 'Pre-Procedure', iconName: 'Clipboard', color: 'text-accent', bgColor: 'bg-accent/10' },
    { id: 'steps', title: 'Procedure Steps', iconName: 'PlayCircle', color: 'text-warning', bgColor: 'bg-warning/10' },
    { id: 'post-procedure', title: 'Post-Procedure', iconName: 'FileCheck', color: 'text-success', bgColor: 'bg-success/10' }
  ];

  const toggleItemCompletion = (itemId: number) => {
    // Toggle completion state
    const currentSection = sectionContent[activeSection as keyof typeof sectionContent];
    const item = currentSection.items.find(item => item.id === itemId);
    if (item) {
      item.completed = !item.completed;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'safety': return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'timing': return <Clock className="h-4 w-4 text-warning" />;
      default: return <CheckSquare className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'safety': return 'bg-destructive/10 text-destructive';
      case 'timing': return 'bg-warning/10 text-warning';
      case 'communication': return 'bg-blue-500/10 text-blue-500';
      case 'documentation': return 'bg-purple-500/10 text-purple-500';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const currentSection = sectionContent[activeSection as keyof typeof sectionContent];
  const currentSectionInfo = sections.find(s => s.id === activeSection);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card flex-shrink-0">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Link to="/skill-training/checklist/outline">
                <Button variant="ghost" size="sm" className="mr-2">
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
              </Link>
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Stethoscope className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">
                  {checklistData?.title || 'Interactive Checklist'}
                </h1>
                <p className="text-sm text-muted-foreground">Doc editor mode</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-1" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex">
        {/* Left Sidebar - Navigation */}
        <div className="w-64 border-r border-border bg-muted/30 flex-shrink-0">
          <div className="p-4">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-4">
              Sections
            </h3>
            <div className="space-y-2">
              {sections.map((section) => {
                const Icon = getIconComponent(section.iconName);
                const isActive = activeSection === section.id;
                const sectionItems = sectionContent[section.id as keyof typeof sectionContent].items;
                const completedItems = sectionItems.filter(item => item.completed).length;
                
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-primary text-primary-foreground' 
                        : 'hover:bg-muted'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="h-5 w-5" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{section.title}</div>
                        <div className="text-xs opacity-75">
                          {completedItems}/{sectionItems.length} complete
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Center Content Area */}
        <div className="flex-1 flex flex-col">
          <ScrollArea className="flex-1">
            <div className="p-8">
              {/* Section Header */}
              <div className="mb-8">
                <div className="flex items-center space-x-3 mb-4">
                  {currentSectionInfo && (
                    <div className={`${currentSectionInfo.bgColor} ${currentSectionInfo.color} p-2 rounded-lg`}>
                      {(() => {
                        const Icon = getIconComponent(currentSectionInfo.iconName);
                        return <Icon className="h-6 w-6" />;
                      })()}
                    </div>
                  )}
                  <div>
                    <h2 className="text-2xl font-bold">{currentSectionInfo?.title}</h2>
                    <p className="text-muted-foreground">
                      {currentSection.items.length} items in this section
                    </p>
                  </div>
                </div>
              </div>

              {/* Checklist Items */}
              <div className="space-y-4">
                {currentSection.items.map((item, index) => (
                  <Card 
                    key={item.id} 
                    className={`transition-all ${item.completed ? 'bg-success/5 border-success/20' : ''}`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <button
                          onClick={() => toggleItemCompletion(item.id)}
                          className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                            item.completed
                              ? 'bg-success border-success text-success-foreground'
                              : 'border-muted-foreground hover:border-primary'
                          }`}
                        >
                          {item.completed && <CheckSquare className="h-3 w-3" />}
                        </button>
                        
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="text-muted-foreground font-medium">
                                  {String(index + 1).padStart(2, '0')}.
                                </span>
                                {getTypeIcon(item.type)}
                                <Badge 
                                  variant="secondary" 
                                  className={`text-xs ${getTypeBadgeColor(item.type)}`}
                                >
                                  {item.type}
                                </Badge>
                              </div>
                              <p className={`text-lg ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                                {item.text}
                              </p>
                            </div>
                          </div>

                          {/* Media attachments */}
                          {(item.hasImage || item.hasVideo) && (
                            <div className="flex space-x-2">
                              {item.hasImage && (
                                <Card className="p-3 bg-muted/50">
                                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                    <Image className="h-4 w-4" />
                                    <span>Visual Guide</span>
                                  </div>
                                </Card>
                              )}
                              {item.hasVideo && (
                                <Card className="p-3 bg-muted/50">
                                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                    <Play className="h-4 w-4" />
                                    <span>Video Demo</span>
                                  </div>
                                </Card>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Right Sidebar - Editing Tools */}
        <div className="w-20 border-l border-border bg-muted/30 flex-shrink-0">
          <div className="p-4 space-y-4">
            <div className="text-center">
              <Button variant="ghost" size="sm" className="w-full flex-col h-auto p-2">
                <Edit3 className="h-5 w-5 mb-1" />
                <span className="text-xs">Edit</span>
              </Button>
            </div>
            <div className="text-center">
              <Button variant="ghost" size="sm" className="w-full flex-col h-auto p-2">
                <RotateCcw className="h-5 w-5 mb-1" />
                <span className="text-xs">Regen</span>
              </Button>
            </div>
            <Separator />
            <div className="text-center">
              <Button variant="ghost" size="sm" className="w-full flex-col h-auto p-2">
                <Image className="h-5 w-5 mb-1" />
                <span className="text-xs">Image</span>
              </Button>
            </div>
            <div className="text-center">
              <Button variant="ghost" size="sm" className="w-full flex-col h-auto p-2">
                <Play className="h-5 w-5 mb-1" />
                <span className="text-xs">Video</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
