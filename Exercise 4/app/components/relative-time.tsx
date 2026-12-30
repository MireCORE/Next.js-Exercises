type RelativeTimeProps = {
  date: string;
};

export function RelativeTime({ date }: RelativeTimeProps) {
  return (
    <time dateTime={date}>
      {new Date(date).toLocaleString()}
    </time>
  );
}
