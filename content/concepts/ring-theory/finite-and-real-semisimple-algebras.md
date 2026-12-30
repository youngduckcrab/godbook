---
title: 유한 반단순환과 실 반단순 대수
title_en: Finite Semisimple Rings and Real Semisimple Algebras
aliases: [유한 단순환의 분류, 유한 반단순환의 분류, 실수체 위의 반단순 대수의 분류, 멱영원이 없는 유한환, classification of finite semisimple rings, real semisimple algebras]
kind: theorem
field: ring-theory
msc: ["16K20", "16P10", "16D60"]
level: undergrad
summary: 아르틴–웨더번 정리에 나눗셈환의 두 정리를 넣어, 원소가 유한 개인 반단순환과 실수체 위의 유한차원 반단순 대수를 모두 적는다. 영이 아닌 멱영원이 없는 유한환이 가환이라는 것과 실 군대수의 차원의 식도 얻는다.
requires: [ring, semisimple-ring, simple-ring, matrix-ring-over-a-ring, direct-product-of-rings, order-of-a-finite-field, jacobson-radical, quaternion, group-algebra, artin-wedderburn-theorem, wedderburn-little-theorem, uniqueness-in-artin-wedderburn, existence-and-uniqueness-of-finite-fields, rings-with-the-minimal-condition, frobenius-theorem-on-real-division-algebras, maschke-theorem-for-group-algebras, ideals-and-center-of-a-semisimple-ring, group-algebra-examples]
proof: full
sources:
  - ref: bresar-shulman-frobenius-theorem
    loc: "3절, Theorem 3.1 의 증명 가운데 (iv) ⇒ (i), p.4"
    checked: original
    note: "출처는 이 증명 안에서 유한차원 실 대수를 근기로 나눈 것이 실수체, 복소수체, 사원수의 환 위의 행렬환 몇 개의 직곱이라는 것을 구조 정리와 프로베니우스 정리에서 얻어 쓴다. 이 항목의 (4)가 그 진술이다. 유한환에 관한 (1)–(3)과 (5)는 이 항목에서 앞의 정리들을 이어 증명한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1 \ne 0$을 갖는 [[ring|환]]이라 하자. [[semisimple-ring|반단순환]]과 [[simple-ring|단순환]], [[matrix-ring-over-a-ring|환 위의 행렬환]], [[direct-product-of-rings|환의 직곱]]을 쓴다. 유한체는 유한집합인 체이고([[order-of-a-finite-field|유한체의 원소 개수]]), $|\cdot|$는 원소의 개수이다. $\operatorname{Jac}(R)$과 멱영인 원소는 [[jacobson-radical|제이컵슨 근기]]의 것이다. $\mathbf{H}$는 [[quaternion|사원수]]의 환이다.

(1)–(3)에서 $R$은 유한집합이다.

1. (유한 반단순환) $R$이 반단순환인 것은 정확히 자연수 $r$, $n_1, \dots, n_r$과 유한체 $F_1, \dots, F_r$이 있어 $R \cong \prod_{i=1}^{r} M_{n_i \times n_i}(F_i)$일 때이다. 이때 쌍 $(n_i, |F_i|)$의 열은 순서를 빼면 $R$로 정해지고, 두 유한 반단순환이 동형인 것은 정확히 이 열이 순서를 빼고 같을 때이다. 또 $|R| = \prod_{i=1}^{r} |F_i|^{n_i^2}$이다.
2. (유한 단순환) $R$이 단순환이면 자연수 $n$과 유한체 $F$가 있어 $R \cong M_{n \times n}(F)$이다. 따라서 $q = |F|$일 때 $|R| = q^{n^2}$이다.
3. (근기로 나눈 몫과 멱영인 원소) $R/\operatorname{Jac}(R)$은 유한체 위의 행렬환 유한 개의 직곱이다. $R$의 멱영인 원소가 $0$뿐이면 $R$은 유한체 유한 개의 직곱이고, 특히 가환환이다.
4. (실 반단순 대수) $A$가 $\mathbb{R}$ 위의 유한차원 대수라 하자. $A$가 반단순 대수인 것은 정확히 자연수 $r$, $n_1, \dots, n_r$과 $\mathbb{R}$, $\mathbb{C}$, $\mathbf{H}$ 가운데 하나인 $D_1, \dots, D_r$이 있어 $\mathbb{R}$-대수로서 $A \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)$일 때이다. 이때 쌍 $(n_i, D_i)$의 열은 순서를 빼면 $A$로 정해진다.
5. (실 군대수) $G$가 유한군이면 [[group-algebra|군대수]] $\mathbb{R}[G]$는 (4)의 꼴이고
   $$
   \sum_{i=1}^{r} n_i^2 \dim_{\mathbb{R}} D_i = |G|
   $$
   이다. $\dim_{\mathbb{R}} D_i$는 $1$, $2$, $4$ 가운데 하나이고, 적어도 하나의 $i$에서 $n_i = 1$이고 $D_i = \mathbb{R}$이다.
:::

:::english
Let $R$ be a ring with identity $1 \ne 0$. We use semisimple rings, simple rings, matrix rings over a ring, and direct products of rings. A finite field is a field which is a finite set, and $|\cdot|$ is the number of elements. $\operatorname{Jac}(R)$ and nilpotent elements are those of the entry on the Jacobson radical. $\mathbf{H}$ is the ring of quaternions.

In (1)–(3), $R$ is a finite set.

1. (Finite semisimple rings) $R$ is semisimple exactly when there are natural numbers $r$, $n_1, \dots, n_r$ and finite fields $F_1, \dots, F_r$ with $R \cong \prod_{i=1}^{r} M_{n_i \times n_i}(F_i)$. The sequence of pairs $(n_i, |F_i|)$ is then determined by $R$ up to order, and two finite semisimple rings are isomorphic exactly when these sequences agree up to order. Moreover $|R| = \prod_{i=1}^{r} |F_i|^{n_i^2}$.
2. (Finite simple rings) If $R$ is simple, there are a natural number $n$ and a finite field $F$ with $R \cong M_{n \times n}(F)$. Hence $|R| = q^{n^2}$, where $q = |F|$.
3. (The quotient by the radical and nilpotent elements) $R/\operatorname{Jac}(R)$ is a direct product of finitely many matrix rings over finite fields. If $0$ is the only nilpotent element of $R$, then $R$ is a direct product of finitely many finite fields, and in particular it is commutative.
4. (Real semisimple algebras) Let $A$ be a finite-dimensional algebra over $\mathbb{R}$. $A$ is a semisimple algebra exactly when there are natural numbers $r$, $n_1, \dots, n_r$ and $D_1, \dots, D_r$, each one of $\mathbb{R}$, $\mathbb{C}$, $\mathbf{H}$, with $A \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)$ as $\mathbb{R}$-algebras. The sequence of pairs $(n_i, D_i)$ is then determined by $A$ up to order.
5. (Real group algebras) If $G$ is a finite group, the group algebra $\mathbb{R}[G]$ has the form in (4), and
   $$
   \sum_{i=1}^{r} n_i^2 \dim_{\mathbb{R}} D_i = |G|.
   $$
   Each $\dim_{\mathbb{R}} D_i$ is one of $1$, $2$, $4$, and for at least one $i$ we have $n_i = 1$ and $D_i = \mathbb{R}$.
:::

## 직관

아르틴–웨더번 정리는 반단순환을 나눗셈환 위의 행렬환으로 적어 주지만, 나눗셈환에 무엇이 있는지는 말하지 않습니다. 앞의 두 정리가 그 빈칸을 채웁니다. 유한한 세계에서 나눗셈환은 유한체뿐이고, 유한체는 원소의 개수로 정해집니다. 실수체 위의 유한차원 세계에서 나눗셈환은 셋뿐입니다. 그래서 두 세계의 반단순환은 자연수 몇 개로 모두 적을 수 있습니다.

(3)은 웨더번의 작은 정리를 넓힌 것으로 볼 수 있습니다. 곱해서 $0$이 되는 원소를 허락하더라도, 거듭제곱해서 $0$이 되는 원소만 없으면 유한환은 여전히 가환입니다. $2 \times 2$ 이상의 행렬환은 $E_{1,2}$ 같은 멱영인 원소를 반드시 데리고 오기 때문입니다.

## 증명

:::idea
유한환과 유한차원 대수는 극소 조건을 가지므로 근기로 나눈 몫이 반단순환이다. 나눗셈환 $D_i$는 $R$ 안에 들어가므로 유한하거나 유한차원이고, 웨더번의 작은 정리나 프로베니우스 정리를 쓴다.
:::

:::hint
(3)의 둘째 문장에서는 근기의 원소가 멱영이므로 $\operatorname{Jac}(R) = \{0\}$이다. 그다음 $n_i \ge 2$이면 멱영인 원소가 있는지 본다.
:::

:::proof
**1의 증명.** $R$이 반단순환이면 [[artin-wedderburn-theorem|아르틴–웨더번 정리]]의 (1)에 의해 나눗셈환 $D_i$가 있어 $R \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)$이다. $d \in D_i$를 $i$번째 성분이 $dE_{1,1}$이고 나머지 성분이 $O$인 원소로 보내는 함수는 단사이므로 $D_i$는 유한집합이고, [[wedderburn-little-theorem|웨더번의 작은 정리]]의 (1)에 의해 유한체이다. 거꾸로 이런 직곱은 아르틴–웨더번 정리의 (1)에 의해 반단순환이다. 행렬은 성분 $n_i^2$개로 정해지므로 원소의 개수의 식을 얻는다.

[[uniqueness-in-artin-wedderburn|아르틴–웨더번 분해의 유일성]]의 (2)에 의해 쌍 $(n_i, F_i)$는 순서와 동형을 빼고 정해지고, 동형인 체는 원소의 개수가 같다. 거꾸로 두 환의 쌍 $(n_i, |F_i|)$의 열이 순서를 빼고 같으면, [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (4)에 의해 원소의 개수가 같은 유한체는 동형이므로 행렬환과 직곱도 동형이다.

**2의 증명.** $R$의 왼쪽 아이디얼은 유한 개뿐이므로, 왼쪽 아이디얼로 이루어진 공집합이 아닌 집합에는 원소의 개수가 가장 작은 것이 있고 그것은 극소 원소이다. 곧 왼쪽 $R$-가군 $R$은 극소 조건을 갖는다. 단순환의 (1)에 의해 $R \cong M_{n \times n}(D)$인 나눗셈환 $D$가 있고, (1)의 증명에서처럼 $D$는 유한체이다.

**3의 증명.** $J = \operatorname{Jac}(R)$이라 하자. (2)의 증명에서처럼 $R$은 극소 조건을 가지므로 [[rings-with-the-minimal-condition|극소 조건과 근기]]의 (2)에 의해 $R/J$는 반단순환이고, 유한집합이므로 (1)을 쓴다. $R$의 멱영인 원소가 $0$뿐이라 하자. 같은 항목의 (1)의 (ii)에 의해 $J$의 원소는 멱영이므로 $J = \{0\}$이고 $R \cong \prod_{i=1}^{r} M_{n_i \times n_i}(F_i)$이다. $n_i \ge 2$이면 $i$번째 성분이 $E_{1,2}$이고 나머지 성분이 $O$인 원소는 $0$이 아니고 제곱이 $0$이므로 가정에 어긋난다. 따라서 모든 $n_i = 1$이다.

**4의 증명.** $A$가 반단순 대수이면 아르틴–웨더번 정리의 (3)의 (i)과 (ii)에 의해 $\mathbb{R}$-대수로서 $A \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)$이고 $D_i$는 $\mathbb{R}$ 위의 유한차원 나눗셈대수이다. [[frobenius-theorem-on-real-division-algebras|실수 위의 나눗셈대수에 관한 프로베니우스 정리]]의 (2)에 의해 $D_i$를 $\mathbb{R}$, $\mathbb{C}$, $\mathbf{H}$ 가운데 하나로 바꿀 수 있다. 거꾸로는 아르틴–웨더번 정리의 (1)이다. 유일성은 아르틴–웨더번 분해의 유일성의 (2)와, $\mathbb{R}$, $\mathbb{C}$, $\mathbf{H}$가 서로 동형이 아닌 $\mathbb{R}$-대수라는 데서 나온다.

**5의 증명.** $\operatorname{char} \mathbb{R} = 0$이므로 [[maschke-theorem-for-group-algebras|군대수의 마슈케 정리]]의 (1)에 의해 $\mathbb{R}[G]$는 반단순 대수이고 (4)의 꼴이다. $\dim_{\mathbb{R}} \mathbb{R}[G] = |G|$이고 $\dim_{\mathbb{R}} M_{n_i \times n_i}(D_i) = n_i^2 \dim_{\mathbb{R}} D_i$이므로 차원의 식을 얻는다.

군대수의 (6)의 증강 사상 $\varepsilon : \mathbb{R}[G] \to \mathbb{R}$은 전사이고 $\mathbb{R}$은 단순환이므로 그 핵 $P$는 극대 양쪽 아이디얼이다. 실제로 $P$를 포함하는 양쪽 아이디얼의 $\varepsilon$에 의한 상은 $\mathbb{R}$의 아이디얼이므로 $\{0\}$이거나 $\mathbb{R}$이다. [[ideals-and-center-of-a-semisimple-ring|반단순환의 아이디얼과 중심]]의 (1)에 의해 어떤 $i$에서 $\mathbb{R}[G]/P \cong M_{n_i \times n_i}(D_i)$이다. $P$는 $|G| - 1$차원이므로 $n_i^2 \dim_{\mathbb{R}} D_i = 1$이고, $n_i = 1$, $D_i = \mathbb{R}$이다.
:::

## 예시와 반례

:::example[원소가 $16$개인 반단순환]
(1)에 의해 $\prod |F_i|^{n_i^2} = 16$인 쌍의 열을 모두 찾으면 됩니다. $|F_i| = 2^{m_i}$로 쓰면 $\sum m_i n_i^2 = 4$입니다. $n_i = 2$인 것이 있으면 그것 하나로 $m_1 = 1$이고 $M_{2 \times 2}(\mathbb{F}_2)$입니다. 모든 $n_i = 1$이면 $4$를 자연수의 합으로 쓰는 방법 $4$, $3 + 1$, $2 + 2$, $2 + 1 + 1$, $1 + 1 + 1 + 1$의 다섯 가지입니다. 원소가 $q$개인 체를 $\mathbb{F}_q$로 쓰면
$$
\begin{gathered}
\mathbb{F}_{16}, \quad \mathbb{F}_8 \times \mathbb{F}_2, \quad \mathbb{F}_4 \times \mathbb{F}_4, \\
\mathbb{F}_4 \times \mathbb{F}_2 \times \mathbb{F}_2, \\
\mathbb{F}_2 \times \mathbb{F}_2 \times \mathbb{F}_2 \times \mathbb{F}_2, \\
M_{2 \times 2}(\mathbb{F}_2)
\end{gathered}
$$
의 여섯 가지이고, 가환환이 아닌 것은 마지막 하나입니다.
:::

:::example[위수가 $8$인 군의 실 군대수]
[[group-algebra-examples|작은 군대수의 분해]]에서 본 $\mathbb{R}[Q_8] \cong \mathbb{R}^4 \times \mathbf{H}$와 $\mathbb{R}[D_4] \cong \mathbb{R}^4 \times M_{2 \times 2}(\mathbb{R})$에서 (5)의 식은 $1 + 1 + 1 + 1 + 1 \cdot 4 = 8$과 $1 + 1 + 1 + 1 + 4 \cdot 1 = 8$입니다. $D_i$ 자리에 무엇이 오는지는 차원의 식만으로 정해지지 않습니다.
:::

:::counterexample[유한환이 모두 반단순은 아니다]
$\mathbb{Z}_4$는 원소가 $4$개이지만 $[2]$가 $0$이 아닌 멱영인 원소이고 근기는 $\{[0], [2]\}$입니다. 반단순환이 아니므로 유한체의 직곱도 아닙니다. 근기로 나눈 몫은 $\mathbb{Z}_2$입니다.
:::

:::counterexample[무한환에서는 (3)의 둘째 문장이 성립하지 않는다]
사원수의 환 $\mathbf{H}$는 나눗셈환이므로 멱영인 원소가 $0$뿐이지만 가환환이 아닙니다.
:::

## 확인 질문

:::check[원소가 $81$개인 단순환은 동형을 빼고 몇 가지인가?]
$q^{n^2} = 81 = 3^4$이므로 $n = 1$, $q = 81$이거나 $n = 2$, $q = 3$입니다. 두 가지입니다.
:::

:::check[$\mathbb{R}$ 위의 $4$차원 반단순 대수를 모두 적으면?]
$\sum n_i^2 \dim_{\mathbb{R}} D_i = 4$이므로 $\mathbf{H}$, $M_{2 \times 2}(\mathbb{R})$, $\mathbb{C} \times \mathbb{C}$, $\mathbb{C} \times \mathbb{R} \times \mathbb{R}$, $\mathbb{R}^4$의 다섯 가지입니다.
:::
