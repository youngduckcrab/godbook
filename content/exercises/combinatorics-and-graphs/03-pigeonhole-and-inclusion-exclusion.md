---
written_by: Claude
status: reviewed
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "2.2 Derangements, Exercises 2.2 의 4, 5, 6번, p.51"
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.6 The Pigeonhole Principle, Exercises 1.6 의 2번, p.35"
added: 2026-12-03
---

:::exercise[원소 다섯의 치환과 고정점]
$Y = \{1, \dots, 5\}$라 하자.

1. 고정점이 정확히 두 개인 $\sigma \in S_Y$는 몇 개인가?
2. 고정점이 적어도 하나인 $\sigma \in S_Y$는 몇 개인가?
:::

:::solution
[[derangement|교란순열과 그 개수]]의 (3)에서 $d_0 = 1$, $d_1 = 0$이고
$$
\begin{aligned}
d_2 &= 1 \cdot (d_1 + d_0) = 1, \\
d_3 &= 2 \cdot (d_2 + d_1) = 2, \\
d_4 &= 3 \cdot (d_3 + d_2) = 9, \\
d_5 &= 4 \cdot (d_4 + d_3) = 44
\end{aligned}
$$
이다.

**(1)** $\sigma \in S_Y$의 고정점 전체의 집합을 $\operatorname{Fix}(\sigma)$로 쓰자(이 풀이 안에서만 쓰는 이름이다). $Y$의 부분집합이므로 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 1). 고정점이 정확히 두 개인 치환 전체를 $E$라 하면, $\sigma$에 $\operatorname{Fix}(\sigma)$를 대응시키는 함수 $p : E \to \mathscr{P}_2(Y)$가 있다. $K \in \mathscr{P}_2(Y)$ 위의 섬유는 고정점 전체가 정확히 $K$인 치환의 집합이므로, 교란순열과 그 개수의 (5)의 (i)에 의해 원소를 $d_{5-2} = d_3 = 2$개 갖는다. [[counting-by-fibres|섬유로 나누어 세기]]의 (3)과 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해
$$
\begin{aligned}
|E| &= |\mathscr{P}_2(Y)| \cdot 2 = C(5, 2) \cdot 2 \\
&= 10 \cdot 2 = 20
\end{aligned}
$$
이다. $C(5, 2) = 10$은 [[combinations-and-permutations|조합의 수와 순열의 수]]의 (1)의 (ii)에서 $2 \cdot C(5, 2) = P(5, 2) = 20$으로 얻는다.

**(2)** 고정점이 적어도 하나인 치환 전체는 $S_Y - D(Y)$이다. [[number-of-injections|단사의 개수와 순열의 수]]의 (8)과 (2)에 의해 $S_Y$는 원소를 $P(5, 5) = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$개 갖고, 교란순열과 그 개수의 (2)에 의해 $|D(Y)| = d_5 = 44$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 답은 $120 - 44 = 76$이다.

같은 방법으로 고정점이 정확히 $j$개인 치환의 개수는 $C(5, j) \cdot d_{5-j}$이고, $j = 0, \dots, 5$에서 $44, 45, 20, 10, 0, 1$이다. 이 합 $120$이 $P(5, 5)$와 같다는 것이 교란순열과 그 개수의 (5)의 (ii)이다.
:::

:::exercise[섬유의 크기가 상한에 닿을 때]
$A$, $B$가 유한집합이고 $f : A \to B$가 함수이며 $k \ge 0$이 정수라 하자.

1. 모든 $b \in B$에서 $|f^{-1}(\{b\})| \le k$이고 $|A| = k \cdot |B|$이면, 모든 $b \in B$에서 $|f^{-1}(\{b\})| = k$임을 증명하라.
2. 섬유의 크기에 관한 가정을 빼면 $|A| = k \cdot |B|$이어도 (1)의 결론이 성립하지 않는 예를 들어라.
:::

:::solution
**(1)** [[proof-by-contradiction|귀류법]]으로, $|f^{-1}(\{b_0\})| \ne k$인 $b_0 \in B$가 있다고 하자. 가정에서 $|f^{-1}(\{b_0\})| \le k$이므로 $|f^{-1}(\{b_0\})| < k$이고, [[prime-number|소수]]의 진술의 (Z1)에 의해 $|f^{-1}(\{b_0\})| \le k - 1$이다.

[[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $|A| = \sum_{b \in B} |f^{-1}(\{b\})|$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)를 $E = \{b_0\}$에 쓰고 (1)의 (iii)을 쓰면
$$
\begin{aligned}
|A| &= |f^{-1}(\{b_0\})| \\
&\quad + \sum_{b \in B - \{b_0\}} |f^{-1}(\{b\})|
\end{aligned}
$$
이다. $b \in B - \{b_0\}$이면 $|f^{-1}(\{b\})| \le k$이므로 유한집합 위의 합의 (4)의 (ii), (iv)와 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 둘째 항은 $(|B| - 1) \cdot k$ 이하이다. 따라서
$$
\begin{aligned}
|A| &\le (k - 1) + (|B| - 1)\, k \\
&= k \cdot |B| - 1 < k \cdot |B|
\end{aligned}
$$
이고([[well-ordering-principle|정렬 원리]]의 진술의 (Z7), (L3)), 이것은 $|A| = k \cdot |B|$와 어긋난다. 따라서 모든 섬유가 원소를 정확히 $k$개 갖는다. ($B = \emptyset$이면 확인할 $b$가 없어서 결론이 그대로 성립한다.)

**(2)** $A = B = \{1, 2\}$, $k = 1$이고 $f$가 값이 모두 $1$인 함수이면 $|A| = 2 = 1 \cdot |B|$이지만, $f^{-1}(\{1\}) = \{1, 2\}$는 원소를 $2$개, $f^{-1}(\{2\}) = \emptyset$은 원소를 $0$개 갖는다. 섬유가 원소를 $k$개보다 많이 가지면 다른 섬유가 그만큼 작아질 수 있다.
:::

:::exercise[서로소인 두 수가 반드시 있는 선택]
$n$이 자연수라 하자.

1. $S \subseteq \{1, \dots, 2n\}$이고 $|S| \ge n + 1$이면, 서로 다른 $u, v \in S$로서 $\gcd(u, v) = 1$인 것이 있음을 증명하라.
2. $\{1, \dots, 2n\}$의 부분집합 가운데 원소가 $n$개이고 서로 다른 어느 두 원소도 서로소가 아닌 것이 있음을 보여라.
:::

:::solution
**(1)** [[pigeonhole-examples|비둘기집 원리의 예]]의 (2)의 (i)에 의해 $x \in S$이고 $x + 1 \in S$인 정수 $x$가 있다. [[well-ordering-principle|정렬 원리]]의 진술의 (L3)에 의해 $x < x + 1$이므로 $x \ne x + 1$이다. $u = x$, $v = x + 1$로 두고 $\gcd(x, x + 1) = 1$임을 보인다. $x \ge 1$이므로 두 수는 $0$이 아니고 [[greatest-common-divisor|최대공약수]]가 정해진다.

$x = 1 \cdot x$, $x + 1 = 1 \cdot (x + 1)$이므로 $1$은 공약수이다. $d$가 공약수이면 $x = dc$, $x + 1 = dc'$인 정수 $c$, $c'$이 있고 $1 = (x + 1) - x = d(c' - c)$이므로 $d \mid 1$이다([[divisibility|나누어떨어짐]]). $d > 0$이면 $d$는 자연수 $1$의 양의 약수이므로 [[prime-number|소수]]의 진술에 의해 $1 \le d \le 1$, 곧 $d \le 1$이다. $d \le 0$이면 정렬 원리의 진술의 (Z8), (Z6)에 의해 $d < 1$이다. 따라서 모든 공약수가 $1$ 이하이고 $1$이 공약수이므로, 최대공약수의 정의에 의해 $\gcd(x, x + 1) = 1$이다.

**(2)** $T = \{2i : i \in \{1, \dots, n\}\}$으로 둔다. $1 \le i \le n$이면 $2 \le 2i \le 2n$이므로 $T \subseteq \{1, \dots, 2n\}$이다. $i$에 $2i$를 대응시키는 함수 $\{1, \dots, n\} \to T$는 전사이고, $2i = 2j$이면 $i = j$이므로 단사이다. 따라서 [[finite-set|유한집합과 원소의 개수]]의 (F2), (F4)에 의해 $T$는 원소를 $n$개 갖는다. 서로 다른 $u = 2i$, $v = 2j \in T$에 대하여 $2$는 공약수이므로 최대공약수의 정의의 둘째 조건에 의해 $2 \le \gcd(u, v)$이고, 따라서 $\gcd(u, v) \ne 1$이다. ($n = 1$이면 $T = \{2\}$에는 서로 다른 두 원소가 없다.)

그러므로 (1)의 원소의 개수 $n + 1$은 더 줄일 수 없다.
:::

:::exercise[1 과 2 를 제자리에 두지 않는 치환]
$N \ge 2$인 정수에 대하여 $Y = \{1, \dots, N\}$이라 하자. $\sigma(1) \ne 1$이고 $\sigma(2) \ne 2$인 $\sigma \in S_Y$의 개수가
$$
\begin{aligned}
&P(N, N) - 2P(N - 1, N - 1) \\
&\qquad + P(N - 2, N - 2) \\
&\quad = (N^2 - 3N + 3)\, P(N - 2, N - 2)
\end{aligned}
$$
임을 증명하라. $N = 3$일 때 그런 치환을 모두 적고, $N = 4$일 때 개수를 구하라.
:::

:::solution
[[derangement|교란순열과 그 개수]]의 (1)의 (i)의 기호로, $K \subseteq Y$이면 $F_K$는 $K$의 모든 원소를 고정하는 $\sigma \in S_Y$ 전체의 집합이고 원소를 $P(N - |K|, N - |K|)$개 갖는다.

[[inclusion-exclusion-principle|포함배제 원리]]를 집합 $X = S_Y$와 두 부분집합 $A_1 = F_{\{1\}}$, $A_2 = F_{\{2\}}$에 쓴다(그 항목의 $n$ 자리에 $2$를 둔다). $J \subseteq \{1, 2\}$이면 $A_J$는 $J$의 모든 원소를 고정하는 치환 전체이므로 $A_J = F_J$이다($J = \emptyset$이면 둘 다 $S_Y$이다). $|J| \le 2 \le N$이므로 $|A_J| = P(N - |J|, N - |J|)$이고, 이 값은 $|J|$에만 달려 있다. 따라서 $m_j = P(N - j, N - j)$($j = 0, 1, 2$)로 두면 포함배제 원리의 (4)를 쓸 수 있다. 구하는 집합은 $A_1$에도 $A_2$에도 들지 않는 치환 전체, 곧 $X - U$이므로 그 원소의 개수는
$$
\begin{aligned}
&\sum_{j=0}^{2} (-1)^j\, C(2, j)\, m_j \\
&\quad = P(N, N) - 2P(N - 1, N - 1) \\
&\qquad + P(N - 2, N - 2)
\end{aligned}
$$
이다. 여기서 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(2, 0) = C(2, 2) = 1$, $C(2, 1) = 2$이다.

[[number-of-injections|단사의 개수와 순열의 수]]의 (4)를 두 번 쓰면 $P(N, N) = N \cdot P(N - 1, N - 1)$, $P(N - 1, N - 1) = (N - 1) \cdot P(N - 2, N - 2)$이다. 따라서 위의 수는
$$
\begin{aligned}
&\bigl(N(N - 1) - 2(N - 1) + 1\bigr) \\
&\qquad \cdot P(N - 2, N - 2) \\
&\quad = (N^2 - 3N + 3)\, P(N - 2, N - 2)
\end{aligned}
$$
이다.

$N = 3$이면 $P(1, 1) = 1$이므로 개수는 $9 - 9 + 3 = 3$이다. $\sigma$를 값의 셋 $(\sigma(1), \sigma(2), \sigma(3))$으로 적으면 $(2, 1, 3)$, $(2, 3, 1)$, $(3, 1, 2)$이다. $\sigma(3) = 3$인 $(2, 1, 3)$도 들어 있어서, 이 수 $3$은 교란순열의 개수 $d_3 = 2$보다 크다. $N = 4$이면 $P(2, 2) = 2$이므로 개수는 $(16 - 12 + 3) \cdot 2 = 14$이다.
:::

:::exercise[치역이 정확히 두 원소인 함수]
$k$가 자연수이고 $A$가 원소를 $k$개, $B$가 원소를 $3$개 갖는 집합이라 하자.

1. 상 $f(A)$가 원소를 정확히 $2$개 갖는 $f \in B^A$는 $3(2^k - 2)$개임을 증명하라.
2. $k = 4$일 때 $B^A$의 원소를 상의 원소의 개수가 $1$, $2$, $3$인 것으로 나누어 각각 세고, 합이 $3^4$인지 확인하라.
3. $k = 0$이면 (1)의 식이 맞지 않는다. 증명의 어느 곳에서 $k \ge 1$이 쓰였는가?
:::

:::solution
**(1)** $f \in B^A$이면 상 $f(A)$는 $B$의 부분집합이므로 유한집합이다([[image-and-preimage|상과 역상]], [[subset-of-finite-set|유한집합의 부분집합]]의 1). 구하는 함수 전체를 $E_2$라 하면 $f$에 $f(A)$를 대응시키는 함수 $p : E_2 \to \mathscr{P}_2(B)$가 있다.

$T \in \mathscr{P}_2(B)$ 위의 섬유 $\{f \in B^A : f(A) = T\}$가 [[number-of-surjections|전사의 개수]]의 $\operatorname{Surj}(A, T)$와 같은 집합임을 보인다. $f \in B^A$이고 $f(A) = T$이면 $f$의 순서쌍의 둘째 성분은 모두 $T$에 속하므로 $f \subseteq A \times T$이고, $f$는 $A$에서 $T$로의 함수로서 전사이다([[function|함수]]는 순서쌍의 집합이고 공역은 선언으로 정한다). 거꾸로 $g \in \operatorname{Surj}(A, T)$이면 $g \subseteq A \times T \subseteq A \times B$이므로 $g$는 $A$에서 $B$로의 함수이고 $g(A) = T$이다.

전사의 개수의 (1)을 원소가 $2$개인 $T$에 쓰면
$$
\begin{aligned}
|\operatorname{Surj}(A, T)| &= \sum_{j=0}^{2} (-1)^j\, C(2, j)\, (2 - j)^k \\
&= 2^k - 2 \cdot 1^k + 0^k
\end{aligned}
$$
이다([[binomial-coefficient|이항계수]]의 (2)). [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (v)에 의해 $1^k = 1$이고, $k \ge 1$이므로 $0^k = 0$이다. 따라서 모든 섬유가 원소를 $2^k - 2$개 갖는다. 이항계수의 (3), (2)에 의해 $C(3, 2) = C(3, 1) = 3$이므로 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $|\mathscr{P}_2(B)| = 3$이고, [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|E_2| = 3(2^k - 2)$이다.

**(2)** $A \ne \emptyset$이므로 $f(A)$는 원소를 $1$개 이상 갖고, $B$의 부분집합이므로 $3$개 이하를 갖는다. (1)과 같은 방법으로, 상의 원소가 $1$개인 함수는 $T \in \mathscr{P}_1(B)$마다 $|\operatorname{Surj}(A, T)| = 1^4 - 0^4 = 1$개씩 $3 \cdot 1 = 3$개이고, $2$개인 것은 $3(2^4 - 2) = 42$개이다. $3$개인 것은 $f(A) = B$인 것, 곧 전사이므로
$$
\begin{aligned}
&3^4 - 3 \cdot 2^4 + 3 \cdot 1^4 - 0^4 \\
&\quad = 81 - 48 + 3 = 36
\end{aligned}
$$
개이다. 세 부류는 $B^A$를 서로소로 나누고 $3 + 42 + 36 = 81 = 3^4$이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)).

**(3)** $k = 0$이면 $A = \emptyset$이고 $B^A = \{\emptyset\}$의 유일한 원소의 상은 $\emptyset$이므로 구하는 개수는 $0$이지만, 식은 $3(2^0 - 2) = -3$이다. 증명에서 $0^k = 0$을 쓴 곳이 $k \ge 1$을 쓴 곳이다. $k = 0$이면 $0^0 = 1$이어서 섬유의 개수는 $1 - 2 + 1 = 0$이 되고, 전사의 개수의 (1)로 바르게 세면 답 $3 \cdot 0 = 0$이 나온다.
:::

:::exercise[교집합의 크기가 겹친 개수에만 달리지 않을 때]
$X = \{1, \dots, 6\}$, $A_1 = \{2, 4, 6\}$(짝수), $A_2 = \{3, 6\}$($3$의 배수)이라 하자. 누군가 [[inclusion-exclusion-principle|포함배제 원리]]의 (4)를 $m_0 = 6$, $m_1 = |A_1| = 3$, $m_2 = |A_1 \cap A_2| = 1$로 써서 "$2$로도 $3$으로도 나누어지지 않는 원소는 $6 - 2 \cdot 3 + 1 = 1$개"라고 했다. 이 셈이 틀린 까닭을 (4)의 가정으로 설명하고, 바른 개수를 구하라.
:::

:::solution
[[inclusion-exclusion-principle|포함배제 원리]]의 (4)는 모든 $J \subseteq \{1, 2\}$에서 $|A_J| = m_{|J|}$인 함수 $m$이 있다고 가정한다. 여기서 $J = \{1\}$과 $J = \{2\}$는 둘 다 $|J| = 1$인데 $|A_{\{1\}}| = |A_1| = 3$이고 $|A_{\{2\}}| = |A_2| = 2$이므로, $m_1$을 어떻게 정해도 두 등식이 함께 성립하지 않는다. 그래서 (4)를 쓸 수 없고, $A_2$의 크기 자리에 $A_1$의 크기를 쓴 셈은 근거가 없다.

교집합의 크기를 모두 쓰는 (3)의 (i)로 세면, $A_\emptyset = X$, $A_{\{1, 2\}} = A_1 \cap A_2 = \{6\}$이므로
$$
\begin{aligned}
|X - U| &= |X| - |A_1| - |A_2| + |A_{\{1, 2\}}| \\
&= 6 - 3 - 2 + 1 = 2
\end{aligned}
$$
이다. 실제로 $X - U = \{1, 5\}$이다. 위의 셈은 $|A_2|$를 $1$만큼 크게 넣어 $1$만큼 작은 답을 냈다.
:::
