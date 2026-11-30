@echo off
rem JoharSafe — optional launcher. The app itself works by double-clicking index.html.
rem This starts a local static server (needed for offline service worker + https features)
rem when a server is available. No Node/npm required by the app.
setlocal
cd /d "%~dp0"

where python >nul 2>nul && (
  echo Serving JoharSafe at http://127.0.0.1:8000  (Ctrl+C to stop)
  python -m http.server 8000 --bind 127.0.0.1
  goto :end
)

where py >nul 2>nul && (
  echo Serving JoharSafe at http://127.0.0.1:8000  (Ctrl+C to stop)
  py -m http.server 8000 --bind 127.0.0.1
  goto :end
)

where node >nul 2>nul && (
  echo Serving JoharSafe at http://127.0.0.1:8000  (Ctrl+C to stop)
  node -e "require('http').createServer(function(req,res){var fs=require('fs'),path=require('path');var p=path.join(process.cwd(),req.url.split('?')[0]);if(p.endsWith('/'))p=path.join(p,'index.html');try{var d=fs.readFileSync(p);res.writeHead(200);res.end(d);}catch(e){res.writeHead(404);res.end('not found');}}).listen(8000,'127.0.0.1')"
  goto :end
)

echo No local server found. Opening index.html directly.
start "" "%~dp0index.html"

:end
endlocal
