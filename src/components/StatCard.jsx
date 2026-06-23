import {motion} from "framer-motion";
function StatCard({ title, value ,trend}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      whileHover={{
        scale: 1.05,
      }}
      transition={{
        duration:0.2,
      }}
      style={{
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "12px",
        border: "1px solid #ddd",
        boxShadow: "0 12px 30px rgba(94, 42, 3, 0.69)"
      }}
    >
      <h3
        style={{
          color: "black",
          marginBottom: "10px",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          color: "black",
          fontSize: "40px",
          fontWeight: "bold",
        }}
      >
        {value}
      </h1>
      <h4 style={{color:"#22c55e",marginBottom:"7px"}}>
        {trend}
      </h4>
    </motion.div>
  );
}

export default StatCard;