---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "16.7절 Exercises, 연습문제 4 (a) (p.204) — 문제 'ℤ/30ℤ의 극대 아이디얼과 그 몫환'의 1과 같은 발상(법 n 의 정수의 아이디얼을 모두 찾고 극대·소 아이디얼을 가린다. 출처는 ℤ₁₈)"
  - ref: judson-abstract-algebra
    loc: "21.1절 Extension Fields, Example 21.2 (p.261) — 문제 'ℤ[X]를 2와 X² + X + 1로 생성한 아이디얼로 나눈 몫환'과 같은 대상(ℤ₂ 위의 X² + X + 1 이 근이 없어 기약이고 ℤ₂[X] 를 그것으로 나눈 몫환이 체이다. 이 문제는 ℤ[X] 의 몫환이 이 체와 동형임을 보인다)"
added: 2026-12-03
---

:::exercise[ℤ/30ℤ의 극대 아이디얼과 그 몫환]
$I = 30\mathbb{Z}$라 하자.

1. $\mathbb{Z}/30\mathbb{Z}$의 아이디얼은 몇 개인가? 그 가운데 극대 아이디얼과 소 아이디얼을 모두 적고, 각 극대 아이디얼의 원소의 개수를 구하라.
2. 1의 각 극대 아이디얼 $M'$에 대하여 몫환 $(\mathbb{Z}/30\mathbb{Z})/M'$이 어떤 환과 동형인지 밝혀라.
:::

:::solution
1. $30$의 양의 약수는 $1$, $2$, $3$, $5$, $6$, $10$, $15$, $30$의 여덟 개이다($1$부터 $30$까지의 정수 가운데 $30$을 나누는 것을 모두 적었다). [[ideals-of-quotient-ring-examples|몫환의 아이디얼의 예]]의 (1)의 (ii)에 의해 $\mathbb{Z}/30\mathbb{Z}$의 아이디얼은 정확히 이 여덟 약수 $d$에 대한 $\pi_I(d\mathbb{Z})$이고 서로 다르므로, 아이디얼은 여덟 개이다.

   $30 \ge 2$이므로 같은 항목의 (1)의 (iii)에 의해 $\pi_I(d\mathbb{Z})$가 극대 아이디얼인 것과 소 아이디얼인 것은 모두 정확히 $d$가 [[prime-number|소수]]일 때이다. 여덟 약수 가운데 소수는 $2$, $3$, $5$이므로($1$은 소수가 아니고, $6 = 2 \cdot 3$, $10 = 2 \cdot 5$, $15 = 3 \cdot 5$, $30 = 2 \cdot 15$는 $1$과 자신이 아닌 약수를 가진다) 극대 아이디얼은 $\pi_I(2\mathbb{Z})$, $\pi_I(3\mathbb{Z})$, $\pi_I(5\mathbb{Z})$의 셋이고, 소 아이디얼도 정확히 이 셋이다.

   같은 항목의 (1)의 (i)에 의해, $30 = dm$이면 $\pi_I(d\mathbb{Z})$는 서로 다른 $m$개의 원소 $kd + I$($0 \le k \le m - 1$)로 이루어진다. $30 = 2 \cdot 15 = 3 \cdot 10 = 5 \cdot 6$이므로 세 극대 아이디얼의 원소의 개수는 차례로 $15$, $10$, $6$이다.

2. $p \in \{2, 3, 5\}$이고 $M' = \pi_I(p\mathbb{Z})$라 하자. $30 = p \cdot (30/p)$이므로 $30\mathbb{Z} \subseteq p\mathbb{Z}$이고, [[ideal|아이디얼]]의 (7)에 의해 둘 다 $\mathbb{Z}$의 아이디얼이다. [[third-isomorphism-theorem-for-rings|환의 제3 동형 정리]]의 (1)에 의해 몫환 $p\mathbb{Z}/I$는 $\pi_I(p\mathbb{Z}) = M'$과 같은 집합이고 $\mathbb{Z}/30\mathbb{Z}$의 아이디얼이며, 같은 정리의 (2)에 의해
   $$(\mathbb{Z}/30\mathbb{Z})/M' \cong \mathbb{Z}/p\mathbb{Z}$$
   이다. [[quotient-ring|몫환]]의 (6)에 의해 $\mathbb{Z}/p\mathbb{Z}$는 환 $\mathbb{Z}_p$와 같은 환이고, [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_p$는 원소가 $p$개인 체이다.

   따라서 세 몫환은 차례로 $\mathbb{Z}_2$, $\mathbb{Z}_3$, $\mathbb{Z}_5$와 동형이다.
:::

:::exercise[극대 아이디얼이 하나뿐인 몫환]
$R$이 단위원을 갖는 가환환이고 $I$가 $R$의 진아이디얼이라 하자.

1. $R/I$의 극대 아이디얼이 정확히 하나인 것은 정확히 $I$를 포함하는 $R$의 극대 아이디얼이 정확히 하나일 때임을 보여라.
2. $p$가 소수이고 $k$가 자연수이면 $\mathbb{Z}/p^k\mathbb{Z}$의 극대 아이디얼은 정확히 하나임을 보이고, 그것을 적어라.
:::

:::solution
$\pi_I : R \to R/I$를 표준 준동형이라 하자.

1. $\mathcal{M}$을 $I \subseteq M$인 $R$의 극대 아이디얼 $M$ 전체의 집합, $\mathcal{M}'$을 $R/I$의 극대 아이디얼 전체의 집합이라 하자. $M \in \mathcal{M}$이면 [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (2)에 의해 $\pi_I(M) \in \mathcal{M}'$이므로, $M$을 $\pi_I(M)$으로 보내는 함수 $\Phi : \mathcal{M} \to \mathcal{M}'$이 있다.

   *단사.* $M_1, M_2 \in \mathcal{M}$이고 $\pi_I(M_1) = \pi_I(M_2)$이면, [[correspondence-theorem-for-rings|환의 대응 정리]]의 (2)에 의해 $M_1 = \pi_I^{-1}(\pi_I(M_1)) = \pi_I^{-1}(\pi_I(M_2)) = M_2$이다($M_1$, $M_2$는 $I$를 포함하는 부분환이다).

   *전사.* $M' \in \mathcal{M}'$이면 몫환의 극대 아이디얼과 소 아이디얼의 (4)에 의해 $I \subseteq J$이고 $\pi_I(J) = M'$인 $R$의 극대 아이디얼 $J$가 있으므로 $M' = \Phi(J)$이다.

   따라서 $\Phi$는 전단사이다. $\mathcal{M}$이 원소 $M$ 하나로 이루어지면 $\mathcal{M}' = \{\Phi(M)\}$이고, 거꾸로 $\mathcal{M}' = \{M'\}$이면 $\Phi$가 단사이므로 $\mathcal{M}$의 원소는 $\Phi$의 값이 $M'$인 것 하나뿐이고, 전사이므로 그런 원소가 있다. 따라서 두 조건은 동치이다.

2. $n = p^k$라 하자. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $p^k \ge p \ge 2$이므로 [[ideals-of-quotient-ring-examples|몫환의 아이디얼의 예]]의 (1)의 (iii)에 의해 $p^k\mathbb{Z}$는 진아이디얼이다.

   [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (7)에 의해 $\mathbb{Z}$의 극대 아이디얼은 정확히 소수 $q$에 대한 $q\mathbb{Z}$이다. [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $p^k\mathbb{Z} \subseteq q\mathbb{Z}$인 것은 정확히 $p^k \in q\mathbb{Z}$, 곧 $q \mid p^k$일 때이다. 소수의 거듭제곱과 그 약수의 (3)에 의해 그때 $q = p^j$인 $0 \le j \le k$가 있고, $q$가 소수이므로 같은 항목의 (6)에 의해 $j = 1$, 곧 $q = p$이다. 거꾸로 같은 항목의 (2)에 의해 $p \mid p^k$이다. 따라서 $p^k\mathbb{Z}$를 포함하는 $\mathbb{Z}$의 극대 아이디얼은 $p\mathbb{Z}$ 하나뿐이다.

   1에 의해 $\mathbb{Z}/p^k\mathbb{Z}$의 극대 아이디얼은 정확히 하나이고, 1의 $\Phi$에 의해 그것은 $\pi_{p^k\mathbb{Z}}(p\mathbb{Z}) = \{pa + p^k\mathbb{Z} : a \in \mathbb{Z}\}$이다.

   문제 1의 $\mathbb{Z}/30\mathbb{Z}$에는 극대 아이디얼이 셋 있었다. $30$은 소수의 거듭제곱이 아니다.
:::

:::exercise[전사인 환 준동형과 역상의 몫환]
$R$, $R'$이 환이고 $\varphi : R \to R'$이 전사인 환 준동형이며 $J'$이 $R'$의 아이디얼이라 하자. $\varphi^{-1}(J')$이 $\operatorname{Ker} \varphi \subseteq \varphi^{-1}(J')$인 $R$의 아이디얼이고
$$R/\varphi^{-1}(J') \cong R'/J'$$
임을 보여라.
:::

:::solution
$\pi' : R' \to R'/J'$을 [[quotient-ring|몫환]]의 (5)의 표준 준동형이라 하고 $\chi = \pi' \circ \varphi : R \to R'/J'$이라 하자. [[ring-homomorphism|환 준동형]]의 (6)의 (i)에 의해 $\chi$는 환 준동형이고, $\varphi$와 $\pi'$이 전사이므로 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 (2)에 의해 $\chi$는 전사이다.

*핵.* $a \in R$에 대하여 $\chi(a) = \varphi(a) + J'$이고, 몫환의 (3)에 의해 이것이 $R'/J'$의 $0$인 $0 + J'$와 같은 것은 정확히 $\varphi(a) \in J'$, 곧 $a \in \varphi^{-1}(J')$일 때이다. 따라서 $\operatorname{Ker} \chi = \varphi^{-1}(J')$이다.

[[ideal|아이디얼]]의 (5)에 의해 $\varphi^{-1}(J')$은 $R$의 아이디얼이다. $a \in \operatorname{Ker} \varphi$이면 $\varphi(a) = 0 \in J'$이므로 $\operatorname{Ker} \varphi \subseteq \varphi^{-1}(J')$이다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)을 $\chi$에 쓰면 $R/\varphi^{-1}(J') \cong R'/J'$이다.
:::

:::exercise[ℤ[X]를 2와 X² + X + 1로 생성한 아이디얼로 나눈 몫환]
$f = X^2 + X + 1 \in \mathbb{Z}[X]$이고 $I = 2\mathbb{Z}[X] + f\mathbb{Z}[X]$라 하자. 몫환 $\mathbb{Z}[X]/I$가 체임을 보여라.
:::

:::solution
*줄이는 사상.* $\rho : \mathbb{Z} \to \mathbb{Z}_2$, $\rho(k) = [k]$의 계수 사상을 $\bar\rho : \mathbb{Z}[X] \to \mathbb{Z}_2[X]$, $\bar\rho(g) = g^{\rho}$로 쓰자. [[evaluation-homomorphism|대입 준동형]]의 (10)에 의해 $\bar\rho$는 전사인 환 준동형이고, $\bar\rho(g) = 0$인 것은 정확히 $2$가 $g$의 모든 계수를 나눌 때이다. 대입 준동형의 (3)에 의해 $\bar\rho$는 상수 다항식 $c$를 상수 다항식 $[c]$로, $X$를 $X$로 보내므로 $h = \bar\rho(f) = X^2 + X + [1]$이고, 읽는 약속으로 $h = X^2 + X + 1$로 쓴다. 또 $\bar\rho(2) = [2] = [0]$이다.

*$\mathbb{Z}_2[X]/h\mathbb{Z}_2[X]$는 체이다.* [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_2$는 체이다. [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 $\deg h = 2$이고, 대입 준동형의 (1)에 의해 $h([0]) = [1]$, $h([1]) = [1] + [1] + [1] = [3] = [1]$이므로 $h$는 $\mathbb{Z}_2$ 안에 근이 없다. [[irreducible-polynomial|기약 다항식]]의 (5)와 (1)에 의해 $h$는 정역 $\mathbb{Z}_2[X]$의 기약원이다. [[principal-ideal-domain|주 아이디얼 정역]]의 (2)에 의해 $\mathbb{Z}_2[X]$는 주 아이디얼 정역이고, 같은 항목의 (5)에 의해 $h\mathbb{Z}_2[X]$는 극대 아이디얼이며, [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (2)에 의해 $K = \mathbb{Z}_2[X]/h\mathbb{Z}_2[X]$는 체이다.

*$\bar\rho^{-1}(h\mathbb{Z}_2[X]) = I$.* $g = 2u + fv \in I$($u, v \in \mathbb{Z}[X]$)이면 $\bar\rho(g) = [0]\bar\rho(u) + h\bar\rho(v) = h\bar\rho(v) \in h\mathbb{Z}_2[X]$이다. 거꾸로 $\bar\rho(g) = hw$인 $w \in \mathbb{Z}_2[X]$가 있다고 하자. $\bar\rho$가 전사이므로 $w = \bar\rho(v)$인 $v \in \mathbb{Z}[X]$가 있고, $e = g - fv$로 두면 $\bar\rho(e) = hw - hw = 0$이다. 따라서 $2$가 $e$의 모든 계수를 나누고, 각 $n$에서 $\operatorname{coef}_n(e) = 2k_n$인 정수 $k_n$이 있다. $k_n$은 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 하나로 정해지고, $\operatorname{coef}_n(e) = 0$이면 $k_n = 0$이다. [[polynomial-ring|다항식환]]의 정의에 의해 $n$에서의 값이 $k_n$인 함수 $u$는 $\mathbb{Z}$ 위의 다항식이고, 다항식환의 (3)의 (iii)에 의해 모든 $n$에서 $\operatorname{coef}_n(2u) = 2k_n = \operatorname{coef}_n(e)$이므로 $e = 2u$이다. 따라서 $g = 2u + fv \in I$이다.

*동형.* 문제 3을 $\varphi = \bar\rho$, $J' = h\mathbb{Z}_2[X]$에 쓰면 $I$는 $\mathbb{Z}[X]$의 아이디얼이고, 환 동형사상 $\eta : \mathbb{Z}[X]/I \to K$가 있다.

*체.* [[polynomial-ring|다항식환]]의 (1)과 [[quotient-ring|몫환]]의 (4)의 (i)에 의해 $\mathbb{Z}[X]/I$는 가환환이다. 체 $K$에서 $0_K \ne 1_K$이므로 $K$는 서로 다른 두 원소를 갖고, $\eta$가 전단사이므로 $\mathbb{Z}[X]/I$도 서로 다른 두 원소를 갖는다. 몫환의 (4)의 (iii)에 의해 $\mathbb{Z}[X]/\mathbb{Z}[X]$는 원소가 하나뿐이므로 $I \ne \mathbb{Z}[X]$, 곧 $I$는 진아이디얼이다. 몫환의 (4)의 (ii)에 의해 $\mathbb{Z}[X]/I$는 단위원 $1 + I$를 갖는 가환환이고, [[ring-homomorphism|환 준동형]]의 (5)에 의해 전사인 $\eta$는 $\eta(1 + I) = 1_K$를 만족한다. $x \in \mathbb{Z}[X]/I$이고 $x \ne 0 + I$이면 $\eta(0 + I) = 0_K$이고 $\eta$가 단사이므로 $\eta(x) \ne 0_K$이며, $K$가 체이므로 $\eta(x)y = 1_K$인 $y \in K$가 있다. $\eta$가 전사이므로 $y = \eta(x')$인 $x'$이 있고, $\eta(xx') = \eta(x)\eta(x') = 1_K = \eta(1 + I)$이므로 $\eta$가 단사인 것에서 $xx' = 1 + I$이다. 가환이므로 $x'x = 1 + I$이기도 하다. 따라서 $\mathbb{Z}[X]/I$는 체이다.
:::

:::exercise[I를 품지 않는 아이디얼의 상]
[[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (3)은 $I \subseteq J$인 아이디얼 $J$에 대한 것이다. 환 $\mathbb{Z}$와 $I = 6\mathbb{Z}$에서 $\pi_I : \mathbb{Z} \to \mathbb{Z}/6\mathbb{Z}$를 표준 준동형이라 하자.

1. $\{0\}$은 $\mathbb{Z}$의 소 아이디얼이지만 $\pi_I(\{0\})$은 $\mathbb{Z}/6\mathbb{Z}$의 소 아이디얼이 아님을 보여라.
2. $4\mathbb{Z}$는 $\mathbb{Z}$의 소 아이디얼이 아니지만 $\pi_I(4\mathbb{Z})$는 $\mathbb{Z}/6\mathbb{Z}$의 소 아이디얼임을 보여라.

곧 $I \subseteq J$를 빼면 (3)의 두 방향이 모두 깨질 수 있다.
:::

:::solution
1. [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (7)의 (ii)에 의해 $\{0\}$은 $\mathbb{Z}$의 소 아이디얼이다. $\pi_I(\{0\}) = \{0 + I\}$이고, 이것은 [[ideal|아이디얼]]의 (3)에 의해 $\mathbb{Z}/6\mathbb{Z}$의 아이디얼이다. [[quotient-ring|몫환]]의 (2)에 의해
   $$(2 + I)(3 + I) = 6 + I$$
   이고 $6 \in I$이므로 몫환의 (3)에 의해 $6 + I = 0 + I$, 곧 곱은 $\{0 + I\}$에 든다. 그런데 $6k = 2$이거나 $6k = 3$인 정수 $k$는 없으므로($k \le 0$이면 $6k \le 0$, $k \ge 1$이면 $6k \ge 6$) $2, 3 \notin I$이고, 몫환의 (3)에 의해 $2 + I \ne 0 + I$, $3 + I \ne 0 + I$이다. 따라서 $\{0 + I\}$는 소 아이디얼이 아니다.

2. *$4\mathbb{Z}$는 소 아이디얼이 아니다.* $2 \cdot 2 = 4 \in 4\mathbb{Z}$이지만 $4k = 2$인 정수 $k$는 없으므로($k \le 0$이면 $4k \le 0$, $k \ge 1$이면 $4k \ge 4$) $2 \notin 4\mathbb{Z}$이다.

   *$\pi_I(4\mathbb{Z}) = \pi_I(2\mathbb{Z})$.* $4\mathbb{Z} \subseteq 2\mathbb{Z}$이므로 $\pi_I(4\mathbb{Z}) \subseteq \pi_I(2\mathbb{Z})$이다. 거꾸로 $2k \in 2\mathbb{Z}$이면 $2k - 4(-k) = 6k \in I$이므로 몫환의 (3)에 의해 $2k + I = 4(-k) + I \in \pi_I(4\mathbb{Z})$이다.

   *소 아이디얼이다.* $6 = 2 \cdot 3$이므로 $2$는 $6$의 양의 약수이고 [[prime-number|소수]]이다. [[ideals-of-quotient-ring-examples|몫환의 아이디얼의 예]]의 (1)의 (iii)에 의해 $\pi_I(2\mathbb{Z})$는 $\mathbb{Z}/6\mathbb{Z}$의 소 아이디얼이고, 따라서 $\pi_I(4\mathbb{Z})$도 그렇다.

   두 경우 모두 $J$가 $6\mathbb{Z}$를 포함하지 않는다($6 \notin 4\mathbb{Z}$이고 $6 \notin \{0\}$). $I \subseteq J$이면 [[correspondence-theorem-for-rings|환의 대응 정리]]의 (2)에 의해 $\pi_I^{-1}(\pi_I(J)) = J$인데, 여기서는 $\pi_I^{-1}(\pi_I(4\mathbb{Z})) = \pi_I^{-1}(\pi_I(2\mathbb{Z})) = 2\mathbb{Z} \ne 4\mathbb{Z}$이다.
:::
