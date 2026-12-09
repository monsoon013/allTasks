<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Proyectos - allTasks</title>
    <link rel="stylesheet" href="css/globals.css">
    <link rel="stylesheet" href="css/style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Manrope:wght@200..800&display=swap" rel="stylesheet">
</head>
<body>
    <header>
        <nav id="menu">
            <ul>
                <li class="nav-item">
                    <a href="index.html">Mis proyectos</a>
                </li>
                <li class="nav-item">
                    <a href="shared.html">Compartidos</a>
                </li>
            </ul>
        </nav>
        <div class="profile">
            <a href="login.php" id="profilePic"></a>
            <div id="userMenu" hidden>
                <button type="button" id="userBtn" aria-haspopup="true" aria-expanded="false"></button>
                <ul id="userDropdown" hidden>
                    <li><button type="button" id="btnLogout">Cerrar sesión</button></li>
                </ul>
            </div>
        </div>
    </header>
    

    <main>
        <section id="projects"></section>
    </main>
    
    
</body>
</html>