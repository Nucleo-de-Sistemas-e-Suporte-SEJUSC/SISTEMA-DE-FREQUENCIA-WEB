import { useEffect, useState } from "react";
import { api } from "../api/axios";

const arrayOfMonths = [
	"Janeiro",
	"Fevereiro",
	"Março",
	"Abril",
	"Maio",
	"Junho",
	"Julho",
	"Agosto",
	"Setembro",
	"Outubro",
	"Novembro",
	"Dezembro"
];

export function useMainServidores() {
	const data = new Date()
	const actualMonth = data.getMonth()
	const month = arrayOfMonths[actualMonth]

	const [isLoading, setIsLoading] = useState(false)
	const [servidores, setServidores] = useState({
		todosServidores: [],
		servidoresFiltrados: []
	})
	const [setores, setSetores] = useState({
		todosSetores: [],
		setoresFiltrados: []
	})
	const [filtroNomes, setFiltroNomes] = useState("")
	const [opcoesDeFiltro, setOpcoesDeFiltro] = useState({
		checkboxFiltro: 'setor',
		searchFiltro: '',
		month: month
	})

	useEffect(() => {
		const buscaListaDeSetoresApi = async () => {
			try {
				const response = await api.get('/buscar_setor');
				const setores = response.data.setores;
				setSetores(() => ({
					todosSetores: setores,
					setoresFiltrados: setores
				}));

			} catch (error) {
				console.error("Erro ao buscar setores:", error);
			}
		};

		buscaListaDeSetoresApi()
	}, [])

	useEffect(() => {
		const buscaListaDeServidoresApi = async () => {
			try {
                // ALTERAÇÃO: Removemos os params para buscar TODOS os servidores
				const resposta = await api.get(`/servidores`) 
				const servidores = resposta.data.servidores || [] // Garante que é um array
				setServidores(() => ({
					todosServidores: servidores,
					servidoresFiltrados: servidores
				}))
			} catch (error) {
				console.log("Erro ao buscar servidores", error)
                setServidores(() => ({ // Garante que não quebre em caso de 404
					todosServidores: [],
					servidoresFiltrados: []
				}))
			}
		}

		buscaListaDeServidoresApi()
	}, []) // O filtroNomes foi removido das dependências

	const handleCheckboxChange = (target) => {
		setOpcoesDeFiltro((prev) => ({ 
            ...prev, 
            checkboxFiltro: target.value,
            searchFiltro: '' // Limpa o filtro ao trocar
        }))
        // Reseta as listas filtradas ao trocar
        setSetores(prev => ({ ...prev, setoresFiltrados: prev.todosSetores }));
        setServidores(prev => ({ ...prev, servidoresFiltrados: prev.todosServidores }));
	}

	const handleSearchChange = (target) => {
        const searchTerm = target.value.toLowerCase();

		setOpcoesDeFiltro((prev) => ({
			...prev, searchFiltro: target.value
		}))

		if (opcoesDeFiltro.checkboxFiltro === 'setor') {
			const setoresFiltrados = setores.todosSetores.filter(setor =>
                // A API /buscar_setor retorna 'setor', então isso está correto.
				setor.setor.toLowerCase().includes(searchTerm) 
			);
			setSetores(prev => ({
				...prev,
				setoresFiltrados: setoresFiltrados
			}));
		}

		if (opcoesDeFiltro.checkboxFiltro === 'servidor') {
            // --- ALTERAÇÃO E CORREÇÃO DE BUILD ---
            // Filtra por nome OU secretaria_lotacao e previne erro de 'undefined'
			const servidoresFiltrados = servidores.todosServidores.filter(servidor =>
				(servidor.nome || '').toLowerCase().includes(searchTerm) ||
                (servidor.secretaria_lotacao || '').toLowerCase().includes(searchTerm)
			);

			setServidores(prev => ({
				...prev,
				servidoresFiltrados: servidoresFiltrados
			}))
		}
	}

	const handleSelectedMonth = (target) => {
		setOpcoesDeFiltro((prev) => ({ ...prev, month: target.value }))
	}

	return {
		isLoading,
		month,
		arrayOfMonths,
		opcoesDeFiltro,
		setores,
		filtroNomes,
		servidores,
		setIsLoading,
		setFiltroNomes,
		handleCheckboxChange,
		handleSearchChange,
		handleSelectedMonth
	}

}