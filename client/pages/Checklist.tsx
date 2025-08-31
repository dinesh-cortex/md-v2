import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, 
  Upload, 
  FileText, 
  Stethoscope,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Users,
  Target,
  Package,
  Clipboard,
  PlayCircle,
  FileCheck,
  Clock,
  Eye,
  Loader2
} from "lucide-react";

export default function Checklist() {
  const navigate = useNavigate();
  const [inputMethod, setInputMethod] = useState<'upload' | 'manual' | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [functionalCategory, setFunctionalCategory] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [checklistData, setChecklistData] = useState<any>(null);

  // Real-time generation as user types
  useEffect(() => {
    if ((inputMethod === 'manual' && functionalCategory.trim() && targetAudience.trim()) || 
        (inputMethod === 'upload' && file)) {
      generateOutline();
    } else {
      setChecklistData(null);
    }
  }, [functionalCategory, targetAudience, file, inputMethod]);

  const generateOutline = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);

    // Simulate real-time generation with progress
    const progressInterval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    clearInterval(progressInterval);
    setGenerationProgress(100);

    // Generate realistic checklist based on input
    const generatedData = generateRealisticChecklist();
    setChecklistData(generatedData);
    setIsGenerating(false);
  };

  const generateRealisticChecklist = () => {
    const isUpload = inputMethod === 'upload';
    const category = functionalCategory.toLowerCase();
    
    // Generate context-aware content
    let title, description, sections;
    
    if (isUpload) {
      title = `Checklist from ${file?.name}`;
      description = `Generated from uploaded document: ${file?.name}`;
    } else {
      title = `${functionalCategory} Procedure Checklist`;
      description = `Customized for ${targetAudience} - ${functionalCategory}`;
    }

    // Generate realistic sections based on input
    if (category.includes('surgery') || category.includes('surgical')) {
      sections = generateSurgicalSections();
    } else if (category.includes('emergency') || category.includes('trauma')) {
      sections = generateEmergencySections();
    } else if (category.includes('wound') || category.includes('dressing')) {
      sections = generateWoundCareSections();
    } else {
      sections = generateGeneralSections();
    }

    return { title, description, sections };
  };

  const generateSurgicalSections = () => [
    {
      id: 'equipment',
      title: 'Equipment',
      iconName: 'Package',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      description: 'Required tools & supplies',
      items: [
        'Sterile surgical gowns and gloves',
        'Scalpel and surgical blades',
        'Hemostats and forceps',
        'Surgical sutures and needles',
        'Electrocautery device',
        'Surgical sponges and gauze'
      ],
      estimatedTime: '10 min'
    },
    {
      id: 'pre-procedure',
      title: 'Pre-Procedure',
      iconName: 'Clipboard',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      description: 'Safety checks & preparation',
      items: [
        'Verify patient identity and surgical site',
        'Confirm informed consent',
        'Complete surgical safety checklist',
        'Administer prophylactic antibiotics',
        'Position patient appropriately',
        'Prepare and drape surgical site'
      ],
      estimatedTime: '20 min'
    },
    {
      id: 'steps',
      title: 'Steps',
      iconName: 'PlayCircle',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      description: 'Main procedure execution',
      items: [
        'Make initial incision',
        'Achieve hemostasis',
        'Identify anatomical landmarks',
        'Perform primary procedure',
        'Irrigate surgical site',
        'Close in layers'
      ],
      estimatedTime: '45 min'
    },
    {
      id: 'post-procedure',
      title: 'Post-Procedure',
      iconName: 'FileCheck',
      color: 'text-success',
      bgColor: 'bg-success/10',
      description: 'Cleanup & documentation',
      items: [
        'Apply sterile dressing',
        'Monitor vital signs',
        'Document procedure details',
        'Post-operative orders',
        'Patient recovery instructions'
      ],
      estimatedTime: '15 min'
    }
  ];

  const generateEmergencySections = () => [
    {
      id: 'equipment',
      title: 'Equipment',
      iconName: 'Package',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      description: 'Emergency & resuscitation tools',
      items: [
        'Defibrillator/AED',
        'Bag-valve mask',
        'Oxygen delivery systems',
        'IV access supplies',
        'Emergency medications',
        'Cardiac monitor'
      ],
      estimatedTime: '3 min'
    },
    {
      id: 'pre-procedure',
      title: 'Pre-Procedure',
      iconName: 'Clipboard',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      description: 'Rapid assessment & setup',
      items: [
        'Primary survey (ABCDE)',
        'Obtain vital signs',
        'Establish IV access',
        'Connect monitoring equipment',
        'Assess neurological status',
        'Identify immediate threats'
      ],
      estimatedTime: '5 min'
    },
    {
      id: 'steps',
      title: 'Steps',
      iconName: 'PlayCircle',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      description: 'Life-saving interventions',
      items: [
        'Address airway compromise',
        'Provide respiratory support',
        'Manage circulatory issues',
        'Control bleeding',
        'Administer emergency medications',
        'Prepare for transfer if needed'
      ],
      estimatedTime: '20 min'
    },
    {
      id: 'post-procedure',
      title: 'Post-Procedure',
      iconName: 'FileCheck',
      color: 'text-success',
      bgColor: 'bg-success/10',
      description: 'Stabilization & transfer',
      items: [
        'Continuous monitoring',
        'Document interventions',
        'Prepare transfer report',
        'Family communication',
        'Follow-up care plan'
      ],
      estimatedTime: '10 min'
    }
  ];

  const generateWoundCareSections = () => [
    {
      id: 'equipment',
      title: 'Equipment',
      iconName: 'Package',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      description: 'Sterile supplies & dressings',
      items: [
        'Sterile gloves',
        'Normal saline solution',
        'Sterile gauze pads',
        'Medical tape',
        'Antiseptic solution',
        'Appropriate dressings'
      ],
      estimatedTime: '5 min'
    },
    {
      id: 'pre-procedure',
      title: 'Pre-Procedure',
      iconName: 'Clipboard',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      description: 'Assessment & patient prep',
      items: [
        'Assess wound size and depth',
        'Evaluate wound drainage',
        'Check for signs of infection',
        'Pain assessment',
        'Position patient comfortably',
        'Explain procedure to patient'
      ],
      estimatedTime: '8 min'
    },
    {
      id: 'steps',
      title: 'Steps',
      iconName: 'PlayCircle',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      description: 'Wound cleaning & dressing',
      items: [
        'Perform hand hygiene',
        'Remove old dressing carefully',
        'Clean wound with saline',
        'Pat dry surrounding skin',
        'Apply appropriate dressing',
        'Secure with medical tape'
      ],
      estimatedTime: '15 min'
    },
    {
      id: 'post-procedure',
      title: 'Post-Procedure',
      iconName: 'FileCheck',
      color: 'text-success',
      bgColor: 'bg-success/10',
      description: 'Documentation & follow-up',
      items: [
        'Document wound appearance',
        'Record dressing change',
        'Patient education',
        'Schedule next dressing change',
        'Signs to watch for'
      ],
      estimatedTime: '7 min'
    }
  ];

  const generateGeneralSections = () => [
    {
      id: 'equipment',
      title: 'Equipment',
      iconName: 'Package',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      description: 'Essential tools & supplies',
      items: [
        'Personal protective equipment',
        'Sterile supplies as needed',
        'Monitoring equipment',
        'Documentation materials',
        'Emergency supplies',
        'Communication devices'
      ],
      estimatedTime: '5 min'
    },
    {
      id: 'pre-procedure',
      title: 'Pre-Procedure',
      iconName: 'Clipboard',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      description: 'Safety checks & preparation',
      items: [
        'Verify patient identity',
        'Obtain informed consent',
        'Perform hand hygiene',
        'Position patient appropriately',
        'Ensure privacy and comfort',
        'Gather necessary supplies'
      ],
      estimatedTime: '10 min'
    },
    {
      id: 'steps',
      title: 'Steps',
      iconName: 'PlayCircle',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      description: 'Core procedure execution',
      items: [
        'Follow established protocol',
        'Monitor patient response',
        'Maintain sterile technique',
        'Document key findings',
        'Communicate with team',
        'Ensure patient safety'
      ],
      estimatedTime: '25 min'
    },
    {
      id: 'post-procedure',
      title: 'Post-Procedure',
      iconName: 'FileCheck',
      color: 'text-success',
      bgColor: 'bg-success/10',
      description: 'Cleanup & documentation',
      items: [
        'Clean up work area',
        'Complete documentation',
        'Provide patient instructions',
        'Schedule follow-up if needed',
        'Ensure proper disposal'
      ],
      estimatedTime: '10 min'
    }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleViewFullChecklist = () => {
    navigate('/skill-training/checklist/editor', { 
      state: { 
        checklistData,
        source: inputMethod,
        filename: file?.name,
        functionalCategory,
        targetAudience
      } 
    });
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Package': return Package;
      case 'Clipboard': return Clipboard;
      case 'PlayCircle': return PlayCircle;
      case 'FileCheck': return FileCheck;
      default: return Package;
    }
  };

  const canGenerate = () => {
    if (inputMethod === 'upload') return file !== null;
    if (inputMethod === 'manual') return functionalCategory.trim() !== '' && targetAudience.trim() !== '';
    return false;
  };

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
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Stethoscope className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Create Checklist</h1>
                <p className="text-sm text-muted-foreground">
                  {checklistData ? 'Generated checklist ready' : 'Enter details to generate checklist'}
                </p>
              </div>
            </div>
            <Badge variant="secondary" className={checklistData ? "bg-success/10 text-success" : "bg-primary/10 text-primary"}>
              {checklistData ? (
                <>
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Ready
                </>
              ) : (
                <>
                  <FileText className="h-3 w-3 mr-1" />
                  Input Required
                </>
              )}
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Input */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Generate Your Checklist
              </h2>
              <p className="text-muted-foreground">
                Choose your input method and see the checklist generate in real-time.
              </p>
            </div>

            {/* Input Method Selection */}
            {!inputMethod && (
              <div className="grid gap-4">
                <Card 
                  className="cursor-pointer hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/30"
                  onClick={() => setInputMethod('upload')}
                >
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-12 h-12 flex items-center justify-center mb-3">
                      <Upload className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">Upload Document</CardTitle>
                    <CardDescription>
                      Upload a procedure document for automatic checklist generation
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card 
                  className="cursor-pointer hover:shadow-lg transition-all duration-300 border-2 hover:border-accent/30"
                  onClick={() => setInputMethod('manual')}
                >
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto bg-accent/10 text-accent p-3 rounded-full w-12 h-12 flex items-center justify-center mb-3">
                      <FileText className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">Manual Input</CardTitle>
                    <CardDescription>
                      Describe your procedure for custom checklist generation
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            )}

            {/* Upload Form */}
            {inputMethod === 'upload' && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <Upload className="h-5 w-5 text-primary" />
                      <span>Document Upload</span>
                    </CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setInputMethod(null)}>
                      Change Method
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    {file ? (
                      <div className="space-y-2">
                        <div className="flex items-center justify-center space-x-2 text-success">
                          <CheckCircle className="h-5 w-5" />
                          <span className="font-medium">{file.name}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          File size: {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                        <Button variant="outline" size="sm" onClick={() => setFile(null)}>
                          Remove File
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="h-8 w-8 text-muted-foreground mx-auto" />
                        <div>
                          <h3 className="font-medium mb-2">Choose a file</h3>
                          <Input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileUpload}
                            className="max-w-xs mx-auto"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Manual Input Form */}
            {inputMethod === 'manual' && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-accent" />
                      <span>Manual Input</span>
                    </CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setInputMethod(null)}>
                      Change Method
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="functional-category" className="flex items-center space-x-2">
                      <Target className="h-4 w-4 text-primary" />
                      <span>Procedure Type</span>
                    </Label>
                    <Textarea
                      id="functional-category"
                      placeholder="e.g., Wound Care, Surgical Preparation, Emergency Response, Patient Assessment..."
                      value={functionalCategory}
                      onChange={(e) => setFunctionalCategory(e.target.value)}
                      className="min-h-[80px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="target-audience" className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-accent" />
                      <span>Target Audience</span>
                    </Label>
                    <Textarea
                      id="target-audience"
                      placeholder="e.g., Nursing Students, Resident Physicians, Experienced RNs, Medical Students..."
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      className="min-h-[80px]"
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Generation Progress */}
            {isGenerating && (
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      <span className="font-medium">Generating checklist...</span>
                    </div>
                    <Progress value={generationProgress} className="w-full" />
                    <p className="text-sm text-muted-foreground">
                      Analyzing content and creating structured checklist
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Panel - Generated Outline */}
          <div className="space-y-6">
            {checklistData ? (
              <>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Generated Checklist
                  </h2>
                  <p className="text-muted-foreground">
                    Your checklist is ready with {checklistData.sections.length} sections
                  </p>
                </div>

                <Card className="border-0 shadow-sm">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg">{checklistData.title}</CardTitle>
                    <CardDescription className="text-sm">{checklistData.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="grid grid-cols-2 gap-3">
                      {checklistData.sections.map((section: any, index: number) => {
                        const Icon = getIconComponent(section.iconName);
                        return (
                          <div key={section.id} className="group relative p-4 rounded-xl border border-border hover:border-primary/30 hover:shadow-sm transition-all duration-200">
                            <div className="flex flex-col items-center text-center space-y-3">
                              <div className={`${section.bgColor} ${section.color} p-3 rounded-xl shadow-sm group-hover:scale-105 transition-transform duration-200`}>
                                <Icon className="h-6 w-6" />
                              </div>
                              <div className="space-y-1">
                                <h3 className="font-semibold text-sm">{section.title}</h3>
                                <p className="text-xs text-muted-foreground leading-relaxed">{section.description}</p>
                              </div>
                              <div className="flex items-center justify-center space-x-3 text-xs text-muted-foreground">
                                <div className="flex items-center space-x-1">
                                  <CheckCircle className="h-3 w-3" />
                                  <span>{section.items.length}</span>
                                </div>
                                <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-3 w-3" />
                                  <span>{section.estimatedTime}</span>
                                </div>
                              </div>
                            </div>
                            <div className="absolute top-2 right-2 text-xs font-mono text-muted-foreground/50">
                              {String(index + 1).padStart(2, '0')}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-primary/5 via-accent/5 to-success/5 border-dashed border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-primary/10 text-primary p-3 rounded-xl">
                        <Eye className="h-5 w-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="font-semibold">Ready for Interactive Use</h3>
                        <p className="text-sm text-muted-foreground">
                          Step-by-step instructions with progress tracking and multimedia support
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Button 
                  onClick={handleViewFullChecklist} 
                  size="lg" 
                  className="w-full"
                >
                  Open Interactive Checklist
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </>
            ) : (
              <div className="flex items-center justify-center h-96 border-2 border-dashed border-border rounded-lg">
                <div className="text-center space-y-3">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto" />
                  <h3 className="text-lg font-medium text-muted-foreground">
                    Checklist Preview
                  </h3>
                  <p className="text-muted-foreground">
                    {canGenerate() 
                      ? "Generating your checklist..." 
                      : "Enter details on the left to see your checklist here"
                    }
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
