import TablaTransacciones from "./child/TablaTransacciones";
import PaypalMetrics from "./child/PaypalMetrics";

const TransaccionesLayer = () => {
  return (
    <>
      < PaypalMetrics/>
      < TablaTransacciones/>
    </>
  )
  ;
};

export default TransaccionesLayer;
