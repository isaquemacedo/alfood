import { Box, Button, Grid, MenuItem, Paper, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import requestApisv2 from "../../../http";
import IPrato from "../../../interfaces/IPrato";

const AdministracaoPratos = () => {
    const [pratos, setPratos] = useState<IPrato[]>([]);
    const [ordernarPrato, setOrdernarPrato] = useState('');
    const [nomePrato, setNomePrato] = useState('');

    const carregarPratos = () => {
        let parametros = {
            params: {}
        };

        if (nomePrato?.length) {
            parametros = { ...parametros, params: { ...parametros.params, search: nomePrato } };
        }

        
        if (ordernarPrato?.length) {
            parametros = { ...parametros, params: { ...parametros.params, ordering: ordernarPrato } };
        }
        
        requestApisv2.get<IPrato[]>('pratos/', parametros)
            .then((resposta) => {
                setPratos(resposta.data)
            })
            .catch(erro => {
                console.log(erro)
            })
    }

    const aoSubmeterForm = (evento: React.FormEvent<HTMLFormElement>) => {
        evento.preventDefault();

        carregarPratos()
    }

    useEffect(() => {
        carregarPratos();
    }, []);

    const excluirRestaurante = (id: number) => {
        requestApisv2.delete(`pratos/${id}/`)
            .then(() => {
                carregarPratos();
            })
            .catch(erro => {
                console.error(erro);
            });
    }
    return (
        <Box sx={{ m: 2 }}>
            <Box component="form" onSubmit={aoSubmeterForm} sx={{ mt: 2 }} >
                <Typography component="h1" variant="h6">Busca por restaurante</Typography>
                <TextField
                    sx={{ mt: 2 }}
                    value={nomePrato}
                    onChange={(evento) => { setNomePrato(evento.target.value) }}
                    label="Nome do Prato"
                    variant="standard"
                    fullWidth />
                <Grid direction="row"
                    sx={{
                        justifyContent: "space-evenly",
                        alignItems: "flex-start",
                    }}>
                    <Typography component="h3" variant="subtitle1">Busca por restaurante</Typography>
                    <Select
                        value={ordernarPrato}
                        onChange={(evento) => { setOrdernarPrato(evento.target.value) }}
                        displayEmpty
                        inputProps={{ 'aria-label': 'Without label' }}
                    >
                        <MenuItem value="">
                            <em>nenhum</em>
                        </MenuItem>
                        <MenuItem value={"id"}> ID</MenuItem>
                        <MenuItem value={"nome"}> Nome</MenuItem>
                    </Select>
                </Grid>
                <Button sx={{ mt: 2 }} type="submit" variant="outlined" fullWidth>Buscar</Button>
            </Box>

            <Typography sx={{ mt: 2 }} component="h3" variant="h6">Lista de restaurantes</Typography>
            <TableContainer sx={{ mt: 2 }} component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                Nome
                            </TableCell>
                            <TableCell>
                                Tag
                            </TableCell>
                            <TableCell>
                                Imagem
                            </TableCell>
                            <TableCell>
                                Editar
                            </TableCell>
                            <TableCell>
                                Excluir
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {pratos.map(item => (
                            <TableRow key={item.id}>
                                <TableCell key={item.id}>
                                    {item.nome}
                                </TableCell>
                                <TableCell key={item.id}>
                                    {item.tag}
                                </TableCell>
                                <TableCell key={item.id}>
                                    [<a href={item.imagem} target="_blank" rel="noreferrer">ver imagem</a>]
                                </TableCell>
                                <TableCell>
                                    [<Link to={`/admin/pratos/${item.id}`}>editar</Link>]
                                </TableCell>
                                <TableCell>
                                    <Button variant="outlined" color="error" onClick={() => excluirRestaurante(item.id)}>excluir</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    )
}


export default AdministracaoPratos;