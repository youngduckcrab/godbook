---
title: 계산과 가역원
summary: d = −5, −6, 10 에서 류군을 끝까지 계산해 세 경우 모두 류수가 2 임을 보이고, 그것으로 (−5/p) = 1 인 홀수인 소수 p 에서는 p 와 2p 가운데 정확히 하나가 x² + 5y² 꼴이라는 것을 얻는다. 류수가 1 이면 x² + y², x² + 2y² 꼴의 소수가 르장드르 기호로 정해진다는 것도 본다. 가역원 쪽에서는 d ≡ 1 (mod 4) 인 실이차체에서 반정수 좌표의 가역원이 언제 생기는지 보고, 가역원의 세제곱이 늘 ι(ℤ)[√d] 에 든다는 것으로 기본 가역원 ε_d 와 정수론 3 의 펠 방정식의 기본해가 같은 수가 되는 범위를 정하며, 여섯 개의 d 에서 기본 가역원을 계산한다.
concepts:
  - class-group-of-q-sqrt-minus-5
  - class-group-of-q-sqrt-minus-6
  - class-group-of-q-sqrt-10
  - units-of-real-quadratic-ring-with-half-integers
  - fundamental-unit-examples
  - representing-primes-by-norm-forms
---

이 단원은 7단원 "아이디얼 류군"을 먼저 읽는다고 가정합니다. 앞의 세 항목과 마지막 항목은 7단원의 [[ideal-class-group|아이디얼 류군]], [[class-group-bound|아이디얼 류의 비둘기집 어림]], [[finiteness-of-class-group|아이디얼 류군의 유한성]]과 6단원의 [[splitting-of-primes|소수의 분해]], [[primes-of-form-norm|노름의 절댓값이 소수인 원소]]를 씁니다. 가역원을 다루는 두 항목은 3단원의 [[units-of-quadratic-integer-ring|정수환의 가역원]], [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]](2단원)과 [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]], 정수론 3 의 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]], [[fundamental-solution-of-pell|펠 방정식의 기본해]], [[negative-pell-equation|음의 펠 방정식]]을 쓰고, 아이디얼은 쓰지 않습니다.

7단원은 류수가 $1$인 열다섯 $d$를 보았습니다. 류수가 $1$이 아닌 $d$에서 류군을 끝까지 정하는 일은 같은 계산을 한 걸음 더 하는 것입니다. 노름이 $B_d$ 이하인 소 아이디얼을 늘어놓고, 그 가운데 주 아이디얼이 아닌 것을 원소의 노름으로 확인한 뒤, 두 아이디얼의 곱이 주 아이디얼이 되는 관계를 찾아 류 사이의 등식을 얻습니다. [[class-group-of-q-sqrt-minus-5|√−5 를 붙인 정수환의 류군]], [[class-group-of-q-sqrt-minus-6|√−6 을 붙인 정수환의 류군]], [[class-group-of-q-sqrt-10|√10 을 붙인 정수환의 류군]]이 그 계산이고, 세 경우 모두 류수가 $2$입니다. 쓰는 관계는 차례로 $PQ = (1 + \sqrt{-5})\mathcal{O}_{-5}$, $P_2P_3 = \sqrt{-6}\,\mathcal{O}_{-6}$, $P_2Q = (2 + \sqrt{10})\mathcal{O}_{10}$입니다. $d = 10$에서는 노름이 음수일 수 있어서, 노름이 $\pm 2$, $\pm 3$인 원소가 없다는 것을 부등식 대신 법 $5$의 제곱수로 봅니다.

3단원은 $d > 1$이면 $\mathcal{O}_d$의 $1$보다 큰 가장 작은 가역원 $\varepsilon_d$가 있고 가역원이 모두 $\pm\varepsilon_d^n$이라는 것을 보였고, $d \equiv 2, 3 \pmod 4$이면 $\varepsilon_d$가 펠 방정식이나 음의 펠 방정식의 가장 작은 양의 해에서 온다는 것도 보였습니다. $d \equiv 1 \pmod 4$이면 사정이 다릅니다. 정수환의 원소 $\frac{a + b\sqrt{d}}{2}$는 $a$, $b$가 둘 다 짝수이거나 둘 다 홀수이고, 펠 방정식의 해 $(x, y)$는 짝수 쪽, 곧 $\iota(\mathbb{Z})[\sqrt{d}]$의 원소만 줍니다.

[[units-of-real-quadratic-ring-with-half-integers|반정수 좌표의 가역원과 펠 방정식]]은 홀수 쪽의 가역원이 언제 있는지를 봅니다. 홀수의 제곱은 $8$로 나누어 $1$이 남으므로 $d \equiv 1 \pmod 8$이면 그런 가역원이 없습니다. 있더라도 세제곱하면 좌표가 짝수가 되어 $\iota(\mathbb{Z})[\sqrt{d}]$에 들어오고, 제곱은 여전히 홀수 쪽에 남습니다. 그래서 $\varepsilon_d$가 정수 좌표이면 $t = 1$, 아니면 $t = 3$이라 할 때 $\varepsilon_d^t$가 $\iota(\mathbb{Z})[\sqrt{d}]$의 $1$보다 큰 가장 작은 가역원이고, 정수론 3 이 펠 방정식으로 찾은 가장 작은 가역원이 바로 이것입니다. 노름이 $-1$이면 $\varepsilon_d^t$는 음의 펠 방정식의 가장 작은 양의 해를, $\varepsilon_d^{2t}$는 펠 방정식의 기본해를 줍니다. 따라서 $\varepsilon_d$ 자신이 펠 방정식의 기본해에서 오는 것은 정확히 $t = 1$이고 노름이 $1$일 때입니다.

[[fundamental-unit-examples|기본 가역원의 예]]는 $d = 3, 10, 33, 37, 53, 21$에서 $\varepsilon_d$를 가장 작은 첫째 좌표로 찾아 이 경우들을 하나씩 봅니다. $d \equiv 5 \pmod 8$이어도 $d = 37$처럼 $t = 1$일 수 있어서, $8$로 나눈 나머지만으로는 $t$가 정해지지 않습니다.

[[representing-primes-by-norm-forms|노름 꼴로 나타나는 소수]]는 류군의 계산을 "어떤 소수가 $x^2 + dy^2$ 꼴인가"에 씁니다. 류수가 $1$이면 답이 르장드르 기호 하나로 정해져서 $p = m^2 + n^2$은 $p \equiv 1 \pmod 4$, $p = m^2 + 2n^2$은 $p \equiv 1, 3 \pmod 8$과 같습니다. 류수가 $2$인 $d = -5$에서는 르장드르 기호가 $1$인 소수가 다시 두 무리로 갈려, $p$ 위의 소 아이디얼이 주 아이디얼이면 $p = x^2 + 5y^2$, 아니면 $2p = x^2 + 5y^2$이 됩니다. 이 항목은 가역원의 두 항목을 쓰지 않으므로 그 둘을 건너뛰고 읽어도 됩니다.
