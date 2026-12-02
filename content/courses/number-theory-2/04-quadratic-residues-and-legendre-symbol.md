---
title: 이차잉여와 르장드르 기호
summary: 소수 p 를 법으로 제곱과 합동인 수(이차잉여)를 정의하고, 홀수인 소수 p = 2m + 1 에서 a 가 이차잉여인 것은 aᵐ 이 1 과 합동일 때라는 오일러 판정법을 증명한 뒤, 그 결과를 르장드르 기호로 적어 곱셈성을 보이고, −1 이 이차잉여일 조건, 법 p 의 제곱근, 이차 합동식의 해의 개수를 다룬다.
concepts:
  - quadratic-residue
  - euler-criterion
  - legendre-symbol
  - legendre-symbol-of-minus-one
  - square-roots-modulo-p
  - quadratic-congruences-modulo-p
  - legendre-symbol-examples
---

정수론 입문에서는 일차 합동식 $ax \equiv b \pmod n$을 풀었습니다. 이 단원은 그다음으로 간단한 합동식 $x^2 \equiv a \pmod p$를 다룹니다. 법이 소수 $p$일 때 이 합동식에 해가 있는지를 묻는 것이 [[quadratic-residue|이차잉여]]의 정의입니다. 정수론 입문의 합동과 페르마의 소정리, 추상대수의 단원군 $U(n)$과 원소의 위수, 다항식환과 체의 "유한체의 곱셈군은 순환군이다"를 씁니다.

[[quadratic-residue|이차잉여]]는 정의와 함께 바탕이 되는 사실을 모아 둡니다. 법이 소수이면 제곱이 합동인 두 수는 부호만 다르다는 것, 그래서 홀수인 소수 $p = 2m + 1$에서 $1, \dots, p - 1$ 가운데 이차잉여와 이차비잉여가 $m$개씩이라는 것입니다. 이 단원은 $(p - 1)/2$ 대신 $p = 2m + 1$의 $m$을 씁니다.

[[euler-criterion|오일러 판정법]]은 이차잉여인지를 거듭제곱 하나로 판정합니다. $a$가 이차잉여인 것은 정확히 $a^m \equiv 1 \pmod p$일 때이고, 이차비잉여이면 $a^m \equiv -1$입니다. 증명은 페르마의 소정리와, $U(p)$가 순환군이어서 이차잉여가 생성원의 짝수 지수의 거듭제곱이라는 것을 씁니다.

[[legendre-symbol|르장드르 기호]]는 이 판정을 $1$, $-1$, $0$의 값으로 적은 것입니다. 오일러 판정법에 의해 기호는 $-1$, $0$, $1$ 가운데 법 $p$로 $a^m$과 합동인 수이고, 그래서 곱을 지킵니다. 기호 $\left(\frac{a}{p}\right)$는 분수가 아니라 정수입니다.

[[legendre-symbol-of-minus-one|−1의 르장드르 기호]]는 기호를 $a = -1$에서 계산합니다. $\left(\frac{-1}{p}\right) = (-1)^m$이므로 $-1$이 법 $p$의 이차잉여인지는 $p$를 $4$로 나눈 나머지가 $1$인지 $3$인지로 정해집니다. 이 항목은 $(-1)^k$의 값이 $k$의 홀짝으로 정해진다는 것도 진술에 둡니다.

[[square-roots-modulo-p|법 p의 제곱근]]은 $x^2 \equiv a \pmod p$의 해를 $0$부터 $p - 1$까지에서 세어 $1 + \left(\frac{a}{p}\right)$개임을 보이고, $p$를 $4$로 나눈 나머지가 $3$이면 이차잉여 $a$의 제곱근 하나를 $a$의 거듭제곱으로 적어 줍니다. [[quadratic-congruences-modulo-p|법 p의 이차 합동식]]은 $ax^2 + bx + c \equiv 0$을 완전제곱으로 바꿔 해의 개수가 판별식의 기호로 정해짐을 보입니다. [[legendre-symbol-examples|르장드르 기호의 예]]는 이 항목들을 법 $23$, $31$, $37$에서 함께 씁니다.
