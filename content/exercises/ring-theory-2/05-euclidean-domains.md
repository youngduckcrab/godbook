---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "17.5절 Exercises, 연습문제 4 (c) (p.220) — 문제 '법 5의 정수 위의 두 삼차 다항식의 최대공약원'과 같은 종류(ℤ₅[x] 의 두 삼차 다항식의 최대공약원 d(x) 와 a(x)p(x) + b(x)q(x) = d(x) 인 a(x), b(x) 를 구하기. 출처는 p(x) = x³ + x² − 4x + 4, q(x) = x³ + 3x − 2)"
added: 2026-12-03
---

:::exercise[법 5의 정수 위의 두 삼차 다항식의 최대공약원]
$\mathbb{Z}_5[X]$에서
$$
\begin{aligned}
f &= X^3 + X^2 + [2]X + [2], \\
g &= X^3 + [2]X^2 + [2]X + [1]
\end{aligned}
$$
로 두자.

1. 나머지가 있는 나눗셈을 되풀이해 $f\mathbb{Z}_5[X] + g\mathbb{Z}_5[X] = d\,\mathbb{Z}_5[X]$인 모닉 다항식 $d$를 구하라.
2. $d = uf + vg$인 $u, v \in \mathbb{Z}_5[X]$를 하나 구하라.
3. $f$와 $g$의 최대공약원을 모두 구하라.
:::

:::solution
$5$는 소수이므로 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_5$는 체이고, [[euclidean-domain|유클리드 정역]]의 (3)에 의해 $\mathbb{Z}_5[X]$는 차수를 유클리드 함수로 갖는 유클리드 정역이다. 아래에서 $P = \mathbb{Z}_5[X]$로 쓰고, $\mathbb{Z}_5$의 계산은 [[ring-examples|환의 예]]의 (3)의 연산 $[a] + [b] = [a + b]$, $[a][b] = [ab]$로 하며, 다항식의 합과 곱은 [[polynomial-ring|다항식환]]의 정의대로 계수를 비교해 계산한다.

1. 다음 세 등식이 성립한다.
   $$
   \begin{aligned}
   f &= g \cdot 1 + ([4]X^2 + [1]), \\
   g &= ([4]X^2 + [1]) \\
   &\quad \cdot ([4]X + [3]) \\
   &\quad + ([3]X + [3]),
   \end{aligned}
   $$
   $$
   \begin{aligned}
   [4]X^2 + [1] &= ([3]X + [3]) \\
   &\quad \cdot ([3]X + [2]) + 0.
   \end{aligned}
   $$
   첫째는 $g + [4]X^2 + [1] = X^3 + [6]X^2 + [2]X + [2] = f$이다. 둘째는 $([4]X^2 + [1])([4]X + [3]) = [16]X^3 + [12]X^2 + [4]X + [3] = X^3 + [2]X^2 + [4]X + [3]$에 $[3]X + [3]$을 더하면 $X^3 + [2]X^2 + [7]X + [6] = g$이다. 셋째는 $([3]X + [3])([3]X + [2]) = [9]X^2 + [15]X + [6] = [4]X^2 + [1]$이다. [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 나머지 $[4]X^2 + [1]$, $[3]X + [3]$의 차수는 $2 < 3 = \deg g$, $1 < 2$이다.

   [[euclidean-domain-examples|유클리드 정역의 예]]의 (1)을 세 등식에 차례로 쓰면
   $$
   \begin{aligned}
   fP + gP &= gP \\
   &\quad + ([4]X^2 + [1])P \\
   &= ([4]X^2 + [1])P \\
   &\quad + ([3]X + [3])P \\
   &= ([3]X + [3])P + 0P
   \end{aligned}
   $$
   이다. [[ring-basic-properties|환의 기본 성질]]의 (1)에 의해 $0P = \{0\}$이고, [[ideal|아이디얼]]의 (8)의 (ii)의 합의 정의에 의해 아이디얼 $K$에 대하여 $K + \{0\} = \{x + 0 : x \in K\} = K$이므로 $fP + gP = ([3]X + [3])P$이다. $[3]X + [3]$의 최고차계수는 $[3]$이고 $[3][2] = [6] = [1]$이므로 $[3]^{-1} = [2]$이다. [[principal-ideal-domain|주 아이디얼 정역]]의 (3)에 의해 $([3]X + [3])P = ([2]([3]X + [3]))P = (X + [1])P$이다. 따라서 $d = X + [1]$이다.

2. 1의 첫째 등식에서 $[4]X^2 + [1] = f - g$이고, 둘째 등식에서
   $$
   \begin{aligned}
   [3]X + [3] &= g \\
   &\quad - (f - g)([4]X + [3]) \\
   &= (X + [2])f \\
   &\quad + ([4]X + [4])g
   \end{aligned}
   $$
   이다. 여기서 $-([4]X + [3]) = X + [2]$이고 $1 + [4]X + [3] = [4]X + [4]$이다. 양변에 $[2]$를 곱하면
   $$
   \begin{aligned}
   X + [1] &= ([2]X + [4])f \\
   &\quad + ([3]X + [3])g
   \end{aligned}
   $$
   이다($[2][4] = [8] = [3]$). 그러므로 $u = [2]X + [4]$, $v = [3]X + [3]$으로 둘 수 있다. 검산하면 $([2]X + [4])f = [2]X^4 + [6]X^3 + [8]X^2 + [12]X + [8] = [2]X^4 + X^3 + [3]X^2 + [2]X + [3]$이고 $([3]X + [3])g = [3]X^4 + [9]X^3 + [12]X^2 + [9]X + [3] = [3]X^4 + [4]X^3 + [2]X^2 + [4]X + [3]$이며, 둘을 더하면 $[5]X^4 + [5]X^3 + [5]X^2 + [6]X + [6] = X + [1]$이다.

3. 1에 의해 $fP + gP = (X + [1])P$이므로 [[greatest-common-divisor-in-a-pid|주 아이디얼 정역의 최대공약원]]의 (3)의 (i)에 의해 $X + [1]$은 $f$와 $g$의 최대공약원이고, 같은 항목의 (1)에 의해 최대공약원은 정확히 $X + [1]$과 연관원인 원소이다. 다항식의 차수의 (7)에 의해 $P$의 가역원은 정확히 영이 아닌 상수 다항식 $[1]$, $[2]$, $[3]$, $[4]$이므로, 최대공약원은
   $$
   \begin{gathered}
   X + [1],\ [2]X + [2], \\
   [3]X + [3],\ [4]X + [4]
   \end{gathered}
   $$
   의 넷이다.
:::

:::exercise[유클리드 함수를 순증가 함수와 합성하기]
$D$가 유클리드 정역이고 $\nu$가 $D$의 유클리드 함수라 하자. $T = \{n \in \mathbb{Z} : n \ge 0\}$이고 $\varphi : T \to T$가 함수로서, $s, t \in T$이고 $s < t$이면 $\varphi(s) < \varphi(t)$라 하자.

1. $0$이 아닌 $a \in D$에서 값이 $\varphi(\nu(a))$인 함수 $\varphi \circ \nu$도 $D$의 유클리드 함수임을 보여라.
2. $\mathbb{Z}$에서 $0$이 아닌 정수 $n$에 $2n^2 + 3$을 대응시키는 함수가 $\mathbb{Z}$의 유클리드 함수임을 보이고, 이것이 [[euclidean-domain|유클리드 정역]]의 (2)의 유클리드 함수, 곧 $0$이 아닌 정수 $n$에 $n^2$을 대응시키는 함수와 다른 함수임을 확인하라.
:::

:::solution
1. 먼저 $s, t \in T$이고 $s \le t$이면 $\varphi(s) \le \varphi(t)$이다. $s \le t$는 "$s < t$ 또는 $s = t$"이고, 앞의 경우는 가정에 의해 $\varphi(s) < \varphi(t)$, 뒤의 경우는 $\varphi(s) = \varphi(t)$이기 때문이다.

   $\varphi \circ \nu$의 값은 $\varphi$의 값이므로 $0$ 이상인 정수이다. [[euclidean-domain|유클리드 정역]]의 두 조건을 확인한다.
   - (i) $a$, $b$가 $0$이 아니면 $\nu$의 조건 (i)에 의해 $\nu(a) \le \nu(ab)$이고, 앞 문단에 의해 $\varphi(\nu(a)) \le \varphi(\nu(ab))$이다.
   - (ii) $b \ne 0$이면 $\nu$의 조건 (ii)에 의해 $a = bq + r$이고 "$r = 0$이거나 $\nu(r) < \nu(b)$"인 $q, r \in D$가 있다. $r \ne 0$이면 $\nu(r) < \nu(b)$이므로 가정에 의해 $\varphi(\nu(r)) < \varphi(\nu(b))$이다. 따라서 같은 $q$, $r$이 $\varphi \circ \nu$에 대한 조건 (ii)를 만족한다.

2. $\varphi(t) = 2t + 3$으로 두자. $t \ge 0$이면 [[prime-number|소수]]의 (Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z7)에 의해 $2t + 3 \ge 3 \ge 0$이므로 $\varphi : T \to T$이다. $s < t$이면 (Z1)에 의해 $s + 1 \le t$이고, (Z3)에 의해 $2s + 2 \le 2t$이다. (Z7)에 의해 $2s < 2s + 2$이므로 (Z6)에 의해 $2s < 2t$이고, (Z7)로 $3$을 더하면 $\varphi(s) < \varphi(t)$이다. [[euclidean-domain|유클리드 정역]]의 (2)에 의해 $n$에 $n^2$을 대응시키는 함수는 $\mathbb{Z}$의 유클리드 함수이므로, 1에 의해 $n$에 $\varphi(n^2) = 2n^2 + 3$을 대응시키는 함수도 $\mathbb{Z}$의 유클리드 함수이다. $n = 1$에서 두 함수의 값은 $1$과 $5$로 다르므로 두 함수는 다르다. 곧 유클리드 정역의 유클리드 함수는 하나로 정해지지 않는다.
:::

:::exercise[값이 ν(1) + 1인 원소]
$D$가 유클리드 정역이고 $\nu$가 $D$의 유클리드 함수라 하자.

1. $a \in D$, $a \ne 0$이고 $\nu(a) = \nu(1) + 1$이면 $a$는 $D$의 기약원임을 보여라.
2. $\mathbb{R}[X]$에서 $\nu$를 차수로 두면, 기약원 $X^2 + 1$은 $\nu(X^2 + 1) \ne \nu(1) + 1$임을 보여라. 곧 1의 역은 성립하지 않는다.
3. $\mathbb{Z}$에서 $\nu(n) = n^2$으로 두면 $\nu(n) = \nu(1) + 1$인 정수 $n$은 없지만 $\mathbb{Z}$에 기약원이 있음을 보여라.
:::

:::solution
1. [[proper-divisor-has-smaller-value|0이 아니고 가역원이 아닌 인수를 곱하면 유클리드 함수의 값이 커진다]](아래에서 "값이 커진다는 정리")를 쓴다. [[well-ordering-principle|정렬 원리]]의 (L3)에 의해 $\nu(1) < \nu(1) + 1 = \nu(a)$이므로 $\nu(a) \ne \nu(1)$이고, 값이 커진다는 정리의 (3)에 의해 $a \notin D^{\times}$이다.

   $a = bc$이고 $b \notin D^{\times}$, $c \notin D^{\times}$인 $b, c \in D$가 있다고 하자. 값이 커진다는 정리의 (4)의 "특히"에 의해 $\nu(b) < \nu(a) = \nu(1) + 1$이다. $b = 0$이면 $a = 0$이 되므로([[ring-basic-properties|환의 기본 성질]]의 (1)) $b \ne 0$이고, [[euclidean-domain|유클리드 정역]]의 (1)에 의해 $\nu(1) \le \nu(b)$이다. [[prime-number]]의 (Z1)에 의해 $\nu(b) + 1 \le \nu(1) + 1$이고, 정렬 원리의 (Z7)로 양변에서 $1$을 빼면 $\nu(b) \le \nu(1)$이다. (L2)에 의해 $\nu(b) = \nu(1)$이고, 값이 커진다는 정리의 (3)에 의해 $b \in D^{\times}$가 되어 가정과 어긋난다. 따라서 $a = bc$이면 $b$나 $c$가 가역원이고, [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 기약원의 정의에 의해 $a$는 기약원이다.

2. $\mathbb{R}$은 체이고([[field|가역원과 체]]의 (4)) [[euclidean-domain|유클리드 정역]]의 (3)에 의해 차수는 $\mathbb{R}[X]$의 유클리드 함수이다. [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 (1)을 $a = 0$, $b = 1$에 쓰면 $(X - 0)^2 + 1^2 = X^2 + 1$은 차수가 $2$이고 $\mathbb{R}$ 위에서 기약이며, [[irreducible-polynomial|기약 다항식]]의 (1)에 의해 $\mathbb{R}[X]$의 기약원이다. [[degree-of-a-polynomial|다항식의 차수]]의 (2)에 의해 $\nu(1) = \deg 1 = 0$이므로 $\nu(X^2 + 1) = 2 \ne 1 = \nu(1) + 1$이다.

3. $\nu(1) + 1 = 2$이다. [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 정수 $n$은 $n \le -2$, $-1 \le n \le 1$, $n \ge 2$ 가운데 하나를 만족한다([[prime-number]]의 (Z1)). $n$이 $-1$, $0$, $1$이면 $n^2$은 $1$, $0$, $1$이다. $n \ge 2$이면 (Z3)을 두 번 쓰고 (Z6)을 쓰면 $n^2 \ge 2n \ge 4$이고, $n \le -2$이면 $-n \ge 2$에서 $n^2 = (-n)^2 \ge 4$이다. 어느 경우에도 $n^2 \ne 2$이다. 한편 $2$는 소수이므로 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii)에 의해 $\mathbb{Z}$의 기약원이다. 따라서 1은 $\mathbb{Z}$의 이 유클리드 함수에서는 어떤 원소에도 쓰이지 않는다.
:::

:::exercise[값이 가장 작은 가역원이 아닌 원소로 나눈 나머지]
$D$가 체가 아닌 유클리드 정역이고 $\nu$가 $D$의 유클리드 함수라 하자.

1. $b \ne 0$, $b \notin D^{\times}$이고, $0$이 아니고 가역원이 아닌 모든 $a \in D$에서 $\nu(b) \le \nu(a)$인 $b \in D$가 있음을 보여라.
2. 1의 $b$에 대하여, 모든 $a \in D$에서 "$a - bq = 0$이거나 $a - bq \in D^{\times}$"인 $q \in D$가 있음을 보여라.
3. $\mathbb{Z}$에서 $\nu(n) = n^2$일 때 $b = 2$가 1의 조건을 만족함을 보여라. 또 $b = 5$로 두면 $a = 2$에 대하여 2의 결론을 만족하는 $q$가 없음을 보여라.
:::

:::solution
1. $D$는 단위원을 갖는 가환환이고 체가 아니므로, [[field|가역원과 체]]의 체의 정의에 의해 $0$이 아니고 가역원이 아닌 $c \in D$가 있다. $0$이 아니고 가역원이 아닌 $a$에서의 값 $\nu(a)$ 전체의 집합을 $A$라 하자. $\nu(c) \in A$이므로 $A$는 공집합이 아니고, 모든 원소가 $0$ 이상이므로 아래로 유계이다. [[well-ordering-principle|정렬 원리]]의 (가)에 의해 $A$는 최소 원소 $m$을 갖고, $m \in A$이므로 $\nu(b) = m$이고 $0$이 아니며 가역원이 아닌 $b$가 있다. 최소 원소의 정의에 의해 $0$이 아니고 가역원이 아닌 모든 $a$에서 $\nu(b) = m \le \nu(a)$이다.

2. $b \ne 0$이므로 [[euclidean-domain|유클리드 정역]]의 조건 (ii)에 의해 $a = bq + r$이고 "$r = 0$이거나 $\nu(r) < \nu(b)$"인 $q, r \in D$가 있다. $r = a - bq$이다. $r \ne 0$이고 $r \notin D^{\times}$라 하면 1의 조건에 의해 $\nu(b) \le \nu(r)$인데 $\nu(r) < \nu(b)$이므로 정렬 원리의 (L1)과 어긋난다. 따라서 $r = 0$이거나 $r \in D^{\times}$이다.

3. [[field|가역원과 체]]의 (2)의 (i)에 의해 $\mathbb{Z}^{\times} = \{1, -1\}$이다. $0$이 아니고 가역원이 아닌 정수 $n$은 $0$, $1$, $-1$이 아니므로 [[prime-number]]의 (Z1)과 정렬 원리의 (Z5)에 의해 $n \ge 2$이거나 $n \le -2$이고, 문제 3의 풀이 3과 같은 방법으로 $n^2 \ge 4 = \nu(2)$이다. $2$는 $0$도 가역원도 아니므로 $b = 2$는 1의 조건을 만족한다.

   $b = 5$, $a = 2$라 하자. $2 - 5q$가 $0$, $1$, $-1$ 가운데 하나라면 $5q$는 $2$, $1$, $3$ 가운데 하나이다. 그런데 정수 $q$가 $q \ge 1$이면 (Z3)에 의해 $5q \ge 5$이고, $q \le 0$이면 $-q \ge 0$에서 $5q \le 0$이므로 $5q$는 $1$, $2$, $3$ 가운데 어느 것도 아니다. 따라서 그런 $q$는 없다. $5$는 $0$이 아니고 가역원이 아니지만 $\nu(5) = 25 > 4 = \nu(2)$여서 1의 조건을 만족하지 않는다.
:::

:::exercise[주 아이디얼의 오름차순 열의 길이]
$D$가 유클리드 정역이고 $\nu$가 $D$의 유클리드 함수라 하자. $n$이 $0$ 이상인 정수이고 $I_0, I_1, \dots, I_n$이 $D$의 아이디얼로서 $0 \le k \le n - 1$인 모든 정수 $k$에서 $I_k \subseteq I_{k+1}$이고 $I_k \ne I_{k+1}$이며, $I_0 = aD$이고 $a \ne 0$이라 하자.

1. $n \le \nu(a) - \nu(1)$임을 보여라.
2. $\mathbb{R}[X]$에서 $\nu$를 차수로 두자. $a = X^3$이고 $n = 3$인 이런 열을 하나 들어, 1의 어림이 같음이 될 수 있음을 보여라.
3. $\mathbb{Z}$에서 $a = 12$이고 $n = 3$인 이런 열을 하나 들고, $\nu(m) = m^2$일 때 1의 어림을 계산하라.
:::

:::solution
1. [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역이다]]의 (3)에 의해 $0 \le k \le n$인 모든 $k$에서 $I_k = a_kD$인 $a_k \in D$가 있다.

   $0 \le k \le n$이면 $I_0 \subseteq I_k$이다($k$에 대한 귀납으로, $I_0 \subseteq I_k \subseteq I_{k+1}$). [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $a \in aD = I_0 \subseteq I_k$이다. $a_k = 0$이면 [[ring-basic-properties|환의 기본 성질]]의 (1)에 의해 $I_k = 0D = \{0\}$이어서 $a = 0$이 되므로 $a_k \ne 0$이다.

   $0 \le k \le n - 1$이라 하자. $a_k \in a_kD \subseteq a_{k+1}D$이므로 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (1)에 의해 $a_{k+1} \mid a_k$이다. $a_k$와 $a_{k+1}$이 연관원이면 같은 항목의 (2)에 의해 $a_kD = a_{k+1}D$가 되어 $I_k \ne I_{k+1}$과 어긋나므로 연관원이 아니다. [[proper-divisor-has-smaller-value|0이 아니고 가역원이 아닌 인수를 곱하면 유클리드 함수의 값이 커진다]]의 (4)에 의해 $\nu(a_{k+1}) < \nu(a_k)$이고, [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z7)에 의해 $\nu(a_{k+1}) \le \nu(a_k) - 1$이다.

   $0 \le k \le n$에서 $\nu(a_k) \le \nu(a_0) - k$임을 $k$에 대한 귀납으로 보인다. $k = 0$이면 같음이다. $k \le n - 1$에서 성립하면 앞 문단과 (Z7), (Z6)에 의해 $\nu(a_{k+1}) \le \nu(a_k) - 1 \le \nu(a_0) - (k + 1)$이다.

   $aD = I_0 = a_0D$이고 $D$는 정역이므로 정역의 나누어떨어짐과 기약원의 (2)에 의해 $a$와 $a_0$은 연관원이고, [[euclidean-domain|유클리드 정역]]의 (1)에 의해 $\nu(a_0) = \nu(a)$이다. 같은 (1)에 의해 $\nu(1) \le \nu(a_n)$이다. 따라서 (Z6)에 의해 $\nu(1) \le \nu(a) - n$이고, (Z7)에 의해 $n \le \nu(a) - \nu(1)$이다.

2. [[degree-of-a-polynomial|다항식의 차수]]의 (2)에 의해 $\nu(1) = 0$이고 $\nu(X^3) = 3$이므로 1의 어림은 $n \le 3$이다. $0 \le j \le 3$에서 $I_j = X^{3-j}\mathbb{R}[X]$로 두면 $I_0 = X^3\mathbb{R}[X]$이고, [[polynomial-ring|다항식환]]의 (4)의 (iii)에 의해 $X^0 = 1$이므로 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)에 의해 $I_3 = 1\mathbb{R}[X] = \mathbb{R}[X]$이다. $0 \le j \le 2$이고 $k = 3 - j - 1$이라 하자. [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (6)의 (i)에 의해 $X^{k+1} = X^kX \in X^k\mathbb{R}[X]$이므로 [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $I_j = X^{k+1}\mathbb{R}[X] \subseteq X^k\mathbb{R}[X] = I_{j+1}$이다. $X^k = X^{k+1}h$인 $h$가 있다면 $h \ne 0$이고, $\mathbb{R}$이 정역이므로([[field|가역원과 체]]의 (3), (4)) 다항식의 차수의 (6), (2)에 의해 $k = (k + 1) + \deg h \ge k + 1$이 되어 [[well-ordering-principle|정렬 원리]]의 (L3), (L1)과 어긋난다. 따라서 $X^k \in I_{j+1}$이지만 $X^k \notin I_j$이고 $I_j \ne I_{j+1}$이다. 이 열은 길이 $n = 3 = \nu(X^3) - \nu(1)$이므로 1의 어림이 같음이 된다.

3. $I_0 = 12\mathbb{Z}$, $I_1 = 6\mathbb{Z}$, $I_2 = 3\mathbb{Z}$, $I_3 = 1\mathbb{Z} = \mathbb{Z}$로 두자. $12 = 6 \cdot 2$, $6 = 3 \cdot 2$, $3 = 1 \cdot 3$이므로 [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $I_0 \subseteq I_1 \subseteq I_2 \subseteq I_3$이다. $6 \in I_1$이지만 $6 = 12k$이면 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $1 = 2k$가 되어 $1$이 짝수가 되므로([[even-and-odd|짝수와 홀수]]에서 받아들인 "둘 다인 정수는 없다", $1 = 2 \cdot 0 + 1$) $6 \notin I_0$이다. 같은 방법으로 $3 = 6k$이면 $1 = 2k$이므로 $3 \notin I_1$이다. $1 = 3k$인 정수 $k$는 $k \ge 1$이면 $3k \ge 3$, $k \le 0$이면 $3k \le 0$이어서([[prime-number]]의 (Z1), (Z3)) 없으므로 $1 \notin I_2$이다. 따라서 이웃한 두 아이디얼은 서로 다르다. 1의 어림은 $n \le \nu(12) - \nu(1) = 144 - 1 = 143$이다. 이 유클리드 함수로는 어림이 실제 길이 $3$보다 훨씬 크다.
:::

:::exercise[체가 아닌 유클리드 정역에서 상수함수와 거듭제곱의 값]
1. $\mathbb{Z}$의 $0$이 아닌 모든 정수에서 값이 $0$인 함수 $\nu_0$은 [[euclidean-domain|유클리드 정역]]의 조건 (i)을 만족하지만 조건 (ii)를 만족하지 않음을 보여라.
2. $D$가 체가 아닌 유클리드 정역이고 $\nu$가 $D$의 유클리드 함수이며 $b \in D$가 $0$도 가역원도 아니라 하자. $0$ 이상인 모든 정수 $k$에서 $\nu(b^k) \ge \nu(1) + k$임을 보이고, $0$ 이상인 모든 정수 $M$에 대하여 $\nu(c) > M$인 $c \in D$, $c \ne 0$이 있음을 보여라.
3. 2를 써서 $\mathbb{Z}$의 어떤 유클리드 함수도 상수함수가 아님을 보여라.
:::

:::solution
1. $a$, $b$가 $0$이 아니면 $\nu_0(a) = 0 = \nu_0(ab)$이므로 조건 (i)이 성립한다. 조건 (ii)를 $a = 1$, $b = 2$에 쓸 수 있다고 하자. 그러면 $1 = 2q + r$이고 "$r = 0$이거나 $\nu_0(r) < \nu_0(2)$"인 정수 $q$, $r$이 있다. $r \ne 0$이면 $\nu_0(r) < \nu_0(2)$는 $0 < 0$이 되어 [[well-ordering-principle|정렬 원리]]의 (Z5)에 어긋나므로 $r = 0$이고 $1 = 2q$이다. 그러면 $1$은 짝수이지만 $1 = 2 \cdot 0 + 1$은 홀수이기도 하므로 [[even-and-odd|짝수와 홀수]]에서 받아들인 "둘 다인 정수는 없다"에 어긋난다. 따라서 $\nu_0$은 조건 (ii)를 만족하지 않는다. [[euclidean-domain|유클리드 정역]]의 (4)는 체에서는 상수함수가 유클리드 함수라고 말하고, $\mathbb{Z}$는 체가 아니다([[field|가역원과 체]]의 (4)).

2. $D$는 정역이고 $b \ne 0$이므로 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (7)에 의해 모든 $k$에서 $b^k \ne 0$이다. $k$에 대한 귀납으로 보인다. $k = 0$이면 같은 항목의 (6)의 (i)에 의해 $b^0 = 1$이고 $\nu(1) \ge \nu(1) + 0$이다. $\nu(b^k) \ge \nu(1) + k$라 하자. (6)의 (i)에 의해 $b^{k+1} = b^kb$이고, $b^k \ne 0$이며 $b$는 $0$도 가역원도 아니므로 [[proper-divisor-has-smaller-value|0이 아니고 가역원이 아닌 인수를 곱하면 유클리드 함수의 값이 커진다]]의 (1)에 의해 $\nu(b^k) < \nu(b^{k+1})$이다. [[prime-number]]의 (Z1)에 의해 $\nu(b^k) + 1 \le \nu(b^{k+1})$이고, 귀납 가정에 [[well-ordering-principle|정렬 원리]]의 (Z7)로 $1$을 더해 (Z6)을 쓰면 $\nu(1) + (k + 1) \le \nu(b^{k+1})$이다.

   $M \ge 0$이 주어지면 $c = b^{M+1}$로 둔다. $c \ne 0$이고 $\nu(1) \ge 0$이므로 $\nu(c) \ge \nu(1) + M + 1 \ge M + 1 > M$이다((Z7), (Z6), (L3)).

3. [[field|가역원과 체]]의 (4)에 의해 $\mathbb{Z}$는 체가 아니고, $2$는 $0$이 아니며 같은 항목의 (2)의 (i)에 의해 가역원이 아니다. $\nu$가 $\mathbb{Z}$의 유클리드 함수이고 $0$이 아닌 모든 정수에서 값이 $M$이라 하자. $M \ge 0$이므로 2에 의해 $\nu(c) > M$인 $c \ne 0$이 있어 어긋난다. 따라서 $\mathbb{Z}$의 유클리드 함수는 상수함수가 아니고, 1의 $\nu_0$은 그 한 경우이다.
:::
