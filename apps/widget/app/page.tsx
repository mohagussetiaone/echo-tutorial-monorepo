import { Button } from "@workspace/ui/components/button";
import { add } from "@workspace/math/add";

export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Hello App 2</h1>
        <Button size="sm">Button</Button>
        <p>{add(7, 2)}</p>
      </div>
    </div>
  );
}
