import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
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
  AlertTriangle,
  Users,
  Target,
  Loader2
} from "lucide-react";

export default function ChecklistEditor() {
  const location = useLocation();
  const { checklistData, source, filename, functionalCategory, targetAudience } = location.state || {};
  const [activeSection, setActiveSection] = useState('equipment');
  const [completedItems, setCompletedItems] = useState<{[key: string]: boolean}>({});
  const [isRegenerating, setIsRegenerating] = useState(false);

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

  // Use sections from checklistData
  const sections = checklistData?.sections || [];

  // Generate enhanced checklist items with realistic details
  const getEnhancedItems = (sectionItems: string[], sectionId: string) => {
    return sectionItems.map((text, index) => ({
      id: `${sectionId}-${index}`,
      text,
      type: getItemType(text, sectionId),
      completed: completedItems[`${sectionId}-${index}`] || false,
      hasImage: shouldHaveImage(text),
      hasVideo: shouldHaveVideo(text),
      notes: getItemNotes(text),
      estimatedTime: getItemTime(text, sectionId)
    }));
  };

  const getItemType = (text: string, sectionId: string) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('safety') || lowerText.includes('verify') || lowerText.includes('check')) return 'safety';
    if (lowerText.includes('time') || lowerText.includes('min') || lowerText.includes('monitor')) return 'timing';
    if (lowerText.includes('document') || lowerText.includes('record') || lowerText.includes('chart')) return 'documentation';
    if (lowerText.includes('patient') || lowerText.includes('explain') || lowerText.includes('inform')) return 'communication';
    if (lowerText.includes('sterile') || lowerText.includes('clean') || lowerText.includes('hygiene')) return 'infection-control';
    return 'procedure';
  };

  const shouldHaveImage = (text: string) => {
    const imageKeywords = ['position', 'dressing', 'equipment', 'incision', 'site', 'anatomy', 'technique'];
    return imageKeywords.some(keyword => text.toLowerCase().includes(keyword));
  };

  const shouldHaveVideo = (text: string) => {
    const videoKeywords = ['procedure', 'technique', 'hand hygiene', 'sterile', 'demonstration'];
    return videoKeywords.some(keyword => text.toLowerCase().includes(keyword));
  };

  const getItemNotes = (text: string) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('sterile')) return 'Maintain sterile technique throughout';
    if (lowerText.includes('patient')) return 'Ensure patient comfort and understanding';
    if (lowerText.includes('document')) return 'Complete documentation immediately';
    if (lowerText.includes('monitor')) return 'Continue monitoring as per protocol';
    return '';
  };

  const getItemTime = (text: string, sectionId: string) => {
    const lowerText = text.toLowerCase();
    if (sectionId === 'equipment') return '1-2 min';
    if (lowerText.includes('assess') || lowerText.includes('verify')) return '2-3 min';
    if (lowerText.includes('document') || lowerText.includes('explain')) return '3-5 min';
    if (lowerText.includes('procedure') || lowerText.includes('perform')) return '5-10 min';
    return '2-3 min';
  };

  const toggleItemCompletion = (itemId: string) => {
    setCompletedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'safety': return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'timing': return <Clock className="h-4 w-4 text-warning" />;
      case 'communication': return <Users className="h-4 w-4 text-blue-500" />;
      case 'documentation': return <FileCheck className="h-4 w-4 text-purple-500" />;
      case 'infection-control': return <Target className="h-4 w-4 text-green-500" />;
      default: return <CheckSquare className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'safety': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'timing': return 'bg-warning/10 text-warning border-warning/20';
      case 'communication': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'documentation': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'infection-control': return 'bg-green-500/10 text-green-500 border-green-500/20';
      default: return 'bg-muted text-muted-foreground border-muted-foreground/20';
    }
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    // Simulate regeneration
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsRegenerating(false);
  };

  const currentSectionData = sections.find((s: any) => s.id === activeSection);
  const currentItems = currentSectionData ? getEnhancedItems(currentSectionData.items, activeSection) : [];
  
  // Calculate progress
  const totalItemsInSection = currentItems.length;
  const completedItemsInSection = currentItems.filter(item => item.completed).length;
  const sectionProgress = totalItemsInSection > 0 ? (completedItemsInSection / totalItemsInSection) * 100 : 0;

  const overallProgress = sections.length > 0 
    ? sections.reduce((acc: number, section: any) => {
        const sectionItems = getEnhancedItems(section.items, section.id);
        const completed = sectionItems.filter(item => item.completed).length;
        return acc + (completed / sectionItems.length);
      }, 0) / sections.length * 100
    : 0;

  if (!checklistData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Stethoscope className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">No checklist data found</h2>
          <p className="text-muted-foreground mb-4">Please go back and generate a checklist first.</p>
          <Link to="/skill-training/checklist">
            <Button>Create Checklist</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card flex-shrink-0">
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
                <h1 className="text-xl font-semibold text-foreground">
                  {checklistData.title}
                </h1>
                <p className="text-sm text-muted-foreground">Interactive checklist editor</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                {Math.round(overallProgress)}% Complete
              </Badge>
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
            <div className="mb-4">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-2">
                Overall Progress
              </h3>
              <Progress value={overallProgress} className="w-full" />
              <p className="text-xs text-muted-foreground mt-1">
                {Math.round(overallProgress)}% of checklist completed
              </p>
            </div>
            
            <Separator className="my-4" />
            
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-4">
              Sections
            </h3>
            <div className="space-y-2">
              {sections.map((section: any) => {
                const Icon = getIconComponent(section.iconName);
                const isActive = activeSection === section.id;
                const sectionItems = getEnhancedItems(section.items, section.id);
                const completedCount = sectionItems.filter(item => item.completed).length;
                const sectionPercentage = sectionItems.length > 0 
                  ? Math.round((completedCount / sectionItems.length) * 100) 
                  : 0;
                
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
                          {completedCount}/{sectionItems.length} ({sectionPercentage}%)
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
                  {currentSectionData && (
                    <div className={`${currentSectionData.bgColor} ${currentSectionData.color} p-2 rounded-lg`}>
                      {(() => {
                        const Icon = getIconComponent(currentSectionData.iconName);
                        return <Icon className="h-6 w-6" />;
                      })()}
                    </div>
                  )}
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold">{currentSectionData?.title}</h2>
                    <p className="text-muted-foreground">
                      {currentSectionData?.description}
                    </p>
                  </div>
                  {isRegenerating && (
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-sm">Regenerating...</span>
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Section Progress</span>
                    <span className="font-medium">{Math.round(sectionProgress)}%</span>
                  </div>
                  <Progress value={sectionProgress} className="w-full" />
                </div>
              </div>

              {/* Checklist Items */}
              <div className="space-y-4">
                {currentItems.map((item, index) => (
                  <Card 
                    key={item.id} 
                    className={`transition-all ${item.completed ? 'bg-success/5 border-success/20' : 'hover:shadow-sm'}`}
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
                                  variant="outline" 
                                  className={`text-xs ${getTypeBadgeColor(item.type)}`}
                                >
                                  {item.type.replace('-', ' ')}
                                </Badge>
                                <Badge variant="secondary" className="text-xs">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {item.estimatedTime}
                                </Badge>
                              </div>
                              <p className={`text-lg ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                                {item.text}
                              </p>
                              {item.notes && (
                                <p className="text-sm text-muted-foreground mt-2 italic">
                                  💡 {item.notes}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Media attachments */}
                          {(item.hasImage || item.hasVideo) && (
                            <div className="flex space-x-2">
                              {item.hasImage && (
                                <Card className="p-3 bg-muted/50 hover:bg-muted cursor-pointer transition-colors">
                                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                    <Image className="h-4 w-4" />
                                    <span>Visual Guide</span>
                                  </div>
                                </Card>
                              )}
                              {item.hasVideo && (
                                <Card className="p-3 bg-muted/50 hover:bg-muted cursor-pointer transition-colors">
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
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full flex-col h-auto p-2"
                onClick={handleRegenerate}
                disabled={isRegenerating}
              >
                <RotateCcw className={`h-5 w-5 mb-1 ${isRegenerating ? 'animate-spin' : ''}`} />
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
