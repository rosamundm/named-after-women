'use client';

import { useState } from 'react';
import { UpstreamStreet } from '@/types';
import { DropdownGroup, DropdownState } from '../dropdowns';

import Map from './map';

type MapWrapperProps = {
  streets: UpstreamStreet[];
};

const MapWrapper = ({ streets }: MapWrapperProps) => {
    const [dropdownFilters, setDropdownFilters] = useState<DropdownState>({
        tag: 'all',
        borough: 'all'
    });

    return (
        <>
            <DropdownGroup data={streets} filters={dropdownFilters} setFilters={setDropdownFilters} />
            <Map streets={streets} filters={dropdownFilters} />
        </>
    );
}

export default MapWrapper;