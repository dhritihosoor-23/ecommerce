from models import SessionLocal, Order, init_db
import random
from faker import Faker

fake = Faker()
init_db()
db = SessionLocal()

for i in range(10):
    o = Order(
        customer_name=fake.name(),
        product=f"Product {random.randint(1,6)}",
        quantity=random.randint(1,5),
        price=round(random.uniform(99,999),2),
        status=random.choice(["pending","shipped","delivered","cancelled"])
    )
    db.add(o)

db.commit()
db.close()
print("Inserted sample orders.")
