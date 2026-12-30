---
title: 반단순환
title_en: Semisimple Rings
aliases: [반단순 환, 반단순 아르틴 환, 극소 왼쪽 아이디얼, 반단순 대수, semisimple ring, semisimple Artinian ring, semisimple algebra, minimal left ideal]
kind: definition
field: ring-theory
msc: ["16D60", "16K99"]
level: undergrad
summary: 자신 위의 왼쪽 가군으로 보았을 때 반단순가군인 환을 반단순환이라 한다. 이것은 모든 유한생성 왼쪽 가군이 반단순가군이라는 것, 그리고 유한 길이이면서 모든 왼쪽 아이디얼이 멱등원 하나로 생성된다는 것과 같다. 단순가군의 종류는 유한하고 모두 환 안의 극소 왼쪽 아이디얼로 나타난다.
requires: [ring, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, composition-series-of-a-left-module, simple-left-module, semisimple-module, isotypic-components, center-and-opposite-ring, direct-product-of-rings, division-ring, matrix-ring-over-a-ring]
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Example 2.14 의 2, Definition 2.15, Proposition 2.16, p.27"
    checked: original
    note: "출처는 유한차원 대수에서 근기가 0 인 것을 반단순이라 하고, 이것이 자신의 표현으로서 기약 표현의 직합인 것, 모든 유한차원 표현이 기약 표현의 직합인 것과 같음을 증명한다. 이 항목은 단위원을 갖는 환에서 왼쪽 가군 R 이 반단순가군이라는 조건을 정의로 삼는다. 반례 '반단순환의 부분환은 반단순환이 아닐 수 있다'의 위삼각행렬의 환은 Example 2.14 의 2 에서 크기가 2 인 경우이고, 출처는 그 근기를 구한다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/Basic.lean:75, :428, :449, :462, :470"
    checked: original
    note: "반단순환의 정의, 그 위의 모든 가군이 반단순가군이라는 것, 두 반단순환의 직곱, 전사 환 준동형의 상, 왼쪽 아이디얼이 멱등원으로 생성된다는 것이다. (1)과 (3)에 해당한다. 출처는 영환도 반단순환으로 본다."
  - ref: bresar-wedderburn-artin
    loc: "2.5절의 극소 왼쪽 아이디얼의 정의, Example 2.11, p.4; Example 2.13, p.5"
    checked: original
    note: "출처의 극소 왼쪽 아이디얼의 정의가 이 항목의 것과 같다. 반례 '정역은 반단순환이 아닐 수 있다'는 Example 2.13 과 같은 대상이고, 2nZ 가 nZ 보다 작다는 까닭도 같다. 반례 '반단순환의 부분환은 반단순환이 아닐 수 있다'에서 행렬환을 나누는 두 왼쪽 아이디얼은 Example 2.11 의 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1 \ne 0$을 갖는 [[ring|환]]이라 하자. [[left-module|왼쪽 가군]]과 유한생성, [[homomorphism-of-left-modules|왼쪽 가군의 준동형]], [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]과 내부 직합을 쓰고, $R$은 자신의 곱셈으로 왼쪽 $R$-가군으로 본다. 단순가군, 유한 길이, 중복도 $[M : S]$는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것, 여가군은 [[semisimple-module|반단순가군]]의 것이다. 왼쪽 아이디얼과 멱등원은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다.

**극소 왼쪽 아이디얼.** $R$의 왼쪽 아이디얼 $L$이 **극소 왼쪽 아이디얼**(minimal left ideal)인 것은 정확히 $L \ne \{0\}$이고, $L' \subseteq L$인 왼쪽 아이디얼 $L'$이 $\{0\}$과 $L$뿐일 때이다. 곧 왼쪽 $R$-가군 $R$의 단순 부분가군이다.

**반단순환.** $R$이 **반단순환**(semisimple ring)인 것은 정확히 왼쪽 $R$-가군 $R$이 [[semisimple-module|반단순가군]]일 때, 곧 $R$이 극소 왼쪽 아이디얼 유한 개의 합일 때이다. $k$가 체이고 $k$-대수 $A$가 환으로서 반단순환이면 $A$를 **반단순 대수**라 한다.

다음이 성립한다.

1. (같은 조건) 다음은 서로 동치이다.
   - (가) $R$은 반단순환이다.
   - (나) 모든 유한생성 왼쪽 $R$-가군은 반단순가군이다.
   - (다) 왼쪽 $R$-가군 $R$은 유한 길이이고, $R$의 모든 왼쪽 아이디얼 $L$에 대하여 $L = Re$인 멱등원 $e$가 있다.
2. (단순가군) $R$이 반단순환이고 극소 왼쪽 아이디얼 $L_1, \dots, L_n$의 내부 직합이라 하자.
   - (i) $n \ge 1$이고 모든 단순 왼쪽 $R$-가군은 어떤 $L_i$와 동형이다.
   - (ii) 자연수 $r$과 어느 둘도 동형이 아닌 단순 왼쪽 $R$-가군 $S_1, \dots, S_r$이 있어 모든 단순 왼쪽 $R$-가군은 이 가운데 정확히 하나와 동형이다. $r$은 하나로 정해지고, 모든 $j$에서 $[R : S_j] \ge 1$이다.
   - (iii) (ii)의 $S_1, \dots, S_r$과 유한생성 왼쪽 $R$-가군 $M$에 대하여 $m_j = [M : S_j]$라 하면 $M \cong S_1^{m_1} \oplus \cdots \oplus S_r^{m_r}$이다. 유한생성 왼쪽 $R$-가군 $M$, $M'$이 동형인 것은 정확히 모든 $j$에서 $[M : S_j] = [M' : S_j]$일 때이다.
3. (물려받는 성질)
   - (i) $R$이 반단순환이고 $I$가 $R$의 진아이디얼(양쪽)이면 $R/I$는 반단순환이다. $R'$이 단위원을 갖는 환이고 $1$을 $1$로 보내는 전사 환 준동형 $R \to R'$이 있으면 $R'$은 반단순환이다. 특히 반단순환과 동형인 환은 반단순환이다.
   - (ii) $h$가 자연수이고 $R_1, \dots, R_h$가 단위원을 갖는 환의 열이면, [[direct-product-of-rings|환의 직곱]] $\prod_{i=1}^{h} R_i$가 반단순환인 것은 정확히 모든 $R_i$가 반단순환일 때이다.
4. (반단순환 위의 가군) $R$이 반단순환이고 $M$이 왼쪽 $R$-가군이면, $M$이 유한생성인 것, 반단순가군인 것, 유한 길이인 것은 서로 같다. 이때 $M$의 모든 부분가군은 여가군을 갖는다.
5. (나눗셈환) [[division-ring|나눗셈환]]은 반단순환이다. 특히 체는 반단순환이다.
:::

:::english
Let $R$ be a ring with identity $1 \ne 0$. We use left modules and finite generation, homomorphisms of left modules, and finite direct sums and internal direct sums of left modules, and regard $R$ as a left $R$-module by its own multiplication. Simple modules, finite length and the multiplicity $[M : S]$ are those of the entry on composition series of a left module, and complements are those of the entry on semisimple modules. Left ideals and idempotents are those of the entry on the center and the opposite ring.

**Minimal left ideals.** A left ideal $L$ of $R$ is a **minimal left ideal** exactly when $L \ne \{0\}$ and the only left ideals $L'$ with $L' \subseteq L$ are $\{0\}$ and $L$. In other words, it is a simple submodule of the left $R$-module $R$.

**Semisimple rings.** $R$ is a **semisimple ring** exactly when the left $R$-module $R$ is a semisimple module, that is, when $R$ is a sum of finitely many minimal left ideals. If $k$ is a field and a $k$-algebra $A$ is a semisimple ring, $A$ is called a **semisimple algebra**.

The following hold.

1. (Equivalent conditions) The following are equivalent.
   - (가) $R$ is a semisimple ring.
   - (나) Every finitely generated left $R$-module is semisimple.
   - (다) The left $R$-module $R$ has finite length, and for every left ideal $L$ of $R$ there is an idempotent $e$ with $L = Re$.
2. (Simple modules) Let $R$ be a semisimple ring that is the internal direct sum of minimal left ideals $L_1, \dots, L_n$.
   - (i) $n \ge 1$, and every simple left $R$-module is isomorphic to some $L_i$.
   - (ii) There are a natural number $r$ and simple left $R$-modules $S_1, \dots, S_r$, no two of them isomorphic, such that every simple left $R$-module is isomorphic to exactly one of them. The number $r$ is unique, and $[R : S_j] \ge 1$ for all $j$.
   - (iii) For $S_1, \dots, S_r$ as in (ii) and a finitely generated left $R$-module $M$, put $m_j = [M : S_j]$. Then $M \cong S_1^{m_1} \oplus \cdots \oplus S_r^{m_r}$. Finitely generated left $R$-modules $M$, $M'$ are isomorphic exactly when $[M : S_j] = [M' : S_j]$ for all $j$.
3. (Inheritance)
   - (i) If $R$ is a semisimple ring and $I$ a proper two-sided ideal of $R$, then $R/I$ is a semisimple ring. If $R'$ is a ring with identity and there is a surjective ring homomorphism $R \to R'$ sending $1$ to $1$, then $R'$ is a semisimple ring. In particular a ring isomorphic to a semisimple ring is semisimple.
   - (ii) If $h$ is a natural number and $R_1, \dots, R_h$ are rings with identity, then the direct product $\prod_{i=1}^{h} R_i$ is a semisimple ring exactly when all $R_i$ are semisimple rings.
4. (Modules over a semisimple ring) If $R$ is a semisimple ring and $M$ a left $R$-module, then $M$ is finitely generated exactly when it is semisimple, and exactly when it has finite length. In that case every submodule of $M$ has a complement.
5. (Division rings) A division ring is a semisimple ring. In particular a field is a semisimple ring.
:::

## 직관

환을 이해하는 한 방법은 그 위의 가군을 보는 것입니다. 체 위에서는 유한생성 가군이 모두 $k^n$이고, 부분가군은 언제나 여가군을 갖습니다. 반단순환은 이 편리한 성질을 가진 환입니다. 단순가군이 한 종류가 아니라 여러 종류일 수 있다는 것만 다릅니다. 유한생성 가군은 단순가군의 종류마다 몇 번 나오는지를 적은 수의 열로 정해집니다.

이 성질을 모든 가군에서 확인할 필요는 없습니다. 유한생성 가군은 $Rx_1 + \cdots + Rx_n$이고 $Rx_i$는 $R$의 몫가군이므로, 가군 $R$ 하나만 단순 부분가군의 합이면 됩니다. 단순가군도 모두 $R$ 안에서 찾을 수 있습니다.

정의는 $R$을 왼쪽 가군으로 보고 한 것입니다. 오른쪽 가군으로 보아 같은 정의를 하면 $R^{\mathrm{op}}$가 반단순환이라는 조건이 됩니다. 두 조건이 같은지는 정의만 보아서는 알 수 없습니다.

## 증명

:::idea
$R$이 단순 부분가군의 합이면 $R$의 몫과 그 합도 그렇다. 왼쪽 아이디얼이 멱등원으로 생성된다는 것은 그것이 여가군을 갖는다는 것과 같은 말이다.
:::

:::hint
(3)에서는 환 $R/I$를 왼쪽 $R$-가군으로도, 왼쪽 $R/I$-가군으로도 본다. 두 쪽의 부분가군은 같다.
:::

:::proof
**1의 증명.** (가)를 가정하고 $M = Rx_1 + \cdots + Rx_n$이라 하자. [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (6)의 (ii)에 의해 $Rx_i \cong R/\operatorname{Ann}_R(x_i)$이므로 [[semisimple-module|반단순가군]]의 (3)의 (i)에 의해 $Rx_i$는 반단순가군이고, 같은 항목의 (3)의 (ii)에 의해 $M$도 반단순가군이다. $R = R1$은 유한생성이므로 (나)에서 (가)가 나온다. [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (4)의 (iii)에 의해 왼쪽 아이디얼 $L$이 여가군을 갖는 것은 $L = Re$인 멱등원 $e$가 있다는 것이다. 따라서 (가)와 (다)가 같다는 것은 반단순가군의 (2)의 (가)와 (라)가 같다는 것이다.

**2의 증명.** (i) $R \ne \{0\}$이므로 $n \ge 1$이다. $S$가 단순가군이면 [[simple-left-module|단순가군]]의 (2)의 (ii)에 의해 $S$는 $R$의 몫가군과 동형이고, 반단순가군의 (1)의 (ii)에 의해 $L_1, \dots, L_n$ 가운데 몇 개의 직합과 동형이다. $S$의 길이가 $1$이므로 그 개수는 $1$이다.

(ii) $R$은 유한 길이이므로 단순가군의 (2)의 (iii)이다. 단순가군의 종류의 개수가 $r$이므로 $r$은 하나로 정해진다.

(iii) (1)에 의해 $M$은 반단순가군이다. $M$에 나오는 단순가군은 $m_j \ge 1$인 $S_j$이므로 [[isotypic-components|등형 성분과 자기준동형환]]의 (1)에서 첫 문장이 나온다. $m_j = 0$이면 $S_j^{0} = \{0\}$이다. 둘째 문장은 그 항목의 (2)이다.

**3의 증명.** (i) 왼쪽 $R$-가군 $R/I$는 반단순가군의 (3)의 (i)에 의해 반단순가군이고, 같은 항목의 (4)를 표준 준동형 $R \to R/I$에 쓰면 왼쪽 $R/I$-가군으로도 그렇다. $\theta : R \to R'$이 전사이면 $\theta$로 스칼라를 제한한 왼쪽 $R$-가군 $R'$은 $\theta$에 의한 $R$의 상이므로 반단순가군이고, 다시 (4)에 의해 왼쪽 $R'$-가군으로도 그렇다.

(ii) $R = \prod_i R_i$라 하자. $i$번째 성분을 읽는 $p_i : R \to R_i$는 $1$을 $1$로 보내는 전사 환 준동형이므로 $R$이 반단순환이면 (i)에 의해 $R_i$도 그렇다. 거꾸로 모든 $R_i$가 반단순환이라 하자. $c_i$를 $i$번째 성분이 $1$이고 나머지가 $0$인 원소라 하면, 왼쪽 가군의 유한 직합의 (5)의 (i)에 의해 $R$은 $c_1R, \dots, c_hR$의 내부 직합이다. $x$를 $p_i(x)$로 보내는 함수는 $c_iR$에서 $p_i$로 스칼라를 제한한 왼쪽 $R$-가군 $R_i$로의 동형사상이다. 반단순가군의 (4)에 의해 이것은 반단순가군이고, (3)의 (ii)에 의해 $R$도 그렇다.

**4의 증명.** 유한생성이면 (1)에 의해 반단순가군이고, 반단순가군이면 그 항목의 (2)에 의해 유한 길이이며 모든 부분가군이 여가군을 갖는다. 유한 길이이면 조성열 항목의 (4)의 (i)과 (iii)에 의해 유한생성이다.

**5의 증명.** 나눗셈환의 (6)에 의해 나눗셈환의 왼쪽 아이디얼은 $\{0\}$과 자신뿐이므로 자신이 극소 왼쪽 아이디얼이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_6$과 $\mathbb{Z}_4$]
$\mathbb{Z}_6$의 극소 왼쪽 아이디얼은 $\{[0], [3]\}$과 $\{[0], [2], [4]\}$이고 그 합은 $\mathbb{Z}_6$이므로 $\mathbb{Z}_6$은 반단순환입니다. 두 아이디얼은 각각 멱등원 $[3]$과 $[4]$로 생성됩니다. $[3][3] = [9] = [3]$이고 $[4][4] = [16] = [4]$이며 $[3] + [4] = [1]$입니다. $\mathbb{Z}_4$의 극소 왼쪽 아이디얼은 $\{[0], [2]\}$ 하나이므로 $\mathbb{Z}_4$는 반단순환이 아닙니다. $\mathbb{Z}_4$의 멱등원은 $[0]$과 $[1]$뿐이고 $\{[0], [2]\}$를 생성하는 멱등원이 없습니다.
:::

:::counterexample[반단순환의 부분환은 반단순환이 아닐 수 있다]
$k$가 체이면 [[matrix-ring-over-a-ring|환 위의 행렬환]] $M_{2 \times 2}(k)$는 반단순환입니다. $\begin{pmatrix} a & 0 \\ c & 0 \end{pmatrix}$ 꼴의 행렬 전체와 $\begin{pmatrix} 0 & b \\ 0 & d \end{pmatrix}$ 꼴의 행렬 전체는 둘 다 극소 왼쪽 아이디얼이고 그 합이 전체이기 때문입니다. 그 부분환인 위삼각행렬 전체 $T$를 보겠습니다. $kE_{1,2}$는 $T$의 왼쪽 아이디얼입니다. $T$가 반단순환이면 $kE_{1,2} = Te$인 멱등원 $e$가 있어야 하는데, $e = cE_{1,2}$이면 $ee = O$이므로 $e = O$이고 $Te = \{O\}$이 되어 모순입니다.
:::

:::counterexample[정역은 반단순환이 아닐 수 있다]
$\mathbb{Z}$에는 극소 왼쪽 아이디얼이 없으므로 $\mathbb{Z}$는 반단순환이 아닙니다. $n \ge 1$이면 $2n\mathbb{Z}$가 $n\mathbb{Z}$ 안의 더 작은 아이디얼입니다. $\mathbb{Z}$의 멱등원이 $0$과 $1$뿐이라는 것으로도 알 수 있습니다. $2\mathbb{Z}$를 생성하는 멱등원이 없습니다.
:::

## 확인 질문

:::check[반단순환 $R$에서 $x \in R$이면 $x = xyx$인 $y \in R$이 있는가?]
있습니다. (1)의 (다)에 의해 $Rx = Re$인 멱등원 $e$가 있습니다. $e = yx$인 $y$가 있고, $x \in Re$이므로 $x = xe = xyx$입니다. $x$가 가역원이 아니어도 $y$가 역원 비슷한 구실을 합니다.
:::

:::check[$k \times k$ 위의 단순가군은 몇 종류인가?]
$k$가 체이면 두 종류입니다. $k \times \{0\}$과 $\{0\} \times k$가 극소 왼쪽 아이디얼이고 그 합이 $k \times k$입니다. $(1, 0)$이 앞에서는 항등함수로, 뒤에서는 영 준동형으로 작용하므로 둘은 동형이 아닙니다. 둘 다 $k$ 위에서 $1$차원이지만 $k \times k$-가군으로는 다릅니다.
:::
