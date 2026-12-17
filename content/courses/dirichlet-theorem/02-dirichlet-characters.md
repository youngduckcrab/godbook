---
title: 디리클레 지표
summary: 법 q 의 단원군 U(q) 의 1차원 지표를 정수 위의 함수로 옮겨 법 q 의 디리클레 지표를 정의한다. 디리클레 지표는 정확히 φ(q) 개이고, 주기가 q 이며 모든 두 정수의 곱에서 값의 곱을 갖는다. 디리클레 지표 전체는 점마다 곱으로 U(q) 의 지표군과 동형인 군이고, 연속한 q 개의 정수에서의 합과 지표 전체에 걸친 합에 대한 두 직교 관계로 한 잉여류에 드는 정수만 골라낼 수 있다.
concepts:
  - dirichlet-character
  - products-and-conjugates-of-dirichlet-characters
  - orthogonality-of-dirichlet-characters
---

이 단원은 1단원의 지표군을 법 $q$의 단원군 $U(q)$에 쓰고, 그 지표를 정수 위의 함수로 옮깁니다. 정수론 입문의 합동과 추상대수의 $U(q)$를 함께 씁니다.

[[dirichlet-character|법 q 의 디리클레 지표]]는 $U(q)$의 1차원 지표 $\lambda$에서 만든 함수 $\chi_\lambda : \mathbb{Z} \to \mathbb{C}$입니다. $q$와 서로소인 정수 $n$에서는 $\lambda([n])$이고 서로소가 아닌 정수에서는 $0$입니다. 지표군의 원소가 $|U(q)| = \varphi(q)$개이므로 법 $q$의 디리클레 지표도 $\varphi(q)$개이고, 그 전체를 $\mathfrak{X}_q$로 씁니다. 디리클레 지표는 $1$에서 $1$이고, 법 $q$로 합동인 정수에서 같은 값을 가지며, 모든 두 정수의 곱에서 값의 곱을 갖습니다. 거꾸로 이 성질들과 "서로소가 아닌 곳에서 $0$"을 함께 갖는 함수는 모두 디리클레 지표입니다. 모든 값이 $1$인 지표에서 온 것이 주 지표 $\chi_0$이고, $q \ge 2$이면 $\chi_0$은 $q$와 서로소가 아닌 정수에서 $0$이므로 모든 값이 $1$인 함수와 다릅니다.

[[products-and-conjugates-of-dirichlet-characters|디리클레 지표의 곱과 켤레]]는 두 디리클레 지표의 점마다 곱과 한 지표의 켤레가 다시 디리클레 지표라는 것입니다. 이것으로 $\mathfrak{X}_q$는 항등원이 $\chi_0$이고 역원이 켤레인 아벨군이 되고, $\lambda$에 $\chi_\lambda$를 대응시키는 함수는 지표군 $\widehat{U(q)}$에서 $\mathfrak{X}_q$로의 동형사상입니다. $\mathfrak{X}_q$ 위의 합은 $\widehat{U(q)}$ 위의 합으로 옮길 수 있습니다.

[[orthogonality-of-dirichlet-characters|디리클레 지표의 직교 관계]]는 1단원의 두 직교 관계를 정수에서 읽은 것입니다. 연속한 $q$개의 정수는 법 $q$의 잉여류를 하나씩 지나므로, 디리클레 지표를 그 위에서 더하면 주 지표일 때만 $\varphi(q)$이고 나머지에서는 $0$입니다. 정수 $n$을 고정하고 $\overline{\chi(a)}\chi(n)$을 모든 지표에 걸쳐 더하면 $n \equiv a \pmod q$일 때만 $\varphi(q)$입니다. 여기서 $a$는 $q$와 서로소여야 합니다. 이것으로 유한집합 위의 합에서 법 $q$로 $a$와 합동인 정수로 가는 원소만 골라낸 합을, 제한이 없는 합에 지표를 곱한 것들의 평균으로 쓸 수 있습니다.
