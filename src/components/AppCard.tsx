import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function AppCard() {
  return (
    <Card className="w-full h-full text-center">
      <CardHeader className="">
        <CardTitle>Mi tarjeta</CardTitle>
        <CardDescription>Descripción breve</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Contenido principal de la tarjeta.</p>
      </CardContent>
      <CardFooter className="text-gray-500">
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia earum doloribus repudiandae consequatur nisi nihil omnis tempore porro autem. Tenetur quam sed odit. Delectus impedit temporibus saepe tempora praesentium deserunt!</p>
      </CardFooter>
    </Card>
  );
}
