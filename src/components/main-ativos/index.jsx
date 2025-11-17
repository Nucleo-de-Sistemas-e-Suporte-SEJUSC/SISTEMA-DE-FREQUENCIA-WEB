import { useContext, useEffect, useState } from 'react'
import CardFuncionarios from '../cards/card-funcionarios'
import styles from './style.module.css'
import FormularioFuncionarios from '../formularios/form-cadastrar-funcionarios'
import Modal from '../modal'
import { AuthContext } from '../../context/useContext'
import FormularioAtualizarFuncionarios from '../formularios/form-atualizar-funcionarios'
import FormularioAnexarFuncionarios from '../formularios/form-anexar-funcionarios'
import { useMainServidores } from '../../hooks/useMainServidores'
import FormularioEstagiarios from '../formularios/form-cadastrar-estagiarios'
import FormularioAtualizarEstagiarios from '../formularios/form-atualizar-estagiarios'
import FormularioAnexarEstagiarios from '../formularios/form-anexar-estagiarios'


const MainAtivos = () => {

    const [modal, setModal] = useState(false)
    const [buscaNome, setBuscaNome] = useState('')
    const [buscaSetor, setBuscaSetor] = useState('')
    const [tipo, setTipo] = useState('Servidor')

    const { modal: modalContext, setModal: setModalContext, funcao, setFuncao } = useContext(AuthContext)
    const { servidores, estagiarios, arquivarServidores, desArquivarServidores, arquivarEstagiarios, desArquivarEstagiarios, } = useMainServidores(setModalContext)


    useEffect(() => {
        if (modal === true) {
            setModalContext(true)
            setFuncao('cadastrar')
        }
    }, [modal, setModalContext, setFuncao])

    return (
        <main className={styles.main}>

            <div className={styles.container}>
                <h1 className='text-3xl font-bold pb-4 text-center'>ATIVOS</h1>
                <div className='flex justify-between pb-4'>
                    <div className='flex gap-4'>
                        <input type="text" placeholder='Buscar por nome' className={styles.input} value={buscaNome} onChange={(e) => setBuscaNome(e.target.value)} />
                        <input type="text" placeholder='Buscar por setor' className={styles.input} value={buscaSetor} onChange={(e) => setBuscaSetor(e.target.value)} />
                        <select name="tipo" id="tipo" onChange={(e) => setTipo(e.target.value)} className={styles.input}>
                            <option value="Servidor">Servidor</option>
                            <option value="Estagiario">Estagiario</option>
                        </select>
                    </div>
                    <button className={styles.botao} onClick={() => setModal(true)}>+ NOVO</button>
                </div>

                <div className='flex-col overflow-y-auto h-[60vh]'>
                    <div className={styles.containerCard}>
                        {tipo === 'Servidor' ? (
                            servidores?.filter((item) => {
                                // --- CORREÇÃO APLICADA AQUI ---
                                // Transforma o nome em maiúsculo para buscar
                                const nomeUpper = (item.nome || '').toUpperCase();
                                // Garante que 'secretaria_lotacao' não seja null e o transforma em maiúsculo
                                const setorUpper = (item.secretaria_lotacao || '').toUpperCase();
                                
                                const filtrarNome = nomeUpper.includes(buscaNome.toUpperCase());
                                const filtrarSetor = setorUpper.includes(buscaSetor.toUpperCase());
                                return filtrarNome && filtrarSetor;
                            }).map((item) => (
                                <CardFuncionarios
                                    key={item.id}
                                    nome={item.nome}
                                    secretaria_lotacao={item.secretaria_lotacao} // Renomeado
                                    id={item}
                                    arquivar={() => arquivarServidores(item.id, { nome: item.nome, secretaria_lotacao: item.secretaria_lotacao })} // Renomeado
                                />
                            ))
                        ) : (
                            estagiarios?.filter((item) => {
                                // --- CORREÇÃO APLICADA AQUI ---
                                const nomeUpper = (item.nome || '').toUpperCase();
                                const setorUpper = (item.secretaria_lotacao || '').toUpperCase();

                                const filtrarNome = nomeUpper.includes(buscaNome.toUpperCase());
                                const filtrarSetor = setorUpper.includes(buscaSetor.toUpperCase());
                                return filtrarNome && filtrarSetor;
                            }).map((item) => (
                                <CardFuncionarios
                                    key={item.id}
                                    nome={item.nome}
                                    secretaria_lotacao={item.secretaria_lotacao} // Renomeado
                                    id={item}
                                    arquivar={() => arquivarEstagiarios(item.id, { nome: item.nome, secretaria_lotacao: item.secretaria_lotacao })} // Renomeado
                                />
                            ))
                        )}
                    </div>
                </div>

            </div>
            {modal && (
                <Modal setModal={setModal}>
                    <FormularioFuncionarios setModal={setModal} modal={modal} />
                </Modal>
            )}

            {modalContext && funcao === 'cadastrar' && tipo === 'Estagiario' && (
                <Modal setModal={setModalContext}>
                    <FormularioEstagiarios setModal={setModalContext} modal={modalContext} />
                </Modal>
            )}

            {modalContext && funcao === 'atualizar' && tipo === 'Servidor' && (
                <Modal setModal={setModalContext}>
                    <FormularioAtualizarFuncionarios setModal={setModalContext} modal={modalContext} />
                </Modal>
            )}

            {modalContext && funcao === 'atualizar' && tipo === 'Estagiario' && (
                <Modal setModal={setModalContext}>
                    <FormularioAtualizarEstagiarios setModal={setModalContext} modal={modalContext} />
                </Modal>
            )}


            {modalContext && funcao === 'anexar' && tipo === 'Servidor' && (
                <Modal setModal={setModalContext}>
                    <FormularioAnexarFuncionarios setModal={setModalContext} modal={modalContext} />
                </Modal>
            )}

            {modalContext && funcao === 'anexar' && tipo === 'Estagiario' && (
                <Modal setModal={setModalContext}>
                    <FormularioAnexarEstagiarios setModal={setModalContext} modal={modalContext} />
                </Modal>
            )}

        </main>
    )
}

export default MainAtivos