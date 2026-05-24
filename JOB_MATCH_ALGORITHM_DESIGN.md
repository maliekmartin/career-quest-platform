# Job Match Probability Algorithm Design
## Premium Feature: Resume-to-Job Matching with Interview Callback Prediction

**Version:** 1.0
**Target Accuracy:** 90%+
**Date:** May 23, 2026

---

## Executive Summary

Build a premium feature that analyzes each job in the tracker against the user's uploaded resume and provides:
1. **Match Score** (0-100%) - How well the resume aligns with job requirements
2. **Interview Probability** (Low/Medium/High + percentage) - Likelihood of getting a callback
3. **Gap Analysis** - Specific missing requirements with suggestions

---

## Feature Scope

### Premium-Only Features
- ✅ Resume upload and parsing (1 active resume per user)
- ✅ Per-job match scoring
- ✅ Interview probability predictions
- ✅ Detailed gap analysis per job
- ✅ Recommendations to improve match
- ✅ Resume optimization suggestions

### Free Tier
- ❌ No resume matching features
- ✅ Basic job tracking continues to work

---

## Algorithm Architecture

### Phase 1: Resume Processing
```
User uploads resume (.pdf, .docx, .txt)
↓
Parse with Affinda API
↓
Extract:
- Skills (hard & soft)
- Experience (roles, companies, tenure, achievements)
- Education & Certifications
- Location preferences
- Salary history (if present)
↓
Calculate Base Resume Score (0-100)
Store parsed data in database
```

### Phase 2: Job Description Analysis
```
User adds job to tracker
↓
Extract from job posting:
- Required skills
- Preferred skills
- Experience level (entry/mid/senior)
- Education requirements
- Location (remote/hybrid/onsite)
- Salary range
- Industry/domain
- Company size/type
↓
Parse and normalize data
Store in Job table
```

### Phase 3: Matching Algorithm
```
For each job:
  Calculate Match Score (0-100%)
  ↓
  Component Scores:
  1. Skills Match (35 pts)
     - Required skills overlap
     - Preferred skills overlap
     - Weighted by importance

  2. Experience Match (25 pts)
     - Years of experience alignment
     - Role/title progression fit
     - Industry relevance

  3. Education Match (15 pts)
     - Degree level requirement
     - Certification alignment
     - Relevant coursework

  4. Quantifiable Achievements (10 pts)
     - Metrics mentioned in resume
     - Leadership indicators
     - Impact statements

  5. ATS Compatibility (10 pts)
     - Keyword density
     - Format readability
     - Section structure

  6. Cultural/Soft Fit (5 pts)
     - Company stage match (startup vs enterprise)
     - Work style indicators
     - Remote work experience
  ↓
  Weighted Total = Match Score
  ↓
  Convert to Interview Probability
```

### Phase 4: Probability Calibration

**Interview Probability Formula:**
```typescript
function calculateInterviewProbability(matchScore: number): {
  level: 'low' | 'medium' | 'high',
  percentage: number
} {
  // Sigmoid-like curve for realistic probabilities
  // High match doesn't guarantee interview (hiring is random)

  let probability: number;

  if (matchScore >= 80) {
    probability = 60 + (matchScore - 80) * 1.5; // 60-90%
  } else if (matchScore >= 65) {
    probability = 35 + (matchScore - 65) * 1.67; // 35-60%
  } else if (matchScore >= 50) {
    probability = 15 + (matchScore - 50) * 1.33; // 15-35%
  } else {
    probability = matchScore * 0.3; // 0-15%
  }

  probability = Math.min(90, Math.max(5, probability));

  const level = probability >= 55 ? 'high' :
                probability >= 30 ? 'medium' : 'low';

  return { level, percentage: Math.round(probability) };
}
```

**Why cap at 90%?**
- Hiring involves factors beyond resume (timing, budget, internal candidates)
- Prevents overconfidence
- Industry standard (even perfect matches see ~80-90% callback rates)

---

## Detailed Component Scoring

### 1. Skills Match (35 points)

```typescript
interface SkillsAnalysis {
  requiredSkillsMatch: number;      // 0-20 pts
  preferredSkillsMatch: number;     // 0-10 pts
  skillLevelMatch: number;          // 0-5 pts (beginner/intermediate/expert)
}

function calculateSkillsMatch(
  resumeSkills: string[],
  jobRequiredSkills: string[],
  jobPreferredSkills: string[],
  jobSkillLevels?: Record<string, 'beginner' | 'intermediate' | 'expert'>
): SkillsAnalysis {
  // Normalize all skills to lowercase, remove punctuation
  const normalizedResumeSkills = normalizeSkills(resumeSkills);
  const normalizedRequired = normalizeSkills(jobRequiredSkills);
  const normalizedPreferred = normalizeSkills(jobPreferredSkills);

  // Calculate overlap with synonyms
  const requiredMatches = findMatches(normalizedResumeSkills, normalizedRequired);
  const preferredMatches = findMatches(normalizedResumeSkills, normalizedPreferred);

  // Score required skills (critical)
  const requiredScore = (requiredMatches.length / normalizedRequired.length) * 20;

  // Score preferred skills (bonus)
  const preferredScore = (preferredMatches.length / normalizedPreferred.length) * 10;

  // Estimate skill level match (use years of experience as proxy)
  const skillLevelScore = estimateSkillLevel(resumeSkills, jobSkillLevels);

  return {
    requiredSkillsMatch: Math.min(20, requiredScore),
    preferredSkillsMatch: Math.min(10, preferredScore),
    skillLevelMatch: Math.min(5, skillLevelScore),
  };
}

// Skill synonyms map
const SKILL_SYNONYMS: Record<string, string[]> = {
  'javascript': ['js', 'ecmascript', 'node', 'nodejs'],
  'python': ['py'],
  'react': ['reactjs', 'react.js'],
  'project management': ['pm', 'agile', 'scrum master'],
  'customer service': ['customer support', 'client relations', 'helpdesk'],
  // ... expand with comprehensive mappings
};
```

### 2. Experience Match (25 points)

```typescript
interface ExperienceAnalysis {
  yearsMatch: number;           // 0-10 pts
  roleRelevanceMatch: number;   // 0-10 pts
  industryMatch: number;        // 0-5 pts
}

function calculateExperienceMatch(
  resume: ParsedResume,
  jobExperienceRequired: string, // e.g., "3-5 years"
  jobTitle: string,
  jobIndustry: string
): ExperienceAnalysis {
  const totalYears = calculateTotalExperience(resume.experience);
  const [minYears, maxYears] = parseExperienceRange(jobExperienceRequired);

  // Years match
  let yearsScore = 10;
  if (totalYears < minYears) {
    yearsScore = Math.max(0, 10 - (minYears - totalYears) * 2);
  } else if (totalYears > maxYears + 5) {
    yearsScore = 8; // Slight penalty for overqualification
  }

  // Role relevance (semantic similarity of job titles)
  const roleScore = calculateRoleSimilarity(
    resume.experience.map(e => e.title),
    jobTitle
  );

  // Industry match
  const industryScore = hasIndustryExperience(resume.experience, jobIndustry) ? 5 : 2;

  return {
    yearsMatch: yearsScore,
    roleRelevanceMatch: roleScore,
    industryMatch: industryScore,
  };
}
```

### 3. Education Match (15 points)

```typescript
interface EducationAnalysis {
  degreeMatch: number;          // 0-10 pts
  certificationMatch: number;   // 0-5 pts
}

const DEGREE_HIERARCHY: Record<string, number> = {
  'high school': 1,
  'associate': 2,
  'bachelor': 3,
  'master': 4,
  'phd': 5,
  'doctorate': 5,
};

function calculateEducationMatch(
  resume: ParsedResume,
  jobEducationRequired: string,
  jobCertifications?: string[]
): EducationAnalysis {
  const requiredLevel = extractDegreeLevel(jobEducationRequired);
  const candidateLevel = getHighestDegree(resume.education);

  let degreeScore = 10;
  if (candidateLevel >= requiredLevel) {
    degreeScore = 10;
  } else {
    const gap = requiredLevel - candidateLevel;
    degreeScore = Math.max(0, 10 - gap * 3);
  }

  // Check for relevant certifications
  const certScore = jobCertifications
    ? calculateCertificationOverlap(resume.certifications, jobCertifications)
    : 5;

  return {
    degreeMatch: degreeScore,
    certificationMatch: certScore,
  };
}
```

### 4. Quantifiable Achievements (10 points)

```typescript
function calculateAchievementsScore(resume: ParsedResume): number {
  let score = 0;

  const allDescriptions = resume.experience
    .map(e => e.description || '')
    .join(' ');

  // Look for numbers/percentages
  const numberMatches = allDescriptions.match(/\d+%|\d+\+|\$\d+|\d+x/g) || [];
  score += Math.min(5, numberMatches.length * 0.5);

  // Look for impact verbs
  const impactVerbs = ['increased', 'reduced', 'improved', 'generated', 'led', 'managed'];
  const verbMatches = impactVerbs.filter(v =>
    allDescriptions.toLowerCase().includes(v)
  );
  score += Math.min(3, verbMatches.length * 0.3);

  // Look for team size mentions
  if (/team of \d+|managed \d+ people/i.test(allDescriptions)) {
    score += 2;
  }

  return Math.min(10, score);
}
```

### 5. ATS Compatibility (10 points)

```typescript
function calculateATSScore(resume: ParsedResume, resumeText: string): number {
  let score = 10;

  // Check for standard sections
  const hasStandardSections = ['experience', 'education', 'skills']
    .every(section => resumeText.toLowerCase().includes(section));
  if (!hasStandardSections) score -= 3;

  // Check for keyword density (not too sparse, not keyword stuffing)
  const wordCount = resumeText.split(/\s+/).length;
  const skillCount = resume.skills.length;
  const density = skillCount / wordCount;
  if (density < 0.01 || density > 0.1) score -= 2;

  // Formatting check (avoid complex tables, graphics)
  // This would be done during parsing

  // File format (PDF preferred over DOCX)
  // Already handled by parser

  return Math.max(0, score);
}
```

### 6. Cultural/Soft Fit (5 points)

```typescript
function calculateCulturalFit(
  resume: ParsedResume,
  jobDescription: string,
  companySize?: 'startup' | 'small' | 'medium' | 'enterprise'
): number {
  let score = 3; // Baseline

  // Remote work experience (if job is remote)
  if (jobDescription.toLowerCase().includes('remote')) {
    const hasRemoteExp = resume.experience.some(e =>
      (e.location || '').toLowerCase().includes('remote')
    );
    if (hasRemoteExp) score += 1;
  }

  // Company size match
  if (companySize === 'startup') {
    // Look for startup experience or entrepreneurial language
    const hasStartupExp = resume.experience.some(e =>
      ['startup', 'founder', 'early stage'].some(term =>
        (e.company || '').toLowerCase().includes(term)
      )
    );
    if (hasStartupExp) score += 1;
  }

  return Math.min(5, score);
}
```

---

## Gap Analysis & Recommendations

```typescript
interface GapAnalysis {
  missingRequiredSkills: string[];
  missingPreferredSkills: string[];
  experienceGap: {
    required: number;
    current: number;
    shortfall: number;
  } | null;
  educationGap: {
    required: string;
    current: string;
  } | null;
  recommendations: MatchRecommendation[];
}

interface MatchRecommendation {
  type: 'skill' | 'experience' | 'education' | 'achievement' | 'format';
  priority: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  actionable: boolean;
  estimatedImpact: number; // Points increase
}

function generateGapAnalysis(
  matchScore: number,
  skillsAnalysis: SkillsAnalysis,
  experienceAnalysis: ExperienceAnalysis,
  educationAnalysis: EducationAnalysis,
  // ... other components
): GapAnalysis {
  const recommendations: MatchRecommendation[] = [];

  // Critical: Missing required skills
  if (skillsAnalysis.requiredSkillsMatch < 15) {
    recommendations.push({
      type: 'skill',
      priority: 'critical',
      title: `Add ${missingRequiredSkills.length} required skills to your resume`,
      description: `You're missing: ${missingRequiredSkills.join(', ')}. Consider taking courses or highlighting relevant project experience.`,
      actionable: true,
      estimatedImpact: 20 - skillsAnalysis.requiredSkillsMatch,
    });
  }

  // High: Experience shortfall
  if (experienceAnalysis.yearsMatch < 7) {
    recommendations.push({
      type: 'experience',
      priority: 'high',
      title: 'Highlight transferable experience',
      description: 'This role requires more years than you have listed. Emphasize relevant internships, freelance work, or side projects.',
      actionable: true,
      estimatedImpact: 5,
    });
  }

  // Medium: Add quantifiable achievements
  if (achievementsScore < 7) {
    recommendations.push({
      type: 'achievement',
      priority: 'medium',
      title: 'Add numbers to demonstrate impact',
      description: 'Include metrics like "increased sales by 25%" or "managed team of 8" to stand out.',
      actionable: true,
      estimatedImpact: 3,
    });
  }

  // ... more recommendations

  // Sort by priority and impact
  recommendations.sort((a, b) => {
    const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority] ||
           b.estimatedImpact - a.estimatedImpact;
  });

  return {
    missingRequiredSkills,
    missingPreferredSkills,
    experienceGap,
    educationGap,
    recommendations: recommendations.slice(0, 5), // Top 5
  };
}
```

---

## Database Schema Updates

```prisma
model Resume {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  fileName    String
  fileUrl     String
  parsedData  Json     // Affinda parsed data

  // Extracted fields for quick access
  skills      String[]
  yearsOfExperience Int
  highestEducation  String
  certifications    String[]

  // Scoring
  baseScore   Float    // 0-100 resume quality score

  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Relations
  jobMatches  JobMatch[]

  @@unique([userId, isActive]) // Only one active resume per user
}

model Job {
  // ... existing fields

  // New fields for matching
  requiredSkills    String[]
  preferredSkills   String[]
  experienceLevel   String? // e.g., "3-5 years"
  educationRequired String?
  certifications    String[]

  // Extracted from description
  parsedDescription Json?

  // Relations
  matches           JobMatch[]
}

model JobMatch {
  id              String   @id @default(cuid())
  jobId           String
  job             Job      @relation(fields: [jobId], references: [id], onDelete: Cascade)
  resumeId        String
  resume          Resume   @relation(fields: [resumeId], references: [id], onDelete: Cascade)

  // Match scores
  matchScore      Float    // 0-100
  skillsScore     Float
  experienceScore Float
  educationScore  Float
  achievementsScore Float
  atsScore        Float
  culturalFitScore Float

  // Interview probability
  interviewProbability      Float   // 0-100
  interviewProbabilityLevel String  // low/medium/high

  // Gap analysis
  gapAnalysis     Json
  recommendations Json

  calculatedAt    DateTime @default(now())
  updatedAt       DateTime @updatedAt

  @@unique([jobId, resumeId])
  @@index([jobId])
  @@index([resumeId])
}
```

---

## API Endpoints

```typescript
// POST /api/resume/upload
// Upload and parse resume (Premium only)
{
  file: File
} → {
  success: true,
  resumeId: string,
  parsedData: ParsedResume,
  baseScore: number
}

// GET /api/resume/current
// Get user's active resume
→ {
  resume: Resume,
  baseScore: number
}

// POST /api/jobs/:jobId/calculate-match
// Calculate match for a specific job (Premium only)
{
  jobId: string
} → {
  matchScore: number,
  interviewProbability: { level: string, percentage: number },
  breakdown: {
    skills: number,
    experience: number,
    education: number,
    achievements: number,
    ats: number,
    cultural: number
  },
  gapAnalysis: GapAnalysis
}

// GET /api/jobs/matches
// Get all job matches for user's active resume
→ {
  matches: Array<{
    jobId: string,
    matchScore: number,
    interviewProbability: { level: string, percentage: number },
    job: Job
  }>
}
```

---

## UI Components

### 1. Resume Upload (Settings/Profile)
```
┌────────────────────────────────────────┐
│ Resume                                 │
├────────────────────────────────────────┤
│ [Upload Resume Button]                 │
│                                        │
│ Current Resume: software-engineer.pdf  │
│ Uploaded: May 23, 2026                 │
│ Base Score: 78/100 ⚠️                  │
│                                        │
│ [View Score Breakdown]                 │
└────────────────────────────────────────┘
```

### 2. Job Card in Tracker (With Match)
```
┌──────────────────────────────────────────────────┐
│ 🟢 Senior Product Manager                       │
│    TechCorp • Seattle, WA                       │
├──────────────────────────────────────────────────┤
│ Match Score: 82% 🟢                             │
│ Interview Probability: High (68%)               │
│                                                  │
│ ⚠️ Missing: "Python", "AWS Certification"       │
│                                                  │
│ Applied: May 15 • Status: Interview Scheduled   │
│ [View Full Analysis →]                          │
└──────────────────────────────────────────────────┘
```

### 3. Match Analysis Modal
```
┌───────────────────────────────────────────────────────┐
│ Job Match Analysis                                [X] │
├───────────────────────────────────────────────────────┤
│ Senior Product Manager @ TechCorp                     │
│                                                       │
│ Overall Match: 82/100 🟢                              │
│ Interview Probability: High (68%)                    │
│                                                       │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                       │
│ Breakdown:                                            │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░  Skills: 29/35                  │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  Experience: 23/25              │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░  Education: 12/15               │
│ ▓▓▓▓▓▓▓▓░░░░░░░░░░░░  Achievements: 7/10             │
│ ▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░  ATS: 8/10                      │
│ ▓▓▓▓▓░░░░░░░░░░░░░░░  Cultural Fit: 3/5              │
│                                                       │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                       │
│ 🚨 Critical Gaps:                                    │
│ • Missing required skills: "Python", "AWS"           │
│   → Add to resume or take courses (+6 pts)           │
│                                                       │
│ 💡 High Impact Improvements:                         │
│ • Add quantifiable achievements (+4 pts)             │
│ • Highlight remote work experience (+2 pts)          │
│                                                       │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                       │
│ [Optimize Resume for This Job]  [Close]              │
└───────────────────────────────────────────────────────┘
```

---

## Implementation Phases

### Phase 1: Foundation (Week 1)
- [ ] Database schema updates
- [ ] Resume upload API endpoint
- [ ] Affinda integration
- [ ] Basic resume storage

### Phase 2: Parsing & Extraction (Week 2)
- [ ] Job description parser
- [ ] Skills extraction from job postings
- [ ] Experience/education requirement extraction
- [ ] Synonym/keyword mapping database

### Phase 3: Matching Algorithm (Week 3)
- [ ] Skills matching logic
- [ ] Experience matching logic
- [ ] Education matching logic
- [ ] Achievements scoring
- [ ] ATS compatibility checker
- [ ] Cultural fit analyzer

### Phase 4: Probability & Recommendations (Week 4)
- [ ] Interview probability calculator
- [ ] Gap analysis generator
- [ ] Recommendation engine
- [ ] Match score normalization

### Phase 5: UI Implementation (Week 5)
- [ ] Resume upload component
- [ ] Match score display in job cards
- [ ] Match analysis modal
- [ ] Recommendation cards
- [ ] Optimization suggestions UI

### Phase 6: Testing & Calibration (Week 6)
- [ ] Test with real resume/job pairs
- [ ] Calibrate probability thresholds
- [ ] Validate accuracy with user feedback
- [ ] A/B test different weighting schemes
- [ ] Performance optimization

---

## Success Metrics

1. **Accuracy Target:** 90%+ correlation between predicted interview probability and actual callbacks
2. **User Engagement:** 80%+ of premium users upload resume within 7 days
3. **Feature Usage:** 70%+ of premium users check match scores weekly
4. **Conversion:** Match probability feature drives 25%+ increase in premium sign-ups
5. **Satisfaction:** 4.5/5 stars on "match accuracy" feedback

---

## Risk Mitigation

**Risk:** Algorithm inaccuracy due to insufficient training data
**Mitigation:** Start with rule-based system, collect user feedback, iterate with ML later

**Risk:** Poor job description parsing (missing skills/requirements)
**Mitigation:** Fallback to Claude AI for extraction, manual review options

**Risk:** User disappointment from low match scores
**Mitigation:** Always provide actionable recommendations, emphasize improvement over absolute scores

**Risk:** Resume parsing errors
**Mitigation:** Allow manual editing of parsed data, validate with user before matching

---

## Future Enhancements (Post-MVP)

1. **Machine Learning:** Train model on historical callback data
2. **Resume Optimization:** Auto-suggest resume edits for specific jobs
3. **A/B Testing:** Test different versions of resume against same job
4. **Batch Analysis:** Analyze all jobs on platform, suggest best matches
5. **LinkedIn Integration:** Import profile data automatically
6. **Cover Letter Matching:** Extend algorithm to cover letters
7. **Salary Negotiation:** Predict salary range based on match quality

---

## Conclusion

This algorithm combines:
- **Existing Career Forward scoring** (resume quality baseline)
- **New job-specific matching** (skills, experience, education alignment)
- **Probabilistic prediction** (realistic interview likelihood)
- **Actionable recommendations** (help users improve matches)

Target: 90%+ accuracy through thoughtful weighting, comprehensive skill mapping, and continuous calibration based on user feedback.
