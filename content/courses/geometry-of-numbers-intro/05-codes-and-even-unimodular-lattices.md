---
title: 부호와 짝수 유니모듈러 격자
summary: 이진 부호에서 격자를 만들고 근계 E₈ 의 격자를 확장 해밍 부호와 잇는다. 짝수 유니모듈러 격자의 차원이 8 의 배수임을 힐베르트 기호로 증명하고, 세타 급수로 길이마다 격자점을 세어 세타 급수가 같지만 다른 두 격자를 찾는다.
concepts:
  - doubly-even-self-dual-codes
  - construction-a
  - e8-lattice
  - integral-forms-over-odd-primes-and-two
  - dimension-of-even-unimodular-lattices
  - theta-series-of-a-lattice
  - theta-series-of-e8
  - two-lattices-with-the-same-theta-series
  - golay-code-lattice
---

오류정정부호는 서로 멀리 떨어진 $0$과 $1$의 단어들이고, 격자는 서로 떨어져 있는 공간의 점들입니다. 이 단원은 앞의 것에서 뒤의 것을 만듭니다. 목표로 삼는 격자는 쌍대 격자와 같으면서 모든 노름의 제곱이 짝수인 격자, 곧 짝수 유니모듈러 격자입니다.

첫 세 항목은 만드는 방법입니다. [[doubly-even-self-dual-codes|이중 짝수 부호]]는 모든 부호어의 무게가 $4$의 배수인 부호이고, 해밍 부호에 한 자리를 덧붙이면 그 가장 작은 자기 쌍대인 예가 나옵니다. [[construction-a|구성 A]]는 홀짝의 무늬가 부호어인 정수점만 모읍니다. 부호의 직교는 내적이 정수라는 것으로, 무게가 $4$의 배수라는 것은 노름의 제곱이 짝수라는 것으로 옮겨집니다. [[e8-lattice|𝔏(E₈)]]은 근계 $\mathrm{E}_8$이 만드는 격자이고, 확장 해밍 부호에서 구성 A로 만든 격자와 등거리 동치입니다.

다음 두 항목은 이런 격자가 어느 차원에 있는지를 묻습니다. 답은 [[dimension-of-even-unimodular-lattices|8 의 배수인 차원]]입니다. 증명에는 이차형식 강의의 하세 불변량을 씁니다. 그람 행렬을 [[integral-forms-over-odd-primes-and-two|소수마다 대각화]]하면 $2$를 뺀 모든 자리에서 불변량이 $1$이고, 곱 공식이 $2$에서도 $1$이라고 말해 줍니다. 짧은 벡터를 찾는 물음과 $2$진수의 부호가 한 정리에서 만나는 자리입니다.

나머지는 격자점을 세는 이야기입니다. [[theta-series-of-a-lattice|격자의 세타 급수]]는 길이마다 격자점의 개수를 모아 상반평면의 함수로 만든 것입니다. [[theta-series-of-e8|𝔏(E₈)의 세타 급수]]는 무게 $4$인 모듈러 형식이고, 그런 형식은 상수배를 빼면 하나뿐이므로 모든 길이의 개수가 한꺼번에 정해집니다. 같은 까닭으로 차원 $16$에서는 [[two-lattices-with-the-same-theta-series|세타 급수가 같지만 등거리 동치가 아닌 두 격자]]가 나타납니다. 마지막으로 [[golay-code-lattice|골레이 부호의 격자]]에서 차원 $24$의 세 격자를 견주어 봅니다. 여기서는 가장 짧은 벡터의 개수만으로 세 격자가 구별됩니다.
