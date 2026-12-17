---
title: 디리클레 지표
summary: 법 q 의 단원군 U(q) 의 1차원 지표를 정수 위의 함수로 옮겨 법 q 의 디리클레 지표를 정의한다. 디리클레 지표는 정확히 φ(q) 개이고, 주기가 q 이며 모든 두 정수의 곱에서 값의 곱을 갖는다. 디리클레 지표 전체는 점마다 곱으로 U(q) 의 지표군과 동형인 군이고, 연속한 q 개의 정수에서의 합과 지표 전체에 걸친 합에 대한 두 직교 관계로 한 잉여류에 드는 정수만 골라낼 수 있다. 주 지표가 아닌 지표의 부분합은 시작점과 끝점에 상관없이 절댓값이 φ(q) 이하이다. 값이 모두 실수인 디리클레 지표는 값이 −1, 0, 1 인 정수값 함수로 쓸 수 있고, 르장드르 기호와 야코비 기호가 그 예이다. 법 3, 4, 5, 8 의 디리클레 지표를 모두 구한다.
concepts:
  - dirichlet-character
  - products-and-conjugates-of-dirichlet-characters
  - orthogonality-of-dirichlet-characters
  - partial-sums-of-dirichlet-characters
  - real-dirichlet-characters
  - legendre-and-jacobi-symbols-as-dirichlet-characters
  - dirichlet-characters-examples
---

이 단원은 1단원의 지표군을 법 $q$의 단원군 $U(q)$에 쓰고, 그 지표를 정수 위의 함수로 옮깁니다. 정수론 입문의 합동과 추상대수의 $U(q)$를 함께 씁니다.

[[dirichlet-character|법 q 의 디리클레 지표]]는 $U(q)$의 1차원 지표 $\lambda$에서 만든 함수 $\chi_\lambda : \mathbb{Z} \to \mathbb{C}$입니다. $q$와 서로소인 정수 $n$에서는 $\lambda([n])$이고 서로소가 아닌 정수에서는 $0$입니다. 지표군의 원소가 $|U(q)| = \varphi(q)$개이므로 법 $q$의 디리클레 지표도 $\varphi(q)$개이고, 그 전체를 $\mathfrak{X}_q$로 씁니다. 디리클레 지표는 $1$에서 $1$이고, 법 $q$로 합동인 정수에서 같은 값을 가지며, 모든 두 정수의 곱에서 값의 곱을 갖습니다. 거꾸로 이 성질들과 "서로소가 아닌 곳에서 $0$"을 함께 갖는 함수는 모두 디리클레 지표입니다. 모든 값이 $1$인 지표에서 온 것이 주 지표 $\chi_0$이고, $q \ge 2$이면 $\chi_0$은 $q$와 서로소가 아닌 정수에서 $0$이므로 모든 값이 $1$인 함수와 다릅니다.

[[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]는 두 디리클레 지표의 점마다 곱과 한 지표의 켤레가 다시 디리클레 지표라는 것입니다. 이것으로 $\mathfrak{X}_q$는 항등원이 $\chi_0$이고 역원이 켤레인 아벨군이 되고, $\lambda$에 $\chi_\lambda$를 대응시키는 함수는 지표군 $\widehat{U(q)}$에서 $\mathfrak{X}_q$로의 동형사상입니다. $\mathfrak{X}_q$ 위의 합은 $\widehat{U(q)}$ 위의 합으로 옮길 수 있습니다.

[[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]는 1단원의 두 직교 관계를 정수에서 읽은 것입니다. 연속한 $q$개의 정수는 법 $q$의 잉여류를 하나씩 지나므로, 디리클레 지표를 그 위에서 더하면 주 지표일 때만 $\varphi(q)$이고 나머지에서는 $0$입니다. 정수 $n$을 고정하고 $\overline{\chi(a)}\chi(n)$을 모든 지표에 걸쳐 더하면 $n \equiv a \pmod q$일 때만 $\varphi(q)$입니다. 여기서 $a$는 $q$와 서로소여야 합니다. 이것으로 유한집합 $X$와 함수 $p : X \to \mathbb{Z}$, $t : X \to \mathbb{C}$에서, $p(x) \equiv a \pmod q$인 $x$만 골라 $t(x)$를 더한 합을 다음과 같이 쓸 수 있습니다(직교 관계의 (5)). 지표 $\chi$마다 $X$ 전체에 걸쳐 $\chi(p(x))\,t(x)$를 더하고 그것에 $\overline{\chi(a)}$를 곱한 뒤, 이것을 모든 지표에 걸쳐 더하고 $\varphi(q)$로 나눕니다. 지표마다 하는 합은 $X$ 전체에 걸친 합이어서 잉여류의 제한이 없습니다.

[[partial-sums-of-dirichlet-characters|디리클레 지표의 부분합]]은 직교 관계의 첫째 꼴을 음의 정수에서 시작하는 구간까지 넓힌 뒤, 주 지표가 아닌 지표 $\chi$의 값을 정수 $M$부터 $K$까지 더한 부분합의 절댓값이 $M$과 $K$에 상관없이 $\varphi(q)$ 이하라는 것을 보입니다. 연속한 $q$개씩 묶으면 합이 $0$이 되고, 남는 것은 $q - 1$개 이하의 항인데 그 가운데 $0$이 아닌 항은 $\varphi(q)$개 이하이기 때문입니다. 주 지표의 부분합은 이렇게 묶을 때마다 $\varphi(q)$씩 늘어나 유계가 아닙니다. 다음 단원은 이 어림으로 지표를 곱한 급수의 꼬리를 어림합니다.

[[real-dirichlet-characters|실수값 디리클레 지표]]는 모든 값이 실수인 디리클레 지표입니다. 이것은 켤레가 자기 자신이라는 것, 제곱이 주 지표라는 것, 값이 $-1$, $0$, $1$뿐이라는 것과 같고, 그런 지표는 정수값 함수 $s$로 $\chi = \iota \circ s$라 쓸 수 있습니다. 실수값이 아닌 지표는 켤레와 다르고 주 지표와도 다릅니다. $L(1, \chi) \ne 0$을 보일 때, 주 지표가 아닌 실수값 지표와 실수값이 아닌 지표는 다른 방법으로 다룹니다.

[[legendre-and-jacobi-symbols-as-dirichlet-characters|디리클레 지표인 르장드르·야코비 기호]]는 정수론 2 의 야코비 기호 $\left(\frac{a}{n}\right)$가 홀수인 법 $n$의 실수값 디리클레 지표라는 것입니다. 법이 홀수인 소수이면 르장드르 기호이고 주 지표가 아니지만, 법이 홀수의 제곱이면 주 지표가 됩니다.

[[dirichlet-characters-examples|디리클레 지표의 예]]는 법 $3$, $4$, $5$, $8$의 디리클레 지표를 모두 구합니다. 실수값이 아닌 지표는 법 $5$에서 처음 나타납니다. 법 $8$의 지표는 넷 모두 실수값이고, 그 가운데 하나는 법 $4$의 지표와 같은 함수입니다.
