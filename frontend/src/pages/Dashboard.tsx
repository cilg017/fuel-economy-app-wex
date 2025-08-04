import DataTable from '../components/DataTable'
import { useCarContext } from '../context/CarContext';
import Filters from '../components/Filters';

const Dashboard = () => {
    const { loading } = useCarContext();

    if (loading) return <div className="p-4">Loading...</div>;

    return (
        <div className="flex flex-col md:flex-row">
            <aside className="md:w-1/4 w-full p-4 bg-gray-900 text-white rounded-lg h-full mx-4 flex flex-col justify-between">
                <Filters />
            </aside>

            <main className="md:w-3/4 w-full">
                <DataTable />
            </main>
        </div>
    );
};

export default Dashboard;