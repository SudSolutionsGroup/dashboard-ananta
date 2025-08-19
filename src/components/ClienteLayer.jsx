import { useParams } from "react-router-dom";
import ClienteCard from "./child/ClienteCard";

const ClienteLayer = () => {
     const { id } = useParams();
  return (
    <>
      <ClienteCard clienteId={id} />
    </>
  )
  ;
};

export default ClienteLayer;
