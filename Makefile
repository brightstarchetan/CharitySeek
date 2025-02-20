MAIN_BRANCH := main

run:
	docker build -t "frontend:dockerfile" .
	docker run -p 3000:3000 frontend:dockerfile

pull:
	git pull origin $(MAIN_BRANCH)

push:
	git push origin $(MAIN_BRANCH)
