---
title: 단순 아이디얼로의 분해
title_en: Decomposition into Simple Ideals
aliases: [반단순 리 대수의 구조, 단순 리 대수의 직합, 반단순 리 대수의 아이디얼, decomposition of a semisimple Lie algebra, direct sum of simple Lie algebras]
kind: theorem
field: lie-groups
msc: ["17B20", "17B05"]
level: undergrad
summary: 유한차원 복소 반단순 리 대수는 단순 아이디얼들의 직합이고, 그 단순 아이디얼들은 순서를 빼면 하나로 정해지며, 모든 아이디얼은 그 가운데 일부의 합이다. 아이디얼과 몫과 준동형의 상도 반단순이다.
requires: [dimension-over-a-field, internal-direct-sum-of-submodules, mathematical-induction, lie-algebra, ideals-and-centralizers-in-a-lie-algebra, quotient-lie-algebra, homomorphism-theorems-for-lie-algebras, direct-sum-of-lie-algebras, simple-lie-algebra, radical-of-a-lie-algebra, invariant-forms-and-the-killing-form, semisimple-iff-killing-form-nondegenerate]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "17절 Proofs of the Cartan criteria, properties of semisimple Lie algebras, 17.3 Properties of semisimple Lie algebras, Theorem 17.4, Corollary 17.5, Corollary 17.6, Proposition 17.7, Corollary 17.8, p.88"
    checked: original
    note: "Theorem 17.4 와 그 증명의 J = I^⊥ 가 (1)이고, Corollary 17.5 가 (2)와 (5), Corollary 17.6 이 (4)의 (i), Proposition 17.7 이 (3)의 (ii), Corollary 17.8 이 (1)과 (4)의 반단순이라는 말이다. 출처는 (3)의 (ii)를 조각의 개수에 관한 귀납과 사영으로 보이고, 이 항목은 아이디얼과 단순 아이디얼의 괄호를 보아 한꺼번에 보인다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.3 Solvable and semisimple Lie algebras, Proposition 1.3.14 와 그 증명, p.20–21; 1.4 Representations of Lie algebras, Example 1.4.8, p.24, Example 1.4.10, p.25; Chapter 2, 2.4 Semisimplicity, Remark 2.4.12, p.77"
    checked: original
    note: "출처는 킬링 형식이 비퇴화인 리 대수에 대하여 (1)의 분해와 (2)를 말한다. I ∩ I^⊥ 가 가환 아이디얼이라는 것으로 (1)을 보이는 길이 같다. Example 1.4.8 은 (2)의 분해를 딸림 표현의 기약 표현으로의 분해로 읽고, Remark 2.4.12 는 (1)의 분해를 다시 쓴다. 예 '$1$차원 표현은 모두 영이다' 는 Example 1.4.10 의 끝 문장과 같은 내용이다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 7. Complex Semisimple Lie Algebras 의 둘째와 셋째 문단, p.115"
    checked: original
    note: "출처는 단순 리 대수들의 직합인 것으로 반단순을 정한다. 이 항목에서는 그것이 (5)의 동치이다. 셋째 문단은 so(4; ℂ) 가 sl(2; ℂ) 둘의 직합과 동형이라고 적는다. 예 '같은 단순 리 대수를 둘 나란히 놓은 경우' 와 같은 리 대수이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]라 하자. 반단순은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]], 단순은 [[simple-lie-algebra|단순 리 대수]], 아이디얼의 직합은 [[direct-sum-of-lie-algebras|리 대수의 직합]], $[L, L]$과 중심화 부분 리 대수 $C_L(I)$는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], 몫 리 대수는 [[quotient-lie-algebra|몫 리 대수]]의 것이다. $I^\perp$는 [[invariant-forms-and-the-killing-form|킬링 형식]] $\operatorname{Kil}_L$에 관한 직교여공간이다. 그 자신이 리 대수로서 단순인 $L$의 아이디얼을 $L$의 **단순 아이디얼**(simple ideal)이라 한다.

**$L$이 반단순이라 하자.** $L = \{0_L\}$도 허락한다.

1. (아이디얼과 직교여공간) $I$가 $L$의 아이디얼이면 $L$은 아이디얼 $I$, $I^\perp$의 직합이고 $I^\perp = C_L(I)$이다. $I$와 $I^\perp$는 반단순이다.
2. (단순 아이디얼로의 분해) $r \ge 0$과 $L$의 단순 아이디얼의 열 $I_1, \dots, I_r$이 있어 $L$은 $I_1, \dots, I_r$의 직합이다. $r = 0$인 것은 정확히 $L = \{0_L\}$일 때이고, $r = 1$인 것은 정확히 $L$이 단순일 때이다.
3. (모든 아이디얼) $I_1, \dots, I_r$이 (2)의 열이라 하자.
   - (i) $I_1, \dots, I_r$은 서로 다르고, $L$의 단순 아이디얼은 이들뿐이다. 따라서 (2)의 열은 순서를 빼면 하나로 정해진다.
   - (ii) $J$가 $L$의 아이디얼이면 $J$는 $I_k \subseteq J$인 $I_k$ 전체의 합이고, 이 $I_k$들의 직합이다. 곧 $L$의 아이디얼은 $\{1, \dots, r\}$의 부분집합 $K$마다 하나씩 있는 $\sum_{k \in K} I_k$이다.
4. (따름)
   - (i) $[L, L] = L$이다.
   - (ii) $I$가 $L$의 아이디얼이면 $L/I$는 반단순이고 $L/I \cong I^\perp$이다.
   - (iii) $L'$이 $\mathbb{C}$ 위의 리 대수이고 $\varphi : L \to L'$이 리 대수 준동형이면 $\operatorname{Ran} \varphi$는 반단순이다.

다음은 $L$이 반단순이라고 가정하지 않는다.

5. (거꾸로) $L$이 반단순인 것은 정확히 $L$이 단순 아이디얼들의 유한 열(길이 $0$도 허락한다)의 직합일 때이다.
:::

:::english
Let $L$ be a finite-dimensional Lie algebra over $\mathbb{C}$, and let $I^\perp$ be the orthogonal complement with respect to $\operatorname{Kil}_L$. An ideal of $L$ that is simple as a Lie algebra in its own right is called a **simple ideal** of $L$.

Suppose that $L$ is semisimple; $L = \{0_L\}$ is allowed.

1. (Ideals and orthogonal complements) If $I$ is an ideal of $L$, then $L$ is the direct sum of the ideals $I$ and $I^\perp$, and $I^\perp = C_L(I)$. Both $I$ and $I^\perp$ are semisimple.
2. (Decomposition into simple ideals) There are $r \ge 0$ and simple ideals $I_1, \dots, I_r$ of $L$ such that $L$ is their direct sum. We have $r = 0$ if and only if $L = \{0_L\}$, and $r = 1$ if and only if $L$ is simple.
3. (All ideals) Let $I_1, \dots, I_r$ be as in (2).
   - (i) $I_1, \dots, I_r$ are distinct and are the only simple ideals of $L$. Hence the list in (2) is unique up to order.
   - (ii) If $J$ is an ideal of $L$, then $J$ is the sum, and in fact the direct sum, of all $I_k$ with $I_k \subseteq J$. That is, the ideals of $L$ are the sums $\sum_{k \in K} I_k$, one for each subset $K$ of $\{1, \dots, r\}$.
4. (Consequences)
   - (i) $[L, L] = L$.
   - (ii) If $I$ is an ideal of $L$, then $L/I$ is semisimple and $L/I \cong I^\perp$.
   - (iii) If $L'$ is a Lie algebra over $\mathbb{C}$ and $\varphi : L \to L'$ is a Lie algebra homomorphism, then $\operatorname{Ran} \varphi$ is semisimple.

The next statement does not assume that $L$ is semisimple.

5. (Converse) $L$ is semisimple if and only if it is the direct sum of a finite list (possibly of length $0$) of simple ideals.
:::

## 직관

"반단순"이라는 이름이 여기서 제 뜻을 찾습니다. 정의는 가해 아이디얼이 없다는 부정적인 말이었는데, 이 정리는 단순 리 대수를 나란히 놓은 것이라는 긍정적인 말로 바꿉니다. 그래서 반단순 리 대수를 분류하는 일은 단순 리 대수를 분류하는 일이 됩니다.

나누는 도구는 킬링 형식입니다. 아이디얼 $I$를 하나 찾으면 직교여공간 $I^\perp$가 저절로 짝이 되는 아이디얼입니다. 두 조각은 서로 괄호가 $0$이고, 각각 다시 반단순이므로 같은 일을 되풀이할 수 있습니다. 차원이 줄어드니 언젠가 멈춥니다.

차원이 $2$ 이상인 벡터공간을 $1$차원 부분공간의 직합으로 나눌 때는 기저를 고르는 방법이 많습니다. 여기서는 나누는 방법이 하나뿐입니다. 비스듬히 놓인 부분공간은 아이디얼이 되지 못하기 때문입니다. 조각 $I_k$와 괄호를 취하면 다른 조각의 성분은 사라지고 $I_k$의 성분만 남으므로, 아이디얼 $J$는 $I_k$의 성분을 조금이라도 갖는 순간 $I_k$를 통째로 품게 됩니다.

## 증명

:::idea
(1)은 $I \cap I^\perp$가 가환 아이디얼이라는 데서 나온다. (2)는 차원에 관한 귀납법이다. (3)은 아이디얼 $J$와 $I_k$에 대하여 $[J, I_k]$가 $\{0_L\}$이거나 $I_k$라는 것을 쓴다.
:::

:::hint
$I_k$의 아이디얼은 $L$의 아이디얼이기도 하다. 직합의 조각이기 때문이다.
:::

:::hint
$x \in J$의 $I_k$-성분을 $x_k$라 하면 $[x, y] = [x_k, y]$ ($y \in I_k$)이다.
:::

:::proof
"직합의 (n)"은 [[direct-sum-of-lie-algebras|리 대수의 직합]], "근기의 (n)"은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]], "단순의 (n)"은 [[simple-lie-algebra|단순 리 대수]]의 (n)이다. (1)–(4)에서 $L$은 반단순이다.

**1의 증명.** [[semisimple-iff-killing-form-nondegenerate|반단순성의 카르탕 판정법]]의 (1)에 의해 $\operatorname{Kil}_L$은 비퇴화이다. [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (3)에 의해 $I^\perp$는 아이디얼이고 $x \in I$, $y \in I^\perp$이면 $[x, y] = 0_L$이다. 따라서 아이디얼 $I \cap I^\perp$는 가환이고, 근기의 (3)에 의해 $\{0_L\}$이다. 반단순성의 카르탕 판정법의 (3)에 의해 $I$는 반단순이고 $L$은 $I$, $I^\perp$의 직합이며 $I^\perp = C_L(I)$이다. $I^\perp$가 반단순인 것은 근기의 (6)이다.

**2의 증명.** $\dim_{\mathbb{C}} L$에 관한 [[mathematical-induction|귀납법]]으로 보인다. $L = \{0_L\}$이면 $r = 0$으로 둔다. $L \ne \{0_L\}$이고 차원이 더 작은 반단순 리 대수에서 성립한다고 하자. $L$이 단순이면 $r = 1$, $I_1 = L$로 둔다. 단순이 아니라 하자. $L$이 가환이면 $L$ 자신이 $\{0_L\}$이 아닌 가환 아이디얼이어서 근기의 (3)에 어긋나므로 $L$은 가환이 아니다. 따라서 $\{0_L\}$도 $L$도 아닌 아이디얼 $I$가 있다. (1)에 의해 $L$은 반단순인 아이디얼 $I$, $I^\perp$의 직합이고 둘의 차원은 $\dim_{\mathbb{C}} L$보다 작다. 귀납 가정에 의해 둘은 각각 자기의 단순 아이디얼들의 직합이고, 직합의 (4)의 (iii)에 의해 이들은 $L$의 아이디얼이다. 두 열을 이어 붙이면, 합은 $L$이고 원소들의 합이 $0_L$일 때 $I$에 든 부분과 $I^\perp$에 든 부분이 각각 $0_L$이므로 항마다 $0_L$이다. 곧 $L$은 이어 붙인 열의 직합이다([[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (2)).

단순 리 대수는 $\{0_L\}$이 아니므로(단순의 (1)) $L = \{0_L\}$이면 $r = 0$이고, $r = 0$이면 $L = \{0_L\}$이다. $r = 1$이면 $L = I_1$은 단순이다. $L$이 단순이면 $\{0_L\}$이 아닌 아이디얼은 $L$뿐이므로 모든 $I_k = L$이고, 직합이므로 $r = 1$이다.

**3의 증명.** 먼저 (ii)를 보인다. $J$가 $L$의 아이디얼이고 $k \in \{1, \dots, r\}$라 하자. $[J, I_k]$는 $L$의 아이디얼이고 $J \cap I_k$에 포함된다([[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 (2)의 (v)). $I_k$에 포함된 $L$의 아이디얼은 $I_k$의 아이디얼이고 $I_k$는 단순이므로 $[J, I_k]$는 $\{0_L\}$이거나 $I_k$이다. $I_k$이면 $I_k \subseteq J$이다.

$x \in J$를 잡고 $I_k$-성분을 $x_k$라 하자. $I_k \nsubseteq J$이면 $[J, I_k] = \{0_L\}$이고, 직합의 (4)의 (i)에 의해 모든 $y \in I_k$에서 $[x_k, y] = [x, y] = 0_L$이다. 따라서 $x_k \in Z(I_k) = \{0_L\}$이다(단순의 (1)). 그러므로 $x$는 $I_k \subseteq J$인 $k$에 대한 $x_k$의 합이고, $J$는 그런 $I_k$들의 합에 포함된다. 거꾸로의 포함은 분명하다. 전체가 내부 직합이므로 일부의 합도 직합이다. 거꾸로 $K$가 $\{1, \dots, r\}$의 부분집합이면 $\sum_{k \in K} I_k$는 아이디얼이다(같은 항목의 (1)의 (i)). $K$가 다르면 이 합도 다르다. $k \notin K$이면 $I_k$의 $0_L$이 아닌 원소는 이 합에 들지 않기 때문이다.

(i) $j \ne k$이면 $I_j \cap I_k = \{0_L\}$이고 $I_k \ne \{0_L\}$이므로 $I_j \ne I_k$이다. $J$가 $L$의 단순 아이디얼이면 $J \ne \{0_L\}$이므로 (ii)에 의해 $I_k \subseteq J$인 $k$가 있다. $I_k$는 $J$의 $\{0_L\}$이 아닌 아이디얼이고 $J$는 단순이므로 $I_k = J$이다.

**4의 증명.** (i) 직합의 (4)의 (iv)와 단순의 (1)에 의해 $[L, L] = \sum_{k=1}^{r} [I_k, I_k] = \sum_{k=1}^{r} I_k = L$이다. (ii) (1)과 직합의 (5)에 의해 $L/I \cong I^\perp$이고 $I^\perp$는 반단순이다. 반단순은 동형으로 옮겨진다(근기의 (5)). (iii) $\operatorname{Ran} \varphi \cong L/\operatorname{Ker} \varphi$이므로([[homomorphism-theorems-for-lie-algebras|리 대수의 동형 정리]]의 (2)) (ii)와 근기의 (5)에서 나온다.

**5의 증명.** 반단순이면 (2)이다. 거꾸로는 근기의 (6)의 마지막 문장이다. 길이 $0$인 열의 직합은 $\{0_L\}$이고 반단순이다.
:::

## 예시와 반례

:::example[같은 단순 리 대수를 둘 나란히 놓은 경우]
$L = \mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$의 아이디얼은 $\{0\}$, 첫째 조각, 둘째 조각, $L$의 네 개뿐입니다. 두 조각이 서로 동형이어도 그렇습니다. $x$를 $(x, x)$로 보내는 단사 준동형의 상 $\{(x, x)\}$는 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 부분 리 대수이지만 아이디얼이 아닙니다. $[(H, 0), (X, X)] = (2X, 0)$이 그 밖에 있습니다.
:::

:::example[$1$차원 표현은 모두 영이다]
$L$이 반단순이고 $\lambda : L \to \mathbb{C}$가 리 대수 $\mathbb{C}$(가환)로의 준동형이면 모든 $x, y$에서 $\lambda([x, y]) = 0$입니다. (4)의 (i)에 의해 $L$의 모든 원소는 이런 괄호의 합이므로 $\lambda$의 모든 값이 $0$입니다. 상이 반단순이면서 가환이므로 $\{0\}$이라고 (4)의 (iii)으로 보아도 됩니다.
:::

:::counterexample[가환 리 대수에서는 분해가 하나로 정해지지 않는다]
$2$차원 가환 리 대수에서는 모든 부분공간이 아이디얼입니다. $L$은 서로 다른 두 $1$차원 부분공간의 직합이고 그렇게 고르는 방법이 무수히 많습니다. (3)이 성립하지 않는 까닭은 $1$차원 조각이 단순이 아니고 중심이 $\{0\}$이 아니기 때문입니다.
:::

:::counterexample[$[L, L] = L$이어도 반단순이 아닐 수 있다]
$L$을 $\mathfrak{sl}_2(\mathbb{C})$의 원소 $A$와 $v \in \mathbb{C}^2$로 만든 $3 \times 3$ 행렬
$$
\begin{pmatrix} A & v \\ 0 & 0 \end{pmatrix}
$$
전체라 합시다. $(A, v)$와 $(B, w)$의 괄호는 $(AB - BA, Aw - Bv)$이므로 부분 리 대수입니다. $\mathfrak{sl}_2(\mathbb{C})$에서 $[M, M] = M$이고, $A = H$로 $w = e_1, e_2$를 $\pm w$로 보낼 수 있으므로 $[L, L] = L$입니다. 그러나 $A = O$인 행렬 전체는 $2$차원 가환 아이디얼이므로 $L$은 반단순이 아닙니다. (4)의 (i)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[반단순 리 대수의 부분 리 대수도 반단순인가?]
아닙니다. $\mathfrak{sl}_2(\mathbb{C})$ 안의 $\operatorname{span}_{\mathbb{C}}(H)$는 가환이고 $\{0\}$이 아니므로 반단순이 아닙니다. (1)은 아이디얼에 대해서만 말합니다.
:::

:::check[$L$이 단순 아이디얼 셋의 직합이면 아이디얼은 모두 몇 개인가?]
원소가 $3$개인 집합의 부분집합의 개수인 $8$개입니다. $\{0_L\}$과 $L$도 세었습니다. 셋이 서로 동형이어도 개수는 같습니다.
:::
