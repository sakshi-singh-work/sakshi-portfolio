type ExperiencePeriod = {
  start: string;
  end?: string; // undefined means Present
};

export type CareerDuration = {
  years: number;
  months: number;
  totalMonths: number;
  yearsDecimal: string;
  labelVerbose: string;
};

const experiences: ExperiencePeriod[] = [
  {
    start: "2018-11",
    end: "2020-03",
  },
  {
    start: "2022-07",
    end: "2024-08",
  },
  {
    start: "2024-08",
  },
];

function monthDiff(start: Date, end: Date) {
  return (
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth())
  );
}

export function computeTotalExperience(): CareerDuration {
  const now = new Date();

  let totalMonths = 0;

  experiences.forEach((exp) => {
    const [sy, sm] = exp.start.split("-").map(Number);

    const start = new Date(sy, sm - 1);

    let end: Date;

    if (exp.end) {
      const [ey, em] = exp.end.split("-").map(Number);
      end = new Date(ey, em - 1);
    } else {
      end = now;
    }

    totalMonths += monthDiff(start, end);
  });

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  return {
    years,
    months,
    totalMonths,
    yearsDecimal: (totalMonths / 12).toFixed(1),
    labelVerbose: `${years} ${
      years === 1 ? "year" : "years"
    }, ${months} ${months === 1 ? "month" : "months"}`,
  };
}