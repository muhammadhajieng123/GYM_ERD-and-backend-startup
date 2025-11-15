erDiagram
    GYM ||--o{ TRAINER : has
    GYM ||--o{ TRAINEE : has
    TRAINER ||--o{ TRAINEE : trains

    GYM {
      string _id PK
      string name
      string location
      string phone
      datetime createdAt
    }
    TRAINER {
      string _id PK
      string name
      string email
      string phone
      string gym_id FK
      string specialty
      datetime createdAt
    }
    TRAINEE {
      string _id PK
      string name
      string email
      string phone
      string gym_id FK
      string trainer_id FK
      date membership_start
      date membership_end
      datetime createdAt
    }