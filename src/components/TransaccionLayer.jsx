import TransaccionCard from "./child/TransaccionCard";

const TransaccionLayer = ({ clienteId }) => {
  return (
    <div className="container-fluid py-4">
      <div className="row">
        <div className="col-12">
          <TransaccionCard clienteId={clienteId} />
        </div>
      </div>
    </div>
  );
};

export default TransaccionLayer;