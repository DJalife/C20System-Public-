function DownloadButton({ usuario_id }) {
  const fetchFile = async () => {
    const response = await fetch("/api/downloadC20", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario_id }),
    });

    if (!response.ok) {
      alert("Error descargando el archivo");
      return;
    }

    // Convert to Blob
    const blob = await response.blob();

    // Create a temporary download link
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `C20-${usuario_id}.xlsx`; // Name shown to the user
    document.body.appendChild(a);
    a.click();

    // Cleanup
    a.remove();
    window.URL.revokeObjectURL(url);
  };

  return (
    <button className="botonDescargar" onClick={fetchFile}>
      Descargar
    </button>
  );
}

const columns = [
  { field: "nombre", headerName: "NOMBRE", width: 600 },
  { field: "estado", headerName: "ESTADO", width: 300 },
  {
    field: "descargar",
    headerName: "DESCARGAR",
    width: 200,
    renderCell: (params) => (
      <DownloadButton usuario_id={params.row.usuario_id} />
    ),
    disableClickEventBubbling: true,
  },
];

export { columns };
