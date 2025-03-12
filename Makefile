MAIN_BRANCH := main

all: 
	docker-compose up --build

front:
	docker build -f frontend/frontend_dockerfile -t "frontend" ./frontend
	docker run --rm -p 3000:80 frontend

back:
	docker build -f backend/backend_dockerfile -t "backend" ./backend
	docker run --rm -p 5000:5000 backend

pull:
	git pull origin $(MAIN_BRANCH)

push:
	git push origin $(MAIN_BRANCH)
