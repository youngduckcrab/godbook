---
title: 라틴 직사각형의 완성
title_en: Completing Latin Rectangles
aliases: [라틴 직사각형, 라틴 직사각형의 확장, Latin rectangle, completion of a Latin rectangle, Hall's theorem on Latin rectangles]
kind: theorem
field: combinatorics
msc: ["05B15", "05D15"]
level: undergrad
summary: 행이 k개이고 열과 기호가 n개씩이며 행마다 모든 기호가 한 번씩, 열마다 같은 기호가 많아야 한 번 나오는 표를 라틴 직사각형이라 한다. 라틴 직사각형에는 언제나 남은 행을 하나씩 더 채워 위수 n인 라틴 방진을 만들 수 있다.
requires: [set, subset, set-operations, cartesian-product, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, mathematical-induction, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, graph, degree-and-handshake-lemma, bipartite-graph, matching-and-hall-theorem, latin-square]
proof: full
sources:
  - ref: afp-design-theory
    loc: "이름 없는 theorem, Latin_Square.thy:361 과 증명 Latin_Square.thy:365–531; partial_latin_square 의 정의 Latin_Square.thy:75; latin_rect 의 정의 Latin_Square.thy:108–113"
    checked: original
    note: "출처의 정리는 행이 n − m 개 채워진 라틴 직사각형을 포함하는 위수 n 인 라틴 방진이 있다는 것으로 (2)와 같은 내용이다. 증명도 빈 행의 개수에 관한 귀납이고, 열마다 그 열에 나오지 않은 수의 집합을 놓고 홀의 정리로 다음 행을 얻는다. 이 항목은 홀 조건을 직접 세는 대신 열과 기호의 이분 그래프가 정칙이라는 것과 정칙 이분 그래프의 완전 매칭을 쓴다. 출처의 latin_rect 는 m ≤ n 이고 partial_latin_square 이며, 행·열의 쌍과 기호·행의 쌍이 각각 한 번씩 나온다는 것이다. 두 쌍의 조건이 이 항목의 (i)에 해당하고, (ii)는 열·기호의 쌍이 겹치지 않는다는 partial_latin_square 의 조건에서 온다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.3 Latin Squares, Example 4.3.7 p.79, Exercises 4.3 의 4 p.82; 4.1절의 연습문제 2 p.73"
    checked: original
    note: "Example 4.3.7 은 첫 행을 적고, 열마다 아직 쓰지 않은 수의 집합을 놓아 그 대표계(sdr)로 다음 행을 채우는 일을 되풀이하여 라틴 방진을 만든다. (1)의 방법이다. 대표계가 있다는 것은 둘째 행에서는 4.1절의 연습문제로, 그 뒤의 행에서는 4.3절의 연습문제 4 로 둔다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "16.2절, Theorem 16.2 (Ryser) 와 증명 pp.160–161, Corollary 16.1 p.161"
    checked: original
    note: "Theorem 16.2 는 m₁ × m₂ 라틴 직사각형이 위수 q 인 라틴 방진으로 늘어나는 것이 각 기호가 m₁ + m₂ − q 번 이상 나올 때와 같다는 정리이다. 이 항목은 열이 모두 있는 m₂ = q 인 경우이고, 출처는 이때 조건이 저절로 성립한다고 적고 0 과 1 의 행렬의 1 들을 색칠하는 정리로 증명한다. Corollary 16.1 은 m₁ × q 라틴 직사각형이 라틴 방진으로 늘어난다는 것으로 (2)이다. 반례 '열이 모자란 직사각형'은 m₁ = m₂ = 2, q = 3 이고 기호 3 이 한 번도 나오지 않아 Theorem 16.2 의 조건이 깨지는 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라틴 방진과 행, 열, 기호, 칸은 [[latin-square|라틴 방진]]의 것이다. 함수의 제한 $f|_A$는 [[adding-or-removing-an-element]]의 것이다.

**라틴 직사각형.** $n$이 자연수이고 $Y$, $S$가 원소를 $n$개씩 갖는 집합이며 $K$가 유한집합이고 $k = |K|$라 하자. 함수 $R : K \times Y \to S$가 **$k \times n$ 라틴 직사각형**(Latin rectangle)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (i) 모든 $x \in K$에서, $y$를 $R(x, y)$로 보내는 함수 $Y \to S$는 전단사이다.
- (ii) 모든 $y \in Y$에서, $x$를 $R(x, y)$로 보내는 함수 $K \to S$는 단사이다.

(ii)에 의해 $k \le n$이다. $k = 0$이면 $K \times Y = \emptyset$이고 함수 $\emptyset \to S$ 하나가 $0 \times n$ 라틴 직사각형이다. $k = n$이면 라틴 직사각형은 라틴 방진과 같은 것이다.

$R : K \times Y \to S$가 $k \times n$ 라틴 직사각형이라 하자. 다음이 성립한다.

1. (행 하나 더하기) $k < n$이고 $x_0 \notin K$이면, $(k + 1) \times n$ 라틴 직사각형 $R' : (K \cup \{x_0\}) \times Y \to S$로서 $R'|_{K \times Y} = R$인 것이 있다.
2. (라틴 방진으로 늘리기) $X$가 원소를 $n$개 갖는 집합이고 $K \subseteq X$이면, 위수 $n$인 라틴 방진 $L : X \times Y \to S$로서 $L|_{K \times Y} = R$인 것이 있다.
:::

:::english
Latin squares and their rows, columns, symbols and cells are as in the entry on Latin squares, and $f|_A$ denotes the restriction of a function.

**Latin rectangles.** Let $n$ be a positive integer, let $Y$ and $S$ be sets with $n$ elements each, let $K$ be a finite set and let $k = |K|$. A function $R : K \times Y \to S$ is a **$k \times n$ Latin rectangle** if and only if both of the following hold.

- (i) For every $x \in K$ the function $Y \to S$ sending $y$ to $R(x, y)$ is bijective.
- (ii) For every $y \in Y$ the function $K \to S$ sending $x$ to $R(x, y)$ is injective.

By (ii), $k \le n$. If $k = 0$, then $K \times Y = \emptyset$ and the only function $\emptyset \to S$ is a $0 \times n$ Latin rectangle. If $k = n$, a Latin rectangle is the same thing as a Latin square.

Let $R : K \times Y \to S$ be a $k \times n$ Latin rectangle.

1. (Adding one row) If $k < n$ and $x_0 \notin K$, there is a $(k + 1) \times n$ Latin rectangle $R' : (K \cup \{x_0\}) \times Y \to S$ with $R'|_{K \times Y} = R$.
2. (Extending to a Latin square) If $X$ is a set with $n$ elements and $K \subseteq X$, there is a Latin square $L : X \times Y \to S$ of order $n$ with $L|_{K \times Y} = R$.
:::

## 직관

라틴 방진을 위에서부터 한 행씩 채운다고 해 봅시다. 행마다 모든 기호를 한 번씩 쓰고 열에 같은 기호가 겹치지 않게만 하면, 도중에 막히는 일이 있을까요? 이 정리는 막히지 않는다고 답합니다. 앞의 행들을 어떻게 채웠든 다음 행을 채울 수 있습니다.

다음 행을 채우는 일은 열마다 기호 하나씩을 짝짓는 일입니다. 짝지을 수 있는 것은 그 열에 아직 나오지 않은 기호뿐입니다. $k$개의 행을 채웠으면 열마다 쓸 수 있는 기호가 $n - k$개이고, 기호마다 들어갈 수 있는 열도 $n - k$개입니다. 이렇게 양쪽의 선택지의 수가 고르면 홀의 정리에 의해 모두 짝지을 수 있습니다.

## 증명

:::idea
열과 기호를 꼭짓점으로 하고, 기호가 그 열에 아직 나오지 않았을 때 둘을 잇는다. 모든 꼭짓점의 차수가 $n - k \ge 1$인 이분 그래프이므로 완전 매칭이 있고, 그것이 새 행이다.
:::

:::hint
기호 $s$가 이미 나온 열의 개수를 세어 보라. 행 $x \in K$마다 $s$가 나오는 열이 하나씩 있고, 서로 다른 행이 주는 열은 서로 다르다.
:::

:::proof
**정의에 관한 확인.** $Y$는 공집합이 아니므로 (ii)와 [[number-of-elements-is-unique]]의 3에 의해 $k \le n$이다. $k = n$이면 [[latin-square|라틴 방진]]의 (1)에 의해 (ii)의 단사인 함수 $K \to S$는 전단사이므로 (i), (ii)는 라틴 방진의 두 조건이다. 거꾸로 라틴 방진은 (i), (ii)를 만족한다.

**(1)의 증명.** $A = Y \times \{0\}$, $B = S \times \{1\}$로 두면 $A \cap B = \emptyset$이고 $|A| = |B| = n \ge 1$이다. $V = A \cup B$는 공집합이 아닌 유한집합이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1). $y \in Y$와 $s \in S$에 대하여, 모든 $x \in K$에서 $R(x, y) \ne s$일 때에만 $\{(y, 0), (s, 1)\}$을 변으로 하는 집합 $E$를 잡자. $A \cap B = \emptyset$이므로 변은 모두 원소를 $2$개 갖고, 변마다 $A$의 원소와 $B$의 원소가 하나씩 있다. 따라서 $H = (V, E)$는 [[graph|그래프]]이고 $(A, B)$는 $H$의 [[bipartite-graph|이분할]]이다.

$H$의 모든 꼭짓점의 차수가 $n - k$임을 보이자. 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 이웃의 개수이다.

- $y \in Y$라 하자. $C_y = \{R(x, y) : x \in K\}$는 (ii)의 단사인 함수의 치역이므로 원소를 $k$개 갖는다([[image-of-finite-set|유한집합의 상]]의 2). $(y, 0)$의 이웃은 $s \in S - C_y$인 $(s, 1)$이므로, 서로소인 합집합의 원소의 개수의 2에 의해 $n - k$개이다.
- $s \in S$라 하자. $x \in K$이면 (i)에 의해 $R(x, y) = s$인 $y \in Y$가 정확히 하나 있다. 이것을 $c(x)$라 하자. $c(x) = c(x') = y$이면 $R(x, y) = s = R(x', y)$이므로 (ii)에 의해 $x = x'$이다. 곧 $c : K \to Y$는 단사이고 $|c(K)| = k$이다. $(s, 1)$의 이웃은 $R(x, y) = s$인 $x \in K$가 없는 $y$, 곧 $y \in Y - c(K)$인 $(y, 0)$이므로 $n - k$개이다.

$k < n$이므로 $n - k \ge 1$이고, [[matching-and-hall-theorem|매칭과 홀의 정리]]의 (4)에 의해 $H$에는 $A$를 덮는 매칭이 있다. 그 정리의 (1)의 (iv)에 의해 단사인 함수 $\mu : A \to B$로서 모든 $a \in A$에서 $\{a, \mu(a)\} \in E$인 것이 있고, $|A| = |B|$이므로 라틴 방진의 (1)에 의해 $\mu$는 전단사이다. $y \in Y$에 $\mu(y, 0) = (s, 1)$인 $s$를 대응시키는 함수를 $\rho : Y \to S$라 하자. $\mu$가 전단사이므로 $\rho$도 전단사이고, $E$의 정의에 의해 모든 $x \in K$와 $y \in Y$에서 $R(x, y) \ne \rho(y)$이다.

$x \in K$이면 $R'(x, y) = R(x, y)$, $R'(x_0, y) = \rho(y)$로 정하자. $x_0 \notin K$이므로 $R'$은 함수이고 $R'|_{K \times Y} = R$이며, $|K \cup \{x_0\}| = k + 1$이다([[adding-or-removing-an-element]]의 (a)). 행 $x \in K$에서 (i)은 $R$의 것이고, 행 $x_0$에서는 $\rho$가 전단사이다. 열 $y$에서 $K$의 두 행의 기호가 같으면 $R$의 (ii)에 의해 두 행이 같고, $K$의 행의 기호는 $\rho(y)$와 다르다. 그러므로 (ii)가 성립한다.

**(2)의 증명.** $0$ 이상인 정수 $m$에 대하여 다음 명제 $P(m)$을 [[mathematical-induction|귀납법]]으로 보인다: $K \subseteq X$이고 $|X - K| = m$이며 $R : K \times Y \to S$가 라틴 직사각형이면, $L|_{K \times Y} = R$인 라틴 방진 $L : X \times Y \to S$가 있다.

$m = 0$이면 $K = X$이고, $R$ 자신이 라틴 방진이다. $P(m)$이 성립한다고 하고 $|X - K| = m + 1$이라 하자. $X - K$는 공집합이 아니므로 원소 $x_0$이 있고, $|K| = n - (m + 1) < n$이다(서로소인 합집합의 원소의 개수의 2). (1)에 의해 $R$을 늘린 라틴 직사각형 $R' : (K \cup \{x_0\}) \times Y \to S$가 있다. $X - (K \cup \{x_0\}) = (X - K) - \{x_0\}$은 원소를 $m$개 가지므로([[adding-or-removing-an-element]]의 (b)), $P(m)$에 의해 $L|_{(K \cup \{x_0\}) \times Y} = R'$인 라틴 방진 $L$이 있다. 이때 $L|_{K \times Y} = R'|_{K \times Y} = R$이다. $m = |X - K|$에 $P(m)$을 쓰면 (2)이다.
:::

## 예시와 반례

:::example[두 행에서 다섯 행으로]
열과 기호의 집합이 $\{1, 2, 3, 4, 5\}$이고 두 행이
$$
\begin{matrix}
1 & 2 & 3 & 4 & 5 \\
2 & 1 & 4 & 5 & 3
\end{matrix}
$$
인 $2 \times 5$ 라틴 직사각형을 봅시다. 열마다 쓸 수 있는 기호는 차례로 $\{3, 4, 5\}$, $\{3, 4, 5\}$, $\{1, 2, 5\}$, $\{1, 2, 3\}$, $\{1, 2, 4\}$입니다. 열마다 셋이고, 기호마다도 들어갈 수 있는 열이 셋입니다. 예를 들어 기호 $1$은 셋째, 넷째, 다섯째 열에 들어갈 수 있습니다. 셋째 행을 $3, 4, 5, 1, 2$로 채우고 이어 가면
$$
\begin{matrix}
1 & 2 & 3 & 4 & 5 \\
2 & 1 & 4 & 5 & 3 \\
3 & 4 & 5 & 1 & 2 \\
4 & 5 & 2 & 3 & 1 \\
5 & 3 & 1 & 2 & 4
\end{matrix}
$$
를 얻습니다.
:::

:::counterexample[열이 모자란 직사각형]
행을 다 채운다는 조건 (i)이 없으면 늘리지 못하는 일이 있습니다. 행과 열과 기호가 셋씩인 표에서 왼쪽 위의 네 칸만 기호 $1$, $2$로
$$
\begin{matrix}
1 & 2 & \cdot \\
2 & 1 & \cdot \\
\cdot & \cdot & \cdot
\end{matrix}
$$
처럼 채웠다고 합시다. 어느 행과 열에도 같은 기호가 겹치지 않습니다. 그러나 첫째 행의 셋째 칸과 둘째 행의 셋째 칸에 넣을 수 있는 기호가 모두 $3$뿐이어서, 셋째 열에 $3$이 두 번 나오게 됩니다. 이 네 칸은 위수 $3$인 라틴 방진으로 늘어나지 않습니다.
:::

## 확인 질문

:::check[$(n - 1) \times n$ 라틴 직사각형을 라틴 방진으로 늘리는 방법은 몇 가지일까요?]
더할 행 $x_0$을 정해 두면 한 가지입니다. $k = n - 1$이면 열마다 아직 나오지 않은 기호가 $n - k = 1$개이므로, 새 행의 칸마다 넣을 기호가 하나로 정해집니다. 정리에 의해 늘리는 방법이 있으므로 정확히 한 가지입니다. $n = 1$이면 행이 하나도 없는 표에 하나뿐인 칸을 채우는 것이고, 역시 한 가지입니다.
:::

:::check[$Y = S = \{1, 2, 3, 4\}$이고 첫째 행이 $1, 2, 3, 4$, 둘째 행이 $2, 1, 4, 3$일 때 셋째 행이 될 수 있는 것은 몇 가지일까요?]
첫째와 둘째 열에는 $3$, $4$만, 셋째와 넷째 열에는 $1$, $2$만 넣을 수 있습니다. 앞의 두 열에 $3$, $4$를 넣는 방법이 두 가지이고 뒤의 두 열에 $1$, $2$를 넣는 방법이 두 가지이므로 모두 네 가지입니다. 정리에 의해 그 가운데 어느 것을 골라도 넷째 행까지 채울 수 있습니다.
:::
