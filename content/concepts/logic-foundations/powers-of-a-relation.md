---
title: 관계의 거듭제곱과 길
title_en: Powers of a Relation and Paths
aliases: [관계의 거듭제곱, 관계의 길, 길이가 n인 길, powers of a relation, path of a relation]
kind: definition
field: logic-foundations
msc: ["03E20"]
level: undergrad
summary: 집합 A 위의 관계 R을 n번 이어 붙인 것을 R의 n제곱이라 한다. x와 y가 R의 n제곱으로 관계있다는 것은 R을 따라 n걸음에 x에서 y로 갈 수 있다는 것과 같다.
requires: [set, subset, power-set, cartesian-product, relation, properties-of-relations, function, inverse-function, composition-of-relations, recursion-theorem, mathematical-induction, even-and-odd]
sources:
  - ref: open-logic-project-text
    loc: "Operations on Relations 절, Definition 뒤의 Example, content/sets-functions-relations/relations/operations.tex:35–48, Definition (Transitive closure)와 그 뒤의 Example, 같은 파일:50–65"
    checked: original
    note: "출처는 R¹ = R, R^{n+1} = Rⁿ | R 로 재귀적으로 정한다. 출처의 R | S 는 R 을 먼저 하는 합성이므로 Rⁿ | R 은 이 사이트의 표기로 R∘Rⁿ 이고, n ≥ 1 에서 이 항목의 Rⁿ 과 같다. 이 항목은 R⁰ = i_A 를 더했다. 예시 '다음 수로 가는 관계'는 출처의 두 Example 과 같은 관계이고, 앞의 것은 두 번 합성한 관계가 x + 2 = y 라고 적는다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "6.1절 Basic Definitions, 연습 3, S61.xml:141; 6.4절 Matrices of Relations, 연습 8, S64.xml:597; 9.3절, Adjacency Matrix Method, S93.xml:35–43"
    checked: original
    note: "9.3절은 v r^k w 인 것이 v 에서 w 로 가는 길이 k 인 path 가 있는 것과 같다는 사실을 귀납법으로 증명할 수 있다고 적는다. (1)이 그 증명이다. 6.1절 연습 3 은 {1, 2, 3, 4, 5} 위의 x + 1 = y 에서 r, r², r³ 을 구하는 문제로, 예시 '다음 수로 가는 관계'와 같은 발상이다. 6.4절 연습 8(b)의 답은 정수의 부등호에서 (1, 2)가 r 에 속하고 r² 에는 속하지 않는다고 적는다. 반례 '걸음 수를 늘리면 쌍이 사라지는 예'와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$A$는 집합이고 $R$은 $A$ 위의 [[relation|관계]]이다. 합성 $S \circ R$은 [[composition-of-relations|관계의 합성]]의 것이고($R$을 먼저 한다), $i_A = \{(x, x) : x \in A\}$와 역관계는 [[inverse-function|역관계와 역함수]]의 것이다. 아래에서 $m$, $n$은 $0$ 이상인 정수이다.

**거듭제곱.** $R$의 **거듭제곱**(power) $R^n$을 재귀적으로 다음과 같이 정한다.
$$
R^0 = i_A, \qquad R^{n+1} = R \circ R^n
$$
이것이 모든 $n \ge 0$에서 $A$ 위의 관계 $R^n$을 하나씩 정한다는 것은 [[recursion-theorem|재귀 정리]]에서 나온다(아래에서 증명한다). $R^1 = R$이다. 여기의 $R^n$은 곱집합을 거듭한 것이 아니다.

**길.** $x, y \in A$라 하자. $x$에서 $y$로 가는 길이 $n$인 **$R$의 길**(path of $R$ of length $n$)은 $A$의 원소 $n + 1$개를 늘어놓은 열 $a_0, a_1, \dots, a_n$으로서 $a_0 = x$, $a_n = y$이고 $1 \le i \le n$인 모든 정수 $i$에서 $a_{i-1} R a_i$인 것이다. 같은 원소가 되풀이되어도 된다. 길이 $0$인 길은 원소 하나 $a_0$뿐인 열이다.

다음이 성립한다. $x, y \in A$이고 $S$도 $A$ 위의 관계이다.

1. (거듭제곱과 길) $x R^n y$인 것은 정확히 $x$에서 $y$로 가는 길이 $n$인 $R$의 길이 있을 때이다.
2. (지수법칙) $R^{m+n} = R^m \circ R^n$이고 $(R^m)^n = R^{mn}$이다. 특히 $R^{n+1} = R^n \circ R$이다.
3. (역관계) $(R^{-1})^n = (R^n)^{-1}$이다.
4. (포함 관계) $R \subseteq S$이면 $R^n \subseteq S^n$이다.
5. (성질이 있는 관계)
   - (i) $R$이 추이적이면 모든 $n \ge 1$에서 $R^n \subseteq R$이다.
   - (ii) $R$이 반사적이고 $m \le n$이면 $R^m \subseteq R^n$이다.
   - (iii) $R$이 대칭적이면 $R^n$도 대칭적이다.
:::

:::english
Let $A$ be a set and $R$ a relation on $A$. The composition $S \circ R$ is as defined earlier ($R$ comes first), and so are $i_A = \{(x, x) : x \in A\}$ and inverse relations. Below, $m$ and $n$ are integers with $m, n \ge 0$.

**Powers.** The **powers** $R^n$ of $R$ are defined recursively by
$$
R^0 = i_A, \qquad R^{n+1} = R \circ R^n .
$$
That this determines exactly one relation $R^n$ on $A$ for every $n \ge 0$ follows from the recursion theorem (proved below). We have $R^1 = R$. Here $R^n$ is not an iterated Cartesian product.

**Paths.** Let $x, y \in A$. A **path of $R$ of length $n$** from $x$ to $y$ is a list $a_0, a_1, \dots, a_n$ of $n + 1$ elements of $A$ such that $a_0 = x$, $a_n = y$ and $a_{i-1} R a_i$ for every integer $i$ with $1 \le i \le n$. An element may occur more than once. A path of length $0$ is a list consisting of a single element $a_0$.

The following hold. Here $x, y \in A$ and $S$ is also a relation on $A$.

1. (Powers and paths) $x R^n y$ exactly when there is a path of $R$ of length $n$ from $x$ to $y$.
2. (Laws of exponents) $R^{m+n} = R^m \circ R^n$ and $(R^m)^n = R^{mn}$. In particular $R^{n+1} = R^n \circ R$.
3. (Inverse) $(R^{-1})^n = (R^n)^{-1}$.
4. (Inclusion) If $R \subseteq S$, then $R^n \subseteq S^n$.
5. (Relations with a property)
   - (i) If $R$ is transitive, then $R^n \subseteq R$ for every $n \ge 1$.
   - (ii) If $R$ is reflexive and $m \le n$, then $R^m \subseteq R^n$.
   - (iii) If $R$ is symmetric, then $R^n$ is symmetric.
:::

## 직관

사람들 사이의 관계 "$y$는 $x$의 부모이다"를 $R$이라 합시다. $R$을 두 번 이은 $R^2$은 "$y$는 $x$의 조부모이다"이고, 세 번 이은 $R^3$은 "$y$는 $x$의 증조부모이다"입니다. $R^n$은 부모로 올라가는 걸음을 정확히 $n$번 한 관계입니다. $R^0$은 한 걸음도 떼지 않은 것이므로 자기 자신과만 관계있습니다.

(1)은 이 그림을 그대로 적은 것입니다. 거듭제곱은 합성을 되풀이해 만든 집합이고, 길은 실제로 밟은 원소를 늘어놓은 열입니다. 집합의 등식을 보일 때는 거듭제곱이 편하고, "가장 짧은 길을 잡자"처럼 지나온 곳을 살펴야 할 때는 길이 편합니다.

$R^n$은 **정확히** $n$걸음입니다. $n$걸음 이하가 아닙니다. 그래서 $R^2$이 $R$을 포함하지 않아도 이상하지 않고, 반사적이면 제자리걸음을 끼워 걸음 수를 늘릴 수 있어서 (5)의 (ii)가 성립합니다. [[confluence-of-a-relation|합류하는 관계]]에서 여러 걸음 $\to^n$이라 부르는 것도 같은 뜻입니다.

:::remark[거듭제곱이 정해진다는 것]
$X = \mathscr{P}(A \times A)$를 $A$ 위의 관계 전체의 집합이라 하자([[power-set|멱집합]]). 자연수 $k$와 $T \in X$에 대하여 $R \circ T$는 $X$의 원소로 하나 정해지므로, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $g(k, T) = R \circ T$는 함수 $g : \mathbb{N} \times X \to X$이다. 재귀 정리에 의해 $P(1) = i_A$이고 모든 자연수 $k$에서 $P(k+1) = R \circ P(k)$인 함수 $P : \mathbb{N} \to X$가 정확히 하나 있다. $n \ge 0$에서 $R^n = P(n+1)$로 두면 $R^0 = i_A$이고 $R^{n+1} = R \circ R^n$이며, 이 두 조건을 만족하는 것은 이것뿐이다. [[composition-of-relations|관계의 합성]]의 (2)에 의해 $R^1 = R \circ i_A = R$이다.
:::

:::remark[(1)의 증명]
$n$에 관한 [[mathematical-induction|귀납법]]을 $n = 0$에서 시작한다. $n = 0$이면 $x R^0 y$는 $x = y$라는 것이고, 길이 $0$인 길은 $a_0 = x$이고 $a_0 = y$인 열이므로 있을 조건도 $x = y$이다.

$n$에서 성립한다고 하고 $n + 1$에서 보인다. $x R^{n+1} y$이면 $R^{n+1} = R \circ R^n$이므로 $x R^n z$이고 $z R y$인 $z \in A$가 있다. 귀납 가정에 의해 $x$에서 $z$로 가는 길이 $n$인 길 $a_0, \dots, a_n$이 있고, 끝에 $a_{n+1} = y$를 붙이면 $a_n = z$이고 $z R y$이므로 $x$에서 $y$로 가는 길이 $n + 1$인 길이다.

거꾸로 $a_0, \dots, a_{n+1}$이 $x$에서 $y$로 가는 길이 $n+1$인 길이면 $a_0, \dots, a_n$은 $x$에서 $a_n$으로 가는 길이 $n$인 길이다. 귀납 가정에 의해 $x R^n a_n$이고, $a_n R a_{n+1} = y$이므로 $(x, y) \in R \circ R^n = R^{n+1}$이다.
:::

:::remark[(2)–(5)의 증명]
아래에서 '합성의 (k)'는 [[composition-of-relations|관계의 합성]]의 (k)이다.

**(2)** 첫째 등식은 $n$을 그대로 두고 $m$에 관한 귀납법으로 보인다. $m = 0$이면 합성의 (2)에 의해 $i_A \circ R^n = R^n$이다. $m$에서 성립하면 합성의 (1)에 의해
$$
\begin{aligned}
R^{(m+1)+n} &= R \circ R^{m+n} \\
&= R \circ (R^m \circ R^n) \\
&= (R \circ R^m) \circ R^n \\
&= R^{m+1} \circ R^n
\end{aligned}
$$
이다. 둘째 등식은 $n$에 관한 귀납법으로 보인다. $n = 0$이면 양쪽이 $i_A$이다. $n$에서 성립하면 첫째 등식에 의해
$$
\begin{aligned}
(R^m)^{n+1} &= R^m \circ (R^m)^n \\
&= R^m \circ R^{mn} \\
&= R^{m + mn} = R^{m(n+1)}
\end{aligned}
$$
이다. 첫째 등식에서 $(m, n)$ 자리에 $(n, 1)$을 넣으면 $R^{n+1} = R^n \circ R$이다.

**(3)** $n = 0$이면 $(i_A)^{-1} = i_A$이므로 성립한다. $n$에서 성립하면 합성의 (3)과 이 항목의 (2)에 의해
$$
\begin{aligned}
(R^{-1})^{n+1} &= R^{-1} \circ (R^{-1})^n \\
&= R^{-1} \circ (R^n)^{-1} \\
&= (R^n \circ R)^{-1} \\
&= (R^{n+1})^{-1}
\end{aligned}
$$
이다.

**(4)** $n = 0$이면 양쪽이 $i_A$이다. $R^n \subseteq S^n$이면 합성의 (4)에 의해 $R^{n+1} = R \circ R^n \subseteq S \circ S^n = S^{n+1}$이다.

**(5)** (i) $n = 1$이면 $R^1 = R$이다. $n \ge 1$에서 $R^n \subseteq R$이면 합성의 (4)와 (7)의 (iii)에 의해 $R^{n+1} = R \circ R^n \subseteq R \circ R \subseteq R$이다.

(ii) $R$이 반사적이면 합성의 (7)의 (i)에 의해 $i_A \subseteq R$이므로, 모든 $k \ge 0$에서 합성의 (2)와 (4)에 의해 $R^k = i_A \circ R^k \subseteq R \circ R^k = R^{k+1}$이다. $m$을 그대로 두고 $n = m$에서 시작해 $n$에 관한 귀납법을 쓰면 $R^m \subseteq R^n$이다.

(iii) 합성의 (7)의 (ii)에 의해 $R^{-1} = R$이므로 (3)에 의해 $(R^n)^{-1} = (R^{-1})^n = R^n$이고, 같은 (ii)에 의해 $R^n$은 대칭적이다.
:::

## 예시와 반례

:::example[다음 수로 가는 관계]
$\mathbb{Z}$ 위에서 $x R y$를 $y = x + 1$로 정합니다. 그러면 $n \ge 0$에서 $x R^n y$인 것은 정확히 $y = x + n$일 때입니다. $n = 0$이면 $y = x$이고, $n$에서 성립하면 $x R^{n+1} y$는 $z = x + n$이고 $y = z + 1$인 정수 $z$가 있다는 것, 곧 $y = x + (n + 1)$이라는 것이기 때문입니다(정수의 합이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실입니다). $2$에서 $5$로 가는 길이 $3$인 길은 $2, 3, 4, 5$입니다.
:::

:::example[네 원소 위의 거듭제곱]
$A = \{1, 2, 3, 4\}$, $R = \{(1, 2), (2, 3), (3, 1), (3, 4)\}$라 합시다. $R^2 = R \circ R$은 두 걸음에 가는 쌍입니다. $1 \to 2 \to 3$, $2 \to 3 \to 1$, $2 \to 3 \to 4$, $3 \to 1 \to 2$이고, $4$에서는 나갈 수 없으므로
$$R^2 = \{(1, 3), (2, 1), (2, 4), (3, 2)\}$$
입니다. 여기에 한 걸음을 더 붙입니다. $(1, 3)$에서 $1$과 $4$로, $(2, 1)$에서 $2$로, $(3, 2)$에서 $3$으로 가고 $(2, 4)$는 더 갈 수 없으므로
$$R^3 = \{(1, 1), (1, 4), (2, 2), (3, 3)\}$$
입니다. 예를 들어 $(1, 4) \in R^3$에 맞는 길은 $1, 2, 3, 4$입니다.
:::

:::counterexample[걸음 수를 늘리면 쌍이 사라지는 예]
위의 $R$에서 $(1, 2) \in R$이지만 $(1, 2) \notin R^2$입니다. $1$에서 정확히 두 걸음에 가는 곳은 $3$뿐이기 때문입니다. 이 $R$은 반사적이 아니어서 (5)의 (ii)를 쓸 수 없습니다. 공집합은 더 극단적입니다. $A \ne \emptyset$일 때 $\emptyset^0 = i_A \ne \emptyset$이지만, [[composition-of-relations|관계의 합성]]의 (2)에 의해 $n \ge 0$에서 $\emptyset^{n+1} = \emptyset \circ \emptyset^n = \emptyset$입니다.
:::

## 확인 질문

:::check[$A = \{1, 2\}$ 위의 $R = \{(1, 2), (2, 1)\}$에서 $R^{100}$과 $R^{101}$을 구하라.]
$R^2$은 $1 \to 2 \to 1$과 $2 \to 1 \to 2$뿐이므로 $i_A$입니다. (2)에 의해 $R^{100} = (R^2)^{50} = (i_A)^{50}$이고, $i_A \circ i_A = i_A$이므로 이것은 $i_A = \{(1, 1), (2, 2)\}$입니다. $R^{101} = R \circ R^{100} = R \circ i_A = R$입니다.
:::

:::check[길이 $2$인 $R$의 길이 하나도 없는 관계 $R$은 추이적인가?]
추이적입니다. (1)에 의해 $R^2 = \emptyset$이므로 $R \circ R = \emptyset \subseteq R$이고, [[composition-of-relations|관계의 합성]]의 (7)의 (iii)에 의해 추이적입니다. 예를 들어 $\{(1, 2), (3, 2)\}$가 그렇습니다.
:::
