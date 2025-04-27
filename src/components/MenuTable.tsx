
import { useState, useEffect } from 'react';

interface MenuItem {
  day: string;
  mainDish: string;
  altOption: string;
  vegetarianOption: string;
  sides: string[];
  garnish: string[];
  dessert: string;
  drink: string;
}

interface MenuTableProps {
  weekRange: string;
  mealType: 'lunch' | 'dinner';
  menuItems: MenuItem[];
}

const MenuTable = ({ weekRange, mealType, menuItems }: MenuTableProps) => {
  return (
    <div className="w-full overflow-x-auto">
      <h3 className="text-lg font-bold mb-2 text-center text-primary">
        {mealType === 'lunch' ? 'ALMOÇO' : 'JANTAR'} - {weekRange}
      </h3>
      
      <table className="menu-table">
        <thead>
          <tr>
            <th className="w-1/6">SEGUNDA-FEIRA</th>
            <th className="w-1/6">TERÇA-FEIRA</th>
            <th className="w-1/6">QUARTA-FEIRA</th>
            <th className="w-1/6">QUINTA-FEIRA</th>
            <th className="w-1/6">SEXTA-FEIRA</th>
          </tr>
        </thead>
        <tbody>
          {/* Prato principal */}
          <tr>
            <td className="menu-day-header" colSpan={5}>Prato principal</td>
          </tr>
          <tr>
            {menuItems.map((item, index) => (
              <td key={index}>{item.mainDish}</td>
            ))}
          </tr>
          
          {/* Opção */}
          <tr>
            <td className="menu-day-header" colSpan={5}>Opção</td>
          </tr>
          <tr>
            {menuItems.map((item, index) => (
              <td key={index}>{item.altOption || '---'}</td>
            ))}
          </tr>
          
          {/* Ovolactovegetariano */}
          <tr>
            <td className="menu-day-header" colSpan={5}>Ovolactovegetariano</td>
          </tr>
          <tr>
            {menuItems.map((item, index) => (
              <td key={index}>{item.vegetarianOption}</td>
            ))}
          </tr>
          
          {/* Acompanhamentos */}
          <tr>
            <td className="menu-day-header" colSpan={5}>Acompanhamento 01</td>
          </tr>
          <tr>
            {menuItems.map((item, index) => (
              <td key={index}>{item.sides[0] || '---'}</td>
            ))}
          </tr>
          
          <tr>
            <td className="menu-day-header" colSpan={5}>Acompanhamento 02</td>
          </tr>
          <tr>
            {menuItems.map((item, index) => (
              <td key={index}>{item.sides[1] || '---'}</td>
            ))}
          </tr>
          
          <tr>
            <td className="menu-day-header" colSpan={5}>Acompanhamento 03</td>
          </tr>
          <tr>
            {menuItems.map((item, index) => (
              <td key={index}>{item.sides[2] || '---'}</td>
            ))}
          </tr>
          
          {/* Guarnições */}
          <tr>
            <td className="menu-day-header" colSpan={5}>Guarnição 01</td>
          </tr>
          <tr>
            {menuItems.map((item, index) => (
              <td key={index}>{item.garnish[0] || '---'}</td>
            ))}
          </tr>
          
          <tr>
            <td className="menu-day-header" colSpan={5}>Guarnição 02</td>
          </tr>
          <tr>
            {menuItems.map((item, index) => (
              <td key={index}>{item.garnish[1] || '---'}</td>
            ))}
          </tr>
          
          {/* Sobremesa */}
          <tr>
            <td className="menu-day-header" colSpan={5}>Sobremesa</td>
          </tr>
          <tr>
            {menuItems.map((item, index) => (
              <td key={index}>{item.dessert}</td>
            ))}
          </tr>
          
          {/* Bebida */}
          <tr>
            <td className="menu-day-header" colSpan={5}>Bebida</td>
          </tr>
          <tr>
            {menuItems.map((item, index) => (
              <td key={index}>{item.drink}</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default MenuTable;
