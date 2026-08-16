// AI Academic Intelligence Engine
// Analyzes student performance, attendance, assignment scores, and exam marks.

export const calculateStudentMetrics = (student) => {
  if (!student) return null;

  const marks = student.subjectMarks || {};
  const subjectKeys = Object.keys(marks);
  
  let totalScoreSum = 0;
  let subjectCount = 0;
  
  subjectKeys.forEach(subj => {
    const item = marks[subj];
    if (item && item.overall !== undefined) {
      totalScoreSum += item.overall;
      subjectCount++;
    }
  });

  const overallGradeAvg = subjectCount > 0 ? Math.round(totalScoreSum / subjectCount) : 75;
  
  // Attendance calculation
  const attendanceLogs = student.attendanceLog || [];
  const totalLogs = attendanceLogs.length;
  const presentLogs = attendanceLogs.filter(l => l.status === "Present" || l.status === "Late").length;
  const attendanceRate = totalLogs > 0 ? Math.round((presentLogs / totalLogs) * 100) : student.overallAttendance || 90;

  // Assignment submissions stats
  const assignments = student.assignments || [];
  const submittedAssignments = assignments.filter(a => a.status === "Submitted");
  const gradedAssignments = assignments.filter(a => a.score !== null);
  const avgAssignmentScore = gradedAssignments.length > 0
    ? Math.round(gradedAssignments.reduce((acc, curr) => acc + curr.score, 0) / gradedAssignments.length)
    : 85;

  return {
    overallGradeAvg,
    attendanceRate,
    assignmentCompletionRate: assignments.length > 0 ? Math.round((submittedAssignments.length / assignments.length) * 100) : 100,
    avgAssignmentScore
  };
};

export const calculateRiskLevel = (student) => {
  const metrics = calculateStudentMetrics(student);
  if (!metrics) return "Low Risk";

  const { overallGradeAvg, attendanceRate } = metrics;

  if (attendanceRate < 75 || overallGradeAvg < 60) {
    return "High Risk";
  } else if (attendanceRate < 85 || overallGradeAvg < 73) {
    return "Moderate Risk";
  }
  return "Low Risk";
};

export const identifyWeakSubjects = (student) => {
  if (!student || !student.subjectMarks) return [];

  const weakSubjects = [];
  const marks = student.subjectMarks;

  Object.keys(marks).forEach(subjectCode => {
    const subjData = marks[subjectCode];
    if (subjData && subjData.overall < 72) {
      weakSubjects.push({
        code: subjectCode,
        score: subjData.overall,
        midterm: subjData.midterm,
        finalExam: subjData.finalExam,
        gap: 75 - subjData.overall,
        priority: subjData.overall < 60 ? "Critical" : "Moderate"
      });
    }
  });

  return weakSubjects.sort((a, b) => a.score - b.score);
};

export const generateAIRecommendations = (student) => {
  const metrics = calculateStudentMetrics(student);
  const risk = calculateRiskLevel(student);
  const weakSubjects = identifyWeakSubjects(student);

  const recommendations = [];

  // Risk-based overall recommendation
  if (risk === "High Risk") {
    recommendations.push({
      id: "REC-01",
      type: "Critical Intervention",
      icon: "alert-triangle",
      title: "Immediate Academic Support Required",
      action: "Schedule urgent 1-on-1 meeting with course instructors and academic counselor.",
      studyHoursPerDay: "2.5 - 3.0 Hours"
    });
  } else if (risk === "Moderate Risk") {
    recommendations.push({
      id: "REC-01",
      type: "Performance Boost",
      icon: "trending-up",
      title: "Targeted Revision Strategy",
      action: "Increase weekly practice problem volume by 30% and attend faculty office hours.",
      studyHoursPerDay: "1.5 - 2.0 Hours"
    });
  } else {
    recommendations.push({
      id: "REC-01",
      type: "Excellence Maintenance",
      icon: "award",
      title: "Maintain High Academic Momentum",
      action: "Explore peer tutoring opportunities and advanced capstone project research.",
      studyHoursPerDay: "1.0 - 1.5 Hours"
    });
  }

  // Attendance advice
  if (metrics.attendanceRate < 85) {
    recommendations.push({
      id: "REC-ATTEND",
      type: "Attendance Recovery",
      icon: "clock",
      title: `Attendance Warning (${metrics.attendanceRate}%)`,
      action: "Attend next 6 consecutive lectures to restore attendance status above institutional 85% requirement.",
      studyHoursPerDay: null
    });
  }

  // Subject specific advice
  weakSubjects.forEach(ws => {
    recommendations.push({
      id: `REC-${ws.code}`,
      type: "Subject Improvement",
      icon: "book-open",
      title: `Focus Study Plan: ${ws.code}`,
      action: `Current grade is ${ws.score}%. Complete 3 practice modules in syllabus and review midterm mistakes.`,
      studyHoursPerDay: "45 mins/day"
    });
  });

  return {
    riskLevel: risk,
    metrics,
    weakSubjects,
    recommendations
  };
};

export const getClassAIInsights = (students, classId = "10-A") => {
  const classStudents = students.filter(s => s.gradeClass === classId || !classId);
  if (classStudents.length === 0) return null;

  let totalAttendance = 0;
  let totalGrade = 0;
  let highRiskCount = 0;
  let moderateRiskCount = 0;

  classStudents.forEach(s => {
    const metrics = calculateStudentMetrics(s);
    totalAttendance += metrics.attendanceRate;
    totalGrade += metrics.overallGradeAvg;

    const risk = calculateRiskLevel(s);
    if (risk === "High Risk") highRiskCount++;
    if (risk === "Moderate Risk") moderateRiskCount++;
  });

  const avgAttendance = Math.round(totalAttendance / classStudents.length);
  const avgGrade = Math.round(totalGrade / classStudents.length);

  return {
    classId,
    totalStudents: classStudents.length,
    avgAttendance,
    avgGrade,
    highRiskCount,
    moderateRiskCount,
    atRiskStudents: classStudents.filter(s => calculateRiskLevel(s) !== "Low Risk"),
    suggestedAction: highRiskCount > 0
      ? `${highRiskCount} student(s) require immediate academic intervention in Mathematics & Physics.`
      : "Overall class performance meets target learning benchmarks."
  };
};
