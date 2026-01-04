import { Box, Button, Container, TextField, Toolbar, Typography, Link, Paper, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import requestApisv2 from "../../../http";
import ITag from "../../../interfaces/ITag";
import IRestaurante from "../../../interfaces/IRestaurante";

const FormularioPrato = () => {
    const paramestros = useParams();
    const navigate = useNavigate();
    const [nomePrato, setNomePrato] = useState('');
    const [descricaoPrato, setDescricaoPrato] = useState('');
    const [tags, setTags] = useState<ITag[]>([]);
    const [tag, setTag] = useState('');
    const [restaurantes, setRestaurantes] = useState<IRestaurante[]>([]);
    const [restaurante, setRestaurante] = useState('');
    const [imagem, setImagem] = useState<File | null>(null);

    useEffect(() => {
        buscarPrato();
        buscarTags();
        buscarRestaurantes();
    }, [paramestros]);

    const aoSubmeterForm = (evento: React.FormEvent<HTMLFormElement>) => {
        evento.preventDefault();

        if (paramestros.id) {
            editarPrato();
            return;
        }
        cadastrarPrato()
    }

    const buscarPrato = () => {
        if (paramestros.id) {
            requestApisv2.get(`pratos/${paramestros.id}/`)
                .then(resposta => {
                    setNomePrato(resposta.data.nome);
                    setDescricaoPrato(resposta.data.descricao);
                    setTag(resposta.data.tag);
                    setRestaurante(resposta.data.restaurante);
                })
                .catch(erro => {
                    console.error(erro);
                })
        }
    }

    const cadastrarPrato = () => {
        requestApisv2.request(objetoParaEnvio()).then(resposta => {
            console.log(`Prato ${resposta.data.nome} cadastrado com sucesso!`);
        }).catch(erro => {
            console.log(erro);
        })
    }

    const editarPrato = () => {
        requestApisv2.request(objetoParaEnvio()).then(resposta => {
            console.log(`Prato ${resposta.data.nome} editado com sucesso!`);
            navigate('/admin/pratos');
        }).catch(erro => {
            console.error(erro);
        })
    }

    const buscarTags = () => {
        requestApisv2.get('tags/')
            .then(resposta => {
                setTags(resposta.data.tags);
            })
            .catch(erro => {
                console.error(erro);
            })
    }

    const buscarRestaurantes = () => {
        requestApisv2.get('restaurantes/')
            .then(resposta => {
                setRestaurantes(resposta.data);
            })
            .catch(erro => {
                console.error(erro);
            })
    }

    const buscarArquivo = (evento: React.ChangeEvent<HTMLInputElement>) => {
        if (evento.target.files && evento.target.files.length > 0) {
            setImagem(evento.target.files[0]);
            console.log(`Imagem selecionada: ${evento.target.files[0].name}`);
        } else {
            setImagem(null);
        }
    }

    const converterParaFormData = (): FormData | null => {
        const formData = new FormData();
        formData.append('nome', nomePrato);
        formData.append('descricao', descricaoPrato);
        formData.append('tag', tag);
        formData.append('restaurante', restaurante);
        if (imagem) {
            formData.append('imagem', imagem);
        }
        return formData;
    }

    const objetoParaEnvio = () => {
        const objeto = {
            url: 'pratos/',
            method: 'POST',
            headers: { 'Content-Type': 'multipart/form-data' },
            data: converterParaFormData()
        };
        if (paramestros.id) {
            objeto.url = `pratos/${paramestros.id}/`;
            objeto.method = 'PUT';
        }

        return objeto;
    }

    return (
        <>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexGrow: 1 }}>
                <Typography component="h1" variant="h6">Formulário de Prato</Typography>
                <Box width="100%" sx={{ mt: 2 }} component="form" onSubmit={aoSubmeterForm}>
                    <TextField
                        value={nomePrato}
                        onChange={(evento) => setNomePrato(evento.target.value)}
                        label="Nome do Prato"
                        variant="standard"
                        fullWidth
                        margin="dense"
                    />
                    <TextField
                        value={descricaoPrato}
                        onChange={(evento) => setDescricaoPrato(evento.target.value)}
                        label="Descrição do Prato"
                        variant="standard"
                        fullWidth
                        margin="dense"
                    />
                    <FormControl fullWidth margin="dense">
                        <InputLabel id="select-tag-label">Tags</InputLabel>
                        
                        <Select
                            labelId="select-tag-label"
                            id="select-tag"
                            value={tag}
                            onChange={(evento) => { setTag(evento.target.value) }}
                        >
                            {tags.map(tag => (
                                <MenuItem key={tag.id} value={tag.value}>{tag.value}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <FormControl fullWidth margin="dense">
                        <InputLabel id="select-restaurante-label">Restaurantes</InputLabel>
                        <Select
                            labelId="select-restaurante-label"
                            id="select-restaurante"
                            value={restaurante}
                            onChange={(evento) => { setRestaurante(evento.target.value) }}
                        >
                            {restaurantes.map(restaurante => (
                                <MenuItem key={restaurante.id} value={restaurante.id}>{restaurante.nome}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={buscarArquivo}
                    />

                    <Button sx={{ mt: 2 }} type="submit" fullWidth variant="contained">{paramestros.id ? "Editar" : "Cadastrar"}</Button>
                    <Button sx={{ mt: 2 }} onClick={() => navigate('/admin/pratos')} type="submit" fullWidth variant="outlined">Voltar</Button>
                </Box>
            </Box>
        </>
    )
}

export default FormularioPrato;