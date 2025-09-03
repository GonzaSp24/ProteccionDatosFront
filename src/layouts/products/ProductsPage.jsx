import { Card } from "primereact/card";

const ProductsPage = () => {
    return (
        <Card title="Página de Productos">
            <p>
                Esta página está protegida. Solo los usuarios logueados pueden verla.
                Aquí podrás ver, crear, editar y eliminar productos.
            </p>
        </Card>
    );
};

export default ProductsPage;
