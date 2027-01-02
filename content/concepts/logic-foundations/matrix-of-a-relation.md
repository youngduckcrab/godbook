---
title: 관계를 나타내는 행렬
title_en: Matrix of a Relation
aliases: [관계의 행렬, 관계 행렬, 불 행렬, 불 곱, relation matrix, Boolean matrix, logical matrix, Boolean product]
kind: definition
field: logic-foundations
msc: ["03E20", "15B34"]
level: undergrad
summary: 유한집합 사이의 관계를 0과 1로 채운 표로 적는다. 관계의 합집합, 교집합, 역관계, 합성은 표의 계산이 되고, 합성은 1 + 1을 1로 세는 곱셈에 해당한다.
requires: [set, subset, set-operations, cartesian-product, relation, properties-of-relations, function, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, number-of-functions, double-counting, prime-power-divisors, composition-of-relations, powers-of-a-relation]
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "6.4절 Matrices of Relations, 정의 Relation Matrix, S64.xml:5, 정의 Boolean Arithmetic, S64.xml:59, 예 Composition by Multiplication, S64.xml:71, 정리 Composition is Matrix Multiplication, S64.xml:104, 연습 1, S64.xml:219, 연습 3, S64.xml:356, 연습 5, S64.xml:451, 연습 6, S64.xml:456, 연습 9, S64.xml:625"
    checked: original
    note: "출처는 원소에 번호를 매긴 유한집합 A = {a₁, …, a_m}, B = {b₁, …, b_n} 사이의 관계의 행렬을 정한다. 이 항목은 번호 자체를 원소로 하는 {1, …, m}, {1, …, n}에서 정하고, 번호 매기기는 참고 블록에 둔다. 출처의 합성 정리에는 증명이 적혀 있지 않아 여기서 증명했다. 출처는 먼저 하는 관계를 왼쪽에 써서 R₁R₂ 가 r₁r₂ 의 행렬이고, 이 사이트는 합성의 순서가 반대여서 (4)에서 순서가 뒤집힌다. 출처의 불 덧셈과 불 곱셈은 이 항목의 ∨ 와 ∧ 이고, 행렬의 곱은 이 항목의 ⋆ 이다. 출처는 불 산술을 쓴다고 밝히고 행렬의 곱을 그냥 이어 쓴다. 성분마다의 ≤ 는 연습 9 에서 정하고, 추이성을 행렬의 제곱으로 확인하는 것은 연습 6 의 풀이에 있다. 예시 '합성을 표로 계산하기'는 6.4절 연습 1 과 같은 발상이다(관계와 집합은 다르다). 예 Composition by Multiplication 의 행렬 S 는 연습 3 의 답이 {1, 2, 3, 4} 위의 < 로 읽는 것이고, 예시 '표로 추이성 확인하기'는 원소가 셋인 집합의 < 를 다룬다. 그 예는 RS 와 SR 을 모두 계산해 적는데, 반례 '곱하는 순서를 바꾼 경우'와 같은 발상이다. 연습 5 는 원소가 셋인 집합에서 반사적이고 대칭적인 관계의 수를 행렬의 칸으로 센다. 반사적인 관계의 수를 묻는 확인 질문과 같은 발상이다."
  - ref: erickson-algorithms
    loc: "9장 All-Pairs Shortest Paths, Exercises, 9번, p.323"
    checked: original
    note: "n × n 불 행렬의 boolean product 또는 and-or product 를 A[i, k] ∧ B[k, j] 를 모든 k 에 걸쳐 ∨ 로 모은 것으로 정한다. 이 항목의 불 곱 ⋆ 과 같다. 문제는 이 곱을 다른 행렬의 곱으로 바꾸어 계산하는 알고리즘을 묻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m$, $n$, $l$은 자연수이고 $\{1, \dots, n\}$은 [[finite-set|유한집합과 원소의 개수]]의 것이다. 관계의 합성은 [[composition-of-relations|관계의 합성]]의 것이고, 거듭제곱 $R^k$는 [[powers-of-a-relation|관계의 거듭제곱과 길]]의 것이다.

**관계의 행렬.** 이 항목에서 $m \times n$ **0-1 행렬**은 [[function|함수]] $M : \{1, \dots, m\} \times \{1, \dots, n\} \to \{0, 1\}$이다. $(i, j)$에서의 값 $M(i, j)$를 $i$행 $j$열의 성분이라 하고, 행이 $m$개, 열이 $n$개인 표로 적는다. $R \subseteq \{1, \dots, m\} \times \{1, \dots, n\}$일 때 $R$의 **행렬** $M_R$은 $i R j$이면 $M_R(i, j) = 1$, 아니면 $M_R(i, j) = 0$인 $m \times n$ 0-1 행렬이다.

**0과 1의 계산.** $a, b \in \{0, 1\}$일 때 $a \lor b$는 $a$, $b$ 가운데 적어도 하나가 $1$이면 $1$이고 둘 다 $0$이면 $0$이다. $a \land b$는 둘 다 $1$이면 $1$이고 아니면 $0$이다. 크기가 같은 0-1 행렬 $M$, $N$에 대하여 $M \lor N$과 $M \land N$은 성분마다 이 계산을 한 행렬이고, $M \le N$은 모든 성분에서 $M(i, j) \le N(i, j)$라는 뜻이다. $M^{T}$는 $M$의 행과 열을 바꾼 행렬, 곧 $M^{T}(j, i) = M(i, j)$인 $n \times m$ 0-1 행렬이다.

**불 곱.** $M$이 $l \times m$, $N$이 $m \times n$ 0-1 행렬일 때 **불 곱**(Boolean product) $M \star N$은 다음과 같은 $l \times n$ 0-1 행렬이다: $(M \star N)(i, k) = 1$인 것은 정확히 $M(i, j) = 1$이고 $N(j, k) = 1$인 $j \in \{1, \dots, m\}$이 있을 때이다.

다음이 성립한다. 같은 식에 나오는 행렬은 그 연산을 할 수 있는 크기이다.

1. (관계와 행렬은 하나씩 짝지어진다) 관계 $R \subseteq \{1, \dots, m\} \times \{1, \dots, n\}$에 $M_R$을 대응시키면 이런 관계 전체의 집합에서 $m \times n$ 0-1 행렬 전체의 집합으로의 전단사이다. 이런 관계는 $2^{mn}$개 있다.
2. (집합 연산) $M_{R \cup S} = M_R \lor M_S$, $M_{R \cap S} = M_R \land M_S$이고, $R \subseteq S$인 것은 정확히 $M_R \le M_S$일 때이다.
3. (역관계) $M_{R^{-1}} = (M_R)^{T}$이다.
4. (합성) $R \subseteq \{1, \dots, l\} \times \{1, \dots, m\}$이고 $S \subseteq \{1, \dots, m\} \times \{1, \dots, n\}$이면 $M_{S \circ R} = M_R \star M_S$이다. 먼저 하는 $R$이 불 곱에서는 왼쪽에 온다.
5. (거듭제곱) $R$이 $\{1, \dots, n\}$ 위의 관계이고 $k \ge 0$이 정수이면 $M_{R^{k+1}} = M_{R^k} \star M_R = M_R \star M_{R^k}$이다.
6. (세 성질) $R$이 $\{1, \dots, n\}$ 위의 관계이고 $M = M_R$이라 하자. $R$이 반사적인 것은 정확히 모든 $i$에서 $M(i, i) = 1$일 때, 대칭적인 것은 정확히 $M^{T} = M$일 때, 추이적인 것은 정확히 $M \star M \le M$일 때이다.
:::

:::english
Let $m$, $n$, $l$ be natural numbers, with $\{1, \dots, n\}$ as in the entry on finite sets. Composition of relations and the powers $R^k$ are as defined earlier.

**The matrix of a relation.** In this entry an $m \times n$ **0-1 matrix** is a function $M : \{1, \dots, m\} \times \{1, \dots, n\} \to \{0, 1\}$. Its value $M(i, j)$ at $(i, j)$ is called the entry in row $i$ and column $j$, and $M$ is written as a table with $m$ rows and $n$ columns. If $R \subseteq \{1, \dots, m\} \times \{1, \dots, n\}$, the **matrix** $M_R$ of $R$ is the $m \times n$ 0-1 matrix with $M_R(i, j) = 1$ if $i R j$, and $M_R(i, j) = 0$ otherwise.

**Arithmetic of 0 and 1.** For $a, b \in \{0, 1\}$, $a \lor b$ is $1$ if at least one of $a$, $b$ is $1$, and $0$ if both are $0$; $a \land b$ is $1$ if both are $1$, and $0$ otherwise. For 0-1 matrices $M$, $N$ of the same size, $M \lor N$ and $M \land N$ are obtained by doing this in every entry, and $M \le N$ means that $M(i, j) \le N(i, j)$ in every entry. $M^{T}$ is $M$ with rows and columns exchanged, that is, the $n \times m$ 0-1 matrix with $M^{T}(j, i) = M(i, j)$.

**Boolean product.** If $M$ is an $l \times m$ and $N$ an $m \times n$ 0-1 matrix, their **Boolean product** $M \star N$ is the following $l \times n$ 0-1 matrix: $(M \star N)(i, k) = 1$ exactly when there is $j \in \{1, \dots, m\}$ with $M(i, j) = 1$ and $N(j, k) = 1$.

The following hold. Matrices occurring in one formula have sizes for which the operation makes sense.

1. (Relations correspond to matrices) Assigning $M_R$ to a relation $R \subseteq \{1, \dots, m\} \times \{1, \dots, n\}$ is a bijection from the set of all such relations to the set of all $m \times n$ 0-1 matrices. There are $2^{mn}$ such relations.
2. (Set operations) $M_{R \cup S} = M_R \lor M_S$ and $M_{R \cap S} = M_R \land M_S$, and $R \subseteq S$ exactly when $M_R \le M_S$.
3. (Inverse) $M_{R^{-1}} = (M_R)^{T}$.
4. (Composition) If $R \subseteq \{1, \dots, l\} \times \{1, \dots, m\}$ and $S \subseteq \{1, \dots, m\} \times \{1, \dots, n\}$, then $M_{S \circ R} = M_R \star M_S$. The relation $R$, which comes first, is on the left in the Boolean product.
5. (Powers) If $R$ is a relation on $\{1, \dots, n\}$ and $k \ge 0$ is an integer, then $M_{R^{k+1}} = M_{R^k} \star M_R = M_R \star M_{R^k}$.
6. (The three properties) Let $R$ be a relation on $\{1, \dots, n\}$ and $M = M_R$. Then $R$ is reflexive exactly when $M(i, i) = 1$ for all $i$, symmetric exactly when $M^{T} = M$, and transitive exactly when $M \star M \le M$.
:::

## 직관

순서쌍을 줄줄이 적은 관계는 눈에 잘 들어오지 않습니다. 행에 출발하는 원소, 열에 도착하는 원소를 놓고 관계있는 칸에 $1$을 적으면 한눈에 보입니다. 대각선이 모두 $1$이면 반사적이고, 대각선을 축으로 접었을 때 겹치면 대칭적입니다.

추이성은 표만 보아서는 잘 보이지 않습니다. 대신 계산으로 확인할 수 있습니다. $i$에서 $k$로 두 걸음에 갈 수 있는지를 알려면 첫 표의 $i$행과 둘째 표의 $k$열을 나란히 훑어 같은 자리에 $1$이 함께 있는 곳을 찾습니다. 이것은 [[matrix-product|행렬의 곱]]을 셈할 때와 같은 손놀림입니다. 다른 점은 하나입니다. 보통의 곱은 가운데 원소가 몇 개인지를 세지만, 불 곱은 있는지 없는지만 봅니다. $1 \lor 1 = 1$이기 때문입니다.

순서에 주의하세요. 합성 $S \circ R$은 오른쪽부터 읽고, 행렬의 곱 $M_R \star M_S$는 왼쪽에서 오른쪽으로 읽습니다.

:::remark[(1)–(3)의 증명]
**(1)** $X = \{1, \dots, m\} \times \{1, \dots, n\}$이라 하자. $M_R$은 $(i, j) \in R$이면 값이 $1$이고 $(i, j) \in X - R$이면 값이 $0$인 함수이므로, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (i)에 의해 $R$에 $M_R$을 대응시키는 것은 전단사이다. [[finite-set|유한집합과 원소의 개수]]의 (F2)와 [[double-counting|두 가지로 세기]]의 (4)에 의해 $|X| = mn$이므로, 같은 (5)의 (ii)에 의해 $X$의 부분집합은 $2^{mn}$개이다. $mn \ge 1$이므로 이 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 정수의 거듭제곱이다.

**(2)** $M_{R \cup S}(i, j) = 1$인 것은 $i R j$이거나 $i S j$인 것, 곧 $M_R(i, j)$와 $M_S(i, j)$ 가운데 적어도 하나가 $1$인 것이다. 이것은 $(M_R \lor M_S)(i, j) = 1$과 같다. $M_{R \cap S}(i, j) = 1$인 것은 둘 다 $1$인 것, 곧 $(M_R \land M_S)(i, j) = 1$과 같다. 성분이 $0$과 $1$뿐이므로 $M_R \le M_S$가 아닌 것은 $M_R(i, j) = 1$이고 $M_S(i, j) = 0$인 $(i, j)$가 있다는 것, 곧 $R$의 원소이면서 $S$의 원소가 아닌 $(i, j)$가 있다는 것이다. 그러므로 $M_R \le M_S$는 $R \subseteq S$와 같다.

**(3)** $M_{R^{-1}}(j, i) = 1$인 것은 $(j, i) \in R^{-1}$, 곧 $(i, j) \in R$인 것이고, 이것은 $M_R(i, j) = 1$, 곧 $(M_R)^{T}(j, i) = 1$과 같다.
:::

:::remark[(4)–(6)의 증명]
**(4)** $M_{S \circ R}(i, k) = 1$인 것은 $i R j$이고 $j S k$인 $j \in \{1, \dots, m\}$이 있다는 것, 곧 $M_R(i, j) = 1$이고 $M_S(j, k) = 1$인 $j$가 있다는 것이다. 이것이 $(M_R \star M_S)(i, k) = 1$의 뜻이다.

**(5)** $R^{k+1} = R \circ R^k$이므로 (4)에 의해 $M_{R^{k+1}} = M_{R^k} \star M_R$이다. [[powers-of-a-relation|관계의 거듭제곱과 길]]의 (2)에 의해 $R^{k+1} = R^k \circ R$이기도 하므로 $M_{R^{k+1}} = M_R \star M_{R^k}$이다.

**(6)** 반사적인 경우는 정의 그대로이다. [[composition-of-relations|관계의 합성]]의 (7)의 (ii)에 의해 대칭적인 것은 $R^{-1} = R$과 같고, (3)과 (1)에 의해 이것은 $M^{T} = M$과 같다. 같은 (7)의 (iii)에 의해 추이적인 것은 $R \circ R \subseteq R$과 같고, (4)와 (2)에 의해 이것은 $M \star M \le M$과 같다.
:::

:::remark[원소에 번호를 매기기]
원소가 수가 아닌 유한집합에서도 쓸 수 있다. $A$의 원소를 $a_1, \dots, a_m$, $B$의 원소를 $b_1, \dots, b_n$으로 겹치지 않게 늘어놓고, $R \subseteq A \times B$를 관계 $\{(i, j) : a_i R b_j\}$의 행렬로 적는다. 늘어놓는 순서를 바꾸면 행과 열의 순서가 바뀐 표가 나오므로, 표를 적을 때는 순서를 함께 밝힌다.
:::

## 예시와 반례

:::example[합성을 표로 계산하기]
$R \subseteq \{1, 2, 3\} \times \{1, 2\}$와 $S \subseteq \{1, 2\} \times \{1, 2, 3\}$이
$$
\begin{aligned}
R &= \{(1, 1), (1, 2), (3, 2)\}, \\
S &= \{(1, 1), (2, 1), (2, 3)\}
\end{aligned}
$$
이면 행렬과 불 곱은 다음과 같습니다.
$$
\begin{aligned}
&\begin{pmatrix} 1 & 1 \\ 0 & 0 \\ 0 & 1 \end{pmatrix}
\star
\begin{pmatrix} 1 & 0 & 0 \\ 1 & 0 & 1 \end{pmatrix} \\
&\quad = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 0 & 0 \\ 1 & 0 & 1 \end{pmatrix}
\end{aligned}
$$
$1$행 $1$열을 봅시다. 첫 행렬의 $1$행은 $1, 1$이고 둘째 행렬의 $1$열도 $1, 1$이어서 겹치는 자리가 둘입니다. 보통의 행렬 곱이라면 $2$이지만 불 곱에서는 $1$입니다. 결과를 읽으면 $S \circ R = \{(1, 1), (1, 3), (3, 1), (3, 3)\}$입니다.
:::

:::example[표로 추이성 확인하기]
$\{1, 2, 3\}$ 위의 $R = \{(1, 2), (1, 3), (2, 3)\}$, 곧 $<$의 행렬은
$$
\begin{aligned}
M &= \begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}, \\
M \star M &= \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. $M \star M$의 하나뿐인 $1$은 $1$행 $3$열에 있고 $M$의 그 칸도 $1$이므로 $M \star M \le M$입니다. 따라서 $R$은 추이적입니다.
:::

:::counterexample[곱하는 순서를 바꾼 경우]
$\{1, 2\}$ 위의 $R = \{(1, 2)\}$와 $S = \{(2, 2)\}$에서 $1 R 2 S 2$이므로 $S \circ R = \{(1, 2)\}$입니다. 행렬은
$$
M_R = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix},
\qquad
M_S = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}
$$
입니다. $M_R \star M_S = M_R$이어서 (4)와 맞습니다. 합성과 같은 순서로 적은 $M_S \star M_R$은 모든 성분이 $0$입니다. $M_S$에서 $1$인 칸은 $2$행 $2$열뿐인데 $M_R$의 $2$행에는 $1$이 없기 때문입니다.
:::

## 확인 질문

:::check[원소가 $2$개인 집합 $\{1, 2\}$ 위의 관계는 모두 몇 개이고, 그 가운데 반사적인 것은 몇 개인가?]
(1)에 의해 $2^{2 \cdot 2} = 16$개입니다. 반사적이려면 (6)에 의해 대각선의 두 칸이 모두 $1$이어야 하고, 나머지 두 칸 $(1, 2)$와 $(2, 1)$은 마음대로 정할 수 있습니다. 두 칸을 채우는 방법은 $00$, $01$, $10$, $11$의 $4$가지이므로 반사적인 관계는 $4$개입니다.
:::

:::check[$M = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$이 $\{1, 2\}$ 위의 관계 $R$의 행렬일 때, $R$은 반사적, 대칭적, 추이적인가?]
대각선에 $0$이 있으므로 반사적이 아닙니다. 행과 열을 바꾸어도 같으므로 대칭적입니다. $2$행은 $1, 0$이고 $2$열도 $1, 0$이므로 $(M \star M)(2, 2) = 1$인데 $M(2, 2) = 0$입니다. $M \star M \le M$이 아니므로 추이적이 아닙니다.
:::
