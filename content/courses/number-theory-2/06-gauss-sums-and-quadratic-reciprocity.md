---
title: 가우스 합과 이차 상호법칙
summary: 서로 다른 두 소수 p, q 에 대하여 표수가 q 인 유한체에서 위수가 p 인 원소를 잡고, 그 거듭제곱에 르장드르 기호를 정수배의 계수로 붙여 더한 가우스 합을 정의해 그 제곱이 (−1)ᵐp·1 임을 보인 뒤, 프로베니우스 사상으로 이차 상호법칙을 증명한다.
concepts:
  - field-with-element-of-prime-order
  - sum-of-powers-of-element-of-order-p
  - gauss-sum
  - square-of-gauss-sum
  - quadratic-reciprocity
---

이 단원은 4단원의 르장드르 기호와 다항식환과 체 강의의 유한체를 함께 씁니다. 출처는 복소수 $e^{2\pi i/p}$로 가우스 합을 만들지만, 이 단원은 같은 합을 표수가 $q$인 유한체에서 만듭니다. 그렇게 하면 $q$제곱이 덧셈을 지키는 프로베니우스 사상을 쓸 수 있고, 체의 원소 $k \cdot 1$ 사이의 등식이 곧바로 정수의 법 $q$ 합동이 됩니다. 4단원의 오일러 판정법, 르장드르 기호의 곱셈성과 합, 다항식환과 체 강의의 유한체의 존재, 곱셈군의 순환성, 환의 표수, 환의 유한 합과 그 재배열을 씁니다. 5단원은 쓰지 않습니다.

[[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]는 서로 다른 소수 $p$, $q$에 대하여 원소가 $q^{p-1}$개이고 표수가 $q$인 체에 위수가 $p$인 원소 $\zeta$가 있음을 보입니다. 페르마의 소정리로 $p \mid q^{p-1} - 1$이 되어 곱셈군의 생성원의 거듭제곱에서 $\zeta$를 얻습니다. 같은 항목에 $\zeta$의 지수를 법 $p$로 보는 규칙과, 체에서 정수배 $k \cdot 1$을 계산하는 규칙을 모아 둡니다.

[[sum-of-powers-of-element-of-order-p|위수가 p인 원소의 거듭제곱의 합]]은 $\zeta^{an}$을 $n = 0$부터 $p - 1$까지 더한 합이 $p \mid a$이면 $p \cdot 1$, 아니면 $0$임을 등비합의 공식으로 보입니다. [[gauss-sum|가우스 합]]은 $\zeta$의 거듭제곱에 르장드르 기호를 정수배의 계수로 붙여 더한 $\mathfrak{g}_a$를 정의하고, $\mathfrak{g}_a$가 $a$를 법 $p$로만 보며 $\mathfrak{g}_a = \left(\frac{a}{p}\right) \cdot \mathfrak{g}_1$이라는 것을 보입니다.

[[square-of-gauss-sum|가우스 합의 제곱]]은 $\mathfrak{g}_1 \mathfrak{g}_{-1} = p \cdot 1$과 $\mathfrak{g}_1^2 = p^* \cdot 1$($p = 2m + 1$, $p^* = (-1)^m p$)을 보입니다. 출처는 여러 가우스 합의 곱을 더한 식에서 $p - 1$로 나누는데, 표수가 $p - 1$의 약수인 체에서는 그렇게 할 수 없으므로 이 항목은 곱 하나를 펼쳐 합을 다시 늘어놓는 길로 계산합니다. [[quadratic-reciprocity|이차 상호법칙]]은 $\mathfrak{g}_1^q$를 프로베니우스 사상과 $\mathfrak{g}_1^2 = p^* \cdot 1$로 두 번 계산해 $\left(\frac{q}{p}\right) = \left(\frac{p^*}{q}\right)$를 얻고, 그것을 $\left(\frac{p}{q}\right)\left(\frac{q}{p}\right) = (-1)^{mm'}$($q = 2m' + 1$)로 옮깁니다. 체의 원소 $k \cdot 1$ 사이의 등식이 곧 법 $q$의 합동이어서, 출처가 환 $\mathbb{Z}[\zeta]$의 합동에서 정수의 합동으로 내려오는 단계가 필요 없습니다.
