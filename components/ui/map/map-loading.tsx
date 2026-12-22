import { FC } from 'react';

const MapLoading: FC = () => {
    <div className="w-full h-[600px] bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-2">
                <p className="text-gray-600">
                    Loading map...
                </p>
            </div>
        </div>
    </div>
};

export default MapLoading;
