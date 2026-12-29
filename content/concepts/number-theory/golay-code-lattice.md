---
title: 골레이 부호의 격자
title_en: The Lattice of the Extended Golay Code
aliases: [골레이 부호에서 만든 격자, 24차원의 짝수 유니모듈러 격자, Golay code lattice, Construction A of the Golay code]
kind: proposition
field: number-theory
msc: ["11H71", "11H06", "94B05"]
level: undergrad
summary: "확장 이진 골레이 부호에서 구성 A로 만든 격자는 ℝ²⁴ 의 짝수 유니모듈러 격자이고, 노름의 제곱이 2 인 원소가 48 개뿐이다. 이것을 𝔏(E₈) 세 개의 직교합과 𝔏(D₂₄)⁺ 와 견주어 세 격자가 서로 등거리 동치가 아니고 세타 급수도 다름을 증명한다."
proof: full
requires: [even-and-odd, square-root-exists, number-of-elements-is-unique, standard-basis, norm-in-inner-product-space, rn-identifications-and-concatenation, block-code-and-minimum-distance, hamming-weight, dual-code, extended-golay-code, doubly-even-self-dual-codes, construction-a, lattice-in-rn, gram-matrix-of-a-lattice, integral-and-unimodular-lattices, e8-lattice, theta-series-of-a-lattice, two-lattices-with-the-same-theta-series]
sources:
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.3절 The Leech Lattice, p.5–6"
    checked: original
    note: "확장 이진 골레이 부호에 구성 A 를 써서 짝수 유니모듈러 격자를 얻고, 노름의 제곱이 2 인 벡터가 48 개라고 말한다. 이어서 이 벡터들을 없애 리치 격자를 만든다. 이 항목은 앞부분만 증명하고 리치 격자는 만들지 않는다. 원문은 무게가 12 와 16 인 부호어의 개수 2576 과 759 를 무게 16 과 20 의 것으로 적었는데, 확장 이진 골레이 부호의 부호어의 무게는 0, 8, 12, 16, 24 이다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.4절, Example 1.15, p.17"
    checked: original
    note: "확장 이진 골레이 부호가 자기 쌍대이고 부호어의 무게가 0, 8, 12, 16, 24 라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathcal{G}$는 [[extended-golay-code|확장 이진 골레이 부호]]이고 $\mathfrak{L}_{\mathcal{G}} \subseteq \mathbb{R}^{24}$는 거기서 [[construction-a|구성 A]]로 만든 격자이다. $e_1, \dots, e_{24}$는 [[standard-basis|표준기저]]이다. $\mathfrak{L}(\mathrm{E}_8)$은 [[e8-lattice|𝔏(E₈)]], $\mathfrak{L}(\mathrm{D}_{24})^{+}$는 [[two-lattices-with-the-same-theta-series|세타 급수가 같은 두 격자]]의 것이다. 짝수 격자, 유니모듈러 격자, 직교합은 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]], 등거리 동치는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]], 개수 $a_{\mathfrak{L}}(r)$과 세타 급수는 [[theta-series-of-a-lattice|격자의 세타 급수]]의 것이다.

다음이 성립한다.

1. (짝수 유니모듈러 격자) $\mathfrak{L}_{\mathcal{G}}$는 짝수 격자이면서 유니모듈러 격자이다.
2. (가장 짧은 원소) $\mathfrak{L}_{\mathcal{G}}$의 $0$이 아닌 원소의 노름의 제곱의 최솟값은 $2$이고, $\lVert x \rVert^2 = 2$인 원소는 $\sqrt{2}\,e_i$와 $-\sqrt{2}\,e_i$($1 \le i \le 24$)의 $48$개뿐이다.
3. (차원 $24$의 세 격자) $\mathfrak{E} = \mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)$로 두면, 짝수 격자이면서 유니모듈러 격자인 $\mathbb{R}^{24}$의 세 격자에서
   $$
   \begin{aligned}
   a_{\mathfrak{L}_{\mathcal{G}}}(2) &= 48, \\
   a_{\mathfrak{E}}(2) &= 720, \\
   a_{\mathfrak{L}(\mathrm{D}_{24})^{+}}(2) &= 1104
   \end{aligned}
   $$
   이다. 따라서 세 격자는 둘씩 등거리 동치가 아니고, 세 격자의 세타 급수는 서로 다르다.
:::

:::english
$\mathcal{G}$ is the extended binary Golay code and $\mathfrak{L}_{\mathcal{G}} \subseteq \mathbb{R}^{24}$ is the lattice obtained from it by Construction A. $e_1, \dots, e_{24}$ is the standard basis. The lattices $\mathfrak{L}(\mathrm{E}_8)$ and $\mathfrak{L}(\mathrm{D}_{24})^{+}$ are as in the corresponding entries. So are even and unimodular lattices, orthogonal sums, isometric lattices, the numbers $a_{\mathfrak{L}}(r)$ and theta series.

The following hold.

1. (Even unimodular lattice) $\mathfrak{L}_{\mathcal{G}}$ is both even and unimodular.
2. (Shortest elements) The minimum of the squared norms of the nonzero elements of $\mathfrak{L}_{\mathcal{G}}$ is $2$, and the only elements with $\lVert x \rVert^2 = 2$ are the $48$ elements $\sqrt{2}\,e_i$ and $-\sqrt{2}\,e_i$ for $1 \le i \le 24$.
3. (Three lattices in dimension $24$) Put $\mathfrak{E} = \mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8) \frown \mathfrak{L}(\mathrm{E}_8)$. For these three lattices in $\mathbb{R}^{24}$, each both even and unimodular, we have
   $$
   \begin{aligned}
   a_{\mathfrak{L}_{\mathcal{G}}}(2) &= 48, \\
   a_{\mathfrak{E}}(2) &= 720, \\
   a_{\mathfrak{L}(\mathrm{D}_{24})^{+}}(2) &= 1104.
   \end{aligned}
   $$
   Hence no two of the three lattices are isometric, and the three theta series are different.
:::

## 직관

부호어의 무게가 클수록 구성 A에서 부호어가 주는 벡터는 깁니다. 골레이 부호의 $0$이 아닌 부호어는 무게가 $8$ 이상이므로 여기서 나오는 벡터는 노름의 제곱이 $4$ 이상입니다. 남는 짧은 벡터는 부호와 상관없이 언제나 생기는 $\pm\sqrt{2}\,e_i$뿐입니다.

이 $48$개만 없앨 수 있다면 가장 짧은 벡터의 노름의 제곱이 $4$인 짝수 유니모듈러 격자를 얻게 됩니다. 그런 격자가 실제로 있고 리치 격자라고 부릅니다. 이 항목에서는 그 격자를 만들지 않습니다.

차원 $8$과 $16$에서 본 세타 급수는 무게로 하나씩 정해졌습니다. 차원 $24$에서는 그렇지 않습니다. 세 격자는 가장 짧은 벡터의 개수부터 다르므로 세타 급수로 바로 구별됩니다.

## 증명

:::idea
(1)과 (2)는 골레이 부호의 성질을 [[construction-a|구성 A]]에 넣은 것이고, (3)은 노름의 제곱이 $2$인 원소를 세 격자에서 따로 세는 일입니다.
:::

:::hint
직교합의 원소에서 노름의 제곱은 성분마다의 노름의 제곱의 합입니다. 짝수를 더해 $2$를 만드는 방법은 몇 가지입니까?
:::

:::proof
**1의 증명.** [[extended-golay-code|확장 이진 골레이 부호]]의 (2)와 (3)에 의해 $\mathcal{G}$는 자기 쌍대 부호이고 모든 부호어의 해밍 무게가 $4$의 배수이다. 곧 $\mathcal{G}$는 이중 짝수인 자기 쌍대 부호이므로, 구성 A의 (4)에 의해 $\mathfrak{L}_{\mathcal{G}}$는 짝수 격자이면서 유니모듈러 격자이다.

**2의 증명.** 확장 이진 골레이 부호의 (4)에 의해 $\mathcal{G}$의 최소 거리는 $8$이고 해밍 무게가 $4$인 부호어는 없다. 구성 A의 (5)의 (ii)에 의해 최솟값은 $2$와 $8/2 = 4$ 가운데 작은 $2$이다. 같은 (5)의 (iii)을 $n = 24$, $A_4 = 0$으로 쓰면 노름의 제곱이 $2$인 원소는 $\pm\sqrt{2}\,e_i$의 $2 \cdot 24 = 48$개뿐이다.

**3의 증명.** $\mathfrak{E}$는 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 (4)의 (iii)을 두 번 써서, $\mathfrak{L}(\mathrm{D}_{24})^{+}$는 [[two-lattices-with-the-same-theta-series|세타 급수가 같은 두 격자]]의 (1)의 (i)에 의해 짝수 격자이면서 유니모듈러 격자이다.

첫째 값은 (2)이다. $x, y, w \in \mathfrak{L}(\mathrm{E}_8)$이면 $\lVert x \frown y \frown w \rVert^2$은 $0$ 이상인 짝수 $\lVert x \rVert^2$, $\lVert y \rVert^2$, $\lVert w \rVert^2$의 합이다. 이것이 $2$인 것은 정확히 셋 가운데 하나가 $2$이고 나머지가 $0$일 때이고, [[e8-lattice|𝔏(E₈)]]의 (2)에 의해 자리마다 $240$개이므로 모두 $3 \cdot 240 = 720$개이다. 셋째 값은 세타 급수가 같은 두 격자의 (1)의 (ii)에 의해 $2 \cdot 24 \cdot 23 = 1104$이다.

세 수가 서로 다르므로 [[theta-series-of-a-lattice|격자의 세타 급수]]의 (4)에 의해 세 격자는 둘씩 등거리 동치가 아니고, (3)에 의해 세타 급수도 서로 다르다.
:::

## 예시와 반례

:::example[무게가 $8$인 부호어가 주는 벡터]
$c \in \mathcal{G}$의 무게가 $8$이면 $c$의 $1$의 자리에 $\frac{1}{\sqrt{2}}$이나 $-\frac{1}{\sqrt{2}}$을 놓고 나머지에 $0$을 놓은 벡터 $2^8 = 256$개가 $\mathfrak{L}_{\mathcal{G}}$의 원소입니다. 노름의 제곱은 $8/2 = 4$입니다. $\sqrt{2}\,(e_1 + e_2)$도 노름의 제곱이 $4$인 원소입니다.
:::

:::example[가장 짧은 원소들이 놓인 모양]
$\mathfrak{L}_{\mathcal{G}}$의 가장 짧은 원소 $48$개는 서로 직교하는 $24$개의 직선 위에 두 개씩 놓여 있습니다. $\mathfrak{L}(\mathrm{E}_8)$에서는 가장 짧은 원소 가운데 $\mathbb{Z}$-기저를 고를 수 있었지만, 여기서는 그럴 수 없습니다. $\pm\sqrt{2}\,e_i$가 생성하는 부분군은 $\sqrt{2}\,\mathbb{Z}^{24}$이고 여부피는 $2^{12}$입니다.
:::

:::counterexample[이중 짝수가 아닌 자기 쌍대 부호를 쓰면]
길이 $24$의 자기 쌍대 부호로 $\{00, 11\}$을 열두 번 이어 붙인 것도 있습니다. 무게가 $2$인 부호어가 있으므로 구성 A로 만든 격자에는 노름의 제곱이 $1$인 원소가 있습니다. 유니모듈러 격자이지만 짝수 격자는 아닙니다.
:::

## 확인 질문

:::check[$\mathfrak{L}_{\mathcal{G}}$에서 $\mathfrak{L}(\mathrm{E}_8)$과 등거리 동치인 부분군을 찾을 수 있는가?]
없습니다. 그런 부분군이 있다면 노름의 제곱이 $2$인 원소가 그 안에만 $240$개 있어야 하는데, (2)에 의해 $\mathfrak{L}_{\mathcal{G}}$ 전체에 $48$개뿐입니다.
:::

:::check[$\mathcal{G}$ 대신 최소 거리가 더 큰 부호를 쓰면 가장 짧은 원소의 노름의 제곱이 $2$보다 커지는가?]
아닙니다. $\sqrt{2}\,e_i$는 어떤 부호에서나 구성 A로 만든 격자의 원소이므로 최솟값은 $2$를 넘지 못합니다. 더 큰 값을 얻으려면 구성 자체를 바꾸어야 합니다.
:::
