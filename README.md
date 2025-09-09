# Kafka POC

This is for testing purposes only, but it works!

## Docker Side

### Create the containers
```
docker compose up -d
```


### Creates a topic called `test-topic`
```
docker exec -it kafka kafka-topics \
  --create \
  --topic test-topic \
  --bootstrap-server localhost:9092 \
  --partitions 1 \
  --replication-factor 1
```

### Produces a message
```
docker exec -it kafka kafka-console-producer \
  --topic test-topic \
  --bootstrap-server localhost:9092
```

### Consumes a message
```
docker exec -it kafka kafka-console-consumer \
  --topic test-topic \
  --bootstrap-server localhost:9092 \
  --from-beginning
```

## Frontend/Backend
Everything working smoothly with docker, but now it's the time!

That's how it should be generally!

`Frontend <-> API Gateway/Websocket <-> Producers/Consumers`

- Before testing this POC be aware having create the kafka container and running at 9092 port
- Have fun!

```
npm start
```


Note:
- To make it this POC more interactive make sure send any payload to this endpoint `http://localhost:4000/users/signup`.
- Don't mock the lame frontend side 🥲.
