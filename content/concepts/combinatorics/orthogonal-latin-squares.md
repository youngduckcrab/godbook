---
title: 직교하는 라틴 방진과 직교 배열
title_en: Orthogonal Latin Squares and Orthogonal Arrays
aliases: [직교하는 라틴 방진, 서로 직교하는 라틴 방진, 직교 배열, 라틴 방진의 횡단, 그레코라틴 방진, orthogonal Latin squares, mutually orthogonal Latin squares, MOLS, orthogonal array, transversal of a Latin square]
kind: definition
field: combinatorics
msc: ["05B15"]
level: undergrad
summary: 위수가 같은 두 라틴 방진을 겹쳐 적었을 때 기호의 순서쌍이 모두 꼭 한 번씩 나오면 두 방진이 직교한다고 한다. 서로 직교하는 라틴 방진 s개는 좌표가 s + 2개이고 어느 두 좌표의 값을 정해도 원소가 꼭 하나인 직교 배열과 같은 것이고, 직교하는 방진이 있는 것은 칸을 횡단으로 나눌 수 있는 것과 같다.
requires: [set, subset, cartesian-product, function, function-composition, inverse-function, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, recursion-theorem, mathematical-induction, finite-set, number-of-elements-is-unique, image-of-finite-set, number-of-functions, sum-over-a-finite-set, latin-square]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.3 Latin Squares, Definition 4.3.8 p.79, Example 4.3.10 p.80, Exercises 4.3 의 5 p.82"
    checked: original
    note: "Definition 4.3.8 은 두 라틴 방진 A, B 를 겹쳐 순서쌍을 적은 표가 n² 개의 순서쌍을 모두 가지면 직교한다고 정한다. 이 항목의 정의와 같은 조건이고((1)), 이 항목은 두 방진의 기호의 집합이 달라도 되게 쓴다. Example 4.3.10 은 위수 3 인 i + j 와 2i + j 의 표를 겹친 것이고, 예시 '위수 3의 배열'의 두 방진과 기호의 이름만 다르다. 연습문제 5 는 위수 2 인 직교하는 두 방진이 없음을 보이는 문제이고, 반례 '위수 2의 두 방진'의 내용이다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.1절의 MDS 부호의 정의와 Proposition 17.1 p.172; Proposition 17.2 p.173; 17.3절 p.175; Proposition 17.4 의 증명의 첫 문장 p.176; 17.5절의 첫 두 문단 p.183"
    checked: original
    note: "출처의 MDS 부호는 정한 개수의 좌표를 어떻게 고르고 그 값을 어떻게 정해도 원소가 꼭 하나인 집합이고, 이 항목의 직교 배열은 정하는 좌표가 둘인 경우이다. p.175 는 그런 집합을 앞의 좌표로 나머지 좌표를 나타낸 연립방정식의 해집합으로 적고 그 함수들이 직교한다고 부른다. (2)의 내용이다. Proposition 17.1 의 (b)는 개수로 하는 판정이고 (3)의 (ii)에 해당한다. Proposition 17.2 의 (b)는 좌표를 지운 것도 MDS 부호라는 것을 담고 있고 (3)의 (iii)에 해당한다. p.175 는 직교하는 함수들의 일부도 직교한다는 것((4)의 끝부분)과, 두 라틴 방진의 순서쌍이 모두 다르면 직교한다는 정의((1)의 (i))를 적는다. p.176 은 기호의 이름을 바꾸어도 직교한다는 것을 증명 없이 적는다. p.183 은 직교하는 라틴 방진이 있는 것이 횡단으로 나누어지는 것과 같다고 적는다. (6)이다."
  - ref: afp-design-theory
    loc: "Latin_Square.thy:11–25 의 설명; latin_square, Latin_Square.thy:90–93"
    checked: original
    note: "라틴 방진을 좌표가 셋인 직교 배열로 보고, 그 배열의 어느 두 줄에도 모든 짝이 한 번씩 나온다는 것으로 라틴 방진을 정한다. (2)에서 s = 1 인 경우이다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "부록 A, Definition A.0.5, Example A.0.3 p.A-6"
    checked: original
    note: "Definition A.0.5 는 두 배열의 순서쌍의 목록에 모든 짝이 한 번씩 나오면 직교한다고 하고, 두 개씩 직교하는 라틴 방진의 모임을 정한다. 이 항목의 정의와 같다. Example A.0.3 의 위수 3 인 두 방진은 예시 '위수 3의 배열'의 x − y 와 x + y 의 표에서 기호에 1 을 더한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라틴 방진과 행, 열, 기호, 칸은 [[latin-square|라틴 방진]]의 것이다. $n$은 자연수이고, "원소를 $n$개 갖는다"는 [[finite-set]]의 것이다.

**직교하는 라틴 방진.** $X$, $Y$, $S$, $S'$이 원소를 $n$개씩 갖는 집합이고 $L : X \times Y \to S$와 $M : X \times Y \to S'$이 위수 $n$인 라틴 방진이라 하자. $L$과 $M$이 **직교한다**(orthogonal)는 것은 정확히 $(x, y)$를 $(L(x, y), M(x, y))$로 보내는 함수 $X \times Y \to S \times S'$이 전단사일 때이다.

$s \ge 0$이 정수이고 $X$, $Y$, $S_1, \dots, S_s$가 원소를 $n$개씩 갖는 집합이며 $1 \le k \le s$마다 $L_k : X \times Y \to S_k$가 라틴 방진이라 하자. $L_1, \dots, L_s$가 **서로 직교하는 라틴 방진**(mutually orthogonal Latin squares)인 것은 정확히 $1 \le k < l \le s$인 모든 정수 $k$, $l$에서 $L_k$와 $L_l$이 직교할 때이다. $s = 1$이면 라틴 방진 하나이고 더 요구하는 것이 없으며, $s = 0$이면 방진이 하나도 없는 경우이다.

**직교 배열.** $r \ge 2$가 정수이고 $X_1, \dots, X_r$이 원소를 $n$개씩 갖는 집합이라 하자. 모든 $i$에서 $a_i \in X_i$인 길이 $r$인 열([[number-of-functions|함수의 개수]]) $(a_1, \dots, a_r)$ 전체의 집합의 부분집합 $\mathcal{A}$가 **좌표가 $r$개이고 위수가 $n$인 직교 배열**(orthogonal array)인 것은 정확히, $1 \le i < j \le r$인 모든 정수 $i$, $j$에서 $(a_1, \dots, a_r)$를 $(a_i, a_j)$로 보내는 함수 $\mathcal{A} \to X_i \times X_j$가 전단사일 때이다. $X_i$를 $\mathcal{A}$의 $i$번째 **기호의 집합**이라 한다. $X_1 = \cdots = X_r = X$이면 **$X$ 위의 직교 배열**이라 한다. 여기서 "길이 $r$인 열"은 원소를 차례로 늘어놓은 것이고 방진의 열과 다른 말이다.

다음이 성립한다.

1. (직교의 판정) $L : X \times Y \to S$와 $M : X \times Y \to S'$이 위수 $n$인 라틴 방진이라 하자.
   - (i) 다음 세 조건은 서로 같다. $L$과 $M$이 직교한다. 두 칸 $(x, y)$, $(x', y')$에서 $L(x, y) = L(x', y')$이고 $M(x, y) = M(x', y')$이면 $(x, y) = (x', y')$이다. 모든 $s \in S$와 $s' \in S'$에 대하여 $L(x, y) = s$이고 $M(x, y) = s'$인 칸 $(x, y)$가 있다.
   - (ii) $L$과 $M$이 직교하면 $M$과 $L$도 직교한다.
   - (iii) $n = 1$이면 $L$과 $M$은 직교한다. $n \ge 2$이면 $L$은 자기 자신과 직교하지 않는다.
2. (방진과 배열) $s \ge 0$이 정수이고 $X$, $Y$, $S_1, \dots, S_s$가 원소를 $n$개씩 갖는 집합이라 하자.
   - (i) $L_k : X \times Y \to S_k$($1 \le k \le s$)가 서로 직교하는 라틴 방진이면, 모든 칸 $(x, y)$에 대한 길이 $s + 2$인 열
     $$
     (x, y, L_1(x, y), \dots, L_s(x, y))
     $$
     전체의 집합은 기호의 집합이 차례로 $X$, $Y$, $S_1, \dots, S_s$이고 위수가 $n$인 직교 배열이다.
   - (ii) 거꾸로 기호의 집합이 차례로 $X$, $Y$, $S_1, \dots, S_s$인 직교 배열은 모두 (i)의 꼴이고, 그런 $L_1, \dots, L_s$는 하나씩으로 정해진다.
3. (배열의 성질) $\mathcal{A}$가 기호의 집합이 $X_1, \dots, X_r$이고 위수가 $n$인 직교 배열이라 하자($r \ge 2$).
   - (i) $\mathcal{A}$는 원소를 $n^2$개 갖는다. $1 \le i, j \le r$이고 $i \ne j$이면, 모든 $a \in X_i$와 $b \in X_j$에 대하여 $i$번째 항이 $a$이고 $j$번째 항이 $b$인 $\mathcal{A}$의 원소가 정확히 하나 있다. 따라서 $\mathcal{A}$의 두 원소가 서로 다른 두 좌표에서 같으면 두 원소는 같다.
   - (ii) (개수로 하는 판정) $a_i \in X_i$인 열의 유한집합 $\mathcal{B}$가, $|\mathcal{B}| \le n^2$이고 정의의 함수 $\mathcal{B} \to X_i \times X_j$가 $i < j$마다 전사이거나, $|\mathcal{B}| \ge n^2$이고 그 함수가 $i < j$마다 단사이면, $\mathcal{B}$는 직교 배열이다.
   - (iii) (좌표 고르기) $r' \ge 2$가 정수이고 $\sigma : \{1, \dots, r'\} \to \{1, \dots, r\}$이 단사이면, $\mathcal{A}$의 원소마다 $(a_{\sigma(1)}, \dots, a_{\sigma(r')})$을 모은 집합은 기호의 집합이 $X_{\sigma(1)}, \dots, X_{\sigma(r')}$이고 위수가 $n$인 직교 배열이다. 곧 좌표의 순서를 바꾸거나 두 개 이상을 남기고 좌표를 지워도 직교 배열이다.
   - (iv) (이름 바꾸기) $1 \le i \le r$마다 $\varphi_i : X_i \to X_i'$이 전단사이면, $\mathcal{A}$의 원소마다 $(\varphi_1(a_1), \dots, \varphi_r(a_r))$을 모은 집합은 기호의 집합이 $X_1', \dots, X_r'$이고 위수가 $n$인 직교 배열이다. $\varphi_1, \dots, \varphi_r$은 서로 달라도 된다.
   - (v) (원소 하나 맞추기) $X_1', \dots, X_r'$이 원소를 $n$개씩 갖는 집합이고 $c_i \in X_i'$이면, 기호의 집합이 $X_1', \dots, X_r'$이고 위수가 $n$이며 $(c_1, \dots, c_r)$을 원소로 갖는 직교 배열이 있다.
4. (위수와 개수만의 문제) $s \ge 0$이 정수일 때 다음 세 조건은 서로 같다.
   - (i) 원소를 $n$개씩 갖는 어떤 집합 $X$, $Y$, $S_1, \dots, S_s$에 대하여 서로 직교하는 라틴 방진 $L_k : X \times Y \to S_k$($1 \le k \le s$)가 있다.
   - (ii) 원소를 $n$개씩 갖는 모든 집합 $X$, $Y$, $S_1, \dots, S_s$에 대하여 그런 라틴 방진이 있다.
   - (iii) 원소를 $n$개 갖는 모든 집합 $X$에 대하여 $X$ 위의 좌표가 $s + 2$개인 직교 배열이 있다.

   이 조건이 성립할 때 "위수 $n$인 서로 직교하는 라틴 방진 $s$개가 있다"고 한다. $s$개가 있으면 $0 \le s' \le s$인 모든 정수 $s'$에 대하여 $s'$개가 있다. 모든 자연수 $n$에서 $s = 0$과 $s = 1$일 때 성립하고, $n = 1$이면 모든 $s \ge 0$에서 성립한다.
5. (방진의 이름 바꾸기) (2)의 (i)의 $L_1, \dots, L_s$와 전단사 $\alpha : X' \to X$, $\beta : Y' \to Y$, $\gamma_k : S_k \to S_k'$($1 \le k \le s$)에 대하여, $(x', y')$을 $\gamma_k\bigl(L_k(\alpha(x'), \beta(y'))\bigr)$로 보내는 함수 $X' \times Y' \to S_k'$($1 \le k \le s$)들은 서로 직교하는 라틴 방진이다.
6. (횡단) $L : X \times Y \to S$가 위수 $n$인 라틴 방진이라 하자. 칸의 집합 $D \subseteq X \times Y$가 **라틴 방진 $L$의 횡단**(transversal)인 것은 정확히, 행 $x \in X$마다 $x$를 첫째 성분으로 갖는 $D$의 칸이 정확히 하나 있고, 열 $y \in Y$마다 $y$를 둘째 성분으로 갖는 $D$의 칸이 정확히 하나 있고, 기호 $s \in S$마다 $L(x, y) = s$인 $D$의 칸 $(x, y)$가 정확히 하나 있을 때이다. $S'$이 원소를 $n$개 갖는 집합이라 하자.
   - (i) $M : X \times Y \to S'$이 $L$과 직교하는 라틴 방진이면, $s' \in S'$마다 $\{(x, y) \in X \times Y : M(x, y) = s'\}$은 $L$의 횡단이고, 칸마다 그 칸이 속하는 것이 정확히 하나이다.
   - (ii) 거꾸로 $s' \in S'$마다 $L$의 횡단 $D_{s'}$이 정해져 있고 칸마다 그 칸이 속하는 $D_{s'}$의 $s'$이 정확히 하나이면, $(x, y) \in D_{s'}$일 때 $M(x, y) = s'$으로 정한 함수 $M : X \times Y \to S'$은 $L$과 직교하는 라틴 방진이다.
:::

:::english
Latin squares and their rows, columns, symbols and cells are as in the entry on Latin squares. Let $n$ be a positive integer.

**Orthogonal Latin squares.** Let $X$, $Y$, $S$, $S'$ be sets with $n$ elements each and let $L : X \times Y \to S$ and $M : X \times Y \to S'$ be Latin squares of order $n$. We say $L$ and $M$ are **orthogonal** if and only if the function $X \times Y \to S \times S'$ sending $(x, y)$ to $(L(x, y), M(x, y))$ is bijective.

Let $s \ge 0$ be an integer, let $X$, $Y$, $S_1, \dots, S_s$ be sets with $n$ elements each, and for $1 \le k \le s$ let $L_k : X \times Y \to S_k$ be a Latin square. Then $L_1, \dots, L_s$ are **mutually orthogonal Latin squares** if and only if $L_k$ and $L_l$ are orthogonal for all integers $1 \le k < l \le s$. For $s = 1$ this is a single Latin square with no further requirement, and for $s = 0$ there are no squares at all.

**Orthogonal arrays.** Let $r \ge 2$ be an integer and let $X_1, \dots, X_r$ be sets with $n$ elements each. A subset $\mathcal{A}$ of the set of all sequences $(a_1, \dots, a_r)$ of length $r$ with $a_i \in X_i$ for all $i$ is an **orthogonal array with $r$ coordinates and order $n$** if and only if, for all integers $1 \le i < j \le r$, the function $\mathcal{A} \to X_i \times X_j$ sending $(a_1, \dots, a_r)$ to $(a_i, a_j)$ is bijective. We call $X_i$ the $i$-th **symbol set** of $\mathcal{A}$. If $X_1 = \cdots = X_r = X$, it is an **orthogonal array on $X$**.

1. (Testing orthogonality) Let $L : X \times Y \to S$ and $M : X \times Y \to S'$ be Latin squares of order $n$.
   - (i) The following three conditions are equivalent. $L$ and $M$ are orthogonal. If two cells $(x, y)$, $(x', y')$ satisfy $L(x, y) = L(x', y')$ and $M(x, y) = M(x', y')$, then $(x, y) = (x', y')$. For all $s \in S$ and $s' \in S'$ there is a cell $(x, y)$ with $L(x, y) = s$ and $M(x, y) = s'$.
   - (ii) If $L$ and $M$ are orthogonal, so are $M$ and $L$.
   - (iii) If $n = 1$, then $L$ and $M$ are orthogonal. If $n \ge 2$, then $L$ is not orthogonal to itself.
2. (Squares and arrays) Let $s \ge 0$ be an integer and let $X$, $Y$, $S_1, \dots, S_s$ be sets with $n$ elements each.
   - (i) If $L_k : X \times Y \to S_k$ ($1 \le k \le s$) are mutually orthogonal Latin squares, the set of all sequences
     $$
     (x, y, L_1(x, y), \dots, L_s(x, y))
     $$
     of length $s + 2$, over all cells $(x, y)$, is an orthogonal array of order $n$ with symbol sets $X$, $Y$, $S_1, \dots, S_s$ in this order.
   - (ii) Conversely, every orthogonal array with symbol sets $X$, $Y$, $S_1, \dots, S_s$ in this order has the form in (i), and $L_1, \dots, L_s$ are uniquely determined.
3. (Properties of arrays) Let $\mathcal{A}$ be an orthogonal array of order $n$ with symbol sets $X_1, \dots, X_r$ ($r \ge 2$).
   - (i) $\mathcal{A}$ has $n^2$ elements. If $1 \le i, j \le r$ and $i \ne j$, then for all $a \in X_i$ and $b \in X_j$ there is exactly one element of $\mathcal{A}$ whose $i$-th term is $a$ and whose $j$-th term is $b$. Hence two elements of $\mathcal{A}$ that agree in two different coordinates are equal.
   - (ii) (Testing by counting) Let $\mathcal{B}$ be a finite set of sequences with $a_i \in X_i$. If $|\mathcal{B}| \le n^2$ and the function $\mathcal{B} \to X_i \times X_j$ of the definition is surjective for all $i < j$, or if $|\mathcal{B}| \ge n^2$ and that function is injective for all $i < j$, then $\mathcal{B}$ is an orthogonal array.
   - (iii) (Choosing coordinates) If $r' \ge 2$ is an integer and $\sigma : \{1, \dots, r'\} \to \{1, \dots, r\}$ is injective, the set of all $(a_{\sigma(1)}, \dots, a_{\sigma(r')})$, over the elements of $\mathcal{A}$, is an orthogonal array of order $n$ with symbol sets $X_{\sigma(1)}, \dots, X_{\sigma(r')}$. That is, permuting coordinates, or deleting coordinates while keeping at least two, again gives an orthogonal array.
   - (iv) (Renaming) If $\varphi_i : X_i \to X_i'$ is a bijection for each $1 \le i \le r$, the set of all $(\varphi_1(a_1), \dots, \varphi_r(a_r))$, over the elements of $\mathcal{A}$, is an orthogonal array of order $n$ with symbol sets $X_1', \dots, X_r'$. The $\varphi_1, \dots, \varphi_r$ may differ from one another.
   - (v) (Prescribing one element) If $X_1', \dots, X_r'$ are sets with $n$ elements each and $c_i \in X_i'$, there is an orthogonal array of order $n$ with symbol sets $X_1', \dots, X_r'$ that has $(c_1, \dots, c_r)$ as an element.
4. (Only the order and the number matter) For an integer $s \ge 0$ the following three conditions are equivalent.
   - (i) For some sets $X$, $Y$, $S_1, \dots, S_s$ with $n$ elements each there are mutually orthogonal Latin squares $L_k : X \times Y \to S_k$ ($1 \le k \le s$).
   - (ii) For all sets $X$, $Y$, $S_1, \dots, S_s$ with $n$ elements each there are such Latin squares.
   - (iii) For every set $X$ with $n$ elements there is an orthogonal array on $X$ with $s + 2$ coordinates.

   When this holds we say that "there are $s$ mutually orthogonal Latin squares of order $n$". If there are $s$, there are $s'$ for every integer $0 \le s' \le s$. The condition holds for $s = 0$ and $s = 1$ for every positive integer $n$, and for every $s \ge 0$ if $n = 1$.
5. (Renaming squares) For $L_1, \dots, L_s$ as in (2)(i) and bijections $\alpha : X' \to X$, $\beta : Y' \to Y$, $\gamma_k : S_k \to S_k'$ ($1 \le k \le s$), the functions $X' \times Y' \to S_k'$ sending $(x', y')$ to $\gamma_k\bigl(L_k(\alpha(x'), \beta(y'))\bigr)$ ($1 \le k \le s$) are mutually orthogonal Latin squares.
6. (Transversals) Let $L : X \times Y \to S$ be a Latin square of order $n$. A set of cells $D \subseteq X \times Y$ is a **transversal of the Latin square $L$** if and only if for each row $x \in X$ exactly one cell of $D$ has first component $x$, for each column $y \in Y$ exactly one cell of $D$ has second component $y$, and for each symbol $s \in S$ exactly one cell $(x, y)$ of $D$ has $L(x, y) = s$. Let $S'$ be a set with $n$ elements.
   - (i) If $M : X \times Y \to S'$ is a Latin square orthogonal to $L$, then for each $s' \in S'$ the set $\{(x, y) \in X \times Y : M(x, y) = s'\}$ is a transversal of $L$, and each cell belongs to exactly one of these.
   - (ii) Conversely, if a transversal $D_{s'}$ of $L$ is given for each $s' \in S'$ and for each cell there is exactly one $s'$ such that the cell belongs to $D_{s'}$, then the function $M : X \times Y \to S'$ defined by $M(x, y) = s'$ for $(x, y) \in D_{s'}$ is a Latin square orthogonal to $L$.
:::

## 직관

세 학교에서 세 학년의 학생을 한 명씩 뽑아 모두 아홉 명을 $3 \times 3$으로 세운다고 합시다. 가로줄에도 세로줄에도 세 학교와 세 학년이 한 번씩 나오게 하고 싶습니다. 자리마다 학교를 적은 표는 라틴 방진이고, 학년을 적은 표도 라틴 방진입니다. 여기에 "학교와 학년의 짝마다 학생이 꼭 한 명"이라는 조건이 붙는데, 이것이 두 방진의 직교입니다.

직교하는 라틴 방진의 조건은 행, 열, 첫째 방진의 기호, 둘째 방진의 기호라는 네 가지 값을 나란히 적어 보면 하나로 모입니다. 행과 열을 정하면 칸이 하나 정해집니다. 행과 기호, 또는 열과 기호를 정하면 칸이 하나 정해진다는 것이 라틴 방진의 조건입니다. 두 방진의 기호를 정하면 칸이 하나 정해진다는 것이 직교입니다. 그래서 "어느 두 좌표의 값을 정해도 원소가 꼭 하나"라는 한 문장이 모든 조건을 담습니다.

배열로 적으면 행과 열이 특별한 자리가 아니게 됩니다. 좌표마다 이름을 따로 바꾸어도 되고, 순서를 바꾸거나 몇 개를 지워도 됩니다. 작은 방진을 이어 붙여 큰 방진을 만들 때 이 자유가 쓸모 있습니다.

## 증명

:::idea
$X_i \times X_j$의 원소는 $n^2$개이다. 원소의 개수가 같은 유한집합 사이에서는 단사와 전사가 같은 조건이므로 (1)과 (3)의 (ii)가 나온다. (2)는 직교 배열의 조건을 좌표의 짝마다 나누어 읽은 것이다. (3)–(5)는 전단사의 합성이다.
:::

:::hint
(2)의 (i)에서 좌표의 짝 $(1, 2)$, $(1, k + 2)$, $(2, k + 2)$, $(k + 2, l + 2)$를 따로 보라. 각각에 쓰이는 조건이 하나씩이다.
:::

:::hint
(4)는 방진을 배열로 바꾸고, 배열에서 이름을 바꾼 다음, 다시 방진으로 돌아오면 된다.
:::

:::proof
원소를 $n$개씩 갖는 두 집합의 곱집합은 원소를 $n^2$개 갖는다([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)).

**(1)의 증명.** (i): $X \times Y$와 $S \times S'$은 원소를 $n^2$개씩 가지므로 [[latin-square|라틴 방진]]의 (1)에 의해 정의의 함수가 전단사인 것, 단사인 것, 전사인 것은 서로 같다. 둘째 조건은 단사라는 것이고 셋째 조건은 전사라는 것이다. (ii): (i)의 둘째 조건은 $L$과 $M$을 맞바꾸어도 같은 조건이다. (iii): $n = 1$이면 칸이 하나뿐이므로 둘째 조건이 성립한다. $n \ge 2$이면 $S$에 서로 다른 원소 $s$, $s'$이 있고 $L(x, y) = s$이면서 $L(x, y) = s'$인 칸은 없으므로, $M = L$에서 셋째 조건이 성립하지 않는다.

**(2)의 증명.** (i): 그 집합을 $\mathcal{A}$라 하자. 정의의 조건을 좌표의 짝마다 확인한다. 아래에서 $1 \le k \le s$이다. $\mathcal{A}$의 원소는 첫 두 항 $(x, y)$로 정해지고 모든 칸이 나오므로, 칸 $(x, y)$에 $\mathcal{A}$의 원소를 대응시키는 함수 $X \times Y \to \mathcal{A}$는 전단사이고 짝 $(1, 2)$의 함수는 그 역함수이다. 따라서 다른 짝에서는 그 두 항의 값을 정했을 때 칸이 정확히 하나 있음을 보이면 된다.

- 짝 $(1, k + 2)$: $x \in X$, $c \in S_k$이면 첫째 성분이 $x$이고 $L_k(x, y) = c$인 칸은 라틴 방진의 조건 (i)에 의해 정확히 하나이다.
- 짝 $(2, k + 2)$: $y \in Y$, $c \in S_k$이면 둘째 성분이 $y$이고 $L_k(x, y) = c$인 칸은 라틴 방진의 조건 (ii)에 의해 정확히 하나이다.
- 짝 $(k + 2, l + 2)$, $k < l \le s$: $c \in S_k$, $d \in S_l$이면 $L_k(x, y) = c$이고 $L_l(x, y) = d$인 칸은 $L_k$와 $L_l$이 직교하므로 정확히 하나이다.

$s = 0$이면 짝은 $(1, 2)$뿐이고 $s = 1$이면 셋째 종류의 짝이 없다.

(ii): $\mathcal{A}$가 그런 직교 배열이라 하자. 짝 $(1, 2)$의 조건에 의해 칸 $(x, y)$마다 첫 두 항이 $x$, $y$인 $\mathcal{A}$의 원소가 정확히 하나 있다. 그 원소의 $k + 2$번째 항을 $L_k(x, y)$라 하면 함수 $L_k : X \times Y \to S_k$가 정해지고([[recursion-theorem|재귀 정리]]의 (1)), $\mathcal{A}$는 (i)의 꼴의 집합이다. $\mathcal{A}$의 원소와 칸이 일대일로 대응하므로, 짝 $(1, k + 2)$, $(2, k + 2)$, $(k + 2, l + 2)$의 조건은 차례로 $L_k$가 라틴 방진의 조건 (i), (ii)를 만족하고 $L_k$와 $L_l$이 직교한다는 것이다. 또 $\mathcal{A}$가 $L_1', \dots, L_s'$으로 만든 (i)의 꼴이면 $\mathcal{A}$에서 첫 두 항이 $x$, $y$인 원소의 $k + 2$번째 항이 $L_k'(x, y)$이므로 $L_k' = L_k$이다.

**(3)의 증명.** (i): $r \ge 2$이므로 짝 $(1, 2)$의 전단사 $\mathcal{A} \to X_1 \times X_2$가 있고, $\mathcal{A}$는 원소를 $n^2$개 갖는다. $i < j$이면 둘째 문장은 정의의 전단사를 풀어 쓴 것이고, $j < i$이면 짝 $(j, i)$의 조건에서 $b$와 $a$를 정한 것이다. 셋째 문장은 둘째 문장의 "하나"에서 나온다.

(ii): $|X_i \times X_j| = n^2$이므로, 정의의 함수가 전사이면 [[image-of-finite-set|유한집합의 상]]의 4에 의해 $n^2 \le |\mathcal{B}|$이고, 단사이면 [[number-of-elements-is-unique]]의 3에 의해 $|\mathcal{B}| \le n^2$이다. 두 경우 모두 $|\mathcal{B}| = n^2$이고, 라틴 방진의 (1)에 의해 그 함수들은 전단사이다.

(iii): $\mathcal{A}$의 원소 $a$에 $a' = (a_{\sigma(1)}, \dots, a_{\sigma(r')})$을 대응시키자. $1 \le i < j \le r'$이면 $\sigma(i) \ne \sigma(j)$이므로, (i)에 의해 $x \in X_{\sigma(i)}$, $y \in X_{\sigma(j)}$에 대하여 $a_{\sigma(i)} = x$이고 $a_{\sigma(j)} = y$인 $a \in \mathcal{A}$가 정확히 하나 있다. 따라서 $a'$ 가운데 $i$번째 항이 $x$이고 $j$번째 항이 $y$인 것도 정확히 하나이다.

(iv): $1 \le i < j \le r$이고 $x' \in X_i'$, $y' \in X_j'$이라 하자. $\varphi_i(a_i) = x'$이고 $\varphi_j(a_j) = y'$인 것은 정확히 $a_i = \varphi_i^{-1}(x')$이고 $a_j = \varphi_j^{-1}(y')$일 때이고, 그런 $a \in \mathcal{A}$는 정확히 하나이다. 따라서 새 집합에서 $i$번째 항이 $x'$이고 $j$번째 항이 $y'$인 원소도 정확히 하나이다.

(v): $n \ge 1$이므로 $\mathcal{A}$는 원소 $u = (u_1, \dots, u_r)$을 갖는다. $1 \le i \le r$마다 전단사 $\psi_i : X_i \to X_i'$이 있다([[finite-set]]의 (F5)). $\psi_i(u_i)$와 $c_i$를 맞바꾸고 나머지를 그대로 두는 전단사 $X_i' \to X_i'$을 $\psi_i$ 뒤에 [[function-composition|합성]]한 것을 $\varphi_i$라 하면 $\varphi_i$는 전단사이고([[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 3) $\varphi_i(u_i) = c_i$이다. 이런 $\varphi_1, \dots, \varphi_r$을 차례로 골라($r$에 관한 [[mathematical-induction|귀납법]]) (iv)를 쓰면 된다.

**(4)의 증명.** (i)이면 (iii)이다: (2)의 (i)에 의해 기호의 집합이 $X$, $Y$, $S_1, \dots, S_s$인 직교 배열이 있고, $X_0$이 원소를 $n$개 갖는 집합이면 (3)의 (v)를 모든 $X_i' = X_0$으로 써서 $X_0$ 위의 좌표가 $s + 2$개인 직교 배열을 얻는다. (iii)이면 (ii)이다: $\{1, \dots, n\}$ 위의 직교 배열에 (3)의 (v)를 $X$, $Y$, $S_1, \dots, S_s$로 쓰고 (2)의 (ii)를 쓴다. (ii)이면 (i)이다: 모든 집합을 $\{1, \dots, n\}$으로 잡는다.

$s$개가 있고 $0 \le s' \le s$이면 $L_1, \dots, L_{s'}$이 서로 직교하는 라틴 방진이다. 위수 $n$인 라틴 방진이 있으므로(라틴 방진의 (5)) $s = 1$일 때 (i)이 성립하고, $s = 0$일 때도 성립한다. $n = 1$이면 $\{1\}$ 위의 하나뿐인 라틴 방진을 $s$번 늘어놓은 것이 (1)의 (iii)에 의해 서로 직교한다.

**(5)의 증명.** 이 함수들은 라틴 방진의 (4)에 의해 라틴 방진이다. $1 \le k < l \le s$라 하자. 두 칸 $(x', y')$, $(x'', y'')$에서 $k$번째 함수의 값이 같고 $l$번째 함수의 값이 같으면, $\gamma_k$와 $\gamma_l$이 단사이므로 $L_k$와 $L_l$은 두 칸 $(\alpha(x'), \beta(y'))$, $(\alpha(x''), \beta(y''))$에서 각각 같은 값을 갖는다. $L_k$와 $L_l$이 직교하므로 두 칸이 같고, $\alpha$와 $\beta$가 단사이므로 $(x', y') = (x'', y'')$이다. (1)의 (i)에 의해 두 함수는 직교한다.

**(6)의 증명.** (i): $s' \in S'$이고 $D = \{(x, y) : M(x, y) = s'\}$이라 하자. 행 $x$마다 $D$의 칸이 정확히 하나라는 것과 열 $y$마다 정확히 하나라는 것은 $M$의 두 조건이고, $s \in S$마다 $L(x, y) = s$인 $D$의 칸이 정확히 하나라는 것은 $L$과 $M$이 직교한다는 것에서 나온다. 칸 $(x, y)$가 속하는 것은 $s' = M(x, y)$인 것 하나이다.

(ii): 가정에 의해 $M$은 함수이고 $M(x, y) = s'$인 것은 정확히 $(x, y) \in D_{s'}$일 때이다. $x \in X$, $s' \in S'$이면 $M(x, y) = s'$인 $y$는 $(x, y) \in D_{s'}$인 $y$이고, $D_{s'}$이 횡단이므로 정확히 하나이다. $y \in Y$, $s' \in S'$일 때도 같다. 따라서 $M$은 라틴 방진이다. $s \in S$, $s' \in S'$이면 $L(x, y) = s$이고 $M(x, y) = s'$인 칸은 $L(x, y) = s$인 $D_{s'}$의 칸이므로 정확히 하나이다. 곧 $L$과 $M$은 직교한다.
:::

## 예시와 반례

:::example[위수 3의 배열]
$\mathbb{Z}_3$ 위에서 $L_1(x, y) = x + y$, $L_2(x, y) = x - y$라 합시다. 아홉 칸의 $(x, y, L_1, L_2)$를 대괄호 없이 적으면 다음과 같습니다.
$$
\begin{matrix}
0\,0\,0\,0 & 0\,1\,1\,2 & 0\,2\,2\,1 \\
1\,0\,1\,1 & 1\,1\,2\,0 & 1\,2\,0\,2 \\
2\,0\,2\,2 & 2\,1\,0\,1 & 2\,2\,1\,0
\end{matrix}
$$
어느 두 자리를 골라도 $00$부터 $22$까지 아홉 가지가 한 번씩 나옵니다. 예를 들어 셋째와 넷째 자리는 차례로 $00, 12, 21, 11, 20, 02, 22, 01, 10$입니다. 그러므로 $L_1$과 $L_2$는 직교하는 라틴 방진입니다.
:::

:::example[좌표마다 다른 이름]
위의 배열에서 넷째 좌표에만 $0$과 $1$을 맞바꾸는 이름 바꾸기를 쓰면 첫 원소 $0\,0\,0\,0$이 $0\,0\,0\,1$로 바뀝니다. (3)의 (iv)에 의해 여전히 직교 배열입니다. 방진으로 보면 $L_1$은 그대로 두고 $L_2$의 기호 $0$과 $1$만 맞바꾼 것입니다.
:::

:::counterexample[위수 2의 두 방진]
$X = Y = \{1, 2\}$이고 기호의 집합이 둘 다 $\{1, 2\}$일 때 라틴 방진은
$$
\begin{matrix}
1 & 2 \\
2 & 1
\end{matrix}
\qquad
\begin{matrix}
2 & 1 \\
1 & 2
\end{matrix}
$$
의 둘뿐입니다. 이 둘을 겹치면 $(1, 2)$와 $(2, 1)$이 두 번씩 나오고 $(1, 1)$과 $(2, 2)$는 나오지 않으므로 직교하지 않습니다. 같은 방진끼리는 (1)의 (iii)에 의해 직교하지 않습니다. 그래서 위수 $2$에는 직교하는 라틴 방진 두 개가 없습니다.
:::

## 확인 질문

:::check[좌표가 $r$개인 직교 배열에서 좌표를 하나만 남기고 지우면 어떻게 될까요?]
좌표 하나만 남기면 $\mathcal{A}$의 $n^2$개의 원소가 기호 $n$개로 가고, 기호마다 $n$번씩 겹칩니다. $n \ge 2$이면 서로 다른 원소가 같은 것이 됩니다. (3)의 (iii)에서 $r' \ge 2$를 둔 것은 정의가 두 좌표의 짝에 관한 것이기 때문입니다.
:::

:::check[$L_1$과 $L_2$가 직교하고 $L_2$와 $L_3$이 직교하면 $L_1$과 $L_3$도 직교할까요?]
그렇지 않을 수 있습니다. $n \ge 2$이고 $L_1$과 $L_2$가 직교할 때 $L_3 = L_1$로 두면 앞의 두 조건이 성립하지만, (1)의 (iii)에 의해 $L_1$은 자기 자신과 직교하지 않습니다. 위의 위수 $3$의 두 방진이 그런 $L_1$, $L_2$입니다. "서로 직교하는"은 모든 짝을 확인해야 하는 조건입니다.
:::
