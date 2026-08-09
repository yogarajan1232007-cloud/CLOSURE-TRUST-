import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function SummaryCard({
  title,
  value,
  icon: Icon,
  color,
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="shadow-sm hover:shadow-xl transition-all">
        <CardContent className="p-6 flex justify-between items-center">

          <div>
            <p className="text-slate-500 text-sm">
              {title}
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {value}
            </h2>
          </div>

          <div className={`rounded-xl p-3 ${color}`}>
            <Icon className="h-7 w-7 text-white" />
          </div>

        </CardContent>
      </Card>
    </motion.div>
  );
}