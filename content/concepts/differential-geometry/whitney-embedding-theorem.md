---
title: 휘트니의 매장 정리
title_en: "Whitney's Embedding Theorem"
aliases: ["휘트니 매장 정리", "약한 휘트니 매장 정리", "고유 매장", "weak Whitney embedding theorem", "proper embedding"]
kind: theorem
field: differential-geometry
msc: ["57R40", "58A05"]
level: grad
summary: "모든 콤팩트한 m차원 다양체는 2m+1차원 유클리드 공간에, 모든 m차원 다양체는 4m+3차원 유클리드 공간에 닫힌 부분다양체로 매장된다는 것을 증명한다. 사드 정리로 사영할 방향을 고르고, 고유한 함수로 콤팩트한 조각들을 이어 붙인다."
requires: [embedded-and-abstract-manifolds-agree, submanifold-of-an-abstract-manifold, constant-rank-theorem, tangent-bundle-of-an-abstract-manifold, differential-and-curves, smooth-partition-of-unity-on-a-manifold, compact-exhaustion-of-a-manifold, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, sard-theorem-for-manifolds, smooth-bump-functions, rationals-are-countable, operations-on-countable-sets, compact-space, continuous-image-of-compact, mean-value-inequality, rn-identifications-and-concatenation, smooth-manifold-in-rn]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Proposition 5.40, p. 122–123; Proposition 6.7, Corollary 6.8, p. 135"
    checked: original
    note: "(3)은 이 세 명제를 따른다. 출처는 경계가 있는 콤팩트 다양체까지 다루고, 사영 방향을 구면에서 고르며, 매장 전체가 열린집합이라는 것을 인용한다. 이 항목은 방향을 아핀 좌표 q 로 적고 열려 있다는 것을 (2)에서 직접 증명한다. 출처의 정리는 콤팩트한 경우이고, (4)의 콤팩트하지 않은 경우는 (2)를 조각마다 써서 잇는다."
  - ref: seri-analysis-on-manifolds
    loc: "Embeddings, submersions and immersions, 3-submanifolds.tex:427–430"
    checked: original
    note: "ℝ²ᵐ 에 매장된다는 더 강한 정리를 증명 없이 언급하는 곳이다. 이 항목은 그 정리를 쓰지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
매장과 잠김은 [[constant-rank-theorem|계수 정리]]의 것이고 고유 사상은 [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]]의 것이다. $M$은 $m$차원 다양체이다.

**사영.** $n \ge 2$이고 $q \in \mathbb{R}^{n-1}$일 때, $y \in \mathbb{R}^{n-1}$, $t \in \mathbb{R}$인 $\mathbb{R}^n$의 원소 $(y, t)$를
$$
\pi_q(y, t) = y - tq
$$
로 보내는 선형사상을 $\pi_q : \mathbb{R}^n \to \mathbb{R}^{n-1}$이라 한다. 핵은 $(q, 1)$의 실수배 전체이다.

다음이 성립한다.

1. (차원이 낮은 상) $X$가 $d$차원 다양체이고 $d < e$이며 $\phi : X \to \mathbb{R}^e$가 매끄러우면 $\mathbb{R}^e - \phi(X)$는 $\mathbb{R}^e$에서 조밀하다.
2. (차원을 하나 낮추기) $n \ge 2m + 2$이고 $g : M \to \mathbb{R}^n$이 매끄러우며 $K \subseteq M$이 콤팩트하다고 하자. $g$가 $K$에서 단사이고 모든 $p \in K$에서 $d_pg$가 단사이면, $\pi_q \circ g$도 그러한 $q \in \mathbb{R}^{n-1}$ 전체의 집합은 $\mathbb{R}^{n-1}$에서 조밀한 열린집합이다.
3. (콤팩트한 경우) $M$이 콤팩트하면 매장 $M \to \mathbb{R}^{2m+1}$이 있다.
4. (일반) 고유 사상인 매장 $M \to \mathbb{R}^{4m+3}$이 있다. 따라서 모든 $m$차원 다양체는 $\mathbb{R}^{4m+3}$의 닫힌 부분다양체와 미분동형이고, 이것은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]이다.
:::

:::english
Let $M$ be a smooth $m$-manifold. For $q \in \mathbb{R}^{n-1}$ let $\pi_q : \mathbb{R}^n \to \mathbb{R}^{n-1}$, $\pi_q(y, t) = y - tq$, the projection along $(q, 1)$.

1. (Images of low dimension) If $X$ is a $d$-manifold, $d < e$ and $\phi : X \to \mathbb{R}^e$ is smooth, then $\mathbb{R}^e - \phi(X)$ is dense.
2. (Lowering the dimension by one) Let $n \ge 2m + 2$, $g : M \to \mathbb{R}^n$ smooth and $K \subseteq M$ compact, with $g$ injective on $K$ and $d_pg$ injective for $p \in K$. The set of $q$ for which $\pi_q \circ g$ has the same two properties is open and dense in $\mathbb{R}^{n-1}$.
3. (Compact case) A compact $M$ embeds in $\mathbb{R}^{2m+1}$.
4. (General case) Every $M$ has a proper embedding into $\mathbb{R}^{4m+3}$. So every $m$-manifold is diffeomorphic to a closed submanifold of $\mathbb{R}^{4m+3}$.
:::

## 직관

다양체를 둘레의 공간 없이 정의했더니 더 많은 것이 생겼을까요. 이 정리는 미분동형까지 보면 그렇지 않다고 답합니다. 모든 다양체는 어떤 유클리드 공간의 닫힌 부분다양체이므로, [[embedded-and-abstract-manifolds-agree|ℝᴺ 안의 다양체와의 일치]]의 옮기기 원리를 늘 쓸 수 있습니다.

콤팩트하면 차트가 유한 개로 충분합니다. 각 차트의 좌표에 범프 함수를 곱해 모두 나란히 적으면 매장이 되지만 차원이 큽니다. 그래서 한 방향을 따라 그림자를 떨어뜨려 차원을 줄입니다. 그림자에서 두 점이 겹치는 방향은 두 점을 잇는 방향이고 그런 방향은 $2m$개의 매개변수로 모두 나옵니다. 방향 전체의 차원이 $2m$보다 크면 겹치지 않는 방향이 남습니다.

콤팩트하지 않으면 멀리 갈수록 커지는 고유한 함수 $f$로 $M$을 콤팩트한 띠 $j \le f \le j + 1$로 자릅니다. 띠마다 $\mathbb{R}^{2m+1}$로 가는 좋은 사상이 있고, 이웃한 띠가 섞이지 않도록 짝수 번째와 홀수 번째를 따로 모읍니다. 높이 $f$까지 함께 적으면 $1 + 2(2m+1) = 4m + 3$개의 좌표입니다. 더 공을 들이면 $2m + 1$까지, 또 $2m$까지도 줄일 수 있다는 것이 알려져 있지만, 옮기기 원리에는 어느 차원이든 괜찮습니다.

## 증명

:::idea
나쁜 $q$는 $q = z'/z_n$ 꼴로 나온다. $z = (z', z_n)$은 $g$의 두 값의 차이거나 미분의 값이고, 둘 다 $2m$차원 다양체가 매개한다.
:::

:::hint
열려 있다는 것은 콤팩트한 $K$에서 $\lVert \pi_q(g(p)) - \pi_q(g(p')) \rVert$가 가까운 두 점에서는 거리의 상수배 이상이고 먼 두 점에서는 양의 상수 이상이라는 데서 나온다.
:::

:::hint
(4)에서 $f(p) = f(p')$이면 두 점은 같은 띠에 있다. 그 띠에서 짝수 번째와 홀수 번째 합 가운데 하나는 그 띠의 사상과 같다.
:::

:::proof
**(1).** $X = \emptyset$이면 분명하다. 아니면 $X$의 가산 아틀라스 $(U_j, x_j)$에 자연수의 번호를 붙이고
$$
\begin{aligned}
Z &= \{x_j(p) \frown je_1 : j,\ p \in U_j\} \\
&\subseteq \mathbb{R}^{d+1}
\end{aligned}
$$
이라 하자. $j$마다 $\{u \frown te_1 : |t - j| < 1/2\}$ 안에서 $Z$는 열린집합 $x_j(U_j)$와 점 $j$의 곱이므로, $Z$는 $\mathbb{R}^{d+1}$ 안의 $d$차원 다양체이다. $u \frown je_1$을 $\phi(x_j^{-1}(u))$로 보내는 $Z \to \mathbb{R}^e$는 매끄럽고 상은 $\phi(X)$이다. [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (6)에 의해 그 여집합은 조밀하다.

**(2).** $g = (g', \tau)$, $g' : M \to \mathbb{R}^{n-1}$, $\tau : M \to \mathbb{R}$로 쓴다.

*조밀.* $M \times M$의 열린 부분집합 $X_1 = \{(p, p') : \tau(p) \ne \tau(p')\}$과 $TM$의 열린 부분집합 $X_2 = \{(p, v) : d_p\tau(v) \ne 0\}$은 $2m$차원 다양체이고, [[tangent-bundle-of-an-abstract-manifold|접다발]]의 (2)에 의해
$$
\begin{aligned}
\phi_1(p, p') &= \frac{g'(p) - g'(p')}{\tau(p) - \tau(p')}, \\
\phi_2(p, v) &= \frac{d_pg'(v)}{d_p\tau(v)}
\end{aligned}
$$
는 매끄럽다. $2m < n - 1$이므로 서로소인 합 $X_1 \sqcup X_2$에 (1)을 쓰면 두 상의 합집합의 여집합은 조밀하다. $q$가 그 여집합의 점이라 하자. $p, p' \in K$가 서로 다르고 $\pi_q(g(p)) = \pi_q(g(p'))$이면 $g(p) - g(p') = s(q, 1)$인 실수 $s$가 있다. $g$가 $K$에서 단사이므로 $s \ne 0$이고 $q = \phi_1(p, p')$이어서 어긋난다. $p \in K$이고 $v \ne 0$이며 $\pi_q(d_pg(v)) = 0$이면 같은 까닭으로 $q = \phi_2(p, v)$이어서 어긋난다. 곧 $q$는 구하는 것이다.

*열림.* $q$가 구하는 것이고 $h = \pi_q \circ g$라 하자. $q' \in \mathbb{R}^{n-1}$이면 $\pi_{q'} \circ g = h - \tau(q' - q)$이다. $K = \emptyset$이거나 $m = 0$이면 미분에 대한 조건은 언제나 성립하고 $K$는 유한집합이므로, 유한 개의 부등식 $\pi_{q'}(g(p)) \ne \pi_{q'}(g(p'))$은 $q$ 가까이에서 성립한다. $m \ge 1$이라 하자. $a \in K$이면 $a$를 품는 차트 $x$에서 $A = D(h \circ x^{-1})(x(a))$는 단사이므로 $\lVert Aw \rVert \ge 2c\lVert w \rVert$인 $c > 0$이 있다. $x(a)$를 중심으로 하는 작은 공 $B$에서 $\lVert D(h \circ x^{-1})(u) - A \rVert \le c$이고 $\lVert D(\tau \circ x^{-1})(u) \rVert \le C$인 $C > 0$이 있다. [[mean-value-inequality|평균값 부등식]]을 $h \circ x^{-1} - A$와 $\tau \circ x^{-1}$에 쓰면 $u, u' \in B$에서
$$
\begin{aligned}
&\lVert h(x^{-1}(u)) - h(x^{-1}(u')) \rVert \\
&\quad \ge c\lVert u - u' \rVert, \\
&|\tau(x^{-1}(u)) - \tau(x^{-1}(u'))| \\
&\quad \le C\lVert u - u' \rVert
\end{aligned}
$$
이다. 따라서 $\lVert q' - q \rVert < c/C$이면 $\pi_{q'} \circ g$는 $a$를 품는 열린집합 $G_a = x^{-1}(B)$에서 단사이고 $G_a$의 점에서 미분이 단사이다. 이런 성질을 갖는, $K$의 점을 품는 열린집합과 양수의 짝 가운데 유한 개 $(G_1, \varepsilon_1), \dots, (G_r, \varepsilon_r)$의 열린집합이 $K$를 덮는다. $K \times K - \bigcup_i G_i \times G_i$는 콤팩트하고 그 위에서 $\lVert h(p) - h(p') \rVert > 0$이므로 그 값은 어떤 $\delta > 0$ 이상이다. $K$에서 $|\tau| \le R$인 $R > 0$을 잡는다. $\lVert q' - q \rVert$가 모든 $\varepsilon_i$와 $\delta/(2R)$보다 작으면, $K$의 서로 다른 두 점은 한 $G_i$에 함께 들거나 $h$의 값의 차가 $\delta$ 이상이고, 어느 쪽이든 $\pi_{q'} \circ g$의 값이 다르다. $K$의 점에서 미분이 단사라는 것은 $G_i$에서 보았다.

**조각의 사상.** $M \ne \emptyset$, $m \ge 1$이라 하고 [[compact-exhaustion-of-a-manifold|콤팩트 소진과 국소 유한 덮개]]의 공의 열 $(U_k, x_k, c_k, r_k)$와, 자연수 $n$마다 $\mathbb{Q}$의 [[rationals-are-countable|번호 매김]] 하나에서 식으로 얻는 $\mathbb{Q}^n$의 번호 매김을 정해 둔다. 콤팩트 집합 $K \subseteq M$마다 다음을 만족하는 매끄러운 $g_K : M \to \mathbb{R}^{2m+1}$이 이 자료에서 정해짐을 보이자: $g_K$는 $K$에서 단사이고 모든 $p \in K$에서 $d_pg_K$는 단사이다.

$K \subseteq B_1 \cup \cdots \cup B_s$인 가장 작은 자연수 $s$를 잡는다. $\lambda_k$를 $C(c_k, r_k)$와 $B(c_k, 2r_k)$의 [[smooth-bump-functions|범프 함수]]와 $x_k$의 합성을 $U_k$ 밖에서 $0$으로 넓힌 것이라 하자. $\lambda_k$와, $\lambda_kx_k$를 $U_k$ 밖에서 $0$으로 넓힌 것은 받침이 $\overline{B_k'}$에 들므로 매끄럽다.
$$
\begin{aligned}
&g = (\lambda_1x_1, \lambda_1, \dots, \lambda_sx_s, \lambda_s) \\
&\quad : M \to \mathbb{R}^{s(m+1)}
\end{aligned}
$$
로 두자. $p, p' \in K$이고 $g(p) = g(p')$이라 하고 $p \in B_k$인 $k$를 잡으면 $\lambda_k(p') = \lambda_k(p) = 1$이므로 $p' \in U_k$이고 $x_k(p') = x_k(p)$, 곧 $p = p'$이다. $B_k$에서 $\lambda_kx_k = x_k$이므로 $d_pg$는 단사이다. $s(m+1) < 2m + 1$이면 $0$을 덧붙여 $\mathbb{R}^{2m+1}$로 가는 사상으로 본다. $s(m+1) > 2m + 1$이면 (2)를 되풀이하며, 번호 매김에서 처음 나오는 조건에 맞는 유리수 점 $q$를 차례로 골라 $2m + 1$차원까지 낮춘다. 조밀한 열린집합에는 유리수 점이 있다.

**(3).** $M = \emptyset$이면 빈 사상이다. $m = 0$이면 $M$은 유한집합이고 점에 번호를 붙여 $\mathbb{R}^1$의 서로 다른 점으로 보낸다. $m \ge 1$이면 $g_M$은 단사 잠김이고, 계수 정리의 (6)에 의해 매장이다.

**(4).** $M = \emptyset$이면 빈 사상이다. $m = 0$이면 $M$의 점은 열린집합이고 가산 개이므로 번호 $j$인 점을 $(j, 0, 0) \in \mathbb{R}^3$으로 보낸다. 콤팩트 집합의 역상이 유한집합이므로 고유 사상이다. $m \ge 1$이라 하자. 다양체의 매끄러운 단위분할의 (5)의 $f \ge 1$을 잡고 자연수 $j$마다
$$
A_j = \{p \in M : j \le f(p) \le j + 1\}
$$
로 두면 $A_j$는 콤팩트하고 $M = \bigcup_j A_j$이다. $g_j = g_{A_j}$라 하자. 매끄러운 범프 함수의 (3)의 이음 함수 둘의 곱으로, $[-\frac14, \frac54]$에서 $1$이고 $(-\frac13, \frac43)$ 밖에서 $0$인 매끄러운 $\sigma : \mathbb{R} \to [0, 1]$을 만들고 $\beta_j = \sigma(f - j)$라 하자. $\beta_j(p) \ne 0$이면 $j - \frac13 < f(p) < j + \frac43$이므로, 점마다 그 근방에서 유한 개의 $\beta_j$만 $0$이 아니다.
$$
\begin{aligned}
&F = \Bigl(f,\ \sum_{j \text{ 짝수}} \beta_jg_j,\ \sum_{j \text{ 홀수}} \beta_jg_j\Bigr) \\
&\quad : M \to \mathbb{R}^{4m+3}
\end{aligned}
$$
은 매끄럽다. $C$가 콤팩트하면 $F^{-1}(C)$는 콤팩트 집합 $\{p : f(p) \le c\}$의 닫힌 부분집합인 $c$가 있으므로 $F$는 고유 사상이다.

$p \in A_j$라 하자. $f(p)$의 근방 $(j - \frac14, j + \frac54)$에서 $\beta_j = 1$이고, $j$와 홀짝이 같은 $i \ne j$에서는 $i \le j - 2$이면 $i + \frac43 \le j - \frac23$, $i \ge j + 2$이면 $i - \frac13 \ge j + \frac53$이므로 $\beta_i = 0$이다. 그래서 열린집합 $\{j - \frac14 < f < j + \frac54\}$에서 $j$와 홀짝이 같은 쪽의 합은 $g_j$와 같다. $d_pg_j$가 단사이므로 $d_pF$도 단사이다. $F(p) = F(p')$이면 $f(p') = f(p)$이므로 $p' \in A_j$이고 $g_j(p) = g_j(p')$이므로 $p = p'$이다. 곧 $F$는 고유 사상인 단사 잠김이고, 계수 정리의 (6)에 의해 상이 닫힌 매장이다. 마지막 문장은 ℝᴺ 안의 다양체와의 일치의 (6)이다.
:::

## 예시와 반례

:::example[실사영평면]
(3)에 의해 $\mathbb{R}\mathrm{P}^2$는 $\mathbb{R}^5$에 매장됩니다. 식으로 적은 매장도 있습니다. $[z]$를 $zz^T$의 성분으로 보내는 사상은 대칭행렬의 공간 $\mathbb{R}^6$으로 가는 단사 잠김이고, 대각합이 $1$이므로 상은 $5$차원 아핀 부분공간에 듭니다. 단사인 까닭은 $zz^T$의 상이 직선 $\mathbb{R}z$이기 때문입니다. 잠김인 까닭은 $w \perp z$, $w \ne 0$일 때 $(wz^T + zw^T)z = w \ne 0$이기 때문입니다.
:::

:::counterexample[잘못 고른 방향]
$\mathbb{R}^3$의 원 $(\cos\theta, 0, \sin\theta)$을 $q = (0, 0)$으로 사영하면 선분 $[-1, 1] \times \{0\}$이 되어 단사가 아닙니다. 방향 $(0, 0, 1)$은 $\theta$와 $-\theta$인 두 점을 잇는 방향입니다. $q = (0, 1)$이면 $(\cos\theta, -\sin\theta)$이므로 매장입니다.
:::

:::counterexample[$n = 2m + 1$이면 비는 방향의 집합]
(2)에서 $n \ge 2m + 2$를 $n = 2m + 1$로 낮추면 결론이 거짓일 수 있습니다. $m = 1$이고 $K \subseteq \mathbb{R}^3$이 두 선분 $\{(t, 0, 0) : |t| \le 1\}$과 $\{(0, s, 1) : |s| \le 1\}$의 합집합이며 $M$은 두 선분을 조금 늘인 열린 선분의 합집합, $g$는 포함사상이라 합시다. $\pi_q(t, 0, 0) = (t, 0)$이고 $\pi_q(0, s, 1) = (-q_1, s - q_2)$이므로, $|q_1| \le 1$이고 $|q_2| \le 1$이면 $t = -q_1$, $s = q_2$인 두 점이 겹칩니다. 구하는 $q$의 집합은 이 정사각형과 만나지 않으므로 조밀하지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{R}$ 안의 열린구간 $(0, 1)$의 포함사상은 (4)의 결론에 맞는 매장인가? 맞지 않으면 어떤 매장이 맞는가?]
고유 사상이 아니고 상이 닫혀 있지 않으므로 맞지 않습니다. $f(t) = \frac{1}{t(1-t)}$을 더한 $t \to (t, f(t))$는 고유한 매장입니다. $f \le c$인 $t$의 집합이 콤팩트하기 때문입니다.
:::

:::check[(4)의 증명에서 짝수 번째와 홀수 번째를 나누지 않고 $(f, \sum_j \beta_jg_j)$로 두면 어디가 막히는가?]
$f(p)$가 $j + 1$에 가까우면 $\beta_j$와 $\beta_{j+1}$이 둘 다 $0$이 아니므로 합이 $\beta_jg_j + \beta_{j+1}g_{j+1}$이 됩니다. 이 합은 $g_j$나 $g_{j+1}$이 단사라는 것만으로는 단사라고 할 수 없습니다.
:::
