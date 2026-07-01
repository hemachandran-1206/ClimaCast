import { format } from "date-fns";
import { motion } from "framer-motion";

export default function ForecastRow({ forecast }: { forecast: any[] }) {
  return (
    <motion.div
      className="flex gap-3 mt-6 px-2 overflow-x-auto snap-x snap-mandatory scrollbar-thin"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.15 }
        }
      }}
    >
      {forecast.map((day, index) => {
        const date = new Date(day.dt * 1000);
        const dayName = format(date, "EEE");
        const icon = day.weather[0].icon;
        const tempMax = Math.round(day.main.temp_max);
        const tempMin = Math.round(day.main.temp_min);

        return (
          <motion.div
            key={index}
            className="flex flex-col items-center p-3 bg-white/80 rounded-lg min-w-[72px] text-sm shadow snap-start flex-shrink-0"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
          >
            <span className="font-semibold">{dayName}</span>
            <img
              src={`http://openweathermap.org/img/wn/${icon}.png`}
              alt="icon"
              className="w-10 h-10 bg-blue-100 rounded-full p-1"
            />
            <span>{tempMax}° / {tempMin}°</span>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
