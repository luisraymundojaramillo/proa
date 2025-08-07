import AppAreaChart from "@/components/AppAreaChart";
import AppBarChart from "@/components/AppBarChart";
import AppCard from "@/components/AppCard";
import AppLineChart from "@/components/AppLineChart";
import AppLineChartSurvey from "@/components/AppLineChartSurvey";
import AppPieChart from "@/components/AppPieChart";
import CardSummary from "./components/CardSummary/CardSummary";
import { BookOpenCheck, Cctv, UsersRound, Waypoints } from "lucide-react";


const dataCardsSumary = [
  {
    icon: UsersRound,
    total: "12,450",
    average: 30,
    title: "Encuestas capturadas",
    tooltipText: "Ver la lista de encuestas capturadas"
  },
  {
    icon: Waypoints,
    total: "4.34%",
    average: 3,
    title: "Total encuestas dia",
    tooltipText: "Lista encuestas capturadas el dia de hoy"
  },
  {
    icon: BookOpenCheck,
    total: "34",
    average: 1,
    title: "Total encuestas en captura",
    tooltipText: "Encuestas en proceso de captura"
  },
  {
    icon: Cctv,
    total: "4",
    average: 71,
    title: "Total encuestas faltantes",
    tooltipText: "Encuestas pendientes"
  },
]


const Homepage = () => { 
  return (

        

    <div>
      <div>HomePage dashboard</div>
    {/* <div>
      <h2 className="text-2xl mb-4">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"> */}
        
        {/* --CARDS ORIGINAL */}
        {/*  
          <CardSummary
          icon={UsersRound}
          total="12,450"
          average={15}
          title="Companies created"
          tooltipText="See all companies created"
        />
        <CardSummary 
          icon={Waypoints}
          total="45.34%"
          average={80}
          title="Total encuestas dia"
          tooltipText="Encuestas capturadas el dia de hoy"
        />
        <CardSummary 
          icon={BookOpenCheck}
          total="4.34%"
          average={2}
          title="Total encuestas en captura"
          tooltipText="Encuestas en proceso de captura"
        /> */}
          {/* --CARDS MODIFICADO */}
          
          {/* {
            dataCardsSumary.map(({icon, total, average, title, tooltipText}) => (
              <CardSummary
              key={title}
              icon={icon}
              total={total}              
              average={average}
              title={title}
              tooltipText={tooltipText}
              />
            )
            )
          }        
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4">
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span 2xl:col-span-2"><AppLineChartSurvey/></div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span 2xl:col-span-2">
        <div className="grid grid-cols-5 gap-2 text-center text-sm ">
          <div className="bg-sky-50 hover:font-bold hover:text-red-600 rounded-lg">50</div>
          <div className="bg-sky-100 hover:font-bold rounded-md">100</div>
          <div className="bg-sky-200 hover:font-bold rounded-md">200</div>
          <div className="bg-sky-300 hover:font-bold rounded-md">300</div>
          <div className="bg-sky-400 hover:font-bold rounded-md">400</div>
          <div className="bg-sky-500 hover:font-bold rounded-md">500</div>
          <div className="bg-sky-600 hover:font-bold rounded-md">600</div>
          <div className="bg-sky-700 hover:font-bold rounded-md">700</div>
          <div className="bg-sky-800 hover:font-bold rounded-md">800</div>
          <div className="bg-sky-900 hover:font-bold rounded-md">900</div>
          <div className="bg-sky-950 hover:font-bold rounded-md">950</div>
        </div>        
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span 2xl:col-span-2"><AppBarChart/></div>
      <div className="bg-primary-foreground p-4 rounded-lg "><AppPieChart/></div>
      <div className="bg-primary-foreground p-4 rounded-lg "><AppCard/></div>
      <div className="bg-primary-foreground p-4 rounded-lg ">Test4</div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span 2xl:col-span-2"><AppAreaChart/></div>
      <div className="bg-primary-foreground p-4 rounded-lg ">Test</div>
      <div className="bg-primary-foreground p-4 rounded-lg "><AppPieChart/></div>
      <div className="bg-primary-foreground p-4 rounded-lg ">Test4</div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span 2xl:col-span-2"><AppLineChart/></div>
    </div> */}
    </div>
  )
}

export default Homepage;