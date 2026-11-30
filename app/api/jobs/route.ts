type DemoJob = {
  id: string;
  title: string;
  company: string;
  location: string;
  industry: string;
  salary: string;
  jlpt: string;
  description: string;
  url: string;
};

const demoJobs: DemoJob[] = [
  {
    id: "demo-1",
    title: "IT Support Engineer",
    company: "Example Technology Co.",
    location: "Tokyo",
    industry: "Information Technology",
    salary: "¥250,000–¥300,000 monthly",
    jlpt: "N3 preferred",
    description:
      "Provide helpdesk and technical support to office staff, set up computers and network devices, and troubleshoot software issues. This is a fictional sample listing.",
    url: "",
  },
  {
    id: "demo-2",
    title: "Production Technician",
    company: "Example Manufacturing Co.",
    location: "Osaka",
    industry: "Manufacturing",
    salary: "¥220,000–¥270,000 monthly",
    jlpt: "N4 preferred",
    description:
      "Operate and monitor production machines, follow quality checklists, and report defects. This is a fictional sample listing.",
    url: "",
  },
  {
    id: "demo-3",
    title: "Automobile Maintenance Technician",
    company: "Example Motors Co.",
    location: "Nagoya",
    industry: "Automotive",
    salary: "¥230,000–¥290,000 monthly",
    jlpt: "N3 preferred",
    description:
      "Inspect, service, and repair vehicles, and explain maintenance work to customers. This is a fictional sample listing.",
    url: "",
  },
  {
    id: "demo-4",
    title: "Hotel Service Associate",
    company: "Example Hospitality Co.",
    location: "Kyoto",
    industry: "Hospitality",
    salary: "¥210,000–¥260,000 monthly",
    jlpt: "N3 preferred",
    description:
      "Welcome guests, handle check-in and check-out, and assist with reservations and guest requests. This is a fictional sample listing.",
    url: "",
  },
  {
    id: "demo-5",
    title: "Warehouse Associate",
    company: "Example Logistics Co.",
    location: "Fukuoka",
    industry: "Logistics",
    salary: "¥210,000–¥250,000 monthly",
    jlpt: "N4 preferred",
    description:
      "Receive, sort, and pack goods, and keep inventory records accurate. This is a fictional sample listing.",
    url: "",
  },
];

function stripHtml(value: string) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function mapIndustry(category: string, title: string) {
  const text = `${category} ${title}`.toLowerCase();
  if (/software|it |engineer|technology|developer|computer|data/.test(text)) {
    return "Information Technology";
  }
  if (/manufactur|factory|production|technician/.test(text)) {
    return "Manufacturing";
  }
  if (/automotive|motor|vehicle|car /.test(text)) {
    return "Automotive";
  }
  if (/hotel|hospitality|tourism|restaurant|service/.test(text)) {
    return "Hospitality";
  }
  if (/warehouse|logistic|supply|transport|delivery/.test(text)) {
    return "Logistics";
  }
  if (/electronic|electrical|maintenance/.test(text)) {
    return "Electronics";
  }
  return "Other";
}

export async function GET(request: Request) {
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;
  const url = new URL(request.url);
  const search = url.searchParams.get("search")?.trim() ?? "";
  const location = url.searchParams.get("location")?.trim() ?? "";

  if (appId && appKey) {
    const params = new URLSearchParams({
      app_id: appId,
      app_key: appKey,
      results_per_page: "50",
      "content-type": "application/json",
    });
    if (search) params.set("what", search);
    if (location) params.set("where", location);

    let response: Response;
    try {
      response = await fetch(
        `https://api.adzuna.com/v1/api/jobs/jp/search/1?${params}`,
        {
          headers: { Accept: "application/json" },
          signal: AbortSignal.timeout(8000),
        },
      );
    } catch (error) {
      const timedOut =
        error instanceof DOMException && error.name === "TimeoutError";
      console.error("Adzuna job request failed.", {
        errorType: error instanceof Error ? error.name : "UnknownError",
        timedOut,
      });
      return Response.json(
        {
          error: timedOut
            ? "Live job listings took too long to respond. Please try again."
            : "Live job listings are temporarily unavailable. Please try again.",
        },
        { status: timedOut ? 504 : 503 },
      );
    }

    if (!response.ok) {
      console.error(`Adzuna returned HTTP ${response.status}.`);
      return Response.json(
        { error: "Live job listings are temporarily unavailable. Please try again." },
        { status: 502 },
      );
    }

    let data: {
      results?: Array<{
        id: string;
        title: string;
        company?: { display_name?: string };
        location?: { display_name?: string };
        category?: { label?: string };
        salary_min?: number;
        salary_max?: number;
        salary_is_predicted?: number | string | boolean;
        description?: string;
        redirect_url?: string;
        created?: string;
      }>;
    };
    try {
      data = await response.json();
    } catch (error) {
      console.error("Adzuna returned invalid JSON.", error);
      return Response.json(
        { error: "The job provider returned unreadable data. Please try again." },
        { status: 502 },
      );
    }

    if (!Array.isArray(data.results)) {
      console.error("Adzuna response did not contain a results list.");
      return Response.json(
        { error: "The job provider returned an invalid response. Please try again." },
        { status: 502 },
      );
    }

    const jobs = data.results.map((job) => {
      const title = job.title || "Untitled position";
      const category = job.category?.label || "";
      const salaryMin = job.salary_min;
      const salaryMax = job.salary_max;
      let salary = "Salary not provided";

      if (salaryMin && salaryMax) {
        salary = `¥${Math.round(salaryMin).toLocaleString("en-JP")}–¥${Math.round(salaryMax).toLocaleString("en-JP")}`;
      } else if (salaryMin) {
        salary = `From ¥${Math.round(salaryMin).toLocaleString("en-JP")}`;
      } else if (salaryMax) {
        salary = `Up to ¥${Math.round(salaryMax).toLocaleString("en-JP")}`;
      }

      return {
        id: String(job.id),
        title,
        company: job.company?.display_name || "Employer not listed",
        location: job.location?.display_name || "Japan",
        industry: mapIndustry(category, title),
        salary,
        jlpt: "Check the vacancy for Japanese language requirements",
        description:
          stripHtml(job.description || "") ||
          "See the original vacancy for the complete job description.",
        url: job.redirect_url || "",
        salaryMin: salaryMin ?? null,
        salaryMax: salaryMax ?? null,
        salaryIsPredicted:
          job.salary_is_predicted === true ||
          job.salary_is_predicted === 1 ||
          job.salary_is_predicted === "1",
        createdAt: job.created || null,
      };
    });

    return Response.json(
      {
        jobs,
        source: "live",
        provider: "Adzuna",
        fetchedAt: new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
        },
      },
    );
  }

  return Response.json({
    jobs: demoJobs,
    source: "demo",
    provider: "Fictional demonstration data",
    fetchedAt: new Date().toISOString(),
    notice:
      "Live vacancies are not configured yet. Showing fictional demo listings.",
  });
}
