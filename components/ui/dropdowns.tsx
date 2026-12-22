'use client';

import { FC } from 'react';

import { useTheme } from 'next-themes';

import * as Select from '@radix-ui/react-select';
import { CheckIcon, ChevronDownIcon } from '@radix-ui/react-icons';

import { Borough, UpstreamStreet, Tag } from '@/types';
import { boroughNames, getTagInfo } from '@/data/filterInfo';

type Filters = {
    tag: Tag;
    borough: Borough;
}

export interface DropdownState {
  tag: Tag;
  borough: Borough;
}

interface DropdownGroupProps { 
    data: UpstreamStreet[];
    filters?: DropdownState;
    setFilters: React.Dispatch<React.SetStateAction<DropdownState>>;
}

// todo:
// - convert UpstreamStreet[] to Street[] before filtering
// - would be better as a multi-select dropdown
// - map dropdowns in some way, despite varying filter logic between filter type, to make component smaller
// - add proper design system instead of inline styles

export const DropdownGroup: FC<DropdownGroupProps> = ({ data, filters, setFilters }) => {
    const { theme } = useTheme()
    const tagNames = getTagInfo(data).map(tag => tag.name);

    const handleFilterChange = (
        name: keyof Filters,
        value: Filters[keyof Filters]
    ) => {
        setFilters((prev: Filters) => ({
            ...prev,
            [name]: value,
        }));
    };
  
  return (
    <div className="dropdown-group">
        <div className="flex flex-col lg:flex-row gap-4">
       
            {/* tag filter */}
            <div className="flex-1">
                <Select.Root
                    value={filters?.tag || 'all'}
                    onValueChange={(value) => handleFilterChange('tag', value as Tag)}
                >
                    <Select.Trigger className="bg-popover text-popover-foreground flex items-center justify-between w-full px-3 py-2 border rounded">
                        <Select.Value placeholder="All tags" />
                        <Select.Icon>
                            <ChevronDownIcon />
                        </Select.Icon>
                    </Select.Trigger>

                    <Select.Portal>
                        <Select.Content className="bg-popover text-popover-foreground shadow-md rounded">
                            <Select.Viewport>
                                <Select.Item value="all" className={`flex items-center justify-between px-3 py-2
                                    ${theme === "dark" ? "hover:bg-violet-500" : "hover:bg-violet-300"}
                                    focus:outline-none
                                `}>
                                    <Select.ItemText>
                                        All tags
                                    </Select.ItemText>
                                </Select.Item>

                                    {tagNames.map((tagName, index) => (
                                        <Select.Item
                                            key={index}
                                            value={tagName}
                                            className={`flex items-center justify-between px-3 py-2
                                                ${theme === "dark" ? "hover:bg-violet-500" : "hover:bg-violet-300"}
                                                focus:outline-none
                                        `}>
                                            <Select.ItemText>{tagName}</Select.ItemText>
                                            <Select.ItemIndicator>
                                                <CheckIcon />
                                            </Select.ItemIndicator>
                                        </Select.Item>
                                    ))}
                            </Select.Viewport>
                        </Select.Content>
                    </Select.Portal>
                </Select.Root>
                </div>

            {/* borough filter */}
            <div className="flex-1">
                <Select.Root
                    value={filters?.borough || 'all'}
                    onValueChange={(value) => handleFilterChange('borough', value as Borough)}
                    max-w
                >
                    <Select.Trigger className="bg-popover text-popover-foreground flex items-center justify-between w-full px-3 py-2 border rounded">
                        <Select.Value placeholder="All boroughs" />
                        <Select.Icon>
                            <ChevronDownIcon />
                        </Select.Icon>
                    </Select.Trigger>
                                
                    <Select.Portal>
                        <Select.Content className="bg-popover text-popover-foreground shadow-md rounded">
                            <Select.Viewport>
                                <Select.Item value="all" className={`flex items-center justify-between px-3 py-2
                                    ${theme === "dark" ? "hover:bg-violet-500" : "hover:bg-violet-300"}
                                    focus:outline-none
                                `}>
                                    <Select.ItemText>All boroughs</Select.ItemText>
                                </Select.Item>

                                    {boroughNames.map((borough, index) => (
                                        <Select.Item
                                            key={index}
                                            value={borough}
                                            className={`flex items-center justify-between px-3 py-2
                                                ${theme === "dark" ? "hover:bg-violet-500" : "hover:bg-violet-300"}
                                                focus:outline-none
                                        `}>
                                            <Select.ItemText>{borough}</Select.ItemText>
                                            <Select.ItemIndicator>
                                                <CheckIcon />
                                            </Select.ItemIndicator>
                                        </Select.Item>
                                    ))}
                            </Select.Viewport>
                        </Select.Content>
                    </Select.Portal>
                </Select.Root>
            </div>
        </div>
    </div>
  );
}