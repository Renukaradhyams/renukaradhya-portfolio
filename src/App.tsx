import { MotionConfig } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const App = ({ path }: { path: string }) => (
  <MotionConfig reducedMotion="user">
    <Toaster />
    {path === "/" || path === "/index.html" ? <Index /> : <NotFound />}
  </MotionConfig>
);

export default App;
