---
title: 리 대수의 근기와 반단순 리 대수
title_en: Radical of a Lie Algebra and Semisimple Lie Algebras
aliases: [리 대수의 근기, 가장 큰 가해 아이디얼, 반단순 리 대수, Rad L, radical of a Lie algebra, solvable radical, semisimple Lie algebra]
kind: definition
field: lie-groups
msc: ["17B05", "17B20"]
level: undergrad
summary: 유한차원 복소 리 대수에는 다른 모든 가해 아이디얼을 포함하는 가해 아이디얼이 정확히 하나 있다. 이것을 리 대수의 근기라 하고 근기가 {0} 인 리 대수를 반단순이라 정의한다. 근기로 나눈 몫이 반단순이라는 것, 반단순인 것이 {0} 아닌 가환 아이디얼이 없는 것과 같다는 것, 단순이면 반단순이라는 것, 아이디얼의 직합의 근기를 보인다.
requires: [complex-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, matrix-over-a-ring, sum-and-intersection-of-submodules, internal-direct-sum-of-submodules, well-ordering-principle, radical-of-an-ideal, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, quotient-lie-algebra, homomorphism-theorems-for-lie-algebras, direct-sum-of-lie-algebras, simple-lie-algebra, solvable-lie-algebra, triangular-matrix-lie-algebras]
sources:
  - ref: etingof-lie-groups
    loc: "16절 Semisimple and reductive Lie algebras, the Cartan criteria, 16.1 Semisimple and reductive Lie algebras, the radical, Proposition 16.1, Definition 16.2, Definition 16.3, Proposition 16.4, Theorem 16.6, p.82, Example 16.8, p.83; 16.2 의 Example 16.15, p.84"
    checked: original
    note: "출처 Proposition 16.1 과 Definition 16.2 가 (1)과 근기의 정의이고, Definition 16.3 이 근기가 {0} 인 것으로 반단순을, Proposition 16.4 가 직합의 근기와 단순이면 반단순이라는 것을 적는다. Theorem 16.6 은 근기로 나눈 몫이 반단순이라는 것과 (4)의 (iii)의 내용을 적는다. 예시 '근기가 중심보다 큰 경우' 는 Example 16.8(p.83)의 회전과 평행이동의 리 대수와 같은 발상이다. 예시 '2×2 행렬 전체의 근기' 의 gl_n 은 Example 16.15 가 근기와 중심이 같은(reductive) 리 대수의 예로 드는 것이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.3 Solvable and semisimple Lie algebras, Corollary 1.3.6, p.17, Definition 1.3.7, Remark 1.3.8, Lemma 1.3.9, p.18; 1.5 Lie's Theorem, Example 1.5.3, p.30, Lemma 1.5.9 의 증명, p.33"
    checked: original
    note: "출처 Corollary 1.3.6 은 차원이 가장 큰 가해 아이디얼을 잡아 근기를 얻고, 이 항목의 (1)도 그렇게 한다. Definition 1.3.7 은 rad(L) = {0} 인 것으로 반단순을 정하며, Remark 1.3.8 은 반단순이면 중심이 {0} 이고 딸림 표현이 단사라는 것을, Lemma 1.3.9 는 가환 아이디얼로 쓴 판정을 다룬다. 예시 '2×2 행렬 전체의 근기' 의 분해는 Example 1.5.3 에 나온다. 반례 '반단순 리 대수의 부분 리 대수' 의 부분 리 대수는 Lemma 1.5.9 의 증명이 가해라고 적는 S 이다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 7. Complex Semisimple Lie Algebras 의 둘째 문단, p.115"
    checked: original
    note: "출처는 단순 리 대수들의 직합으로 쓸 수 있는 것으로 반단순을 정한다. 이 항목은 근기로 정하고, 그런 직합이 반단순이라는 것이 (6)의 마지막 문장이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 **유한차원** [[lie-algebra|리 대수]]라 하자. 아이디얼, 가환, 준동형, 리 대수로서 동형, 딸림 표현 $\operatorname{ad}$는 그 항목의 것이고, 중심 $Z(L)$은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], 몫 리 대수 $L/I$와 표준 준동형 $\pi_I$는 [[quotient-lie-algebra|몫 리 대수]], 아이디얼의 직합은 [[direct-sum-of-lie-algebras|리 대수의 직합]], 단순은 [[simple-lie-algebra|단순 리 대수]], 가해와 가해 아이디얼은 [[solvable-lie-algebra|가해 리 대수]]의 것이다.

1. (가장 큰 가해 아이디얼) $L$의 가해 아이디얼 $R$로서 $L$의 모든 가해 아이디얼을 포함하는 것이 정확히 하나 있다. $L$의 가해 아이디얼 가운데 차원이 가장 큰 것은 $R$뿐이다.

**근기.** (1)의 $R$를 **리 대수 $L$의 근기**(radical)라 하고 $\operatorname{Rad} L$로 쓴다. 환의 [[radical-of-an-ideal|아이디얼의 근기]]와는 다른 개념이다.

**반단순.** $L$이 **반단순 리 대수**(semisimple Lie algebra)인 것은 정확히 $\operatorname{Rad} L = \{0_L\}$일 때이다. 곧 $L$의 가해 아이디얼이 $\{0_L\}$뿐일 때이다.

다음이 성립한다. $L'$도 $\mathbb{C}$ 위의 유한차원 리 대수이다.

2. (두 극단과 작은 리 대수)
   - (i) $L$이 가해인 것은 정확히 $\operatorname{Rad} L = L$일 때이다. $L$이 가해이면서 반단순인 것은 정확히 $L = \{0_L\}$일 때이다. 특히 $\{0_L\}$은 반단순이다.
   - (ii) $L$이 단순이면 반단순이다. $\{0_L\}$은 반단순이지만 단순이 아니다.
   - (iii) $L$이 반단순이고 $L \ne \{0_L\}$이면 $\dim_{\mathbb{C}} L \ge 3$이다.
3. (가환 아이디얼로 쓴 판정) $L$이 반단순인 것은 정확히 $L$의 가환 아이디얼이 $\{0_L\}$뿐일 때이다. $L$이 반단순이면 $Z(L) = \{0_L\}$이고, $\operatorname{ad}$는 단사이며 $L$은 $\operatorname{Ran} \operatorname{ad}$와 리 대수로서 동형이다.
4. (몫) $I$가 $L$의 가해 아이디얼이라 하자.
   - (i) $\operatorname{Rad}(L/I) = \pi_I(\operatorname{Rad} L)$이다.
   - (ii) $L/\operatorname{Rad} L$은 반단순이다.
   - (iii) $L/I$가 반단순이면 $I = \operatorname{Rad} L$이다.
5. (전사 준동형과 동형) $\varphi : L \to L'$이 전사인 리 대수 준동형이면 $\varphi(\operatorname{Rad} L) \subseteq \operatorname{Rad} L'$이다. $\varphi$가 동형사상이면 등호가 성립하고, 따라서 리 대수로서 동형인 두 리 대수는 한쪽이 반단순이면 다른 쪽도 반단순이다.
6. (직합) $r \ge 0$이고 $L$이 아이디얼 $I_1, \dots, I_r$의 직합이면
   $$
   \operatorname{Rad} L = \operatorname{Rad} I_1 + \cdots + \operatorname{Rad} I_r
   $$
   이다. 따라서 $L$이 반단순인 것은 정확히 모든 $I_k$가 반단순일 때이다. 특히 단순인 아이디얼들의 직합은 반단순이다.
:::

:::english
Let $L$ be a **finite-dimensional** Lie algebra over $\mathbb{C}$. Ideals, abelian, homomorphisms, isomorphic as Lie algebras and the adjoint representation $\operatorname{ad}$ are those of that entry; the center $Z(L)$ is that of the entry on operations on ideals, centralizers and normalizers, the quotient Lie algebra $L/I$ and the canonical homomorphism $\pi_I$ those of the entry on quotient Lie algebras, direct sums of ideals those of the entry on direct sums of Lie algebras, simple that of the entry on simple Lie algebras, and solvable and solvable ideals those of the entry on solvable Lie algebras.

1. (The largest solvable ideal) There is exactly one solvable ideal $R$ of $L$ containing every solvable ideal of $L$. $R$ is the only solvable ideal of $L$ of the largest dimension.

**Radical.** The $R$ of (1) is called the **radical of the Lie algebra $L$** and written $\operatorname{Rad} L$. It is a notion different from the radical of an ideal of a ring.

**Semisimple.** $L$ is a **semisimple Lie algebra** exactly when $\operatorname{Rad} L = \{0_L\}$. That is, when $\{0_L\}$ is the only solvable ideal of $L$.

The following hold. $L'$ is also a finite-dimensional Lie algebra over $\mathbb{C}$.

2. (The two extremes and small Lie algebras)
   - (i) $L$ is solvable exactly when $\operatorname{Rad} L = L$. $L$ is both solvable and semisimple exactly when $L = \{0_L\}$. In particular $\{0_L\}$ is semisimple.
   - (ii) If $L$ is simple, it is semisimple. $\{0_L\}$ is semisimple but not simple.
   - (iii) If $L$ is semisimple and $L \ne \{0_L\}$, then $\dim_{\mathbb{C}} L \ge 3$.
3. (Criterion in terms of abelian ideals) $L$ is semisimple exactly when $\{0_L\}$ is the only abelian ideal of $L$. If $L$ is semisimple, then $Z(L) = \{0_L\}$, $\operatorname{ad}$ is injective and $L$ is isomorphic as a Lie algebra to $\operatorname{Ran} \operatorname{ad}$.
4. (Quotients) Let $I$ be a solvable ideal of $L$.
   - (i) $\operatorname{Rad}(L/I) = \pi_I(\operatorname{Rad} L)$.
   - (ii) $L/\operatorname{Rad} L$ is semisimple.
   - (iii) If $L/I$ is semisimple, then $I = \operatorname{Rad} L$.
5. (Surjective homomorphisms and isomorphisms) If $\varphi : L \to L'$ is a surjective Lie algebra homomorphism, then $\varphi(\operatorname{Rad} L) \subseteq \operatorname{Rad} L'$. If $\varphi$ is an isomorphism, equality holds, and hence of two Lie algebras isomorphic as Lie algebras, if one is semisimple so is the other.
6. (Direct sums) If $r \ge 0$ and $L$ is the direct sum of ideals $I_1, \dots, I_r$, then
   $$
   \operatorname{Rad} L = \operatorname{Rad} I_1 + \cdots + \operatorname{Rad} I_r.
   $$
   Hence $L$ is semisimple exactly when every $I_k$ is semisimple. In particular a direct sum of simple ideals is semisimple.
:::

## 직관

유한차원 리 대수를 이해하는 큰 계획은 둘로 나누는 것입니다. 한쪽은 가환인 껍질을 벗겨 끝까지 갈 수 있는 가해 부분이고, 다른 쪽은 그런 껍질이 하나도 없는 부분입니다. 근기 $\operatorname{Rad} L$은 가해인 부분을 아이디얼로서 최대한 크게 모은 것입니다. 이것으로 나누고 나면 몫에는 가해인 아이디얼이 남지 않습니다. (4)의 (ii)가 그 말입니다.

가장 큰 것이 하나로 정해지는 까닭은 두 가해 아이디얼의 합이 다시 가해이기 때문입니다. 차원이 가장 큰 $R$가 있는데 $R$에 포함되지 않는 가해 아이디얼 $I$가 또 있다면, $R + I$가 더 큰 가해 아이디얼이 되어 버립니다.

반단순인지 볼 때 가해 아이디얼을 모두 따질 필요는 없습니다. 가해 아이디얼의 껍질을 벗겨 가다 보면 마지막으로 남는 겹은 가환이고, 그것도 $L$의 아이디얼입니다. 그래서 가환 아이디얼만 보면 됩니다.

$\{0\}$을 반단순에 넣는 것은 약속이지만 편한 약속입니다. $L$이 가해일 때도 "$L/\operatorname{Rad} L$은 반단순"이 예외 없이 성립하고, 단순 리 대수를 $0$개 더한 것도 반단순이 됩니다. $1$은 소수를 $0$개 곱한 수라고 하는 것과 비슷합니다.

아래의 증명은 복소수의 특별한 성질을 쓰지 않습니다. 진술은 $\mathbb{C}$에서만 했지만 같은 증명이 아무 체에서나 통합니다.

## 성질의 증명

:::proof
**쓰는 사실.** "괄호의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], "정리의 (n)"은 [[homomorphism-theorems-for-lie-algebras|리 대수의 준동형 정리와 동형 정리]], "직합의 (n)"은 [[direct-sum-of-lie-algebras|리 대수의 직합]], "가해의 (n)"은 [[solvable-lie-algebra|가해 리 대수]]의 (n)이다. 부분공간의 차원에 관한 것은 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)이다.

**1의 증명.** $\{0_L\}$은 가해 아이디얼이고 $L$의 아이디얼의 차원은 $\dim_{\mathbb{C}} L$ 이하이므로, 가해 아이디얼의 차원 가운데 가장 큰 것이 있다([[well-ordering-principle|정렬 원리]]의 (4)). 그 차원을 갖는 가해 아이디얼 $R$를 하나 잡는다. $I$가 가해 아이디얼이면 $R + I$도 가해 아이디얼이다(가해의 (5)). $R \subseteq R + I$이고 $R$의 차원이 가장 크므로 $R + I = R$, 곧 $I \subseteq R$이다. $R'$도 모든 가해 아이디얼을 포함하는 가해 아이디얼이면 $R \subseteq R' \subseteq R$이다. 차원이 가장 큰 다른 가해 아이디얼은 $R$에 포함되고 차원이 같으므로 $R$이다.

**2의 증명.** (i) $L$이 가해이면 $L$ 자신이 가해 아이디얼이므로 $\operatorname{Rad} L = L$이고, 거꾸로 $\operatorname{Rad} L = L$이면 $L$은 가해이다. 따라서 가해이면서 반단순이면 $L = \operatorname{Rad} L = \{0_L\}$이다. $\{0_L\}$의 아이디얼은 자신뿐이므로 반단순이다. (ii) $L$이 단순이면 $\operatorname{Rad} L$은 $\{0_L\}$이거나 $L$이다. $L$은 가해가 아니므로(가해의 (6)의 (i)) $\{0_L\}$이다. $\{0_L\}$은 가환이므로 단순이 아니다. (iii) $\dim_{\mathbb{C}} L \le 2$이면 $L$은 가해이므로(가해의 (2)) (i)에 의해 $L = \{0_L\}$이다.

**3의 증명.** 가환 아이디얼은 가해 아이디얼이므로(가해의 (2)) $L$이 반단순이면 $\{0_L\}$뿐이다. $L$이 반단순이 아니면 $\operatorname{Rad} L \ne \{0_L\}$이고, 가해의 (6)의 (ii)에 의해 $\operatorname{Rad} L$에 포함되는 $\{0_L\}$ 아닌 가환 아이디얼이 있다. $Z(L)$은 가환 아이디얼이다(괄호의 (3)의 (ii)). 나머지는 정리의 (6)이다.

**5의 증명.** $\varphi(\operatorname{Rad} L)$은 $L'$의 아이디얼이고(정리의 (5)의 (iii)) 가해이므로(가해의 (3)의 (ii)를 $\varphi$를 $\operatorname{Rad} L$로 제한한 준동형에 쓴다) $\operatorname{Rad} L'$에 포함된다. $\varphi$가 동형사상이면 $\varphi^{-1}$에도 같은 것을 써서 $\varphi^{-1}(\operatorname{Rad} L') \subseteq \operatorname{Rad} L$이다.

**4의 증명.** (i) (5)를 $\pi_I$에 쓰면 $\pi_I(\operatorname{Rad} L) \subseteq \operatorname{Rad}(L/I)$이다. 거꾸로 $P = \pi_I^{-1}(\operatorname{Rad}(L/I))$라 하자. $P$는 $I$를 포함하는 $L$의 아이디얼이고 $P/I$는 리 대수로서 $\operatorname{Rad}(L/I)$와 같다(정리의 (4)의 (i), (ii)). $I$와 $P/I$가 가해이므로 $P$는 가해이고(가해의 (4)의 (i)), $P \subseteq \operatorname{Rad} L$이다. 따라서 $\operatorname{Rad}(L/I) = \pi_I(P) \subseteq \pi_I(\operatorname{Rad} L)$이다. (ii) $I = \operatorname{Rad} L$로 두면 $\pi_I(\operatorname{Rad} L)$은 영벡터만의 부분공간이다. (iii) $L/I$가 반단순이면 (i)에 의해 $\pi_I(\operatorname{Rad} L)$이 영벡터만의 부분공간이므로 $\operatorname{Rad} L \subseteq I$이다. $I$는 가해 아이디얼이므로 $I \subseteq \operatorname{Rad} L$이다.

**6의 증명.** $r = 0$이면 $L = \{0_L\}$이고 빈 합도 $\{0_L\}$이다. $r \ge 1$이라 하자. $\operatorname{Rad} I_k$는 리 대수 $I_k$의 아이디얼이므로 $L$의 아이디얼이고(직합의 (4)의 (iii)) 가해이다. 따라서 $\operatorname{Rad} I_k \subseteq \operatorname{Rad} L$이고, 오른쪽은 왼쪽에 포함된다. 거꾸로 $x$를 그 $I_k$-성분으로 보내는 함수 $p_k : L \to I_k$는 직합의 (4)의 (ii)에 의해 리 대수 준동형이고, $I_k$의 원소를 그대로 두므로 전사이다. (5)에 의해 $p_k(\operatorname{Rad} L) \subseteq \operatorname{Rad} I_k$이다. $x \in \operatorname{Rad} L$이면
$$
x = p_1(x) + \cdots + p_r(x)
$$
이므로 $x$는 오른쪽에 속한다. $\operatorname{Rad} I_k \subseteq I_k$이므로 이 합이 $\{0_L\}$인 것은 정확히 모든 $\operatorname{Rad} I_k$가 $\{0_L\}$일 때이다. 마지막 문장은 (2)의 (ii)이다.
:::

## 예시와 반례

:::example[2×2 행렬 전체의 근기]
$L = \mathfrak{gl}_2(\mathbb{C})$에서 $I = \operatorname{span}_{\mathbb{C}}(I_2)$는 중심에 드는 가해 아이디얼입니다. $A \in L$은 $\bigl(A - \frac{1}{2}(\operatorname{tr} A) I_2\bigr) + \frac{1}{2}(\operatorname{tr} A) I_2$이고 $\operatorname{tr}(cI_2) = 2c$이므로, $L$은 아이디얼 $\mathfrak{sl}_2(\mathbb{C})$와 $I$의 직합입니다. $\mathfrak{sl}_2(\mathbb{C})$는 단순이라 반단순이므로 (6)에 의해 $\operatorname{Rad} L = \{0\} + I = \operatorname{span}_{\mathbb{C}}(I_2)$입니다. $L$은 반단순도 가해도 아닙니다.
:::

:::example[근기가 중심보다 큰 경우]
$3 \times 3$ [[matrix-over-a-ring|행렬]] 가운데 셋째 줄이 모두 $0$이고 왼쪽 위 $2 \times 2$ 부분이 $\mathfrak{sl}_2(\mathbb{C})$에 드는 것
$$
\begin{pmatrix} A & u \\ 0 & 0 \end{pmatrix} \qquad (A \in \mathfrak{sl}_2(\mathbb{C}),\ u \in \mathbb{C}^2)
$$
전체를 $L$이라 합시다. $(A, u)$와 $(B, w)$의 괄호는 $(AB - BA,\ Aw - Bu)$이므로 $L$은 $5$차원 리 대수입니다. $A = O$인 것 전체 $I$는 $2$차원 가환 아이디얼이고, $(A, u)$를 $A$로 보내는 전사 준동형의 핵이므로 $L/I$는 $\mathfrak{sl}_2(\mathbb{C})$와 동형이고 반단순입니다. (4)의 (iii)에 의해 $\operatorname{Rad} L = I$입니다. 한편 $L$의 중심은 $\{0\}$입니다. $(A, u)$가 중심에 속하면 $A$는 $\mathfrak{sl}_2(\mathbb{C})$의 중심에 속해 $O$이고, 모든 $B$에서 $Bu = 0$이므로 $u = 0$이기 때문입니다. (3)에서 $Z(L) = \{0_L\}$이라고 $L$이 반단순인 것은 아님을 보여 줍니다.
:::

:::counterexample[반단순 리 대수의 부분 리 대수]
$\mathfrak{sl}_2(\mathbb{C})$는 반단순이지만 그 부분 리 대수 $\operatorname{span}_{\mathbb{C}}(H, X)$([[representation-of-a-lie-algebra|리 대수의 표현]]의 (6))는 $2$차원이고 $\{0\}$이 아니므로 (2)의 (iii)에 의해 반단순이 아닙니다. 반단순은 부분 리 대수로 물려받는 성질이 아닙니다.
:::

:::counterexample[전사가 아닌 준동형에서 근기의 상]
$\operatorname{span}_{\mathbb{C}}(H)$에서 $\mathfrak{sl}_2(\mathbb{C})$로의 포함을 $\varphi$라 하면, 정의역의 근기는 정의역 전체이고 그 상 $\operatorname{span}_{\mathbb{C}}(H)$는 $\operatorname{Rad} \mathfrak{sl}_2(\mathbb{C}) = \{O\}$에 포함되지 않습니다. (5)의 전사라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$L$이 반단순이고 $\varphi : L \to L'$이 리 대수 준동형이며 $L'$이 가해이면 $\operatorname{Ker} \varphi$에 대하여 무엇을 알 수 있는가?]
$L/\operatorname{Ker} \varphi$는 $\operatorname{Ran} \varphi$와 동형이고 이것은 가해인 $L'$의 부분 리 대수이므로 가해입니다. $L \ne \{0_L\}$이면 $\operatorname{Ker} \varphi \ne \{0_L\}$입니다. 만일 $\operatorname{Ker} \varphi = \{0_L\}$이면 $L$이 가해이면서 반단순이 되어 $L = \{0_L\}$이기 때문입니다.
:::

:::check[위삼각인 $n \times n$ 복소 행렬 전체의 리 대수의 근기는 무엇인가?]
자기 자신입니다. 이 리 대수는 [[triangular-matrix-lie-algebras|가해]]이므로 (2)의 (i)에 의해 근기가 전체입니다.
:::
