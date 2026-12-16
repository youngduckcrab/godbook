---
title: 계산과 가역원
summary: d ≡ 1 (mod 4) 인 실이차체에서 반정수 좌표의 가역원이 언제 생기는지 보고, 가역원의 세제곱이 늘 ι(ℤ)[√d] 에 든다는 것으로 기본 가역원 ε_d 와 정수론 3 의 펠 방정식의 기본해가 같은 수가 되는 범위를 정한다. 여섯 개의 d 에서 기본 가역원을 계산해 그 경우들을 본다.
concepts:
  - units-of-real-quadratic-ring-with-half-integers
  - fundamental-unit-examples
---

가역원을 다루는 두 항목은 3단원의 [[units-of-quadratic-integer-ring|정수환의 가역원]], [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]](2단원)과 [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]], 정수론 3 의 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]], [[fundamental-solution-of-pell|펠 방정식의 기본해]], [[negative-pell-equation|음의 펠 방정식]]을 씁니다. 아이디얼은 쓰지 않습니다.

3단원은 $d > 1$이면 $\mathcal{O}_d$의 $1$보다 큰 가장 작은 가역원 $\varepsilon_d$가 있고 가역원이 모두 $\pm\varepsilon_d^n$이라는 것을 보였고, $d \equiv 2, 3 \pmod 4$이면 $\varepsilon_d$가 펠 방정식이나 음의 펠 방정식의 가장 작은 양의 해에서 온다는 것도 보였습니다. $d \equiv 1 \pmod 4$이면 사정이 다릅니다. 정수환의 원소 $\frac{a + b\sqrt{d}}{2}$는 $a$, $b$가 둘 다 짝수이거나 둘 다 홀수이고, 펠 방정식의 해 $(x, y)$는 짝수 쪽, 곧 $\iota(\mathbb{Z})[\sqrt{d}]$의 원소만 줍니다.

[[units-of-real-quadratic-ring-with-half-integers|반정수 좌표의 가역원과 펠 방정식]]은 홀수 쪽의 가역원이 언제 있는지를 봅니다. 홀수의 제곱은 $8$로 나누어 $1$이 남으므로 $d \equiv 1 \pmod 8$이면 그런 가역원이 없습니다. 있더라도 세제곱하면 좌표가 짝수가 되어 $\iota(\mathbb{Z})[\sqrt{d}]$에 들어오고, 제곱은 여전히 홀수 쪽에 남습니다. 그래서 $\varepsilon_d$가 정수 좌표이면 $t = 1$, 아니면 $t = 3$이라 할 때 $\varepsilon_d^t$가 $\iota(\mathbb{Z})[\sqrt{d}]$의 $1$보다 큰 가장 작은 가역원이고, 정수론 3 이 펠 방정식으로 찾은 가장 작은 가역원이 바로 이것입니다. 노름이 $-1$이면 $\varepsilon_d^t$는 음의 펠 방정식의 가장 작은 양의 해를, $\varepsilon_d^{2t}$는 펠 방정식의 기본해를 줍니다. 따라서 $\varepsilon_d$ 자신이 펠 방정식의 기본해에서 오는 것은 정확히 $t = 1$이고 노름이 $1$일 때입니다.

[[fundamental-unit-examples|기본 가역원의 예]]는 $d = 3, 10, 33, 37, 53, 21$에서 $\varepsilon_d$를 가장 작은 첫째 좌표로 찾아 이 경우들을 하나씩 봅니다. $d \equiv 5 \pmod 8$이어도 $d = 37$처럼 $t = 1$일 수 있어서, $8$로 나눈 나머지만으로는 $t$가 정해지지 않습니다.
