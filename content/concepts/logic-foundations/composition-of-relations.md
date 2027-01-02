---
title: 관계의 합성
title_en: Composition of Relations
aliases: [합성 관계, 관계의 곱, composition of relations, relative product]
kind: definition
field: logic-foundations
msc: ["03E20"]
level: undergrad
summary: A에서 B로의 관계 R과 B에서 C로의 관계 S를 이어 붙여 A에서 C로의 관계 S∘R을 만든다. 합성은 결합법칙을 만족하고 역관계를 취하면 순서가 뒤집히며, 추이적이라는 것은 R∘R이 R에 들어 있다는 말과 같다.
requires: [set, subset, set-operations, cartesian-product, relation, properties-of-relations, function, function-composition, inverse-function, well-ordering-principle, prime-number, even-and-odd]
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "6.1절 Basic Definitions, 정의 Composition of Relations, S61.xml:85, 연습 2, S61.xml:107, 연습 4, S61.xml:155, 연습 7, S61.xml:180; 6.4절 Matrices of Relations, 연습 8, S64.xml:597"
    checked: original
    note: "출처는 r 을 먼저, s 를 나중에 하는 합성을 rs 로 쓴다. 이 항목의 S∘R 은 먼저 하는 R 을 오른쪽에 쓴다. 출처도 정의 뒤의 Remark 에서 함수의 합성은 반대 순서로 쓴다고 알린다. (4)의 한쪽은 6.1절 연습 7 이고, (7)의 추이적인 경우는 6.4절 연습 8(a)이다. 둘 다 출처에 풀이가 있다. 예시 '정수의 부등호를 두 번 잇기'는 6.4절 연습 8(b)가 추이적이지만 r² 과 r 이 다른 관계로 드는 정수의 부등호와 같은 대상이다. 6.1절 연습 2 와 연습 4 는 두 관계를 두 순서로 합성해 견주게 한다. 반례 '순서를 바꾸면 달라지는 합성'과 같은 발상이다."
  - ref: open-logic-project-text
    loc: "Operations on Relations 절, Definition relationoperations, content/sets-functions-relations/relations/operations.tex:19–33"
    checked: original
    note: "출처는 relative product 라는 이름으로 R | S = {(x, z) : Rxy 이고 Syz 인 y 가 있다}를 정한다. 먼저 하는 R 을 왼쪽에 쓰므로 이 항목의 S∘R 이다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Logic/Relation.lean:143, Comp; 155, comp_eq; 163, eq_comp; 173, comp_assoc; 176, flip_comp"
    checked: original
    note: "(1), (2)의 항등함수에 관한 부분, (3)에 해당하는 형식 증명이다. 그쪽의 합성도 먼저 하는 관계를 왼쪽에 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$A$, $B$, $C$, $D$는 집합이다. $A$에서 $B$로의 관계는 [[cartesian-product|곱집합]] $A \times B$의 부분집합이고([[function|함수]]의 진술), $(x, y) \in R$을 $x R y$로 쓴다. 항등함수 $i_A = \{(x, x) : x \in A\}$와 역관계 $R^{-1}$은 [[inverse-function|역관계와 역함수]]의 것이다.

**합성.** $R \subseteq A \times B$이고 $S \subseteq B \times C$일 때, $R$과 $S$의 **합성**(composition) $S \circ R$은 다음과 같은 $A$에서 $C$로의 관계이다.
$$
\begin{aligned}
S \circ R = \{&(x, z) \in A \times C : \\
&x R y \text{이고 } y S z \text{인} \\
&y \in B \text{가 있다}\}
\end{aligned}
$$
먼저 하는 $R$을 오른쪽에, 나중에 하는 $S$를 왼쪽에 쓴다.

다음이 성립한다. (1)–(5)에서 $R, R' \subseteq A \times B$, $S, S' \subseteq B \times C$, $T \subseteq C \times D$이다.

1. (결합법칙) $T \circ (S \circ R) = (T \circ S) \circ R$이다.
2. (항등함수와 공집합) $R \circ i_A = R$이고 $i_B \circ R = R$이다. 또 $S \circ \emptyset = \emptyset$이고 $\emptyset \circ R = \emptyset$이다.
3. (역관계) $(S \circ R)^{-1} = R^{-1} \circ S^{-1}$이다.
4. (포함 관계) $R \subseteq R'$이고 $S \subseteq S'$이면 $S \circ R \subseteq S' \circ R'$이다.
5. (합집합) $S \circ (R \cup R') = (S \circ R) \cup (S \circ R')$이고 $(S \cup S') \circ R = (S \circ R) \cup (S' \circ R)$이다.
6. (함수의 합성) $f : A \to B$와 $g : B \to C$가 함수이면, 둘을 관계로 보고 합성한 $g \circ f$는 [[function-composition|함수의 합성]] $g \circ f$와 같은 집합이다.
7. (세 성질을 포함 관계로) $R$이 $A$ 위의 [[relation|관계]]일 때 다음이 성립한다. 반사적, 대칭적, 추이적이라는 말은 [[properties-of-relations|반사적, 대칭적, 추이적 관계]]의 것이다.
   - (i) $R$이 반사적인 것은 정확히 $i_A \subseteq R$일 때이다.
   - (ii) $R$이 대칭적인 것은 정확히 $R^{-1} \subseteq R$일 때이고, 이것은 $R^{-1} = R$과 같다.
   - (iii) $R$이 추이적인 것은 정확히 $R \circ R \subseteq R$일 때이다.
:::

:::english
Let $A$, $B$, $C$, $D$ be sets. A relation from $A$ to $B$ is a subset of the Cartesian product $A \times B$, and we write $x R y$ for $(x, y) \in R$. The identity function $i_A = \{(x, x) : x \in A\}$ and the inverse relation $R^{-1}$ are as defined earlier.

**Composition.** If $R \subseteq A \times B$ and $S \subseteq B \times C$, the **composition** $S \circ R$ of $R$ and $S$ is the following relation from $A$ to $C$.
$$
\begin{aligned}
S \circ R = \{&(x, z) \in A \times C : \\
&\text{there is } y \in B \text{ with} \\
&x R y \text{ and } y S z\}
\end{aligned}
$$
The relation $R$, which comes first, is written on the right, and $S$, which comes second, on the left.

The following hold. In (1)–(5), $R, R' \subseteq A \times B$, $S, S' \subseteq B \times C$ and $T \subseteq C \times D$.

1. (Associativity) $T \circ (S \circ R) = (T \circ S) \circ R$.
2. (Identity and the empty set) $R \circ i_A = R$ and $i_B \circ R = R$. Also $S \circ \emptyset = \emptyset$ and $\emptyset \circ R = \emptyset$.
3. (Inverse) $(S \circ R)^{-1} = R^{-1} \circ S^{-1}$.
4. (Inclusion) If $R \subseteq R'$ and $S \subseteq S'$, then $S \circ R \subseteq S' \circ R'$.
5. (Union) $S \circ (R \cup R') = (S \circ R) \cup (S \circ R')$ and $(S \cup S') \circ R = (S \circ R) \cup (S' \circ R)$.
6. (Composition of functions) If $f : A \to B$ and $g : B \to C$ are functions, then $g \circ f$, composed as relations, is the same set as the composition $g \circ f$ of functions.
7. (The three properties as inclusions) Let $R$ be a relation on $A$. The words reflexive, symmetric and transitive have their usual meaning.
   - (i) $R$ is reflexive exactly when $i_A \subseteq R$.
   - (ii) $R$ is symmetric exactly when $R^{-1} \subseteq R$, and this is the same as $R^{-1} = R$.
   - (iii) $R$ is transitive exactly when $R \circ R \subseteq R$.
:::

## 직관

학생마다 듣는 과목이 적힌 표와, 과목마다 쓰는 강의실이 적힌 표가 있다고 합시다. 두 표를 나란히 놓으면 "이 학생이 드나드는 강의실" 표를 만들 수 있습니다. 학생 $x$가 듣는 어떤 과목 $y$가 강의실 $z$를 쓰면 $(x, z)$를 적습니다. 이것이 합성입니다. 한 학생이 여러 과목을 들어도, 아무 과목도 듣지 않아도 됩니다. 가운데에 낄 과목이 하나라도 있으면 적고, 몇 개인지는 따지지 않습니다.

순서는 [[function-composition|함수의 합성]]과 맞춥니다. $S \circ R$은 오른쪽의 $R$부터 합니다. 이렇게 두면 (6)처럼 함수에서는 이미 아는 합성과 같은 것이 됩니다. 책에 따라서는 먼저 하는 것을 왼쪽에 쓰므로, 다른 글을 읽을 때는 순서를 먼저 확인하세요.

(7)은 이 단원 전체에서 쓰는 말 바꾸기입니다. "모든 $x, y, z$에 대하여"로 시작하던 추이성이 두 집합의 포함 관계 $R \circ R \subseteq R$ 하나로 줄어듭니다. 두 걸음에 갈 수 있는 곳은 이미 한 걸음에 갈 수 있다는 뜻입니다.

:::remark[(1)–(5)의 증명]
$x \in A$, $z \in C$, $w \in D$라 하자.

**(1)** $(x, w) \in T \circ (S \circ R)$인 것은 $(x, z) \in S \circ R$이고 $z T w$인 $z \in C$가 있다는 것이고, 이것은 $x R y$, $y S z$, $z T w$인 $y \in B$와 $z \in C$가 있다는 것이다. $(x, w) \in (T \circ S) \circ R$인 것은 $x R y$이고 $(y, w) \in T \circ S$인 $y \in B$가 있다는 것이고, 이것도 $x R y$, $y S z$, $z T w$인 $y \in B$와 $z \in C$가 있다는 것이다. 두 집합은 모두 $A \times D$의 부분집합이고 원소의 조건이 같으므로 같다.

**(2)** $y \in B$라 하자. $(x, y) \in R \circ i_A$인 것은 $(x, x') \in i_A$이고 $x' R y$인 $x' \in A$가 있다는 것이다. $(x, x') \in i_A$는 $x' = x$라는 뜻이므로 이것은 $x R y$와 같다. $(x, y) \in i_B \circ R$인 것은 $x R y'$이고 $y' = y$인 $y' \in B$가 있다는 것이므로 역시 $x R y$와 같다. 공집합에는 원소가 없으므로 $(x, y) \in \emptyset$인 $y$도, $(y, z) \in \emptyset$인 $y$도 없다. 따라서 $S \circ \emptyset$과 $\emptyset \circ R$에는 원소가 없다.

**(3)** 역관계의 정의에 의해 $(z, x) \in (S \circ R)^{-1}$인 것은 $(x, z) \in S \circ R$인 것, 곧 $x R y$이고 $y S z$인 $y \in B$가 있다는 것이다. 이것은 $(z, y) \in S^{-1}$이고 $(y, x) \in R^{-1}$인 $y \in B$가 있다는 것, 곧 $(z, x) \in R^{-1} \circ S^{-1}$과 같다.

**(4)** $(x, z) \in S \circ R$이면 $x R y$이고 $y S z$인 $y \in B$가 있다. $R \subseteq R'$이고 $S \subseteq S'$이므로 $x R' y$이고 $y S' z$이다. 곧 $(x, z) \in S' \circ R'$이다.

**(5)** $R \subseteq R \cup R'$이고 $R' \subseteq R \cup R'$이므로 (4)에 의해 $S \circ R$과 $S \circ R'$은 모두 $S \circ (R \cup R')$에 포함되고, 그 합집합도 그렇다. 거꾸로 $(x, z) \in S \circ (R \cup R')$이면 $(x, y) \in R \cup R'$이고 $y S z$인 $y$가 있다. $x R y$이면 $(x, z) \in S \circ R$이고, $x R' y$이면 $(x, z) \in S \circ R'$이다. 둘째 등식에서도 $S, S' \subseteq S \cup S'$이므로 (4)에 의해 오른쪽이 왼쪽에 포함된다. 거꾸로 $(x, z) \in (S \cup S') \circ R$이면 $x R y$이고 $(y, z) \in S \cup S'$인 $y$가 있고, $y S z$이면 $(x, z) \in S \circ R$, $y S' z$이면 $(x, z) \in S' \circ R$이다.
:::

:::remark[(6), (7)의 증명]
**(6)** $x \in A$, $z \in C$라 하자. 관계로 합성한 $g \circ f$에 $(x, z)$가 속하는 것은 $f(x) = y$이고 $g(y) = z$인 $y \in B$가 있다는 것이다. $f(x)$는 $B$의 원소 하나로 정해지므로 이것은 $z = g(f(x))$와 같다. 함수의 합성은 $\{(x, g(f(x))) : x \in A\}$이므로 두 집합은 같다.

**(7)** (i) $i_A \subseteq R$은 모든 $x \in A$에서 $(x, x) \in R$이라는 것이고, 이것이 반사적의 정의이다.

(ii) $R^{-1} \subseteq R$은 $(y, x) \in R^{-1}$, 곧 $x R y$일 때마다 $y R x$라는 것이고, 이것이 대칭적의 정의이다. $R^{-1} = R$이면 물론 $R^{-1} \subseteq R$이다. 거꾸로 $R^{-1} \subseteq R$이라 하고 $x R y$라 하자. $(y, x) \in R^{-1} \subseteq R$이므로 $y R x$이고, 따라서 $(x, y) \in R^{-1}$이다. 곧 $R \subseteq R^{-1}$이기도 하므로 $R^{-1} = R$이다.

(iii) $R$이 추이적이고 $(x, z) \in R \circ R$이면 $x R y$, $y R z$인 $y \in A$가 있으므로 $x R z$이다. 거꾸로 $R \circ R \subseteq R$이고 $x R y$, $y R z$이면 $(x, z) \in R \circ R \subseteq R$이므로 $x R z$이다.
:::

## 예시와 반례

:::example[학생, 과목, 강의실]
학생의 집합 $A = \{1, 2, 3\}$, 과목의 집합 $B = \{a, b, c\}$, 강의실의 집합 $C = \{p, q\}$가 있고(글자가 다르면 다른 대상입니다)
$$
\begin{aligned}
R &= \{(1, a), (1, b), (2, b)\}, \\
S &= \{(a, p), (b, p), (c, q)\}
\end{aligned}
$$
라 합시다. 학생마다 따라가 봅니다.

- 학생 $1$은 $a$와 $b$를 듣고 둘 다 $p$에서 열립니다. $(1, p)$를 적습니다. 가운데 낄 과목이 둘이지만 순서쌍은 하나입니다.
- 학생 $2$는 $b$를 듣습니다. $(2, p)$를 적습니다.
- 학생 $3$은 듣는 과목이 없습니다. 적을 것이 없습니다.

그러므로 $S \circ R = \{(1, p), (2, p)\}$입니다. 과목 $c$를 듣는 학생이 없어서 $q$는 나타나지 않습니다.
:::

:::example[정수의 부등호를 두 번 잇기]
$\mathbb{Z}$ 위의 관계 $<$를 자기 자신과 합성하면 $\{(x, z) \in \mathbb{Z} \times \mathbb{Z} : x + 2 \le z\}$입니다. $x < y$이고 $y < z$이면 [[prime-number|소수]] 항목의 (Z1)에 의해 $x + 1 \le y$이고 $y + 1 \le z$이므로, [[well-ordering-principle|정렬 원리]]의 (Z7)과 (Z6)에 의해 $x + 2 \le y + 1 \le z$입니다. 거꾸로 $x + 2 \le z$이면 $y = x + 1$을 가운데에 놓습니다. 같은 항목의 (L3)에 의해 $x < x + 1 < x + 2$이고, $x + 2 \le z$이므로 (Z6)에 의해 $x + 1 < z$입니다. $x + 1$이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실입니다.

두 걸음에 간 쌍은 모두 $x < z$를 만족하므로 합성은 $<$에 포함되고, (7)의 (iii)대로 $<$는 추이적입니다. 그러나 $(1, 2)$는 $<$에 속하지만 합성에는 속하지 않습니다. 추이적이라고 해서 $R \circ R = R$인 것은 아닙니다.
:::

:::counterexample[순서를 바꾸면 달라지는 합성]
$A = \{1, 2, 3\}$ 위에서 $R = \{(1, 2)\}$, $S = \{(2, 3)\}$이라 합시다. $1$에서 $R$로 $2$에 가고 $S$로 $3$에 가므로 $S \circ R = \{(1, 3)\}$입니다. 반대로 $S$를 먼저 하면 $3$에 이르는데 $R$에는 $3$에서 나가는 쌍이 없으므로 $R \circ S = \emptyset$입니다.
:::

:::counterexample[교집합에서 등식이 깨지는 예]
(5)의 합집합 자리에 교집합을 넣은 등식은 성립하지 않을 수 있습니다. $A = C = \{1\}$, $B = \{1, 2\}$이고 $R = \{(1, 1)\}$, $R' = \{(1, 2)\}$, $S = \{(1, 1), (2, 1)\}$이라 합시다. $R \cap R' = \emptyset$이므로 $S \circ (R \cap R') = \emptyset$입니다. 그러나 $S \circ R = S \circ R' = \{(1, 1)\}$이어서 $(S \circ R) \cap (S \circ R') = \{(1, 1)\}$입니다. 두 길이 서로 다른 가운데 원소를 지나기 때문에 생기는 일입니다.
:::

## 확인 질문

:::check[$\{1, 2, 3, 4\}$ 위의 $R = \{(1, 2), (2, 2), (4, 1)\}$에서 $R \circ R$을 구하고, $R$이 추이적인지 판단하라.]
$1 R 2 R 2$에서 $(1, 2)$, $2 R 2 R 2$에서 $(2, 2)$, $4 R 1 R 2$에서 $(4, 2)$가 나오고, $3$에서 나가는 쌍은 없습니다. $R \circ R = \{(1, 2), (2, 2), (4, 2)\}$입니다. $(4, 2) \notin R$이므로 $R \circ R \subseteq R$이 아니고, (7)의 (iii)에 의해 $R$은 추이적이 아닙니다.
:::

:::check[$A$ 위의 관계 $R$이 반사적이고 추이적이면 $R \circ R = R$임을 보여라.]
추이적이므로 (7)의 (iii)에 의해 $R \circ R \subseteq R$입니다. 반사적이므로 (7)의 (i)에 의해 $i_A \subseteq R$이고, (2)와 (4)에 의해 $R = R \circ i_A \subseteq R \circ R$입니다. 양쪽 포함이 모두 성립하므로 같습니다.
:::
