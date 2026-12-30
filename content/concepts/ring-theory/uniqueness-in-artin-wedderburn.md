---
title: 아르틴–웨더번 분해의 유일성
title_en: Uniqueness in the Artin–Wedderburn Theorem
aliases: [반단순환의 분해의 유일성, 반단순환의 좌우 대칭, 웨더번 분해의 유일성, uniqueness of the Wedderburn decomposition, left-right symmetry of semisimplicity]
kind: theorem
field: ring-theory
msc: ["16D60", "16S50"]
level: undergrad
summary: 반단순환을 나눗셈환 위의 행렬환의 직곱으로 적을 때, 인자의 개수와 행렬의 크기와 나눗셈환은 순서와 동형을 빼면 하나로 정해진다. 인자는 단순가군의 종류와 하나씩 대응하고, 이것으로 반단순환이라는 조건이 왼쪽과 오른쪽에서 같다는 것도 나온다.
requires: [ring, semisimple-ring, artin-wedderburn-theorem, matrix-rings-over-division-rings, matrix-ring-over-a-ring, simple-left-module, composition-series-of-a-left-module, semisimple-module, endomorphism-ring-of-a-left-module, homomorphism-of-left-modules, left-module, direct-sum-of-left-modules, modules-over-a-division-ring, center-and-opposite-ring, direct-product-of-rings, division-ring]
proof: full
sources:
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/WedderburnArtin.lean:236, :243"
    checked: original
    note: "반단순환의 반대환이 반단순환이라는 것과 그 역이다. (3)에 해당하고, 행렬환의 반대환을 전치로 되돌리는 증명도 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Theorem 2.6, p.24–25"
    checked: original
    note: "출처는 체 위의 행렬대수의 직합의 기약 표현이 열벡터의 공간뿐이라는 것을 증명한다. (1)은 그것을 나눗셈환 위의 행렬환의 직곱에서 말하고, 직곱 위의 단순가군과 나눗셈환 위의 행렬환의 단순가군을 합쳐 증명한다."
  - ref: stacks-project-brauer
    loc: "Tag 074K, lemma-similar 의 증명, brauer.tex:390–414"
    checked: original
    note: "출처는 중심 나눗셈대수 위의 두 행렬대수가 동형이면 단순가군의 자기준동형환이 같으므로 나눗셈대수가 동형이라고 증명한다. (2)에서 인자가 하나인 경우이고, 자기준동형환으로 나눗셈환을 되찾는 방법이 같다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Basic examples, p.4"
    checked: original
    note: "반례 '성분의 환이 나눗셈환이 아니면 크기가 정해지지 않을 수 있다'의 동형은 출처가 적는 행렬의 행렬에 관한 동형에서 두 크기가 모두 2 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1 \ne 0$을 갖는 [[ring|환]]이라 하자. $r$, $n_1, \dots, n_r$이 자연수이고 $D_1, \dots, D_r$이 [[division-ring|나눗셈환]]이며, $\psi$가 $R$에서 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 [[direct-product-of-rings|환의 직곱]]으로 가는 환 동형사상 $\psi : R \to \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)$라 하자. [[artin-wedderburn-theorem|아르틴–웨더번 정리]]에 의해 이런 $\psi$가 있는 것은 정확히 $R$이 [[semisimple-ring|반단순환]]일 때이다. $\psi(x)$의 $i$번째 성분을 $\psi_i(x)$로 쓰자. $S_i = D_i^{n_i}$를 [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 열의 가군으로 보고, $x \in R$의 스칼라배를 $\psi_i(x)s$로 정하여 왼쪽 $R$-가군으로 본다. 단순가군과 중복도 $[R : S]$는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것, $\operatorname{End}_R$은 [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 것이고, 반대환과 $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다.

1. (인자와 단순가군) $S_1, \dots, S_r$은 어느 둘도 동형이 아닌 단순 왼쪽 $R$-가군이고, 모든 단순 왼쪽 $R$-가군은 이 가운데 정확히 하나와 동형이다. 모든 $i$에서 $\operatorname{End}_R(S_i) \cong D_i^{\mathrm{op}}$이고 $[R : S_i] = n_i$이다. 왼쪽 $\operatorname{End}_R(S_i)$-가군 $S_i$는 유한생성이고, 그 차원은 [[modules-over-a-division-ring|나눗셈환 위의 가군]]의 뜻에서 $n_i$이다.
2. (유일성) $s$, $m_1, \dots, m_s$도 자연수이고 $D'_1, \dots, D'_s$도 나눗셈환이며 $R \cong \prod_{j=1}^{s} M_{m_j \times m_j}(D'_j)$이면, $r = s$이고 전단사 $\sigma : \{1, \dots, r\} \to \{1, \dots, r\}$이 있어 모든 $i$에서 $n_i = m_{\sigma(i)}$, $D_i \cong D'_{\sigma(i)}$이다. $k$가 체이고 $R$과 모든 $D_i$, $D'_j$가 $k$-대수이며 두 동형이 $k$-대수의 동형이면 $D_i \cong D'_{\sigma(i)}$도 $k$-대수의 동형이다.
3. (좌우 대칭) $Q$가 단위원을 갖는 환이면, $Q$가 반단순환인 것은 정확히 $Q^{\mathrm{op}}$가 반단순환일 때이다. 곧 환을 왼쪽 가군으로 보고 정한 조건은 오른쪽 가군으로 보고 정한 조건과 같다. 위의 $R$에서 왼쪽 가군으로서의 길이 $\operatorname{len}_R R$과 $\operatorname{len}_{R^{\mathrm{op}}} R^{\mathrm{op}}$는 모두 $n_1 + \cdots + n_r$이다.
:::

:::english
Let $R$ be a ring with identity $1 \ne 0$. Let $r$, $n_1, \dots, n_r$ be natural numbers, $D_1, \dots, D_r$ division rings and $\psi : R \to \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)$ a ring isomorphism. By the Artin–Wedderburn theorem such a $\psi$ exists exactly when $R$ is a semisimple ring. Write $\psi_i(x)$ for the $i$th component of $\psi(x)$. Regard $S_i = D_i^{n_i}$ as the column module of the entry on matrix rings over division rings, and as a left $R$-module by letting $x \in R$ act by $\psi_i(x)s$. Simple modules and the multiplicity $[R : S]$ are those of the entry on composition series of a left module, $\operatorname{End}_R$ is that of the entry on the endomorphism ring of a left module, and opposite rings and the conventions on $k$-algebras are those of the entry on the center and the opposite ring.

1. (Factors and simple modules) $S_1, \dots, S_r$ are simple left $R$-modules, no two of them isomorphic, and every simple left $R$-module is isomorphic to exactly one of them. For all $i$, $\operatorname{End}_R(S_i) \cong D_i^{\mathrm{op}}$ and $[R : S_i] = n_i$. The left $\operatorname{End}_R(S_i)$-module $S_i$ is finitely generated, and its dimension in the sense of the entry on modules over a division ring is $n_i$.
2. (Uniqueness) If $s$, $m_1, \dots, m_s$ are also natural numbers, $D'_1, \dots, D'_s$ are also division rings, and $R \cong \prod_{j=1}^{s} M_{m_j \times m_j}(D'_j)$, then $r = s$ and there is a bijection $\sigma : \{1, \dots, r\} \to \{1, \dots, r\}$ with $n_i = m_{\sigma(i)}$ and $D_i \cong D'_{\sigma(i)}$ for all $i$. If $k$ is a field, $R$ and all $D_i$, $D'_j$ are $k$-algebras and the two isomorphisms are isomorphisms of $k$-algebras, then $D_i \cong D'_{\sigma(i)}$ is also an isomorphism of $k$-algebras.
3. (Left-right symmetry) If $Q$ is a ring with identity, then $Q$ is a semisimple ring exactly when $Q^{\mathrm{op}}$ is a semisimple ring. That is, the condition defined by regarding a ring as a left module is the same as the condition defined by regarding it as a right module. For $R$ above, the lengths $\operatorname{len}_R R$ and $\operatorname{len}_{R^{\mathrm{op}}} R^{\mathrm{op}}$ as left modules are both $n_1 + \cdots + n_r$.
:::

## 직관

아르틴–웨더번 정리는 반단순환을 $\prod M_{n_i \times n_i}(D_i)$로 적을 수 있다고 말합니다. 적는 방법이 여러 가지라면 이 표기는 환을 알아보는 데 쓸 수 없습니다. 이 항목은 방법이 사실상 하나라고 말합니다. 두 반단순환이 동형인지는 크기와 나눗셈환의 목록을 견주면 됩니다.

까닭은 목록에 적힌 것을 모두 환 자체에서 읽을 수 있기 때문입니다. 인자의 개수는 단순가군의 종류의 수이고, $n_i$는 환을 단순가군으로 나누었을 때 $S_i$가 나오는 횟수이며, $D_i$는 $S_i$의 자기준동형으로 정해집니다. 이런 것은 환을 어떻게 적었는지와 상관이 없습니다. 자연수를 소수의 곱으로 적는 방법이 하나인 것과 비슷합니다.

반단순환의 정의는 왼쪽 가군으로 했으므로 오른쪽에서 보면 다른 조건이 될 수도 있었습니다. 행렬환의 모양은 전치를 취해도 유지되므로 그런 일은 일어나지 않습니다.

## 증명

:::idea
직곱 위의 단순가군은 인자 하나의 단순가군이고, 인자 $M_{n_i \times n_i}(D_i)$의 단순가군은 $D_i^{n_i}$ 하나이다. 동형인 두 환의 단순가군은 서로 옮겨진다.
:::

:::hint
$[R : S_i]$를 셀 때 $R$을 $c_1R, \dots, c_rR$로 나눈다. $c_i$는 $i$번째 성분만 $1$인 원소에 대응하는 원소이다.
:::

:::proof
$B_i = M_{n_i \times n_i}(D_i)$라 하자. $\psi$는 $1$을 $1$로 보내는 전사 환 준동형이므로 왼쪽 가군을 $\psi$로 제한할 때 단순가군, 길이, 중복도, 준동형은 두 쪽에서 같다(조성열 항목의 (1)의 (iii)과 [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (7)). 또 $\psi$ 자신은 왼쪽 $R$-가군의 동형사상이다. 따라서 (1)의 증명에서는 $R = \prod_{i=1}^{r} B_i$이고 $\psi$가 항등함수라 해도 된다.

**1의 증명.** 나눗셈환 위의 행렬환의 (1)에 의해 $S_i$는 단순 왼쪽 $B_i$-가군이고 모든 단순 왼쪽 $B_i$-가군은 $S_i$와 동형이다. [[simple-left-module|단순가군]]의 (6)에 의해 첫 문장이 나온다. $\psi_i : R \to B_i$는 전사이므로 $\operatorname{End}_R(S_i) = \operatorname{End}_{B_i}(S_i)$이고, 나눗셈환 위의 행렬환의 (2)에 의해 이것은 $D_i^{\mathrm{op}}$와 동형이며 $S_i$는 그 위에서 $n_i$차원이다.

$c_i$를 $i$번째 성분이 $1$이고 나머지가 $0$인 원소라 하자. [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (5)에 의해 $R$은 $c_1R, \dots, c_rR$의 내부 직합이고, $c_iR$은 $i$번째 성분을 읽는 함수에 의해 왼쪽 $R$-가군으로 $B_i$와 동형이다. 나눗셈환 위의 행렬환의 (1)의 (ii)에 의해 $B_i \cong S_i^{n_i}$이다. 따라서 왼쪽 $R$-가군으로
$$
R \cong S_1^{n_1} \oplus \cdots \oplus S_r^{n_r}
$$
이고, [[semisimple-module|반단순가군]]의 (2)에 의해 $[R : S_i] = n_i$이다.

**2의 증명.** 둘째 동형으로 (1)처럼 만든 왼쪽 $R$-가군을 $S'_1, \dots, S'_s$라 하자. (1)에 의해 두 목록은 모두 단순 왼쪽 $R$-가군의 종류를 정확히 하나씩 담으므로, $r = s$이고 모든 $i$에서 $S_i \cong S'_{\sigma(i)}$인 전단사 $\sigma$가 있다. 그러면 $n_i = [R : S_i] = [R : S'_{\sigma(i)}] = m_{\sigma(i)}$이고, 자기준동형환 항목의 (1)의 (iii)에 의해
$$
\begin{aligned}
D_i^{\mathrm{op}} &\cong \operatorname{End}_R(S_i) \\
&\cong \operatorname{End}_R(S'_{\sigma(i)}) \cong {D'_{\sigma(i)}}^{\mathrm{op}}
\end{aligned}
$$
이므로 반대환 항목의 (3)의 (iv)에 의해 $D_i \cong D'_{\sigma(i)}$이다. $k$-대수일 때에는 두 동형이 $k$-선형이므로 $c \in k$의 스칼라배는 $S_i$에서도 $S'_j$에서도 성분마다의 스칼라배이고, 위의 동형은 자기준동형환 항목의 (6)과 나눗셈환 위의 행렬환의 (2)의 식에 의해 모두 $k$-선형이다.

**3의 증명.** $Q$가 반단순환이면 $Q$를 $R$로 하는 위와 같은 $\psi$가 있고, 반대환 항목의 (3)의 (iv)와 (5), 나눗셈환 위의 행렬환의 (4)에 의해 $R^{\mathrm{op}} \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i^{\mathrm{op}})$이다. $D_i^{\mathrm{op}}$는 나눗셈환이므로 아르틴–웨더번 정리에 의해 $R^{\mathrm{op}}$는 반단순환이다. $(Q^{\mathrm{op}})^{\mathrm{op}} = Q$이므로 거꾸로도 성립한다. [[left-module|왼쪽 가군]]에서 정한 대로 오른쪽 $Q$-가군은 왼쪽 $Q^{\mathrm{op}}$-가군이므로 둘째 문장은 첫 문장을 다시 말한 것이다. 길이는 (1)의 분해와 $R^{\mathrm{op}}$의 같은 분해에서 $n_1 + \cdots + n_r$이다.
:::

## 예시와 반례

:::example[같은 차원의 두 대수를 구별하기]
$k$가 대수적으로 닫힌 체라 하겠습니다. $M_{3 \times 3}(k)$와 $M_{2 \times 2}(k) \times M_{2 \times 2}(k) \times k$는 둘 다 $9$차원입니다. 크기의 목록이 $3$과 $2, 2, 1$로 다르므로 (2)에 의해 동형이 아닙니다. 단순가군이 앞에서는 한 종류, 뒤에서는 세 종류라는 것으로도 구별됩니다.
:::

:::example[행렬환의 단순가군을 자기준동형환 위에서 재기]
$R = M_{2 \times 2}(\mathbf{H})$이면 $S_1 = \mathbf{H}^2$이고 $\operatorname{End}_R(S_1) \cong \mathbf{H}^{\mathrm{op}}$입니다. $S_1$은 $\mathbb{R}$ 위에서 $8$차원이지만 $\operatorname{End}_R(S_1)$ 위에서는 $2$차원이고, 이 $2$가 행렬의 크기입니다. $R$을 $\mathbb{R}$ 위의 대수로만 보면 크기 $2$가 바로 보이지 않지만 자기준동형환 위의 차원으로는 읽을 수 있습니다.
:::

:::counterexample[성분의 환이 나눗셈환이 아니면 크기가 정해지지 않을 수 있다]
$k$가 체이면 $M_{2 \times 2}(M_{2 \times 2}(k)) \cong M_{4 \times 4}(k)$입니다. $M_{4 \times 4}(k)$를 $M_{n \times n}(Q)$ 꼴로 적는 방법에는 $n = 1$, $2$, $4$가 모두 있습니다. $Q$가 나눗셈환이라는 조건을 두면 $n = 4$, $Q \cong k$뿐입니다.
:::

## 확인 질문

:::check[순열 $\sigma$는 하나로 정해지는가?]
정해지지 않을 수 있습니다. 크기와 나눗셈환이 같은 인자가 둘 있으면 자리를 바꾸어도 (2)의 결론이 성립합니다. $k \times k$에서 두 성분을 바꾸는 함수는 환 동형사상입니다. 두 동형을 정해 놓고 $S_i \cong S'_{\sigma(i)}$까지 요구하면 $\sigma$는 하나입니다.
:::

:::check[반단순환 $R$에서 $xy = 1$이면 $yx = 1$인가?]
그렇습니다. $a$를 $ay$로 보내는 함수 $R \to R$은 왼쪽 $R$-가군의 준동형입니다. 모든 $b \in R$에서 $(bx)y = b$이므로 이 함수는 전사이고, $R$은 유한 길이이므로 단사이기도 합니다. $(yx - 1)y = y(xy) - y = 0$이므로 $yx = 1$입니다.
:::
