---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "2.4절 Exercises, 연습문제 27 (p.26)과 부록 B 의 힌트 (p.320) — 문제 '최대공약원이 1이면 곱을 나누는 원소는 다른 인수를 나눈다'와 같은 발상(ar + bs = 1 에 c 를 곱한다. 출처는 정수)"
  - ref: judson-abstract-algebra
    loc: "2.4절 Exercises, 연습문제 23–24 (pp.25–26) — 문제 '최대공약원으로 나눈 몫과 공배원'의 2와 같은 발상(최소공배수 m 과 dm = |ab|. 출처는 정수)"
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Theorem 18.15 의 증명 (p.230) — 문제 '주 아이디얼 정역에서 나누어 내려가는 열'과 같은 발상(약수의 열을 아이디얼의 오름차순 열로 바꾸고 Lemma 18.14 로 멈추게 한다)"
added: 2026-12-03
---

:::exercise[ℤ에서 45의 기약원 분해 세기]
환 $\mathbb{Z}$에서 $45$의 기약원 분해는 모두 몇 개인가? 그 가운데 모든 항이 양수인 것은 몇 개인가? 여기서 기약원 분해는 열이므로 항의 순서가 다르면 다른 분해로 센다.
:::

:::solution
[[factorization-into-irreducibles|기약원 분해]]의 용어를 쓴다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii)에 의해 $3$과 $5$는 소수이므로 $\mathbb{Z}$의 기약원이고, 같은 이유로 $-3$, $-5$도 기약원이다($-(-3) = 3$, $-(-5) = 5$가 소수이다). $45 = 3 \cdot 3 \cdot 5$이므로 길이 $3$인 열 $p = (3, 3, 5)$는 $45$의 기약원 분해이다.

**모든 분해는 어떤 꼴인가.** [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (4)에 의해 $\mathbb{Z}$는 [[unique-factorization-domain|유일 인수분해 정역]]이므로, 그 정의의 (ii)에 의해 $45$의 모든 기약원 분해 $q$는 $p$와 본질적으로 같다. 곧 $q$의 길이는 $3$이고, 모든 $k \in \{1, 2, 3\}$에서 $p_k$와 $q_{\sigma(k)}$가 연관원인 전단사 $\sigma : \{1, 2, 3\} \to \{1, 2, 3\}$가 있다. 정역의 나누어떨어짐과 기약원의 (9)의 (ii)에 의해 $q_{\sigma(1)}$, $q_{\sigma(2)}$는 $3$이나 $-3$이고 $q_{\sigma(3)}$은 $5$나 $-5$이다. $\sigma$가 전단사이므로 $\sigma(1)$, $\sigma(2)$, $\sigma(3)$은 $1$, $2$, $3$을 한 번씩 가리킨다. 따라서 $q$는 다음 꼴이다: 세 자리 가운데 한 자리(그 자리는 $\sigma(3)$)의 항은 $\pm 5$이고, 나머지 두 자리의 항은 $\pm 3$이다.

**그런 열 가운데 곱이 45인 것.** 거꾸로 이 꼴의 열은 모든 항이 기약원이므로 기약원의 열이다. 그 항을 $\varepsilon_1 a_1$, $\varepsilon_2 a_2$, $\varepsilon_3 a_3$($\varepsilon_k \in \{1, -1\}$, $a_k \in \{3, 5\}$)로 쓰면 곱은 $(\varepsilon_1 \varepsilon_2 \varepsilon_3)(a_1 a_2 a_3) = (\varepsilon_1 \varepsilon_2 \varepsilon_3) \cdot 45$이다. $\varepsilon_1 \varepsilon_2 \varepsilon_3$은 $1$이나 $-1$이고 $45 \ne -45$이므로, 이 열이 $45$의 기약원 분해인 것은 정확히 $\varepsilon_1 \varepsilon_2 \varepsilon_3 = 1$, 곧 음의 항이 없거나 정확히 두 개일 때이다.

**세기.** $\pm 5$가 놓일 자리는 $3$가지이다. 부호의 배치 $(\varepsilon_1, \varepsilon_2, \varepsilon_3)$ 가운데 곱이 $1$인 것은 $(1, 1, 1)$과, $-1$이 두 자리에 있는 $(-1, -1, 1)$, $(-1, 1, -1)$, $(1, -1, -1)$의 $4$가지이다. 자리와 부호의 배치가 다르면 열이 다르므로, $45$의 기약원 분해는 $3 \cdot 4 = 12$개이다. 모든 항이 양수인 것은 부호가 $(1, 1, 1)$인 것, 곧 $(5, 3, 3)$, $(3, 5, 3)$, $(3, 3, 5)$의 $3$개이다.
:::

:::exercise[길이가 같은 약수는 연관원이다]
$D$가 유일 인수분해 정역이고 $a, b \in D$가 $0$이 아니라 하자. $a \mid b$이면 $a$의 길이는 $b$의 길이 이하이고, 두 길이가 같은 것은 정확히 $a$와 $b$가 연관원일 때임을 보여라.
:::

:::solution
길이는 [[unique-factorization-domain|유일 인수분해 정역]]의 (2)의 것이고, $\ell(x)$로 줄여 쓴다. $a \mid b$이므로 $b = ac$인 $c \in D$가 있다. $b \ne 0$이므로 $c \ne 0$이다([[ring-basic-properties|환의 기본 성질]]의 (1)에 의해 $c = 0$이면 $b = a0 = 0$이다). 유일 인수분해 정역의 (2)의 (iii)에 의해 $\ell(b) = \ell(a) + \ell(c)$이고 $\ell(c) \ge 0$이므로 $\ell(a) \le \ell(b)$이다.

$\ell(a) = \ell(b)$이면 $\ell(c) = 0$이므로 (2)의 (i)에 의해 $c$는 가역원이고, $b = ca$이므로 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 정의에 의해 $b$와 $a$는 연관원이다. 그 항목의 (2)에 의해 연관원은 동치관계이므로 $a$와 $b$도 연관원이다. 거꾸로 $a$와 $b$가 연관원이면 (2)의 (ii)에 의해 $\ell(a) = \ell(b)$이다.
:::

:::exercise[최대공약원이 1이면 곱을 나누는 원소는 다른 인수를 나눈다]
$D$가 주 아이디얼 정역이고 $a, b, c \in D$라 하자. $1$이 $a$와 $b$의 최대공약원이고 $a \mid bc$이면 $a \mid c$임을 보여라.
:::

:::solution
나누어떨어짐은 [[polynomial-ring|다항식환]]의 (6)의 것이다. [[greatest-common-divisor-in-a-pid|주 아이디얼 정역의 최대공약원]]의 (3)의 (ii)에 의해 $1 = ax + by$인 $x, y \in D$가 있다. 양변에 $c$를 곱하면
$$
c = a(xc) + (bc)y
$$
이다(교환법칙과 결합법칙). 다항식환의 (6)의 (i)과 (iii)에 의해 $a \mid a(xc)$이고, $a \mid bc$이므로 (iii)에 의해 $a \mid (bc)y$이다. 다시 (iii)에 의해 $a$는 두 항의 합 $c$를 나눈다.
:::

:::exercise[최대공약원으로 나눈 몫과 공배원]
$D$가 주 아이디얼 정역이고 $a, b \in D$가 둘 다 $0$은 아니라 하자. $d$가 $a$와 $b$의 최대공약원이고 $a = da'$, $b = db'$이라 하자.

1. $d \ne 0$이고, $1$이 $a'$과 $b'$의 최대공약원임을 보여라.
2. $c \in D$에서 $a \mid c$이고 $b \mid c$이면 $ab' \mid c$임을 보여라.
:::

:::solution
1. $d = 0$이면 $a = 0a' = 0$, $b = 0b' = 0$이 되어([[ring-basic-properties|환의 기본 성질]]의 (1)) 가정에 어긋나므로 $d \ne 0$이다. [[greatest-common-divisor-in-a-pid|주 아이디얼 정역의 최대공약원]]의 (3)의 (ii)에 의해 $d = ax + by$인 $x, y \in D$가 있다. 그러면
   $$
   \begin{aligned}
   d \cdot 1 = d &= (da')x + (db')y \\
   &= d\,(a'x + b'y)
   \end{aligned}
   $$
   이고, $d \ne 0$이므로 [[integral-domain|정역]]의 (1)의 소거법칙에 의해 $1 = a'x + b'y$이다.

   따라서 $1 \in a'D + b'D$이다. [[ideal|아이디얼]]의 (6)의 (i)과 (8)의 (ii)에 의해 $a'D + b'D$는 $D$의 아이디얼이므로, 아이디얼의 (4)에 의해 $a'D + b'D = D = 1D$이다. 최대공약원의 (3)의 (i)에 의해 $1$은 $a'$과 $b'$의 최대공약원이다.

2. $a \mid c$이므로 $c = au = da'u$인 $u \in D$가 있다. $b \mid c$이므로 $c = bv = db'v$인 $v \in D$가 있다. $d\,(a'u) = d\,(b'v)$이고 $d \ne 0$이므로 소거법칙에 의해 $a'u = b'v$, 곧 $b' \mid a'u$이다.

   1에 의해 $1$은 $a'$과 $b'$의 최대공약원이고, 최대공약원의 정의는 두 원소의 순서에 상관없으므로 $1$은 $b'$과 $a'$의 최대공약원이기도 하다. [[principal-ideal-domain|주 아이디얼 정역]]인 $D$에서 문제 3을 $b'$, $a'$, $u$에 쓰면 $b' \mid u$이다. $u = b'w$인 $w \in D$를 잡으면 $c = au = a b' w$이므로 $ab' \mid c$이다.
:::

:::exercise[주 아이디얼 정역에서 나누어 내려가는 열]
$D$가 주 아이디얼 정역이고, 자연수 $n$마다 $a_n \in D$가 정해져 있으며 모든 자연수 $n$에서 $a_{n+1} \mid a_n$이라 하자.

1. 자연수 $N$이 있어 $n \ge N$인 모든 자연수 $n$에서 $a_n$과 $a_N$이 연관원임을 보여라.
2. 모든 자연수 $n$에서 $a_{n+1} \mid a_n$이고 $a_{n+1}$과 $a_n$이 연관원이 아닌 $D$의 원소의 열 $a_1, a_2, \dots$는 없음을 보여라.
:::

:::solution
1. $I_n = a_n D$로 두자. [[ideal|아이디얼]]의 (6)의 (i)에 의해 $I_n$은 $D$의 아이디얼이고, $a_{n+1} \mid a_n$이므로 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (1)에 의해 $a_n D \subseteq a_{n+1} D$, 곧 $I_n \subseteq I_{n+1}$이다. [[factorization-in-principal-ideal-domains|주 아이디얼 정역의 인수분해]]의 (3)에 의해 자연수 $N$이 있어 $n \ge N$인 모든 $n$에서 $a_n D = a_N D$이다. $D$는 정역이므로 정역의 나누어떨어짐과 기약원의 (2)에 의해 $a_n$과 $a_N$은 연관원이다.

2. 그런 열이 있다고 하자. 1의 $N$에 대하여 $a_{N+1}$과 $a_N$은 연관원이다($N + 1 \ge N$). 이것은 $a_{N+1}$과 $a_N$이 연관원이 아니라는 가정에 어긋난다.
:::

:::exercise[최대공약원이 없는 두 원소]
$F$가 체이고 $D = \{f \in F[X] : \operatorname{coef}_1(f) = 0\}$이 [[irreducible-not-prime-example|소원이 아닌 기약원]]의 정역이라 하자.

1. $F[X]$에서 $g, h \ne 0$이고 $gh = c'X^m$($c' \in F$, $c' \ne 0$, $m \ge 0$)이면 $g = aX^i$, $h = bX^j$인 $0$이 아닌 $a, b \in F$와 $i + j = m$인 $0$ 이상의 정수 $i$, $j$가 있음을 보여라.
2. $c, c' \in F$가 $0$이 아니고 $k$, $m$이 $1$이 아닌 $0$ 이상의 정수이면, $D$에서 $cX^k \mid c'X^m$인 것은 정확히 $k \le m$이고 $m - k \ne 1$일 때임을 보여라.
3. $D$에서 $X^5$와 $X^6$의 최대공약원은 없음을 보여라.
:::

:::solution
다항식환 $F[X]$, 계수, 읽는 약속은 [[polynomial-ring|다항식환]]의 것이고, 차수는 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. 소원이 아닌 기약원의 (1)에 의해 $D$는 $1 \in D$인 $F[X]$의 부분환인 정역이고, $F$의 원소의 상수 다항식과 $k \ne 1$인 $X^k$는 $D$에 속한다. 체는 정역이다([[field|가역원과 체]]의 (3)).

1. $g \ne 0$이므로 $\{n : \operatorname{coef}_n(g) \ne 0\}$은 $0$ 이상의 정수로 이루어진 공집합이 아닌 집합이고, [[well-ordering-principle|정렬 원리]]에 의해 최소 원소 $i$가 있다. 같은 식으로 $h$에 대한 최소 원소 $j$를 잡는다. 곱의 계수의 정의에 의해
   $$
   \begin{aligned}
   &\operatorname{coef}_{i+j}(gh) \\
   &\quad = \sum_{k=0}^{i+j} \operatorname{coef}_k(g)\operatorname{coef}_{i+j-k}(h)
   \end{aligned}
   $$
   이고, $k < i$인 항은 $\operatorname{coef}_k(g) = 0$이어서, $k > i$인 항은 $i + j - k < j$이어서 $0$이다. 따라서 이 계수는 $\operatorname{coef}_i(g)\operatorname{coef}_j(h)$이고, $F$가 정역이므로 $0$이 아니다. 한편 $gh = c'X^m$의 계수는 다항식환의 (3)의 (iii)과 (4)의 (iii)에 의해 $m$차에서만 $0$이 아니므로 $i + j = m$이다.

   차수의 (6)에 의해 $\deg g + \deg h = \deg(gh)$이고, 차수의 (1)에 의해 $\deg(c'X^m) = m$이다. 또 $\operatorname{coef}_i(g) \ne 0$이므로 차수의 (1)에 의해 $i \le \deg g$이고, 같은 이유로 $j \le \deg h$이다. $i + j = m = \deg g + \deg h$이므로 $i = \deg g$, $j = \deg h$이다. 그러면 $g$의 $n$차 계수는 $n < i$이면 $i$의 최소성에 의해, $n > i$이면 차수의 (1)에 의해 $0$이므로, 차수의 (1)에 의해 $g = \operatorname{coef}_i(g)\, X^i$이다. $a = \operatorname{coef}_i(g)$로 두면 $g = aX^i$이고, 같은 식으로 $h = bX^j$($b = \operatorname{coef}_j(h) \ne 0$)이다.

2. ($\Leftarrow$) $k \le m$이고 $m - k \ne 1$이면 $e = (c'c^{-1})X^{m-k}$는 $D$의 두 원소의 곱이므로 $D$에 속하고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (ii)에 의해 $cX^k e = c'X^m$이다. 따라서 $D$에서 $cX^k \mid c'X^m$이다.

   ($\Rightarrow$) $e \in D$이고 $cX^k e = c'X^m$이라 하자. $c'X^m \ne 0$이므로 $e \ne 0$이고, 1을 $g = cX^k$, $h = e$에 쓰면 $e = bX^j$($b \ne 0$)이다. 이때 $g$의 계수가 $0$이 아닌 가장 작은 차수는 $k$이므로 1의 증명에 의해 $k + j = m$이다. 따라서 $k \le m$이다. $e \in D$이므로 $\operatorname{coef}_1(e) = 0$인데 $\operatorname{coef}_j(e) = b \ne 0$이므로 $j \ne 1$, 곧 $m - k \ne 1$이다.

3. **공약원.** $g \in D$가 $D$에서 $X^5$를 나누면 $gh = X^5$인 $h \in D$가 있고, 1에 의해 $g = aX^i$($a \ne 0$)이다. $g \in D$이므로 $\operatorname{coef}_1(g) = 0$이고, $\operatorname{coef}_i(g) = a \ne 0$이므로 $i \ne 1$이다. 따라서 $X^5$와 $X^6$의 공약원은 $aX^i$($a \ne 0$, $i \ne 1$) 꼴이고, 2에 의해 그런 원소가 공약원인 것은 정확히 $i \le 5$, $5 - i \ne 1$, $i \le 6$, $6 - i \ne 1$일 때, 곧 $i \in \{0, 2, 3\}$일 때이다. 특히 $X^2$과 $X^3$은 공약원이다.

   **최대공약원이 없다.** $d$가 최대공약원이라 하자. $d$는 공약원이므로 $d = aX^i$, $i \in \{0, 2, 3\}$이다. 공약원 $X^2$이 $d$를 나누므로 2에 의해 $2 \le i$이고 $i - 2 \ne 1$이어서 $i = 2$이다. 공약원 $X^3$도 $d$를 나누므로 2에 의해 $3 \le i$이다. $i = 2$와 $3 \le i$는 함께 성립할 수 없으므로 모순이다. 따라서 $X^5$와 $X^6$의 최대공약원은 없다.
:::
