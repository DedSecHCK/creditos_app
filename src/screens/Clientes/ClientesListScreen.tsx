import React, { useState, useEffect, useCallback } from "react";
import { Cliente } from "../../types";
import { clienteService, creditoService } from "../../dbService";
import Modal from "../../components/ui/Modal";
import FormCliente from "../../components/ui/FormCliente";
import Button from "../../components/ui/Button";

const ClientesListScreen: React.FC = () => {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCliente, setEditingCliente] = useState<Cliente | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const fetchClientes = useCallback(async () => {
    setLoading(true);
    const data = await clienteService.getAll();
    setClientes(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchClientes();
  }, [fetchClientes]);

  const handleOpenModalForCreate = () => {
    setEditingCliente(null);
    setIsModalOpen(true);
  };

  const handleOpenModalForEdit = (cliente: Cliente) => {
    setEditingCliente(cliente);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCliente(null);
  };

  const handleSave = async (
    data: Omit<Cliente, "id" | "cliente_code"> & { id?: number }
  ) => {
    await clienteService.save(data);
    fetchClientes();
    setMessage(data.id ? "Cliente actualizado con éxito." : "Cliente creado con éxito.");
    setTimeout(() => setMessage(null), 3000);
    handleCloseModal();
  };

  const handleDelete = async (id: number) => {
    const allCreditos = await creditoService.getAll();
    const clientHasCredits = allCreditos.some(credito => credito.cliente_id === id);

    if (clientHasCredits) {
      alert("No se puede eliminar el cliente porque tiene créditos asociados. Por favor, gestione o elimine los créditos primero.");
      return;
    }

    if (window.confirm("¿Estás seguro de que deseas eliminar este cliente?")) {
      await clienteService.remove(id);
      fetchClientes();
      setMessage("Cliente eliminado.");
      setTimeout(() => setMessage(null), 3000);
    }
  };

  if (loading) return <div className="animate-pulse" style={{textAlign: 'center', padding: '40px'}}>Cargando clientes...</div>;

  return (
    <div className="animate-slide-up">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>Clientes</h2>
        <Button onClick={handleOpenModalForCreate}>
          Agregar Cliente
        </Button>
      </div>

      {message && <div className="alert-success">{message}</div>}

      <section>
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Documento</th>
              <th>Teléfono</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map(cliente => (
              <tr key={cliente.id}>
                <td>{cliente.cliente_code}</td>
                <td>{cliente.nombre}</td>
                <td>{cliente.documento}</td>
                <td>{cliente.telefono || "N/A"}</td>
                <td>
                  <Button variant="secondary" onClick={() => handleOpenModalForEdit(cliente)}>Editar</Button>
                  <Button variant="danger" onClick={() => handleDelete(cliente.id)}>Eliminar</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {clientes.length === 0 && <p style={{ textAlign: "center", padding: "20px" }}>No hay clientes registrados.</p>}
      </section>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingCliente ? "Editar Cliente" : "Nuevo Cliente"}>
        <FormCliente clienteToEdit={editingCliente} onSave={handleSave} onCancel={handleCloseModal} />
      </Modal>
    </div>
  );
};

export default ClientesListScreen;