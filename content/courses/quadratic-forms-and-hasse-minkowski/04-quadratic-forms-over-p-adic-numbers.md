---
title: ℚ_p 위의 이차형식
summary: 힐베르트 기호로 p진수체 위의 이차형식을 끝까지 가려낸다. 두 변수와 세 변수의 대각형이 나타내는 값을 구해 다섯 변수부터는 언제나 등방임을 증명하고, 하세 불변량을 정의한다. 차원과 행렬식과 하세 불변량이 등방인지와 나타내는 값과 동치인지를 모두 정한다는 것을 보이고, 어떤 불변량이 실제로 나오는지를 판정한다.
concepts:
  - values-of-binary-forms-over-p-adic-numbers
  - common-values-of-two-binary-forms
  - five-variables-over-p-adic-numbers
  - hasse-invariant
  - isotropy-over-p-adic-numbers-by-invariants
  - classification-over-p-adic-numbers
  - which-invariants-occur-over-p-adic-numbers
  - p-adic-quadratic-form-examples
---

실수체 위의 이차형식은 양수인 계수와 음수인 계수의 개수로 가려집니다. $p$진수체 $\mathbb{Q}_p$에서는 무엇을 세면 될까요? 이 단원의 답은 차원, 제곱을 곱하는 차이를 뺀 행렬식, 그리고 힐베르트 기호로 만든 부호 하나입니다.

앞의 세 항목은 변수의 개수를 늘려 갑니다. [[values-of-binary-forms-over-p-adic-numbers|p진수 위의 두 변수 이차형식이 나타내는 값]]은 $ax^2 + by^2$이 나타내는 수를 힐베르트 기호 하나로 적습니다. $\mathbb{Q}_p$에서는 이 값들이 적어도 두 종류에 걸쳐 있다는 마지막 번호를 기억해 두세요. [[common-values-of-two-binary-forms|두 변수 이차형식 둘이 함께 나타내는 값]]에서는 한 수에 두 조건을 걸 때 부딪치는 경우가 하나뿐임을 쓰고, 그 결과로 세 변수의 식이 놓치는 값은 많아야 한 종류라는 것을 얻습니다. 둘을 합치면 [[five-variables-over-p-adic-numbers|p진수 위의 다섯 변수 이차형식]]은 언제나 $0$이 아닌 벡터에서 값 $0$을 갖습니다. 실수체에는 이런 정리가 없습니다.

[[hasse-invariant|이차형식의 하세 불변량]]은 이 단원의 가운데에 있는 정의입니다. 대각형의 서로 다른 두 계수마다 힐베르트 기호를 구해 모두 곱합니다. 대각형으로 고치는 방법은 여럿이므로 값이 그 방법에 따라 달라지지 않는다는 증명이 필요하고, 2단원에서 준비한 [[changing-two-coefficients-at-a-time|두 계수씩 바꾸어 옮겨 가기]]가 여기서 쓰입니다. 유리수 계수의 이차형식에서는 실수와 모든 소수의 하세 불변량을 곱하면 $1$입니다.

[[isotropy-over-p-adic-numbers-by-invariants|불변량으로 판정하는 p진수 위의 등방]]은 앞의 판정을 차원, 행렬식, 하세 불변량만으로 다시 적습니다. 차원 $2$, $3$, $4$의 판정식은 외우기보다, 대각형 하나를 골라 계수로 판정한 것과 불변량으로 판정한 것을 견주어 보는 편이 좋습니다. 세 자료가 나타내는 값까지 정하므로, 계수를 하나씩 떼어 내는 귀납으로 [[classification-over-p-adic-numbers|p진수 위의 이차형식의 분류]]가 나옵니다. 이 귀납이 실수체에서는 어디에서 멈추는지 확인해 보세요.

[[which-invariants-occur-over-p-adic-numbers|p진수 위에서 나오는 불변량]]은 거꾸로 묻습니다. 차원과 행렬식과 부호를 먼저 정하면 그런 이차형식이 있을까요? 막히는 경우는 차원 $1$과 $2$에만 있고, 여기서 동치류의 개수까지 셀 수 있습니다. 비등방인 네 변수의 이차형식이 동치를 빼고 하나뿐이라는 것도 나옵니다.

[[p-adic-quadratic-form-examples|p진수 위의 이차형식의 예]]는 유리수 계수의 대각형을 여러 체에서 끝까지 계산합니다. 증명을 읽기 전에 $3x^2 + 5y^2 = 7z^2$이 어느 $\mathbb{Q}_p$에서 막히는지 직접 찾아보세요. 볼 소수는 $2$, $3$, $5$, $7$뿐입니다.
