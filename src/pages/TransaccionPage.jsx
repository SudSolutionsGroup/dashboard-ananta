import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import TransaccionLayer from "../components/TransaccionLayer";
import { useParams } from "react-router-dom";

const TransaccionPage = () => {
  const { id } = useParams(); // Extrae el parámetro de la URL
  
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='Transacciones' />

        {/* BlankPageLayer */}
        <TransaccionLayer clienteId={id} /> {/* Pasa el id como prop */}
      </MasterLayout>
    </>
  );
};

export default TransaccionPage;