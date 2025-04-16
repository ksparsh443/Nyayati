"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Loader2 } from "lucide-react";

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
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendItem,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";

const formSchema = z.object({
  caseType: z.string({
    required_error: "Please select a case type",
  }),
  district: z.string({
    required_error: "Please select a district",
  }),
  courtLevel: z.string({
    required_error: "Please select a court level",
  }),
  disputeAmount: z.string().optional(),
  caseDescription: z.string().min(10, {
    message: "Case description must be at least 10 characters",
  }),
  additionalDetails: z.string().optional(),
  urgentHearing: z.boolean().default(false),
  appealCase: z.boolean().default(false),
});

const caseTypes = [
  { value: "civil", label: "Civil Case" },
  { value: "criminal", label: "Criminal Case" },
  { value: "family", label: "Family Law Case" },
  { value: "property", label: "Property Dispute" },
  { value: "commercial", label: "Commercial Litigation" },
  { value: "consumer", label: "Consumer Complaint" },
  { value: "labor", label: "Labor Dispute" },
  { value: "tax", label: "Tax Matter" },
  { value: "intellectual", label: "Intellectual Property" },
  { value: "bankruptcy", label: "Bankruptcy/Insolvency" },
  { value: "environmental", label: "Environmental Case" },
  { value: "other", label: "Other" },
];

const indianDistricts = [
  { value: "delhi", label: "Delhi" },
  { value: "mumbai", label: "Mumbai" },
  { value: "bangalore", label: "Bangalore" },
  { value: "chennai", label: "Chennai" },
  { value: "kolkata", label: "Kolkata" },
  { value: "hyderabad", label: "Hyderabad" },
  { value: "ahmedabad", label: "Ahmedabad" },
  { value: "pune", label: "Pune" },
  { value: "jaipur", label: "Jaipur" },
  { value: "lucknow", label: "Lucknow" },
  { value: "chandigarh", label: "Chandigarh" },
  { value: "patna", label: "Patna" },
  { value: "bhopal", label: "Bhopal" },
  { value: "guwahati", label: "Guwahati" },
  { value: "kochi", label: "Kochi" },
  { value: "other", label: "Other" },
];

const courtLevels = [
  { value: "district", label: "District Court" },
  { value: "high", label: "High Court" },
  { value: "supreme", label: "Supreme Court" },
  { value: "tribunal", label: "Tribunal" },
  { value: "magistrate", label: "Magistrate Court" },
  { value: "sessions", label: "Sessions Court" },
  { value: "family", label: "Family Court" },
];

// Court fee calculation constants
const BASE_FEES = {
  civil: 500,
  criminal: 300,
  family: 400,
  property: 800,
  commercial: 1000,
  consumer: 200,
  labor: 250,
  tax: 600,
  intellectual: 1200,
  bankruptcy: 1500,
  environmental: 700,
  other: 350,
};

const DISTRICT_MULTIPLIERS = {
  delhi: 1.5,
  mumbai: 1.6,
  bangalore: 1.4,
  chennai: 1.3,
  kolkata: 1.2,
  hyderabad: 1.25,
  ahmedabad: 1.15,
  pune: 1.2,
  jaipur: 1.1,
  lucknow: 1.05,
  chandigarh: 1.15,
  patna: 1.0,
  bhopal: 1.0,
  guwahati: 0.95,
  kochi: 1.1,
  other: 1.0,
};

const COURT_LEVEL_MULTIPLIERS = {
  district: 1.0,
  high: 2.0,
  supreme: 3.5,
  tribunal: 1.2,
  magistrate: 0.8,
  sessions: 1.3,
  family: 0.9,
};

const DISPUTE_AMOUNT_SLABS = [
  { min: 0, max: 10000, rate: 0.05 },
  { min: 10001, max: 50000, rate: 0.04 },
  { min: 50001, max: 100000, rate: 0.03 },
  { min: 100001, max: 500000, rate: 0.02 },
  { min: 500001, max: 1000000, rate: 0.015 },
  { min: 1000001, max: 5000000, rate: 0.01 },
  { min: 5000001, max: Number.POSITIVE_INFINITY, rate: 0.005 },
];

// Keywords that might affect court fees
const KEYWORDS = {
  // Higher complexity/cost keywords
  highCost: [
    "urgent",
    "emergency",
    "expedite",
    "priority",
    "immediate",
    "complex",
    "complicated",
    "intricate",
    "difficult",
    "challenging",
    "international",
    "cross-border",
    "foreign",
    "overseas",
    "multinational",
    "multiple",
    "several",
    "numerous",
    "many",
    "various",
    "appeal",
    "review",
    "challenge",
    "contest",
    "dispute",
    "damages",
    "compensation",
    "recovery",
    "restitution",
    "indemnity",
    "injunction",
    "restraining order",
    "stay order",
    "prohibition",
    "mandamus",
    "corporate",
    "company",
    "business",
    "commercial",
    "enterprise",
  ],

  // Lower complexity/cost keywords
  lowCost: [
    "simple",
    "straightforward",
    "basic",
    "elementary",
    "uncomplicated",
    "minor",
    "small",
    "petty",
    "trivial",
    "insignificant",
    "settlement",
    "compromise",
    "agreement",
    "resolution",
    "reconciliation",
    "uncontested",
    "undisputed",
    "agreed",
    "consented",
    "mutual",
    "pro bono",
    "free",
    "waiver",
    "exemption",
    "concession",
  ],

  // Case type specific keywords
  caseSpecific: {
    civil: [
      "contract",
      "agreement",
      "breach",
      "negligence",
      "tort",
      "liability",
    ],
    criminal: ["theft", "assault", "fraud", "murder", "robbery", "bail"],
    family: [
      "divorce",
      "custody",
      "alimony",
      "maintenance",
      "adoption",
      "guardianship",
    ],
    property: ["land", "building", "rent", "lease", "eviction", "title"],
    commercial: [
      "trade",
      "business",
      "partnership",
      "shareholder",
      "investment",
      "merger",
    ],
    consumer: [
      "product",
      "service",
      "defect",
      "warranty",
      "refund",
      "complaint",
    ],
    labor: [
      "employment",
      "worker",
      "salary",
      "dismissal",
      "termination",
      "union",
    ],
    tax: ["income", "gst", "assessment", "refund", "evasion", "exemption"],
    intellectual: [
      "patent",
      "copyright",
      "trademark",
      "infringement",
      "licensing",
      "royalty",
    ],
    bankruptcy: [
      "insolvency",
      "liquidation",
      "creditor",
      "debtor",
      "restructuring",
      "winding-up",
    ],
    environmental: [
      "pollution",
      "conservation",
      "forest",
      "wildlife",
      "clearance",
      "compliance",
    ],
  },
};

// Calculate court fee based on mathematical logic with keyword analysis
function calculateCourtFee(values: any) {
  // Base fee based on case type
  const baseFee = BASE_FEES[values.caseType as keyof typeof BASE_FEES] || 350;

  // District multiplier
  const districtMultiplier =
    DISTRICT_MULTIPLIERS[
      values.district as keyof typeof DISTRICT_MULTIPLIERS
    ] || 1.0;

  // Court level multiplier
  const courtLevelMultiplier =
    COURT_LEVEL_MULTIPLIERS[
      values.courtLevel as keyof typeof COURT_LEVEL_MULTIPLIERS
    ] || 1.0;

  // Calculate dispute amount fee if applicable
  let disputeAmountFee = 0;
  if (values.disputeAmount && !isNaN(Number.parseFloat(values.disputeAmount))) {
    const amount = Number.parseFloat(values.disputeAmount);
    const slab = DISPUTE_AMOUNT_SLABS.find(
      (slab) => amount >= slab.min && amount <= slab.max
    );
    if (slab) {
      disputeAmountFee = amount * slab.rate;
    }
  }

  // Analyze case description for keywords
  const description = (
    values.caseDescription +
    " " +
    (values.additionalDetails || "")
  ).toLowerCase();

  // Count high cost and low cost keywords
  let highCostKeywords = 0;
  let lowCostKeywords = 0;

  // Check for high cost keywords
  KEYWORDS.highCost.forEach((keyword) => {
    if (description.includes(keyword)) highCostKeywords++;
  });

  // Check for low cost keywords
  KEYWORDS.lowCost.forEach((keyword) => {
    if (description.includes(keyword)) lowCostKeywords++;
  });

  // Check for case-specific keywords
  const caseType = values.caseType as keyof typeof KEYWORDS.caseSpecific;
  let caseSpecificKeywords = 0;

  if (KEYWORDS.caseSpecific[caseType]) {
    KEYWORDS.caseSpecific[caseType].forEach((keyword) => {
      if (description.includes(keyword)) caseSpecificKeywords++;
    });
  }

  // Calculate keyword adjustment factor
  const keywordFactor =
    1 +
    highCostKeywords * 0.05 -
    lowCostKeywords * 0.03 +
    caseSpecificKeywords * 0.02;

  // Additional fees based on case complexity and length
  const complexityFee = values.caseDescription.length > 100 ? 200 : 0;

  // Urgent hearing fee
  const urgentHearingFee = values.urgentHearing ? baseFee * 0.5 : 0;

  // Appeal case fee
  const appealFee = values.appealCase ? baseFee * 0.3 : 0;

  // Calculate total fee
  const adjustedBaseFee =
    baseFee * districtMultiplier * courtLevelMultiplier * keywordFactor;
  const totalFee = Math.round(
    adjustedBaseFee +
      disputeAmountFee +
      complexityFee +
      urgentHearingFee +
      appealFee
  );

  // Fee breakdown
  const additionalFees = [
    {
      name: "District Adjustment",
      amount: Math.round(baseFee * districtMultiplier - baseFee),
    },
    {
      name: "Court Level Adjustment",
      amount: Math.round(
        baseFee * districtMultiplier * courtLevelMultiplier -
          baseFee * districtMultiplier
      ),
    },
    {
      name: "Keyword Analysis Adjustment",
      amount: Math.round(
        baseFee * districtMultiplier * courtLevelMultiplier * keywordFactor -
          baseFee * districtMultiplier * courtLevelMultiplier
      ),
    },
  ];

  if (disputeAmountFee > 0) {
    additionalFees.push({
      name: "Dispute Amount Fee",
      amount: Math.round(disputeAmountFee),
    });
  }

  if (complexityFee > 0) {
    additionalFees.push({
      name: "Case Complexity Fee",
      amount: complexityFee,
    });
  }

  if (urgentHearingFee > 0) {
    additionalFees.push({
      name: "Urgent Hearing Fee",
      amount: Math.round(urgentHearingFee),
    });
  }

  if (appealFee > 0) {
    additionalFees.push({
      name: "Appeal Case Fee",
      amount: Math.round(appealFee),
    });
  }

  // Generate fee range
  const minFee = Math.round(totalFee * 0.85);
  const maxFee = Math.round(totalFee * 1.15);

  // Generate detailed explanation
  const explanation = `The base fee for a ${getCaseTypeLabel(
    values.caseType
  )} in ${getDistrictLabel(values.district)} at the ${getCourtLevelLabel(
    values.courtLevel
  )} level is ₹${baseFee}. 
  
This is adjusted by a district multiplier of ${districtMultiplier.toFixed(
    2
  )} and a court level multiplier of ${courtLevelMultiplier.toFixed(2)}. 

${
  highCostKeywords > 0 || lowCostKeywords > 0 || caseSpecificKeywords > 0
    ? `Based on keyword analysis of your case description (${highCostKeywords} high-complexity terms, ${lowCostKeywords} low-complexity terms, and ${caseSpecificKeywords} case-specific terms), an adjustment factor of ${keywordFactor.toFixed(
        2
      )} was applied.`
    : ""
}

${
  disputeAmountFee > 0
    ? `For a dispute amount of ₹${Number.parseFloat(
        values.disputeAmount
      ).toLocaleString()}, an additional fee of ₹${Math.round(
        disputeAmountFee
      ).toLocaleString()} is applied based on the applicable slab rate.`
    : ""
}

${
  complexityFee > 0
    ? "An additional fee of ₹200 is added due to the complexity of the case description."
    : ""
}

${
  values.urgentHearing
    ? "A surcharge of 50% of the base fee is added for urgent hearing request."
    : ""
}

${
  values.appealCase
    ? "A surcharge of 30% of the base fee is added as this is an appeal case."
    : ""
}`;

  return {
    baseFee: Math.round(baseFee),
    adjustedBaseFee: Math.round(adjustedBaseFee),
    additionalFees,
    totalFee,
    minFee,
    maxFee,
    explanation,
    keywordAnalysis: {
      highCostKeywords,
      lowCostKeywords,
      caseSpecificKeywords,
      keywordFactor,
    },
    feeDistribution: [
      { name: "Base Fee", value: Math.round(adjustedBaseFee) },
      ...additionalFees.map((fee) => ({ name: fee.name, value: fee.amount })),
    ],
    comparisonData: [
      { name: "Your Case", fee: totalFee },
      { name: "Avg. Civil", fee: BASE_FEES.civil * 1.2 },
      { name: "Avg. Criminal", fee: BASE_FEES.criminal * 1.2 },
      { name: "Avg. Family", fee: BASE_FEES.family * 1.2 },
      { name: "Avg. Property", fee: BASE_FEES.property * 1.2 },
      {
        name:
          values.courtLevel === "high"
            ? "Avg. High Court"
            : "Avg. District Court",
        fee:
          BASE_FEES[values.caseType as keyof typeof BASE_FEES] *
          (values.courtLevel === "high"
            ? COURT_LEVEL_MULTIPLIERS.high
            : COURT_LEVEL_MULTIPLIERS.district),
      },
    ],
  };
}

// Helper functions to get labels
function getCaseTypeLabel(value: string): string {
  const caseType = caseTypes.find((type) => type.value === value);
  return caseType ? caseType.label : "Other";
}

function getDistrictLabel(value: string): string {
  const district = indianDistricts.find((district) => district.value === value);
  return district ? district.label : "Other";
}

function getCourtLevelLabel(value: string): string {
  const courtLevel = courtLevels.find((level) => level.value === value);
  return courtLevel ? courtLevel.label : "District Court";
}

// Chart colors
const CHART_COLORS = [
  "#ff6384",
  "#36a2eb",
  "#ffce56",
  "#4bc0c0",
  "#9966ff",
  "#ff9f40",
  "#8884d8",
  "#82ca9d",
  "#ffc658",
];

export default function CourtFeeCalculator() {
  const [result, setResult] = useState<{
    baseFee: number;
    adjustedBaseFee: number;
    additionalFees: { name: string; amount: number }[];
    totalFee: number;
    minFee: number;
    maxFee: number;
    explanation: string;
    keywordAnalysis: {
      highCostKeywords: number;
      lowCostKeywords: number;
      caseSpecificKeywords: number;
      keywordFactor: number;
    };
    feeDistribution: { name: string; value: number }[];
    comparisonData: { name: string; fee: number }[];
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      caseDescription: "",
      additionalDetails: "",
      urgentHearing: false,
      appealCase: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setError(null);

    try {
      // Use the local calculation function instead of server action
      const calculationResult = calculateCourtFee(values);
      setResult(calculationResult);
    } catch (err) {
      setError(
        "An error occurred while calculating the court fee. Please try again."
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold text-center mb-8">
        Indian Court Fee Calculator
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Case Details</CardTitle>
            <CardDescription>
              Enter the details of your case to calculate the applicable court
              fees
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="caseType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Case Type</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select case type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {caseTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="district"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>District/Jurisdiction</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select district" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {indianDistricts.map((district) => (
                            <SelectItem
                              key={district.value}
                              value={district.value}
                            >
                              {district.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="courtLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Court Level</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select court level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {courtLevels.map((level) => (
                            <SelectItem key={level.value} value={level.value}>
                              {level.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="disputeAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Amount in Dispute (₹)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Enter amount (if applicable)"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Leave blank if not applicable to your case
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="urgentHearing"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={field.onChange}
                            className="h-4 w-4 mt-1"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>Urgent Hearing</FormLabel>
                          <FormDescription>
                            Request for expedited hearing
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="appealCase"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={field.onChange}
                            className="h-4 w-4 mt-1"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>Appeal Case</FormLabel>
                          <FormDescription>
                            This is an appeal of a previous judgment
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="caseDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Case Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Briefly describe your case"
                          className="resize-none min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Provide key details about your case for more accurate
                        fee calculation. Include terms like "urgent", "complex",
                        "international", or case-specific keywords for better
                        estimates.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="additionalDetails"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Details (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Any other relevant information"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    "Calculate Court Fee"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {result && (
            <Card>
              <CardHeader>
                <CardTitle>Court Fee Calculation</CardTitle>
                <CardDescription>
                  Based on the information provided and current legal guidelines
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="summary">
                  <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="summary">Summary</TabsTrigger>
                    <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
                    <TabsTrigger value="keywords">Keywords</TabsTrigger>
                    <TabsTrigger value="charts">Charts</TabsTrigger>
                    <TabsTrigger value="comparison">Comparison</TabsTrigger>
                  </TabsList>

                  <TabsContent value="summary" className="space-y-4 pt-4">
                    <div className="text-center">
                      <h3 className="text-lg font-medium">
                        Estimated Court Fee Range
                      </h3>
                      <p className="text-4xl font-bold text-emerald-600">
                        ₹{result.minFee.toLocaleString()} - ₹
                        {result.maxFee.toLocaleString()}
                      </p>
                      <p className="text-xl font-semibold mt-2">
                        Recommended: ₹{result.totalFee.toLocaleString()}
                      </p>
                    </div>

                    <Alert className="bg-amber-50 border-amber-200">
                      <InfoIcon className="h-4 w-4 text-amber-600" />
                      <AlertTitle className="text-amber-800">
                        Important Note
                      </AlertTitle>
                      <AlertDescription className="text-amber-700">
                        This is an estimate based on standard fee calculations.
                        Actual fees may vary based on specific court rules and
                        case details.
                      </AlertDescription>
                    </Alert>
                  </TabsContent>

                  <TabsContent value="breakdown" className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Initial Base Fee:</span>
                        <span className="font-medium">
                          ₹{result.baseFee.toLocaleString()}
                        </span>
                      </div>

                      {result.additionalFees.map((fee, index) => (
                        <div key={index} className="flex justify-between">
                          <span>{fee.name}:</span>
                          <span className="font-medium">
                            ₹{fee.amount.toLocaleString()}
                          </span>
                        </div>
                      ))}

                      <div className="flex justify-between border-t pt-2 font-bold">
                        <span>Total:</span>
                        <span>₹{result.totalFee.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="mt-4">
                      <h4 className="font-medium mb-2">Explanation</h4>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">
                        {result.explanation}
                      </p>
                    </div>
                  </TabsContent>

                  <TabsContent value="keywords" className="space-y-4 pt-4">
                    <div className="space-y-4">
                      <div className="bg-slate-50 p-4 rounded-md">
                        <h4 className="font-medium mb-2">Keyword Analysis</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <p className="text-sm">
                              <span className="font-medium">
                                High-Complexity Keywords:
                              </span>{" "}
                              {result.keywordAnalysis.highCostKeywords}
                            </p>
                            <p className="text-sm">
                              <span className="font-medium">
                                Low-Complexity Keywords:
                              </span>{" "}
                              {result.keywordAnalysis.lowCostKeywords}
                            </p>
                            <p className="text-sm">
                              <span className="font-medium">
                                Case-Specific Keywords:
                              </span>{" "}
                              {result.keywordAnalysis.caseSpecificKeywords}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm">
                              <span className="font-medium">
                                Keyword Adjustment Factor:
                              </span>{" "}
                              {result.keywordAnalysis.keywordFactor.toFixed(2)}
                            </p>
                            <p className="text-sm mt-2 text-muted-foreground">
                              This factor is applied to your base fee based on
                              the complexity indicated by keywords in your case
                              description.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">
                          How Keywords Affect Your Fee
                        </h4>
                        <ul className="list-disc pl-5 space-y-1 text-sm">
                          <li>
                            High-complexity keywords (like "urgent", "complex",
                            "international") increase your fee
                          </li>
                          <li>
                            Low-complexity keywords (like "simple", "minor",
                            "settlement") decrease your fee
                          </li>
                          <li>
                            Case-specific keywords relevant to your case type
                            provide more accurate estimates
                          </li>
                        </ul>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="charts" className="pt-4">
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-medium mb-3 text-center">
                          Fee Distribution
                        </h4>
                        <div className="h-[300px] w-full">
                          <ChartContainer>
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie
                                  data={result.feeDistribution}
                                  cx="50%"
                                  cy="50%"
                                  labelLine={false}
                                  outerRadius={120}
                                  fill="#8884d8"
                                  dataKey="value"
                                  nameKey="name"
                                  label={({ name, percent }) =>
                                    `${name}: ${(percent * 100).toFixed(0)}%`
                                  }
                                >
                                  {result.feeDistribution.map(
                                    (entry, index) => (
                                      <Cell
                                        key={`cell-${index}`}
                                        fill={
                                          CHART_COLORS[
                                            index % CHART_COLORS.length
                                          ]
                                        }
                                      />
                                    )
                                  )}
                                </Pie>
                                <ChartTooltip
                                  content={<ChartTooltipContent />}
                                />
                              </PieChart>
                            </ResponsiveContainer>
                            <ChartLegend className="mt-4 flex flex-wrap justify-center">
                              {result.feeDistribution.map((item, index) => (
                                <ChartLegendItem
                                  key={item.name}
                                  name={item.name}
                                  value={`₹${item.value.toLocaleString()}`}
                                  color={
                                    CHART_COLORS[index % CHART_COLORS.length]
                                  }
                                />
                              ))}
                            </ChartLegend>
                          </ChartContainer>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="comparison" className="pt-4">
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-medium mb-3 text-center">
                          Fee Comparison
                        </h4>
                        <div className="h-[300px] w-full">
                          <ChartContainer>
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={result.comparisonData}>
                                <XAxis dataKey="name" />
                                <YAxis />
                                <ChartTooltip
                                  content={<ChartTooltipContent />}
                                />
                                <Bar dataKey="fee" name="Court Fee (₹)">
                                  {result.comparisonData.map((entry, index) => (
                                    <Cell
                                      key={`cell-${index}`}
                                      fill={index === 0 ? "#ff6384" : "#36a2eb"}
                                    />
                                  ))}
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          </ChartContainer>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
              <CardFooter className="flex justify-center">
                <p className="text-xs text-muted-foreground text-center">
                  This calculation is provided for informational purposes only
                  and should not be considered legal advice. Consult with a
                  legal professional for accurate fee assessment.
                </p>
              </CardFooter>
            </Card>
          )}

          {!result && !error && !loading && (
            <Card>
              <CardHeader>
                <CardTitle>How It Works</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Our court fee calculator uses mathematical formulas based on
                  the Indian court system to estimate fees based on:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Case type with standardized base fees</li>
                  <li>
                    District-specific multipliers reflecting regional variations
                  </li>
                  <li>
                    Court level adjustments (District, High, Supreme Court)
                  </li>
                  <li>Dispute amount calculations using progressive slabs</li>
                  <li>Keyword analysis of your case description</li>
                  <li>Case complexity factors and special considerations</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-4">
                  Fill out the form with your case details to get a
                  comprehensive fee estimate with visual breakdowns and
                  comparisons.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
