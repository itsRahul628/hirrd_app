import * as React from "react";

export const Textarea = React.forwardRef(({ className = "", ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={
        "flex min-h-[80px] w-full rounded-md border border-input bg-green-950 px-3 m-2 p-2 text-sm " +
        "placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 " +
        "focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed " +
        "disabled:opacity-50 " +
        className
      }
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";
