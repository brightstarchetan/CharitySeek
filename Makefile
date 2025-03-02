MAIN_BRANCH := main

front:
	docker build -f frontend_dockerfile -t "frontend" .
	docker run --rm -p 3000:3000 frontend

back:
	docker build -f backend_dockerfile -t "backend" .
	docker run --rm -p 5000:5000 backend

pull:
	git pull origin $(MAIN_BRANCH)

push:
	git push origin $(MAIN_BRANCH)
