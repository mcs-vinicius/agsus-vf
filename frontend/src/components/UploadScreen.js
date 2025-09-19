// frontend/src/components/UploadScreen.js

import React, { useState } from 'react';
import axios from 'axios';
import {
    Section, UploadGrid, UploadButton, FileName,
    HiddenInput, FileInputLabel, ButtonGroup, DangerButton
} from '../StyledComponents';

// Componente de Input de Arquivo
const FileInput = ({ id, onChange, file, labelText, fileName, accept }) => (
    <div>
        <HiddenInput id={id} accept={accept} onChange={onChange} />
        <FileInputLabel htmlFor={id} $hasFile={!!file}>
            {labelText}
        </FileInputLabel>
        <FileName $hasFile={!!file} title={fileName}>
            {fileName || "Nenhum arquivo"}
        </FileName>
    </div>
);

const UploadScreen = () => {
    const [inscricoesFile, setInscricoesFile] = useState(null);
    const [notasFile, setNotasFile] = useState(null);
    const [progressoFile, setProgressoFile] = useState(null);
    const [restoreFile, setRestoreFile] = useState(null);

    const [inscricoesFileName, setInscricoesFileName] = useState('');
    const [notasFileName, setNotasFileName] = useState('');
    const [progressoFileName, setProgressoFileName] = useState('');
    const [restoreFileName, setRestoreFileName] = useState('');
    
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleFileChange = (e, setFile, setFileName) => {
        const file = e.target.files[0];
        if (file) {
            setFile(file);
            setFileName(file.name);
        }
    };

    const handleUpload = async () => {
        if (!inscricoesFile || !notasFile || !progressoFile) {
            alert('Por favor, selecione os três arquivos CSV.');
            return;
        }
        setLoading(true);
        setMessage('');

        const formData = new FormData();
        formData.append('inscricoes', inscricoesFile);
        formData.append('notas', notasFile);
        formData.append('progresso', progressoFile);

        try {
            const response = await axios.post('http://localhost:5000/api/upload', formData, {
                responseType: 'blob',
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.headers['content-type'].includes('spreadsheetml')) {
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', 'Erro de Processamento.xlsx');
                document.body.appendChild(link);
                link.click();
                link.parentNode.removeChild(link);
                setMessage("Processamento concluído. Um arquivo com inconsistências foi baixado.");
            } else {
                const responseText = await response.data.text();
                const jsonResponse = JSON.parse(responseText);
                setMessage(jsonResponse.message || jsonResponse.error || 'Ocorreu um erro.');
            }
        } catch (error) {
            if (error.response && error.response.data) {
                try {
                    const errorText = await error.response.data.text();
                    const errorJson = JSON.parse(errorText);
                    setMessage(`Erro: ${errorJson.error}`);
                } catch (e) {
                    setMessage('Erro no processamento. Verifique o console do backend.');
                }
            } else {
                setMessage('Erro de conexão ou o servidor não respondeu.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleBackup = async () => {
        setLoading(true);
        setMessage('Gerando backup...');
        try {
            const response = await axios.get('http://localhost:5000/api/backup', {
                responseType: 'blob',
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            const contentDisposition = response.headers['content-disposition'];
            let filename = "Backup_Alunos.xlsx";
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
            setMessage("Backup baixado com sucesso.");
        } catch (error) {
            setMessage('Erro ao gerar o backup.');
        } finally {
            setLoading(false);
        }
    };

    const handleRestore = async () => {
        if (!restoreFile) {
            alert('Por favor, selecione um arquivo de backup (.xlsx).');
            return;
        }
        if (!window.confirm("Atenção! Esta ação substituirá TODOS os dados existentes pelos dados do arquivo de backup. Deseja continuar?")) {
            return;
        }
        
        setLoading(true);
        setMessage('Restaurando dados...');
        const formData = new FormData();
        formData.append('backup_file', restoreFile);

        try {
            const response = await axios.post('http://localhost:5000/api/restore', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setMessage(response.data.message);
        } catch (error) {
            const errorMsg = error.response?.data?.error || 'Erro ao restaurar o backup.';
            setMessage(`Erro: ${errorMsg}`);
        } finally {
            setLoading(false);
            setRestoreFile(null);
            setRestoreFileName('');
        }
    };

    const handleDeleteAll = async () => {
        if (window.confirm('TEM CERTEZA de que deseja apagar TODOS os dados do banco de dados?')) {
            if (window.confirm('Esta ação é IRREVERSÍVEL. Confirma a exclusão permanente de todos os alunos?')) {
                setLoading(true);
                setMessage('Apagando todos os dados...');
                try {
                    const response = await axios.delete('http://localhost:5000/api/delete-all');
                    setMessage(response.data.message);
                } catch (error) {
                    setMessage('Erro ao apagar os dados.');
                } finally {
                    setLoading(false);
                }
            }
        }
    };

    return (
        <Section>
            <h2>1. Faça o Upload dos Arquivos (.CSV)</h2>
            <p>Selecione os três arquivos para processar. O sistema salvará os alunos válidos e gerará um arquivo de erros para os inválidos.</p>
            <UploadGrid>
                <FileInput 
                    id="inscricoes"
                    onChange={e => handleFileChange(e, setInscricoesFile, setInscricoesFileName)} 
                    file={inscricoesFile}
                    fileName={inscricoesFileName}
                    labelText="Inscrições (.csv)"
                    accept=".csv"
                />
                <FileInput 
                    id="notas" 
                    onChange={e => handleFileChange(e, setNotasFile, setNotasFileName)} 
                    file={notasFile}
                    fileName={notasFileName}
                    labelText="Notas (.csv)"
                    accept=".csv"
                />
                <FileInput 
                    id="progresso" 
                    onChange={e => handleFileChange(e, setProgressoFile, setProgressoFileName)} 
                    file={progressoFile}
                    fileName={progressoFileName}
                    labelText="Progresso (.csv)"
                    accept=".csv"
                />
            </UploadGrid>
            <UploadButton onClick={handleUpload} disabled={loading || !inscricoesFile || !notasFile || !progressoFile}>
                {loading ? 'Processando...' : 'Processar e Salvar'}
            </UploadButton>
            
            {message && <p style={{ textAlign: 'center', marginTop: '20px', fontWeight: 'bold' }}>{message}</p>}

            <hr style={{margin: '40px 0', border: '1px solid #ddd'}} />

            <h2>2. Backup e Restauração</h2>
            <p>Faça o backup de todos os dados do sistema em um único arquivo Excel ou restaure a partir de um backup anterior.</p>
            <ButtonGroup>
                <UploadButton onClick={handleBackup} disabled={loading}>Fazer Backup (.xlsx)</UploadButton>
                <FileInput 
                    id="restore"
                    onChange={e => handleFileChange(e, setRestoreFile, setRestoreFileName)}
                    file={restoreFile}
                    fileName={restoreFileName}
                    labelText="Selecionar Backup (.xlsx)"
                    accept=".xlsx"
                />
                <UploadButton onClick={handleRestore} disabled={loading || !restoreFile}>Restaurar do Arquivo</UploadButton>
            </ButtonGroup>

            <hr style={{margin: '40px 0', border: '1px solid #ddd'}} />

            <h2>3. Zona de Perigo</h2>
            <p>A ação abaixo é irreversível e apagará permanentemente todos os registros de alunos do banco de dados.</p>
            <DangerButton onClick={handleDeleteAll} disabled={loading}>
                Apagar Todos os Dados
            </DangerButton>
        </Section>
    );
};

export default UploadScreen;