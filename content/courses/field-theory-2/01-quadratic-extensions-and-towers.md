---
title: 이차 확대와 이차 탑
summary: ℂ 의 부분체에서 차수가 2 인 확대는 제곱이 밑체에 드는 원소 하나를 붙인 것임을 보이고, 근호 탑 가운데 지수가 모두 2 인 이차 탑을 정의한다. 이차 탑 안의 수의 차수는 2 의 거듭제곱이고, 이차 탑은 이어 붙이고 합칠 수 있어 이차 탑 안의 수 전체는 제곱근에 닫힌 가장 작은 부분체이다. 복소수의 제곱근을 실수의 제곱근으로 쓰는 공식과 예를 더한다.
concepts:
  - degree-two-extension
  - quadratic-tower
  - degree-in-a-quadratic-tower
  - joining-quadratic-towers
  - square-root-of-a-complex-number-formula
  - quadratic-tower-examples
---

이 단원은 다항식환과 체 강의의 [[tower-law|차수의 곱셈 공식]], [[simple-algebraic-extension|단순 대수적 확대]], [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]], [[radical-extension|근호 확대]]와, 복소수 강의의 [[complex-conjugate|켤레복소수]], [[modulus-of-complex-number|복소수의 절댓값]]을 먼저 읽는다고 가정합니다. 모든 체는 $\mathbb{C}$의 부분체이고, 유리수는 $\iota(\mathbb{Q})$로 옮겨 씁니다.

[[degree-two-extension|차수가 2인 확대]]는 이 단원의 출발점입니다. $K \subseteq L$이고 $[L : K] = 2$이면 $K$ 밖의 원소 하나를 붙이는 것만으로 $L$ 전체가 되고, 그 원소를 완전제곱 꼴로 고치면 제곱이 $K$에 드는 원소 $\beta$로 $L = K(\beta)$를 씁니다. 거꾸로 제곱이 $K$에 드는 $\beta$를 붙이면 차수는 $1$이거나 $2$입니다. 이차방정식의 근을 붙이는 일도 판별식의 제곱근 하나를 붙이는 일로 바뀝니다.

[[quadratic-tower|이차 탑]]은 다항식환과 체 강의의 근호 탑 가운데 지수가 모두 $2$인 것입니다. 새로 정의하는 것은 이름뿐이고, 근호 탑에 대해 증명한 것은 모두 그대로 씁니다. 근호가 앞 체에 이미 있는 단계, 곧 차수가 $1$인 단계를 허락하므로, 차수가 $1$이거나 $2$인 부분체의 사슬은 언제나 이차 탑으로 만들 수 있습니다. [[degree-in-a-quadratic-tower|이차 탑의 차수]]는 꼭대기의 차수가 $2$의 거듭제곱이고, 그래서 이차 탑 안의 수의 차수도 $2$의 거듭제곱이라는 것입니다. 차수가 $1$인 단계가 있으면 꼭대기의 차수는 $2^{\text{길이}}$보다 작습니다.

[[joining-quadratic-towers|이차 탑 잇기]]는 두 이차 탑의 근호를 차례로 늘어놓아 두 꼭대기를 함께 품는 이차 탑을 만듭니다. 그 결과로 밑체 $F$ 위의 이차 탑 안에 있는 수 전체는 $F$를 포함하고 제곱근에 닫힌 $\mathbb{C}$의 가장 작은 부분체입니다. 밑체가 켤레에 닫혀 있으면 이 부분체도 켤레에 닫혀 있습니다.

[[square-root-of-a-complex-number-formula|복소수의 제곱근 공식]]은 복소수의 제곱근을 실수부, 허수부, 절댓값과 $0$ 이상인 실수의 제곱근으로 씁니다. 그래서 $i$를 품고 켤레에 닫힌 부분체가 $0$ 이상인 실수의 제곱근에 닫혀 있으면 모든 원소의 제곱근에 닫혀 있습니다.

[[quadratic-tower-examples|이차 탑의 예]]는 $\sqrt{2}$와 $i$를 붙인 차수 $4$의 탑, 그 꼭대기가 $1$의 원시 $8$제곱근 $\omega_8$ 하나를 붙인 체와 같다는 것, $2$의 세제곱근은 차수가 $3$이므로 어떤 이차 탑 안에도 없다는 것을 계산합니다.
