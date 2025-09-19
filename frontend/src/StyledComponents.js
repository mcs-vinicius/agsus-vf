import styled, { createGlobalStyle } from 'styled-components';

// Paleta de Cores
const colors = {
  primary: '#007bff',
  primaryHover: '#0056b3',
  secondary: '#6c757d',
  secondaryHover: '#5a6268',
  success: '#28a745',
  successHover: '#218838',
  danger: '#dc3545',
  dangerHover: '#c82333',
  info: '#17a2b8',
  infoHover: '#138496',
  light: '#f8f9fa',
  dark: '#343a40',
  white: '#fff',
  text: '#333',
  textLight: '#666',
  border: '#dee2e6',
};

// Estilo Global
export const GlobalStyle = createGlobalStyle`
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    background-color: #f4f7f6;
    margin: 0;
    padding: 0;
    color: ${colors.text};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  * {
    box-sizing: border-box;
  }
`;

// Layout Principal
export const AppContainer = styled.div`
  text-align: center;
`;

export const Header = styled.header`
  background-color: ${colors.dark};
  padding: 20px 40px;
  color: ${colors.white};
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  h1 {
    margin: 0;
    font-size: 1.8em;
    font-weight: 600;
  }
`;

export const Section = styled.section`
  background: ${colors.white};
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  max-width: 950px;
  margin: 40px auto;
  text-align: left;

  @media (max-width: 768px) {
    padding: 20px;
    margin: 20px auto;
  }

  h2 {
    font-size: 1.5em;
    color: ${colors.dark};
    margin-top: 0;
    margin-bottom: 10px;
    padding-bottom: 10px;
    border-bottom: 1px solid ${colors.border};
  }

  p {
    color: ${colors.textLight};
    line-height: 1.6;
    margin-bottom: 25px;
  }

  hr {
    border: none;
    border-top: 1px solid ${colors.border};
    margin: 40px 0;
  }
`;

// Componentes Genéricos
const ButtonBase = styled.button`
  padding: 12px 20px;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const UploadButton = styled(ButtonBase)`
  background-color: ${colors.info};
  color: ${colors.white};
  width: 100%;

  &:hover:not(:disabled) {
    background-color: ${colors.infoHover};
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  }
`;

export const DangerButton = styled(UploadButton)`
  background-color: ${colors.danger};
  &:hover:not(:disabled) {
    background-color: ${colors.dangerHover};
  }
`;

// Componentes da Tela de Upload
export const UploadGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
  margin-bottom: 30px;
`;

export const HiddenInput = styled.input.attrs({ type: 'file' })`
  display: none;
`;

export const FileInputLabel = styled.label`
  display: block;
  padding: 12px 20px;
  background-color: ${props => props.$hasFile ? colors.success : colors.primary};
  color: white;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.2s;
  text-align: center;
  
  &:hover {
    background-color: ${props => props.$hasFile ? colors.successHover : colors.primaryHover};
  }
`;

export const FileName = styled.span`
  display: block;
  margin-top: 12px;
  font-size: 14px;
  color: ${props => props.$hasFile ? colors.text : colors.textLight};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
  height: 20px;
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  align-items: stretch;
  justify-content: center;
  
  & > * { 
    flex-grow: 1;
  }
`;

// Componentes da Tela de Alunos
export const Toolbar = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 25px;
    gap: 15px;
`;

export const ActionButton = styled(ButtonBase)`
    background-color: ${colors.secondary};
    color: white;

    &:hover:not(:disabled) {
        background-color: ${colors.secondaryHover};
    }
`;

// --- CORREÇÃO FINAL DE RESPONSIVIDADE APLICADA AQUI ---
export const TableContainer = styled.div`
    width: 100%;
    
    .alunos-table {
        width: 100%;
        border-collapse: collapse;
        
        thead {
            @media (max-width: 768px) {
                border: none;
                clip: rect(0 0 0 0);
                height: 1px;
                margin: -1px;
                overflow: hidden;
                padding: 0;
                position: absolute;
                width: 1px;
            }
        }

        tr {
            transition: background-color 0.2s;
            &:hover {
                background-color: #f8f9fa;
            }

            @media (max-width: 768px) {
                display: block;
                margin-bottom: 1.5em;
                border: 1px solid ${colors.border};
                border-radius: 8px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.05);
                padding: 1em;
            }
        }
        
        td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid ${colors.border};

            // AJUSTE PARA A COLUNA DE EMAIL
            &[data-label="Email"] {
                max-width: 250px; // Limita a largura máxima
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis; // Adiciona "..." se o texto for muito longo
            }

            @media (max-width: 768px) {
                display: block;
                text-align: right; 
                font-size: 0.9em;
                border-bottom: 1px dashed ${colors.border};
                padding-left: 50%;
                position: relative;

                &[data-label="Email"] {
                    max-width: 100%; // Remove a restrição em telas pequenas
                    white-space: normal;
                }

                &:before {
                    content: attr(data-label);
                    position: absolute;
                    left: 10px;
                    width: 45%;
                    padding-right: 10px;
                    text-align: left;
                    font-weight: 600;
                    color: ${colors.dark};
                    text-transform: uppercase;
                    font-size: 0.85em;
                }

                &:last-child {
                    border-bottom: 0;
                }
            }
        }

        th {
            padding: 12px 15px;
            text-align: left;
            background-color: ${colors.light};
            font-weight: 600;
            color: ${colors.dark};
        }

        tbody tr:last-child td {
            @media (min-width: 769px) {
                border-bottom: none;
            }
        }
        
        td button {
            background: none;
            border: 1px solid ${colors.primary};
            color: ${colors.primary};
            padding: 5px 10px;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.2s;

            &:hover {
                background-color: ${colors.primary};
                color: white;
            }
        }
    }
`;

export const FilterBar = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    margin-bottom: 25px;
    padding: 20px;
    background-color: ${colors.light};
    border-radius: 8px;
    align-items: flex-end;
`;

export const FilterGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1 1 180px;

    label {
        font-weight: 600;
        font-size: 14px;
        color: ${colors.text};
    }
`;

const InputBase = `
    padding: 10px;
    border: 1px solid ${colors.border};
    border-radius: 5px;
    font-size: 14px;
    transition: border-color 0.2s, box-shadow 0.2s;

    &:focus {
        outline: none;
        border-color: ${colors.primary};
        box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
    }
`;

export const FilterInput = styled.input`
    ${InputBase}
`;

export const FilterSelect = styled.select`
    ${InputBase}
    background-color: white;
`;