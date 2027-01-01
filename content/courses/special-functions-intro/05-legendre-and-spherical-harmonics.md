---
title: 르장드르 다항식과 구면조화함수
summary: 르장드르 다항식의 미분방정식, 생성함수, 적분 표현을 세운 다음, 조화인 동차다항식을 단위구면에 제한한 구면조화함수를 정의한다. 차수가 다른 것끼리 직교함을 보이고, 덧셈 정리와 풍크–헤케 공식을 얻은 뒤, 구면 위의 연속함수가 구면조화함수로 전개됨을 증명한다.
concepts:
  - legendre-equation-and-generating-function
  - laplace-integral-for-legendre-polynomials
  - harmonic-homogeneous-polynomials
  - spherical-mean-and-rotations
  - orthogonality-of-spherical-harmonics
  - addition-theorem-for-spherical-harmonics
  - explicit-spherical-harmonics
  - funk-hecke-formula
  - completeness-of-spherical-harmonics
---

르장드르 다항식은 수치해석 입문에서 구간 $[-1, 1]$ 위의 직교다항식으로 만났습니다. 거기서는 적분을 근사하는 점을 고르는 데 썼습니다. 이 단원은 같은 다항식을 두 가지 다른 모습으로 봅니다. 하나는 미분방정식의 해이고, 다른 하나는 구면 위의 함수를 나누는 기본 조각입니다. 이 단원은 앞의 네 단원을 쓰지 않습니다.

먼저 [[legendre-equation-and-generating-function|르장드르 방정식과 생성함수]]에서 직교성만으로 미분방정식을 얻고, 두 점 사이의 거리의 역수를 거듭제곱급수로 펼치면 계수가 르장드르 다항식의 값임을 보입니다. 이 계수를 코사인의 합으로 쓰면 $[-1, 1]$에서 값의 절댓값이 $1$을 넘지 않는다는 것이 드러납니다. [[laplace-integral-for-legendre-polynomials|르장드르 다항식의 라플라스 적분]]은 같은 값을 복소수의 거듭제곱의 평균으로 씁니다. 이 식은 차수가 커질 때 구간 안쪽의 값이 얼마나 작아지는지 알려 줍니다.

다음은 공간입니다. [[harmonic-homogeneous-polynomials|조화인 동차다항식]]은 세 변수의 동차다항식 가운데 라플라시안이 $0$인 것이고, $n$차인 것이 $2n + 1$차원을 이룹니다. 모든 동차다항식은 이들에 노름의 제곱을 거듭 곱한 것의 합입니다. 증명은 계수에 계승을 곱한 내적 하나로 라플라시안과 노름의 제곱을 곱하는 일을 짝짓는 것입니다.

구면 위에서 함수를 견주려면 적분이 필요합니다. [[spherical-mean-and-rotations|구면 위의 평균과 회전]]은 경도와 위도로 정한 평균이 실제로는 어느 방향도 특별하게 다루지 않는다는 것, 곧 직교행렬에 불변임을 증명합니다. 단위벡터 하나와의 내적에만 의존하는 함수의 평균이 $[-1, 1]$ 위의 적분으로 바뀌는 것도 여기서 나옵니다. 르장드르 다항식이 사는 구간과 구면이 만나는 자리입니다.

[[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]]에서 조화인 동차다항식을 구면에 제한합니다. 차수가 다른 구면조화함수는 그린의 항등식에 의해 서로 직교하고, 구면 위의 다항식은 구면조화함수의 합으로 한 가지로만 쓰입니다. 원 위의 삼각다항식이 코사인과 사인의 합으로 나뉘는 것과 같은 일이 구면에서 일어납니다.

여기서 두 이야기가 만납니다. [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]는 같은 차수의 정규직교 기저를 두 점에서 곱해 더하면 두 점의 내적에서의 르장드르 다항식의 상수배가 된다고 말합니다. 앞에서 구간 위의 직교다항식이던 것이 구면에서는 한 축 둘레로 대칭인 구면조화함수입니다. [[explicit-spherical-harmonics|구면조화함수의 명시적 기저]]는 기저를 식으로 적습니다. 르장드르 방정식을 여러 번 미분한 식이 여기서 쓰입니다.

마지막 두 항목은 덧셈 정리를 쓰는 곳입니다. [[funk-hecke-formula|풍크–헤케 공식]]은 내적의 함수를 핵으로 평균을 내는 일이 구면조화함수에는 상수를 곱하는 일임을 보입니다. [[completeness-of-spherical-harmonics|구면조화함수의 완비성]]은 그런 평균 하나로 구면 위의 연속함수를 고르게 근사하고, 전개의 부분합이 제곱의 평균의 뜻으로 수렴함을 얻습니다. 부분합이 점마다 수렴한다고 말하지는 않습니다.
