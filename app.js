/**
 * 得正 (Dejeng) Oolong Tea Project - 트레이닝 퀴즈 (연습 모드)
 * oolongteaproject.vercel.app/training 과 100% 동일한 엔진 및 UI
 */

// --- 1. Database & Lookups (from oolongteaproject.vercel.app) ---
const b = [
  { id: "O1", category: "오리지널 티", nameKo: "블랙티", nameEn: "Black Tea", lines: ["블랙티"], isOriginal: true },
  { id: "O2", category: "오리지널 티", nameKo: "그린티", nameEn: "Green Tea", lines: ["그린티"], isOriginal: true },
  { id: "O3", category: "오리지널 티", nameKo: "스프링 우롱티", nameEn: "Spring Oolong Tea", lines: ["스프링 우롱티"], isOriginal: true },
  { id: "O4", category: "오리지널 티", nameKo: "라이트 로스티드 우롱티", nameEn: "Light Roasted Oolong Tea", lines: ["라이트 로스티드", "우롱티"], isOriginal: true },
  { id: "O5", category: "오리지널 티", nameKo: "다크 로스티드 우롱티", nameEn: "Dark Roasted Oolong Tea", lines: ["다크 로스티드", "우롱티"], isOriginal: true },
  { id: "M1", category: "클래식 밀크티", nameKo: "블랙 밀크티", nameEn: "Black Milk Tea", lines: ["블랙 밀크티"], isOriginal: false },
  { id: "M2", category: "클래식 밀크티", nameKo: "그린 밀크티", nameEn: "Green Milk Tea", lines: ["그린 밀크티"], isOriginal: false },
  { id: "M3", category: "클래식 밀크티", nameKo: "라이트 로스티드 우롱 밀크티", nameEn: "Light Roasted Oolong Milk Tea", lines: ["라이트 로스티드", "우롱 밀크티"], isOriginal: false },
  { id: "M4", category: "클래식 밀크티", nameKo: "다크 로스티드 우롱 밀크티", nameEn: "Dark Roasted Oolong Milk Tea", lines: ["다크 로스티드", "우롱 밀크티"], isOriginal: false },
  { id: "M5", category: "클래식 밀크티", nameKo: "호지차 밀크티", nameEn: "Hojicha Milk Tea", lines: ["호지차 밀크티"], isOriginal: false },
  { id: "L1", category: "신선한 우유", nameKo: "블랙티 라떼", nameEn: "Black Tea Latte", lines: ["블랙티 라떼"], isOriginal: false },
  { id: "L2", category: "신선한 우유", nameKo: "그린티 라떼", nameEn: "Green Tea Latte", lines: ["그린티 라떼"], isOriginal: false },
  { id: "L3", category: "신선한 우유", nameKo: "라이트 로스티드 우롱티 라떼", nameEn: "Light Roasted Oolong Tea Latte", lines: ["라이트 로스티드", "우롱티 라떼"], isOriginal: false },
  { id: "L4", category: "신선한 우유", nameKo: "다크 로스티드 우롱티 라떼", nameEn: "Dark Roasted Oolong Tea Latte", lines: ["다크 로스티드", "우롱티 라떼"], isOriginal: false },
  { id: "L5", category: "신선한 우유", nameKo: "호지차 라떼", nameEn: "Hojicha Latte", lines: ["호지차 라떼"], isOriginal: false },
  { id: "C1", category: "치즈 밀크폼", nameKo: "치즈 밀크폼 스프링 우롱티", nameEn: "Cheese Milk Foam Spring Oolong Tea", lines: ["치즈 밀크폼", "스프링 우롱티"], isOriginal: false },
  { id: "C2", category: "치즈 밀크폼", nameKo: "치즈 밀크폼 라이트 로스티드 우롱티", nameEn: "Cheese Milk Foam Light Roasted Oolong Tea", lines: ["치즈 밀크폼", "라이트 로스티드 우롱티"], isOriginal: false },
  { id: "C3", category: "치즈 밀크폼", nameKo: "치즈 밀크폼 다크 로스티드 우롱티", nameEn: "Cheese Milk Foam Dark Roasted Oolong Tea", lines: ["치즈 밀크폼", "다크 로스티드 우롱티"], isOriginal: false },
  { id: "C4", category: "치즈 밀크폼", nameKo: "치즈 밀크폼 호지차", nameEn: "Cheese Milk Foam Hojicha", lines: ["치즈 밀크폼", "호지차"], isOriginal: false },
  { id: "C5", category: "치즈 밀크폼", nameKo: "치즈 밀크폼 그린티", nameEn: "Cheese Milk Foam Green Tea", lines: ["치즈 밀크폼", "그린티"], isOriginal: false },
  { id: "C6", category: "치즈 밀크폼", nameKo: "치즈 밀크폼 블랙티", nameEn: "Cheese Milk Foam Black Tea", lines: ["치즈 밀크폼", "블랙티"], isOriginal: false },
  { id: "F1", category: "더블 과일티", nameKo: "레몬 스프링 우롱티", nameEn: "Lemon Spring Oolong Tea", lines: ["레몬 스프링", "우롱티"], isOriginal: false },
  { id: "F2", category: "더블 과일티", nameKo: "오렌지 스프링 우롱티", nameEn: "Orange Spring Oolong Tea", lines: ["오렌지 스프링", "우롱티"], isOriginal: false },
  { id: "O6", category: "오리지널 티", nameKo: "루이보스", nameEn: "Rooibos", lines: ["루이보스"], isOriginal: true },
  { id: "C7", category: "치즈 밀크폼", nameKo: "치즈 밀크폼 초코", nameEn: "Cheese Milk Foam Chocolate", lines: ["치즈 밀크폼", "초코"], isOriginal: false },
  { id: "F3", category: "더블 과일티", nameKo: "자몽 시트러스 우롱티", nameEn: "Grapefruit Citrus Oolong Tea", lines: ["자몽 시트러스", "우롱티"], isOriginal: false }
];

const f = {
  5: 5, 10: 10, 15: 10, 20: 15, 25: 20, 30: 25, 35: 25, 40: 30, 45: 35, 50: 40,
  55: 40, 60: 45, 65: 50, 70: 55, 75: 55, 80: 60, 85: 65, 90: 70, 95: 70, 100: 75,
  110: 85, 120: 90, 130: 100, 140: 105, 150: 115, 160: 120, 170: 130, 180: 135,
  190: 145, 200: 150, 210: 160, 220: 165, 230: 175, 240: 180, 250: 190, 260: 195,
  270: 205, 280: 210, 290: 220, 300: 225, 310: 235, 320: 240, 330: 250, 340: 255,
  350: 265, 400: 300
};

const v = { .5: .5, .8: .5, 1: .8, 1.2: 1, 2.5: 2, 3: 2.5, 3.5: 2.5, 4: 3 };
const y = { .8: .5, 1: .5, 1.2: .8, 1.5: 1, 1.8: 1.2, 2.2: 1.5, 2.5: 2.2 };

let j = {
  "original": {
    "rooibos_M": {
      "보통": {
        "ice": 2.2,
        "syrup": [
          20,
          15,
          10,
          5
        ],
        "tea": 170
      },
      "적게": {
        "ice": 1.8,
        "syrup": [
          20,
          15,
          10,
          5
        ],
        "tea": 220
      },
      "매우적게": {
        "ice": 1.5,
        "syrup": [
          25,
          15,
          10,
          5
        ],
        "tea": 260
      },
      "없이": {
        "ice": 1.5,
        "syrup": [
          25,
          15,
          10,
          5
        ],
        "tea": 280
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          25,
          15,
          10,
          5
        ],
        "tea": 350
      }
    },
    "rooibos_L": {
      "보통": {
        "ice": 2.5,
        "syrup": [
          25,
          15,
          10,
          5
        ],
        "tea": 220
      },
      "적게": {
        "ice": 2.2,
        "syrup": [
          25,
          15,
          10,
          5
        ],
        "tea": 280
      },
      "매우적게": {
        "ice": 1.8,
        "syrup": [
          30,
          20,
          15,
          10
        ],
        "tea": 360
      },
      "없이": {
        "ice": 1.8,
        "syrup": [
          30,
          20,
          15,
          10
        ],
        "tea": 380
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          30,
          20,
          15,
          10
        ],
        "tea": 450
      }
    },
    "black_M": {
      "보통": {
        "ice": 2.2,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "tea": 110,
        "hotwater": 50
      },
      "적게": {
        "ice": 1.8,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "tea": 150,
        "hotwater": 70
      },
      "매우적게": {
        "ice": 1.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 180,
        "hotwater": 80
      },
      "없이": {
        "ice": 1.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 190,
        "hotwater": 90
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 260,
        "hotwater": 250
      }
    },
    "black_L": {
      "보통": {
        "ice": 2.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 150,
        "hotwater": 70
      },
      "적게": {
        "ice": 2.2,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 190,
        "hotwater": 90
      },
      "매우적게": {
        "ice": 1.8,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "tea": 250,
        "hotwater": 100
      },
      "없이": {
        "ice": 1.8,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "tea": 260,
        "hotwater": 120
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "tea": 320,
        "hotwater": 320
      }
    },
    "green_M": {
      "보통": {
        "ice": 2.2,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "tea": 170
      },
      "적게": {
        "ice": 1.8,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "tea": 220
      },
      "매우적게": {
        "ice": 1.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 260
      },
      "없이": {
        "ice": 1.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 280
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 350
      }
    },
    "green_L": {
      "보통": {
        "ice": 2.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 220
      },
      "적게": {
        "ice": 2.2,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 280
      },
      "매우적게": {
        "ice": 1.8,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "tea": 360
      },
      "없이": {
        "ice": 1.8,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "tea": 380
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "tea": 450
      }
    },
    "spring_M": {
      "보통": {
        "ice": 1.8,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "tea": 250
      },
      "적게": {
        "ice": 1.5,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "tea": 280
      },
      "매우적게": {
        "ice": 1.2,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 340
      },
      "없이": {
        "ice": 1.2,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 340
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 400
      }
    },
    "spring_L": {
      "보통": {
        "ice": 2.2,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 300
      },
      "적게": {
        "ice": 1.8,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 340
      },
      "매우적게": {
        "ice": 1.5,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "tea": 440
      },
      "없이": {
        "ice": 1.5,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "tea": 440
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "tea": 500
      }
    }
  },
  "milk": {
    "black_M": {
      "보통": {
        "ice": 2.2,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "creamer": 3,
        "tea": 170
      },
      "적게": {
        "ice": 1.8,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "creamer": 3,
        "tea": 220
      },
      "매우적게": {
        "ice": 1.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "creamer": 4,
        "tea": 260
      },
      "없이": {
        "ice": 1.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "creamer": 4,
        "tea": 280
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "creamer": 4,
        "tea": 350
      }
    },
    "black_L": {
      "보통": {
        "ice": 2.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "creamer": 4,
        "tea": 220
      },
      "적게": {
        "ice": 2.2,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "creamer": 4,
        "tea": 280
      },
      "매우적게": {
        "ice": 1.8,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "creamer": 5,
        "tea": 360
      },
      "없이": {
        "ice": 1.8,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "creamer": 5,
        "tea": 380
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "creamer": 5,
        "tea": 450
      }
    },
    "black_topping_M": {
      "보통": {
        "ice": 1.8,
        "syrup": [
          25,
          15,
          10,
          5
        ],
        "creamer": 2.5,
        "tea": 130
      },
      "적게": {
        "ice": 1.5,
        "syrup": [
          25,
          15,
          10,
          5
        ],
        "creamer": 2.5,
        "tea": 160
      },
      "매우적게": {
        "ice": 1.2,
        "syrup": [
          30,
          20,
          15,
          10
        ],
        "creamer": 3.5,
        "tea": 180
      },
      "없이": {
        "ice": 1.2,
        "syrup": [
          30,
          20,
          15,
          10
        ],
        "creamer": 3.5,
        "tea": 200
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          30,
          20,
          15,
          10
        ],
        "creamer": 3.5,
        "tea": 280
      }
    },
    "black_topping_L": {
      "보통": {
        "ice": 2.2,
        "syrup": [
          30,
          20,
          15,
          10
        ],
        "creamer": 3.5,
        "tea": 180
      },
      "적게": {
        "ice": 1.8,
        "syrup": [
          30,
          20,
          15,
          10
        ],
        "creamer": 3.5,
        "tea": 210
      },
      "매우적게": {
        "ice": 1.5,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "creamer": 4.5,
        "tea": 260
      },
      "없이": {
        "ice": 1.5,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "creamer": 4.5,
        "tea": 280
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "creamer": 4.5,
        "tea": 360
      }
    },
    "hojicha_M": {
      "보통": {
        "ice": 2.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "hojicha": 1,
        "creamer": 3,
        "hotwater": 150
      },
      "적게": {
        "ice": 2.2,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "hojicha": 1,
        "creamer": 3,
        "hotwater": 180
      },
      "매우적게": {
        "ice": 1.8,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "hojicha": 1.2,
        "creamer": 4,
        "hotwater": 200
      },
      "없이": {
        "ice": 1.8,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "hojicha": 1.2,
        "creamer": 4,
        "hotwater": 220
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "hojicha": 1.2,
        "creamer": 4,
        "hotwater": 250
      }
    },
    "hojicha_L": {
      "보통": {
        "ice": 3,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "hojicha": 1.2,
        "creamer": 4,
        "hotwater": 200
      },
      "적게": {
        "ice": 2.5,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "hojicha": 1.2,
        "creamer": 4,
        "hotwater": 230
      },
      "매우적게": {
        "ice": 2.2,
        "syrup": [
          70,
          45,
          30,
          15
        ],
        "hojicha": 1.5,
        "creamer": 5,
        "hotwater": 250
      },
      "없이": {
        "ice": 2.2,
        "syrup": [
          70,
          45,
          30,
          15
        ],
        "hojicha": 1.5,
        "creamer": 5,
        "hotwater": 270
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          70,
          45,
          30,
          15
        ],
        "hojicha": 1.5,
        "creamer": 5,
        "hotwater": 300
      }
    }
  },
  "latte": {
    "black_M": {
      "보통": {
        "ice": 0.8,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "tea": 150,
        "milk": 100
      },
      "적게": {
        "ice": 0.8,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "tea": 170,
        "milk": 130
      },
      "매우적게": {
        "ice": 0.8,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 180,
        "milk": 150
      },
      "없이": {
        "ice": 0.8,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 200,
        "milk": 170
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "tea": 250,
        "milk": 200
      }
    },
    "black_L": {
      "보통": {
        "ice": 1,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 200,
        "milk": 150
      },
      "적게": {
        "ice": 1,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 220,
        "milk": 180
      },
      "매우적게": {
        "ice": 1,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "tea": 230,
        "milk": 200
      },
      "없이": {
        "ice": 1,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "tea": 250,
        "milk": 220
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "tea": 300,
        "milk": 250
      }
    },
    "hojicha_M": {
      "보통": {
        "ice": 0.5,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "hojicha": 1,
        "hotwater": 80,
        "milk": 200
      },
      "적게": {
        "ice": 0.5,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "hojicha": 1,
        "hotwater": 100,
        "milk": 220
      },
      "매우적게": {
        "ice": 0.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "hojicha": 1.2,
        "hotwater": 100,
        "milk": 250
      },
      "없이": {
        "ice": 0.5,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "hojicha": 1.2,
        "hotwater": 120,
        "milk": 270
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "hojicha": 1.2,
        "hotwater": 120,
        "milk": 330
      }
    },
    "hojicha_L": {
      "보통": {
        "ice": 0.8,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "hojicha": 1.2,
        "hotwater": 90,
        "milk": 290
      },
      "적게": {
        "ice": 0.8,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "hojicha": 1.2,
        "hotwater": 120,
        "milk": 310
      },
      "매우적게": {
        "ice": 0.8,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "hojicha": 1.5,
        "hotwater": 130,
        "milk": 340
      },
      "없이": {
        "ice": 0.8,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "hojicha": 1.5,
        "hotwater": 150,
        "milk": 360
      },
      "뜨겁게": {
        "ice": "x",
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "hojicha": 1.5,
        "hotwater": 150,
        "milk": 400
      }
    }
  },
  "fruit": {
    "grapefruit_M": {
      "보통": {
        "ice": 2.2,
        "syrup": [
          30,
          20,
          15,
          10
        ],
        "grapefruit": 10,
        "pomelo": 30,
        "dark": 140
      },
      "적게": {
        "ice": 1.8,
        "syrup": [
          30,
          20,
          15,
          10
        ],
        "grapefruit": 10,
        "pomelo": 35,
        "dark": 210
      },
      "매우적게": {
        "ice": 1.5,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "grapefruit": 20,
        "pomelo": 45,
        "dark": 250
      },
      "없이": {
        "ice": 1.5,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "grapefruit": 20,
        "pomelo": 45,
        "dark": 270
      }
    },
    "grapefruit_L": {
      "보통": {
        "ice": 2.5,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "grapefruit": 20,
        "pomelo": 35,
        "dark": 200
      },
      "적게": {
        "ice": 2.2,
        "syrup": [
          40,
          25,
          15,
          10
        ],
        "grapefruit": 20,
        "pomelo": 40,
        "dark": 240
      },
      "매우적게": {
        "ice": 1.8,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "grapefruit": 30,
        "pomelo": 50,
        "dark": 310
      },
      "없이": {
        "ice": 1.8,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "grapefruit": 30,
        "pomelo": 50,
        "dark": 330
      }
    },
    "orange_M": {
      "보통": {
        "ice": 2.2,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "orange": 80,
        "spring": 120,
        "dark": 40
      },
      "적게": {
        "ice": 1.8,
        "syrup": [
          50,
          30,
          20,
          10
        ],
        "orange": 90,
        "spring": 170,
        "dark": 40
      },
      "매우적게": {
        "ice": 1.5,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "orange": 110,
        "spring": 190,
        "dark": 60
      },
      "없이": {
        "ice": 1.5,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "orange": 110,
        "spring": 210,
        "dark": 60
      }
    },
    "orange_L": {
      "보통": {
        "ice": 2.5,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "orange": 100,
        "spring": 170,
        "dark": 50
      },
      "적게": {
        "ice": 2.2,
        "syrup": [
          60,
          40,
          25,
          15
        ],
        "orange": 110,
        "spring": 210,
        "dark": 50
      },
      "매우적게": {
        "ice": 1.8,
        "syrup": [
          70,
          45,
          30,
          15
        ],
        "orange": 140,
        "spring": 240,
        "dark": 70
      },
      "없이": {
        "ice": 1.8,
        "syrup": [
          70,
          45,
          30,
          15
        ],
        "orange": 140,
        "spring": 260,
        "dark": 70
      }
    },
    "lemon_M": {
      "보통": {
        "ice": 2.2,
        "syrup": [
          55,
          45,
          35,
          20
        ],
        "lemon": 30,
        "spring": 80,
        "dark": 100
      },
      "적게": {
        "ice": 1.8,
        "syrup": [
          55,
          45,
          35,
          20
        ],
        "lemon": 30,
        "spring": 90,
        "dark": 120
      },
      "매우적게": {
        "ice": 1.5,
        "syrup": [
          65,
          55,
          45,
          25
        ],
        "lemon": 40,
        "spring": 100,
        "dark": 140
      },
      "없이": {
        "ice": 1.5,
        "syrup": [
          65,
          55,
          45,
          25
        ],
        "lemon": 40,
        "spring": 120,
        "dark": 160
      }
    },
    "lemon_L": {
      "보통": {
        "ice": 2.5,
        "syrup": [
          65,
          55,
          45,
          25
        ],
        "lemon": 40,
        "spring": 100,
        "dark": 120
      },
      "적게": {
        "ice": 2.2,
        "syrup": [
          65,
          55,
          45,
          25
        ],
        "lemon": 40,
        "spring": 120,
        "dark": 150
      },
      "매우적게": {
        "ice": 1.8,
        "syrup": [
          75,
          65,
          55,
          30
        ],
        "lemon": 50,
        "spring": 140,
        "dark": 180
      },
      "없이": {
        "ice": 1.8,
        "syrup": [
          75,
          65,
          55,
          30
        ],
        "lemon": 50,
        "spring": 160,
        "dark": 200
      }
    }
  },
  "cheese": {
    "black_M": {
      "ice": 1.5,
      "syrup": [
        30,
        20,
        15,
        10
      ],
      "tea": 150,
      "hotwater": 50
    },
    "black_L": {
      "ice": 2,
      "syrup": [
        40,
        25,
        15,
        10
      ],
      "tea": 180,
      "hotwater": 70
    },
    "green_M": {
      "ice": 1.5,
      "syrup": [
        30,
        20,
        15,
        10
      ],
      "tea": 200
    },
    "green_L": {
      "ice": 2,
      "syrup": [
        40,
        25,
        15,
        10
      ],
      "tea": 250
    },
    "spring_M": {
      "ice": 1.5,
      "syrup": [
        30,
        20,
        15,
        10
      ],
      "tea": 220
    },
    "spring_L": {
      "ice": 2,
      "syrup": [
        40,
        25,
        15,
        10
      ],
      "tea": 300
    },
    "choco_M": {
      "ice": 1.5,
      "syrup": [
        15,
        10,
        5,
        5
      ],
      "choco": 3.5,
      "hotwater": 200
    },
    "choco_L": {
      "ice": 2,
      "syrup": [
        25,
        15,
        10,
        5
      ],
      "choco": 4.5,
      "hotwater": 250
    },
    "hojicha_M": {
      "ice": 1.5,
      "syrup": [
        40,
        25,
        15,
        10
      ],
      "hojicha": 0.5,
      "creamer": 0.5,
      "hotwater": 180
    },
    "hojicha_L": {
      "ice": 2,
      "syrup": [
        50,
        30,
        20,
        10
      ],
      "hojicha": 0.8,
      "creamer": 0.8,
      "hotwater": 230
    }
  },
  "fieldOrders": {
    "original": {
      "default": {
        "ice": "얼음, 시럽, 티",
        "hot": "시럽, 티"
      }
    },
    "fruit": {
      "default": {
        "ice": "얼음, 시럽, 주스, 티",
        "hot": ""
      }
    },
    "milk": {
      "default": {
        "ice": "크리머, 시럽, 티, 얼음",
        "hot": "크리머, 시럽, 티"
      },
      "hojicha": {
        "ice": "온수, 호지차, 크리머, 시럽, 얼음",
        "hot": "온수, 호지차, 크리머, 시럽"
      }
    },
    "latte": {
      "default": {
        "ice": "얼음, 시럽, 티, 우유",
        "hot": "시럽, 티, 우유"
      },
      "hojicha": {
        "ice": "얼음, 시럽, 온수, 호지차, 우유",
        "hot": "온수, 호지차, 시럽, 우유"
      }
    },
    "cheese": {
      "default": {
        "ice": "티, 시럽, 얼음",
        "hot": ""
      },
      "choco": {
        "ice": "온수, 초코, 얼음, 시럽",
        "hot": ""
      },
      "hojicha": {
        "ice": "온수, 호지차, 얼음, 시럽",
        "hot": ""
      }
    }
  }
};

// --- 2. Random selection & Helper functions ---
function w(arr) {
  let total = arr.reduce((acc, cur) => acc + cur.weight, 0);
  let rand = Math.random() * total;
  let running = 0;
  for (let item of arr) {
    if (rand <= (running += item.weight)) return item.value;
  }
  return arr[arr.length - 1].value;
}

const defaultFieldOrders = {
  original: {
    default: { ice: "얼음, 시럽, 티", hot: "시럽, 티" }
  },
  fruit: {
    default: { ice: "얼음, 시럽, 주스, 티", hot: "" }
  },
  milk: {
    default: { ice: "크리머, 시럽, 티, 얼음", hot: "크리머, 시럽, 티" },
    hojicha: { ice: "온수, 호지차, 크리머, 시럽, 얼음", hot: "온수, 호지차, 크리머, 시럽" }
  },
  latte: {
    default: { ice: "얼음, 시럽, 티, 우유", hot: "시럽, 티, 우유" },
    hojicha: { ice: "얼음, 시럽, 온수, 호지차, 우유", hot: "온수, 호지차, 시럽, 우유" }
  },
  cheese: {
    default: { ice: "티, 시럽, 얼음", hot: "" },
    choco: { ice: "온수, 초코, 얼음, 시럽", hot: "" },
    hojicha: { ice: "온수, 호지차, 얼음, 시럽", hot: "" }
  }
};

const keywordMap = {
  "얼음": "ice",
  "시럽": "syrup",
  "크리머": "creamer",
  "티": "tea",
  "우유": "milk",
  "주스": "juice",
  "호지차": "hojicha",
  "온수": "hotwater",
  "뜨거운물": "hotwater",
  "뜨거운 물": "hotwater",
  "초코": "choco"
};

function parseOrderTokens(str) {
  if (!str) return [];
  return str.split(/[,\s→>]+/)
    .map(s => s.trim())
    .filter(Boolean)
    .map(word => keywordMap[word] || word);
}

function k(quiz) {
  const isHot = (quiz.ice === "뜨겁게" || quiz.ice === "따뜻하게");
  const cat = quiz.menu.category;
  const name = quiz.menu.nameKo;

  let catKey = "original";
  if (cat === "클래식 밀크티" || cat === "밀크티") catKey = "milk";
  else if (cat === "신선한 우유" || cat === "라떼") catKey = "latte";
  else if (cat === "더블 과일티" || cat === "과일티") catKey = "fruit";
  else if (cat === "치즈 밀크폼") catKey = "cheese";

  const catOrders = j?.fieldOrders?.[catKey] || defaultFieldOrders[catKey] || {};
  let subKey = "default";
  if (name.includes("호지차")) subKey = "hojicha";
  else if (name.includes("초코")) subKey = "choco";

  const orders = catOrders[subKey] || catOrders["default"] || catOrders;
  const orderStr = isHot ? (orders.hot || "") : (orders.ice || "");
  const tokens = parseOrderTokens(orderStr);

  const avail = {};
  if (catKey === "original") {
    avail.ice = { id: "ice", name: "얼음" };
    avail.syrup = { id: "syrup", name: "시럽" };
    avail.tea = { id: "tea", name: "티" };
    if (name.includes("블랙")) avail.hotwater = { id: "hotwater", name: "온수" };
  } else if (catKey === "milk") {
    if (name.includes("호지차")) {
      avail.hotwater = { id: "hotwater", name: "온수" };
      avail.hojicha = { id: "hojicha", name: "호지차" };
      avail.creamer = { id: "creamer", name: "크리머" };
      avail.syrup = { id: "syrup", name: "시럽" };
      avail.ice = { id: "ice", name: "얼음" };
    } else {
      avail.creamer = { id: "creamer", name: "크리머" };
      avail.syrup = { id: "syrup", name: "시럽" };
      avail.tea = { id: "tea", name: "티" };
      avail.ice = { id: "ice", name: "얼음" };
    }
  } else if (catKey === "latte") {
    if (name.includes("호지차")) {
      avail.hotwater = { id: "hotwater", name: "온수" };
      avail.hojicha = { id: "hojicha", name: "호지차" };
      avail.ice = { id: "ice", name: "얼음" };
      avail.syrup = { id: "syrup", name: "시럽" };
      avail.milk = { id: "milk", name: "우유" };
    } else {
      avail.ice = { id: "ice", name: "얼음" };
      avail.syrup = { id: "syrup", name: "시럽" };
      avail.tea = { id: "tea", name: "티" };
      avail.milk = { id: "milk", name: "우유" };
    }
  } else if (catKey === "fruit") {
    avail.ice = { id: "ice", name: "얼음" };
    avail.syrup = { id: "syrup", name: "시럽" };
    if (name.includes("자몽")) {
      avail.grapefruit = { id: "grapefruit", name: "자몽" };
      avail.pomelo = { id: "pomelo", name: "포멜로" };
      avail.dark = { id: "dark", name: "다크" };
    } else if (name.includes("오렌지")) {
      avail.orange = { id: "orange", name: "오렌지" };
      avail.spring = { id: "spring", name: "스프링" };
      avail.dark = { id: "dark", name: "다크" };
    } else if (name.includes("레몬")) {
      avail.lemon = { id: "lemon", name: "레몬" };
      avail.spring = { id: "spring", name: "스프링" };
      avail.dark = { id: "dark", name: "다크" };
    }
  } else if (catKey === "cheese") {
    if (name.includes("초코")) {
      avail.ice = { id: "ice", name: "얼음" };
      avail.syrup = { id: "syrup", name: "시럽" };
      avail.choco = { id: "choco", name: "초코" };
      avail.hotwater = { id: "hotwater", name: "온수" };
    } else if (name.includes("호지차")) {
      avail.hotwater = { id: "hotwater", name: "온수" };
      avail.hojicha = { id: "hojicha", name: "호지차" };
      avail.creamer = { id: "creamer", name: "크리머" };
      avail.ice = { id: "ice", name: "얼음" };
      avail.syrup = { id: "syrup", name: "시럽" };
    } else {
      avail.tea = { id: "tea", name: "티" };
      if (name.includes("블랙")) avail.hotwater = { id: "hotwater", name: "온수" };
      avail.ice = { id: "ice", name: "얼음" };
      avail.syrup = { id: "syrup", name: "시럽" };
    }
  }

  // If hot, remove ice from avail
  if (isHot) {
    delete avail.ice;
  }

  const result = [];
  const used = new Set();

  for (const token of tokens) {
    if (token === "juice") {
      for (const jKey of ["grapefruit", "pomelo", "orange", "lemon"]) {
        if (avail[jKey] && !used.has(jKey)) {
          result.push(avail[jKey]);
          used.add(jKey);
        }
      }
    } else if (token === "tea") {
      if (avail.tea && !used.has("tea")) {
        result.push(avail.tea);
        used.add("tea");
      }
      for (const tKey of ["spring", "dark"]) {
        if (avail[tKey] && !used.has(tKey)) {
          result.push(avail[tKey]);
          used.add(tKey);
        }
      }
      if (avail.hotwater && !used.has("hotwater") && !name.includes("호지차") && !name.includes("초코")) {
        result.push(avail.hotwater);
        used.add("hotwater");
      }
    } else {
      if (avail[token] && !used.has(token)) {
        result.push(avail[token]);
        used.add(token);
      }
      if (token === "hojicha" && avail.creamer && !tokens.includes("creamer") && !used.has("creamer")) {
        result.push(avail.creamer);
        used.add("creamer");
      }
    }
  }

  for (const [key, field] of Object.entries(avail)) {
    if (!used.has(key)) {
      result.push(field);
      used.add(key);
    }
  }

  return result;
}

function N(name) {
  return name.includes("루이보스") ? "rooibos"
       : name.includes("초코") ? "choco"
       : name.includes("블랙") ? "black"
       : name.includes("자몽") ? "grapefruit"
       : name.includes("오렌지") ? "orange"
       : name.includes("레몬") ? "lemon"
       : name.includes("스프링") ? "spring"
       : name.includes("호지차") ? "hojicha"
       : "green";
}

function _(ice) {
  if (ice === "얼음 보통" || ice === "얼음 많이") return "보통";
  if (ice === "얼음 적게") return "적게";
  if (ice === "얼음 매우 적게" || ice === "얼음 매우적게" || ice === "매우적게") return "매우적게";
  if (ice === "얼음 없이" || ice === "상온") return "없이";
  if (ice === "뜨겁게" || ice === "따뜻하게") return "뜨겁게";
  return "보통";
}

function z(quiz, fieldId) {
  let val;
  let recipeObj = (function(e) {
    let t = N(e.menu.nameKo);
    let size = e.size;
    let hasTopping = "없음" !== e.topping;
    if ("클래식 밀크티" === e.menu.category && hasTopping && "hojicha" !== t) {
      let key = `black_topping_${size}`;
      let iceKey = _(e.ice);
      return j.milk[key]?.[iceKey];
    }
    let targetSize = (hasTopping && "L" === size) ? "M" : size;
    if ("치즈 밀크폼" === e.menu.category) {
      return j.cheese[`${t}_${targetSize}`] || null;
    }
    let catKey = "original";
    let typeKey = t;
    if ("클래식 밀크티" === e.menu.category) {
      catKey = "milk";
      if ("hojicha" !== t) typeKey = "black";
    } else if ("신선한 우유" === e.menu.category) {
      catKey = "latte";
      if ("hojicha" !== t) typeKey = "black";
    } else if ("더블 과일티" === e.menu.category) {
      catKey = "fruit";
    }
    let fullKey = `${typeKey}_${targetSize}`;
    let iceKey = _(e.ice);
    return j[catKey][fullKey]?.[iceKey] || null;
  })(quiz);

  if (!recipeObj) return "0";

  if ("syrup" === fieldId) {
    if ("0%" === quiz.sugar) return "0";
    let sugarIdx = "100%" === quiz.sugar ? 0 : "50%" === quiz.sugar ? 1 : "30%" === quiz.sugar ? 2 : "10%" === quiz.sugar ? 3 : -1;
    val = recipeObj.syrup ? recipeObj.syrup[sugarIdx] : 0;
  } else {
    val = recipeObj[fieldId];
  }

  if ("0%" === quiz.sugar) {
    if (quiz.menu.nameKo.includes("오렌지") && "spring" === fieldId) val = (val || 0) + 30;
    if (quiz.menu.nameKo.includes("레몬") && "dark" === fieldId) val = (val || 0) + 30;
  }

  if (undefined === val) return "0";
  if ("x" === val) return "x";

  let applyShorten = ("M" === quiz.size && "없음" !== quiz.topping);
  let typeCode = N(quiz.menu.nameKo);
  if ("클래식 밀크티" === quiz.menu.category && "hojicha" !== typeCode) applyShorten = false;
  if ("치즈 밀크폼" === quiz.menu.category) {
    applyShorten = ("M" === quiz.size && "없음" !== quiz.topping);
  }

  if (applyShorten && typeof val === "number" && val > 0) {
    let shortenType = "sugar_tea_juice_water_milk";
    if ("ice" === fieldId) shortenType = "ice";
    if ("hojicha" === fieldId || "creamer" === fieldId || "choco" === fieldId) shortenType = "powder";
    let orig = val;
    val = (shortenType === "sugar_tea_juice_water_milk") ? (f[orig] ?? orig)
        : (shortenType === "powder") ? (v[orig] ?? orig)
        : (shortenType === "ice") ? (y[orig] ?? orig)
        : orig;
  }

  return val.toString();
}


// --- 2.1 Section Presets (Spreadsheet Vertical Category Sections) ---
const SECTIONS = {
  "오리지널 티": [
    { id: "sec:rooibos", name: "루이보스", menus: ["루이보스"] },
    { id: "sec:black", name: "블랙티", menus: ["블랙티"] },
    { id: "sec:green_roasted", name: "그린 / 라이트 / 다크", menus: ["그린티", "라이트 로스티드 우롱티", "다크 로스티드 우롱티"] },
    { id: "sec:spring", name: "스프링", menus: ["스프링 우롱티"] }
  ],
  "클래식 밀크티": [
    { id: "sec:milk_basic", name: "블랙/그린/라이트/다크", menus: ["블랙 밀크티", "그린 밀크티", "라이트 로스티드 우롱 밀크티", "다크 로스티드 우롱 밀크티"], forceTopping: "without" },
    { id: "sec:milk_hojicha", name: "호지차", menus: ["호지차 밀크티"] },
    { id: "sec:milk_topping", name: "밀크티+펄", menus: ["블랙 밀크티", "그린 밀크티", "라이트 로스티드 우롱 밀크티", "다크 로스티드 우롱 밀크티"], forceTopping: "with" }
  ],
  "신선한 우유": [
    { id: "sec:latte_basic", name: "블랙/그린/라이트/다크", menus: ["블랙티 라떼", "그린티 라떼", "라이트 로스티드 우롱티 라떼", "다크 로스티드 우롱티 라떼"] },
    { id: "sec:latte_hojicha", name: "호지차", menus: ["호지차 라떼"] }
  ],
  "치즈 밀크폼": [
    { id: "sec:cheese_black", name: "블랙티", menus: ["치즈 밀크폼 블랙티"] },
    { id: "sec:cheese_teas", name: "그린/스프링/라이트/다크", menus: ["치즈 밀크폼 그린티", "치즈 밀크폼 스프링 우롱티", "치즈 밀크폼 라이트 로스티드 우롱티", "치즈 밀크폼 다크 로스티드 우롱티"] },
    { id: "sec:cheese_choco", name: "초코", menus: ["치즈 밀크폼 초코"] },
    { id: "sec:cheese_hojicha", name: "호지차", menus: ["치즈 밀크폼 호지차"] }
  ],
  "더블 과일티": [
    { id: "sec:fruit_lemon", name: "레몬", menus: ["레몬 스프링 우롱티"] },
    { id: "sec:fruit_orange", name: "오렌지", menus: ["오렌지 스프링 우롱티"] },
    { id: "sec:fruit_grape", name: "자몽", menus: ["자몽 시트러스 우롱티"] }
  ]
};

function L(userAns, targetAns) {
  let a = "" === (userAns || "").trim() ? "0" : (userAns || "").trim();
  let s = "" === (targetAns || "").trim() ? "0" : (targetAns || "").trim();
  if (a === s) return true;
  let numA = Number(a);
  let numS = Number(s);
  return !(isNaN(numA) || isNaN(numS)) && numA === numS;
}

// --- 3. App State & Logic ---
const CHALLENGE_RECORD_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdUj40kea-mgGdFJznTvKZtyShiyBTVIxqNUdeq5S5WwrpKRA/viewform?usp=pp_url';
const APP_BUILD_VERSION = document.querySelector('meta[name="app-build"]')?.content || '';
const CHALLENGE_FORM_FIELDS = {
  employee: 'entry.1316094893',
  recordCode: 'entry.734861592'
};
// The response sheet is shared for viewing. `export` is the public CSV endpoint
// that works on every device; the former `/pub` URL requires a separate publish ID.
const CHALLENGE_RANKING_CSV_URL = 'https://docs.google.com/spreadsheets/d/1kIlcPLr0GPp3yZkpoc9xEFrIBkKSvJLFVLHYMLnJmwk/export?format=csv&gid=1114167429';
const CHALLENGE_LOCAL_RANKINGS_KEY = 'dejeng-challenge-rankings';
// The public board remains private while the prize event is underway.
const EVENT_RANKING_VISIBLE_AT = new Date('2026-12-01T00:00:00+09:00');
const EMPLOYEES = ["고나영", "고성재", "곽재원", "권은림", "김사규", "김상아", "김수빈", "김용민", "김유리안", "김진영", "김혜인", "문현규", "박세희", "박재성", "박주아", "박지혜", "박혜인", "서주형", "송연주", "신승용", "양지윤", "엄수연", "여은", "염하늘", "이소정", "이아름", "이예진", "이지호", "이충호", "임믿음", "장가가", "장재혁", "장전호", "정성은", "조유진", "진관운", "창징", "채지훈", "최선아", "최영현", "호채억", "홍정정", "황재성", "황현민"];
let challengeTimerId = null;
let challengeCountdownId = null;
let latestChallengeRankingRecords = [];
let isChallengeRankingLoading = false;

async function refreshToLatestBuild() {
  if (!APP_BUILD_VERSION) return;
  try {
    const response = await fetch(`index.html?cache=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) return;
    const pageHtml = await response.text();
    const version = pageHtml.match(/<meta name="app-build" content="([0-9]+)">/)?.[1];
    const currentUrl = new URL(window.location.href);
    if (!version || version === APP_BUILD_VERSION || currentUrl.searchParams.get('build') === String(version)) return;
    currentUrl.searchParams.set('build', version);
    window.location.replace(currentUrl.toString());
  } catch (_) {
    // The quiz remains usable if the version manifest is temporarily unavailable.
  }
}

refreshToLatestBuild();

const state = {
  selectedCategory: "all",
  selectedMenu: "all",
  tempFilter: "all",     // 'all' | 'ice' | 'hot'
  toppingFilter: "all",  // 'all' | 'with' | 'without'
  currentQuiz: null,
  answers: {},
  activeFieldId: "ice",
  isInputBlank: true,
  isSubmitted: false,
  isAllCorrect: false,
  orderNumber: 1,
  mode: 'practice',
  challenge: null
};

function formatDuration(milliseconds) {
  return window.QuizTime.format(Number(milliseconds) / 1000);
}

function updateChallengeTimer() {
  const timer = document.getElementById('challengeTimer');
  if (!timer || !state.challenge) return;
  const elapsed = Number.isFinite(state.challenge.elapsedSeconds)
    ? state.challenge.elapsedSeconds * 1000
    : Date.now() - state.challenge.startedAt;
  timer.textContent = formatDuration(elapsed);
}

function stopChallengeTimer() {
  if (challengeTimerId) window.clearInterval(challengeTimerId);
  challengeTimerId = null;
}

function cancelChallengeCountdown() {
  if (challengeCountdownId) window.clearInterval(challengeCountdownId);
  challengeCountdownId = null;
  document.getElementById('challengeCountdown')?.classList.add('hidden');
}

let admissionPending = false;
async function beginChallengeCountdown() {
  if (challengeCountdownId || state.challenge || admissionPending) return;
  admissionPending = true;
  let admittedSessionId;
  try { admittedSessionId = await window.EventDeadline.admit('challenge'); }
  catch (error) { window.alert(error.message); return; }
  finally { admissionPending = false; }
  let count = 3;
  const overlay = document.getElementById('challengeCountdown');
  const number = document.getElementById('challengeCountdownNumber');
  setMode('challenge');
  document.getElementById('challengeEvent')?.classList.add('hidden');
  if (number) number.textContent = String(count);
  overlay?.classList.remove('hidden');
  challengeCountdownId = window.setInterval(() => {
    count -= 1;
    if (count > 0) {
      if (number) number.textContent = String(count);
      return;
    }
    cancelChallengeCountdown();
    startChallenge(admittedSessionId);
  }, 1000);
}

function setMode(mode) {
  state.mode = mode;
  const practice = document.getElementById('btnPracticeMode');
  const challenge = document.getElementById('btnChallengeMode');
  const event = document.getElementById('btnEventMode');
  const ranking = document.getElementById('btnRankingMode');
  const filterPanel = document.getElementById('filterPanel');
  const timer = document.getElementById('challengeTimer');
  const restartButton = document.getElementById('btnRestartChallenge');
  const ruleNotice = document.getElementById('challengeRuleNotice');
  const allowance = document.getElementById('challengeAllowance');
  const isChallenge = mode === 'challenge';
  const isRanking = mode === 'ranking';
  const isEvent = mode === 'event';
  document.body.classList.toggle('ranking-view', isRanking);
  document.body.classList.toggle('event-view', isEvent);
  practice?.classList.toggle('is-active', mode === 'practice');
  challenge?.classList.toggle('is-active', isChallenge);
  event?.classList.toggle('is-active', isEvent);
  ranking?.classList.toggle('is-active', isRanking);
  practice?.setAttribute('aria-selected', String(mode === 'practice'));
  challenge?.setAttribute('aria-selected', String(isChallenge));
  event?.setAttribute('aria-selected', String(isEvent));
  ranking?.setAttribute('aria-selected', String(isRanking));
  filterPanel?.classList.toggle('hidden', isChallenge || isRanking || isEvent);
  timer?.classList.toggle('hidden', !isChallenge || !state.challenge);
  restartButton?.classList.toggle('hidden', !isChallenge);
  ruleNotice?.classList.toggle('hidden', !isChallenge);
  allowance?.classList.toggle('hidden', !isChallenge);
}

function updateRankingBoardAvailability() {
  const rankingButton = document.getElementById('btnRankingMode');
  const eventIsActive = new Date() < EVENT_RANKING_VISIBLE_AT;
  rankingButton?.classList.toggle('hidden', eventIsActive);
  if (eventIsActive && state.mode === 'ranking') showChallengeEvent();
}

function renderChallengeAllowance() {
  const challenge = state.challenge;
  if (!challenge) return;
  const remaining = Math.max(0, 2 - challenge.wrongBlanks);
  const firstLife = document.getElementById('challengeAllowanceOne');
  const secondLife = document.getElementById('challengeAllowanceTwo');
  const text = document.getElementById('challengeAllowanceText');
  firstLife?.classList.toggle('is-lost', remaining < 1);
  secondLife?.classList.toggle('is-lost', remaining < 2);
  if (text) text.textContent = `${remaining} / 2`;
}

function startChallenge(admittedSessionId) {
  // Challenge mode always uses the full store probability distribution,
  // regardless of the filters used during the preceding practice session.
  state.selectedCategory = 'all';
  state.selectedMenu = 'all';
  state.tempFilter = 'all';
  state.toppingFilter = 'all';
  const selectCategory = document.getElementById('selectCategory');
  const selectMenu = document.getElementById('selectMenu');
  const selectTemp = document.getElementById('selectTemp');
  const selectTopping = document.getElementById('selectTopping');
  if (selectCategory) selectCategory.value = 'all';
  if (selectMenu) selectMenu.value = 'all';
  if (selectTemp) selectTemp.value = 'all';
  if (selectTopping) selectTopping.value = 'all';
  const employeeSelect = document.getElementById('challengeEmployee');
  if (employeeSelect) employeeSelect.value = '';
  document.getElementById('challengeSetupError')?.classList.add('hidden');
  document.getElementById('challengeRanking')?.classList.add('hidden');
  document.getElementById('challengeRankingComingSoon')?.classList.add('hidden');
  document.getElementById('challengeEvent')?.classList.add('hidden');
  document.getElementById('quizProblemStage')?.classList.remove('hidden');
  document.getElementById('shortenPromptContainer')?.classList.remove('hidden');
  document.getElementById('quizDock')?.classList.remove('hidden');
  const recordSessionId = admittedSessionId || '';
  state.challenge = {
    employee: '',
    startedAt: Date.now(),
    question: 1,
    totalQuestions: 10,
    wrongBlanks: 0,
    totalBlanks: 0,
    correctBlanks: 0,
    recordSessionId,
    recordStartPromise: null,
    recordLocked: false,
    // Exactly three topping orders per round: M twice and L once.
    toppingPlan: ['M', 'M', 'L', null, null, null, null, null, null, null].sort(() => Math.random() - 0.5)
  };
  if (recordSessionId && window.QuizRecordService?.isConfigured?.()) {
    state.challenge.recordStartPromise = window.QuizRecordService.startChallenge(recordSessionId)
      .catch((error) => { state.challenge.recordError = error.message; });
  }
  setMode('challenge');
  updateChallengeTimer();
  stopChallengeTimer();
  challengeTimerId = window.setInterval(updateChallengeTimer, 1000);
  generateQuiz('all', 'all');
}

function finishChallenge() {
  const challenge = state.challenge;
  if (!challenge || challenge.finishedAt) return;
  const finishedAt = Date.now();
  const elapsed = finishedAt - challenge.startedAt;
  challenge.finishedAt = finishedAt;
  challenge.elapsedSeconds = Math.max(0.001, elapsed / 1000);
  stopChallengeTimer();
  updateChallengeTimer();
  const eligible = challenge.wrongBlanks <= 2;
  const stats = document.getElementById('challengeResultStats');
  const message = document.getElementById('challengeResultMessage');
  const recordButton = document.getElementById('btnSubmitRecord');
  const employeePicker = document.getElementById('challengeEmployeePicker');
  if (stats) {
    stats.innerHTML = `<div><span>소요 시간</span><strong>${formatDuration(challenge.elapsedSeconds * 1000)}</strong></div>`;
  }
  if (message) message.textContent = eligible
    ? ''
    : '오답 빈칸이 3개 이상이라 이번 기록은 순위에 반영되지 않습니다.';
  employeePicker?.classList.toggle('hidden', !eligible);
  document.getElementById('btnRetryChallenge')?.classList.toggle('hidden', eligible);
  if (recordButton) {
    recordButton.disabled = true;
    recordButton.textContent = '기록하기';
    recordButton.classList.add('hidden');
  }
  document.getElementById('challengeResult')?.classList.remove('hidden');
  if (eligible) lockChallengeRecord(challenge);
}

async function lockChallengeRecord(challenge) {
  const message = document.getElementById('challengeResultMessage');
  const recordButton = document.getElementById('btnSubmitRecord');
  try {
    if (!window.QuizRecordService?.isConfigured?.() || !challenge.recordSessionId) {
      throw new Error('공식 기록 서버가 아직 연결되지 않았습니다.');
    }
    await challenge.recordStartPromise;
    if (challenge.recordError) throw new Error(challenge.recordError);
    const result = await window.QuizRecordService.finishChallenge(
      challenge.recordSessionId,
      challenge.correctBlanks,
      challenge.wrongBlanks
    );
    challenge.elapsedSeconds = Number(result.elapsedSeconds);
    challenge.recordLocked = true;
    const stats = document.getElementById('challengeResultStats');
    if (stats) {
      stats.innerHTML = `<div><span>소요 시간</span><strong>${formatDuration(challenge.elapsedSeconds * 1000)}</strong></div>`;
    }
    if (message) message.textContent = '';
    if (recordButton) { recordButton.disabled = false; recordButton.classList.remove('hidden'); }
  } catch (error) {
    document.getElementById('btnRetryChallenge')?.classList.remove('hidden');
    challenge.recordError = error.message || '공식 기록을 제출하지 못했습니다.';
    if (message) message.textContent = `${challenge.recordError} 기록 제출은 사용할 수 없습니다.`;
  }
}

async function submitChallengeRecord() {
  const challenge = state.challenge;
  const employeeSelect = document.getElementById('challengeEmployee');
  const button = document.getElementById('btnSubmitRecord');
  const message = document.getElementById('challengeResultMessage');
  if (!challenge || challenge.submitted || !challenge.recordLocked) return;
  if (!employeeSelect?.value) {
    document.getElementById('challengeSetupError')?.classList.remove('hidden');
    return;
  }

  try {
    if (button) { button.disabled = true; button.textContent = '제출 중…'; }
    const savedRecord = await window.QuizRecordService.submitChallenge(challenge.recordSessionId, employeeSelect.value);
    if (Number.isFinite(savedRecord.elapsedSeconds)) challenge.elapsedSeconds = savedRecord.elapsedSeconds;
    window.EventResults?.acceptSubmitted(savedRecord);
    challenge.submitted = true;
    if (button) button.textContent = '기록 완료';
    if (message) message.textContent = 'Google 계정 인증을 확인하고 공식 기록을 저장했습니다.';
    const improved = saveLocalChallengeRecord(challenge, employeeSelect.value);
    showChallengeRanking();
    if (improved) window.ChallengeEvent?.celebratePersonalBest();
  } catch (error) {
    if (button) { button.disabled = false; button.textContent = '기록하기'; }
    if (message) message.textContent = error.message || '기록을 제출하지 못했습니다.';
  }
}

function getCurrentMonthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function saveLocalChallengeRecord(challenge, employee) {
  try {
    const records = JSON.parse(localStorage.getItem(CHALLENGE_LOCAL_RANKINGS_KEY) || '[]');
    const previous = records.filter(record => record.employee === employee && Number.isFinite(Number(record.elapsedSeconds)));
    const improved = previous.length > 0 && challenge.elapsedSeconds < Math.min(...previous.map(record => Number(record.elapsedSeconds)));
    records.push({
      employee,
      correctBlanks: challenge.correctBlanks,
      wrongBlanks: challenge.wrongBlanks,
      elapsedSeconds: challenge.elapsedSeconds,
      sessionId: challenge.recordSessionId,
      precision: 3,
      month: getCurrentMonthKey(),
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(CHALLENGE_LOCAL_RANKINGS_KEY, JSON.stringify(records.slice(-100)));
    window.ChallengeEvent?.rememberEmployee(employee);
    return improved;
  } catch (_) {
    // Local fallback is optional; the Google Form submission remains authoritative.
  }
}

function getLocalChallengeRecords() {
  try {
    return JSON.parse(localStorage.getItem(CHALLENGE_LOCAL_RANKINGS_KEY) || '[]');
  } catch (_) {
    return [];
  }
}

function parseCsvRow(row) {
  const cells = [];
  let cell = '';
  let quoted = false;
  for (let index = 0; index < row.length; index += 1) {
    const char = row[index];
    if (char === '"' && row[index + 1] === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === ',' && !quoted) {
      cells.push(cell);
      cell = '';
    } else {
      cell += char;
    }
  }
  cells.push(cell);
  return cells;
}

function parseChallengeTimestamp(value) {
  // Google Forms Korean timestamps look like: 2026. 10. 11 오후 2:10:33
  // Parsing them explicitly prevents device/browser locale differences from
  // sending valid October records into an invalid month bucket.
  const match = String(value || '').match(/(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})\s*(오전|오후)\s*(\d{1,2}):(\d{2})(?::(\d{2}))?/);
  if (!match) return new Date(value);
  const [, year, month, day, meridiem, hourText, minute, second = '0'] = match;
  let hour = Number(hourText);
  if (meridiem === '오전' && hour === 12) hour = 0;
  if (meridiem === '오후' && hour !== 12) hour += 12;
  return new Date(Number(year), Number(month) - 1, Number(day), hour, Number(minute), Number(second));
}

async function getChallengeRankingRecords() {
  const localRecords = getLocalChallengeRecords();
  try {
    const response = await fetch(CHALLENGE_RANKING_CSV_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error('ranking feed unavailable');
    const rows = (await response.text()).trim().split(/\r?\n/).slice(1).map(parseCsvRow);
    const remoteRecords = rows.map((row) => ({
      employee: row[1],
      correctBlanks: Number(row[2]),
      wrongBlanks: Number(row[3]),
      elapsedSeconds: Number(row[4]),
      month: getCurrentMonthKey(parseChallengeTimestamp(row[0]))
    })).filter((record) => record.employee && Number.isFinite(record.elapsedSeconds));
    // Keep the freshly submitted local entry visible during Google Forms'
    // short write delay, then the shared response sheet becomes authoritative.
    return remoteRecords.length ? [...remoteRecords, ...localRecords] : localRecords;
  } catch (_) {
    return localRecords;
  }
}

function rankChallengeRecords(records, { month = null, limit = 3 } = {}) {
  const bestByEmployee = new Map();
  records.filter((record) => (!month || record.month === month) && record.wrongBlanks <= 2).forEach((record) => {
    const employee = String(record.employee || '').trim();
    if (!employee) return;
    const candidate = { ...record, employee };
    const previous = bestByEmployee.get(employee);
    if (!previous || record.elapsedSeconds < previous.elapsedSeconds || (record.elapsedSeconds === previous.elapsedSeconds && record.wrongBlanks < previous.wrongBlanks)) {
      bestByEmployee.set(employee, candidate);
    }
  });
  return [...bestByEmployee.values()].sort((a, b) => a.elapsedSeconds - b.elapsedSeconds || a.wrongBlanks - b.wrongBlanks).slice(0, limit);
}

function rankingRows(records, emptyText) {
  return records.length
    ? records.map((record, index) => {
      const rank = index + 1;
      return `<div class="challenge-ranking__row challenge-ranking__row--rank-${rank}"><span class="challenge-ranking__rank challenge-ranking__rank--${rank}" aria-label="${rank}위">${rank}</span><strong>${record.employee}</strong><em>${formatDuration(record.elapsedSeconds * 1000)}</em></div>`;
    }).join('')
    : `<p class="challenge-ranking__empty">${emptyText}</p>`;
}

function renderChallengeRanking(records) {
  const currentList = document.getElementById('challengeCurrentRanking');
  const pastSection = document.getElementById('challengePastRankings');
  const pastList = document.getElementById('challengePastRankingList');
  const allTimeList = document.getElementById('challengeAllTimeRanking');
  if (!currentList || !pastSection || !pastList || !allTimeList) return;

  latestChallengeRankingRecords = records;
  const currentMonth = getCurrentMonthKey();
  currentList.innerHTML = rankingRows(rankChallengeRecords(records, { month: currentMonth }), '이번 달 기록이 아직 없습니다.');
  allTimeList.innerHTML = rankingRows(rankChallengeRecords(records), '아직 기록이 없습니다.');

  const pastMonths = [...new Set(records.map((record) => record.month).filter((month) => month && month !== currentMonth))]
    .sort((a, b) => b.localeCompare(a));
  pastSection.classList.toggle('hidden', pastMonths.length === 0);
  pastList.innerHTML = pastMonths.map((month) => `
    <article class="challenge-ranking__past-month">
      <h3>${Number(month.split('-')[1])}월</h3>
      <div class="challenge-ranking__list">${rankingRows(rankChallengeRecords(records, { month }), '기록이 없습니다.')}</div>
    </article>
  `).join('');

  // The full-ranking modal may have been opened while the shared sheet was
  // still loading. Replace its loading state as soon as fresh records arrive.
  if (!document.getElementById('allTimeRankingModal')?.classList.contains('hidden')) {
    renderAllTimeRankingModal(records);
  }
}

function renderAllTimeRankingModal(records = latestChallengeRankingRecords) {
  const list = document.getElementById('challengeAllTimeFullRanking');
  if (!list) return;
  list.innerHTML = rankingRows(
    rankChallengeRecords(records, { limit: Number.POSITIVE_INFINITY }),
    '아직 기록이 없습니다.'
  );
}

function openAllTimeRankingModal() {
  const modal = document.getElementById('allTimeRankingModal');
  const list = document.getElementById('challengeAllTimeFullRanking');
  if (!modal || !list) return;
  modal.classList.remove('hidden');
  if (isChallengeRankingLoading) {
    list.innerHTML = '<p class="challenge-ranking__empty challenge-ranking__loading">순위를 불러오는 중…</p>';
    return;
  }
  renderAllTimeRankingModal();
}

function closeAllTimeRankingModal() {
  document.getElementById('allTimeRankingModal')?.classList.add('hidden');
}

function showRankingComingSoon() {
  setMode('ranking');
  document.getElementById('challengeResult')?.classList.add('hidden');
  document.getElementById('quizProblemStage')?.classList.add('hidden');
  document.getElementById('shortenPromptContainer')?.classList.add('hidden');
  document.getElementById('quizDock')?.classList.add('hidden');
  // The legacy public board remains fully paused until the two-week season begins.
  document.getElementById('challengeRanking')?.classList.add('hidden');
  document.getElementById('allTimeRankingModal')?.classList.add('hidden');
  document.getElementById('challengeRankingComingSoon')?.classList.remove('hidden');
}

function showChallengeRanking() {
  showChallengeEvent();
  window.EventResults?.refresh(true);
}

function showChallengeEvent() {
  window.ChallengeEvent?.refresh();
  setMode('event');
  document.getElementById('challengeResult')?.classList.add('hidden');
  document.getElementById('quizProblemStage')?.classList.add('hidden');
  document.getElementById('shortenPromptContainer')?.classList.add('hidden');
  document.getElementById('quizDock')?.classList.add('hidden');
  document.getElementById('challengeRanking')?.classList.add('hidden');
  document.getElementById('challengeRankingComingSoon')?.classList.add('hidden');
  document.getElementById('challengeEvent')?.classList.remove('hidden');
}

function advanceChallenge() {
  if (!state.challenge) return;
  if (state.challenge.question >= state.challenge.totalQuestions) {
    finishChallenge();
    return;
  }
  state.challenge.question += 1;
  generateQuiz('all', 'all');
}

function exitChallenge() {
  stopChallengeTimer();
  state.challenge = null;
  setMode('practice');
  document.getElementById('challengeResult')?.classList.add('hidden');
  document.getElementById('challengeRanking')?.classList.add('hidden');
  document.getElementById('challengeRankingComingSoon')?.classList.add('hidden');
  document.getElementById('challengeEvent')?.classList.add('hidden');
  document.getElementById('quizProblemStage')?.classList.remove('hidden');
  document.getElementById('shortenPromptContainer')?.classList.remove('hidden');
  document.getElementById('quizDock')?.classList.remove('hidden');
  generateQuiz('all', 'all');
}

function restartChallenge() {
  stopChallengeTimer();
  state.challenge = null;
  beginChallengeCountdown();
}

function generateQuiz(categoryFilter = state.selectedCategory, menuFilter = state.selectedMenu) {
  state.selectedCategory = categoryFilter;
  state.selectedMenu = menuFilter;

  let forceTopping = null;
  let chosenCategory = categoryFilter;

  // 1. Check if section preset is selected
  if (menuFilter && menuFilter.startsWith("sec:")) {
    let foundSec = null;
    let foundCat = null;
    for (const [catName, secList] of Object.entries(SECTIONS)) {
      const match = secList.find(s => s.id === menuFilter);
      if (match) {
        foundSec = match;
        foundCat = catName;
        break;
      }
    }
    if (foundSec) {
      chosenCategory = foundCat;
      state.selectedCategory = foundCat;
      const targetItems = b.filter(item => item.category === chosenCategory && foundSec.menus.includes(item.nameKo));
      let chosenItem = targetItems[Math.floor(Math.random() * targetItems.length)] || b[0];
      if (foundSec.forceTopping) {
        forceTopping = foundSec.forceTopping;
      }
      return createQuizInstance(chosenCategory, chosenItem, forceTopping);
    }
  }

  // 2. Category Selection (exact weights from sheet 확률분포도)
  if ("all" === categoryFilter) {
    if (state.tempFilter === "hot") {
      chosenCategory = w([
        { value: "클래식 밀크티", weight: 55 },
        { value: "오리지널 티", weight: 30 },
        { value: "신선한 우유", weight: 15 }
      ]);
    } else {
      chosenCategory = w([
        { value: "클래식 밀크티", weight: 46 },
        { value: "치즈 밀크폼", weight: 23 },
        { value: "더블 과일티", weight: 15 },
        { value: "오리지널 티", weight: 10 },
        { value: "신선한 우유", weight: 6 }
      ]);
    }
  }

  // 3. Menu Selection
  let catCandidates = b.filter(item => item.category === chosenCategory);
  let chosenMenu = catCandidates[0] || b[0];

  if ("all" !== menuFilter) {
    chosenMenu = b.find(item => item.nameKo === menuFilter) || chosenMenu;
    chosenCategory = chosenMenu.category;
  } else if ("더블 과일티" === chosenCategory) {
    chosenMenu = w([
      { value: catCandidates.find(m => m.nameKo.includes("레몬")) || catCandidates[0], weight: 72 },
      { value: catCandidates.find(m => m.nameKo.includes("자몽")) || catCandidates[0], weight: 23 },
      { value: catCandidates.find(m => m.nameKo.includes("오렌지")) || catCandidates[0], weight: 5 }
    ]);
  } else {
    chosenMenu = w(catCandidates.map(item => {
      let wt = 10;
      if (item.nameKo.includes("다크")) wt = 45;
      else if (item.nameKo.includes("스프링")) wt = 30;
      else if (item.nameKo.includes("라이트")) wt = 12;
      else if (item.nameKo.includes("블랙")) wt = 10;
      else if (item.nameKo.includes("그린")) wt = 8;
      else if (item.nameKo.includes("호지차")) wt = 6;
      return { value: item, weight: wt };
    }));
  }

  return createQuizInstance(chosenCategory, chosenMenu, forceTopping);
}

function createQuizInstance(chosenCategory, chosenMenu, forceTopping = null) {

  // 3. Size Selection (시트 비중: M 57%, L 43%)
  let size = Math.random() < 0.57 ? "M" : "L";

  // 4. Sugar Selection (시트 비중: 30% 46.5%, 50% 23.6%, 0% 12.7%, 10% 12.5%, 100% 4.7%)
  let sugar = w([
    { value: "30%", weight: 46.5 },
    { value: "50%", weight: 23.6 },
    { value: "0%", weight: 12.7 },
    { value: "10%", weight: 12.5 },
    { value: "100%", weight: 4.7 }
  ]);

  // 5. Topping Selection (respecting toppingFilter, 시트 비중: 블랙펄 48%, 우롱티젤리 28%, 골든버블 24%)
  let topping = "없음";
  const topList = [
    { value: "블랙펄", weight: 48 },
    { value: "우롱티 젤리", weight: 28 },
    { value: "골든 버블", weight: 24 }
  ];
  const challengeToppingSize = state.mode === 'challenge' && state.challenge
    ? state.challenge.toppingPlan[state.challenge.question - 1]
    : null;
  if (state.mode === 'challenge' && state.challenge) {
    // The round plan takes precedence over every practice filter.
    topping = challengeToppingSize ? w(topList) : "없음";
    if (challengeToppingSize) size = challengeToppingSize;
  } else if (forceTopping === "with") {
    topping = w(topList);
  } else if (forceTopping === "without") {
    topping = "없음";
  } else if (state.toppingFilter === "with") {
    topping = w(topList);
  } else if (state.toppingFilter === "without") {
    topping = "없음";
  } else {
    // all: 시트 토핑 주문율 44%
    if (Math.random() < 0.44) {
      topping = w(topList);
    } else {
      topping = "없음";
    }
  }

  // 6. Ice / Temperature Selection (respecting tempFilter, 시트 정정 반영: 얼음 매우 적게 포함)
  const isColdOnlyCat = ("치즈 밀크폼" === chosenCategory || "더블 과일티" === chosenCategory);
  let ice;

  if (state.tempFilter === "hot" && !isColdOnlyCat) {
    ice = Math.random() < 0.8 ? "따뜻하게" : "뜨겁게";
  } else if (state.tempFilter === "ice" || isColdOnlyCat) {
    if ("치즈 밀크폼" === chosenCategory) {
      ice = "얼음 보통";
    } else {
      ice = w([
        { value: "얼음 적게", weight: 45 },
        { value: "얼음 보통", weight: 43 },
        { value: "얼음 매우 적게", weight: 5.5 },
        { value: "얼음 없이", weight: 5.5 },
        { value: "상온", weight: 1 }
      ]);
    }
  } else {
    // tempFilter === "all" (시트 확률분포도 비중 반영)
    if ("치즈 밀크폼" === chosenCategory) {
      ice = "얼음 보통";
    } else if ("더블 과일티" === chosenCategory) {
      ice = w([
        { value: "얼음 적게", weight: 45 },
        { value: "얼음 보통", weight: 43 },
        { value: "얼음 매우 적게", weight: 5.5 },
        { value: "얼음 없이", weight: 5.5 },
        { value: "상온", weight: 1 }
      ]);
    } else {
      ice = w([
        { value: "얼음 적게", weight: 43.3 },
        { value: "얼음 보통", weight: 42.6 },
        { value: "얼음 매우 적게", weight: 5.0 },
        { value: "얼음 없이", weight: 5.6 },
        { value: "따뜻하게", weight: 2.0 },
        { value: "뜨겁게", weight: 0.5 },
        { value: "상온", weight: 0.5 },
        { value: "얼음 많이", weight: 0.5 }
      ]);
    }
  }

  const now = new Date();
  const dateStr = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const quiz = {
    menu: chosenMenu,
    size: size,
    ice: ice,
    sugar: sugar,
    topping: topping,
    orderNumber: Math.floor(Math.random() * 90) + 10,
    orderDate: dateStr
  };

  state.currentQuiz = quiz;
  state.answers = {};
  const fields = k(quiz);
  fields.forEach(fld => {
    state.answers[fld.id] = "";
  });
  state.activeFieldId = fields[0]?.id || "ice";
  state.isInputBlank = true;
  state.isSubmitted = false;
  state.isAllCorrect = false;

  renderUI();
  return quiz;
}

function handleKeypad(key) {
  if (state.isSubmitted) return;
  const curField = state.activeFieldId;
  const curVal = state.answers[curField] || "";

  if (key === "DEL") {
    state.answers[curField] = state.isInputBlank ? "" : curVal.slice(0, -1);
  } else {
    state.answers[curField] = state.isInputBlank ? key : curVal + key;
  }
  state.isInputBlank = false;
  updateActiveFieldValue();
}

function submitAnswers() {
  if (!state.currentQuiz || state.isSubmitted) return;
  const fields = k(state.currentQuiz);
  const wrongFields = fields.filter((fld) => !L(state.answers[fld.id], z(state.currentQuiz, fld.id)));
  const allCorrect = wrongFields.length === 0;
  if (state.mode === 'challenge' && state.challenge) {
    state.challenge.wrongBlanks += wrongFields.length;
    state.challenge.totalBlanks += fields.length;
    state.challenge.correctBlanks += fields.length - wrongFields.length;
  }
  state.isAllCorrect = allCorrect;
  state.isSubmitted = true;
  renderUI();
}

function nextField() {
  if (state.isSubmitted || !state.currentQuiz) return;
  const fields = k(state.currentQuiz);
  const curIdx = fields.findIndex(f => f.id === state.activeFieldId);
  const allFieldsHaveInput = fields.every((field) => String(state.answers[field.id] ?? '') !== '');
  if (allFieldsHaveInput || curIdx >= fields.length - 1) {
    submitAnswers();
    return;
  }
  state.activeFieldId = fields[curIdx + 1].id;
  state.isInputBlank = true;
  renderInputFields();
}

function advanceFromSubmittedAnswer() {
  if (!state.isSubmitted) return;
  if (state.mode === 'challenge') {
    advanceChallenge();
  } else {
    generateQuiz(state.selectedCategory, state.selectedMenu);
  }
}

function handleNextControl() {
  if (state.isSubmitted) {
    advanceFromSubmittedAnswer();
  } else {
    nextField();
  }
}

function prevField() {
  if (state.isSubmitted || !state.currentQuiz) return;
  const fields = k(state.currentQuiz);
  const curIdx = fields.findIndex(f => f.id === state.activeFieldId);
  const prevIdx = curIdx > 0 ? curIdx - 1 : fields.length - 1;
  state.activeFieldId = fields[prevIdx].id;
  state.isInputBlank = true;
  renderInputFields();
}

// --- 4. DOM Rendering ---
function renderUI() {
  const q = state.currentQuiz;
  if (!q) return;

  // Render Sticker
  renderSticker(q);

  // Render Input Fields
  renderInputFields();
  renderChallengeAllowance();

  // Render Bottom Status & Action Button
  const statusDot = document.getElementById('statusDot');
  const statusText = document.getElementById('statusText');
  const btnAction = document.getElementById('btnAction');
  const nextButtons = [
    document.getElementById('btnNextField'),
    document.getElementById('btnNextFieldRight'),
  ].filter(Boolean);

  const setNextButtons = (label, isAdvance) => {
    const icon = '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
    nextButtons.forEach((button) => {
      button.classList.toggle('quiz-next-button--advance', isAdvance);
      button.innerHTML = `<span>${label}</span>${icon}`;
    });
  };

  if (state.isSubmitted) {
    statusDot.className = `w-1.5 h-1.5 rounded-full animate-pulse shrink-0 ${state.isAllCorrect ? 'bg-emerald-500' : 'bg-rose-500'}`;
    const challengeProgress = state.mode === 'challenge' && state.challenge
      ? `${state.challenge.question} / ${state.challenge.totalQuestions} · `
      : '';
    statusText.textContent = `${challengeProgress}${state.isAllCorrect ? '완벽!' : '오답 확인'}`;
    btnAction.hidden = true;
    const isLastChallengeQuestion = state.mode === 'challenge' && state.challenge?.question === state.challenge.totalQuestions;
    const nextChallengeNumber = state.challenge ? state.challenge.question + 1 : null;
    const nextLabel = isLastChallengeQuestion ? '결과 보기' : (nextChallengeNumber ? `다음 ${nextChallengeNumber} / ${state.challenge.totalQuestions}` : '다음 문제');
    setNextButtons(nextLabel, true);
  } else {
    statusDot.className = 'w-1.5 h-1.5 rounded-full animate-pulse shrink-0 bg-blue-500';
    statusText.textContent = state.mode === 'challenge' && state.challenge ? `${state.challenge.question} / ${state.challenge.totalQuestions} 문제` : '입력 중';
    btnAction.hidden = false;
    setNextButtons('다음 칸', false);
  }
}

function renderSticker(q) {
  const stickerEl = document.getElementById('dejengSticker');
  if (!stickerEl) return;

  // Enforce strictly max 2 lines and prevent any line wrapping
  const rawLines = q.menu.lines || [q.menu.nameKo];
  const safeLines = rawLines.slice(0, 2);
  const maxLen = Math.max(...safeLines.map(l => l.length));
  const fontStyle = maxLen >= 12 ? 'font-size: 0.62rem;' : (maxLen >= 10 ? 'font-size: 0.66rem;' : '');

  const titleHtml = safeLines.map((line, idx) => `<div style="white-space: nowrap; overflow: visible;">${idx === 0 && q.menu.isOriginal ? `# ${line}` : line}</div>`).join('');
  const stickerSpecs = [
    q.size,
    q.ice,
    `당도 ${q.sugar.split('%')[0]}%`,
    q.topping && q.topping !== '없음' ? q.topping : null,
  ].filter(Boolean);
  const specsHtml = stickerSpecs.map((spec) => `<div>${spec}</div>`).join('');

  stickerEl.className = 'dejeng-sticker-card shrink-0';
  stickerEl.innerHTML = `
    <!-- Dynamic Drink Name Overlay -->
    <div class="st-real-title" style="${fontStyle}">
      ${titleHtml}
    </div>

    <!-- Dynamic Specs Overlay -->
    <div class="st-real-specs">
      ${specsHtml}
    </div>

    <!-- Dynamic Order Number -->
    <div class="st-real-orderno">
      ${q.orderNumber}
    </div>

    <!-- Dynamic Footer -->
    <div class="st-real-footer">
      <span>${q.orderDate}</span>
      <span>1/1</span>
    </div>
  `;
}

function renderInputFields() {
  const container = document.getElementById('recipeFieldsContainer');
  if (!container || !state.currentQuiz) return;

  const q = state.currentQuiz;
  const fields = k(q);
  const is5Rows = fields.length >= 5;

  // Set gap & height dynamically so 5 rows match sticker card (200px) evenly
  container.className = is5Rows ? 'recipe-fields-5-rows w-full' : 'flex flex-col gap-2 w-full';
  container.innerHTML = '';

  const pyClass = is5Rows ? 'py-0' : 'py-2 sm:py-2.5';
  const valTextSize = is5Rows ? 'field-val-text' : 'text-xl';
  const wrongValTextSize = is5Rows ? 'field-val-text' : 'text-xl';

  fields.forEach(fld => {
    const isActive = (state.activeFieldId === fld.id);
    const targetVal = z(q, fld.id);
    const userVal = state.answers[fld.id] || '';
    const isCorrect = L(userVal, targetVal);
    const isWrong = state.isSubmitted && !isCorrect;
    const isPass = state.isSubmitted && isCorrect;

    let borderClass = 'border-white/5 bg-slate-800/40 hover:bg-slate-800';
    if (isActive) {
      borderClass = 'border-blue-500 bg-blue-500/10';
    } else if (isWrong) {
      borderClass = 'border-rose-500 bg-rose-500/10';
    } else if (isPass) {
      borderClass = 'border-emerald-500 bg-emerald-500/10';
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.fieldId = fld.id;
    btn.className = `field-btn px-3 ${pyClass} rounded-xl border-2 text-left transition-all relative overflow-hidden flex items-center justify-between w-full ${borderClass}`;
    btn.onclick = () => {
      if (state.isSubmitted || state.activeFieldId === fld.id) return;
      state.activeFieldId = fld.id;
      state.isInputBlank = true;
      renderInputFields();
    };

    const valDisplay = userVal || '<span class="text-slate-700 animate-pulse">_</span>';
    const wrongValDisplay = isWrong ? `<div class="${wrongValTextSize} font-black text-rose-500 animate-in slide-in-from-left-2 ml-1" style="font-family:'Outfit', sans-serif;">${targetVal}</div>` : '';
    const checkIcon = isPass ? `
      <div class="absolute top-1/2 -translate-y-1/2 right-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-emerald-500"><polyline points="20 6 9 17 4 12"/></svg>
      </div>` : '';

    btn.innerHTML = `
      <div class="text-xs font-bold text-slate-400 shrink-0" style="font-family:'Noto Sans KR', sans-serif;">${fld.name}</div>
      <div class="field-val-container flex flex-row items-center justify-end gap-1.5 ${is5Rows ? '' : 'h-6'} ${isPass ? 'pr-5' : ''}">
        <div class="field-user-value ${valTextSize} font-black text-white" style="font-family:'Outfit', sans-serif;">${valDisplay}</div>
        ${wrongValDisplay}
      </div>
      ${checkIcon}
    `;

    container.appendChild(btn);
  });
}

// Updating only the active value avoids rebuilding every recipe field after
// each digit. This keeps rapid entries such as 150 responsive on mobile.
function updateActiveFieldValue() {
  const container = document.getElementById('recipeFieldsContainer');
  if (!container || !state.currentQuiz || !state.activeFieldId) return;
  const activeField = container.querySelector(`[data-field-id="${state.activeFieldId}"] .field-user-value`);
  if (!activeField) {
    renderInputFields();
    return;
  }
  const value = state.answers[state.activeFieldId] || '';
  activeField.innerHTML = value || '<span class="text-slate-700 animate-pulse">_</span>';
}

function openShortenModal() {
  const modal = document.getElementById('shortenModal');
  if (!modal) return;
  modal.resetZoom?.();
  modal.classList.add('active');
}

function closeShortenModal() {
  const modal = document.getElementById('shortenModal');
  if (!modal) return;
  modal.resetZoom?.();
  modal.classList.remove('active');
}

// The script is loaded after the full quiz markup, so a first random question
// can be rendered immediately. New trainees never need to choose a filter to begin.
function startDefaultQuiz() {
  if (!state.currentQuiz) {
    generateQuiz('all', 'all');
  }
}

startDefaultQuiz();

// --- 5. Boot & Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Safari can still interpret two quick taps as page zoom despite the
  // viewport setting. Reserve that gesture everywhere except the shorten popup,
  // where two-finger zoom is intentionally handled below.
  let lastTapAt = 0;
  document.addEventListener('touchend', (event) => {
    if (document.getElementById('shortenModal')?.classList.contains('active')) return;
    const now = Date.now();
    if (now - lastTapAt < 300) event.preventDefault();
    lastTapAt = now;
  }, { passive: false });
  document.addEventListener('dblclick', (event) => event.preventDefault(), { passive: false });
  updateRankingBoardAvailability();

  // Mode selection and timed challenge setup
  const employeeSelect = document.getElementById('challengeEmployee');
  EMPLOYEES.forEach((employee) => {
    const option = document.createElement('option');
    option.value = employee;
    option.textContent = employee;
    employeeSelect?.appendChild(option);
  });
  window.ChallengeEvent?.init(EMPLOYEES);

  document.getElementById('btnPracticeMode')?.addEventListener('click', () => {
    if (challengeCountdownId) {
      cancelChallengeCountdown();
      setMode('practice');
      return;
    }
    // The mode switch remains an always-available escape route during a round.
    // Leaving early discards the unfinished challenge instead of recording it.
    if ((state.mode === 'challenge' && state.challenge) || state.mode === 'ranking' || state.mode === 'event') {
      exitChallenge();
      return;
    }
    setMode('practice');
  });
  document.getElementById('btnChallengeMode')?.addEventListener('click', () => {
    if (state.mode === 'challenge' && state.challenge) return;
    if (state.mode === 'ranking') state.challenge = null;
    beginChallengeCountdown();
  });
  document.getElementById('btnEventMode')?.addEventListener('click', () => {
    if (state.mode === 'challenge' && state.challenge) return;
    showChallengeEvent();
  });
  document.getElementById('btnStartChallengeFromEvent')?.addEventListener('click', () => {
    state.challenge = null;
    beginChallengeCountdown();
  });
  document.getElementById('btnRankingMode')?.addEventListener('click', () => {
    if (state.mode === 'challenge' && state.challenge) return;
    showChallengeRanking();
  });
  document.getElementById('btnShowAllTimeRanking')?.addEventListener('click', openAllTimeRankingModal);
  document.getElementById('btnCloseAllTimeRanking')?.addEventListener('click', closeAllTimeRankingModal);
  document.getElementById('allTimeRankingModal')?.addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeAllTimeRankingModal();
  });
  document.getElementById('btnRetryChallenge')?.addEventListener('click', showChallengeRanking);
  document.getElementById('btnRetryFromRanking')?.addEventListener('click', () => {
    state.challenge = null;
    beginChallengeCountdown();
  });
  document.getElementById('btnRestartChallenge')?.addEventListener('click', restartChallenge);
  const recordButton = document.getElementById('btnSubmitRecord');
  recordButton?.addEventListener('click', submitChallengeRecord);
  employeeSelect?.addEventListener('change', () => {
    if (!state.challenge) return;
    state.challenge.employee = employeeSelect.value;
    document.getElementById('challengeSetupError')?.classList.toggle('hidden', Boolean(employeeSelect.value));
    recordButton?.classList.toggle('hidden', !employeeSelect.value);
  });

  // Shorten Modal Handler
  const btnProblemShorten = document.getElementById('btnProblemShorten');
  if (btnProblemShorten) {
    btnProblemShorten.addEventListener('click', (e) => {
      e.stopPropagation();
      openShortenModal();
    });
  }

  const shortenModal = document.getElementById('shortenModal');
  if (shortenModal) {
    const shortenCard = document.getElementById('shortenModalCard');
    let pinchStartDistance = 0;
    let pinchStartZoom = 1;

    const touchDistance = (touches) => {
      const [first, second] = touches;
      return Math.hypot(second.clientX - first.clientX, second.clientY - first.clientY);
    };

    const touchMidpoint = (touches) => ({
      x: (touches[0].clientX + touches[1].clientX) / 2,
      y: (touches[0].clientY + touches[1].clientY) / 2,
    });

    const resetShortenZoom = () => {
      if (!shortenCard) return;
      shortenCard.style.setProperty('--shorten-image-width', '100%');
      shortenCard.scrollTop = 0;
      shortenCard.scrollLeft = 0;
    };

    shortenModal.resetZoom = resetShortenZoom;

    // iOS Safari and some in-app browsers can otherwise pinch-zoom the whole
    // document before the card receives its touch handling. While the popup is
    // open, reserve every multi-touch gesture for the shorten-form image only.
    const preventViewportZoom = (event) => {
      if (!shortenModal.classList.contains('active')) return;
      if (event.type.startsWith('gesture') || event.touches?.length > 1) {
        event.preventDefault();
      }
    };
    document.addEventListener('gesturestart', preventViewportZoom, { passive: false });
    document.addEventListener('gesturechange', preventViewportZoom, { passive: false });
    document.addEventListener('gestureend', preventViewportZoom, { passive: false });
    document.addEventListener('touchmove', preventViewportZoom, { passive: false });

    if (shortenCard) {
      shortenCard.addEventListener('touchstart', (event) => {
        if (event.touches.length !== 2) return;
        pinchStartDistance = touchDistance(event.touches);
        pinchStartZoom = (Number.parseFloat(shortenCard.style.getPropertyValue('--shorten-image-width')) || 100) / 100;
        event.preventDefault();
      }, { passive: false });

      shortenCard.addEventListener('touchmove', (event) => {
        if (event.touches.length !== 2 || !pinchStartDistance) return;
        const nextZoom = Math.min(4, Math.max(1, pinchStartZoom * (touchDistance(event.touches) / pinchStartDistance)));
        const currentZoom = (Number.parseFloat(shortenCard.style.getPropertyValue('--shorten-image-width')) || 100) / 100;
        const cardBounds = shortenCard.getBoundingClientRect();
        const midpoint = touchMidpoint(event.touches);
        const touchX = midpoint.x - cardBounds.left;
        const touchY = midpoint.y - cardBounds.top;
        const imageX = shortenCard.scrollLeft + touchX;
        const imageY = shortenCard.scrollTop + touchY;
        const zoomRatio = nextZoom / currentZoom;

        shortenCard.style.setProperty('--shorten-image-width', `${(nextZoom * 100).toFixed(0)}%`);
        // Keep the pixels beneath the user's fingers in place while the image grows.
        shortenCard.scrollLeft = imageX * zoomRatio - touchX;
        shortenCard.scrollTop = imageY * zoomRatio - touchY;
        shortenModal.dataset.lastPinchAt = String(Date.now());
        event.preventDefault();
      }, { passive: false });

      shortenCard.addEventListener('touchend', (event) => {
        if (event.touches.length < 2) pinchStartDistance = 0;
      });
    }

    // Touch/click ANYWHERE on screen (modal card or overlay) to dismiss
    shortenModal.addEventListener('click', () => {
      if (Date.now() - Number(shortenModal.dataset.lastPinchAt || 0) < 350) return;
      closeShortenModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeShortenModal();
    }
  });

  // Category & Menu Select Dropdowns
  const selectCat = document.getElementById('selectCategory');
  const selectMenu = document.getElementById('selectMenu');
  const selectTemp = document.getElementById('selectTemp');
  const selectTopping = document.getElementById('selectTopping');

  // 1. Category Dropdown
  selectCat.innerHTML = '';
  const allCatOpt = document.createElement('option');
  allCatOpt.value = 'all';
  allCatOpt.textContent = '전체';
  selectCat.appendChild(allCatOpt);

  const categories = ['오리지널 티', '클래식 밀크티', '신선한 우유', '치즈 밀크폼', '더블 과일티'];
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    selectCat.appendChild(opt);
  });
  selectCat.value = state.selectedCategory || 'all';

  function syncTempOptions(catVal) {
    if (!selectTemp) return;
    const isColdOnly = (catVal === '치즈 밀크폼' || catVal === '더블 과일티');
    const optHot = selectTemp.querySelector('option[value="hot"]');
    if (optHot) {
      optHot.disabled = isColdOnly;
      optHot.textContent = isColdOnly ? 'HOT 불가 (ICE 전용)' : 'HOT';
    }
    if (isColdOnly && state.tempFilter === 'hot') {
      state.tempFilter = 'ice';
      selectTemp.value = 'ice';
    }
  }

  function updateMenuOptions(catVal) {
    selectMenu.innerHTML = '';

    const defOpt = document.createElement('option');
    defOpt.value = 'all';
    defOpt.textContent = '전체';
    selectMenu.appendChild(defOpt);

    if (catVal === 'all') {
      selectMenu.disabled = true;
      selectMenu.value = 'all';
      return;
    }

    selectMenu.disabled = false;

    // Directly append the section items as flat options (no optgroups, no individual menus)
    if (SECTIONS[catVal]) {
      SECTIONS[catVal].forEach(sec => {
        const opt = document.createElement('option');
        opt.value = sec.id;
        opt.textContent = sec.name;
        selectMenu.appendChild(opt);
      });
    }
    selectMenu.value = 'all';
  }

  function syncToppingOptions(menuVal) {
    if (!selectTopping) return;
    const optAll = selectTopping.querySelector('option[value="all"]');
    const optWith = selectTopping.querySelector('option[value="with"]');
    const optWithout = selectTopping.querySelector('option[value="without"]');

    if (menuVal === 'sec:milk_topping') {
      state.toppingFilter = 'with';
      selectTopping.value = 'with';
      if (optAll) optAll.disabled = true;
      if (optWithout) optWithout.disabled = true;
      if (optWith) {
        optWith.disabled = false;
        optWith.textContent = '토핑 O (필수)';
      }
    } else if (menuVal === 'sec:milk_basic') {
      state.toppingFilter = 'without';
      selectTopping.value = 'without';
      if (optAll) optAll.disabled = true;
      if (optWith) optWith.disabled = true;
      if (optWithout) {
        optWithout.disabled = false;
        optWithout.textContent = '토핑 X (없음)';
      }
    } else {
      if (optAll) optAll.disabled = false;
      if (optWith) {
        optWith.disabled = false;
        optWith.textContent = '토핑 O';
      }
      if (optWithout) {
        optWithout.disabled = false;
        optWithout.textContent = '토핑 X';
      }
      state.toppingFilter = selectTopping.value;
    }
  }

  selectCat.addEventListener('change', (e) => {
    const val = e.target.value;
    state.selectedCategory = val;
    state.selectedMenu = 'all';
    syncTempOptions(val);
    syncToppingOptions('all');
    updateMenuOptions(val);
    generateQuiz(val, 'all');
  });

  selectMenu.addEventListener('change', (e) => {
    const val = e.target.value;
    state.selectedMenu = val;
    syncToppingOptions(val);
    generateQuiz(state.selectedCategory, val);
  });

  if (selectTemp) {
    selectTemp.addEventListener('change', (e) => {
      const val = e.target.value;
      state.tempFilter = val;
      generateQuiz(state.selectedCategory, state.selectedMenu);
    });
  }

  if (selectTopping) {
    selectTopping.addEventListener('change', (e) => {
      const val = e.target.value;
      state.toppingFilter = val;
      generateQuiz(state.selectedCategory, state.selectedMenu);
    });
  }

  // Separate answer-check button. Both side buttons handle field/question advance.
  const btnAction = document.getElementById('btnAction');
  btnAction.addEventListener('click', () => {
    submitAnswers();
  });

  // Both side buttons react on touch contact and share exactly the same flow.
  document.querySelectorAll('#btnNextField, #btnNextFieldRight').forEach((button) => {
    button.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      e.preventDefault();
      button.dataset.lastPointerInput = String(performance.now());
      handleNextControl();
    }, { passive: false });
    button.addEventListener('click', (e) => {
      const elapsed = performance.now() - Number(button.dataset.lastPointerInput || 0);
      if (elapsed >= 0 && elapsed < 700) {
        e.preventDefault();
        return;
      }
      handleNextControl();
    });
  });

  // Virtual Keypad: react on contact for touch devices, then suppress the
  // synthetic click that follows so one tap never becomes two inputs.
  document.querySelectorAll('.pad-key-btn').forEach(btn => {
    btn.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      e.preventDefault();
      btn.dataset.lastPointerInput = String(performance.now());
      handleKeypad(btn.dataset.key);
    }, { passive: false });
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const elapsed = performance.now() - Number(btn.dataset.lastPointerInput || 0);
      if (elapsed >= 0 && elapsed < 700) return;
      handleKeypad(btn.dataset.key);
    });
  });

  // Keyboard Shortcuts (matching vercel app keydown listener)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('allTimeRankingModal')?.classList.contains('hidden')) {
      closeAllTimeRankingModal();
      return;
    }
    if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'SELECT') {
      return;
    }

    if (state.isSubmitted) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (state.mode === 'challenge') {
          advanceChallenge();
        } else {
          generateQuiz(state.selectedCategory, state.selectedMenu);
        }
      }
    } else {
      if (/^[0-9.]$/.test(e.key)) {
        handleKeypad(e.key);
      } else if (e.key === 'Backspace') {
        handleKeypad('DEL');
      } else if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        if (!state.currentQuiz) return;
        const fields = k(state.currentQuiz);
        const curIdx = fields.findIndex(f => f.id === state.activeFieldId);

        if (e.key === 'Tab' && e.shiftKey) {
          prevField();
        } else if (curIdx < fields.length - 1) {
          nextField();
        } else if (e.key === 'Enter') {
          submitAnswers();
        } else {
          state.activeFieldId = fields[0].id;
          state.isInputBlank = true;
          renderInputFields();
        }
      }
    }
  });


  // Purge any stale cached recipes from localStorage
  try {
    localStorage.removeItem('dejeng_live_recipes');
  } catch (e) {}

  // Initial load
  updateMenuOptions(state.selectedCategory);
  syncTempOptions(state.selectedCategory);
  syncToppingOptions(state.selectedMenu);
  startDefaultQuiz();

  // Immediately fetch latest live recipes from Google Sheets in background
  syncLiveSheetData(false);
});

// --- 5. Direct Zero-Setup Google Sheets Live Sync Engine ---
const SPREADSHEET_ID = "1kIlcPLr0GPp3yZkpoc9xEFrIBkKSvJLFVLHYMLnJmwk";
const SHEET_GIDS = {
  original: "2027326776",
  fruit: "0",
  milk: "1779471103",
  latte: "1310235048",
  cheese: "1122583649"
};

function parseCSVLine(text) {
  const lines = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (c === "\"" && next === "\"") {
        cell += "\"";
        i++;
      } else if (c === "\"") {
        inQuotes = false;
      } else {
        cell += c;
      }
    } else {
      if (c === "\"") {
        inQuotes = true;
      } else if (c === ",") {
        row.push(cell.trim());
        cell = "";
      } else if (c === "\r") {
      } else if (c === "\n") {
        row.push(cell.trim());
        lines.push(row);
        row = [];
        cell = "";
      } else {
        cell += c;
      }
    }
  }
  if (cell || row.length > 0) {
    row.push(cell.trim());
    lines.push(row);
  }
  return lines;
}

function parseNum(val) {
  if (val === undefined || val === null || val === "" || val === "-") return 0;
  if (typeof val === "string" && val.toLowerCase() === "x") return "x";
  const n = Number(val);
  return isNaN(n) ? val : n;
}

function parseSyrup(str) {
  if (!str) return [0, 0, 0, 0];
  const parts = str.toString().trim().split(/\s+/).map(Number);
  while (parts.length < 4) parts.push(0);
  return parts.slice(0, 4);
}

function compileDatabase(sheets) {
  const origRows = sheets.original;
  const milkRows = sheets.milk;
  const latteRows = sheets.latte;
  const fruitRows = sheets.fruit;
  const cheeseRows = sheets.cheese;
  const iceCols = ["보통", "적게", "매우적게", "없이", "뜨겁게"];

  // 1. Original
  const original = {};
  function extOrig(startR, hasWater) {
    const res = { 보통: {}, 적게: {}, 매우적게: {}, 없이: {}, 뜨겁게: {} };
    const iceR = origRows[startR], sR = origRows[startR + 1], tR = origRows[startR + 2];
    const wR = hasWater ? origRows[startR + 3] : null;
    const sBotong = parseSyrup(sR[3]);
    const sJeokge = sR[4] ? parseSyrup(sR[4]) : sBotong;
    const sMaeu = parseSyrup(sR[5]);
    const sEopsi = sR[6] ? parseSyrup(sR[6]) : sMaeu;
    const sHot = sR[7] ? parseSyrup(sR[7]) : sMaeu;
    const sMap = { 보통: sBotong, 적게: sJeokge, 매우적게: sMaeu, 없이: sEopsi, 뜨겁게: sHot };

    iceCols.forEach((k, idx) => {
      const col = 3 + idx;
      res[k] = { ice: parseNum(iceR[col]), syrup: sMap[k], tea: parseNum(tR[col]) };
      if (hasWater && wR) res[k].hotwater = parseNum(wR[col]);
    });
    return res;
  }
  original["rooibos_M"] = extOrig(3, false);
  original["rooibos_L"] = extOrig(6, false);
  original["black_M"] = extOrig(9, true);
  original["black_L"] = extOrig(13, true);
  original["green_M"] = extOrig(17, false);
  original["green_L"] = extOrig(20, false);
  original["spring_M"] = extOrig(23, false);
  original["spring_L"] = extOrig(26, false);

  // 2. Milk
  const milk = {};
  function extMilkStandard(startR) {
    const res = { 보통: {}, 적게: {}, 매우적게: {}, 없이: {}, 뜨겁게: {} };
    const iceR = milkRows[startR], sR = milkRows[startR + 1], cR = milkRows[startR + 2], tR = milkRows[startR + 3];
    const sBotong = parseSyrup(sR[3]);
    const sJeokge = sR[4] ? parseSyrup(sR[4]) : sBotong;
    const sMaeu = parseSyrup(sR[5]);
    const sEopsi = sR[6] ? parseSyrup(sR[6]) : sMaeu;
    const sHot = sR[7] ? parseSyrup(sR[7]) : sMaeu;
    const sMap = { 보통: sBotong, 적게: sJeokge, 매우적게: sMaeu, 없이: sEopsi, 뜨겁게: sHot };

    iceCols.forEach((k, idx) => {
      const col = 3 + idx;
      res[k] = { ice: parseNum(iceR[col]), syrup: sMap[k], creamer: parseNum(cR[col]), tea: parseNum(tR[col]) };
    });
    return res;
  }
  function extMilkHojicha(startR) {
    const res = { 보통: {}, 적게: {}, 매우적게: {}, 없이: {}, 뜨겁게: {} };
    const iceR = milkRows[startR], sR = milkRows[startR + 1], hR = milkRows[startR + 2], cR = milkRows[startR + 3], wR = milkRows[startR + 4];
    const sBotong = parseSyrup(sR[3]);
    const sJeokge = sR[4] ? parseSyrup(sR[4]) : sBotong;
    const sMaeu = parseSyrup(sR[5]);
    const sEopsi = sR[6] ? parseSyrup(sR[6]) : sMaeu;
    const sHot = sR[7] ? parseSyrup(sR[7]) : sMaeu;
    const sMap = { 보통: sBotong, 적게: sJeokge, 매우적게: sMaeu, 없이: sEopsi, 뜨겁게: sHot };

    iceCols.forEach((k, idx) => {
      const col = 3 + idx;
      res[k] = { ice: parseNum(iceR[col]), syrup: sMap[k], hojicha: parseNum(hR[col]), creamer: parseNum(cR[col]), hotwater: parseNum(wR[col]) };
    });
    return res;
  }
  milk["black_M"] = extMilkStandard(3);
  milk["black_L"] = extMilkStandard(7);
  milk["black_topping_M"] = extMilkStandard(12);
  milk["black_topping_L"] = extMilkStandard(16);
  milk["hojicha_M"] = extMilkHojicha(22);
  milk["hojicha_L"] = extMilkHojicha(27);

  // 3. Latte
  const latte = {};
  function extLatteStandard(startR) {
    const res = { 보통: {}, 적게: {}, 매우적게: {}, 없이: {}, 뜨겁게: {} };
    const iceR = latteRows[startR], sR = latteRows[startR + 1], tR = latteRows[startR + 2], mR = latteRows[startR + 3];
    const sBotong = parseSyrup(sR[3]);
    const sJeokge = sR[4] ? parseSyrup(sR[4]) : sBotong;
    const sMaeu = parseSyrup(sR[5]);
    const sEopsi = sR[6] ? parseSyrup(sR[6]) : sMaeu;
    const sHot = sR[7] ? parseSyrup(sR[7]) : sBotong;
    const sMap = { 보통: sBotong, 적게: sJeokge, 매우적게: sMaeu, 없이: sEopsi, 뜨겁게: sHot };

    iceCols.forEach((k, idx) => {
      const col = 3 + idx;
      res[k] = { ice: parseNum(iceR[col] || (k === "뜨겁게" ? "x" : iceR[3])), syrup: sMap[k], tea: parseNum(tR[col]), milk: parseNum(mR[col]) };
    });
    return res;
  }
  function extLatteHojicha(startR) {
    const res = { 보통: {}, 적게: {}, 매우적게: {}, 없이: {}, 뜨겁게: {} };
    const iceR = latteRows[startR], sR = latteRows[startR + 1], hR = latteRows[startR + 2], wR = latteRows[startR + 3], mR = latteRows[startR + 4];
    const sBotong = parseSyrup(sR[3]);
    const sJeokge = sR[4] ? parseSyrup(sR[4]) : sBotong;
    const sMaeu = parseSyrup(sR[5]);
    const sEopsi = sR[6] ? parseSyrup(sR[6]) : sMaeu;
    const sHot = sR[7] ? parseSyrup(sR[7]) : sBotong;
    const sMap = { 보통: sBotong, 적게: sJeokge, 매우적게: sMaeu, 없이: sEopsi, 뜨겁게: sHot };

    iceCols.forEach((k, idx) => {
      const col = 3 + idx;
      res[k] = { ice: parseNum(iceR[col] || (k === "뜨겁게" ? "x" : iceR[3])), syrup: sMap[k], hojicha: parseNum(hR[col]), hotwater: parseNum(wR[col]), milk: parseNum(mR[col]) };
    });
    return res;
  }
  latte["black_M"] = extLatteStandard(3);
  latte["black_L"] = extLatteStandard(7);
  latte["hojicha_M"] = extLatteHojicha(13);
  latte["hojicha_L"] = extLatteHojicha(18);

  // 4. Fruit
  const fruit = {};
  const fruitIce = ["보통", "적게", "매우적게", "없이"];
  function extGrape(startR) {
    const res = { 보통: {}, 적게: {}, 매우적게: {}, 없이: {} };
    const iceR = fruitRows[startR], sR = fruitRows[startR + 1], gR = fruitRows[startR + 2], pR = fruitRows[startR + 3], dR = fruitRows[startR + 4];
    const sBotong = parseSyrup(sR[3]);
    const sJeokge = sR[4] ? parseSyrup(sR[4]) : sBotong;
    const sMaeu = parseSyrup(sR[5]);
    const sEopsi = sR[6] ? parseSyrup(sR[6]) : sMaeu;
    const sMap = { 보통: sBotong, 적게: sJeokge, 매우적게: sMaeu, 없이: sEopsi };

    fruitIce.forEach((k, idx) => {
      const col = 3 + idx;
      res[k] = {
        ice: parseNum(iceR[col] || (col === 6 ? iceR[5] : iceR[3])),
        syrup: sMap[k],
        grapefruit: parseNum(gR[col] || (col === 6 ? (gR[5] || gR[3]) : gR[3])),
        pomelo: parseNum(pR[col] || (col === 6 ? (pR[5] || pR[3]) : pR[3])),
        dark: parseNum(dR[col] || (col === 6 ? (dR[5] || dR[3]) : dR[3]))
      };
    });
    return res;
  }
  function extOrange(startR) {
    const res = { 보통: {}, 적게: {}, 매우적게: {}, 없이: {} };
    const iceR = fruitRows[startR], sR = fruitRows[startR + 1], oR = fruitRows[startR + 2], spR = fruitRows[startR + 3], dR = fruitRows[startR + 5];
    const sBotong = parseSyrup(sR[3]);
    const sJeokge = sR[4] ? parseSyrup(sR[4]) : sBotong;
    const sMaeu = parseSyrup(sR[5]);
    const sEopsi = sR[6] ? parseSyrup(sR[6]) : sMaeu;
    const sMap = { 보통: sBotong, 적게: sJeokge, 매우적게: sMaeu, 없이: sEopsi };

    fruitIce.forEach((k, idx) => {
      const col = 3 + idx;
      res[k] = {
        ice: parseNum(iceR[col] || (col === 6 ? iceR[5] : iceR[3])),
        syrup: sMap[k],
        orange: parseNum(oR[col] || (col === 6 ? (oR[5] || oR[3]) : oR[3])),
        spring: parseNum(spR[col] || (col === 6 ? (spR[5] || spR[3]) : spR[3])),
        dark: parseNum(dR[col] || (col === 6 ? (dR[5] || dR[3]) : dR[3]))
      };
    });
    return res;
  }
  function extLemon(startR) {
    const res = { 보통: {}, 적게: {}, 매우적게: {}, 없이: {} };
    const iceR = fruitRows[startR], sR = fruitRows[startR + 1], lR = fruitRows[startR + 2], spR = fruitRows[startR + 3], dR = fruitRows[startR + 4];
    const sBotong = parseSyrup(sR[3]);
    const sJeokge = sR[4] ? parseSyrup(sR[4]) : sBotong;
    const sMaeu = parseSyrup(sR[5]);
    const sEopsi = sR[6] ? parseSyrup(sR[6]) : sMaeu;
    const sMap = { 보통: sBotong, 적게: sJeokge, 매우적게: sMaeu, 없이: sEopsi };

    fruitIce.forEach((k, idx) => {
      const col = 3 + idx;
      res[k] = {
        ice: parseNum(iceR[col] || (col === 6 ? iceR[5] : iceR[3])),
        syrup: sMap[k],
        lemon: parseNum(lR[col] || (col === 6 ? (lR[5] || lR[3]) : lR[3])),
        spring: parseNum(spR[col] || (col === 6 ? (spR[5] || spR[3]) : spR[3])),
        dark: parseNum(dR[col] || (col === 6 ? (dR[5] || dR[3]) : dR[3]))
      };
    });
    return res;
  }
  fruit["grapefruit_M"] = extGrape(3);
  fruit["grapefruit_L"] = extGrape(8);
  fruit["orange_M"] = extOrange(14);
  fruit["orange_L"] = extOrange(20);
  fruit["lemon_M"] = extLemon(27);
  fruit["lemon_L"] = extLemon(33);

  // 5. Cheese
  const cheese = {
    black_M: { ice: parseNum(cheeseRows[3][3]), syrup: parseSyrup(cheeseRows[4][3]), tea: parseNum(cheeseRows[5][3]), hotwater: parseNum(cheeseRows[6][3]) },
    black_L: { ice: parseNum(cheeseRows[7][3]), syrup: parseSyrup(cheeseRows[8][3]), tea: parseNum(cheeseRows[9][3]), hotwater: parseNum(cheeseRows[10][3]) },
    green_M: { ice: parseNum(cheeseRows[11][3]), syrup: parseSyrup(cheeseRows[12][3]), tea: parseNum(cheeseRows[13][3]) },
    green_L: { ice: parseNum(cheeseRows[15][3]), syrup: parseSyrup(cheeseRows[16][3]), tea: parseNum(cheeseRows[17][3]) },
    spring_M: { ice: parseNum(cheeseRows[11][3]), syrup: parseSyrup(cheeseRows[12][3]), tea: parseNum(cheeseRows[14][3]) },
    spring_L: { ice: parseNum(cheeseRows[15][3]), syrup: parseSyrup(cheeseRows[16][3]), tea: parseNum(cheeseRows[18][3]) },
    choco_M: { ice: parseNum(cheeseRows[21][3]), syrup: parseSyrup(cheeseRows[22][3]), choco: parseNum(cheeseRows[23][3]), hotwater: parseNum(cheeseRows[24][3]) },
    choco_L: { ice: parseNum(cheeseRows[25][3]), syrup: parseSyrup(cheeseRows[26][3]), choco: parseNum(cheeseRows[27][3]), hotwater: parseNum(cheeseRows[28][3]) },
    hojicha_M: { ice: parseNum(cheeseRows[31][3]), syrup: parseSyrup(cheeseRows[32][3]), hojicha: parseNum(cheeseRows[33][3]), creamer: parseNum(cheeseRows[34][3]), hotwater: parseNum(cheeseRows[35][3]) },
    hojicha_L: { ice: parseNum(cheeseRows[36][3]), syrup: parseSyrup(cheeseRows[37][3]), hojicha: parseNum(cheeseRows[38][3]), creamer: parseNum(cheeseRows[39][3]), hotwater: parseNum(cheeseRows[40][3]) }
  };

  function extractRow1Orders(row) {
    if (!row || !Array.isArray(row)) return { ice: '', hot: '' };
    let ice = '';
    let hot = '';
    for (let i = 0; i < row.length; i++) {
      const val = (row[i] || '').trim().toLowerCase();
      if (val === 'ice') {
        for (let j = i + 1; j < row.length; j++) {
          const text = (row[j] || '').trim();
          if (text && !text.toLowerCase().includes('hot') && !text.includes('시럽은')) {
            ice = text;
            break;
          }
        }
      } else if (val === 'hot') {
        for (let j = i + 1; j < row.length; j++) {
          const text = (row[j] || '').trim();
          if (text && !text.includes('시럽은')) {
            hot = text;
            break;
          }
        }
      }
    }
    return { ice, hot };
  }

  const fieldOrders = {
    original: { default: extractRow1Orders(origRows[0]) },
    fruit: { default: extractRow1Orders(fruitRows[0]) },
    milk: {
      default: extractRow1Orders(milkRows[0]),
      hojicha: extractRow1Orders(milkRows[20])
    },
    latte: {
      default: extractRow1Orders(latteRows[0]),
      hojicha: extractRow1Orders(latteRows[11])
    },
    cheese: {
      default: extractRow1Orders(cheeseRows[0]),
      choco: extractRow1Orders(cheeseRows[19]),
      hojicha: extractRow1Orders(cheeseRows[29])
    }
  };

  return { original, milk, latte, fruit, cheese, fieldOrders };
}

async function syncLiveSheetData() {
  try {
    const res = await fetch(`sync_database.json?_t=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const liveDB = await res.json();
      if (liveDB && liveDB.original && liveDB.milk && liveDB.latte) {
        const isChanged = JSON.stringify(j) !== JSON.stringify(liveDB);
        j = liveDB;
        console.log("[Quiz Sync] Live recipes verified from sync_database.json.");
        if (isChanged && !state.isSubmitted && state.currentQuiz) {
          renderInputFields();
        }
      }
    }
  } catch (err) {
    console.warn("syncLiveSheetData notice:", err);
  }
}
