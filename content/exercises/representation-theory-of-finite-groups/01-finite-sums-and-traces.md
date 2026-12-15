---
written_by: Claude
status: reviewed
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "18장 Character of the Induced Representation, Theorem 18.1 의 증명 마지막 문장 (p.83) — 문제 '잉여류마다 값이 같은 함수의 합'의 1과 같은 발상(잉여류마다 원소가 |H|개라서 G 위의 합이 잉여류 위의 합의 |H|배가 된다)"
added: 2026-11-26
---

:::exercise[ℤ₆ 위의 두 치환과 자리를 옮기는 사상]
$X$를 집합 $\mathbb{Z}_6$이라 하고, 함수 $\sigma, \tau : X \to X$를 모든 $P \in X$에서
$$
\sigma(P) = [5]P, \qquad \tau(P) = P + [3]
$$
으로 정하자. 체는 $\mathbb{C}$이다.

1. $\sigma$, $\tau$, $\sigma\tau = \sigma \circ \tau$의 값을 $[0], \dots, [5]$에서 모두 구하고, $\sigma$와 $\tau$가 $S_X$의 원소임을 보여라.
2. $\operatorname{tr} L_\sigma$, $\operatorname{tr} L_\tau$, $\operatorname{tr}(L_\sigma \circ L_\tau)$를 구하라.
3. $L_\sigma(e_{[1]} + 2e_{[2]})$를 한 점의 함수들로 나타내라.
:::

:::solution
1. [[integers-modulo-n|법 n의 정수]]의 (2)에 의해 $[5][r] = [5r]$이고 $[r] + [3] = [r + 3]$이며, 같은 항목의 (1)에 의해 각 값을 $[0], \dots, [5]$ 가운데 하나로 고친다. $\sigma\tau(P) = \sigma(P + [3]) = [5]P + [15] = [5]P + [3]$이다(같은 항목의 (3)).

   | $P$ | $[0]$ | $[1]$ | $[2]$ | $[3]$ | $[4]$ | $[5]$ |
   |---|---|---|---|---|---|---|
   | $\sigma(P)$ | $[0]$ | $[5]$ | $[4]$ | $[3]$ | $[2]$ | $[1]$ |
   | $\tau(P)$ | $[3]$ | $[4]$ | $[5]$ | $[0]$ | $[1]$ | $[2]$ |
   | $\sigma\tau(P)$ | $[3]$ | $[2]$ | $[1]$ | $[0]$ | $[5]$ | $[4]$ |

   $\sigma$의 행과 $\tau$의 행에는 $\mathbb{Z}_6$의 여섯 원소가 한 번씩 나타나므로 $\sigma$, $\tau$는 단사이고 전사이다([[injective-surjective-bijective|단사, 전사, 전단사]]). 따라서 $\sigma, \tau \in S_X$이다.

2. $\sigma$의 고정점은 표에서 $[0]$과 $[3]$의 둘이고, $\tau$와 $\sigma\tau$에는 고정점이 없다. [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (7)의 (ii)에 의해 $L_\sigma \circ L_\tau = L_{\sigma\tau}$이고, (7)의 (iii)에 의해
   $$
   \begin{aligned}
   \operatorname{tr} L_\sigma &= 2 \cdot 1, \\
   \operatorname{tr} L_\tau &= 0 \cdot 1 = 0, \\
   \operatorname{tr}(L_\sigma \circ L_\tau) &= \operatorname{tr} L_{\sigma\tau} = 0
   \end{aligned}
   $$
   이다. [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $2 \cdot 1 = \iota(2)$이므로 $\operatorname{tr} L_\sigma = 2$이다.

3. $L_\sigma$는 선형이므로 $L_\sigma(e_{[1]} + 2e_{[2]}) = L_\sigma e_{[1]} + 2 L_\sigma e_{[2]}$이고, 일반선형군의 (7)의 (i)에 의해 이것은 $e_{\sigma([1])} + 2e_{\sigma([2])} = e_{[5]} + 2e_{[4]}$이다.
:::

:::exercise[군 위에서 두 번 더하기]
$G$가 유한군이고 $e$가 그 항등원이며, $A$가 덧셈 표기로 쓰는 아벨군이고 $f : G \to A$가 함수라 하자.

1. $\displaystyle\sum_{(g, h) \in G \times G} f(gh) = |G| \cdot \sum_{g \in G} f(g)$임을 보여라.
2. $\displaystyle\sum_{(g, h) \in G \times G} f(ghg^{-1}) = |G| \cdot \sum_{g \in G} f(g)$임을 보여라.
3. 1을 써서 집합 $\{(g, h) \in G \times G : gh = e\}$의 원소의 개수가 $|G|$임을 보여라.
:::

:::solution
1. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)에 의해 왼쪽은 $\sum_{g \in G} \sum_{h \in G} f(gh)$이다. $g \in G$를 고정하면 [[sums-over-a-finite-group|유한군 위의 합]]의 (1)에서 그 $h$, $k$를 $g$, $e$로 두어(합의 첨자를 $h$로 바꾸어 읽는다) $\sum_{h \in G} f(gh) = \sum_{h \in G} f(h)$이다. 이 값을 $S$라 하면, 바깥 합은 모든 $g$에서 값이 $S$인 함수의 합이므로 아벨군 값의 합의 (4)의 (iii)에 의해 $|G| \cdot S$이다.

2. 같은 방법으로 왼쪽은 $\sum_{g \in G} \sum_{h \in G} f(ghg^{-1})$이고, $g$를 고정하면 유한군 위의 합의 (3)에서 그 $h$를 $g$로 두어 안쪽 합은 $\sum_{h \in G} f(h) = S$이다. 따라서 합은 $|G| \cdot S$이다.

3. $A = \mathbb{Z}$로 두고 $f(e) = 1$, $g \ne e$이면 $f(g) = 0$인 함수 $f : G \to \mathbb{Z}$를 잡는다. 아벨군 값의 합의 (4)의 (iv)에 의해 $\sum_{g \in G} f(g) = f(e) = 1$이므로 1에 의해 $\sum_{(g, h) \in G \times G} f(gh) = |G| \cdot 1 = |G|$이다. 한편 $E = \{(g, h) \in G \times G : gh = e\}$라 하면, 아벨군 값의 합의 (7)의 (iii)에 의해 (밖에서 값이 $0$이므로) 왼쪽은 $\sum_{(g, h) \in E} f(gh)$이고, $E$ 위에서 값이 늘 $1$이므로 (4)의 (iii)에 의해 $|E| \cdot 1 = |E|$이다. 따라서 $|E| = |G|$이다.
:::

:::exercise[잉여류마다 값이 같은 함수의 합]
$G$가 유한군이고 $H$가 $G$의 부분군이며, $A$가 덧셈 표기로 쓰는 아벨군이라 하자. $\varphi : G/H \to A$가 함수이고 $f : G \to A$가 모든 $g \in G$에서 $f(g) = \varphi(gH)$인 함수라 하자.

1. $\displaystyle\sum_{g \in G} f(g) = |H| \cdot \sum_{C \in G/H} \varphi(C)$임을 보여라.
2. $G = \mathbb{Z}_6$(덧셈군), $H = \{[0], [3]\}$이고 $A = \mathbb{Z}$이며 $f$가 $[0], [1], [2], [3], [4], [5]$에서 차례로 $0, 1, 2, 0, 1, 2$인 함수일 때, $f$가 위의 가정을 만족하는 $\varphi$를 하나 적고 1의 양변을 각각 계산하여 맞추어 보아라.
:::

:::solution
1. [[sums-over-a-finite-group|유한군 위의 합]]의 (4)에 의해 $\sum_{g \in G} f(g) = \sum_{C \in G/H} \sum_{g \in C} f(g)$이다. $C \in G/H$를 고정하고 $C = aH$인 $a \in G$를 잡자. $g \in C$이면 [[left-coset|왼쪽 잉여류]]의 (3)에서 (iii)이 (i)을 주므로 $aH = gH$, 곧 $gH = C$이고 $f(g) = \varphi(C)$이다. 따라서 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iii)에 의해 $\sum_{g \in C} f(g) = |C| \cdot \varphi(C)$이고, 왼쪽 잉여류의 (6)에 의해 $|C| = |aH| = |H|$이다. 그러므로 아벨군 값의 합의 (4)의 (ii)에 의해
   $$
   \begin{aligned}
   &\sum_{C \in G/H} |H| \cdot \varphi(C) \\
   &\quad = |H| \cdot \sum_{C \in G/H} \varphi(C)
   \end{aligned}
   $$
   이다.

2. $H$는 $[0] + [0] = [0]$, $[0] + [3] = [3] + [0] = [3]$, $[3] + [3] = [6] = [0]$이므로 덧셈에 닫혀 있고, $[0]$을 품으며, $-[3] = [3]$([[integers-modulo-n|법 n의 정수]]의 (4))이므로 부분군이다. 왼쪽 잉여류의 (8)의 덧셈 표기로 왼쪽 잉여류는
   $$
   \begin{aligned}
   [0] + H &= \{[0], [3]\}, \\
   [1] + H &= \{[1], [4]\}, \\
   [2] + H &= \{[2], [5]\}
   \end{aligned}
   $$
   이고, $[3] + H$, $[4] + H$, $[5] + H$는 차례로 앞의 셋과 같다. 따라서 $G/H$는 이 세 집합으로 이루어진다. $\varphi$를 이 셋에서 차례로 $0$, $1$, $2$로 두면, 표에서 모든 $g$에서 $f(g) = \varphi(g + H)$이다. 왼쪽은 $0 + 1 + 2 + 0 + 1 + 2 = 6$이고, 오른쪽은 $|H| \cdot (0 + 1 + 2) = 2 \cdot 3 = 6$이다.
:::

:::exercise[제곱이 항등사상인 사상의 대각합]
$V$가 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $n = \dim_{\mathbb{C}} V$이며, $T \in L(V, V)$가 $T \circ T = i_V$를 만족한다고 하자. $P = \tfrac{1}{2}(i_V + T)$로 두고 $r = \dim_{\mathbb{C}} \operatorname{Ran} P$라 하자.

1. $P \circ P = P$이고 $\operatorname{Ran} P = \{v \in V : Tv = v\}$임을 보여라.
2. $0 \le r \le n$이고 $\operatorname{tr} T = \iota(2r - n)$임을 보여라. 특히 $\operatorname{tr} T$는 $-n$ 이상 $n$ 이하이고 $n$과 홀짝이 같은 정수 $m$의 $\iota(m)$이다.
3. $\operatorname{tr} T = \iota(n)$이면 $T = i_V$임을 보여라.
:::

:::solution
연산은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 벡터공간 $L(V, V)$의 것이다(그 (1)).

1. 그 (2)의 (i), (ii), (iii)에 의해
   $$
   \begin{aligned}
   &P \circ P \\
   &\quad = \tfrac{1}{4}(i_V + T) \circ (i_V + T) \\
   &\quad = \tfrac{1}{4}(i_V + T + T + T \circ T) \\
   &\quad = \tfrac{1}{4}(2 i_V + 2T) = P
   \end{aligned}
   $$
   이다. $Tv = v$이면 $Pv = \tfrac{1}{2}(v + v) = v$이므로 $v \in \operatorname{Ran} P$이다. 거꾸로 $v = Pw$이면
   $$
   \begin{aligned}
   Tv &= \tfrac{1}{2}(Tw + T(Tw)) \\
   &= \tfrac{1}{2}(Tw + w) = v
   \end{aligned}
   $$
   이다.

2. 1에 의해 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (6)을 $P$에 쓸 수 있다. (6)의 (i)에 의해 $\operatorname{Ker} P$와 $\operatorname{Ran} P$는 $P$-불변이고 $\operatorname{Ker} P + \operatorname{Ran} P = V$, $\operatorname{Ker} P \cap \operatorname{Ran} P = \{0_V\}$이므로, (5)의 (i)에 의해 $n = \dim_{\mathbb{C}} \operatorname{Ker} P + r$이다. 차원은 $0$ 이상이므로 $0 \le r \le n$이다.

   $2P = i_V + T$이므로 $T = 2P - i_V$이고, 대각합의 (3)의 (i), (iii)과 (6)의 (ii)에 의해
   $$
   \begin{aligned}
   \operatorname{tr} T &= 2 \operatorname{tr} P - \operatorname{tr} i_V \\
   &= 2\,(r \cdot 1) - n \cdot 1 \\
   &= (2r - n) \cdot 1
   \end{aligned}
   $$
   이다. [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $(2r - n) \cdot 1 = \iota(2r - n)$이다. $m = 2r - n$이라 하면 $0 \le r \le n$에서 $-n \le m \le n$이고, $n - m = 2(n - r)$은 짝수이다.

3. $\iota(2r - n) = \iota(n)$이면 [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이므로 $2r - n = n$, 곧 $r = n$이다. 2의 등식에서 $\dim_{\mathbb{C}} \operatorname{Ker} P = 0$이므로 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\operatorname{Ker} P = \{0_V\}$이다. $\operatorname{Ker} P + \operatorname{Ran} P = V$이므로 $V = \operatorname{Ran} P$이고, 1에 의해 모든 $v \in V$에서 $Tv = v$, 곧 $T = i_V$이다. ($n = 0$이면 $V = \{0_V\}$이고 이 결론은 늘 참이다.)
:::

:::exercise[켤레인 치환의 고정점을 대각합으로 세기]
$X$가 유한집합이고 $\sigma, \tau \in S_X$라 하자. 치환 $\pi \in S_X$의 고정점의 집합을 이 문제에서 $\operatorname{Fix}(\pi) = \{x \in X : \pi(x) = x\}$로 쓴다. 체 $\mathbb{C}$ 위의 사상 $L_\pi : \mathbb{C}^X \to \mathbb{C}^X$와 그 대각합만을 써서
$$
|\operatorname{Fix}(\sigma\tau\sigma^{-1})| = |\operatorname{Fix}(\tau)|
$$
임을 보여라.
:::

:::solution
[[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (7)의 (ii)에 의해 $L_\sigma \in GL(\mathbb{C}^X)$이고
$$
\begin{aligned}
L_{\sigma\tau\sigma^{-1}} &= L_\sigma \circ L_\tau \circ L_{\sigma^{-1}} \\
&= L_\sigma \circ L_\tau \circ (L_\sigma)^{-1}
\end{aligned}
$$
이다. [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)에 의해 $\mathbb{C}^X$는 유한차원이고, $L_\sigma$는 동형사상이므로 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (4)에 의해 $\operatorname{tr} L_{\sigma\tau\sigma^{-1}} = \operatorname{tr} L_\tau$이다. 일반선형군의 (7)의 (iii)에 의해 이것은
$$
|\operatorname{Fix}(\sigma\tau\sigma^{-1})| \cdot 1 = |\operatorname{Fix}(\tau)| \cdot 1
$$
이고, [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 양변은 각각 $\iota(|\operatorname{Fix}(\sigma\tau\sigma^{-1})|)$, $\iota(|\operatorname{Fix}(\tau)|)$이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이므로 두 정수는 같다.
:::

:::exercise[부분군이 아닌 부분집합으로 나눈 합]
[[sums-over-a-finite-group|유한군 위의 합]]의 (4)에서 $H$가 부분군이라는 가정을 뺄 수 없음을 보이자. $G = \mathbb{Z}_3$(덧셈군), $H = \{[0], [1]\}$이라 하고, $\mathcal{C} = \{g + H : g \in G\}$라 하자. 여기서 $g + H = \{g + h : h \in H\}$이다.

1. $H$가 $G$의 부분군이 아님을 보여라.
2. $\mathcal{C}$의 원소를 모두 구하고, $\mathcal{C}$가 원소를 $3$개 갖는 집합임을 보여라.
3. 모든 값이 $1$인 함수 $f : G \to \mathbb{Z}$에 대하여 $\sum_{g \in G} f(g)$와 $\sum_{C \in \mathcal{C}} \sum_{g \in C} f(g)$를 계산하여 둘이 다름을 보여라.
:::

:::solution
1. $[1] + [1] = [2]$([[integers-modulo-n|법 n의 정수]]의 (2))이고, 같은 항목의 (1)에 의해 $[2] \ne [0]$, $[2] \ne [1]$이므로 $[2] \notin H$이다. $H$는 덧셈에 닫혀 있지 않으므로 부분군이 아니다.

2. 법 $3$의 계산으로
   $$
   \begin{aligned}
   [0] + H &= \{[0], [1]\}, \\
   [1] + H &= \{[1], [2]\}, \\
   [2] + H &= \{[2], [0]\}
   \end{aligned}
   $$
   이다. 첫째는 $[2]$를 품지 않고 둘째와 셋째는 품으며, 둘째는 $[0]$을 품지 않고 셋째는 품으므로, 세 집합은 서로 다르다. 따라서 $\mathcal{C}$는 원소를 $3$개 갖는다.

3. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iii)에 의해 $\sum_{g \in G} f(g) = |G| \cdot 1 = 3$이다. 같은 이유로 $\mathcal{C}$의 각 원소 $C$에서 $\sum_{g \in C} f(g) = |C| = 2$이므로, 다시 (4)의 (iii)에 의해 $\sum_{C \in \mathcal{C}} \sum_{g \in C} f(g) = 3 \cdot 2 = 6$이다. $3 \ne 6$이다. $\mathcal{C}$의 원소들은 서로 겹치므로(예를 들어 $[1]$은 처음 두 집합에 함께 든다) $G$의 분할이 아니고, 원소마다 두 번씩 세어진다.
:::
