---
title: 콤팩트 작용소의 리스 이론
title_en: Riesz Theory of Compact Operators
aliases: [리스 이론, 리스–샤우더 이론, 핵과 상의 사슬, Riesz theory, Riesz–Schauder theory, ascent and descent]
kind: theorem
field: functional-analysis
msc: ["47A53", "47B07", "47A55"]
level: grad
summary: 정렬 가분인 바나흐 공간의 콤팩트 작용소 K 와 0 이 아닌 λ 에 대하여 S = λi − K 의 상은 닫혀 있고, 거듭제곱의 핵은 커지다가, 상은 작아지다가 같은 번째에서 멈춘다. 공간은 유한차원인 핵과 닫힌 상의 직합이 되고 상에서는 S 의 역이 유계이다. 따라서 S 는 단사이면 전사이고, 핵의 차원과 상의 여차원이 같다.
requires: [normed-space, banach-space, well-orderably-separable-space, space-of-bounded-operators, compact-operator, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, invertible-operators-and-neumann-series, distance-to-a-set, internal-direct-sum-of-submodules, quotient-module, dimension-over-a-field, compact-unit-ball-and-finite-dimension, norms-on-finite-dimensional-spaces, closed-sets-selection-theorem, totally-bounded-sets-and-compact-operators, quotient-of-a-normed-space, operators-bounded-below, three-principles-of-banach-spaces, rank-nullity-over-a-field]
proof: full
sources:
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "antilipschitz_of_not_hasEigenvalue, exists_seq, hasEigenvalue_or_mem_resolventSet (Analysis/Normed/Operator/Compact/FredholmAlternative.lean:57, 128, 166)"
    checked: original
    note: "λ 가 고윳값이 아닐 때 λi − K 가 아래에서 어림된다는 것, 상의 사슬에서 서로 떨어진 벡터의 수열을 만드는 것, 단사이면 가역이라는 것에 해당하는 형식 진술이다. 거기서는 λ 가 고윳값이 아닌 경우만 다루고 수열을 선택으로 얻는다. 이 항목은 고윳값인 경우까지 (1)–(4)와 (6)으로 넓히고, 사슬의 길이를 공의 개수로 누른다."
  - ref: arcozzi-functional-analysis
    loc: "Lemma 4.1 (p.93), Theorem 4.4 (pp.96–98), Corollary 4.2 (p.98)"
    checked: original
    note: "리스 보조정리와, 힐베르트 공간에서 단사가 아니면 고윳값이라는 것의 근거이다. 출처의 길은 가분 힐베르트 공간에서 유한 계수 작용소로 어림해 행렬식의 영점으로 바꾸는 것이고 이 항목의 길과 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], $\mathscr{L}(X)$와 거듭제곱 $S^k$는 [[space-of-bounded-operators|유계 작용소의 공간]], 콤팩트 작용소는 [[compact-operator|콤팩트 작용소]], 핵과 상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 가역은 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 것이다. 거리 $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]], 내부 직합과 성분은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], 몫 $X/M$은 벡터공간의 [[quotient-module|몫]], 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다.

$X$가 $\mathbb{K}$ 위의 노름공간, $K : X \to X$가 콤팩트 작용소, $\lambda \in \mathbb{K}$이고 $\lambda \ne 0$이라 하자. $S = \lambda i_X - K$라 하고, $0$ 이상인 정수 $k$마다
$$
N_k = \operatorname{Ker} S^k, \qquad R_k = \operatorname{Ran} S^k
$$
라 한다. $N_0 = \{0_X\}$, $R_0 = X$이고 $N_k \subseteq N_{k+1}$, $R_{k+1} \subseteq R_k$이다. 다음이 성립한다.

1. (핵의 사슬) 모든 $N_k$는 유한차원이고, $N_k = N_{k+1}$인 $k$가 있다. $\{Kx : \lVert x \rVert_X \le 1\}$이 반지름이 $|\lambda|/2$인 $m$개의 열린 공으로 덮이면 그런 $k$로 $m$ 이하인 것이 있다. $N_k = N_{k+1}$이면 $j \ge k$인 모든 $j$에서 $N_j = N_k$이다. $X$에 대한 가정은 없다.

아래의 (2)–(6)에서는 $X$가 정렬 가분인 바나흐 공간이라 하고, $N_p = N_{p+1}$인 $0$ 이상인 정수 $p$ 가운데 가장 작은 것을 $p$라 한다.

2. (닫힌 상) 실수 $c > 0$이 있어 모든 $x \in X$에서
   $$
   c \operatorname{dist}(x, \operatorname{Ker} S) \le \lVert Sx \rVert_X
   $$
   이다. 모든 $R_k$는 $X$의 닫힌집합이다.
3. (상의 사슬) $R_k = R_{k+1}$인 것은 정확히 $k \ge p$일 때이다. 곧 두 사슬은 같은 번째에서 멈춘다.
4. (분해) $X$는 $N_p$, $R_p$의 내부 직합이고, $x$를 그 $N_p$-성분으로 보내는 사상은 $\mathscr{L}(X)$의 원소이다. $S$는 $N_p$와 $R_p$를 각각 자기 자신 안으로 보낸다. $S^p$는 $N_p$에서 영사상이고, $S$를 제한한 $R_p \to R_p$는 전단사이며 역함수가 유계 작용소이다.
5. (단사와 전사) 다음은 서로 같은 말이다.
   - (a) $S$는 단사이다.
   - (b) $S$는 전사이다.
   - (c) $S$는 가역이다.
   - (d) $p = 0$이다.
6. (핵과 상의 여차원) $X/\operatorname{Ran} S$는 유한차원이고
   $$
   \dim_{\mathbb{K}} \operatorname{Ker} S = \dim_{\mathbb{K}} (X/\operatorname{Ran} S)
   $$
   이다.
7. (가분인 경우) $X$가 가분 바나흐 공간이면 (2)–(6)이 다른 가정 없이 성립한다.
:::

:::english
The scalars $\mathbb{K}$, normed spaces, Banach spaces, well-orderable separability, $\mathscr{L}(X)$ and powers $S^k$, compact operators, kernels and ranges, the identity $i_X$, invertibility, the distance $\operatorname{dist}$, internal direct sums and components, quotients $X/M$ of vector spaces, and dimension are as in the corresponding entries.

Let $X$ be a normed space over $\mathbb{K}$, $K : X \to X$ a compact operator, $\lambda \in \mathbb{K}$, and $\lambda \ne 0$. Put $S = \lambda i_X - K$ and, for every integer $k \ge 0$,
$$
N_k = \operatorname{Ker} S^k, \qquad R_k = \operatorname{Ran} S^k.
$$
Then $N_0 = \{0_X\}$, $R_0 = X$, $N_k \subseteq N_{k+1}$, and $R_{k+1} \subseteq R_k$. The following hold.

1. (The chain of kernels) Every $N_k$ is finite-dimensional, and there is $k$ with $N_k = N_{k+1}$. If $\{Kx : \lVert x \rVert_X \le 1\}$ is covered by $m$ open balls of radius $|\lambda|/2$, there is such a $k$ with $k \le m$. If $N_k = N_{k+1}$, then $N_j = N_k$ for all $j \ge k$. Nothing is assumed about $X$.

In (2)–(6) below, $X$ is a well-orderably separable Banach space, and $p$ is the least integer $p \ge 0$ with $N_p = N_{p+1}$.

2. (Closed ranges) There is a real number $c > 0$ such that for all $x \in X$
   $$
   c \operatorname{dist}(x, \operatorname{Ker} S) \le \lVert Sx \rVert_X.
   $$
   Every $R_k$ is closed in $X$.
3. (The chain of ranges) $R_k = R_{k+1}$ if and only if $k \ge p$. That is, the two chains stop at the same step.
4. (Decomposition) $X$ is the internal direct sum of $N_p$ and $R_p$, and the map sending $x$ to its $N_p$-component belongs to $\mathscr{L}(X)$. $S$ maps each of $N_p$ and $R_p$ into itself. $S^p$ is zero on $N_p$, and the restriction $R_p \to R_p$ of $S$ is a bijection whose inverse is a bounded operator.
5. (Injectivity and surjectivity) The following are equivalent.
   - (a) $S$ is injective.
   - (b) $S$ is surjective.
   - (c) $S$ is invertible.
   - (d) $p = 0$.
6. (The kernel and the codimension of the range) $X/\operatorname{Ran} S$ is finite-dimensional and
   $$
   \dim_{\mathbb{K}} \operatorname{Ker} S = \dim_{\mathbb{K}} (X/\operatorname{Ran} S).
   $$
7. (The separable case) If $X$ is a separable Banach space, then (2)–(6) hold without further assumptions.
:::

## 직관

유한차원에서는 정사각행렬이 단사인 것과 전사인 것이 같은 말입니다. 무한차원에서는 그렇지 않습니다. 오른쪽 밀기는 단사이지만 전사가 아닙니다. 그런데 $0$이 아닌 상수배의 항등함수에서 콤팩트 작용소를 뺀 것은 다시 행렬처럼 행동합니다. 이 항목은 그 까닭을 핵과 상의 사슬로 설명합니다.

$S$를 거듭하면 핵은 커지고 상은 작아집니다. 만일 핵이 끝없이 커진다면, 앞의 핵에서 거리가 $1$인 단위벡터를 단계마다 하나씩 얻습니다. $K = \lambda i_X - S$는 그 벡터들을 서로 $|\lambda|$ 이상 떨어진 곳으로 보냅니다. 그러나 콤팩트 작용소의 상에는 그렇게 떨어진 점이 몇 개밖에 들어갈 수 없습니다. 상의 사슬도 같은 까닭으로 멈춥니다.

사슬이 멈추면 공간이 둘로 나뉩니다. 한쪽은 $S$를 거듭하면 $0$이 되는 유한차원 부분이고, 다른 쪽에서는 $S$가 가역입니다. 따라서 $S$에서 생기는 문제는 모두 유한차원 부분의 행렬 문제입니다. 행렬에서 핵의 차원과 상의 여차원이 같으므로 전체에서도 같습니다.

[[fredholm-alternative|프레드홀름 양자택일]]은 힐베르트 공간에서 (5)와 (6)에 해당하는 것을 내적과 직교 여공간으로 얻었고, 공간에 아무 가정도 두지 않았습니다. 여기서는 직교 여공간이 없는 바나흐 공간으로 넓히는 대신 정렬 가분을 가정합니다. 두 사슬이 같은 번째에서 멈춘다는 (3)과 분해 (4)는 그 항목에 없던 것입니다.

## 증명

:::idea
(1)은 이웃한 핵 사이의 거리가 $1$인 단위벡터들이 $K$에 의해 서로 멀리 간다는 것이다. (2)는 부등식이 깨질 때 생기는 벡터를 닫힌집합에서 고르는 함수로 정하고 수렴하는 부분수열에서 모순을 얻는다. (3)과 (4)는 두 사슬이 멈춘다는 것에서 나오는 선형대수이다.
:::

:::hint
$i < j$일 때 $Kz_j - Kz_i = \lambda z_j - w$ 꼴로 쓰고 $w$가 작은 부분공간에 든다는 것을 확인하라.
:::

:::hint
(2)에서 $\operatorname{dist}(x, \operatorname{Ker} S) = 1$이고 $\lVert x \rVert_X \le 1$이며 $\lVert Sx \rVert_X \le 1/n$인 $x$ 전체의 집합은 닫힌집합이다.
:::

:::hint
$X = N_r + R_r$는 $S^r x \in R_r = R_{2r}$에서 나온다.
:::

:::proof
$C = \{x \in X : \lVert x \rVert_X \le 1\}$이라 하자. 모든 $k \ge 0$에 대하여 $S^k = \lambda^k i_X - K_k$인 콤팩트 작용소 $K_k : X \to X$가 있다. 실제로 $K_0$은 영사상이고,
$$
\begin{aligned}
S^{k+1} &= (\lambda i_X - K)(\lambda^k i_X - K_k) \\
&= \lambda^{k+1} i_X \\
&\quad - (\lambda K_k + \lambda^k K - K K_k)
\end{aligned}
$$
이며 괄호 안은 콤팩트 작용소의 (3)에 의해 콤팩트 작용소이다.

**(1).** $\lambda^k \ne 0$이므로 콤팩트 작용소의 (8)에 의해 $N_k = \operatorname{Ker}(\lambda^k i_X - K_k)$는 유한차원이다. $N_k = N_{k+1}$이고 $x \in N_{k+2}$이면 $Sx \in N_{k+1} = N_k$이므로 $x \in N_{k+1}$이다. 따라서 $N_{k+2} = N_{k+1}$이고, 귀납법으로 $j \ge k$인 모든 $j$에서 $N_j = N_k$이다.

$K(C)$는 완전유계이므로 반지름이 $|\lambda|/2$인 유한 개의 열린 공으로 덮인다. 그 개수를 $m$이라 하자. $q \ge 1$이 정수이고 $0 \le j < q$인 모든 $j$에서 $N_j \ne N_{j+1}$이라 하자. [[compact-unit-ball-and-finite-dimension|단위 공이 콤팩트인 노름공간은 유한차원이다]]의 (2)를 노름공간 $N_{j+1}$과 그 부분공간 $N_j$에 쓰면, $0 \le j < q$인 $j$마다 $\operatorname{dist}(z_j, N_j) = 1$인 단위벡터 $z_j \in N_{j+1}$이 있다. 유한 개이므로 하나씩 잡을 수 있다. $i < j$이면
$$
\begin{aligned}
&Kz_j - Kz_i = \lambda z_j - w, \\
&w = Sz_j + \lambda z_i - Sz_i
\end{aligned}
$$
이고, $Sz_j \in N_j$, $z_i \in N_{i+1} \subseteq N_j$, $Sz_i \in N_i \subseteq N_j$이므로 $w \in N_j$이다. 따라서
$$
\begin{aligned}
\lVert Kz_j - Kz_i \rVert_X &= |\lambda|\, \lVert z_j - \lambda^{-1}w \rVert_X \\
&\ge |\lambda|
\end{aligned}
$$
이다. 반지름이 $|\lambda|/2$인 열린 공 하나에 든 두 점의 거리는 $|\lambda|$보다 작으므로, $q$개의 점 $Kz_0, \dots, Kz_{q-1}$은 서로 다른 공에 든다. 따라서 $q \le m$이다. $q = m + 1$로는 가정이 성립하지 않으므로 $N_k = N_{k+1}$인 $k \le m$이 있다.

이제부터 $X$는 정렬 가분인 바나흐 공간이다.

**(2).** $N = \operatorname{Ker} S$라 하자. 그런 $c$가 없다고 하자. $n$을 자연수라 하면 $\lVert Sx \rVert_X < (1/n) \operatorname{dist}(x, N)$인 $x$가 있다. 오른쪽이 양수이므로 스칼라배를 하여 $\operatorname{dist}(x, N) = 1$이라 해도 된다. $N$이 유한차원이므로 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (6)에 의해 $\lVert x - v \rVert_X = 1$인 $v \in N$이 있다. $x - v$는
$$
\begin{aligned}
&A_n = \{x \in X : \lVert x \rVert_X \le 1, \\
&\qquad \operatorname{dist}(x, N) = 1, \\
&\qquad \lVert Sx \rVert_X \le 1/n\}
\end{aligned}
$$
의 원소이다. $S$와 거리 함수가 연속이므로 $A_n$은 공집합이 아닌 닫힌집합이다. [[closed-sets-selection-theorem|닫힌집합에서 고르는 함수]]의 (1)의 함수를 $A_n$에 써서 얻은 점을 $x_n$이라 하자. $(x_n)$은 유계이므로 [[totally-bounded-sets-and-compact-operators|완전유계 집합의 폐포와 콤팩트 작용소]]의 (3)의 (i)에 의해 $(Kx_{n_k})$가 어떤 $y$로 수렴하는 첨자열 $(n_k)$가 있다. $Sx_{n_k}$는 $0_X$로 수렴하므로 $x_{n_k} = \lambda^{-1}(Sx_{n_k} + Kx_{n_k})$는 $z = \lambda^{-1}y$로 수렴한다. $S$가 연속이므로 $Sz = 0_X$이고 $z \in N$이다. 그러나 거리 함수가 연속이므로 $\operatorname{dist}(z, N) = 1$이다. 모순이다.

이제 $\operatorname{Ran} S$가 닫힌집합임을 보인다. $N$은 닫힌 부분공간이므로 [[quotient-of-a-normed-space|노름공간의 몫]]의 (2)에 의해 $\widetilde{S}(x + N) = Sx$인 $\widetilde{S} \in \mathscr{L}(X/N, X)$가 있다. 몫노름은 $\operatorname{dist}(x, N)$이므로 $\widetilde{S}$는 상수 $c$로 아래에서 어림되고, 같은 항목의 (3)에 의해 $X/N$은 바나흐 공간이다. [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 (3)에 의해 $\operatorname{Ran} S = \operatorname{Ran} \widetilde{S}$는 닫힌집합이다. $k \ge 1$이면 같은 결과를 $\lambda^k$와 $K_k$에 써서 $R_k = \operatorname{Ran}(\lambda^k i_X - K_k)$가 닫힌집합임을 얻는다. $R_0 = X$도 닫힌집합이다.

**(3).** *상의 사슬이 멈춘다.* $R_k = R_{k+1}$이면 $R_{k+1} = S(R_k) = S(R_{k+1}) = R_{k+2}$이므로, 한 번 같으면 그 뒤로 모두 같다. $K(C)$가 반지름이 $|\lambda|/4$인 $m'$개의 열린 공으로 덮인다고 하고, $0 \le j < q$인 모든 $j$에서 $R_j \ne R_{j+1}$이라 하자. $R_{j+1}$은 닫힌집합이므로 단위 공이 콤팩트인 노름공간은 유한차원이라는 항목의 (1)(리스 보조정리)에 의해 $\operatorname{dist}(z_j, R_{j+1}) \ge 1/2$인 단위벡터 $z_j \in R_j$가 있다. $i < j$이면
$$
\begin{aligned}
&Kz_i - Kz_j = \lambda z_i - w, \\
&w = Sz_i + \lambda z_j - Sz_j
\end{aligned}
$$
이고 $Sz_i \in R_{i+1}$, $z_j \in R_j \subseteq R_{i+1}$, $Sz_j \in R_{j+1} \subseteq R_{i+1}$이므로 $w \in R_{i+1}$이다. 따라서 $\lVert Kz_i - Kz_j \rVert_X \ge |\lambda|/2$이고 (1)에서처럼 $q \le m'$이다. 그러므로 $R_r = R_{r+1}$인 $0$ 이상인 정수 $r$이 있다. 그런 $r$ 가운데 가장 작은 것을 $r$이라 하자. $R_k = R_{k+1}$인 것은 정확히 $k \ge r$일 때이다.

*두 등식.* $k \ge p$이면 $N_k \cap R_k = \{0_X\}$이다. 실제로 $S^k x \in N_k$이면 $x \in N_{2k} = N_k$이므로 $S^k x = 0_X$이다. $k \ge r$이면 $N_k + R_k = X$이다. 실제로 $x \in X$이면 $S^k x \in R_k = R_{2k}$이므로 $S^k x = S^{2k}u$인 $u$가 있고, $x = (x - S^k u) + S^k u$에서 $x - S^k u \in N_k$이다.

*$p = r$이다.* $k = \max\{p, r\}$이라 하자. 위의 두 등식에 의해 $N_k \cap R_k = \{0_X\}$이고 $N_k + R_k = X$이다. $k = 0$이면 $p = r = 0$이므로 $k \ge 1$이라 하자.

$y = S^p x \in R_p$라 하자. $x = n + s$, $n \in N_k = N_p$, $s \in R_k$로 쓰면 $y = S^p s \in R_{p+k} \subseteq R_{p+1}$이다. 따라서 $R_p = R_{p+1}$이고 $r \le p$이다.

$x \in N_{r+1}$이라 하자. $S^r x \in R_r = R_k$이고 $S^r x \in N_1 \subseteq N_k$이므로 $S^r x = 0_X$이다. 따라서 $N_{r+1} = N_r$이고 $p \le r$이다.

**(4).** $k = p = r$에서 위의 두 등식에 의해 $N_p \cap R_p = \{0_X\}$이고 $N_p + R_p = X$이므로 내부 직합의 (3)에 의해 $X$는 $N_p$, $R_p$의 내부 직합이다. $N_p$는 유한차원이므로 유한차원 공간의 노름의 (3)에 의해, $R_p$는 (2)에 의해 닫힌집합이다. [[three-principles-of-banach-spaces|세 원리의 정렬 가분 판]]의 (7)에 의해 $N_p$-성분을 주는 사상은 유계 작용소이다.

$S(N_p) \subseteq N_p$이고 $S(R_p) = R_{p+1} = R_p$이다. $S^p$는 $N_p$에서 영사상이다. $x \in R_p$이고 $Sx = 0_X$라 하자. $p = 0$이면 $N_1 = N_0$이므로, $p \ge 1$이면 $x \in N_1 \cap R_p \subseteq N_p \cap R_p$이므로 $x = 0_X$이다. 따라서 $S$를 제한한 $R_p \to R_p$는 전단사이다. 닫힌집합에서 고르는 함수의 (4)에 의해 $R_p$는 정렬 가분인 바나흐 공간이므로, 세 원리의 정렬 가분 판의 (3)에 의해 역함수는 유계 작용소이다.

**(5).** (a)는 $N_0 = N_1$이라는 것이고 이것은 (d)이다. (b)는 $R_0 = R_1$이라는 것이고 (3)에 의해 이것도 (d)이다. (d)이면 $R_p = X$이므로 (4)에 의해 (c)이다. (c)이면 (a)이다.

**(6).** $x \in N_p$를 $x + \operatorname{Ran} S$로 보내는 선형사상 $\theta : N_p \to X/\operatorname{Ran} S$를 생각한다. $R_p = R_{p+1} \subseteq \operatorname{Ran} S$이고 $X = N_p + R_p$이므로 $\theta$는 전사이다. 따라서 $X/\operatorname{Ran} S$는 유한차원이다. $\theta$의 핵은 $N_p \cap \operatorname{Ran} S$이고, 이것은 $S(N_p)$이다. 실제로 $x \in N_p$이고 $x = S(n + s)$, $n \in N_p$, $s \in R_p$이면 $x - Sn = Ss \in N_p \cap R_p = \{0_X\}$이므로 $x = Sn$이다. 거꾸로 $S(N_p) \subseteq N_p \cap \operatorname{Ran} S$이다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)를 $\theta$와, $S$를 제한한 $N_p \to N_p$에 쓰면
$$
\begin{aligned}
&\dim_{\mathbb{K}} (X/\operatorname{Ran} S) \\
&\quad = \dim_{\mathbb{K}} N_p - \dim_{\mathbb{K}} S(N_p) \\
&\quad = \dim_{\mathbb{K}} (N_p \cap \operatorname{Ker} S)
\end{aligned}
$$
이다. $p \ge 1$이면 $\operatorname{Ker} S \subseteq N_p$이고, $p = 0$이면 $\operatorname{Ker} S = N_0$이다. 어느 경우나 마지막 수는 $\dim_{\mathbb{K}} \operatorname{Ker} S$이다.

**(7).** 정렬 가분 공간의 (1)의 (i)에 의해 가분인 공간은 정렬 가분이다.
:::

## 예시와 반례

:::example[행렬 하나를 이어 붙인 작용소]
$\ell^2(\mathbb{N})$에서 $Ke_1 = e_1$, $Ke_2 = e_1 + e_2$이고 $n \ge 3$이면 $Ke_n = (1/n)e_n$인 콤팩트 작용소를 생각합시다. $\lambda = 1$이면 $Se_1 = 0$, $Se_2 = -e_1$이고 $n \ge 3$에서 $Se_n = (1 - 1/n)e_n$입니다. $N_1$은 $e_1$이 생성하고 $N_2 = N_3$은 $e_1$, $e_2$가 생성하므로 $p = 2$입니다. $R_1$은 둘째 좌표가 $0$인 벡터 전체, $R_2$는 첫째와 둘째 좌표가 $0$인 벡터 전체입니다. $\operatorname{Ker} S$와 $X/\operatorname{Ran} S$는 모두 $1$차원입니다. $\operatorname{Ker} S \subseteq \operatorname{Ran} S$이므로 $p$를 쓰지 않고 $\operatorname{Ker} S$와 $\operatorname{Ran} S$만으로는 공간이 직합으로 나뉘지 않습니다.
:::

:::counterexample[$\lambda = 0$이면]
$\ell^2(\mathbb{N})$에서 $n$번째 좌표에 $1/n$을 곱하는 작용소 $K$는 콤팩트이고 단사입니다. $\lambda = 0$으로 두면 $S = -K$는 단사이지만 전사가 아니고, 상이 닫혀 있지도 않습니다. (2)와 (5)에서 $\lambda \ne 0$을 뺄 수 없습니다.
:::

:::counterexample[콤팩트가 아니면 사슬이 끝나지 않는다]
$\ell^2(\mathbb{N})$의 왼쪽 밀기 $\mathsf{S}_{-}$는 $i_X - (i_X - \mathsf{S}_{-})$입니다. 거듭제곱의 핵 $\operatorname{Ker} \mathsf{S}_{-}^k$는 $e_1, \dots, e_k$가 생성하는 $k$차원 공간이라 끝없이 커집니다. 상은 처음부터 공간 전체이므로 두 사슬이 멈추는 번째도 다릅니다. 따라서 $i_X - \mathsf{S}_{-}$는 콤팩트 작용소가 아닙니다.
:::

## 확인 질문

:::check[$K$가 영사상이거나 $X = \{0_X\}$이면 이 정리는 무엇을 말하는가?]
$K$가 영사상이면 $S = \lambda i_X$는 가역이고 $p = 0$, $N_p = \{0_X\}$, $R_p = X$입니다. (2)의 상수는 $|\lambda|$입니다. $X = \{0_X\}$이면 모든 $N_k$와 $R_k$가 영공간이어서 역시 $p = 0$이고, (6)의 두 차원은 $0$입니다.
:::

:::check[$X$가 유한차원이면 (1)의 $p$는 얼마까지 커질 수 있는가?]
$j < p$이면 $N_j \ne N_{j+1}$이므로 차원이 적어도 $1$씩 늘어납니다. 따라서 $p \le \dim_{\mathbb{K}} N_p \le \dim_{\mathbb{K}} X$입니다. 크기가 $d$인 조르당 블록 하나이고 $\lambda$가 그 고윳값이면 $p = d$입니다.
:::
