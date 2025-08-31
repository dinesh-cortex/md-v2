import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Upload, 
  FileText, 
  Stethoscope,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Users,
  Target
} from "lucide-react";

export default function Checklist() {
  const navigate = useNavigate();
  const [inputMethod, setInputMethod] = useState<'upload' | 'manual' | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [functionalCategory, setFunctionalCategory] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Navigate to checklist outline view
    if (inputMethod === 'upload' && file) {
      navigate('/skill-training/checklist/outline', { 
        state: { 
          source: 'upload', 
          filename: file.name 
        } 
      });
    } else if (inputMethod === 'manual' && functionalCategory && targetAudience) {
      navigate('/skill-training/checklist/outline', { 
        state: { 
          source: 'manual', 
          functionalCategory, 
          targetAudience 
        } 
      });
    }
    
    setIsSubmitting(false);
  };

  const canSubmit = () => {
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
                <p className="text-sm text-muted-foreground">Generate your training checklist</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              <FileText className="h-3 w-3 mr-1" />
              Step 1 of 2
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Introduction */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Generate Your Training Checklist
            </h2>
            <p className="text-lg text-muted-foreground">
              Create a comprehensive checklist by uploading a document or providing specific details about your training needs.
            </p>
          </div>

          {/* Input Method Selection */}
          {!inputMethod && (
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card 
                className="cursor-pointer hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/30"
                onClick={() => setInputMethod('upload')}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                    <Upload className="h-8 w-8" />
                  </div>
                  <CardTitle>Upload Document</CardTitle>
                  <CardDescription>
                    Upload an existing procedure document to generate a checklist
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>Supports PDF, DOC, DOCX</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>Automatic content extraction</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>Quick setup</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer hover:shadow-lg transition-all duration-300 border-2 hover:border-accent/30"
                onClick={() => setInputMethod('manual')}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto bg-accent/10 text-accent p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                    <FileText className="h-8 w-8" />
                  </div>
                  <CardTitle>Manual Input</CardTitle>
                  <CardDescription>
                    Specify functional category and target audience for custom generation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>Customized content</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>Audience-specific</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>Flexible parameters</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Upload Form */}
          {inputMethod === 'upload' && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Upload className="h-5 w-5 text-primary" />
                      <span>Document Upload</span>
                    </CardTitle>
                    <CardDescription>
                      Upload your procedure document to generate a checklist
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setInputMethod(null)}>
                    Change Method
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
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
                      <div>
                        <h3 className="text-lg font-medium mb-2">Choose a file to upload</h3>
                        <p className="text-muted-foreground">
                          Drag and drop your file here, or click to browse
                        </p>
                      </div>
                      <Input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileUpload}
                        className="max-w-xs mx-auto"
                      />
                      <p className="text-xs text-muted-foreground">
                        Supported formats: PDF, DOC, DOCX (Max 10MB)
                      </p>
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
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-accent" />
                      <span>Manual Input</span>
                    </CardTitle>
                    <CardDescription>
                      Provide details to generate a customized checklist
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setInputMethod(null)}>
                    Change Method
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="functional-category" className="flex items-center space-x-2">
                      <Target className="h-4 w-4 text-primary" />
                      <span>Functional Category</span>
                    </Label>
                    <Textarea
                      id="functional-category"
                      placeholder="e.g., Emergency Procedures, Surgical Prep, Patient Assessment, Wound Care..."
                      value={functionalCategory}
                      onChange={(e) => setFunctionalCategory(e.target.value)}
                      className="min-h-[100px]"
                    />
                    <p className="text-xs text-muted-foreground">
                      Describe the type of procedure or medical task
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="target-audience" className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-accent" />
                      <span>Target Audience</span>
                    </Label>
                    <Textarea
                      id="target-audience"
                      placeholder="e.g., Nursing Students, Resident Physicians, Experienced Nurses, Medical Students..."
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      className="min-h-[100px]"
                    />
                    <p className="text-xs text-muted-foreground">
                      Specify the skill level and role of the trainees
                    </p>
                  </div>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="font-medium">Tips for Better Results</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Be specific about the procedure or task</li>
                        <li>• Include relevant medical specialties or departments</li>
                        <li>• Mention any special equipment or environments</li>
                        <li>• Consider the experience level of your audience</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Submit Button */}
          {inputMethod && (
            <div className="mt-8 text-center">
              <Button 
                onClick={handleSubmit}
                disabled={!canSubmit() || isSubmitting}
                size="lg"
                className="min-w-[200px]"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin h-4 w-4 mr-2 border-2 border-white/30 border-t-white rounded-full" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Checklist
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
              <p className="mt-2 text-sm text-muted-foreground">
                This will generate a comprehensive 4-section checklist
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
