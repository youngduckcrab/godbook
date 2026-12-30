---
title: 아르틴–웨더번 정리
title_en: The Artin–Wedderburn Theorem
aliases: [웨더번 정리, 웨더번–아르틴 정리, 반단순환의 구조 정리, Wedderburn's theorem, Wedderburn–Artin theorem, structure theorem for semisimple rings]
kind: theorem
field: ring-theory
msc: ["16D60", "16K20", "16S50"]
level: undergrad
summary: 단위원을 갖는 환이 반단순환인 것은 나눗셈환 위의 행렬환 유한 개의 직곱과 동형이라는 것과 같다. 나눗셈환은 단순가군의 자기준동형환의 반대환이고, 행렬의 크기는 환 안에서 그 단순가군의 중복도이다. 대수적으로 닫힌 체 위의 유한차원 대수에서는 나눗셈환이 모두 바탕 체이다.
requires: [ring, semisimple-ring, matrix-rings-over-division-rings, isotypic-components, simple-left-module, composition-series-of-a-left-module, endomorphism-ring-of-a-left-module, matrix-ring-over-a-ring, center-and-opposite-ring, direct-product-of-rings, division-ring, field, algebraically-closed-field, direct-sum-of-left-modules, integers-modulo-n, chinese-remainder-theorem-for-rings]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Example 2.14 의 1, Proposition 2.16, p.27"
    checked: original
    note: "출처는 대수적으로 닫힌 체 위의 유한차원 대수에서 자신의 표현이 기약 표현의 직합이면 행렬대수의 직합과 동형이라는 것을 A 의 자기준동형환이 반대환이라는 것으로 증명한다. (1)과 (2)의 증명은 그 줄거리를 단위원을 갖는 환에서 쓴 것이고, 자기준동형환이 체가 아니라 나눗셈환이므로 반대환을 취한 것이 남는다. 반례 '유한차원 대수가 행렬환의 직곱이 아닐 수 있다'의 대수는 Example 2.14 의 1 에서 n = 2 인 k[x]/(x²) 과 동형이다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/WedderburnArtin.lean:203, :225, :247"
    checked: original
    note: "체 위의 유한차원 대수의 경우, 반단순환이 나눗셈환 위의 행렬환의 유한 직곱과 동형이라는 것, 그리고 그 역까지 담은 형식 증명이다. (1)에 해당한다. 출처는 영환을 포함하므로 직곱의 인자가 없어도 된다."
  - ref: bresar-wedderburn-artin
    loc: "Theorem 1.1, p.1; Theorem 3.1, p.7"
    checked: original
    note: "출처는 단순 왼쪽 아르틴 환의 경우를 가군을 쓰지 않고 서로 직교하는 멱등원을 하나씩 찾아 증명한다. 이 항목의 증명과 다른 증명이다."
  - ref: stacks-project-brauer
    loc: "Tag 0747, theorem-wedderburn, brauer.tex:140–159"
    checked: original
    note: "출처는 체 위의 유한차원 단순 대수가 나눗셈환 위의 행렬대수라는 것을, 단순 부분가군 M 을 잡고 A 가 M 의 이중 자기준동형환이라는 보조정리(Tag 0745)를 써서 증명한다. (1)에서 인자가 하나인 경우이고 증명은 다르다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Theorem 2.3, p.6"
    checked: original
    note: "출처는 유한차원 단순 대수에 0 이 아닌 가역이 아닌 원소가 있으면 크기가 2 이상인 행렬대수라는 것을 멱등원을 잘게 나누어 증명하고, 되풀이하여 나눗셈대수 위의 행렬대수를 얻는다. (1)에서 인자가 하나인 경우의 다른 증명이다."
  - ref: bresar-shulman-frobenius-theorem
    loc: "Theorem 3.1 의 증명에 나오는 (iv)에서 (i)로 가는 부분, p.4"
    checked: original
    note: "출처는 유한차원 실 반단순 대수가 실수, 복소수, 사원수 위의 행렬대수의 직곱이라는 것을 다른 책을 인용하여 쓴다. 예시 '실수 위의 $4$차원 반단순 대수'의 대수들이 이런 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1 \ne 0$을 갖는 [[ring|환]]이라 하자. [[semisimple-ring|반단순환]]은 왼쪽 $R$-가군 $R$이 단순 부분가군 유한 개의 합인 환이다. [[division-ring|나눗셈환]], [[matrix-ring-over-a-ring|환 위의 행렬환]], [[direct-product-of-rings|환의 직곱]]을 쓴다. 반대환과 $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이고, 중복도 $[R : S]$는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것, $\operatorname{End}_R$은 [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 것이다.

1. (아르틴–웨더번 정리) $R$이 반단순환인 것은 정확히 자연수 $r$, $n_1, \dots, n_r$과 나눗셈환 $D_1, \dots, D_r$이 있어
   $$
   R \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)
   $$
   일 때이다.
2. (나눗셈환과 크기) $R$이 반단순환이고 $S_1, \dots, S_r$이 어느 둘도 동형이 아닌 단순 왼쪽 $R$-가군으로서 모든 단순 왼쪽 $R$-가군이 이 가운데 하나와 동형이라 하자. $n_i = [R : S_i]$, $D_i = \operatorname{End}_R(S_i)^{\mathrm{op}}$라 하면 $n_i \ge 1$이고 $D_i$는 나눗셈환이며 (1)의 동형이 성립한다.
3. (체 위의 대수) $k$가 체이고 $R$이 $k$-대수라 하자.
   - (i) (2)의 $D_i$는 $k$-대수이고 (2)의 동형은 $k$-대수의 동형이다.
   - (ii) $R$이 유한차원이고 반단순환이면 (2)의 $D_i$는 $k$ 위의 유한차원 나눗셈대수이고 $\dim_k R = \sum_{i=1}^{r} n_i^2 \dim_k D_i$이다.
   - (iii) (ii)에서 $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면 $D_i = k$이다. 곧 $k$-대수로서 $R \cong \prod_{i=1}^{r} M_{n_i \times n_i}(k)$이고 $\dim_k R = \sum_{i=1}^{r} n_i^2$이다.
4. (가환환) $R$이 가환환이면, $R$이 반단순환인 것은 정확히 자연수 $r$과 [[field|체]] $K_1, \dots, K_r$이 있어 $R \cong \prod_{i=1}^{r} K_i$일 때이다.
:::

:::english
Let $R$ be a ring with identity $1 \ne 0$. A semisimple ring is a ring $R$ such that the left $R$-module $R$ is a sum of finitely many simple submodules. We use division rings, matrix rings over a ring and direct products of rings. Opposite rings and the conventions on $k$-algebras are those of the entry on the center and the opposite ring, the multiplicity $[R : S]$ is that of the entry on composition series of a left module, and $\operatorname{End}_R$ is that of the entry on the endomorphism ring of a left module.

1. (The Artin–Wedderburn theorem) $R$ is a semisimple ring exactly when there are natural numbers $r$, $n_1, \dots, n_r$ and division rings $D_1, \dots, D_r$ with
   $$
   R \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i).
   $$
2. (The division rings and the sizes) Let $R$ be a semisimple ring and $S_1, \dots, S_r$ simple left $R$-modules, no two of them isomorphic, such that every simple left $R$-module is isomorphic to one of them. Put $n_i = [R : S_i]$ and $D_i = \operatorname{End}_R(S_i)^{\mathrm{op}}$. Then $n_i \ge 1$, $D_i$ is a division ring, and the isomorphism in (1) holds.
3. (Algebras over a field) Let $k$ be a field and $R$ a $k$-algebra.
   - (i) The $D_i$ in (2) are $k$-algebras and the isomorphism in (2) is one of $k$-algebras.
   - (ii) If $R$ is finite-dimensional and a semisimple ring, then the $D_i$ in (2) are finite-dimensional division algebras over $k$ and $\dim_k R = \sum_{i=1}^{r} n_i^2 \dim_k D_i$.
   - (iii) If in (ii) $k$ is algebraically closed, then $D_i = k$. That is, $R \cong \prod_{i=1}^{r} M_{n_i \times n_i}(k)$ as $k$-algebras and $\dim_k R = \sum_{i=1}^{r} n_i^2$.
4. (Commutative rings) If $R$ is commutative, then $R$ is a semisimple ring exactly when there are a natural number $r$ and fields $K_1, \dots, K_r$ with $R \cong \prod_{i=1}^{r} K_i$.
:::

## 직관

반단순환의 정의는 가군에 관한 조건입니다. 환을 자신 위의 가군으로 보았을 때 더 나눌 수 없는 조각들로 완전히 나누어진다는 것입니다. 이 정리는 그런 환이 실제로 어떤 환인지를 모두 적어 줍니다. 나눗셈환 위의 행렬환을 유한 개 늘어놓은 것뿐입니다.

길은 자기준동형환을 지나갑니다. 환 $R$은 자신의 가군으로서의 자기준동형환으로 되찾을 수 있습니다. 오른쪽에 원소를 곱하는 것이 자기준동형의 전부이기 때문입니다. 한편 $R$이 $S_1^{n_1} \oplus \cdots \oplus S_r^{n_r}$이면, 슈어 보조정리에 의해 서로 다른 종류 사이에는 준동형이 없고, 같은 종류 $S_i$가 $n_i$개 있는 곳에서는 자기준동형이 $n_i \times n_i$ 행렬입니다. 두 셈을 같다고 놓으면 끝입니다.

남는 물음은 나눗셈환이 무엇인지입니다. 이 정리는 그것을 답하지 않고 나눗셈환으로 미룹니다. 바탕 체가 대수적으로 닫혀 있고 차원이 유한하면 나눗셈환이 바탕 체뿐이어서 답이 행렬의 크기 $n_1, \dots, n_r$만 남습니다. 실수 위에서는 사원수의 환이 새로 나타날 수 있습니다.

## 증명

:::idea
$R^{\mathrm{op}} \cong \operatorname{End}_R(R)$을 등형 성분의 행렬환으로 적고, 양쪽의 반대환을 취한다. 거꾸로는 나눗셈환 위의 행렬환이 반단순환이고 반단순환의 직곱이 반단순환이라는 것이다.
:::

:::hint
$M_{n \times n}(E)^{\mathrm{op}}$는 무엇과 동형인가? 전치를 쓴다.
:::

:::proof
**2의 증명.** $R \ne \{0\}$은 반단순 왼쪽 $R$-가군이다. [[simple-left-module|단순가군]]의 (2)의 (iii)에 의해 모든 $i$에서 $n_i \ge 1$이므로 $R$에 나오는 단순가군은 $S_1, \dots, S_r$ 전부이다. $E_i = \operatorname{End}_R(S_i)$라 하면 단순가군의 (3)의 (iii)에 의해 $E_i$는 나눗셈환이고, 나눗셈환의 (3)의 (iii)에 의해 $D_i = E_i^{\mathrm{op}}$도 그렇다. 자기준동형환 항목의 (2)와 [[isotypic-components|등형 성분과 자기준동형환]]의 (3)에 의해
$$
R^{\mathrm{op}} \cong \operatorname{End}_R(R) \cong \prod_{i=1}^{r} M_{n_i \times n_i}(E_i)
$$
이다. 양쪽의 반대환을 취하면, 반대환 항목의 (3)과 (5), 행렬환 항목의 (5)에 의해
$$
\begin{aligned}
R &\cong \prod_{i=1}^{r} M_{n_i \times n_i}(E_i)^{\mathrm{op}} \\
&\cong \prod_{i=1}^{r} M_{n_i \times n_i}(E_i^{\mathrm{op}})
\end{aligned}
$$
이다.

**1의 증명.** $R$이 반단순환이면 반단순환의 (2)의 (ii)에 의해 (2)의 $S_1, \dots, S_r$이 있으므로 (2)에서 동형을 얻는다. 거꾸로 [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (1)의 (iii)에 의해 $M_{n_i \times n_i}(D_i)$는 반단순환이고, 반단순환의 (3)에 의해 그 직곱과, 직곱과 동형인 환도 반단순환이다.

**3의 증명.** (i) $\operatorname{End}_R(S_i)$와 그 반대환은 $k$-대수이고, (2)의 증명에 쓴 동형은 자기준동형환 항목의 (6), 등형 성분의 (3), 행렬환 항목의 (8)에 의해 모두 $k$-대수의 동형이다.

(ii) 단순가군의 (4)의 (i)과 (ii)에 의해 $S_i$와 $\operatorname{End}_R(S_i)$는 유한차원이다. 직곱은 $k$ 위의 벡터공간으로 직합이므로 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (6)과 행렬환 항목의 (8)에 의해 차원의 식을 얻는다.

(iii) 단순가군의 (4)의 (iii)에 의해 $\operatorname{End}_R(S_i) = k$이고 $k^{\mathrm{op}} = k$이다.

**4의 증명.** 체는 나눗셈환이고 $K \cong M_{1 \times 1}(K)$이므로 체의 직곱은 (1)에 의해 반단순환이다. 거꾸로 $R$이 가환환이고 반단순환이면 (1)의 직곱이 가환환이므로 각 인자 $M_{n_i \times n_i}(D_i)$도 가환환이다. 행렬환 항목의 (2)의 (iii)에 의해 $n_i = 1$이고, $D_i$는 가환환인 나눗셈환이므로 체이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_n$이 반단순환인 것]
$n \ge 2$라 하겠습니다. [[integers-modulo-n|법 n의 정수]]의 환 $\mathbb{Z}_n$이 반단순환인 것은 정확히 $n$이 서로 다른 소수의 곱일 때입니다. $n = p_1 \cdots p_r$이고 소수가 서로 다르면 [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]에 의해 $\mathbb{Z}_n \cong \mathbb{Z}_{p_1} \times \cdots \times \mathbb{Z}_{p_r}$로 체의 직곱입니다. 소수 $p$의 제곱이 $n$을 나누면 $a = n/p$에 대하여 $[a] \ne [0]$이고 $[a][a] = [n \cdot (n/p^2)] = [0]$입니다. 체의 직곱에서는 $xx = 0$이면 모든 성분이 $0$이므로 이런 원소가 없습니다.
:::

:::example[실수 위의 $4$차원 반단순 대수]
$\mathbb{R}$ 위의 $4$차원 반단순 대수는 (3)에 의해 $\sum n_i^2 \dim D_i = 4$인 것입니다. $M_{2 \times 2}(\mathbb{R})$과 사원수의 환 $\mathbf{H}$는 인자가 하나인 두 예입니다. 앞에서는 $n_1 = 2$, $D_1 = \mathbb{R}$이고 뒤에서는 $n_1 = 1$, $D_1 = \mathbf{H}$입니다. 앞의 것에는 $E_{1,2}E_{1,2} = O$처럼 제곱이 $0$인 $0$ 아닌 원소가 있고 뒤의 것에는 없으므로 둘은 동형이 아닙니다. 인자가 둘 이상인 것으로는 $\mathbb{C} \times \mathbb{C}$, $\mathbb{R} \times \mathbb{R} \times \mathbb{C}$, $\mathbb{R}^4$이 있습니다. $n_i \ge 2$인 인자는 차원이 $4$ 이상이므로 이 경우에는 $n_i$가 모두 $1$입니다.
:::

:::counterexample[유한차원 대수가 행렬환의 직곱이 아닐 수 있다]
$k$가 체이고 $A = \left\{\begin{pmatrix} a & b \\ 0 & a \end{pmatrix} : a, b \in k\right\}$라 하겠습니다. $A$는 $2$차원 가환 $k$-대수이고 $E_{1,2}E_{1,2} = O$입니다. $A$가 반단순환이면 (4)에 의해 체의 직곱과 동형인데, 체의 직곱에는 제곱이 $0$인 $0$ 아닌 원소가 없습니다. 따라서 $A$는 반단순환이 아닙니다. 부분가군 $kE_{1,2}$에 여가군이 없는 것이 그 까닭입니다.
:::

## 확인 질문

:::check[(2)에서 반대환을 빼고 $D_i = \operatorname{End}_R(S_i)$로 두어도 되는가?]
증명은 그것을 주지 않습니다. $D$가 나눗셈환이고 $R = D$이면 단순가군은 $D$이고 $\operatorname{End}_D(D) \cong D^{\mathrm{op}}$입니다. 따라서 $D$와 $D^{\mathrm{op}}$가 동형인지 따로 확인하지 않고는 뺄 수 없습니다. $D$가 체이거나 사원수의 환처럼 $D \cong D^{\mathrm{op}}$이면 구별하지 않아도 됩니다. 사원수의 환에서는 켤레를 취하는 함수가 그런 동형입니다.
:::

:::check[대수적으로 닫힌 체 위의 $5$차원 반단순 대수는 몇 가지인가?]
$\sum n_i^2 = 5$인 자연수의 모임은 $1$ 다섯 개와, $2$ 하나와 $1$ 하나입니다. 따라서 $k^5$과 $M_{2 \times 2}(k) \times k$입니다. 앞은 가환환이고 뒤는 아니므로 서로 동형이 아닙니다.
:::
