import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BarChart3, Search, GraduationCap, AlertTriangle, ChevronDown, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAuth } from "@/contexts/AuthContext";
import { hallTicketSchema } from "@shared/schema";

interface SubjectResult {
  code: string;
  name: string;
  credits: number;
  grade: string;
  gradePoints: number;
  isBacklog: boolean;
}

interface SemesterResult {
  semester: string;
  sgpa: number;
  subjects: SubjectResult[];
}

const SAMPLE_RESULTS: SemesterResult[] = [
  {
    semester: "1",
    sgpa: 8.5,
    subjects: [
      { code: "CS101", name: "Engineering Mathematics - I", credits: 4, grade: "A", gradePoints: 8, isBacklog: false },
      { code: "CS102", name: "Engineering Physics", credits: 3, grade: "A+", gradePoints: 9, isBacklog: false },
      { code: "CS103", name: "Programming for Problem Solving", credits: 4, grade: "O", gradePoints: 10, isBacklog: false },
      { code: "CS104", name: "Engineering Chemistry", credits: 3, grade: "B+", gradePoints: 7, isBacklog: false },
    ],
  },
  {
    semester: "2",
    sgpa: 8.2,
    subjects: [
      { code: "CS201", name: "Engineering Mathematics - II", credits: 4, grade: "A", gradePoints: 8, isBacklog: false },
      { code: "CS202", name: "Data Structures", credits: 4, grade: "A+", gradePoints: 9, isBacklog: false },
      { code: "CS203", name: "Digital Logic Design", credits: 3, grade: "B+", gradePoints: 7, isBacklog: false },
      { code: "CS204", name: "Basic Electronics", credits: 3, grade: "A", gradePoints: 8, isBacklog: false },
    ],
  },
  {
    semester: "3",
    sgpa: 7.8,
    subjects: [
      { code: "CS301", name: "Object Oriented Programming", credits: 4, grade: "A", gradePoints: 8, isBacklog: false },
      { code: "CS302", name: "Computer Organization", credits: 3, grade: "B+", gradePoints: 7, isBacklog: false },
      { code: "CS303", name: "Database Management Systems", credits: 4, grade: "A", gradePoints: 8, isBacklog: false },
      { code: "CS304", name: "Discrete Mathematics", credits: 3, grade: "F", gradePoints: 0, isBacklog: true },
    ],
  },
];

const searchSchema = z.object({
  hallTicket: hallTicketSchema,
});

export default function ResultsTab() {
  const { user, isAuthenticated } = useAuth();
  const [results, setResults] = useState<SemesterResult[] | null>(isAuthenticated ? SAMPLE_RESULTS : null);
  const [openSemesters, setOpenSemesters] = useState<string[]>(["1"]);
  const [isSearching, setIsSearching] = useState(false);

  const form = useForm({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      hallTicket: user?.hallTicket || "",
    },
  });

  const onSearch = async (data: { hallTicket: string }) => {
    setIsSearching(true);
    await new Promise((r) => setTimeout(r, 1000));
    setResults(SAMPLE_RESULTS);
    setIsSearching(false);
  };

  const toggleSemester = (semester: string) => {
    setOpenSemesters((prev) =>
      prev.includes(semester) ? prev.filter((s) => s !== semester) : [...prev, semester]
    );
  };

  const calculateCGPA = () => {
    if (!results) return 0;
    const totalCredits = results.flatMap((r) => r.subjects).reduce((acc, s) => acc + s.credits, 0);
    const totalPoints = results.flatMap((r) => r.subjects).reduce((acc, s) => acc + s.credits * s.gradePoints, 0);
    return totalCredits > 0 ? totalPoints / totalCredits : 0;
  };

  const countBacklogs = () => {
    if (!results) return 0;
    return results.flatMap((r) => r.subjects).filter((s) => s.isBacklog).length;
  };

  const getTotalCredits = () => {
    if (!results) return 0;
    return results.flatMap((r) => r.subjects).filter((s) => !s.isBacklog).reduce((acc, s) => acc + s.credits, 0);
  };

  const getGradeColor = (grade: string) => {
    if (grade === "O" || grade === "A+") return "text-chart-2";
    if (grade === "A" || grade === "B+") return "text-primary";
    if (grade === "B" || grade === "C") return "text-chart-4";
    if (grade === "F" || grade === "Ab") return "text-destructive";
    return "";
  };

  return (
    <div className="space-y-6">
      {!isAuthenticated && (
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Enter Hall Ticket Number</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSearch)} className="flex gap-4">
                <FormField
                  control={form.control}
                  name="hallTicket"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          placeholder="e.g., 24Q61A6600"
                          className="h-12"
                          data-testid="input-search-hall-ticket"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="h-12" disabled={isSearching} data-testid="button-search-results">
                  <Search className="h-4 w-4 mr-2" />
                  {isSearching ? "Searching..." : "Search"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}

      {results && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  CGPA
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-5xl font-bold" data-testid="text-results-cgpa">
                  {calculateCGPA().toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Cumulative Grade Point Average</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <GraduationCap className="h-4 w-4" />
                  Credits Earned
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-5xl font-bold" data-testid="text-results-credits">
                  {getTotalCredits()}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Total credits completed</p>
              </CardContent>
            </Card>

            <Card className={countBacklogs() > 0 ? "border-destructive/50" : ""}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  Backlogs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className={`text-5xl font-bold ${countBacklogs() > 0 ? "text-destructive" : ""}`} data-testid="text-results-backlogs">
                  {countBacklogs()}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Subjects to clear</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            {results.map((semResult) => (
              <Collapsible
                key={semResult.semester}
                open={openSemesters.includes(semResult.semester)}
                onOpenChange={() => toggleSemester(semResult.semester)}
              >
                <CollapsibleTrigger asChild>
                  <Button
                    variant="secondary"
                    className="w-full h-12 justify-between text-left"
                    data-testid={`button-result-semester-${semResult.semester}`}
                  >
                    <div className="flex items-center gap-3">
                      <BarChart3 className="h-5 w-5" />
                      <span className="font-medium">Semester {semResult.semester}</span>
                      <Badge variant="outline" className="ml-2">
                        SGPA: {semResult.sgpa.toFixed(2)}
                      </Badge>
                      {semResult.subjects.some((s) => s.isBacklog) && (
                        <Badge variant="destructive" className="ml-2">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Backlog
                        </Badge>
                      )}
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${
                        openSemesters.includes(semResult.semester) ? "rotate-180" : ""
                      }`}
                    />
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="pt-2">
                  <Card className="ml-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Code</TableHead>
                          <TableHead>Subject</TableHead>
                          <TableHead className="text-center">Credits</TableHead>
                          <TableHead className="text-center">Grade</TableHead>
                          <TableHead className="text-center">Points</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {semResult.subjects.map((subject) => (
                          <TableRow key={subject.code} className={subject.isBacklog ? "bg-destructive/5" : ""}>
                            <TableCell className="font-medium">{subject.code}</TableCell>
                            <TableCell>{subject.name}</TableCell>
                            <TableCell className="text-center">{subject.credits}</TableCell>
                            <TableCell className="text-center">
                              <Badge
                                variant={subject.isBacklog ? "destructive" : "secondary"}
                                className={getGradeColor(subject.grade)}
                              >
                                {subject.grade}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-center">{subject.gradePoints}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Card>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </>
      )}

      {!results && !isAuthenticated && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-6">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Search Your Results</h3>
          <p className="text-muted-foreground max-w-md">
            Enter your hall ticket number above to view your semester results, CGPA, and academic progress.
          </p>
        </div>
      )}
    </div>
  );
}
