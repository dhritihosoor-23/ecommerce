from flask import Flask, request, jsonify
from flask_cors import CORS
from models import SessionLocal, Order, init_db

# initialize DB
init_db()

app = Flask(__name__)
CORS(app)

def order_to_dict(o):
    return {
        "id": o.id,
        "customer_name": o.customer_name,
        "product": o.product,
        "quantity": o.quantity,
        "price": o.price,
        "status": o.status,
        "created_at": o.created_at.isoformat()
    }

@app.route("/")
def index():
    return jsonify({"status":"ok","message":"E-commerce Order Management API"})

@app.route("/api/orders", methods=["GET"])
def list_orders():
    db = SessionLocal()
    orders = db.query(Order).order_by(Order.created_at.desc()).all()
    db.close()
    return jsonify([order_to_dict(o) for o in orders]), 200

@app.route("/api/orders", methods=["POST"])
def create_order():
    data = request.get_json()
    required = ["customer_name","product","quantity","price"]
    if not all(k in data for k in required):
        return jsonify({"error":"missing fields"}), 400
    db = SessionLocal()
    o = Order(
        customer_name=data["customer_name"],
        product=data["product"],
        quantity=int(data["quantity"]),
        price=float(data["price"]),
        status=data.get("status","pending")
    )
    db.add(o)
    db.commit()
    db.refresh(o)
    db.close()
    return jsonify(order_to_dict(o)), 201

@app.route("/api/orders/<int:order_id>", methods=["DELETE"])
def delete_order(order_id):
    db = SessionLocal()
    o = db.query(Order).filter(Order.id == order_id).first()
    if not o:
        db.close()
        return jsonify({"error":"not found"}), 404
    db.delete(o)
    db.commit()
    db.close()
    return jsonify({"deleted": True}), 200

if __name__ == "__main__":
    app.run(debug=True, port=5000)
