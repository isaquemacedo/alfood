import { Box, Button,TextField,Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import requestApisv2 from "../../../http";

const FormularioRestaurante = () => {
    const paramestros = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (paramestros.id) {
            requestApisv2.get(`restaurantes/${paramestros.id}/`)
                .then(resposta => {
                    setNomeRestaurante(resposta.data.nome);
                })
                .catch(erro => {
                    console.error(erro);
                })
        }
    }, [paramestros]);

    const [nomeRestaurante, setNomeRestaurante] = useState('');

    const aoSubmeterForm = (evento: React.FormEvent<HTMLFormElement>) => {
        evento.preventDefault();

        if (paramestros.id) {
            editarRestaurante();
            return;
        }
        cadastrarRestaurante()
    }

    const cadastrarRestaurante = () => {
        requestApisv2.post('restaurantes/', {
            nome: nomeRestaurante
        }).then(resposta => {
            console.log(`Restaurante ${resposta.data.nome} cadastrado com sucesso!`);
        }).catch(erro => {
            console.log(erro);
        })
    }

    const editarRestaurante = () => {
        requestApisv2.put(`restaurantes/${paramestros.id}/`, {
            nome: nomeRestaurante
        }).then(resposta => {
            console.log(`Restaurante ${resposta.data.nome} editado com sucesso!`);
            navigate('/admin/restaurantes');
        }).catch(erro => {
            console.error(erro);
        })
    }

    return (
        <>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexGrow: 1 }}>
                <Typography component="h1" variant="h6">Formulário de Restaurante</Typography>
                <Box width="100%" sx={{ mt: 2 }} component="form" onSubmit={aoSubmeterForm}>
                    <TextField
                        value={nomeRestaurante}
                        onChange={(evento) => setNomeRestaurante(evento.target.value)}
                        label="Nome do Restaurante"
                        variant="standard"
                        fullWidth
                    />
                    <Button sx={{ mt: 2 }} type="submit" fullWidth variant="contained">{paramestros.id ? "Editar" : "Cadastrar"}</Button>
                    <Button sx={{ mt: 2 }} onClick={() => navigate('/admin/restaurantes')} type="submit" fullWidth variant="outlined">Voltar</Button>
                </Box>
            </Box>
        </>
    )
}

export default FormularioRestaurante;