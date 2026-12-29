---
title: 표현의 카시미르 사상
title_en: Casimir Map of a Representation
aliases: [카시미르 사상, 카시미르 작용소, 카시미르 연산자, Casimir operator, Casimir element of a representation]
kind: lemma
field: lie-groups
msc: ["17B10", "17B20"]
level: undergrad
summary: 유한차원 복소 반단순 리 대수의 표현 하나에서 대각합 형식의 쌍대기저로 카시미르 사상을 만든다. 이 사상은 기저를 어떻게 잡아도 같고, 표현의 모든 값과 교환하며, 자명하지 않은 기약 표현에서는 0 이 아닌 스칼라배이고 자명한 표현에서는 영사상이다.
requires: [vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, trace-of-linear-map-over-a-field, dual-space, internal-direct-sum-of-submodules, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, direct-sum-of-lie-algebras, solvable-lie-algebra, radical-of-a-lie-algebra, irreducible-representations-of-sl2, invariant-forms-and-the-killing-form, trace-lemma-for-solvability, decomposition-into-simple-ideals, constructions-of-lie-algebra-representations, schur-lemma-for-lie-algebra-representations]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "18절 Extensions of representations, Whitehead's theorem, complete reducibility, 18.3 Proof of Theorem 18.4 의 카시미르 원소의 정의와 Lemma 18.6, p.92–93; 11절의 11.4 Representations of sl2, Theorem 11.16 의 (iv)의 증명, p.64"
    checked: original
    note: "출처는 카시미르 원소를 보편 포락 대수의 원소로 정하고 기저와 무관하다는 것과 중심에 속한다는 것을 적는다. 이 항목은 보편 포락 대수를 쓰지 않고 표현마다 선형사상으로 정하며, 기저와 무관하다는 것을 증명한다. Lemma 18.6 의 증명이 표현의 대각합 형식의 핵을 떼어 낸 아이디얼에서 이 원소를 만들고 스칼라가 dim g′/dim V 임을 보인다((1), (4)). 출처는 대각합 형식의 핵 Ker(B_V) 로, 이 항목은 표현의 핵 Ker σ 로 아이디얼을 나눈다. (1)에 의해 L 이 반단순이면 둘은 같다. 예시 'sl₂(ℂ) 의 표준 표현으로 만든 카시미르 사상' 의 값 n(n+2)/2 는 Theorem 11.16 의 (iv)의 증명에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 유한차원 [[radical-of-a-lie-algebra|반단순]] [[lie-algebra|리 대수]]이고 $(V, \sigma)$가 $L$의 [[representation-of-a-lie-algebra|표현]]이라 하자. $L = \{0_L\}$과 $V = \{0_V\}$도 허락하고, $(V, \sigma)$가 기약이라고 가정하지 않는다. $\sigma$의 대각합 형식 $b_\sigma(x, y) = \operatorname{tr}(\sigma(x) \circ \sigma(y))$, 킬링 형식에 관한 직교여공간 $I^\perp$, 비퇴화는 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 것이다. $\operatorname{Ker} \sigma$는 $L$의 아이디얼이고, [[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 (1)에 의해 $L$은 아이디얼 $\operatorname{Ker} \sigma$와
$$
J = (\operatorname{Ker} \sigma)^\perp
$$
의 직합이다. $d = \dim_{\mathbb{C}} J$라 하면 $d = \dim_{\mathbb{C}} L - \dim_{\mathbb{C}} \operatorname{Ker} \sigma$이다.

1. (비퇴화) $b_\sigma$를 $J \times J$로 제한한 것은 비퇴화이다. 따라서 $J$의 기저 $a_1, \dots, a_d$마다, 모든 $i, j \in \{1, \dots, d\}$에서
   $$
   b_\sigma(a_i, a^j) = \begin{cases} 1 & (i = j) \\ 0 & (i \ne j) \end{cases}
   $$
   인 $J$의 원소의 열 $a^1, \dots, a^d$가 정확히 하나 있고, 이 열도 $J$의 기저이다. 이것을 $a_1, \dots, a_d$의 **$b_\sigma$-쌍대기저**라 한다. $a^j$의 $j$는 위첨자이고 거듭제곱이 아니다.

2. (정의와 기저에 무관함) $(U, \tau)$가 $L$의 표현이면 $L(U, U)$의 원소
   $$
   \operatorname{Cas}_\sigma(\tau) = \sum_{i=1}^{d} \tau(a_i) \circ \tau(a^i)
   $$
   는 $J$의 기저 $a_1, \dots, a_d$를 어떻게 잡아도 같다. 이것을 $\sigma$로 만든 **카시미르 사상**(Casimir map)의 $(U, \tau)$에서의 값이라 하고, $\operatorname{Cas}_\sigma(\sigma)$를 줄여 $\operatorname{Cas}_\sigma$로 쓰고 표현 $(V, \sigma)$의 카시미르 사상이라 한다. $d = 0$이면 빈 합 $o$이다.

3. (교환과 얽힘) $(U, \tau)$와 $(U', \tau')$이 $L$의 표현이라 하자.
   - (i) 모든 $y \in L$에서 $\operatorname{Cas}_\sigma(\tau) \circ \tau(y) = \tau(y) \circ \operatorname{Cas}_\sigma(\tau)$이다.
   - (ii) $R : U \to U'$이 $(U, \tau)$에서 $(U', \tau')$으로의 얽힘 사상이면 $R \circ \operatorname{Cas}_\sigma(\tau) = \operatorname{Cas}_\sigma(\tau') \circ R$이다. 특히 $P$가 $U$의 $\tau$-불변 부분공간이면 $P$는 $\operatorname{Cas}_\sigma(\tau)$-불변이고, $\operatorname{Cas}_\sigma(\tau)$를 $P$로 제한한 것은 $\operatorname{Cas}_\sigma(\tau_P)$이며 $U/P$에 유도하는 사상은 $\operatorname{Cas}_\sigma(\tau_{U/P})$이다.
   - (iii) $(U, \tau)$가 자명한 표현이면 $\operatorname{Cas}_\sigma(\tau) = o$이다.

4. (대각합과 스칼라) $\operatorname{tr} \operatorname{Cas}_\sigma = d$이다. $(V, \sigma)$가 기약이면
   $$
   \operatorname{Cas}_\sigma = \frac{d}{\dim_{\mathbb{C}} V}\, i_V
   $$
   이고, 이 스칼라가 $0$인 것은 정확히 $(V, \sigma)$가 자명한 표현일 때이다.
:::

:::english
Let $L$ be a finite-dimensional [[radical-of-a-lie-algebra|semisimple]] Lie algebra over $\mathbb{C}$ and let $(V, \sigma)$ be a representation of $L$. The cases $L = \{0_L\}$ and $V = \{0_V\}$ are allowed, and $(V, \sigma)$ is not assumed irreducible. Let $b_\sigma(x, y) = \operatorname{tr}(\sigma(x) \circ \sigma(y))$ be the trace form of $\sigma$, and let $I^\perp$ denote the orthogonal complement with respect to the Killing form. $\operatorname{Ker} \sigma$ is an ideal of $L$, and $L$ is the direct sum of the ideals $\operatorname{Ker} \sigma$ and
$$
J = (\operatorname{Ker} \sigma)^\perp.
$$
Put $d = \dim_{\mathbb{C}} J$; then $d = \dim_{\mathbb{C}} L - \dim_{\mathbb{C}} \operatorname{Ker} \sigma$.

1. (Nondegeneracy) The restriction of $b_\sigma$ to $J \times J$ is nondegenerate. Hence for each basis $a_1, \dots, a_d$ of $J$ there is exactly one sequence $a^1, \dots, a^d$ of elements of $J$ such that, for all $i, j \in \{1, \dots, d\}$,
   $$
   b_\sigma(a_i, a^j) = \begin{cases} 1 & (i = j) \\ 0 & (i \ne j), \end{cases}
   $$
   and this sequence is also a basis of $J$. It is called the **$b_\sigma$-dual basis** of $a_1, \dots, a_d$. The $j$ in $a^j$ is an upper index, not a power.

2. (Definition and independence of the basis) If $(U, \tau)$ is a representation of $L$, the element
   $$
   \operatorname{Cas}_\sigma(\tau) = \sum_{i=1}^{d} \tau(a_i) \circ \tau(a^i)
   $$
   of $L(U, U)$ is the same for every choice of the basis $a_1, \dots, a_d$ of $J$. It is called the value at $(U, \tau)$ of the **Casimir map** made from $\sigma$. We write $\operatorname{Cas}_\sigma$ for $\operatorname{Cas}_\sigma(\sigma)$ and call it the Casimir map of the representation $(V, \sigma)$. If $d = 0$ it is the empty sum $o$.

3. (Commutation and intertwining) Let $(U, \tau)$ and $(U', \tau')$ be representations of $L$.
   - (i) $\operatorname{Cas}_\sigma(\tau) \circ \tau(y) = \tau(y) \circ \operatorname{Cas}_\sigma(\tau)$ for every $y \in L$.
   - (ii) If $R : U \to U'$ is an intertwining map from $(U, \tau)$ to $(U', \tau')$, then $R \circ \operatorname{Cas}_\sigma(\tau) = \operatorname{Cas}_\sigma(\tau') \circ R$. In particular, if $P$ is a $\tau$-invariant subspace of $U$, then $P$ is $\operatorname{Cas}_\sigma(\tau)$-invariant, the restriction of $\operatorname{Cas}_\sigma(\tau)$ to $P$ is $\operatorname{Cas}_\sigma(\tau_P)$, and the map it induces on $U/P$ is $\operatorname{Cas}_\sigma(\tau_{U/P})$.
   - (iii) If $(U, \tau)$ is a trivial representation, then $\operatorname{Cas}_\sigma(\tau) = o$.

4. (Trace and scalar) $\operatorname{tr} \operatorname{Cas}_\sigma = d$. If $(V, \sigma)$ is irreducible, then
   $$
   \operatorname{Cas}_\sigma = \frac{d}{\dim_{\mathbb{C}} V}\, i_V,
   $$
   and this scalar is $0$ exactly when $(V, \sigma)$ is a trivial representation.
:::

## 직관

표현을 쪼개려면 모든 $\sigma(x)$와 교환하는 사상이 있으면 좋습니다. 그런 사상의 핵이나 고유공간은 저절로 불변 부분공간이 되기 때문입니다. 그런데 반단순 리 대수의 중심은 $\{0\}$이라, $L$의 원소 하나로는 그런 사상을 얻을 수 없습니다. 카시미르 사상은 원소 둘씩의 합성을 모아서 만듭니다.

유클리드 공간의 길이의 제곱을 떠올려 보세요. 좌표 $x_1, x_2, x_3$은 회전하면 변하지만 $x_1^2 + x_2^2 + x_3^2$은 변하지 않습니다. 정규직교기저를 다르게 잡아도 같은 값입니다. $\sum_i \tau(a_i) \circ \tau(a^i)$는 그 자리에 형식 $b_\sigma$를 쓴 것입니다. $b_\sigma$로는 정규직교기저 대신 서로 짝이 되는 두 기저 $a_i$, $a^i$를 쓰는 것이 편합니다. 하나를 늘이면 짝은 줄어들어 합은 그대로입니다.

형식이 불변이라는 것은 $L$의 작용이 $b_\sigma$를 보존하는 "무한히 작은 회전"이라는 뜻이고, 그래서 이 제곱합도 $L$의 작용에 변하지 않습니다. 그것이 (3)의 (i)입니다.

쓸모는 (3)의 (iii)과 (4)의 대비에 있습니다. 카시미르 사상은 자명한 표현에서는 $0$이고, 그것을 만든 자명하지 않은 기약 표현에서는 $0$이 아닌 수를 곱하는 사상입니다. 두 표현이 한 공간에 섞여 있을 때 이 사상 하나로 둘을 가려낼 수 있습니다.

## 증명

:::idea
$b_\sigma|_{J \times J}$가 퇴화하면 그 직교여공간은 가해 아이디얼이 됩니다(대각합으로 보는 가해성의 보조정리). 반단순 리 대수에는 그런 것이 $\{0\}$뿐입니다. 나머지는 짝이 되는 두 기저로 원소를 전개하는 식 $z = \sum_i b_\sigma(z, a^i)a_i = \sum_i b_\sigma(z, a_i)a^i$에서 나옵니다. 불변성은 $[y, a_i]$의 계수와 $[y, a^k]$의 계수가 부호만 다르다고 말해 줍니다.
:::

:::hint
(1)에서 $J$의 원소 가운데 $J$ 전체와 $b_\sigma$로 직교하는 것 전체를 $K$라 하고, $K$가 $L$의 아이디얼임을 보이세요. $\sigma$는 $K$에서 단사입니다.
:::

:::hint
(2)에서 다른 기저의 원소 $a'_j$를 $a_i$로 전개한 뒤 $j$에 관하여 먼저 더해 보세요.
:::

:::hint
(3)의 (i)에서 $[\tau(y), \tau(a_i) \circ \tau(a^i)] = \tau([y, a_i]) \circ \tau(a^i) + \tau(a_i) \circ \tau([y, a^i])$입니다.
:::

:::proof
$b = b_\sigma$로 줄여 쓴다. $b$는 대칭이고 불변이다([[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (2)). 곧 모든 $x, y, z \in L$에서 $b([x, y], z) = b(x, [y, z])$이다. $L$이 $\operatorname{Ker} \sigma$와 $J$의 내부 직합이므로 $\operatorname{Ker} \sigma \cap J = \{0_L\}$이고 $\sigma$는 $J$에서 단사이다. 차원의 식은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (5)의 (ii)에서 나온다.

**1의 증명.** $K = \{x \in J : \text{모든 } y \in J\text{에서 } b(x, y) = 0\}$이라 하자. $K$는 부분공간이다. $x \in K$, $z \in L$, $y \in J$이면 $[z, x] \in J$이고, $[z, y] \in J$이므로
$$
\begin{aligned}
b([z, x], y) &= -b([x, z], y) \\
&= -b(x, [z, y]) = 0
\end{aligned}
$$
이다. 따라서 $K$는 $L$의 아이디얼이다. $\sigma$를 $K$로 제한한 것은 리 대수 $K$의 단사인 표현이고, 그 대각합 형식은 $b$를 제한한 것이어서 $K \times K$에서 모두 $0$이다. [[trace-lemma-for-solvability|대각합으로 보는 가해성의 보조정리]]의 (2)를 리 대수 $K$와 이 표현에 쓰면 $K$는 가해이다. $L$은 반단순이므로 $K = \{0_L\}$이고, 이것이 비퇴화라는 뜻이다.

$j$마다 $J^\vee$의 원소로서 $a_i$에서의 값이 $i = j$이면 $1$, 아니면 $0$인 범함수가 정확히 하나 있다([[dual-space|쌍대공간과 쌍대기저]]의 (1)). 불변 형식과 킬링 형식의 (1)의 (iii)을 $J$와 비퇴화 형식 $b|_{J \times J}$에 쓰면, 이 범함수를 나타내는 $a^j \in J$가 정확히 하나 있다. 이제 모든 $z \in J$에서
$$
\begin{aligned}
z &= \sum_{i=1}^{d} b(z, a_i)a^i \\
&= \sum_{i=1}^{d} b(z, a^i)a_i
\end{aligned}
\qquad (*)
$$
임을 보인다. $z - \sum_i b(z, a_i)a^i$와 $a_k$의 $b$ 값은 $b(z, a_k) - b(z, a_k) = 0$이고 $a_1, \dots, a_d$는 $J$를 생성하므로, 비퇴화에 의해 이 원소는 $0_L$이다. 따라서 $a^1, \dots, a^d$는 $J$를 생성하고, 길이가 $\dim_{\mathbb{C}} J$이므로 $J$의 기저이다([[basis-extension-over-a-field|체 위의 기저로 늘리기]]의 (3)). 그래서 둘째 등식도 $a^k$와의 $b$ 값을 비교해 같은 방법으로 얻는다.

**2의 증명.** $a'_1, \dots, a'_d$도 $J$의 기저이고 $a'^1, \dots, a'^d$가 그 $b$-쌍대기저라 하자. $(*)$에 의해 $a'_j = \sum_i b(a'_j, a^i)a_i$이고, 기저 $a'$에 대한 $(*)$에 의해 $a^i = \sum_j b(a^i, a'_j)a'^j$이다. $b$는 대칭이므로
$$
\begin{aligned}
&\sum_{j=1}^{d} \tau(a'_j) \circ \tau(a'^j) \\
&\quad = \sum_{i=1}^{d} \tau(a_i) \circ \tau\Bigl(\sum_{j=1}^{d} b(a'_j, a^i)a'^j\Bigr) \\
&\quad = \sum_{i=1}^{d} \tau(a_i) \circ \tau(a^i)
\end{aligned}
$$
이다.

**3의 증명.** (i) $y \in L$이라 하자. $J$는 아이디얼이므로 $[y, a_i], [y, a^k] \in J$이다. $c_{k,i} = b([y, a_i], a^k)$라 하면 $(*)$에 의해 $[y, a_i] = \sum_k c_{k,i}a_k$이다. 또
$$
\begin{aligned}
&b([y, a^k], a_i) \\
&\quad = -b([a^k, y], a_i) \\
&\quad = -b(a^k, [y, a_i]) \\
&\quad = -c_{k,i}
\end{aligned}
$$
이므로 $(*)$에 의해 $[y, a^k] = -\sum_i c_{k,i}a^i$이다. 선형사상 $A$, $B$, $C$에 대하여 $[A, B \circ C] = [A, B] \circ C + B \circ [A, C]$이고 $\tau$는 괄호를 보존하므로
$$
\begin{aligned}
&[\tau(y), \operatorname{Cas}_\sigma(\tau)] \\
&\quad = \sum_{i} \tau([y, a_i]) \circ \tau(a^i) \\
&\qquad + \sum_{k} \tau(a_k) \circ \tau([y, a^k]) \\
&\quad = \sum_{i, k} c_{k,i}\, \tau(a_k) \circ \tau(a^i) \\
&\qquad - \sum_{i, k} c_{k,i}\, \tau(a_k) \circ \tau(a^i) \\
&\quad = o
\end{aligned}
$$
이다.

(ii) $R \circ \tau(a_i) \circ \tau(a^i) = \tau'(a_i) \circ R \circ \tau(a^i) = \tau'(a_i) \circ \tau'(a^i) \circ R$를 $i$에 관하여 더한다. 불변 부분공간 $P$는 모든 $\tau(a_i)$, $\tau(a^i)$에 불변이므로 $\operatorname{Cas}_\sigma(\tau)$에 불변이고, 제한과 유도하는 사상의 식은 포함사상 $P \to U$와 $\pi_P : U \to U/P$가 얽힘 사상이라는 것([[constructions-of-lie-algebra-representations|표현의 몫, 직합, 쌍대]]의 (1)의 (i))에서 나온다. (iii) 모든 $\tau(a_i)$가 $o$이다.

**4의 증명.** 대각합은 선형이므로 $\operatorname{tr} \operatorname{Cas}_\sigma = \sum_{i=1}^{d} b(a_i, a^i) = d$이다. $(V, \sigma)$가 기약이면 (3)의 (i)과 [[schur-lemma-for-lie-algebra-representations|리 대수의 표현의 슈어 보조정리]]의 (2)에 의해 $\operatorname{Cas}_\sigma = (d/\dim_{\mathbb{C}} V)\,i_V$이다. $d = 0$인 것은 $J = \{0_L\}$, 곧 $\operatorname{Ker} \sigma = L$인 것이고, 이것은 $\sigma$가 자명한 표현이라는 것이다.
:::

## 예시와 반례

:::example[sl₂(ℂ) 의 표준 표현으로 만든 카시미르 사상]
$\sigma$가 $\mathfrak{sl}_2(\mathbb{C})$의 $\mathbb{C}^2$ 위의 표준 표현이면 $b_\sigma(A, B) = \operatorname{tr}(AB)$입니다. $\operatorname{tr}(HH) = 2$, $\operatorname{tr}(XY) = 1$이고 $H, X, Y$의 다른 쌍에서는 $0$이므로 $H, X, Y$의 쌍대기저는 $\frac{1}{2}H, Y, X$이고
$$
\begin{aligned}
\operatorname{Cas}_\sigma(\tau) &= \tfrac{1}{2}\tau(H) \circ \tau(H) \\
&\quad + \tau(X) \circ \tau(Y) \\
&\quad + \tau(Y) \circ \tau(X)
\end{aligned}
$$
입니다. 표준 모형 $\mathcal{V}_m$([[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]])은 기약이므로 값은 스칼라이고, $u_0$에서 계산하면 됩니다. $Hu_0 = mu_0$, $Xu_0 = 0$, $X(Yu_0) = Xu_1 = mu_0$이므로 스칼라는 $\frac{1}{2}m^2 + m = \frac{1}{2}m(m + 2)$입니다. $m = 1$이면 $\frac{3}{2}$이고, 이것은 (4)의 $d/\dim_{\mathbb{C}} V = 3/2$와 같습니다. $m$이 다르면 스칼라도 다릅니다.
:::

:::example[단순 리 대수의 딸림 표현]
$L$이 단순하면 딸림 표현은 단사이고 기약이며 $b_{\operatorname{ad}} = \operatorname{Kil}_L$입니다. $J = L$이고 $d = \dim_{\mathbb{C}} L$이므로 (4)에 의해 $\operatorname{Cas}_{\operatorname{ad}} = i_L$입니다.
:::

:::counterexample[다른 자명하지 않은 표현에서 0 이 되는 카시미르 사상]
$L = \mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$의 $\mathbb{C}^2$ 위의 두 표현을 $\sigma(A, B) = T_A$, $\tau(A, B) = T_B$로 정합시다. $\operatorname{Ker} \sigma$는 $(O, B)$ 꼴의 원소 전체이고 $J$는 $(A, O)$ 꼴의 원소 전체입니다. $\tau$는 $J$에서 $o$이므로, $\tau$가 자명하지 않은 기약 표현인데도 $\operatorname{Cas}_\sigma(\tau) = o$입니다. (4)가 $0$이 아니라고 말하는 것은 카시미르 사상을 만든 표현 자신에서의 값뿐입니다.
:::

:::counterexample[반단순이 아니면 대각합 형식이 영일 수 있다]
$L = \mathbb{C}$를 가환 리 대수로 보고 $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $\sigma(x) = xT_N$이라 합시다. $\sigma$는 단사이지만 $N^2 = O$이므로 $b_\sigma$는 모든 값이 $0$입니다. $b_\sigma$-쌍대기저가 없으므로 카시미르 사상을 만들 수 없습니다.
:::

## 확인 질문

:::check[$\mathcal{V}_m$ 자신의 카시미르 사상 $\operatorname{Cas}_{\sigma_m}$은 $m \ge 1$일 때 무엇인가?]
$\mathfrak{sl}_2(\mathbb{C})$는 단순하고 $\sigma_m \ne o$이므로 $\sigma_m$은 단사이고 $d = 3$입니다. (4)에 의해 $\frac{3}{m + 1}$을 곱하는 사상입니다. 표준 표현으로 만든 것의 스칼라 $\frac{1}{2}m(m + 2)$와는 형식 $b_\sigma$가 달라서 다릅니다.
:::

:::check[$\operatorname{Cas}_\sigma$는 어떤 $x \in L$에 대한 $\sigma(x)$와 같을 수 있는가?]
$(V, \sigma)$가 자명한 표현이면 둘 다 $o$이므로 같을 수 있습니다. 자명한 표현이 아니면 그럴 수 없습니다. $L = [L, L]$이므로 $\sigma(x)$는 선형사상의 괄호의 합이고 대각합이 $0$인데, $\operatorname{tr} \operatorname{Cas}_\sigma = d \ne 0$이기 때문입니다.
:::
