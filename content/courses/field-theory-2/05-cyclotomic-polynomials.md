---
title: 원분다항식
summary: 가환환에서 유한집합 위의 곱을 정의하고, 원시 n제곱근을 근으로 하는 일차식의 곱으로 원분다항식 Φₙ 을 정의한다. 법 p 에서 Xⁿ − 1 이 제곱 인수를 갖지 않는다는 것을 써서 Φₙ 이 모든 n 에서 유리수 위의 기약 다항식이고 정수 계수임을 보이고, Xⁿ − 1 의 유리수 위의 기약 분해를 얻는다.
concepts:
  - product-over-a-finite-set-in-a-commutative-ring
  - cyclotomic-polynomial
  - power-minus-one-is-separable-mod-p
  - cyclotomic-polynomial-is-irreducible
  - factorization-of-x-to-the-n-minus-one
  - cyclotomic-polynomial-examples
---

이 단원은 이 강의의 앞 단원에 기대지 않습니다. 다항식환과 체 강의의 1단원(환의 유한 곱), 2단원(다항식환, 대입 준동형, 형식적 도함수), 7단원(프로베니우스 사상)과 10단원(ℂ 안의 분해체), 복소수 강의 6단원(1 의 n제곱근), 환론 2 강의 4단원(유한 곱의 재배열), 해석적 정수론 입문 강의 4단원(약수의 집합 $\operatorname{Div}(n)$)을 먼저 읽는다고 가정합니다. 후반의 기약성 증명은 다항식환과 체 강의 3단원(기약 다항식, 가우스 보조정리, 기약 다항식과 극대 아이디얼)과 5·6단원(최소다항식, 단순 대수적 확대), 정수론 입문 강의의 소인수분해도 씁니다.

[[product-over-a-finite-set-in-a-commutative-ring|가환환에서 유한집합 위의 곱]]은 유한집합 $A$와 함수 $f : A \to R$에 대하여 $A$의 원소를 아무 순서로 늘어놓고 곱한 값 $\prod_{x \in A} f(x)$를 정의합니다. 가환환에서는 늘어놓는 순서가 값을 바꾸지 않기 때문에 이 정의가 뜻을 갖습니다. 집합을 조각으로 나누어 곱하기, 준동형으로 옮기기 같은 계산 규칙과, 일차식 $X - c(x)$의 곱이 차수 $|A|$인 모닉 다항식이라는 것을 함께 진술합니다.

[[cyclotomic-polynomial|원분다항식]]은 원시 $n$제곱근 전체에 걸친 일차식의 곱 $\Phi_n$입니다. 차수가 $\varphi(n)$인 모닉 다항식이고, $1$의 $n$제곱근을 위수에 따라 나누면 $X^n - 1 = \prod_{d \in \operatorname{Div}(n)} \Phi_d$가 됩니다. 이 항목은 이 사이트에서 "원시"라는 낱말이 쓰이는 여러 뜻도 구별합니다.

[[power-minus-one-is-separable-mod-p|법 p 에서 Xⁿ − 1 은 제곱 인수를 갖지 않는다]]는 계수를 법 $p$로 줄인 세계의 사실 둘을 준비합니다. 하나는 $\mathbb{Z}_p[X]$에서 $p$제곱하는 것이 $X$에 $X^p$를 대입하는 것과 같다는 것이고, 다른 하나는 $p \nmid n$이면 $X^n - 1$이 차수가 $1$ 이상인 다항식을 두 번 품지 않는다는 것입니다. 증명은 근을 붙이지 않고 형식적 도함수로 합니다.

[[cyclotomic-polynomial-is-irreducible|원분다항식의 기약성]]이 이 단원의 중심입니다. 정의만으로는 $\Phi_n$의 계수가 유리수인지도 알 수 없지만, $\omega_n$의 최소다항식 $h$를 잡아 그 근이 정확히 원시 $n$제곱근임을 보이면 $h = \Phi_n$이 되어 계수 문제와 기약성이 한꺼번에 풀립니다. 열쇠는 "$\zeta$가 $h$의 근이고 $p \nmid n$이면 $\zeta^p$도 근"이라는 한 단계이고, 여기서 계수를 법 $p$로 줄여 앞 항목의 두 사실을 씁니다. 가우스 보조정리가 $h$의 계수를 정수로 만들어 주므로 $\Phi_n$에 대응하는 정수 계수 다항식도 얻고, 원시 $n$제곱근을 붙인 체의 차수가 $\varphi(n)$이라는 것이 따라옵니다.

[[factorization-of-x-to-the-n-minus-one|Xⁿ − 1 의 기약 분해]]는 앞의 등식 $X^n - 1 = \prod_{d \in \operatorname{Div}(n)} \Phi_d$를 다시 읽은 것입니다. 이제 각 인수가 유리수 위의 모닉 기약 다항식이고 서로 다르므로, 이것이 $X^n - 1$의 기약 분해이고 $X^n - 1$을 나누는 모닉 기약 다항식은 정확히 이 $\Phi_d$들입니다.

[[cyclotomic-polynomial-examples|원분다항식의 예]]는 작은 약수의 원분다항식으로 나누어 $\Phi_4$부터 $\Phi_{12}$까지 몇 개를 구하고, $1 + X + \cdots + X^{n-1}$이 원분다항식인 것은 $n$이 소수일 때뿐이라는 것을 보입니다. 법 $p$로 줄였을 때 $X^4 + 1$이 쪼개지는 모습도 봅니다.
