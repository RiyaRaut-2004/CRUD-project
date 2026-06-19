import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Pencil,
  Trash2,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const CrudApi = () => {
  const [info, setInfo] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const itemsPerPage = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const [formData, setFormData] = useState({
    title: "",
    body: "",
  });

  // ================= FETCH DATA =================
  const getData = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/posts?_limit=24",
      );

      setInfo(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= CREATE / EDIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.body.trim()) return;

    // EDIT
    if (editId !== null) {
      const updatedData = info.map((item) =>
        item.id === editId ? { ...item, ...formData } : item,
      );

      setInfo(updatedData);
      setEditId(null);

      setFormData({
        title: "",
        body: "",
      });

      return;
    }

    // CREATE
    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        formData,
      );

      setInfo([{ ...res.data, id: Date.now() }, ...info]);

      setFormData({
        title: "",
        body: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);

      setInfo(info.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  // ================= EDIT =================
  const handleEdit = (item) => {
    setFormData({
      title: item.title,
      body: item.body,
    });

    setEditId(item.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ================= SEARCH =================
  const filteredData = useMemo(() => {
    return info.filter(
      (item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.body.toLowerCase().includes(search.toLowerCase()),
    );
  }, [info, search]);

  // ================= PAGINATION =================
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = currentPage * itemsPerPage;

  const currentData = filteredData.slice(startIndex, endIndex);

  return (
    <div
      className="min-vh-100 py-4 px-3"
      style={{
        background:
          "linear-gradient(135deg, #0f172a 0%, #111827 50%, #1e293b 100%)",
      }}
    >
      <div className="container">
        {/* ================= HEADER ================= */}
        <div className="text-center mb-3">
          <h1 className="fw-bold text-white mb-1" style={{ fontSize: "2rem" }}>
            React CRUD
          </h1>
        </div>

        {/* ================= TOP SECTION ================= */}
        <div className="row g-4 mb-5">
          {/* FORM */}
          <div className="col-lg-8">
            <div
              className="p-4 rounded-4 shadow-lg h-100"
              style={{
                background: "rgba(17, 24, 39, 0.8)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div className="d-flex align-items-center gap-2 mb-4">
                <FileText className="text-info" />
                <h4 className="text-white mb-0">
                  {editId !== null ? "Edit Post" : "Create New Post"}
                </h4>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label text-light fw-semibold">
                    Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    placeholder="Enter title..."
                    value={formData.title}
                    onChange={handleChange}
                    className="form-control bg-dark text-white border-secondary py-1"
                    style={{
                      borderRadius: "14px",
                    }}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label text-light fw-semibold">
                    Description
                  </label>

                  <textarea
                    rows="1"
                    name="body"
                    value={formData.body}
                    onChange={handleChange}
                    className="form-control bg-dark text-white border-secondary"
                    style={{
                      borderRadius: "14px",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-info text-dark fw-bold px-2 py-1"
                  style={{
                    borderRadius: "14px",
                    minWidth: "170px",
                  }}
                >
                  {editId !== null ? "Update Post" : "Create Post"}
                </button>
              </form>
            </div>
          </div>

          {/* SEARCH */}
          <div className="col-lg-4">
            <div
              className="p-4 rounded-4 shadow-lg h-100"
              style={{
                background: "rgba(17, 24, 39, 0.8)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div className="d-flex align-items-center gap-2 mb-4">
                <Search className="text-info" />
                <h4 className="text-white mb-0">Search Posts</h4>
              </div>
              <label htmlFor="search" className="text-white mb-3">
                Search
              </label>
              <input
                type="text"
                placeholder="Search title or body..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="form-control bg-dark text-white border-secondary py-2"
                style={{
                  borderRadius: "14px",
                }}
              />

              <div className="mt-4">
                <div
                  className="p-2 rounded-4"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(6,182,212,0.15), rgba(59,130,246,0.15))",
                    border: "1px solid rgba(6,182,212,0.2)",
                  }}
                >
                  <span className="text-light me-4">Total Available Posts</span>
                  <span className="text-info fw-bold">
                    {filteredData.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= CARDS ================= */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-info"></div>
          </div>
        ) : (
          <div className="row g-4">
            {currentData.map((item) => (
              <div className="col-lg-4 col-md-6" key={item.id}>
                <div
                  className="h-100 p-4 rounded-4 shadow-lg position-relative overflow-hidden"
                  style={{
                    background: "rgba(17, 24, 39, 0.85)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    transition: "0.3s",
                    cursor: "pointer",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <span
                      className="badge bg-info text-dark fw-bold px-3 py-2"
                      style={{
                        borderRadius: "10px",
                      }}
                    >
                      #{item.id}
                    </span>
                  </div>

                  <h5
                    className="text-white fw-bold mb-3"
                    style={{
                      lineHeight: "1.5",
                    }}
                  >
                    {item.title}
                  </h5>

                  <p
                    className="text-secondary mb-4"
                    style={{
                      minHeight: "80px",
                    }}
                  >
                    {item.body}
                  </p>

                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-outline-info flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                      style={{
                        borderRadius: "12px",
                      }}
                      onClick={() => handleEdit(item)}
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      className="btn btn-outline-danger flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                      style={{
                        borderRadius: "12px",
                      }}
                      onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ================= PAGINATION ================= */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-center mt-5">
            <div
              className="d-flex align-items-center gap-2 p-3 rounded-4"
              style={{
                background: "rgba(17, 24, 39, 0.9)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <button
                className="btn btn-dark"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
                style={{
                  borderRadius: "12px",
                }}
              >
                <ChevronLeft />
              </button>

              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`btn ${
                    currentPage === index + 1
                      ? "btn-info text-dark fw-bold"
                      : "btn-dark text-light"
                  }`}
                  style={{
                    width: "45px",
                    height: "45px",
                    borderRadius: "12px",
                  }}
                >
                  {index + 1}
                </button>
              ))}

              <button
                className="btn btn-dark"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
                style={{
                  borderRadius: "12px",
                }}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CrudApi;
