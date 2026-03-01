export function formatCanadianDate(date: Date) {
     const formatter = new Intl.DateTimeFormat("en-CA", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "America/Toronto",
          hour12: false,
     });
     return formatter.format(date);
}
