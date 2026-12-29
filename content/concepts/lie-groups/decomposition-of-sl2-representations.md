---
title: sl₂(ℂ)의 표현의 분해
title_en: Decomposition of Representations of sl(2, C)
aliases: [sl2의 표현의 분해, sl2의 표현의 중복도, H 의 고윳값으로 표현 정하기, decomposition of sl2 representations, multiplicity formula for sl2]
kind: theorem
field: lie-groups
msc: ["17B10", "17B20"]
level: undergrad
summary: sl₂(ℂ) 의 유한차원 표현은 모두 표준 모형 𝒱_m 들의 직합과 동형이다. H 의 작용은 대각화 가능하고 고윳값은 정수이며, 각 𝒱_m 이 나오는 횟수는 H 의 고유공간의 차원만으로 계산된다.
requires: [vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, eigenvalue-over-a-field, direct-sum-of-modules, internal-direct-sum-of-submodules, lie-algebra, representation-of-a-lie-algebra, simple-lie-algebra, radical-of-a-lie-algebra, sl2-weight-vectors, irreducible-representations-of-sl2, common-kernel-of-nilpotent-maps, commuting-diagonalizable-maps-over-c, constructions-of-lie-algebra-representations, weyl-complete-reducibility-theorem]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "11절 Representations of Lie groups and Lie algebras, 11.4 Representations of sl2, Theorem 11.16 의 (iii), (iv)와 그 증명, p.63–65, 그 뒤의 지표에 관한 글, p.65"
    checked: original
    note: "(1)이 Theorem 11.16 의 (iii)과 (iv)를 합친 것이다. 출처는 sl₂ 의 카시미르 작용소의 일반화된 고유공간으로 (iv)를 직접 증명하고, 이 항목은 바일의 정리를 쓴다. 출처가 z^h 의 대각합으로 정한 지표 χ_V 가 고유공간의 차원을 모은 것이고, (3)의 식은 χ_{V_n} 의 식을 고유공간의 차원으로 읽은 것이다. (5)는 출처가 같은 자리에서 표현이 지표로 정해진다고 적은 것이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.5 Lie's Theorem, Remark 1.5.10, p.33–34, Corollary 1.5.11, p.34–35, Proposition 1.5.12, p.35"
    checked: original
    note: "출처 Proposition 1.5.12 가 (2)에서 고윳값이 정수이고 부호를 바꾼 고윳값의 중복도가 같다는 부분이다. 출처는 완전 가약성을 쓰지 않고, 잇따른 몫이 기약인 부분표현의 열에서 특성다항식의 곱으로 보인다. 기약인 경우는 Corollary 1.5.11 이다."
  - ref: hall-groups-and-representations
    loc: "Chapter 5 Basic Representation Theory, 4. The Irreducible Representations of su(2), Theorem 5.9, Lemma 5.10, p.76; Chapter 6 The Representations of SU(3), and Beyond, Proposition 6.2 와 그 뒤의 글, p.102"
    checked: original
    note: "출처 Proposition 6.2 는 sl(2; ℂ) 의 표현이 기약인 불변 부분공간의 직합이라는 것, Theorem 5.9 는 기약 표현이 차원마다 하나라는 것이고, 둘을 합치면 (1)의 존재이다. Lemma 5.10 이 (4)의 (i)이다. Proposition 6.2 뒤의 글은 sl(3; ℂ) 에서 셋째 행과 열을 무시해 sl(2; ℂ) 를 얻는다. 예시 '3×3 행렬의 왼쪽 위 칸에 넣은 sl₂(ℂ)' 와 같은 부분 리 대수이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$H$, $X$, $Y$는 $\mathfrak{sl}_2(\mathbb{C})$의 기저이고 $[H, X] = 2X$, $[H, Y] = -2Y$, $[X, Y] = H$이다([[representation-of-a-lie-algebra|리 대수의 표현]]의 (6)). 정수 $m \ge 0$에 대하여 $\mathcal{V}_m$은 [[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]]의 $m + 1$차원 표준 모형이다. 직합과 표현의 동형 $\cong$은 [[constructions-of-lie-algebra-representations|표현의 몫, 직합, 쌍대]]와 리 대수의 표현의 것이고, 대각화 가능($\{0_V\}$ 위의 사상을 포함한다)은 [[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]], 멱영사상은 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]]의 것이다.

$(V, \sigma)$가 $\mathfrak{sl}_2(\mathbb{C})$의 표현이라 하자. $V$는 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $V = \{0_V\}$도 허락한다. 정수 $j$에 대하여
$$
V_{(j)} = \{v \in V : \sigma(H)v = jv\}
$$
라 하자. $V_{(j)} = \{0_V\}$일 수도 있다.

1. (분해) $k \ge 0$과 $0$ 이상인 정수의 열 $m_1, \dots, m_k$가 있어
   $$
   (V, \sigma) \cong \mathcal{V}_{m_1} \oplus \cdots \oplus \mathcal{V}_{m_k}
   $$
   이다. $m_1, \dots, m_k$는 순서를 빼면 하나로 정해진다.
2. (고유공간) $\sigma(H)$는 대각화 가능이고 고윳값은 모두 정수이다. $V_{(j)} \ne \{0_V\}$인 정수 $j$ 전체를 겹치지 않게 늘어놓은 열에 대하여 $V$는 그 $V_{(j)}$들의 내부 직합이다. 모든 정수 $j$에서 $\dim_{\mathbb{C}} V_{(-j)} = \dim_{\mathbb{C}} V_{(j)}$이다.
3. (나오는 횟수) (1)의 열에서 $m \ge 0$에 대하여 $m_i = m$인 $i$의 개수는
   $$
   \dim_{\mathbb{C}} V_{(m)} - \dim_{\mathbb{C}} V_{(m+2)}
   $$
   이다. 또 $k = \dim_{\mathbb{C}} V_{(0)} + \dim_{\mathbb{C}} V_{(1)}$이고, $k = \dim_{\mathbb{C}} \operatorname{Ker} \sigma(X) = \dim_{\mathbb{C}} \operatorname{Ker} \sigma(Y)$이다.
4. ($X$와 $Y$의 작용) $\sigma(X)$와 $\sigma(Y)$는 멱영사상이다. $j$가 정수일 때 다음이 성립한다.
   - (i) $\sigma(X)$는 $V_{(j)}$를 $V_{(j+2)}$ 안으로, $\sigma(Y)$는 $V_{(j)}$를 $V_{(j-2)}$ 안으로 보낸다.
   - (ii) 사상 $\sigma(X) : V_{(j)} \to V_{(j+2)}$는 $j \le -1$이면 단사이고 $j \ge -1$이면 전사이다.
   - (iii) $j \ge 0$이면 $\sigma(Y)^j$은 $V_{(j)}$에서 $V_{(-j)}$로의 동형사상을 준다.
5. (고유공간의 차원이 표현을 정한다) $(V', \sigma')$도 $\mathfrak{sl}_2(\mathbb{C})$의 표현이면, $(V, \sigma) \cong (V', \sigma')$인 것은 정확히 모든 정수 $j \ge 0$에서 $\dim_{\mathbb{C}} V_{(j)} = \dim_{\mathbb{C}} V'_{(j)}$일 때이다.
:::

:::english
$H$, $X$, $Y$ is the basis of $\mathfrak{sl}_2(\mathbb{C})$ with $[H, X] = 2X$, $[H, Y] = -2Y$, $[X, Y] = H$. For an integer $m \ge 0$, $\mathcal{V}_m$ is the standard model of dimension $m + 1$. "Diagonalizable" includes the map on $\{0_V\}$.

Let $(V, \sigma)$ be a representation of $\mathfrak{sl}_2(\mathbb{C})$. $V$ is a finite-dimensional vector space over $\mathbb{C}$, and $V = \{0_V\}$ is allowed. For an integer $j$ put
$$
V_{(j)} = \{v \in V : \sigma(H)v = jv\}.
$$
It may happen that $V_{(j)} = \{0_V\}$.

1. (Decomposition) There are $k \ge 0$ and a sequence of nonnegative integers $m_1, \dots, m_k$ with
   $$
   (V, \sigma) \cong \mathcal{V}_{m_1} \oplus \cdots \oplus \mathcal{V}_{m_k}.
   $$
   The sequence $m_1, \dots, m_k$ is unique up to order.
2. (Eigenspaces) $\sigma(H)$ is diagonalizable and all its eigenvalues are integers. $V$ is the internal direct sum of the $V_{(j)}$, where $j$ runs without repetition through all integers with $V_{(j)} \ne \{0_V\}$. For every integer $j$, $\dim_{\mathbb{C}} V_{(-j)} = \dim_{\mathbb{C}} V_{(j)}$.
3. (Number of occurrences) For $m \ge 0$, the number of $i$ with $m_i = m$ in the sequence of (1) is
   $$
   \dim_{\mathbb{C}} V_{(m)} - \dim_{\mathbb{C}} V_{(m+2)}.
   $$
   Moreover $k = \dim_{\mathbb{C}} V_{(0)} + \dim_{\mathbb{C}} V_{(1)}$ and $k = \dim_{\mathbb{C}} \operatorname{Ker} \sigma(X) = \dim_{\mathbb{C}} \operatorname{Ker} \sigma(Y)$.
4. (Action of $X$ and $Y$) $\sigma(X)$ and $\sigma(Y)$ are nilpotent maps. For an integer $j$ the following hold.
   - (i) $\sigma(X)$ maps $V_{(j)}$ into $V_{(j+2)}$, and $\sigma(Y)$ maps $V_{(j)}$ into $V_{(j-2)}$.
   - (ii) The map $\sigma(X) : V_{(j)} \to V_{(j+2)}$ is injective if $j \le -1$ and surjective if $j \ge -1$.
   - (iii) If $j \ge 0$, then $\sigma(Y)^j$ gives an isomorphism from $V_{(j)}$ to $V_{(-j)}$.
5. (The dimensions of the eigenspaces determine the representation) If $(V', \sigma')$ is also a representation of $\mathfrak{sl}_2(\mathbb{C})$, then $(V, \sigma) \cong (V', \sigma')$ exactly when $\dim_{\mathbb{C}} V_{(j)} = \dim_{\mathbb{C}} V'_{(j)}$ for every integer $j \ge 0$.
:::

## 직관

$\mathcal{V}_m$에서 $H$의 고윳값은 $m, m - 2, \dots, -m$이고 각각 한 번씩 나옵니다. 정수의 수직선 위에 간격이 $2$이고 $0$을 중심으로 대칭인 점의 줄 하나를 그린 것으로 생각할 수 있습니다. 이 정리는 $\mathfrak{sl}_2(\mathbb{C})$의 모든 표현이 이런 줄 몇 개를 겹쳐 놓은 것이라고 말합니다.

겹쳐 놓은 그림만 보고 줄을 다시 가려낼 수 있을까요? 가장 바깥의 점부터 벗기면 됩니다. 고윳값 $m$의 점은 끝이 $m$이거나 그보다 바깥인 줄에서 하나씩 나옵니다. 고윳값 $m + 2$의 점은 끝이 $m + 2$이거나 그보다 바깥인 줄에서 나옵니다. 둘의 차가 끝이 정확히 $m$인 줄의 개수입니다. 짝이 맞지 않는 홀수와 짝수는 서로 섞이지 않습니다.

줄마다 가운데에는 $0$이나 $1$ 가운데 꼭 하나가 있으므로, 줄의 총수는 $0$의 점과 $1$의 점을 더한 것입니다. 줄마다 오른쪽 끝도 하나씩 있고, 그 끝이 $\sigma(X)$가 없애는 벡터입니다.

이 정리가 쓸모 있는 까닭은 $H$ 하나의 고윳값만 세면 표현 전체를 알게 되기 때문입니다. 다른 리 대수 안에 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 부분 리 대수가 있으면, 그 리 대수가 $\mathfrak{sl}_2(\mathbb{C})$의 표현이 되고 여기의 결론이 모두 적용됩니다.

## 증명

:::idea
바일의 정리와 기약 표현의 분류를 합치면 (1)의 존재가 나옵니다. 나머지는 모두 직합의 성분마다 확인할 수 있는 말이므로 $V = \mathcal{V}_{m_1} \oplus \cdots \oplus \mathcal{V}_{m_k}$로 놓고 표준 모형의 식에서 읽습니다. 한 $\mathcal{V}_m$에서 고윳값 $j$의 고유공간은 $|j| \le m$이고 $j$와 $m$의 홀짝이 같으면 $1$차원이고 아니면 $\{0\}$입니다.
:::

:::hint
$\mathfrak{sl}_2(\mathbb{C})$는 단순하므로 반단순입니다. 바일의 정리로 표현을 기약인 것들로 나누세요.
:::

:::hint
(3)에서 $\dim_{\mathbb{C}} V_{(j)}$는 $m_i \ge |j|$이고 $m_i - j$가 짝수인 $i$의 개수입니다.
:::

:::proof
$\mathfrak{sl}_2(\mathbb{C})$는 단순하므로([[simple-lie-algebra|단순 리 대수]]의 (5)) 반단순이다([[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 (2)의 (ii)). "모형의 (n)"은 sl₂(ℂ)의 기약 표현의 (n)이다.

**표준 모형 하나.** $\mathcal{V}_m$의 기저 $u_0, \dots, u_m$에서 $H$, $X$, $Y$의 작용은 $Hu_i = (m - 2i)u_i$, $Xu_0 = 0$, $Xu_i = i(m - i + 1)u_{i-1}$($1 \le i \le m$), $Yu_i = u_{i+1}$($0 \le i \le m - 1$), $Yu_m = 0$이다. 모형의 (3)에 의해 $H$의 고윳값은 $m, m - 2, \dots, -m$이고 고유공간은 모두 $1$차원이다. 따라서 정수 $j$에 대하여 $(\mathcal{V}_m)_{(j)}$는 $|j| \le m$이고 $m - j$가 짝수이면 $1$차원이고, 그 밖에는 $\{0\}$이다. 이 사실을 (가)로 가리킨다. $1$차원이면 $j = m - 2i$인 $u_i$가 생성한다. 다음도 식에서 바로 나온다.

- (나) $\operatorname{Ker} X = \operatorname{span}_{\mathbb{C}}(u_0)$이고 $\operatorname{Ker} Y = \operatorname{span}_{\mathbb{C}}(u_m)$이다. $1 \le i \le m$에서 $i(m - i + 1) \ne 0$이기 때문이다. $X$와 $Y$의 $m + 1$제곱은 영사상이다.
- (다) $j = m - 2i \le -1$이면 $i \ge 1$이므로 $Xu_i \ne 0$이고, $X$는 $(\mathcal{V}_m)_{(j)}$에서 단사이다. $j \ge -1$이고 $(\mathcal{V}_m)_{(j+2)}$를 $u_i$가 생성하면 $m - 2i = j + 2 \ge 1$이므로 $i < m$이다. 그러면 $u_{i+1} \in (\mathcal{V}_m)_{(j)}$이고 $Xu_{i+1} = (i + 1)(m - i)u_i \ne 0$이므로 $X$는 $(\mathcal{V}_m)_{(j+2)}$ 위로 전사이다.
- (라) $j = m - 2i \ge 0$이면 $i + j = m - i \le m$이므로 $Y^j u_i = u_{m-i}$이고, 이것은 고윳값 $m - 2(m - i) = -j$의 고유공간을 생성한다.

**1의 존재.** [[weyl-complete-reducibility-theorem|바일의 완전 가약성 정리]]의 (2)에 의해 $V$는 기약인 불변 부분공간 $W_1, \dots, W_k$의 내부 직합이고, 모형의 (5)에 의해 $(W_i, \sigma_{W_i}) \cong \mathcal{V}_{m_i}$인 정수 $m_i \ge 0$이 있다. 표현의 몫, 직합, 쌍대의 (2)의 (ii)와 (iii)에 의해 $(V, \sigma) \cong \mathcal{V}_{m_1} \oplus \cdots \oplus \mathcal{V}_{m_k}$이다.

**직합으로 옮기기.** $R$가 이 동형사상이면 $R \circ \sigma(x) = \sigma'(x) \circ R$($\sigma'$은 직합의 표현)이므로 $R$는 $V_{(j)}$를 직합의 고유공간 위로, $\operatorname{Ker} \sigma(x)$를 $\operatorname{Ker} \sigma'(x)$ 위로 보낸다. 그러므로 (2)–(4)는 $V = \mathcal{V}_{m_1} \oplus \cdots \oplus \mathcal{V}_{m_k}$일 때 보이면 된다. 직합에서는 성분마다 작용하므로 $v \in V_{(j)}$인 것은 모든 성분 $v_i$가 $(\mathcal{V}_{m_i})_{(j)}$에 속한다는 것이고, 핵도 마찬가지이다. 따라서 (가)에 의해
$$
\begin{aligned}
&\dim_{\mathbb{C}} V_{(j)} \\
&\quad = |\{i : m_i \ge |j|, \\
&\qquad\quad m_i - j\text{는 짝수}\}|
\end{aligned}
$$
이다. 이 등식을 (마)로 가리킨다.

**2의 증명.** 각 $\mathcal{V}_{m_i}$의 기저 $u_0, \dots, u_{m_i}$를 포함 $\iota_i$로 보내 이어 붙인 열은 $V$를 생성하고 $\sigma(H)$의 정수 고윳값에 속하는 고유벡터로 이루어진다. 교환하는 대각화 가능 사상의 (1)에 의해 $\sigma(H)$는 대각화 가능이고 $V$는 고유공간들의 내부 직합이다. 정수가 아닌 고윳값은 없다. $\lambda$가 고윳값이고 $v$가 고유벡터이면 $v$의 $0$이 아닌 성분은 어떤 $\mathcal{V}_{m_i}$에서 고윳값 $\lambda$의 고유벡터이고, 모형의 (3)에 의해 $\lambda$는 정수이기 때문이다. 차원의 등식은 (마)의 오른쪽이 $j$를 $-j$로 바꾸어도 같다는 것이다.

**3의 증명과 1의 유일성.** $m \ge 0$이면 (마)에 의해 $\dim_{\mathbb{C}} V_{(m)}$은 $m_i - m$이 $0$ 이상인 짝수인 $i$의 개수이고, $\dim_{\mathbb{C}} V_{(m+2)}$는 $m_i - m$이 $2$ 이상인 짝수인 $i$의 개수이다. 차는 $m_i = m$인 $i$의 개수이다. 이 수는 $(V, \sigma)$만으로 정해지므로 (1)의 열은 순서를 빼면 하나뿐이다. (마)에 의해 $\dim_{\mathbb{C}} V_{(0)}$은 $m_i$가 짝수인 $i$의 개수이고 $\dim_{\mathbb{C}} V_{(1)}$은 $m_i$가 홀수인 $i$의 개수이므로 합은 $k$이다. (나)에 의해 $\operatorname{Ker} \sigma(X)$와 $\operatorname{Ker} \sigma(Y)$는 성분마다 $1$차원이므로 차원이 $k$이다.

**4의 증명.** (나)에 의해 $m_1, \dots, m_k$보다 크거나 같은 정수 $m \ge 0$에 대하여 $\sigma(X)^{m+1} = \sigma(Y)^{m+1} = o$이다. (i) $v \in V_{(j)}$이면 $\sigma(H)\sigma(X)v = \sigma(X)\sigma(H)v + \sigma([H, X])v = (j + 2)\sigma(X)v$이고, $Y$에 대해서도 같다. (ii)와 (iii)은 (다)와 (라)를 성분마다 쓴 것이다. 성분마다 단사이면 단사이고, 성분마다 전사이면 전사이다.

**5의 증명.** 표현의 동형사상은 $V_{(j)}$를 $V'_{(j)}$ 위로 보내므로 차원이 같다. 거꾸로 $j \ge 0$에서 차원이 같으면 (3)에 의해 두 표현의 분해에서 각 $\mathcal{V}_m$이 나오는 횟수가 같고, 직합은 순서를 바꾸어도 동형이므로 두 표현은 동형이다.
:::

## 예시와 반례

:::example[3×3 행렬의 왼쪽 위 칸에 넣은 sl₂(ℂ)]
$2 \times 2$ 행렬을 $3 \times 3$ 행렬의 왼쪽 위 칸에 넣고 나머지를 $0$으로 채우면 $\mathfrak{sl}_2(\mathbb{C})$는 $\mathfrak{sl}_3(\mathbb{C})$의 부분 리 대수가 됩니다. $x$를 $\operatorname{ad}(x)$로 보내면 $8$차원 공간 $V = \mathfrak{sl}_3(\mathbb{C})$ 위의 $\mathfrak{sl}_2(\mathbb{C})$의 표현입니다. $H = \operatorname{diag}(1, -1, 0)$이므로 $E_{p,q}$의 고윳값은 $H$의 $p$번째와 $q$번째 대각성분의 차입니다. $E_{1,2}$는 $2$, $E_{1,3}$과 $E_{3,2}$는 $1$이고, 전치한 것은 부호가 반대이며, 대각행렬은 $0$입니다. 차원은 $\dim V_{(0)} = 2$, $\dim V_{(1)} = 2$, $\dim V_{(2)} = 1$이고 $j \ge 3$이면 $0$입니다. (3)에 의해 $\mathcal{V}_0$이 $2 - 1 = 1$번, $\mathcal{V}_1$이 $2$번, $\mathcal{V}_2$가 $1$번 나옵니다. $1 + 2 \cdot 2 + 3 = 8$입니다.
:::

:::example[같은 공간의 다른 분해]
$H' = \operatorname{diag}(2, 0, -2)$, $X' = 2E_{1,2} + 2E_{2,3}$, $Y' = E_{2,1} + E_{3,2}$도 $[H', X'] = 2X'$, $[H', Y'] = -2Y'$, $[X', Y'] = H'$을 만족합니다. 이들이 생성하는 부분 리 대수의 $\mathfrak{sl}_3(\mathbb{C})$ 위의 표현에서 $H'$의 고윳값은 $4$가 $1$번, $2$가 $2$번, $0$이 $2$번이고 음수 쪽은 대칭입니다. (3)에 의해 $\mathcal{V}_4 \oplus \mathcal{V}_2$입니다. $5 + 3 = 8$입니다.
:::

:::counterexample[차원만으로는 표현이 정해지지 않는다]
$\mathcal{V}_1$과 $\mathcal{V}_0 \oplus \mathcal{V}_0$은 모두 $2$차원이지만 동형이 아닙니다. $\mathcal{V}_1$에서 $H$의 고윳값은 $1$, $-1$이고 $\mathcal{V}_0 \oplus \mathcal{V}_0$에서는 $0$뿐입니다. (5)에서 고유공간마다의 차원을 전체의 차원으로 바꿀 수 없습니다.
:::

:::counterexample[H 하나의 리 대수에서는 고윳값이 정수가 아닐 수 있다]
$\operatorname{span}_{\mathbb{C}}(H)$는 가환인 $1$차원 부분 리 대수이고, $H$를 $\mathbb{C}^2$ 위의 아무 선형사상으로 보내도 그 표현이 됩니다. $H$를 $\frac{1}{2}i_{\mathbb{C}^2}$로 보내면 고윳값이 정수가 아니고, $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$의 사상으로 보내면 대각화 가능하지도 않습니다. (2)는 $H$가 $X$, $Y$와 함께 작용하기 때문에 성립합니다.
:::

## 확인 질문

:::check[$\sigma(H)$의 고윳값이 중복을 세어 $3, 1, 1, 0, -1, -1, -3$이면 $(V, \sigma)$는 무엇과 동형인가?]
$\dim V_{(3)} = 1$, $\dim V_{(1)} = 2$, $\dim V_{(0)} = 1$이고 $\dim V_{(2)} = \dim V_{(5)} = 0$입니다. 따라서 $\mathcal{V}_3$이 $1$번, $\mathcal{V}_1$이 $2 - 1 = 1$번, $\mathcal{V}_0$이 $1$번 나오고 $V \cong \mathcal{V}_3 \oplus \mathcal{V}_1 \oplus \mathcal{V}_0$입니다. $4 + 2 + 1 = 7$입니다.
:::

:::check[$\sigma(H)$의 고윳값이 $2$와 $-2$뿐인 표현이 있는가?]
없습니다. $V_{(2)} \ne \{0_V\}$이면 (4)의 (i)과 (iii)에 의해 $v \in V_{(2)}$, $v \ne 0_V$에서 $\sigma(Y)^2v \ne 0_V$이므로 $\sigma(Y)v$는 $V_{(0)}$의 $0_V$이 아닌 원소입니다. 그래서 $0$도 고윳값입니다.
:::
