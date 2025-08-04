export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  dropdown?: boolean;
  children?: NavigationItem[];
}

export interface DropdownItem {
  name: string;
  description: string;
  href: string;
  icon?: string;
}
