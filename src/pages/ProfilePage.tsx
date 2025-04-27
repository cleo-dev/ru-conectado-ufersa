
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { studentData, transactionHistory } from '@/data/mockData';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('history');
  
  return (
    <div className="max-w-md mx-auto p-4 pb-24">
      <div className="flex items-center mb-6">
        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary mr-4">
          <img 
            src={studentData.photoUrl} 
            alt={`Foto de ${studentData.name}`} 
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-xl font-bold">{studentData.name}</h2>
          <p className="text-sm text-gray-500">ID: {studentData.id}</p>
        </div>
      </div>
      
      <Tabs defaultValue="history" className="w-full">
        <TabsList className="grid grid-cols-2 mb-4">
          <TabsTrigger value="history">Histórico</TabsTrigger>
          <TabsTrigger value="settings">Configurações</TabsTrigger>
        </TabsList>
        
        <TabsContent value="history" className="mt-0">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Histórico de Transações</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactionHistory.map((transaction) => (
                  <div 
                    key={transaction.id} 
                    className="flex justify-between items-center border-b pb-2"
                  >
                    <div>
                      <p className="font-medium">{transaction.type}</p>
                      <p className="text-sm text-gray-500">{transaction.date} • {transaction.location}</p>
                    </div>
                    <div className={`font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.amount > 0 ? `+${transaction.amount}` : transaction.amount}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="settings" className="mt-0">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Configurações</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tema do Aplicativo</label>
                  <select className="w-full border rounded-md py-2 px-3">
                    <option value="default">Padrão (Azul)</option>
                    <option value="green">Verde</option>
                    <option value="red">Vermelho</option>
                    <option value="purple">Roxo</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Foto de Perfil</label>
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary mr-4">
                      <img 
                        src={studentData.photoUrl} 
                        alt="Foto atual" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button className="text-primary hover:text-primary/80 text-sm font-medium">
                      Alterar foto
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProfilePage;
