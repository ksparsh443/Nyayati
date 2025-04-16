"use client";

import type React from "react";

import { useState, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  CheckCircle,
  FileCheck,
  MessageSquare,
  Upload,
  AlertCircle,
  FileText,
  Loader2,
  Download,
} from "lucide-react";

// Server action for processing contracts
async function processContract(formData: FormData) {
  try {
    const file = formData.get("file") as File;

    if (!file) {
      return { success: false, error: "No file provided" };
    }

    // Check file type
    const validTypes = [
      "image/jpeg",
      "image/png",
      "image/jpg",
      "application/pdf",
    ];
    if (!validTypes.includes(file.type)) {
      return {
        success: false,
        error: "Invalid file type. Please upload a PDF, JPG, or PNG file.",
      };
    }

    // Convert file to ArrayBuffer for processing
    const arrayBuffer = await file.arrayBuffer();

    // For OCR processing, we'd use a library like Tesseract.js
    // For this example, we'll simulate OCR results
    const ocrText =
      "This is a simulated contract between Party A and Party B, dated January 1, 2023. The contract involves the delivery of services worth $10,000 with a completion date of December 31, 2023. Payment terms are net 30 days.";

    // Now analyze with Gemini
    const { GoogleGenerativeAI } = await import("@google/generative-ai");
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || "");
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
    You are a legal contract analysis expert. Analyze the following contract text and provide:
    1. A summary of the contract
    2. Key parties involved
    3. Important dates and deadlines
    4. Potential risks or issues
    5. Legal compliance concerns
    6. Recommendations for improvement
    
    Contract text:
    ${ocrText}
    
    Format your response as JSON with the following structure:
    {
      "summary": "Brief summary of the contract",
      "parties": ["Party 1", "Party 2", ...],
      "dates": [{"description": "Description", "date": "Date"}],
      "risks": ["Risk 1", "Risk 2", ...],
      "compliance": ["Compliance issue 1", "Compliance issue 2", ...],
      "recommendations": ["Recommendation 1", "Recommendation 2", ...]
    }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text();

    // Extract JSON from response
    const jsonMatch =
      responseText.match(/```json\n([\s\S]*?)\n```/) ||
      responseText.match(/{[\s\S]*}/);

    let analysisResult;
    if (jsonMatch) {
      try {
        analysisResult = JSON.parse(jsonMatch[1] || jsonMatch[0]);
      } catch (e) {
        console.error("JSON parse error:", e);
        analysisResult = { error: "Failed to parse AI response" };
      }
    } else {
      analysisResult = { error: "Failed to get structured response from AI" };
    }

    return {
      success: true,
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
      ocrText,
      analysisResult,
    };
  } catch (error) {
    console.error("Contract processing error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

export default function ContractVerificationPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Helper functions for file handling
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
    );
  };

  const isValidFileType = (file: File): boolean => {
    const validTypes = [
      "image/jpeg",
      "image/png",
      "image/jpg",
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];
    return validTypes.includes(file.type);
  };

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];

      if (!isValidFileType(selectedFile)) {
        setError(
          "Invalid file type. Please upload a PDF, DOCX, DOC, or TXT file."
        );
        return;
      }

      if (selectedFile.size > 10 * 1024 * 1024) {
        // 10MB
        setError("File size exceeds 10MB limit.");
        return;
      }

      setFile(selectedFile);
      setError(null);
    }
  };

  // Handle drag events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];

      if (!isValidFileType(droppedFile)) {
        setError(
          "Invalid file type. Please upload a PDF, DOCX, DOC, or TXT file."
        );
        return;
      }

      if (droppedFile.size > 10 * 1024 * 1024) {
        // 10MB
        setError("File size exceeds 10MB limit.");
        return;
      }

      setFile(droppedFile);
      setError(null);
    }
  };

  // Handle file upload and processing
  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file to upload.");
      return;
    }

    setIsProcessing(true);
    setProgress(0);
    setError(null);

    // Simulate progress for better UX
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(progressInterval);
          return prev;
        }
        return prev + 5;
      });
    }, 500);

    try {
      const formData = new FormData();
      formData.append("file", file);

      // Call the server action
      const response = await fetch("/api/process-contract", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      clearInterval(progressInterval);
      setProgress(100);

      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || "Failed to process contract.");
      }
    } catch (err) {
      clearInterval(progressInterval);
      setError("An error occurred while processing the contract.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  // Reset the form
  const handleReset = () => {
    setFile(null);
    setError(null);
    setResult(null);
    setProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Render analysis results
  const renderAnalysisResults = () => {
    if (!result) return null;

    const { analysisResult } = result;

    return (
      <div className="mt-8 space-y-6">
        <h2 className="text-2xl font-bold">Contract Analysis Results</h2>

        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{analysisResult.summary}</p>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Parties Involved</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 space-y-1">
                {analysisResult.parties.map((party: string, index: number) => (
                  <li key={index}>{party}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Important Dates</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 space-y-1">
                {analysisResult.dates.map((item: any, index: number) => (
                  <li key={index}>
                    <strong>{item.description}:</strong> {item.date}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="risks">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-500" />
                <span>Potential Risks</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="list-disc pl-5 space-y-1">
                {analysisResult.risks.map((risk: string, index: number) => (
                  <li key={index}>{risk}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="compliance">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <FileCheck className="h-5 w-5 text-blue-500" />
                <span>Compliance Issues</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="list-disc pl-5 space-y-1">
                {analysisResult.compliance.map(
                  (item: string, index: number) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="recommendations">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>Recommendations</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="list-disc pl-5 space-y-1">
                {analysisResult.recommendations.map(
                  (rec: string, index: number) => (
                    <li key={index}>{rec}</li>
                  )
                )}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={handleReset}>
            Analyze Another Contract
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" /> Download Full Report
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="container relative py-16">
      <div className="mx-auto flex w-full flex-col items-center justify-center">
        <Card className="w-[90%] max-w-4xl">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Contract Verification</CardTitle>
            <CardDescription>
              Upload your contract to verify its authenticity.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div
              className={`flex h-32 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed ${
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-muted-foreground/25 bg-muted/50 hover:bg-muted"
              } p-4 text-center`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept=".pdf,.docx,.doc,.txt,.jpg,.jpeg,.png"
              />
              {file ? (
                <div className="flex flex-col items-center">
                  <FileText className="mb-2 h-8 w-8 text-primary" />
                  <p className="text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(file.size)}
                  </p>
                </div>
              ) : (
                <>
                  <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                  <p className="text-sm font-medium">
                    Drag & drop your file here or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Supports PDF, DOCX, DOC, TXT, JPG, PNG (Max 10MB)
                  </p>
                </>
              )}
            </div>

            {error && (
              <Alert variant="destructive" className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {isProcessing && (
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Processing...</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}
          </CardContent>

          <CardFooter className="flex flex-col gap-2">
            <Button
              className="w-full gap-1"
              onClick={handleUpload}
              disabled={!file || isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Processing
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4" /> Upload Contract
                </>
              )}
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              By uploading, you agree to our{" "}
              <Link href="/terms" className="underline">
                Terms of Service
              </Link>
            </p>
          </CardFooter>
        </Card>

        {result ? (
          renderAnalysisResults()
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>How It Works</CardTitle>
                <CardDescription>
                  Learn how our contract verification process works.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-primary p-2 text-white">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">
                      Upload Your Contract
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Drag and drop your contract file in PDF, DOCX, or TXT
                      format.
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-primary p-2 text-white">
                    <Loader2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">
                      Analyzing Contract
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Our AI algorithms analyze the contract for key terms,
                      clauses, and potential issues.
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-primary p-2 text-white">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">
                      Receive Verification Report
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Get a detailed report highlighting any discrepancies or
                      areas of concern.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Why Use Our Service?</CardTitle>
                <CardDescription>
                  Discover the benefits of using our contract verification
                  service.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-green-500 p-2 text-white">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Enhanced Security</h3>
                    <p className="text-xs text-muted-foreground">
                      Protect your business from fraudulent contracts and
                      potential legal issues.
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-blue-500 p-2 text-white">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">
                      Save Time and Resources
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Automate the contract verification process and focus on
                      your core business activities.
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="rounded-full bg-yellow-500 p-2 text-white">
                    <AlertCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Reduce Risks</h3>
                    <p className="text-xs text-muted-foreground">
                      Identify potential risks and compliance issues before
                      signing any contract.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
