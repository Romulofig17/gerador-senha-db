-- Mostrar todas as senhas salvas (mais recentes primeiro)
SELECT id, senha, data FROM senhas ORDER BY id DESC;

-- Contar quantas senhas já foram geradas
SELECT COUNT(*) AS total_senhas FROM senhas;

-- Mostrar apenas as últimas 5 senhas
SELECT id, senha, data FROM senhas ORDER BY id DESC LIMIT 5;

-- Apagar todas as senhas (cuidado!)
DELETE FROM senhas;

-- Apagar apenas uma senha específica pelo ID
DELETE FROM senhas WHERE id = 1;

-- Ver estrutura da tabela
PRAGMA table_info(senhas);
