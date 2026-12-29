---
title: 리 대수의 직합
title_en: Direct Sum of Lie Algebras
aliases: [아이디얼의 직합, 리 대수의 직접합, 아이디얼로의 직합 분해, direct product of Lie algebras, direct sum of ideals]
kind: definition
field: lie-groups
msc: ["17B05"]
level: undergrad
summary: 유한 개의 리 대수의 직합에 성분마다의 괄호를 주어 리 대수의 직합을 정의하고, 아이디얼의 내부 직합이면 서로 다른 두 아이디얼의 괄호가 0 이고 리 대수가 그 직합과 동형이라는 것, 이때 한 아이디얼의 아이디얼이 전체의 아이디얼이라는 것, 중심과 [L, L] 과 몫이 성분마다 계산된다는 것을 보인다.
requires: [field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, matrix-over-a-ring, submodule, module-homomorphism, direct-sum-of-modules, internal-direct-sum-of-submodules, lie-algebra, ideals-and-centralizers-in-a-lie-algebra, quotient-lie-algebra, homomorphism-theorems-for-lie-algebras]
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.1 Non-associative algebras, Example 1.1.3, p.4; 1.3 Solvable and semisimple Lie algebras, Proposition 1.3.14 의 (b)와 그 증명, p.20–21; 1.4 Representations of Lie algebras, Example 1.4.7, p.23–24; 1.2 Matrix Lie algebras and derivations, Exercise 1.2.14, p.14; 1.5 Lie's Theorem, Example 1.5.3, p.30"
    checked: original
    note: "출처 Example 1.1.3 은 r ≥ 1 개의 대수의 곱집합에 성분마다의 곱을 준 것을 직접곱(direct product)이라 부르고, 각 인자의 상이 아이디얼이며 서로 다른 두 상의 곱이 0 이라고 적는다((2)의 (i), (ii)). 이 항목은 직합이라 부르고 개수가 0 인 경우를 넣었다. Proposition 1.3.14 의 (b)의 증명이 (4)의 (i)의 계산(괄호가 두 아이디얼의 교집합에 든다)과, 직합 인자의 아이디얼이 전체의 아이디얼이라는 (4)의 (iii)을 킬링 형식이 비퇴화인 리 대수에서 쓴다. Example 1.4.7 은 사영이 리 대수 준동형이라고 적는다. 반례 '아이디얼 하나와 부분 리 대수 하나로 나뉜 리 대수' 의 상황은 Exercise 1.2.14 의 반직접곱에 해당한다. 예 '𝔤𝔩₂(ℂ) 를 대각합과 나머지로 나누기' 는 Example 1.5.3 이 gl(V) 에서 적는 분해의 2차원인 경우이다."
  - ref: etingof-lie-groups
    loc: "16절 Semisimple and reductive Lie algebras, the Cartan criteria, 16.1 의 Proposition 16.4, p.82, Theorem 16.7 앞의 문단, p.83; 17절의 Theorem 17.4, p.88, Proposition 17.9 의 증명, p.89"
    checked: original
    note: "출처 Proposition 16.4 는 리 대수의 직합 g ⊕ h 의 근기를 다룬다. Theorem 16.7 앞의 문단은 반직접곱의 괄호를 정하고, 작용이 0 이면 그 식은 이 항목의 직합의 괄호이다. Theorem 17.4 는 반단순 리 대수를 아이디얼 둘의 직합으로 쓰고, Proposition 17.9 의 증명은 두 아이디얼의 직합에서 둘의 괄호가 0 이라는 것((4)의 (i))을 쓴다. 반례 '아이디얼 하나와 부분 리 대수 하나로 나뉜 리 대수' 의 상황은 그 반직접곱이다."
  - ref: hall-groups-and-representations
    loc: "Chapter 5 Basic Representation Theory, 10. Exercises, 연습문제 13, p.98"
    checked: original
    note: "출처의 연습문제 13 은 두 리 대수의 직합에 성분마다의 괄호를 주면 리 대수가 된다는 것((1)의 (i)의 n = 2 인 경우)을 보이게 하고, 이어서 두 행렬 리 군의 곱의 리 대수가 두 리 대수의 직합과 동형임을 보이게 한다. 예 '블록 대각행렬' 은 곱을 행렬로 보는 뒤의 물음과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 $n$이 $0$ 이상인 정수라 하자. [[lie-algebra|리 대수]], 부분 리 대수, 아이디얼, 준동형, 동형사상, 가환은 그 항목의 것이고, 이 항목에서 $\cong$은 리 대수로서 동형이라는 뜻이다. 벡터공간의 유한 직합 $\bigoplus_{k=1}^{n} L_k = L_1 \oplus \cdots \oplus L_n$, 성분 $x_k$, 포함 $\iota_k$, 사영 $\operatorname{pr}_k$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이고, 부분공간의 열의 내부 직합과 $N_k$-성분은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. 부분공간의 괄호 $[U, W]$, 중심 $Z(L)$, 중심화 부분 리 대수 $C_L(S)$는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 것이고, 몫 리 대수는 [[quotient-lie-algebra|몫 리 대수]]의 것이다.

**리 대수의 직합.** $L_1, \dots, L_n$이 $F$ 위의 리 대수의 열이라 하자. 벡터공간 $\bigoplus_{k=1}^{n} L_k$의 두 원소 $x$, $y$에 대하여 $[x, y]$를 모든 $k$에서
$$
[x, y]_k = [x_k, y_k]
$$
인 원소로 정한다. 이 괄호를 준 $\bigoplus_{k=1}^{n} L_k$를 $L_1, \dots, L_n$의 **리 대수의 직합**(direct sum of Lie algebras)이라 한다. 이것이 리 대수라는 것은 (1)이다.

**아이디얼의 직합.** $L$이 $F$ 위의 리 대수이고 $I_1, \dots, I_n$이 $L$의 아이디얼의 열이라 하자. 벡터공간 $L$이 부분공간 $I_1, \dots, I_n$의 내부 직합일 때, 리 대수 $L$이 **아이디얼 $I_1, \dots, I_n$의 직합**이라 한다.

다음이 성립한다.

1. (리 대수)
   - (i) $\bigoplus_{k=1}^{n} L_k$는 이 괄호로 $F$ 위의 리 대수이다. 이것이 가환인 것은 정확히 모든 $L_k$가 가환일 때이다.
   - (ii) $n = 0$이면 원소가 하나뿐인 리 대수이다. $n = 1$이면 $\operatorname{pr}_1$은 $L_1$로의 리 대수의 동형사상이다.
   - (iii) 모든 $L_k$가 유한차원이면 직합도 유한차원이고 그 차원은 $\sum_{k=1}^{n} \dim_F L_k$이다.
2. (포함과 사영) $D = \bigoplus_{k=1}^{n} L_k$라 하자.
   - (i) $\iota_k : L_k \to D$는 단사 리 대수 준동형이고 $\operatorname{pr}_k : D \to L_k$는 전사 리 대수 준동형이다.
   - (ii) $D$는 아이디얼 $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_n$의 직합이다.
   - (iii) $M$이 $F$ 위의 리 대수이고 $g_k : M \to L_k$($1 \le k \le n$)가 리 대수 준동형이면, 모든 $k$에서 $\operatorname{pr}_k \circ g = g_k$인 리 대수 준동형 $g : M \to D$가 정확히 하나 있다.
3. (성분마다의 계산) 모든 $k$에서 $U_k$, $W_k$가 $L_k$의 부분공간이라 하자. $\bigoplus_{k=1}^{n} U_k$를 모든 $k$에서 $x_k \in U_k$인 $x \in D$ 전체로 된 $D$의 부분공간으로 본다.
   - (i) 모든 $U_k$가 $L_k$의 부분 리 대수(아이디얼)이면 $\bigoplus_{k=1}^{n} U_k$는 $D$의 부분 리 대수(아이디얼)이다. 모든 $U_k$가 아이디얼이면
     $$
     D \Big/ \bigoplus_{k=1}^{n} U_k \cong \bigoplus_{k=1}^{n} (L_k / U_k)
     $$
     이다.
   - (ii) 다음이 성립한다.
     $$
     \begin{aligned}
     &\Bigl[\bigoplus_{k=1}^{n} U_k, \bigoplus_{k=1}^{n} W_k\Bigr] \\
     &\quad = \bigoplus_{k=1}^{n} [U_k, W_k], \\
     &Z(D) = \bigoplus_{k=1}^{n} Z(L_k)
     \end{aligned}
     $$
4. (아이디얼의 직합) 리 대수 $L$이 아이디얼 $I_1, \dots, I_n$의 직합이라 하자.
   - (i) $j \ne k$이면 $[I_j, I_k] = \{0_L\}$이다.
   - (ii) $x, y \in L$의 $I_k$-성분을 $x_k$, $y_k$라 하면 $[x, y]$의 $I_k$-성분은 $[x_k, y_k]$이다. $y \in \bigoplus_{k=1}^{n} I_k$를 $\sum_{k=1}^{n} y_k$로 보내는 함수는 리 대수의 동형사상이다. 따라서 $L \cong \bigoplus_{k=1}^{n} I_k$이다.
   - (iii) $I_k$의 부분공간 $J$가 리 대수 $I_k$의 아이디얼인 것은 정확히 $L$의 아이디얼일 때이다.
   - (iv) $[L, L] = [I_1, I_1] + \cdots + [I_n, I_n]$이고 $Z(L) = Z(I_1) + \cdots + Z(I_n)$이다.
5. (두 아이디얼) 리 대수 $L$이 아이디얼 $I$, $J$의 직합이면 $L/I \cong J$이고 $J \subseteq C_L(I)$이다. 더하여 $Z(I) = \{0_L\}$이면 $J = C_L(I)$이다.
6. (판정) $M_1, \dots, M_n$이 $L$의 부분 리 대수의 열이고 벡터공간 $L$이 $M_1, \dots, M_n$의 내부 직합이라 하자. $j \ne k$인 모든 $j$, $k$에서 $[M_j, M_k] = \{0_L\}$이면, 모든 $M_k$는 $L$의 아이디얼이고 따라서 $L$은 아이디얼 $M_1, \dots, M_n$의 직합이다.
:::

:::english
Let $F$ be a field and let $n$ be an integer at least $0$. Lie algebras, Lie subalgebras, ideals, homomorphisms, isomorphisms and abelian are those of that entry, and in this entry $\cong$ means isomorphic as Lie algebras. The finite direct sum $\bigoplus_{k=1}^{n} L_k = L_1 \oplus \cdots \oplus L_n$ of vector spaces, the components $x_k$, the inclusions $\iota_k$ and the projections $\operatorname{pr}_k$ are those of the entry on finite direct sums of modules, and the internal direct sum of a sequence of subspaces and the $N_k$-components are those of the entry on internal direct sums of submodules. The bracket $[U, W]$ of subspaces, the center $Z(L)$ and the centralizer $C_L(S)$ are those of the entry on operations on ideals, centralizers and normalizers, and quotient Lie algebras are those of that entry.

**The direct sum of Lie algebras.** Let $L_1, \dots, L_n$ be a sequence of Lie algebras over $F$. For two elements $x$, $y$ of the vector space $\bigoplus_{k=1}^{n} L_k$, define $[x, y]$ to be the element with
$$
[x, y]_k = [x_k, y_k]
$$
for every $k$. The space $\bigoplus_{k=1}^{n} L_k$ with this bracket is called the **direct sum of the Lie algebras** $L_1, \dots, L_n$. That it is a Lie algebra is (1).

**The direct sum of ideals.** Let $L$ be a Lie algebra over $F$ and let $I_1, \dots, I_n$ be a sequence of ideals of $L$. When the vector space $L$ is the internal direct sum of the subspaces $I_1, \dots, I_n$, we say that the Lie algebra $L$ is the **direct sum of the ideals $I_1, \dots, I_n$**.

The following hold.

1. (Lie algebra)
   - (i) $\bigoplus_{k=1}^{n} L_k$ with this bracket is a Lie algebra over $F$. It is abelian exactly when every $L_k$ is abelian.
   - (ii) For $n = 0$ it is a Lie algebra with only one element. For $n = 1$, $\operatorname{pr}_1$ is an isomorphism of Lie algebras onto $L_1$.
   - (iii) If every $L_k$ is finite-dimensional, then so is the direct sum, and its dimension is $\sum_{k=1}^{n} \dim_F L_k$.
2. (Inclusions and projections) Let $D = \bigoplus_{k=1}^{n} L_k$.
   - (i) $\iota_k : L_k \to D$ is an injective Lie algebra homomorphism and $\operatorname{pr}_k : D \to L_k$ is a surjective Lie algebra homomorphism.
   - (ii) $D$ is the direct sum of the ideals $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_n$.
   - (iii) If $M$ is a Lie algebra over $F$ and $g_k : M \to L_k$ ($1 \le k \le n$) are Lie algebra homomorphisms, then there is exactly one Lie algebra homomorphism $g : M \to D$ with $\operatorname{pr}_k \circ g = g_k$ for every $k$.
3. (Computing componentwise) For every $k$ let $U_k$, $W_k$ be subspaces of $L_k$. We regard $\bigoplus_{k=1}^{n} U_k$ as the subspace of $D$ consisting of all $x \in D$ with $x_k \in U_k$ for every $k$.
   - (i) If every $U_k$ is a Lie subalgebra (an ideal) of $L_k$, then $\bigoplus_{k=1}^{n} U_k$ is a Lie subalgebra (an ideal) of $D$. If every $U_k$ is an ideal, then
     $$
     D \Big/ \bigoplus_{k=1}^{n} U_k \cong \bigoplus_{k=1}^{n} (L_k / U_k).
     $$
   - (ii) The following hold.
     $$
     \begin{aligned}
     &\Bigl[\bigoplus_{k=1}^{n} U_k, \bigoplus_{k=1}^{n} W_k\Bigr] \\
     &\quad = \bigoplus_{k=1}^{n} [U_k, W_k], \\
     &Z(D) = \bigoplus_{k=1}^{n} Z(L_k)
     \end{aligned}
     $$
4. (Direct sums of ideals) Let the Lie algebra $L$ be the direct sum of the ideals $I_1, \dots, I_n$.
   - (i) If $j \ne k$ then $[I_j, I_k] = \{0_L\}$.
   - (ii) If $x_k$, $y_k$ are the $I_k$-components of $x, y \in L$, then the $I_k$-component of $[x, y]$ is $[x_k, y_k]$. The function sending $y \in \bigoplus_{k=1}^{n} I_k$ to $\sum_{k=1}^{n} y_k$ is an isomorphism of Lie algebras. Hence $L \cong \bigoplus_{k=1}^{n} I_k$.
   - (iii) A subspace $J$ of $I_k$ is an ideal of the Lie algebra $I_k$ exactly when it is an ideal of $L$.
   - (iv) $[L, L] = [I_1, I_1] + \cdots + [I_n, I_n]$ and $Z(L) = Z(I_1) + \cdots + Z(I_n)$.
5. (Two ideals) If the Lie algebra $L$ is the direct sum of the ideals $I$, $J$, then $L/I \cong J$ and $J \subseteq C_L(I)$. If in addition $Z(I) = \{0_L\}$, then $J = C_L(I)$.
6. (A criterion) Let $M_1, \dots, M_n$ be a sequence of Lie subalgebras of $L$ such that the vector space $L$ is the internal direct sum of $M_1, \dots, M_n$. If $[M_j, M_k] = \{0_L\}$ for all $j$, $k$ with $j \ne k$, then every $M_k$ is an ideal of $L$, and hence $L$ is the direct sum of the ideals $M_1, \dots, M_n$.
:::

## 직관

직합은 서로 간섭하지 않는 리 대수를 나란히 놓은 것입니다. 원소는 성분의 목록이고, 괄호는 칸마다 따로 계산합니다. 첫째 칸에만 값이 있는 원소와 둘째 칸에만 값이 있는 원소의 괄호는 어느 칸에서도 $0$입니다.

벽으로 나뉜 두 방에서 따로 진행되는 두 게임을 하나로 묶어 기록하는 것과 비슷합니다. 한 방에서 일어난 일은 다른 방의 판에 영향을 주지 않으므로, 전체를 이해하려면 방마다 따로 이해하면 됩니다. 비유가 맞는 곳은 거기까지입니다. 게임에서는 두 방이 처음부터 주어지지만, 리 대수에서는 하나로 보이는 $L$ 안에서 벽을 찾아내야 합니다.

(4)가 그 찾는 방법입니다. 벡터공간으로 나뉜 조각들이 모두 아이디얼이면 벽은 저절로 있습니다. $[I_j, I_k]$는 $I_j$에도 $I_k$에도 들어야 하는데, 두 조각이 함께 갖는 원소는 $0$뿐이기 때문입니다. 조각이 아이디얼이 아니라 부분 리 대수일 뿐이면 이 논법이 통하지 않고, 실제로 간섭이 생길 수 있습니다(아래 반례).

## 성질의 증명

:::proof
**쓰는 사실.** 체 위의 벡터공간의 부분가군은 부분공간이고 $F$-준동형은 선형사상이다([[submodule|부분가군]]의 (7), [[module-homomorphism|가군 준동형]]의 (6)). "직합의 (n)"은 [[direct-sum-of-modules|가군의 유한 직합]], "내부의 (n)"은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], "LA의 (n)"은 [[lie-algebra|리 대수]], "괄호의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], "정리의 (n)"은 [[homomorphism-theorems-for-lie-algebras|리 대수의 준동형 정리와 동형 정리]]의 (n)이다. 직합의 두 원소는 모든 성분이 같을 때 같고, 합과 스칼라배는 성분마다 계산한다(직합의 (1)).

**1의 증명.** (i) 쌍선형, $[x, x] = 0$, 야코비 항등식은 모두 등식이고, $k$번째 성분을 보면 $L_k$에서 성립하는 등식이다. 직합이 가환이라는 것은 모든 $x$, $y$와 $k$에서 $[x_k, y_k] = 0_{L_k}$라는 것이다. 모든 $L_k$가 가환이면 성립하고, 거꾸로 $a, b \in L_k$에서 $x = \iota_k(a)$, $y = \iota_k(b)$로 두면 $[a, b] = 0_{L_k}$를 얻는다. (ii) 직합의 (2)와, $\operatorname{pr}_1([x, y]) = [x_1, y_1]$에서 나온다. (iii) $n$에 대한 귀납법. $n = 0$이면 (ii)에 의해 차원이 $0$이다. 길이 $n + 1$인 열의 직합을 $D$라 하자. $\operatorname{pr}_{n+1} : D \to L_{n+1}$은 전사 선형사상이고, 그 핵은 $(n+1)$번째 성분이 영벡터인 원소 전체이다. 처음 $n$개의 성분만 남기는 함수는 이 핵에서 $\bigoplus_{k=1}^{n} L_k$로의 전단사 선형사상이다. 따라서 핵은 귀납 가정에 의해 유한차원이고 차원은 $\sum_{k=1}^{n} \dim_F L_k$이다. 핵의 기저와 $\iota_{n+1}$에 의한 $L_{n+1}$의 기저의 상을 이어 붙인 열은 $D$를 생성하므로($x$에서 $\iota_{n+1}(x_{n+1})$을 빼면 핵에 속한다) $D$는 유한차원이고, [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)에 의해 $\dim_F D = \sum_{k=1}^{n} \dim_F L_k + \dim_F L_{n+1}$이다.

**2의 증명.** (i) 단사, 전사, 선형은 직합의 (4)이다. $a, b \in L_k$이면 $[\iota_k(a), \iota_k(b)]$의 $k$번째 성분은 $[a, b]$이고 다른 성분은 $[0, 0] = 0$이므로 $\iota_k([a, b])$와 같다. $\operatorname{pr}_k$는 정의에서 나온다. (ii) 벡터공간 $D$는 $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_n$의 내부 직합이다(내부의 (6)). $x \in D$이고 $a \in L_k$이면 $[x, \iota_k(a)] = \iota_k([x_k, a])$이므로 $\operatorname{Ran} \iota_k$는 아이디얼이다. (iii) 직합의 (5)의 (ii)에 의해 이런 선형사상 $g$는 정확히 하나 있고 $g(y)_k = g_k(y)$이다. $g([y, z])_k = g_k([y, z]) = [g_k(y), g_k(z)]$이므로 $g$는 괄호를 보존한다.

**3의 증명.** $\bigoplus_{k=1}^{n} U_k$가 $D$의 부분공간이라는 것은 직합의 (7)이다. (i) $y_k \in U_k$이면, $x_k \in U_k$일 때(아이디얼이면 $x_k \in L_k$일 때) $[x_k, y_k] \in U_k$이다. 모든 $U_k$가 아이디얼이면, (2)의 (iii)을 준동형 $\pi_{U_k} \circ \operatorname{pr}_k : D \to L_k/U_k$에 써서 얻는 준동형 $D \to \bigoplus_{k=1}^{n} (L_k/U_k)$는 $k$번째 성분이 $x_k + U_k$인 원소를 값으로 한다. 이것은 전사이고 핵은 $\bigoplus_{k=1}^{n} U_k$이므로 정리의 (2)를 쓰면 된다.

(ii) $x \in \bigoplus_{k} U_k$, $y \in \bigoplus_{k} W_k$이면 $[x, y]_k = [x_k, y_k] \in [U_k, W_k]$이므로, 괄호의 (2)의 (i)에 의해 왼쪽은 오른쪽에 포함된다. 거꾸로 $z$가 오른쪽에 속하면 $z = \sum_{k=1}^{n} \iota_k(z_k)$이고(직합의 (4)), $z_k = \sum_{i} [u_i, w_i]$($u_i \in U_k$, $w_i \in W_k$)이면 $\iota_k(z_k) = \sum_{i} [\iota_k(u_i), \iota_k(w_i)]$는 왼쪽에 속한다. 왼쪽은 부분공간이므로 $z$도 속한다. $x \in Z(D)$라는 것은 모든 $y \in D$와 $k$에서 $[x_k, y_k] = 0$이라는 것이고, $y_k$는 $L_k$의 모든 원소가 될 수 있으므로 모든 $k$에서 $x_k \in Z(L_k)$라는 것과 같다.

**4의 증명.** (i) 괄호의 (2)의 (v)에 의해 $[I_j, I_k] \subseteq I_j \cap I_k$이다. $z \in I_j \cap I_k$이면, $j$번째 성분이 $z$이고 나머지가 $0_L$인 표현과 $k$번째 성분이 $z$이고 나머지가 $0_L$인 표현은 모두 합이 $z$이다. 내부 직합에서는 표현이 하나뿐이므로(내부의 (2)의 (i)) $z = 0_L$이다. (ii) $x = \sum_{j} x_j$, $y = \sum_{k} y_k$이면 쌍선형성과 (i)에 의해
$$
[x, y] = \sum_{j=1}^{n} \sum_{k=1}^{n} [x_j, y_k] = \sum_{k=1}^{n} [x_k, y_k]
$$
이고 $[x_k, y_k] \in I_k$이다. 그 함수는 내부 직합의 합 준동형이고 전단사 선형사상이며(내부의 (2)의 (iii)), 방금의 등식에 의해 괄호를 보존한다. (iii) $L$의 아이디얼이면 $I_k$의 원소와 괄호를 취해도 $J$에 머문다. 거꾸로 $J$가 $I_k$의 아이디얼이고 $x \in L$, $a \in J$이면, $a$의 $I_k$-성분은 $a$이고 다른 성분은 $0_L$이므로 (ii)에 의해 $[x, a] = [x_k, a] \in J$이다. (iv) (3)의 (ii)의 두 등식을 (ii)의 동형사상으로 옮긴다. 동형사상은 부분공간의 괄호와 중심을 옮기고(정리의 (5)의 (i), (v)), $\bigoplus_{k} U_k$($U_k \subseteq I_k$)를 $U_1 + \cdots + U_n$으로 보낸다.

**5의 증명.** 각 $y \in J$를 $y + I$로 보내는 함수 $J \to L/I$는 내부의 (5)에 의해 전단사 선형사상이고, $\pi_I$를 제한한 것이므로 괄호를 보존한다. (4)의 (i)에 의해 $[J, I] = \{0_L\}$이므로 $J \subseteq C_L(I)$이다. $Z(I) = \{0_L\}$이고 $x = a + b \in C_L(I)$, $a \in I$, $b \in J$라 하자. $c \in I$이면 $0_L = [x, c] = [a, c] + [b, c] = [a, c]$이므로 $a \in Z(I) = \{0_L\}$이고 $x = b \in J$이다.

**6의 증명.** $x \in L$의 $M_j$-성분을 $x_j$라 하고 $a \in M_k$라 하면, 가정에 의해 $[x, a] = \sum_{j} [x_j, a] = [x_k, a]$이고 $M_k$는 부분 리 대수이므로 $[x, a] \in M_k$이다.
:::

## 예시와 반례

:::example[𝔤𝔩₂(ℂ) 를 대각합과 나머지로 나누기]
$\mathfrak{gl}_2(\mathbb{C})$의 모든 행렬 $A$는 $c = \frac{\operatorname{tr} A}{2}$로 두면 $A = (A - cI_2) + cI_2$로 쓸 수 있고, $A - cI_2$의 대각합은 $0$입니다. $cI_2$의 대각합은 $2c$이므로 $\mathfrak{sl}_2(\mathbb{C})$와 $\operatorname{span}_{\mathbb{C}}(I_2)$는 $O$만 함께 갖습니다. 둘은 모두 아이디얼입니다. 따라서 리 대수 $\mathfrak{gl}_2(\mathbb{C})$는 아이디얼 $\mathfrak{sl}_2(\mathbb{C})$와 $\operatorname{span}_{\mathbb{C}}(I_2)$의 직합이고, (4)에 의해

$$
\mathfrak{gl}_2(\mathbb{C}) \cong \mathfrak{sl}_2(\mathbb{C}) \oplus \mathbb{C}
$$

입니다. 오른쪽의 $\mathbb{C}$는 괄호가 $0$인 $1$차원 리 대수입니다.
:::

:::example[블록 대각행렬]
$4 \times 4$ 행렬 가운데 왼쪽 위 $2 \times 2$ 블록 $A$와 오른쪽 아래 $2 \times 2$ 블록 $B$ 말고는 모두 $0$인 것을 $(A \mid B)$로 써 봅시다. 블록끼리 곱하면 $(A \mid B)(A' \mid B') = (AA' \mid BB')$이므로 괄호는 $([A, A'] \mid [B, B'])$입니다. 이런 행렬 전체는 $\mathfrak{gl}_4(F)$의 부분 리 대수이고 $\mathfrak{gl}_2(F) \oplus \mathfrak{gl}_2(F)$와 동형입니다.
:::

:::counterexample[아이디얼 하나와 부분 리 대수 하나로 나뉜 리 대수]
둘째 줄이 $0$인 $2 \times 2$ 행렬 전체를 $L$이라 하고, $E_{i,j}$를 $(i, j)$ 성분만 $1$이고 나머지가 $0$인 [[matrix-over-a-ring|행렬]]이라 합시다. $L = \operatorname{span}_F(E_{1,1}, E_{1,2})$이고 $[E_{1,1}, E_{1,2}] = E_{1,2}$입니다. 벡터공간 $L$은 $M = \operatorname{span}_F(E_{1,1})$과 $I = \operatorname{span}_F(E_{1,2})$의 내부 직합이고 $I$는 아이디얼입니다. 그러나 $M$은 아이디얼이 아니고 $[M, I] = I$는 $\{O\}$가 아닙니다. $M$과 $I$는 모두 가환이지만 $L$은 가환이 아니므로, $L$은 직합 $M \oplus I$와 리 대수로서 동형이 아닙니다.
:::

:::counterexample[두 인자의 부분공간으로 나뉘지 않는 아이디얼]
$L = F \oplus F$를 가환 리 대수로 봅시다. $(1, 1)$이 생성하는 부분공간은 $L$의 아이디얼이지만, $U_1 \oplus U_2$ 꼴이 아닙니다. $(1, 1)$을 포함하는 그런 꼴은 $L$ 전체뿐이기 때문입니다. (3)의 (i)은 성분마다의 아이디얼로 전체의 아이디얼을 만들지만, 전체의 아이디얼이 모두 그렇게 생기는 것은 아닙니다.
:::

## 확인 질문

:::check[$L$이 아이디얼 $I$, $J$의 직합이면 $L/(I + J)$는 무엇인가?]
$I + J = L$이므로 $L/L$, 곧 원소가 하나뿐인 리 대수입니다. $L/I \cong J$, $L/J \cong I$와 구별하세요.
:::

:::check[(4)의 (iii)에서 $L$이 $I_k$를 인자로 하는 직합이라는 가정을 빼고, $J$가 아이디얼 $I$의 아이디얼이라고만 하면 $J$는 $L$의 아이디얼인가?]
아닐 수 있습니다. 위삼각행렬로 된 리 대수
$$
\Bigl\{\begin{pmatrix} a & 0 & b \\ 0 & 0 & c \\ 0 & 0 & 0 \end{pmatrix}\Bigr\}
$$
에서 $a = 0$인 행렬 전체 $I$는 $2$차원 가환 아이디얼입니다. $(i, j)$ 성분만 $1$인 행렬을 $E_{i,j}$로 쓰면, $I$는 가환이므로 $J = \operatorname{span}_F(E_{1,3} + E_{2,3})$은 $I$의 아이디얼입니다. 그러나 $[E_{1,1}, E_{1,3} + E_{2,3}] = E_{1,3}$은 $J$에 속하지 않습니다.
:::
