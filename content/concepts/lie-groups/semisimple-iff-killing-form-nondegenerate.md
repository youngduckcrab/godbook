---
title: 반단순성의 카르탕 판정법
title_en: Cartan's Criterion for Semisimplicity
aliases: [카르탕의 반단순성 판정법, 킬링 형식의 비퇴화와 반단순, Cartan's criterion for semisimplicity, Cartan criterion of semisimplicity]
kind: theorem
field: lie-groups
msc: ["17B20", "17B05"]
level: undergrad
summary: 유한차원 복소 리 대수가 반단순인 것은 정확히 킬링 형식이 비퇴화일 때이다. 따라서 행렬식 하나로 반단순성을 판정할 수 있고, 어떤 리 대수에서든 반단순인 아이디얼은 직합의 한 조각으로 떨어져 나온다.
requires: [dimension-over-a-field, basis-over-a-field, determinant-over-a-commutative-ring, quadratic-form-over-a-field, nondegenerate-quadratic-form, lie-algebra, ideals-and-centralizers-in-a-lie-algebra, direct-sum-of-lie-algebras, simple-lie-algebra, radical-of-a-lie-algebra, invariant-forms-and-the-killing-form, cartan-criterion-for-solvability]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "16절 Semisimple and reductive Lie algebras, the Cartan criteria, 16.3 The Killing form and the Cartan criteria, Theorem 16.19, p.85, 16.2 의 Proposition 16.14, Example 16.15, p.84; 17절 Proofs of the Cartan criteria, properties of semisimple Lie algebras, 17.2 Proof of the Cartan semisimplicity criterion, p.87"
    checked: original
    note: "출처 Theorem 16.19 가 (1)의 첫 문장이고, 반단순이면 비퇴화라는 방향의 증명이 이 항목과 같다. 거꾸로의 방향을 출처는 가약 리 대수(reductive)라는 개념을 거쳐 보이고, 이 항목은 가환 아이디얼이 킬링 형식에 관하여 전체와 직교한다는 것으로 보인다. Proposition 16.14 는 어떤 표현의 대각합 형식이 비퇴화이면 가약이라고 적고, Example 16.15 의 gl_n 이 반단순이 아닌 예이다. 반례 '비퇴화인 불변 형식이 있어도 반단순은 아니다' 와 같은 발상이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.3 Solvable and semisimple Lie algebras, Lemma 1.3.11 의 (c)와 그 증명, p.19, Example 1.3.12 의 (b), p.20; Chapter 2, 2.4 Semisimplicity, Theorem 2.4.8, p.76"
    checked: original
    note: "출처가 비퇴화이면 반단순이라는 방향을 가환 아이디얼로 보인다. 이 항목의 증명과 같은 길이다. Example 1.3.12 의 (b)는 예 '$\\mathfrak{sl}_2(\\mathbb{C})$를 행렬식으로 확인하기' 와 같은 행렬식 −128 로 같은 결론을 얻는다. Theorem 2.4.8 은 카르탕–킬링 형의 리 대수에서 킬링 형식이 비퇴화임을 보이고 Lemma 1.3.11 의 (c)로 반단순을 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]라 하자. 반단순과 근기 $\operatorname{Rad} L$은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]], 단순은 [[simple-lie-algebra|단순 리 대수]], 킬링 형식 $\operatorname{Kil}_L$, 비퇴화, 직교여공간 $I^\perp$는 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]], 아이디얼의 직합은 [[direct-sum-of-lie-algebras|리 대수의 직합]], 중심화 부분 리 대수 $C_L(I)$는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 직교여공간은 모두 $\operatorname{Kil}_L$에 관한 것이다.

1. (카르탕 판정법) $L$이 반단순인 것은 정확히 $\operatorname{Kil}_L$이 비퇴화일 때이다. 특히 $L$이 단순이면 $\operatorname{Kil}_L$은 비퇴화이다.
2. (행렬식) $x_1, \dots, x_n$($n \ge 1$)이 $L$의 [[basis-over-a-field|기저]]이면, $L$이 반단순인 것은 정확히 $(j, k)$ 성분이 $\operatorname{Kil}_L(x_j, x_k)$인 $n \times n$ 행렬의 행렬식이 $0$이 아닐 때이다.
3. (반단순인 아이디얼) $I$가 $L$의 아이디얼이라 하자. $L$은 반단순이 아니어도 된다. $I$가 반단순인 것은 정확히 $I \cap I^\perp = \{0_L\}$일 때이다. 이때 $L$은 아이디얼 $I$, $I^\perp$의 직합이고 $I^\perp = C_L(I)$이다.
:::

:::english
Let $L$ be a finite-dimensional Lie algebra over $\mathbb{C}$. All orthogonal complements are taken with respect to $\operatorname{Kil}_L$.

1. (Cartan's criterion) $L$ is semisimple if and only if $\operatorname{Kil}_L$ is nondegenerate. In particular, if $L$ is simple then $\operatorname{Kil}_L$ is nondegenerate.
2. (Determinant) If $x_1, \dots, x_n$ ($n \ge 1$) is a basis of $L$, then $L$ is semisimple if and only if the determinant of the $n \times n$ matrix whose $(j, k)$ entry is $\operatorname{Kil}_L(x_j, x_k)$ is nonzero.
3. (Semisimple ideals) Let $I$ be an ideal of $L$; $L$ need not be semisimple. Then $I$ is semisimple if and only if $I \cap I^\perp = \{0_L\}$. In this case $L$ is the direct sum of the ideals $I$ and $I^\perp$, and $I^\perp = C_L(I)$.
:::

## 직관

반단순의 정의는 "가해 아이디얼이 $\{0\}$뿐"입니다. 이것을 정의대로 확인하려면 모든 아이디얼을 살펴야 합니다. 이 정리는 그 일을 유한한 계산 하나로 바꿉니다. 기저를 고르고, 괄호의 표로 킬링 형식의 행렬을 만들고, 행렬식이 $0$인지만 보면 됩니다.

왜 그런지는 두 방향으로 봅니다. 킬링 형식이 놓치는 것, 곧 모든 원소와 직교하는 원소들은 가해 아이디얼을 이룹니다. 반단순이면 그런 아이디얼은 $\{0\}$이므로 놓치는 것이 없습니다. 거꾸로 $\{0\}$이 아닌 가해 아이디얼이 있으면 그 안에 $\{0\}$이 아닌 가환 아이디얼이 있고, 가환 아이디얼은 모든 원소와 직교하므로 킬링 형식이 놓치게 됩니다.

$L^\perp$와 $\operatorname{Rad} L$이 같다는 말은 아닙니다. 한쪽이 $\{0\}$이면 다른 쪽도 $\{0\}$이라는 것뿐입니다.

(3)은 반단순인 조각이 얼마나 단단한지를 말합니다. 전체가 어떤 리 대수이든 반단순인 아이디얼은 괄호로 서로 얽히지 않은 나머지를 남기고 깨끗이 떨어져 나옵니다.

## 증명

:::idea
$L^\perp$는 가해 아이디얼이므로 반단순이면 $\{0_L\}$이다. 거꾸로 가환 아이디얼은 $L^\perp$에 들어 있으므로, $L^\perp = \{0_L\}$이면 가환 아이디얼이 $\{0_L\}$뿐이다.
:::

:::hint
반단순은 가환 아이디얼만으로 판정할 수 있다([[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 (3)).
:::

:::proof
"형식의 (n)"은 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]], "근기의 (n)"은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 (n)이다.

**1의 증명.** $L$이 반단순이라 하자. [[cartan-criterion-for-solvability|가해성의 카르탕 판정법]]의 (2)의 (iii)에 의해 $L^\perp \subseteq \operatorname{Rad} L = \{0_L\}$이므로 $\operatorname{Kil}_L$은 비퇴화이다. 거꾸로 $\operatorname{Kil}_L$이 비퇴화라 하고 $A$가 $L$의 가환인 아이디얼이라 하자. 형식의 (5)에 의해 $A \subseteq L^\perp = \{0_L\}$이다. 가환인 아이디얼이 $\{0_L\}$뿐이므로 근기의 (3)에 의해 $L$은 반단순이다. 단순 리 대수는 반단순이다(근기의 (2)의 (ii)).

**2의 증명.** $x$에서의 값이 $\operatorname{Kil}_L(x, x)$인 이차형식의 대칭 쌍선형 범함수는 $\operatorname{Kil}_L$이고([[quadratic-form-over-a-field|체 위의 이차형식]]의 (1)), 문제의 행렬은 이 기저에 관한 그 대칭행렬이다. [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (1)의 (i)에 의해 비퇴화인 것은 정확히 행렬식이 $0$이 아닐 때이다. (1)을 쓴다.

**3의 증명.** 형식의 (4)에 의해 $x, y \in I$이면 $\operatorname{Kil}_I(x, y) = \operatorname{Kil}_L(x, y)$이다. 따라서 $x \in I$가 $\operatorname{Kil}_I$에 관하여 $I$ 전체와 직교하는 것은 정확히 $x \in I \cap I^\perp$일 때이다. 곧 $\operatorname{Kil}_I$가 비퇴화인 것은 정확히 $I \cap I^\perp = \{0_L\}$일 때이고, (1)을 유한차원 리 대수 $I$에 쓰면 이것은 정확히 $I$가 반단순일 때이다.

$I$가 반단순이라 하자. 형식의 (3)에 의해 $I^\perp$는 아이디얼이고, 형식의 (1)의 (ii)에 의해 벡터공간 $L$은 $I$, $I^\perp$의 내부 직합이다. 따라서 $L$은 두 아이디얼의 직합이다. 근기의 (3)에 의해 $Z(I) = \{0_L\}$이므로 [[direct-sum-of-lie-algebras|리 대수의 직합]]의 (5)에 의해 $I^\perp = C_L(I)$이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_2(\mathbb{C})$를 행렬식으로 확인하기]
기저 $H, X, Y$에 관한 킬링 형식의 행렬은
$$
\begin{pmatrix} 8 & 0 & 0 \\ 0 & 0 & 4 \\ 0 & 4 & 0 \end{pmatrix}
$$
이고 행렬식은 $8 \cdot (0 - 16) = -128 \ne 0$입니다. (2)에 의해 $\mathfrak{sl}_2(\mathbb{C})$는 반단순입니다. 단순인 것은 이미 알고 있었지만([[simple-lie-algebra|단순 리 대수]]의 (5)), 여기서는 아이디얼을 하나도 살피지 않고 반단순임을 보았습니다. 행렬식만으로 단순인지까지 알 수는 없습니다.
:::

:::example[$\mathfrak{gl}_n(\mathbb{C})$에서 떨어져 나오는 조각]
$n \ge 2$이면 $I = \mathfrak{sl}_n(\mathbb{C})$는 $\mathfrak{gl}_n(\mathbb{C})$의 아이디얼이고 반단순입니다. $\mathfrak{gl}_n(\mathbb{C})$의 킬링 형식은 $2n\operatorname{tr}(AB) - 2\operatorname{tr} A \operatorname{tr} B$이므로 스칼라행렬은 모든 행렬과 직교합니다. (3)에 의해 $I^\perp$의 차원은 $n^2 - (n^2 - 1) = 1$이고, 따라서 $I^\perp$는 스칼라행렬 전체입니다. $\mathfrak{gl}_n(\mathbb{C})$ 자신은 스칼라행렬이라는 가환 아이디얼이 있어 반단순이 아닙니다.
:::

:::counterexample[킬링 형식이 영이 아니어도 반단순이 아닐 수 있다]
$[x, y] = y$인 기저 $x, y$를 갖는 $2$차원 리 대수에서 $\operatorname{Kil}(x, x) = 1$이지만 $\operatorname{Kil}(x, y) = \operatorname{Kil}(y, y) = 0$이므로 행렬식은 $0$입니다. 이 리 대수는 가해이고 반단순이 아닙니다. 영이 아닌 것과 비퇴화인 것은 다릅니다. 단순 리 대수에서는 둘을 가릴 필요가 없습니다. $L^\perp$가 아이디얼이므로 $\{0_L\}$이 아니면 $L$ 전체이기 때문입니다.
:::

:::counterexample[비퇴화인 불변 형식이 있어도 반단순은 아니다]
$1$차원 리 대수 $L = \operatorname{span}_{\mathbb{C}}(x)$에 $b(x, x) = 1$인 쌍선형 범함수를 주면 $b$는 대칭이고 비퇴화이며, 괄호가 모두 $0$이므로 불변입니다. 그러나 $L$은 가환이고 $\{0_L\}$이 아니므로 반단순이 아닙니다. (1)은 킬링 형식에 관한 정리입니다.
:::

## 확인 질문

:::check[$L = \{0_L\}$에서 (1)은 맞는가?]
맞습니다. $\{0_L\}$은 반단순이고, $L^\perp = \{0_L\}$이므로 킬링 형식은 비퇴화입니다. 기저가 길이 $0$인 열이므로 (2)는 이 경우를 다루지 않습니다.
:::

:::check[$L$의 부분 리 대수 $M$에서 $\operatorname{Kil}_L$을 $M$으로 제한한 것이 비퇴화이면 $M$은 반단순인가?]
아닙니다. $L = \mathfrak{sl}_2(\mathbb{C})$, $M = \operatorname{span}_{\mathbb{C}}(H)$이면 $\operatorname{Kil}_L(H, H) = 8$이므로 제한은 비퇴화이지만 $M$은 가환입니다. (3)에서 $I$가 아이디얼이라는 가정은 $\operatorname{Kil}_I$와 제한을 같게 하는 데 쓰입니다.
:::
