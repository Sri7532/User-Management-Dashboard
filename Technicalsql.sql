/* 
   Create Users table

CREATE TABLE Users (
    user_id INT PRIMARY KEY,   
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE,
    created_at DATE   
);

/* 
   Create Orders table
*/
CREATE TABLE Orders (
    order_id INT PRIMARY KEY, 
    user_id INT NOT NULL,    
    order_amount DECIMAL(10, 2), 
    order_date DATE,           
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);



*/


 /*SQL query to find the top 3 users*/

SELECT 
    Users.user_id,
    Users.name,
    COUNT(Orders.order_id) AS total_orders,     
    SUM(Orders.order_amount) AS total_amount
FROM Users Users
JOIN Orders Orders
    ON Users.user_id = Orders.user_id       
GROUP BY Users.user_id, Users.name
HAVING 
    COUNT(Orders.order_id) >= 5               -- Condition 1: at least 5 orders
    AND
    SUM(Orders.order_amount) > (
        /* 
           Subquery to calculate the average of
           total order amounts of all users
        */
        SELECT AVG(user_total)
        FROM (
            SELECT 
                SUM(order_amount) AS user_total
            FROM Orders
            GROUP BY user_id
        ) avg_table
    )
ORDER BY total_amount DESC                  -- Sort by highest total amount
WHERE ROWNUM <= 3;
