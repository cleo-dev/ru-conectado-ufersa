
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Eye, EyeOff, LogIn, AlertTriangle, Info } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Endpoints } from "@/mocks/javaClasses/Endpoints";

const loginSchema = z.object({
  username: z.string().min(1, { message: "Nome de usuário é obrigatório" }),
  password: z.string().min(1, { message: "Senha é obrigatória" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setLoginError(null);
    
    try {
      // Certifica que username e password são strings (não undefined)
      const credentials = {
        username: data.username,
        password: data.password,
      };
      
      await login(credentials);
      
      toast({
        title: "Login realizado com sucesso!",
        description: "Redirecionando para o seu cartão RU...",
      });
      
      navigate("/");
    } catch (error) {
      let errorMessage = "Credenciais inválidas ou serviço indisponível";
      
      if (error instanceof Error) {
        errorMessage = error.message;
        
        // Tratamento de erros específicos da API Java
        if (errorMessage.includes("conectividade")) {
          errorMessage = "Erro de conectividade com o servidor SIGAA/SIPAC. Verifique sua conexão ou tente o modo de demonstração.";
        } else if (errorMessage.includes("não cadastrado")) {
          errorMessage = "Usuário não cadastrado no sistema.";
        } else if (errorMessage.includes("Senha incorreta")) {
          errorMessage = "Senha incorreta. Tente novamente.";
        }
      }
      
      setLoginError(errorMessage);
      toast({
        variant: "destructive",
        title: "Erro no login",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    form.setValue("username", "demo");
    form.setValue("password", "demo");
    
    // Submeter o formulário com as credenciais de demo
    form.handleSubmit(onSubmit)();
  };

  return (
    <div className="min-h-screen bg-ru-lightGray flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-primary mb-2">Restaurante Universitário</h1>
          <p className="text-muted-foreground">Faça login com suas credenciais do SIGAA</p>
        </div>
        
        {loginError && (
          <Alert variant="destructive" className="mb-6">
            <AlertTriangle className="h-4 w-4 mr-2" />
            <AlertDescription>
              {loginError}
            </AlertDescription>
          </Alert>
        )}
        
        {Endpoints.USE_MOCKS && (
          <Alert className="mb-6">
            <Info className="h-4 w-4 mr-2" />
            <AlertDescription>
              Problemas com CORS? Use o modo de demonstração com demo/demo.
            </AlertDescription>
          </Alert>
        )}
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Usuário</FormLabel>
                  <FormControl>
                    <Input placeholder="Seu usuário do SIGAA" {...field} disabled={isLoading} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Senha</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="Sua senha do SIGAA" 
                        {...field} 
                        disabled={isLoading}
                      />
                    </FormControl>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button 
              type="submit" 
              className="w-full gap-2" 
              disabled={isLoading}
            >
              {isLoading ? "Autenticando..." : "Entrar"} 
              {!isLoading && <LogIn className="h-4 w-4" />}
            </Button>
            
            {Endpoints.USE_MOCKS && (
              <Button
                type="button"
                variant="outline"
                className="w-full mt-4"
                onClick={handleDemoLogin}
                disabled={isLoading}
              >
                Usar Modo de Demonstração
              </Button>
            )}
          </form>
        </Form>
        
        <div className="mt-6 text-center text-gray-500 text-xs">
          <p>Utilize suas credenciais reais do SIGAA/SIPAC</p>
          {Endpoints.USE_MOCKS && (
            <p className="mt-2 text-xs">Ou use demo/demo para testar sem conexão real</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
