---
written_by: Claude
status: reviewed
sources:
  - ref: chen-napkin
    loc: "Problems, alg-NT/dedekind.tex:724 — 문제 'p제곱이 법 p로 항등함수일 때'와 같은 발상(소 아이디얼을 법으로 하는 페르마의 소정리)"
added: 2026-12-23
---

:::exercise[판별식이 −31 인 삼차체에서 네 소수의 분해]
복소수 $\gamma$가 $g = X^3 + X + 1$을 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자.

1. $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$임을 보이고, $K$에서 분기하는 소수를 모두 구하여라.
2. $2$, $3$, $31$, $47$ 위의 소 아이디얼마다 분기 지수와 잔류 차수를 구하여라. 법 $47$에서는 $25$, $34$, $35$를 $g$에 넣어 보라.
3. 네 소수 가운데 $K$에서 완전히 갈라지는 것을 모두 구하여라.
:::

:::solution
**1.** $g(1) = 3$, $g(-1) = -1$이므로 $g$에는 유리수 근이 없고, $K$는 차수가 $3$인 수체이다. $\operatorname{disc}_K(1, \gamma, \gamma^2) = -4 - 27 = -31$이고 $31$은 제곱 인수가 없으므로, [[discriminant-and-index|판별식과 지표]]의 (3)에 의해 $1, \gamma, \gamma^2$은 정수 기저이고 $\Delta_K = -31$이다. [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (4)에 의해 분기하는 소수는 $31$뿐이다.

**2.** 1에 의해 모든 소수에서 [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]를 쓸 수 있다.

- $p = 2$: $g(0) = 1$, $g(1) = 3$은 홀수이므로 $g^{\rho}$에는 근이 없고, 차수가 $3$이므로 기약이다. $2$ 위의 소 아이디얼은 $\iota(2)\mathcal{O}_K$ 하나이고 $e = 1$, $f = 3$이다.
- $p = 3$: $\mathbb{Z}_3[X]$에서 $g^{\rho} = (X - 1)(X^2 + X + 2)$이다. 이차 인수의 $0$, $1$, $2$에서의 값은 $2$, $4$, $8$이고 $3$의 배수가 없으므로 기약이다. 소 아이디얼은 둘이고 $(e, f)$는 $(1, 1)$과 $(1, 2)$이다.
- $p = 31$: $(X - 14)^2 = X^2 - 28X + 196$은 법 $31$로 $X^2 + 3X + 10$이고, $(X - 3)(X^2 + 3X + 10) = X^3 + X - 30$은 법 $31$로 $g^{\rho}$이다. 따라서 $g^{\rho} = (X - 3)(X - 14)^2$이고, 소 아이디얼은 둘이며 $(e, f)$는 $(1, 1)$과 $(2, 1)$이다.
- $p = 47$:
  $$
  \begin{aligned}
  g(25) &= 15651 = 47 \cdot 333, \\
  g(34) &= 39339 = 47 \cdot 837, \\
  g(35) &= 42911 = 47 \cdot 913
  \end{aligned}
  $$
  이므로 $g^{\rho}$는 $\mathbb{Z}_{47}$에서 서로 다른 근을 셋 갖는다. 소 아이디얼은 셋이고 모두 $e = f = 1$이다.

**3.** 완전히 갈라지는 것은 소 아이디얼이 $3$개인 $47$뿐이다.
:::

:::exercise[X⁴ − X − 1 의 근을 붙인 체]
복소수 $\gamma$가 $g = X^4 - X - 1$을 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$라 하자. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $g$를 법 $2$로 줄여 $K$의 차수가 $4$임을 보여라.
2. $\gamma g'(\gamma) = 3\gamma + 4$임을 써서 $\operatorname{disc}_K(1, \gamma, \gamma^2, \gamma^3) = -283$임을 보이고, $\mathcal{O}_K = \iota(\mathbb{Z})[\gamma]$임을 보여라. $g'$은 $g$의 도함수이다.
3. $2$, $7$, $17$ 위의 소 아이디얼의 개수와 잔류 차수를 구하여라.
:::

:::solution
**1.** $\mathbb{Z}_2[X]$에서 $g^{\rho} = X^4 + X + 1$은 $0$과 $1$에서 값이 $1$이므로 일차 인수가 없다. 기약이 아니라면 이차 기약 다항식 둘의 곱인데, $\mathbb{Z}_2$ 위의 이차 기약 다항식은 $X^2 + X + 1$뿐이고 그 제곱은 $X^4 + X^2 + 1$이므로 $g^{\rho}$가 아니다. 따라서 $g^{\rho}$는 기약이고, [[gauss-lemma|가우스 보조정리]]의 (4)에 의해 $g$는 $\mathbb{Q}$ 위에서 기약이다. $K$의 차수는 $4$이다.

**2.** $g' = 4X^3 - 1$이고 $\gamma^4 = \gamma + 1$이므로 $\gamma g'(\gamma) = 4\gamma^4 - \gamma = 3\gamma + 4$이다. $\operatorname{Nm}_K(\gamma) = g(0) = -1$이다. $\gamma$의 매장의 값을 $r_1, \dots, r_4$라 하면
$$
\begin{aligned}
&\prod_{j=1}^{4} (3r_j + 4) \\
&\quad = 3^4 \prod_{j=1}^{4} \Bigl(-\frac{4}{3} - r_j\Bigr) \\
&\quad = 81\, g\Bigl(-\frac{4}{3}\Bigr) \\
&\quad = 256 + 108 - 81 = 283
\end{aligned}
$$
이므로 $\operatorname{Nm}_K(3\gamma + 4) = 283$이고 $\operatorname{Nm}_K(g'(\gamma)) = -283$이다. [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (3)에서 $n = 4$이면 부호는 $(-1)^6 = 1$이므로 판별식은 $-283$이다.

$p^2 \mid 283$인 소수 $p$가 있으면 $p^2 \le 283 < 17^2$이므로 $p$는 $2, 3, 5, 7, 11, 13$ 가운데 하나인데, $283$을 이들로 나눈 나머지는 $1, 1, 3, 3, 8, 10$이다. 따라서 $283$은 제곱 인수가 없는 수이고, [[discriminant-and-index|판별식과 지표]]의 (3)에 의해 $1, \gamma, \gamma^2, \gamma^3$은 정수 기저이다.

**3.** 모든 소수에서 [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]의 (2)와 (3)을 쓸 수 있다.

- $p = 2$: 1에서 $g^{\rho}$는 기약이므로 소 아이디얼은 하나이고 잔류 차수는 $4$이다.
- $p = 7$: $g(3) = 77$이므로 $[3]$은 근이고, $\mathbb{Z}_7[X]$에서
  $$
  \begin{aligned}
  g^{\rho} &= (X - 3) \\
  &\quad \cdot (X^3 + 3X^2 + 2X + 5)
  \end{aligned}
  $$
  이다. 삼차 인수의 $0, 1, \dots, 6$에서의 값은 법 $7$로 $5, 4, 1, 2, 6, 5, 5$이고 $0$이 없으므로 기약이다. 소 아이디얼은 둘이고 잔류 차수는 $1$과 $3$이다.
- $p = 17$: $g(-2) = 17$, $g(-5) = 629 = 17 \cdot 37$이고, $\mathbb{Z}_{17}[X]$에서
  $$
  \begin{aligned}
  g^{\rho} &= (X + 2)(X + 5) \\
  &\quad \cdot (X^2 + 10X + 5)
  \end{aligned}
  $$
  이다. 이차 인수는 $(X + 5)^2 - 20 = (X + 5)^2 - 3$이고, 법 $17$의 제곱 $0, 1, 4, 9, 16, 8, 2, 15, 13$에 $3$이 없으므로 기약이다. 소 아이디얼은 셋이고 잔류 차수는 $1$, $1$, $2$이다.
:::

:::exercise[정수환에서 ℤ_p 로 가는 환 준동형]
$K$가 차수가 $n$인 수체이고 $p$가 소수라 하자. $1$을 $[1]$로 보내는 환 준동형 $\mathcal{O}_K \to \mathbb{Z}_p$ 전체의 집합을 $H_p$라 한다.

1. $\varphi \in H_p$에 $\operatorname{Ker} \varphi$를 대응시키는 함수는, $H_p$에서 아래의 소수가 $p$이고 잔류 차수가 $1$인 소 아이디얼 전체의 집합으로 가는 전단사임을 보여라.
2. $|H_p| \le n$이고, 등호가 성립하는 것은 정확히 $p$가 $K$에서 완전히 갈라질 때임을 보여라.
3. $\gamma$가 $X^3 + 2X - 2$를 옮긴 다항식의 근이고 $K = \iota(\mathbb{Q})(\gamma)$이면 $1, \gamma, \gamma^2$은 정수 기저이다. $p = 2, 3, 5$일 때 $H_p$의 원소를 모두 구하여라.
:::

:::solution
**1.** $\varphi \in H_p$이면 모든 정수 $m$에서 $\varphi(\iota(m)) = [m]$이므로 $\varphi$는 전사이다. $P = \operatorname{Ker} \varphi$라 하면 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]에 의해 $\mathcal{O}_K/P$는 원소가 $p$개인 체 $\mathbb{Z}_p$와 동형이다. 따라서 $P$는 소 아이디얼이고 $\iota(p) \in P$이며 $f_P = 1$이다.

(단사) $\operatorname{Ker} \varphi = \operatorname{Ker} \psi = P$라 하자. [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 (2)에 의해 $x \in \mathcal{O}_K$마다 $x - \iota(m) \in P$인 정수 $m$이 있고, $\varphi(x) = [m] = \psi(x)$이다.

(전사) $P$가 아래의 소수가 $p$이고 $f_P = 1$인 소 아이디얼이라 하자. [[order-of-a-finite-field|유한체의 원소 개수]]의 (2)의 (i)에 의해 $[1]$을 $1 + P$로 보내는 단사인 환 준동형 $\eta : \mathbb{Z}_p \to \mathcal{O}_K/P$가 있고, 두 집합의 원소가 모두 $p$개이므로 $\eta$는 전단사이다. $x$를 $\eta^{-1}(x + P)$로 보내는 함수는 $H_p$에 속하고 그 핵은 $P$이다.

**2.** $p$ 위의 소 아이디얼을 겹치지 않게 늘어놓은 열을 $P_1, \dots, P_g$라 하자. 1에 의해 $|H_p|$는 $f_{P_i} = 1$인 $i$의 개수이므로 $g$ 이하이고, 수체의 정수환에서 소수의 분해의 (4)에 의해 $g \le n$이다. $|H_p| = n$이면 $g = n$이므로 $p$는 완전히 갈라진다. 거꾸로 완전히 갈라지면 (5)의 (ii)에 의해 $g = n$이고 모든 $f_{P_i}$가 $1$이므로 $|H_p| = n$이다.

**3.** $\varphi \in H_p$이면 $\varphi(\gamma)$는 $\mathbb{Z}_p$에서 $g = X^3 + 2X - 2$를 줄인 다항식의 근이고, $1, \gamma, \gamma^2$이 정수 기저이므로 $\varphi$는 $\varphi(\gamma)$로 정해진다. 거꾸로 근 $[r]$마다, [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]의 (4)의 (iv)에 의해 $\gamma - \iota(r)$을 품고 잔류 차수가 $1$인 소 아이디얼이 있으므로 1에서 $\varphi(\gamma) = [r]$인 $\varphi$를 얻는다. 정수 $a$, $b$, $c$에 대하여 $x = \iota(a) + \iota(b)\gamma + \iota(c)\gamma^2$이라 하자.

- $p = 2$: $g^{\rho} = X^3$이고 근은 $[0]$뿐이다. $H_2$의 원소는 $x$를 $[a]$로 보내는 함수 하나이다.
- $p = 3$: $g(0) = -2$, $g(1) = 1$, $g(2) = 10$이 모두 $3$의 배수가 아니므로 $H_3 = \emptyset$이다.
- $p = 5$: $g(0), \dots, g(4)$는 $-2, 1, 10, 31, 70$이므로 근은 $[2]$와 $[4]$이다. $H_5$의 원소는 $x$를 $[a + 2b + 4c]$로 보내는 함수와 $[a + 4b + c]$로 보내는 함수 둘이다.
:::

:::exercise[p제곱이 법 p로 항등함수일 때]
$K$가 수체이고 $p$가 소수라 하자.

1. $P$가 $p$ 위의 소 아이디얼, 곧 아래의 소수가 $p$인 $\{0\}$이 아닌 소 아이디얼이라 하자. 모든 $x \in \mathcal{O}_K$에서 $x^p - x \in P$인 것은 정확히 $f_P = 1$일 때임을 보여라.
2. $p$가 $K$에서 완전히 갈라지는 것은 정확히 모든 $x \in \mathcal{O}_K$에서 $x^p - x \in \iota(p)\mathcal{O}_K$일 때임을 보여라.
3. $K = \iota(\mathbb{Q})(\sqrt{7})$에서 $p = 3$과 $p = 7$일 때 2의 조건이 성립하는지, $x = \sqrt{7}$을 넣어 보고 소수의 분해와 견주어라.
:::

:::solution
**1.** $k = \mathcal{O}_K/P$는 원소가 $p^{f_P}$개인 체이다. 조건은 $k$의 모든 원소가 $X^p - X$의 근이라는 것이다. $f_P = 1$이면 $|k| = p$이므로 [[order-of-a-finite-field|유한체의 원소 개수]]의 (6)에 의해 성립한다. 거꾸로 조건이 성립하면, 체에서 $X^p - X$의 근은 많아야 $p$개이므로 $p^{f_P} \le p$이고 $f_P = 1$이다.

**2.** $p$가 완전히 갈라진다고 하고 $p$ 위의 소 아이디얼을 $P_1, \dots, P_n$이라 하자. 모든 $f_{P_i}$가 $1$이므로 1에 의해 $x^p - x$는 모든 $P_i$에 속한다. $p$는 분기하지 않으므로 [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (3)의 (i)에 의해, 모든 $P_i$에 속하는 원소는 $\iota(p)\mathcal{O}_K$에 속한다.

거꾸로 모든 $x$에서 $x^p - x \in \iota(p)\mathcal{O}_K$라 하자. $\iota(p)\mathcal{O}_K$는 $p$ 위의 모든 소 아이디얼 $P$에 포함되므로 1에 의해 모든 $f_P$가 $1$이다. $x^m \in \iota(p)\mathcal{O}_K$인 자연수 $m$이 있는 $x$를 잡자. $x$와 $x^p$이 $\iota(p)\mathcal{O}_K$를 법으로 합동이므로 모든 자연수 $k$에서 $x$와 $x^{p^k}$도 그렇다. $p^k \ge m$인 $k$를 잡으면 $x^{p^k} \in \iota(p)\mathcal{O}_K$이므로 $x \in \iota(p)\mathcal{O}_K$이다. 같은 (3)의 (i)에 의해 $p$는 분기하지 않는다. 모든 $e_P$와 $f_P$가 $1$이므로 [[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 (5)의 (ii)에 의해 $p$는 완전히 갈라진다.

**3.** $7 \equiv 3 \pmod 4$이므로 $1, \sqrt{7}$은 정수 기저이고 $\Delta_K = 28$이다.

$p = 3$이면 $\sqrt{7}^{\,3} - \sqrt{7} = \iota(6)\sqrt{7} \in \iota(3)\mathcal{O}_K$이다. 정수 $a$, $b$에 대하여 $x = \iota(a) + \iota(b)\sqrt{7}$이면 $\mathcal{O}_K/\iota(3)\mathcal{O}_K$에서 세제곱은 덧셈을 지키고([[frobenius-map|프로베니우스 사상]]의 (1)) $a^3 \equiv a$, $b^3 \equiv b \pmod 3$이므로 $x^3 - x \in \iota(3)\mathcal{O}_K$이다. 조건이 성립한다. 실제로 $\mathbb{Z}_3[X]$에서 $X^2 - 7 = (X - 1)(X + 1)$이므로 $3$은 완전히 갈라진다.

$p = 7$이면 $\sqrt{7}^{\,7} - \sqrt{7} = \iota(342)\sqrt{7}$이고 $7 \nmid 342$이므로 조건이 성립하지 않는다. $7$은 $28$을 나누므로 분기하고, 따라서 완전히 갈라지지 않는다.
:::

:::exercise[pO_K 가 소 아이디얼의 n제곱일 때의 판별식]
$K$가 차수가 $n$인 수체이고 $p$가 소수이며 $\iota(p)\mathcal{O}_K = P^n$인 소 아이디얼 $P$가 있다고 하자.

1. $x \in P$이면 $p \mid \operatorname{Tr}_K(x)$임을 보여라.
2. $w_2, \dots, w_n \in P$인 $K$의 정수 기저 $w_1, w_2, \dots, w_n$이 있음을 보여라.
3. $p^{n-1} \mid \Delta_K$임을 보여라.
4. $\Delta_K = -140$인 차수 $3$인 수체 $K$에서 $5$와 $7$ 위의 소 아이디얼의 개수와 분기 지수를 구하여라.
:::

:::solution
[[primes-above-a-rational-prime|수체의 정수환에서 소수의 분해]]의 (4)에 의해 $n f_P = n$이므로 $f_P = 1$이다.

**1.** $x \in P$이면 $x^n \in P^n = \iota(p)\mathcal{O}_K$이다. 환 $B = \mathcal{O}_K/\iota(p)\mathcal{O}_K$에서 $x$의 류를 곱하는 사상을 $n$번 합성하면 영사상이므로 [[ramified-primes-and-discriminant|분기하는 소수와 판별식]]의 (1)에 의해 그 대각합은 $0$이고, (2)에 의해 이 대각합은 $[\operatorname{Tr}_K(x)]$이다.

**2.** 정수 기저 $v_1, \dots, v_n$을 잡는다. 모두 $P$에 속하면 $P = \mathcal{O}_K$가 되므로 $P$에 속하지 않는 것이 있고, 순서를 바꾸어 $v_1 \notin P$라 해도 된다. $f_P = 1$이므로 $\mathcal{O}_K/P$는 원소가 $p$개인 체이고 그 원소는 모두 정수의 류이다. $k \ge 2$마다, $\mathcal{O}_K/P$에서 $v_k$의 류에 $v_1$의 류의 역원을 곱한 것은 어떤 정수 $c_k$의 류이므로
$$
w_k = v_k - \iota(c_k)v_1 \in P
$$
이다. $w_1 = v_1$로 두자. $v_k = w_k + \iota(c_k)w_1$이므로 $w_1, \dots, w_n$도 $\mathcal{O}_K$의 모든 원소를 정수 계수 일차결합으로 나타내고, 바꿈 행렬은 대각성분이 $1$인 삼각행렬이어서 판별식이 같다. [[discriminant-of-a-number-field|수체의 판별식]]의 (1)의 (ii)에 의해 $w_1, \dots, w_n$은 정수 기저이다.

**3.** $\Delta_K$는 $(j, k)$ 성분이 $\operatorname{Tr}_K(w_j w_k)$인 행렬의 행렬식이다. $j \ge 2$이면 모든 $k$에서 $w_j w_k \in P$이므로 1에 의해 $j$번째 행의 성분은 모두 $p$의 배수이다. 이런 행이 $n - 1$개이므로 행마다 $p$를 묶어 내면 $\Delta_K$는 $p^{n-1}$과 정수의 곱이다.

**4.** $5$와 $7$은 $140$을 나누므로 분기하는 소수와 판별식의 (4)에 의해 $K$에서 분기한다. $5^2 \nmid 140$, $7^2 \nmid 140$이므로 3에 의해 어느 쪽도 소 아이디얼의 세제곱 꼴이 아니다. [[factorization-of-primes-examples|삼차체에서 소수를 분해한 예]]의 (1)에서 남는 분기하는 꼴은 (라)이다. 따라서 $5$와 $7$ 위의 소 아이디얼은 각각 둘이고 분기 지수는 $1$과 $2$이며 잔류 차수는 모두 $1$이다.
:::

:::exercise[10의 세제곱근을 붙인 체에서 3의 분해]
$\gamma = \iota(\sqrt[3]{10})$이고 $K = \iota(\mathbb{Q})(\gamma)$, $\beta = \iota\bigl(\frac{1}{3}\bigr)(1 + \gamma + \gamma^2)$이라 하자. 정수를 복소수 자리에 쓴 것은 $\iota$로 옮긴 수이다.

1. $(\gamma - 1)\beta = 3$임을 보이고, 이것을 써서 $\beta$가 $h = X^3 - X^2 - 3X - 3$을 옮긴 다항식의 근임을 보여라.
2. $3 \nmid [\mathcal{O}_K : \iota(\mathbb{Z})[\beta]]$임을 보이고 $3$을 분해하여라.
3. $\mathbb{Z}_3[X]$에서 $X^3 - 10 = (X - 1)^3$이다. $J = \iota(3)\mathcal{O}_K + (\gamma - 1)\mathcal{O}_K$의 노름을 구하고, $\gamma$와 $p = 3$에 [[dedekind-factorization-theorem|최소다항식으로 소수를 분해하기 (데데킨트)]]를 쓰면 무엇이 틀리는지 말하여라.
:::

:::solution
**1.** $(\gamma - 1)(\gamma^2 + \gamma + 1) = \gamma^3 - 1 = 9$이므로 $(\gamma - 1)\beta = 3$이다. 따라서 $\gamma\beta = \beta + 3$이고, 양쪽을 세제곱하면 $10\beta^3 = (\beta + 3)^3$이다. 전개해 정리하면
$$
9\beta^3 - 9\beta^2 - 27\beta - 27 = 0
$$
이고, $9$로 나누면 $\beta^3 - \beta^2 - 3\beta - 3 = 0$이다.

**2.** $K$의 차수는 $3$이고($X^3 - 10$은 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (1)에 의해 기약이다) $\beta$는 $1, \gamma, \gamma^2$으로 쓴 꼴에서 $\iota(\mathbb{Q})$에 속하지 않으므로 $\beta$의 차수는 $3$이다. 따라서 $\beta$는 $\mathcal{O}_K$에 속하는 원시원이고 $h^{\iota}$는 그 최소다항식이다. [[discriminant-of-a-power-basis|거듭제곱 기저의 판별식]]의 (5)의 (iii)과 [[discriminant-of-a-cubic|삼차식의 판별식]]의 정의에 의해
$$
\begin{aligned}
&\operatorname{disc}_K(1, \beta, \beta^2) \\
&\quad = 9 + 108 - 12 - 162 - 243 \\
&\quad = -300
\end{aligned}
$$
이다. $9 \nmid 300$이므로 최소다항식으로 소수를 분해하기의 (5)에 의해 $3$은 $\beta$에 대한 가정을 만족한다. $\mathbb{Z}_3[X]$에서 $h^{\rho} = X^3 - X^2 = X^2(X - 1)$이므로
$$
\begin{aligned}
&\iota(3)\mathcal{O}_K = P^2 Q, \\
&P = \iota(3)\mathcal{O}_K + \beta\mathcal{O}_K, \\
&Q = \iota(3)\mathcal{O}_K + (\beta - 1)\mathcal{O}_K
\end{aligned}
$$
이고 $P \ne Q$이며 두 노름은 모두 $3$이다.

**3.** $3 = (\gamma - 1)\beta \in (\gamma - 1)\mathcal{O}_K$이므로 $J = (\gamma - 1)\mathcal{O}_K$이다. $\operatorname{Nm}_K(1 - \gamma) = 1 - 10 = -9$이므로 $J$의 노름은 $9$이다. 한편 $\operatorname{Nm}_K(\beta) = 3$이므로 $\beta\mathcal{O}_K$의 노름은 $3$이고, $\beta \in P$이므로 $P = \beta\mathcal{O}_K$이다. $J \cdot P = \iota(3)\mathcal{O}_K = P^2Q$에서 $J = PQ$를 얻는다.

정리를 $\gamma$에 그대로 쓰면 $J$가 노름이 $3$인 소 아이디얼이고 $\iota(3)\mathcal{O}_K = J^3$이라고 하게 된다. 실제로 $J$는 노름이 $9$이고 소 아이디얼이 아니며, $3$ 위의 소 아이디얼은 하나가 아니라 둘이다. 정리의 가정이 깨졌기 때문이다. $\iota(3)\beta = 1 + \gamma + \gamma^2$이고 $\beta \in \mathcal{O}_K$이므로 [[discriminant-and-index|판별식과 지표]]의 (4)에 의해 $3 \mid [\mathcal{O}_K : \iota(\mathbb{Z})[\gamma]]$이다.
:::
