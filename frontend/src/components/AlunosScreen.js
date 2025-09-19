import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { 
    Section, 
    Toolbar, 
    TableContainer, 
    FilterBar, 
    FilterGroup, 
    FilterInput, 
    FilterSelect, 
    ActionButton 
} from '../StyledComponents';

// Componente Modal para edição
const Modal = ({ isOpen, onClose, children }) => {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    
    if (!isOpen) return null;

    const modalStyle = {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: 'white',
        padding: '30px 40px',
        borderRadius: '8px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
        zIndex: 1000,
        width: '90%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflowY: 'auto'
    };

    const overlayStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        zIndex: 999
    };

    const formRowStyle = {
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: '20px',
        marginBottom: '15px'
    };
    
    const formFieldStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '5px'
    };

    const inputStyle = {
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        fontSize: '14px'
    };

    const selectStyle = { ...inputStyle, backgroundColor: 'white' };

    const buttonContainerStyle = {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '10px',
        marginTop: '30px',
        paddingTop: '20px',
        borderTop: '1px solid #eee'
    };

    return (
        <div style={overlayStyle} onClick={onClose}>
            <div style={modalStyle} onClick={e => e.stopPropagation()}>
                {React.cloneElement(children, { formRowStyle, formFieldStyle, buttonContainerStyle, inputStyle, selectStyle })}
            </div>
        </div>
    );
};


const AlunosScreen = () => {
    const [alunos, setAlunos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    
    const [notaFilter, setNotaFilter] = useState('');
    const [progressoFilter, setProgressoFilter] = useState('');
    const [situacaoFilter, setSituacaoFilter] = useState('');
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAluno, setEditingAluno] = useState(null);

    const fetchAlunos = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                search: searchTerm,
                nota: notaFilter,
                progresso: progressoFilter,
                situacao: situacaoFilter
            });
            
            const response = await axios.get(`http://localhost:5000/api/alunos?${params.toString()}`);
            setAlunos(response.data);
        } catch (error) {
            console.error("Erro ao buscar alunos:", error);
            alert('Não foi possível carregar os alunos.');
        } finally {
            setLoading(false);
        }
    }, [searchTerm, notaFilter, progressoFilter, situacaoFilter]);

    useEffect(() => {
        fetchAlunos();
    }, [fetchAlunos]);

    const handleEdit = (aluno) => {
        setEditingAluno(aluno);
        setIsModalOpen(true);
    };

    const handleSave = async (alunoParaSalvar) => {
        if (!alunoParaSalvar || !alunoParaSalvar.identificador) {
            alert("Erro: Dados do aluno inválidos.");
            return;
        }
        try {
            await axios.put(`http://localhost:5000/api/alunos/${alunoParaSalvar.identificador}`, alunoParaSalvar);
            alert('Aluno atualizado com sucesso!');
            closeModal();
            fetchAlunos();
        } catch (error) {
            console.error("Erro ao salvar aluno:", error);
            const errorMessage = error.response?.data?.error || 'Não foi possível atualizar o aluno. Verifique a consola para mais detalhes.';
            alert(errorMessage);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingAluno(null);
    };

    const handleDownload = async (currentSearchTerm) => {
        try {
            const response = await axios.get(`http://localhost:5000/api/alunos/download?search=${currentSearchTerm}`, {
                responseType: 'blob',
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            const contentDisposition = response.headers['content-disposition'];
            let filename = "Alunos.xlsx";
            if (contentDisposition) {
                const filenameMatch = contentDisposition.match(/filename="(.+)"/);
                if (filenameMatch && filenameMatch.length === 2) {
                    filename = filenameMatch[1];
                }
            }
            link.href = url;
            link.setAttribute('download', filename);
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
        } catch (error) {
            console.error("Erro ao baixar arquivo:", error);
            alert('Não foi possível baixar o arquivo.');
        }
    };

    const handleClearFilters = () => {
        setSearchTerm('');
        setNotaFilter('');
        setProgressoFilter('');
        setSituacaoFilter('');
    };

    return (
        <Section>
            <h2>Gerenciar Alunos</h2>
            <p>Filtre, pesquise e gerencie os alunos cadastrados no sistema.</p>

            <FilterBar>
                <FilterGroup>
                    <label htmlFor="search">Nome ou Email</label>
                    <FilterInput
                        id="search"
                        type="text"
                        placeholder="Buscar..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </FilterGroup>
                <FilterGroup>
                    <label htmlFor="nota">Nota</label>
                    <FilterInput
                        id="nota"
                        type="number"
                        placeholder="Ex: 7"
                        value={notaFilter}
                        onChange={(e) => setNotaFilter(e.target.value)}
                    />
                </FilterGroup>
                <FilterGroup>
                    <label htmlFor="progresso">Progresso</label>
                    <FilterInput
                        id="progresso"
                        type="text"
                        placeholder="Ex: 100%"
                        value={progressoFilter}
                        onChange={(e) => setProgressoFilter(e.target.value)}
                    />
                </FilterGroup>
                <FilterGroup>
                    <label htmlFor="situacao">Situação</label>
                    <FilterSelect id="situacao" value={situacaoFilter} onChange={(e) => setSituacaoFilter(e.target.value)}>
                        <option value="">Todas</option>
                        <option value="Aprovado">Aprovado</option>
                        <option value="Reprovado">Reprovado</option>
                        <option value="Não Avaliado">Não Avaliado</option>
                    </FilterSelect>
                </FilterGroup>
                <ActionButton onClick={handleClearFilters} style={{ flexShrink: 0, minWidth: '150px' }}>
                    Limpar Filtros
                </ActionButton>
            </FilterBar>

            <Toolbar>
                <ActionButton onClick={fetchAlunos}>Atualizar Lista</ActionButton>
                <ActionButton onClick={() => handleDownload(searchTerm)}>Baixar Resultado (.xlsx)</ActionButton>
            </Toolbar>

            <TableContainer>
                {loading ? <p style={{textAlign: 'center', padding: '20px'}}>Carregando...</p> : (
                    <table className="alunos-table">
                        <thead>
                            <tr>
                                <th>Nome Completo</th>
                                <th>Email</th>
                                <th>Produto</th>
                                <th>Nota</th>
                                <th>Progresso</th>
                                <th>Situação</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {alunos.length > 0 ? alunos.map(aluno => (
                                <tr key={aluno.identificador}>
                                    <td data-label="Nome">{aluno.nome_completo}</td>
                                    <td data-label="Email">{aluno.email}</td>
                                    <td data-label="Produto">{aluno.produto ?? 'N/A'}</td>
                                    <td data-label="Nota">{aluno.nota ?? 'N/A'}</td>
                                    <td data-label="Progresso">{aluno.progresso ?? 'N/A'}</td>
                                    <td data-label="Situação">{aluno.situacao}</td>
                                    <td data-label="Ações"><button onClick={() => handleEdit(aluno)}>Editar</button></td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>Nenhum aluno encontrado.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </TableContainer>

            <Modal isOpen={isModalOpen} onClose={closeModal}>
                <EditForm aluno={editingAluno} onSave={handleSave} onCancel={closeModal} />
            </Modal>
        </Section>
    );
};

// Componente separado para o formulário de edição
const EditForm = ({ aluno, onSave, onCancel, ...props }) => {
    const [formData, setFormData] = useState({});

    useEffect(() => {
        // Garante que o formulário é preenchido ou limpo quando o aluno muda
        setFormData(aluno || {});
    }, [aluno]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    if (!aluno) return null;

    const { formRowStyle, formFieldStyle, buttonContainerStyle, inputStyle, selectStyle } = props;

    return (
        <div>
            <h3 style={{marginTop: 0}}>Editando Aluno</h3>
            <form onSubmit={handleSubmit}>
                <div style={formRowStyle}>
                    <div style={formFieldStyle}>
                        <label>Nome Completo</label>
                        <input style={inputStyle} type="text" name="nome_completo" value={formData.nome_completo || ''} onChange={handleChange} />
                    </div>
                    <div style={formFieldStyle}>
                        <label>Email</label>
                        <input style={inputStyle} type="email" name="email" value={formData.email || ''} onChange={handleChange} />
                    </div>
                </div>
                <div style={formRowStyle}>
                    <div style={formFieldStyle}>
                        <label>Produto</label>
                        <input style={inputStyle} type="text" name="produto" value={formData.produto || ''} onChange={handleChange} />
                    </div>
                    <div style={formFieldStyle}>
                        <label>Nascimento</label>
                        <input style={inputStyle} type="date" name="nascimento" value={formData.nascimento ? formData.nascimento.split('T')[0] : ''} onChange={handleChange} />
                    </div>
                </div>
                <div style={formRowStyle}>
                     <div style={formFieldStyle}>
                        <label>Nota</label>
                        <input style={inputStyle} type="number" name="nota" value={formData.nota || ''} onChange={handleChange} />
                    </div>
                    <div style={formFieldStyle}>
                        <label>Progresso</label>
                        <input style={inputStyle} type="text" name="progresso" value={formData.progresso || ''} onChange={handleChange} />
                    </div>
                </div>
                 <div style={{...formFieldStyle, marginBottom: '15px'}}>
                    <label>Situação</label>
                    <select style={selectStyle} name="situacao" value={formData.situacao || ''} onChange={handleChange}>
                        <option value="Não Avaliado">Não Avaliado</option>
                        <option value="Aprovado">Aprovado</option>
                        <option value="Reprovado">Reprovado</option>
                    </select>
                </div>
                <div style={buttonContainerStyle}>
                    <ActionButton type="button" onClick={onCancel} style={{backgroundColor: '#6c757d'}}>Cancelar</ActionButton>
                    <ActionButton type="submit" style={{backgroundColor: '#007bff'}}>Salvar Alterações</ActionButton>
                </div>
            </form>
        </div>
    );
};

export default AlunosScreen;