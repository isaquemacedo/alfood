import { Box, Button, Grid, MenuItem, Paper, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import IRestaurante from "../../../interfaces/IRestaurante";
import { Link } from "react-router-dom";
import requestApisv2 from "../../../http";

const AdministracaoRestaurantes = () => {
    const [restaurantes, setRestaurantes] = useState<IRestaurante[]>([]);
    const [ordernarRestaurante, setOrdernarRestaurante] = useState('');
    const [nomeRestaurante, setNomeRestaurante] = useState('');

    const carregarRestaurantes = () => {
        let parametros = {
            params: {}
        };
        
        if (nomeRestaurante?.length) {
            parametros = { ...parametros, params: { ...parametros.params, search: nomeRestaurante } };
        }

        
        if (ordernarRestaurante?.length) {
            parametros = { ...parametros, params: { ...parametros.params, ordering: ordernarRestaurante } };
        }
        
        requestApisv2.get<IRestaurante[]>('restaurantes/', parametros)
            .then((resposta) => {
                setRestaurantes(resposta.data)
            })
            .catch(erro => {
                console.log(erro)
            })
    }

    const aoSubmeterForm = (evento: React.FormEvent<HTMLFormElement>) => {
        evento.preventDefault();

        carregarRestaurantes()
    }

    useEffect(() => {
        carregarRestaurantes();
    }, []);

    const excluirRestaurante = (id: number) => {
        requestApisv2.delete(`restaurantes/${id}/`)
            .then(() => {
                carregarRestaurantes();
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
                    value={nomeRestaurante}
                    onChange={(evento) => { setNomeRestaurante(evento.target.value) }}
                    label="Nome do Restaurante"
                    variant="standard"
                    fullWidth />
                <Grid direction="row"
                    sx={{
                        justifyContent: "space-evenly",
                        alignItems: "flex-start",
                    }}>
                    <Typography component="h3" variant="subtitle1">Busca por restaurante</Typography>
                    <Select
                        value={ordernarRestaurante}
                        onChange={(evento) => { setOrdernarRestaurante(evento.target.value) }}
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
                                Editar
                            </TableCell>
                            <TableCell>
                                Excluir
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {restaurantes.map(item => (
                            <TableRow key={item.id}>
                                <TableCell key={item.id}>
                                    {item.nome}
                                </TableCell>
                                <TableCell>
                                    [<Link to={`/admin/restaurantes/${item.id}`}>editar</Link>]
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


export default AdministracaoRestaurantes;