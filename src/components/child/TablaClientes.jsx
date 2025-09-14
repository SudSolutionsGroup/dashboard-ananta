import { useEffect, useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
} from "@tanstack/react-table";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const TablaClientes = () => {
  const [clientes, setClientes] = useState([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [sorting, setSorting] = useState([
    {
      id: "id_cliente",
      desc: true,
    },
  ]);
  const [globalFilter, setGlobalFilter] = useState("");

  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/clientes`);
      setClientes(response.data);
    } catch (err) {
      console.error("Error al obtener los datos de clientes:", err);
    }
  };

  const getEstadoColor = (estadoId) => {
    switch (estadoId) {
      case 1:
        return "bg-success-focus text-success-main";
      case 2:
        return "bg-danger-focus text-danger-main";
      case 3:
        return "bg-warning-focus text-warning-main";
      default:
        return "bg-gray-200 text-gray-600";
    }
  };

  const handleDeleteCliente = async (clienteId) => {
    setIsDeleting(true);
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/clientes/${clienteId}`);
      setClientes(clientes.filter((cliente) => cliente.id_cliente !== clienteId));
      Swal.fire({
        icon: "success",
        title: "¡Eliminado!",
        text: "El cliente ha sido eliminado.",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (error) {
      console.error("Error al eliminar el cliente:", error);
      Swal.fire({
        icon: "error",
        title: "¡Error!",
        text: "Hubo un problema al eliminar el cliente.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const confirmDelete = (cliente) => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: `¿Deseas eliminar al cliente ${cliente.nombre_cliente}? Esta acción no se puede deshacer.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        handleDeleteCliente(cliente.id_cliente);
      }
    });
  };

const columns = useMemo(
  () => [
    {
      header: "ID",
      accessorKey: "id_cliente",
    },
    {
      header: "Nombre",
      accessorKey: "nombre_cliente",
    },
    {
      header: "Fecha",
      accessorKey: "fecha_contacto",
      cell: (info) =>
        format(new Date(info.getValue()), "dd MMM yyyy, HH:mm", { locale: es }),
    },
    {
      header: "Producto",
      accessorKey: "nombre_producto",
      cell: (info) => (
        <Link
          to={`/${info.getValue().toLowerCase().replace(/\s/g, '-')}`}
          className="text-success text-decoration-underline"
        >
          {info.getValue()}
        </Link>
      ),
    },
    {
      header: "Empresa",
      accessorKey: "empresa",
      cell: (info) => (
        <div className="text-truncate" style={{ maxWidth: '150px' }} title={info.getValue()}>
          {info.getValue()}
        </div>
      ),
    },
    {
      header: "Abierto",
      accessorKey: "opened_at",
      cell: (info) => (
        <div className="d-flex justify-content-center">
          {info.getValue() ? (
            <Icon 
              icon="mdi:check-circle" 
              className="fs-4 text-success" 
              title="Abierto"
            />
          ) : (
            <Icon 
              icon="mdi:close-circle" 
              className="fs-4 text-danger" 
              title="Cerrado"
            />
          )}
        </div>
      ),
    },
    {
      header: "País",
      accessorKey: "nombre_pais",
      cell: (info) => (
        <div className="d-flex align-items-center">
          {info.row.original.id_pais === 1 && <Icon icon="emojione-v1:flag-for-mexico" width="24" />}
          {info.row.original.id_pais === 2 && <Icon icon="emojione-v1:flag-for-colombia" width="24" />}
          {info.row.original.id_pais === 3 && <Icon icon="emojione-v1:flag-for-united-states" width="24" />}
          <span className="ms-2">{info.getValue()}</span>
        </div>
      ),
    },
    {
      header: "Estado",
      accessorKey: "nombre_estado_contacto",
      cell: (info) => (
        <span
          className={`px-24 py-4 rounded-pill fw-medium text-sm ${getEstadoColor(
            info.row.original.id_estado_contacto
          )}`}
        >
          {info.getValue()}
        </span>
      ),
    },
    {
      header: "Acción",
      id: "acciones",
      enableSorting: false,
      cell: (info) => (
        <div className="d-flex align-items-center gap-2">
          <Link
            to={`/cliente/${info.row.original.id_cliente}`}
            className="btn btn-sm btn-outline-primary"
          >
            <Icon icon="ic:outline-remove-red-eye" className="fs-5" />
          </Link>
          <button
            onClick={() => confirmDelete(info.row.original)}
            className="btn btn-sm btn-outline-danger"
          >
            <Icon icon="ic:outline-delete" className="fs-5" />
          </button>
        </div>
      ),
    },
  ],
  []
);

  const table = useReactTable({
    data: clientes,
    columns,
    state: {
      sorting,
      globalFilter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="card basic-data-table">
      <div className='card-header d-flex justify-content-between align-items-center'>
        <h5 className='card-title mb-0'>Listado de Clientes</h5>
        <div className="search-container">
          <input
            type="text"
            value={globalFilter ?? ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Buscar en la tabla..."
            className="form-control"
          />
        </div>
      </div>
      <div className="card-body" style={{ overflowX: 'auto' }}> {/* <--- Aquí se aplica el estilo */}
        <table className="table bordered-table mb-0">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} colSpan={header.colSpan}>
                    {header.isPlaceholder ? null : (
                      <div
                        {...{
                          className: header.column.getCanSort()
                            ? "cursor-pointer select-none"
                            : "",
                          onClick: header.column.getToggleSortingHandler(),
                        }}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {{
                          asc: " 🔼",
                          desc: " 🔽",
                        }[header.column.getIsSorted()] ?? null}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="text-center">
                  No hay datos disponibles
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TablaClientes;