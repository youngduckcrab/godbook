---
title: 라틴 방진
title_en: Latin Squares
aliases: [라틴방진, 위수 n인 라틴 방진, 라틴 방진의 칸, 준군의 연산표, Latin square, Cayley table]
kind: definition
field: combinatorics
msc: ["05B15"]
level: undergrad
summary: 원소가 n개인 행의 집합과 열의 집합의 칸마다 n개의 기호 가운데 하나를 적어, 모든 행과 모든 열에 기호가 꼭 한 번씩 나오게 한 표를 위수 n인 라틴 방진이라 한다. 행과 열과 기호의 역할을 바꾸거나 이름을 바꾸어도 라틴 방진이고, 유한군의 연산표는 라틴 방진이다.
requires: [set, subset, cartesian-product, function, function-composition, inverse-function, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, recursion-theorem, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, group, group-basic-properties, number-groups, integers-modulo-n]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.3 Latin Squares, Definition 4.3.1, Example 4.3.2 p.76, Example 4.3.3–4.3.4 pp.77–78, Definition 4.3.5 과 그 뒤의 표와 문단 p.78, Example 4.3.6 pp.78–79, Theorem 4.3.9 의 증명 p.80, Exercises 4.3 의 1, 2 p.82, 9 p.83"
    checked: original
    note: "Definition 4.3.1 은 n × n 격자의 칸을 기호 n 개로 채워 각 기호가 행마다 한 번, 열마다 한 번 나오게 한 것을 위수 n 인 라틴 방진이라 한다. 이 항목은 행과 열과 기호의 집합을 따로 둔 함수로 쓴다. Example 4.3.3, 4.3.4 와 Definition 4.3.5 는 행과 열과 기호를 각각 바꾸어 얻는 방진을 isotopic 이라 하는데, (4)에서 X′ = X, Y′ = Y, S′ = S 인 경우이다. p.78 은 유한군의 곱셈표가 라틴 방진이라고 적고 법 n 의 덧셈표를 예로 든다. (5)에 해당한다. p.78 의 표에는 위수 1 인 라틴 방진이 1 개, 위수 2 인 것이 2 개로 적혀 있고 (6)과 맞는다. 연습문제 9 는 라틴 방진의 전치도 라틴 방진이라는 것을 쓴다. (3)의 (i)이다. p.80 은 n 이 홀수일 때 2i + j 의 표가 라틴 방진임을 보인다. 확인 질문의 [2]x + y 는 같은 식을 n = 6 에서 쓴 것이다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "16.1절 Latin Squares, 첫 문단과 Example 16.1 p.157, 준군의 정의와 Proposition 16.1, Proposition 16.2, 순열 τ₀, τ₁, τ₂ 와 역연산의 두 문단 p.158"
    checked: original
    note: "p.158 은 방정식 x∘a = b 와 a∘x = b 의 해가 하나뿐인 이항연산을 준군이라 하고, Proposition 16.1 은 표가 라틴 방진인 것이 준군의 연산표인 것과 같다고 적는다. 같은 쪽은 τ₀(τ₁(x)∘τ₂(y)) 도 준군의 연산이라는 것((4))과, 한 변수에 관한 역연산도 준군의 연산이라는 것((3)의 (ii)에 해당한다)을 증명 없이 적는다. Proposition 16.2 는 연산이 결합법칙을 만족하는 준군이 군이라는 것이다. 예시 '뺄셈의 표'는 결합법칙이 성립하지 않는 준군이다."
  - ref: afp-design-theory
    loc: "partial_latin_square, Latin_Square.thy:75; latin_square, Latin_Square.thy:90–93; partial_latin_square_full, Latin_Square.thy:168"
    checked: original
    note: "latin_square 는 (행, 열, 기호)의 세 짝의 집합에서 어느 한 자리를 지워도 나머지 두 자리의 모든 짝이 한 번씩 나온다는 조건으로 정한다. 두 자리가 행과 기호일 때가 (i), 열과 기호일 때가 (ii)이고, 행과 열일 때는 칸마다 기호가 하나라는 것이다. partial_latin_square_full 은 겹치는 기호가 없는 부분 라틴 방진의 칸 n² 개가 모두 차 있는 것이 라틴 방진인 것과 같다는 것으로 (2)에 해당한다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "부록 A, Definition A.0.4 와 그 뒤의 문장, p.A-6"
    checked: original
    note: "기호 1, …, n 을 n × n 배열에 적어 행마다 열마다 각 기호가 한 번씩 나오게 한 것을 위수 n 인 라틴 방진이라 하고, 행과 열이 모두 기호의 순열이라고 적는다. 이 항목이 (i), (ii)를 전단사로 바꾸어 적은 것과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유한집합, "원소를 $n$개 갖는다"는 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 함수와 단사, 전사, 전단사, 곱집합은 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[cartesian-product|곱집합]]의 것이다.

**라틴 방진.** $n$이 자연수이고 $X$, $Y$, $S$가 원소를 $n$개씩 갖는 집합이라 하자. 함수 $L : X \times Y \to S$가 **위수 $n$인 라틴 방진**(Latin square of order $n$)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (i) 모든 $x \in X$와 모든 $s \in S$에 대하여 $L(x, y) = s$인 $y \in Y$가 정확히 하나 있다.
- (ii) 모든 $y \in Y$와 모든 $s \in S$에 대하여 $L(x, y) = s$인 $x \in X$가 정확히 하나 있다.

이때 $X$의 원소를 $L$의 **행**, $Y$의 원소를 **열**, $S$의 원소를 **기호**, $X \times Y$의 원소 $(x, y)$를 **칸**이라 하고, $L(x, y)$를 칸 $(x, y)$에 적힌 기호라 한다. (i)은 $x \in X$마다 $y$를 $L(x, y)$로 보내는 함수 $Y \to S$가 전단사라는 것이고, (ii)는 $y \in Y$마다 $x$를 $L(x, y)$로 보내는 함수 $X \to S$가 전단사라는 것이다. $X = Y = S$이면 $L$을 **$X$ 위의 라틴 방진**이라 한다. $X$, $Y$, $S$는 서로 같아도 되고 달라도 된다.

다음이 성립한다. (2)–(4)에서 $n$은 자연수이고 $X$, $Y$, $S$는 원소를 $n$개씩 갖는 집합이다.

1. (크기가 같은 유한집합 사이의 함수) $A$, $B$가 유한집합이고 $|A| = |B|$이며 $f : A \to B$가 함수이면, $f$가 단사인 것, 전사인 것, 전단사인 것은 서로 같은 조건이다.
2. (판정) 함수 $L : X \times Y \to S$가 라틴 방진인 것은 정확히 한 행에도 한 열에도 같은 기호가 두 번 나오지 않을 때이다. 곧 모든 $x, x' \in X$와 $y, y' \in Y$에 대하여, $L(x, y) = L(x, y')$이면 $y = y'$이고 $L(x, y) = L(x', y)$이면 $x = x'$일 때이다.
3. (역할 바꾸기) $L : X \times Y \to S$가 위수 $n$인 라틴 방진이라 하자.
   - (i) $L^{T}(y, x) = L(x, y)$인 함수 $L^{T} : Y \times X \to S$는 위수 $n$인 라틴 방진이다.
   - (ii) $x \in X$, $s \in S$에 대하여 $L(x, y) = s$인 하나뿐인 $y \in Y$를 $M(x, s)$라 하면, $M : X \times S \to Y$는 위수 $n$인 라틴 방진이다. 모든 $x \in X$, $y \in Y$, $s \in S$에서 $M(x, s) = y$인 것은 정확히 $L(x, y) = s$일 때이다.
4. (이름 바꾸기) $L : X \times Y \to S$가 위수 $n$인 라틴 방진이고 $\alpha : X' \to X$, $\beta : Y' \to Y$, $\gamma : S \to S'$이 전단사이면, $(x', y')$을 $\gamma\bigl(L(\alpha(x'), \beta(y'))\bigr)$로 보내는 함수 $X' \times Y' \to S'$은 위수 $n$인 라틴 방진이다.
5. (유한군의 연산표) $G$가 유한군이고 $n = |G|$이면, $L(g, h) = gh$인 함수 $L : G \times G \to G$는 $G$ 위의 위수 $n$인 라틴 방진이다. 특히 모든 자연수 $n$에 대하여 $L(x, y) = x + y$인 $L : \mathbb{Z}_n \times \mathbb{Z}_n \to \mathbb{Z}_n$은 위수 $n$인 라틴 방진이다. 따라서 모든 자연수 $n$에 위수 $n$인 라틴 방진이 있다.
6. (위수 $1$과 $2$)
   - (i) $n = 1$이면 함수 $X \times Y \to S$는 하나뿐이고 그것은 라틴 방진이다.
   - (ii) $X = \{x_1, x_2\}$, $Y = \{y_1, y_2\}$, $S = \{s_1, s_2\}$가 원소를 $2$개씩 갖는다고 하자. $L(x_1, y_1) = s_1$인 라틴 방진 $L : X \times Y \to S$는 정확히 하나 있고, 그것은
     $$
     \begin{aligned}
     L(x_1, y_1) &= L(x_2, y_2) = s_1, \\
     L(x_1, y_2) &= L(x_2, y_1) = s_2
     \end{aligned}
     $$
     이다. $L(x_1, y_1) = s_2$인 것도 정확히 하나 있고, 위의 식에서 $s_1$과 $s_2$를 맞바꾼 것이다. 따라서 $X \times Y$에서 $S$로의 라틴 방진은 둘뿐이고, 둘 다 $L(x_1, y_1) = L(x_2, y_2)$이고 $L(x_1, y_2) = L(x_2, y_1)$이다.
:::

:::english
**Latin squares.** Let $n$ be a positive integer and let $X$, $Y$, $S$ be sets with $n$ elements each. A function $L : X \times Y \to S$ is a **Latin square of order $n$** if and only if both of the following hold.

- (i) For all $x \in X$ and $s \in S$ there is exactly one $y \in Y$ with $L(x, y) = s$.
- (ii) For all $y \in Y$ and $s \in S$ there is exactly one $x \in X$ with $L(x, y) = s$.

The elements of $X$ are the **rows** of $L$, those of $Y$ its **columns**, those of $S$ its **symbols**; an element $(x, y)$ of $X \times Y$ is a **cell**, and $L(x, y)$ is the symbol in that cell. Condition (i) says that for each $x \in X$ the function $Y \to S$ sending $y$ to $L(x, y)$ is bijective, and (ii) says that for each $y \in Y$ the function $X \to S$ sending $x$ to $L(x, y)$ is bijective. If $X = Y = S$, we call $L$ a **Latin square on $X$**. The sets $X$, $Y$, $S$ may or may not coincide.

In (2)–(4), $n$ is a positive integer and $X$, $Y$, $S$ are sets with $n$ elements each.

1. (Functions between finite sets of equal size) If $A$, $B$ are finite sets with $|A| = |B|$ and $f : A \to B$ is a function, then $f$ being injective, being surjective and being bijective are equivalent.
2. (A test) A function $L : X \times Y \to S$ is a Latin square exactly when no symbol occurs twice in a row or in a column; that is, for all $x, x' \in X$ and $y, y' \in Y$, $L(x, y) = L(x, y')$ implies $y = y'$, and $L(x, y) = L(x', y)$ implies $x = x'$.
3. (Exchanging roles) Let $L : X \times Y \to S$ be a Latin square of order $n$.
   - (i) The function $L^{T} : Y \times X \to S$ with $L^{T}(y, x) = L(x, y)$ is a Latin square of order $n$.
   - (ii) For $x \in X$ and $s \in S$ let $M(x, s)$ be the unique $y \in Y$ with $L(x, y) = s$. Then $M : X \times S \to Y$ is a Latin square of order $n$. For all $x \in X$, $y \in Y$, $s \in S$, $M(x, s) = y$ holds exactly when $L(x, y) = s$.
4. (Renaming) If $L : X \times Y \to S$ is a Latin square of order $n$ and $\alpha : X' \to X$, $\beta : Y' \to Y$, $\gamma : S \to S'$ are bijections, then the function $X' \times Y' \to S'$ sending $(x', y')$ to $\gamma\bigl(L(\alpha(x'), \beta(y'))\bigr)$ is a Latin square of order $n$.
5. (Tables of finite groups) If $G$ is a finite group and $n = |G|$, the function $L : G \times G \to G$ with $L(g, h) = gh$ is a Latin square of order $n$ on $G$. In particular, for every positive integer $n$ the function $L : \mathbb{Z}_n \times \mathbb{Z}_n \to \mathbb{Z}_n$ with $L(x, y) = x + y$ is a Latin square of order $n$. Hence a Latin square of order $n$ exists for every positive integer $n$.
6. (Orders $1$ and $2$)
   - (i) If $n = 1$, there is only one function $X \times Y \to S$, and it is a Latin square.
   - (ii) Let $X = \{x_1, x_2\}$, $Y = \{y_1, y_2\}$, $S = \{s_1, s_2\}$ have $2$ elements each. There is exactly one Latin square $L : X \times Y \to S$ with $L(x_1, y_1) = s_1$, namely
     $$
     \begin{aligned}
     L(x_1, y_1) &= L(x_2, y_2) = s_1, \\
     L(x_1, y_2) &= L(x_2, y_1) = s_2 .
     \end{aligned}
     $$
     There is also exactly one with $L(x_1, y_1) = s_2$, obtained by exchanging $s_1$ and $s_2$ above. So there are exactly two Latin squares from $X \times Y$ to $S$, and both satisfy $L(x_1, y_1) = L(x_2, y_2)$ and $L(x_1, y_2) = L(x_2, y_1)$.
:::

## 직관

다 채운 스도쿠 판을 떠올려 봅시다. 행마다 $1$부터 $9$까지 한 번씩 나오고, 열마다도 한 번씩 나옵니다. 행의 규칙이 (i)이고 열의 규칙이 (ii)이므로, 다 채운 스도쿠 판은 위수 $9$인 라틴 방진입니다. 스도쿠에는 작은 네모 칸에 관한 규칙이 하나 더 있지만 라틴 방진은 그것을 요구하지 않습니다.

정의에서 행과 열과 기호는 생김새와 달리 대등합니다. $L(x, y) = s$를 만족하는 세 원소 $x$, $y$, $s$ 가운데 둘을 정하면 나머지 하나가 정해지기 때문입니다. 행과 열을 정하면 $L$이 함수라는 것에서 기호가 정해지고, 행과 기호를 정하면 (i)이 열을, 열과 기호를 정하면 (ii)가 행을 정합니다. (3)은 이 대등함을 적은 것이고, (3)의 두 방법을 되풀이해 쓰면 세 역할을 어떤 순서로든 바꿀 수 있습니다.

## 증명

:::idea
원소의 개수가 같은 유한집합 사이에서는 단사만 확인하면 전단사이다. 나머지는 조건 (i), (ii)를 "둘을 정하면 나머지 하나가 정해진다"로 읽어 옮긴다.
:::

:::hint
(3)의 (ii)에서 $M$의 두 조건을 $L(x, y) = s$에 관한 말로 바꾸어 적어 보라. 하나는 $L$의 조건 (ii)이고, 다른 하나는 $L$이 함수라는 것이다.
:::

:::proof
**(1)의 증명.** $f$가 단사이면 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $|f(A)| = |A| = |B|$이고, $f(A) \subseteq B$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $f(A) = B$이다. 곧 $f$는 전사이고 전단사이다. $f$가 전사이면 $f(A) = B$이므로 $|f(A)| = |B| = |A|$이고, 유한집합의 상의 2에 의해 $f$는 단사이다. 곧 전단사이다. 전단사이면 단사이고 전사이다.

**(2)의 증명.** (i)은 $x \in X$마다 $y$를 $L(x, y)$로 보내는 함수 $Y \to S$가 전단사라는 것이다. $|Y| = |S| = n$이므로 (1)에 의해 이것은 그 함수가 단사라는 것, 곧 $L(x, y) = L(x, y')$이면 $y = y'$이라는 것과 같다. $|X| = |S| = n$이므로 같은 방법으로 (ii)는 모든 $y \in Y$에서 $L(x, y) = L(x', y)$이면 $x = x'$이라는 것과 같다.

**(3)의 증명.** (i): $L^{T}$의 조건 (i)은 $L$의 조건 (ii)이고, $L^{T}$의 조건 (ii)는 $L$의 조건 (i)이다.

(ii): $L$의 조건 (i)에 의해 $M(x, s)$는 하나씩 정해지므로 $M$은 함수이고([[recursion-theorem|재귀 정리]]의 (1)), $M(x, s)$의 정의에 의해 $M(x, s) = y$인 것은 정확히 $L(x, y) = s$일 때이다. $x \in X$와 $y \in Y$를 정하면 $M(x, s) = y$인 $s \in S$는 $L(x, y) = s$인 $s$, 곧 $L(x, y)$ 하나뿐이다. $s \in S$와 $y \in Y$를 정하면 $M(x, s) = y$인 $x \in X$는 $L(x, y) = s$인 $x$이고, $L$의 조건 (ii)에 의해 정확히 하나 있다. 그러므로 $M$은 행의 집합이 $X$, 열의 집합이 $S$, 기호의 집합이 $Y$인 라틴 방진이다.

**(4)의 증명.** $\alpha$, $\beta$, $\gamma$가 전단사이므로 $X'$, $Y'$, $S'$은 원소를 $n$개씩 갖는다([[finite-set]]의 (F3), (F4)). 이 함수를 $L'$이라 하자. $x' \in X'$을 정하면 $y'$을 $L'(x', y')$으로 보내는 함수는 전단사 $\beta : Y' \to Y$, $y$를 $L(\alpha(x'), y)$로 보내는 전단사 $Y \to S$, 전단사 $\gamma : S \to S'$의 [[function-composition|합성]]이고, [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 3에 의해 전단사이다. $y' \in Y'$을 정하면 $x'$을 $L'(x', y')$으로 보내는 함수도 $\alpha$, $x$를 $L(x, \beta(y'))$으로 보내는 전단사 $X \to S$, $\gamma$의 합성이므로 전단사이다.

**(5)의 증명.** $g, s \in G$이면 [[group-basic-properties|군의 기본 성질]]의 (8)에 의해 $gh = s$인 $h \in G$가 정확히 하나 있고, $h, s \in G$이면 같은 (8)에 의해 $gh = s$인 $g \in G$가 정확히 하나 있다. $(\mathbb{Z}_n, +)$는 [[number-groups|수로 이루어진 군]]의 (4)에 의해 원소가 $n$개인 유한군이다.

**(6)의 증명.** (i): $X = \{x\}$, $Y = \{y\}$, $S = \{s\}$라 하면 $X \times Y$의 원소는 $(x, y)$뿐이고 그 값은 $s$일 수밖에 없다. 이 함수는 조건 (i), (ii)를 만족한다.

(ii): $L$이 $L(x_1, y_1) = s_1$인 라틴 방진이라 하자. (2)에 의해 $L(x_1, y_2)$와 $L(x_2, y_1)$은 $L(x_1, y_1) = s_1$과 다르므로 둘 다 $s_2$이고, $L(x_2, y_2)$는 $L(x_2, y_1) = s_2$와 다르므로 $s_1$이다. 거꾸로 이 네 값으로 정한 함수에서는 행 $x_1$, $x_2$와 열 $y_1$, $y_2$의 두 칸에 모두 서로 다른 기호가 있으므로 (2)에 의해 라틴 방진이다. $s_1$과 $s_2$의 이름을 바꾸어 같은 논증을 쓰면 $L(x_1, y_1) = s_2$인 것도 정확히 하나이다. $L(x_1, y_1)$은 $s_1$이거나 $s_2$이므로 라틴 방진은 이 둘뿐이고, 마지막 두 등식은 둘에서 모두 성립한다.
:::

## 예시와 반례

:::example[뺄셈의 표]
$\mathbb{Z}_3$ 위에서 $L(x, y) = x - y$를 표로 적으면 다음과 같습니다. 왼쪽 끝이 행 $x$이고 맨 위가 열 $y$입니다.

| $x - y$ | $[0]$ | $[1]$ | $[2]$ |
|---|---|---|---|
| $[0]$ | $[0]$ | $[2]$ | $[1]$ |
| $[1]$ | $[1]$ | $[0]$ | $[2]$ |
| $[2]$ | $[2]$ | $[1]$ | $[0]$ |

이것은 덧셈의 표에서 $\beta(y) = -y$로 열의 이름을 바꾼 것이므로 (4)에 의해 라틴 방진입니다. 그러나 뺄셈은 군의 연산이 아닙니다. $([0] - [0]) - [1] = [2]$이고 $[0] - ([0] - [1]) = [1]$이어서 결합법칙이 성립하지 않습니다. 라틴 방진의 규칙만으로는 군이 되지 않습니다.
:::

:::counterexample[$\mathbb{Z}_3$의 곱셈표]
$L(x, y) = xy$로 정한 $\mathbb{Z}_3 \times \mathbb{Z}_3 \to \mathbb{Z}_3$에서 행 $[0]$의 세 칸은 모두 $[0]$입니다. 그러므로 (i)이 깨지고, $L$은 라틴 방진이 아닙니다. 행 $[1]$과 $[2]$의 세 칸은 차례로 $[0], [1], [2]$와 $[0], [2], [1]$이어서 이 두 행에는 기호가 한 번씩 나옵니다. (i)은 모든 행에 관한 조건입니다.
:::

:::counterexample[열의 규칙만 지키는 표]
$X = Y = S = \{1, 2\}$이고 $L(x, y) = x$이면, 열마다 기호 $1$, $2$가 한 번씩 나오므로 (ii)가 성립합니다. 기호는 표 전체에서 두 번씩 나옵니다. 그러나 행 $1$의 두 칸이 모두 $1$이므로 (i)이 깨집니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_6$ 위에서 $L(x, y) = [2]x + y$는 라틴 방진일까요?]
아닙니다. 행 $x$를 정하면 $[2]x + y = [2]x + y'$에서 $y = y'$이므로 행의 조건은 성립합니다. 그러나 열 $[0]$에서 $L([0], [0]) = [0]$이고 $L([3], [0]) = [6] = [0]$이므로 같은 기호가 두 번 나옵니다.
:::

:::check[라틴 방진에서 칸 하나에 적힌 기호만 다른 기호로 바꾸어 다시 라틴 방진을 만들 수 있을까요?]
없습니다. 행 $x$에서 칸 $(x, y)$를 뺀 $n - 1$개의 칸에는 서로 다른 기호 $n - 1$개가 적혀 있고, 남는 기호는 하나뿐입니다. 라틴 방진이 되려면 그 기호를 적어야 하는데, 그것이 원래의 기호입니다. $n = 1$이면 다른 기호가 아예 없습니다.
:::
