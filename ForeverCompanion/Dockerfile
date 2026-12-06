FROM python:3.13-alpine
WORKDIR /app
COPY sync.py friends.py dashboard.html ./
COPY party/ ./party/
EXPOSE 8765
CMD ["python", "-Bu", "sync.py", "serve", "--bind", "0.0.0.0", "--no-browser"]
