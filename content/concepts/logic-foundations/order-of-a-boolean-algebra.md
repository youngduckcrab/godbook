---
title: 불 대수의 순서
title_en: The Order of a Boolean Algebra
aliases: [불 대수의 부분순서, 유한한 결합, 불 대수의 상한과 하한, order on a Boolean algebra, finite joins and meets]
kind: theorem
field: logic-foundations
msc: ["06E05"]
level: undergrad
summary: 불 대수에서 a ∨ b = b 인 것을 a ≤ b 로 정하면 부분순서가 되고, 두 연산은 두 원소의 상한과 하한이 된다. 유한 부분집합은 상한과 하한을 가지며 분배법칙과 드 모르간 법칙이 여러 원소로 넓어진다.
requires: [set, subset, set-operations, power-set, function, finite-set, image-of-finite-set, adding-or-removing-an-element, mathematical-induction, partial-order, bounds-in-a-partially-ordered-set, divisibility, boolean-algebra, boolean-algebra-examples, duality-in-boolean-algebras, laws-of-boolean-algebra]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.1절 예 Bounds on the divisors of 105, S131.xml:92–94; 13.2절 연습문제 6번, S132.xml:139–146; 13.3절 Principle of Duality for Boolean Algebras, S133.xml:177–182, 연습문제 5번, S133.xml:254–275"
    checked: original
    note: "출처는 순서에서 출발해 불 대수를 정하므로 순서와 연산의 관계는 앞 절의 격자에서 온다. 연습문제 5번은 a ∧ b = a 와 a ≤ b 가 같은 조건이라는 것을 모든 불 대수에서 보일 수 있다고 적고 쌍대를 적게 한다. (1)의 둘째 조건이다. 이 항목은 거꾸로 연산의 공리에서 순서를 얻는다. 13.2절 연습문제 6번은 격자에서 a ≤ a ∨ b, a ∧ b ≤ a, 그리고 b ≤ a 이고 c ≤ a 이면 b ∨ c ≤ a 임을 묻는다. (3)의 일부이다. 13.1절의 예는 105의 약수에서 두 수의 상한과 하한을 구한다. 예시 '30의 약수에서 여러 원소의 상한'과 같은 발상이다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Order/BooleanAlgebra/Basic.lean:518–519 (compl_le_compl_iff_le), :565 (disjoint_compl_right_iff)"
    checked: original
    note: "앞의 것이 (4)의 (i)이고, 뒤의 것이 (1)의 첫째 조건과 셋째 조건이 같다는 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
부분순서와 거꾸로 된 순서는 [[partial-order|부분순서와 전순서]], 상한, 하한, 최소 원소, 최대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. 집합 $T$의 상한은 $T$의 모든 원소보다 크거나 같은 원소 가운데 가장 작은 것이고, 하한은 $T$의 모든 원소보다 작거나 같은 원소 가운데 가장 큰 것이다.

$B$가 [[boolean-algebra|불 대수]]일 때 $a, b \in B$에 대하여
$$
a \le b
$$
를 "$a \vee b = b$"라는 뜻으로 정한다. 수의 크기와 같은 기호를 쓰지만 여기서는 $B$의 원소 사이의 관계이다. $a < b$는 "$a \le b$이고 $a \ne b$"를 뜻한다. $T \subseteq B$가 $\le$에 대하여 상한을 가지면 그것을 $\bigvee T$로, 하한을 가지면 그것을 $\bigwedge T$로 쓴다.

다음이 성립한다. 아래에서 $B$는 불 대수이고 $a, b, c, d \in B$이다.

1. (같은 조건 넷) $a \vee b = b$, $a \wedge b = a$, $a \wedge b' = 0$, $a' \vee b = 1$은 서로 같은 조건이다. 곧 넷 모두 $a \le b$와 같다.
2. $\le$는 $B$ 위의 부분순서이고, $0$은 $B$의 최소 원소, $1$은 최대 원소이다.
3. (상한과 하한) $a \vee b$는 $\{a, b\}$의 상한이고 $a \wedge b$는 $\{a, b\}$의 하한이다. 특히 $a \wedge b \le a \le a \vee b$이고, $a \le c$이고 $b \le c$인 것은 정확히 $a \vee b \le c$일 때이며, $c \le a$이고 $c \le b$인 것은 정확히 $c \le a \wedge b$일 때이다.
4. (여원과 순서, 단조)
   - (i) $a \le b$인 것은 정확히 $b' \le a'$일 때이다.
   - (ii) $a \le c$이고 $b \le d$이면 $a \vee b \le c \vee d$이고 $a \wedge b \le c \wedge d$이다.
   - (iii) [[duality-in-boolean-algebras|뒤집은 불 대수]] $B^{\mathrm{op}}$에서 정한 순서는 $B$의 순서를 거꾸로 한 것이다. 그래서 $B^{\mathrm{op}}$에서의 상한과 하한은 각각 $B$에서의 하한과 상한이다.
5. (여러 원소의 상한과 하한) $S, T \subseteq B$라 하자.
   - (i) $T$가 [[finite-set|유한집합]]이면 $T$는 상한과 하한을 갖는다. $\bigvee \emptyset = 0$, $\bigwedge \emptyset = 1$이고 $\bigvee \{a\} = \bigwedge \{a\} = a$이다.
   - (ii) $S$와 $T$가 상한을 가지면 $S \cup T$도 상한을 갖고 $\bigvee (S \cup T) = \bigvee S \vee \bigvee T$이다. $S$와 $T$가 하한을 가지면 $S \cup T$도 하한을 갖고 $\bigwedge (S \cup T) = \bigwedge S \wedge \bigwedge T$이다.
   - (iii) (분배법칙) $T$가 상한을 가지면 $\{a \wedge t : t \in T\}$도 상한을 갖고 그 상한은 $a \wedge \bigvee T$이다. $T$가 하한을 가지면 $\{a \vee t : t \in T\}$도 하한을 갖고 그 하한은 $a \vee \bigwedge T$이다.
   - (iv) (드 모르간) $T$가 상한을 가지면 $\{t' : t \in T\}$는 하한을 갖고 그 하한은 $(\bigvee T)'$이다. $T$가 하한을 가지면 $\{t' : t \in T\}$는 상한을 갖고 그 상한은 $(\bigwedge T)'$이다.
   - (v) (첨자로 쓰기) $I$가 유한집합이고 $i \in I$마다 $c_i \in B$가 정해져 있으면 $\{c_i : i \in I\}$는 유한집합이다. 그 상한과 하한을 $\bigvee_{i \in I} c_i$, $\bigwedge_{i \in I} c_i$로 쓴다.
6. (보기에서의 순서)
   - (i) 집합 $X$에 대하여 [[boolean-algebra-examples|불 대수의 예]]의 (1)의 $\mathscr{P}(X)$에서 $S \le T$인 것은 정확히 $S \subseteq T$일 때이고, $\mathcal{T} \subseteq \mathscr{P}(X)$의 상한은 합집합 $\bigcup \mathcal{T}$, 곧 $\mathcal{T}$의 집합 가운데 적어도 하나에 속하는 원소 전체의 집합이다.
   - (ii) 불 대수 $\{0, 1\}$에서 $a \le b$는 수의 크기와 같은 뜻이다. $T \subseteq \{0, 1\}$이면 $\bigvee T$와 $\bigwedge T$가 있고, $\bigvee T = 1$인 것은 정확히 $1 \in T$일 때이며 $\bigwedge T = 0$인 것은 정확히 $0 \in T$일 때이다.
   - (iii) 집합 $I$에 대하여 같은 항목의 (2)의 $B^I$에서 $f \le g$인 것은 정확히 모든 $i \in I$에 대하여 $f(i) \le g(i)$일 때이다. $T \subseteq B^I$이고 모든 $i \in I$에 대하여 $\{f(i) : f \in T\}$가 상한을 가지면, $i$에서의 값이 그 상한인 함수가 $T$의 상한이다. 하한에 대해서도 같다.
   - (iv) 같은 항목의 (5)의 $\operatorname{Div}(30)$에서 $d \le e$인 것은 정확히 $d \mid e$일 때이다.
:::

:::english
For elements $a, b$ of a Boolean algebra $B$, let $a \le b$ mean "$a \vee b = b$". The symbol is the one used for numbers, but here it denotes a relation between elements of $B$. We write $a < b$ for "$a \le b$ and $a \ne b$". If $T \subseteq B$ has a supremum with respect to $\le$, it is written $\bigvee T$; if it has an infimum, it is written $\bigwedge T$. Here the supremum of $T$ is the least among the elements greater than or equal to every element of $T$, and the infimum is the greatest among the elements less than or equal to every element of $T$.

The following hold, where $B$ is a Boolean algebra and $a, b, c, d \in B$.

1. (four equivalent conditions) $a \vee b = b$, $a \wedge b = a$, $a \wedge b' = 0$ and $a' \vee b = 1$ are equivalent. That is, each of them is equivalent to $a \le b$.
2. $\le$ is a partial order on $B$; $0$ is the least element of $B$ and $1$ is the greatest.
3. (supremum and infimum) $a \vee b$ is the supremum of $\{a, b\}$ and $a \wedge b$ is the infimum of $\{a, b\}$. In particular $a \wedge b \le a \le a \vee b$; $a \le c$ and $b \le c$ precisely when $a \vee b \le c$; and $c \le a$ and $c \le b$ precisely when $c \le a \wedge b$.
4. (complements and order, monotonicity)
   - (i) $a \le b$ precisely when $b' \le a'$.
   - (ii) If $a \le c$ and $b \le d$, then $a \vee b \le c \vee d$ and $a \wedge b \le c \wedge d$.
   - (iii) The order defined on the dual algebra $B^{\mathrm{op}}$ is the reverse of the order of $B$. Hence suprema and infima in $B^{\mathrm{op}}$ are, respectively, infima and suprema in $B$.
5. (suprema and infima of several elements) Let $S, T \subseteq B$.
   - (i) If $T$ is finite, then $T$ has a supremum and an infimum. Moreover $\bigvee \emptyset = 0$, $\bigwedge \emptyset = 1$ and $\bigvee \{a\} = \bigwedge \{a\} = a$.
   - (ii) If $S$ and $T$ have suprema, then so does $S \cup T$, and $\bigvee (S \cup T) = \bigvee S \vee \bigvee T$. If $S$ and $T$ have infima, then so does $S \cup T$, and $\bigwedge (S \cup T) = \bigwedge S \wedge \bigwedge T$.
   - (iii) (distributive laws) If $T$ has a supremum, then so does $\{a \wedge t : t \in T\}$, and its supremum is $a \wedge \bigvee T$. If $T$ has an infimum, then so does $\{a \vee t : t \in T\}$, and its infimum is $a \vee \bigwedge T$.
   - (iv) (De Morgan's laws) If $T$ has a supremum, then $\{t' : t \in T\}$ has an infimum, namely $(\bigvee T)'$. If $T$ has an infimum, then $\{t' : t \in T\}$ has a supremum, namely $(\bigwedge T)'$.
   - (v) (indexed notation) If $I$ is a finite set and $c_i \in B$ is given for each $i \in I$, then $\{c_i : i \in I\}$ is finite. Its supremum and infimum are written $\bigvee_{i \in I} c_i$ and $\bigwedge_{i \in I} c_i$.
6. (the order in the examples)
   - (i) For a set $X$, in the Boolean algebra $\mathscr{P}(X)$ of subsets, $S \le T$ precisely when $S \subseteq T$, and the supremum of $\mathcal{T} \subseteq \mathscr{P}(X)$ is the union $\bigcup \mathcal{T}$, that is, the set of all elements belonging to at least one of the sets in $\mathcal{T}$.
   - (ii) In the Boolean algebra $\{0, 1\}$, $a \le b$ has the same meaning as for numbers. If $T \subseteq \{0, 1\}$, then $\bigvee T$ and $\bigwedge T$ exist; $\bigvee T = 1$ precisely when $1 \in T$, and $\bigwedge T = 0$ precisely when $0 \in T$.
   - (iii) For a set $I$, in the Boolean algebra $B^I$ with operations computed value by value, $f \le g$ precisely when $f(i) \le g(i)$ for all $i \in I$. If $T \subseteq B^I$ and $\{f(i) : f \in T\}$ has a supremum for every $i \in I$, then the function whose value at $i$ is that supremum is the supremum of $T$. The same holds for infima.
   - (iv) In the Boolean algebra $\operatorname{Div}(30)$ of positive divisors of $30$, $d \le e$ precisely when $d \mid e$.
:::

## 직관

집합에서 $A \subseteq B$인 것은 합쳐도 $B$ 그대로라는 것, 곧 $A \cup B = B$와 같습니다. 예를 들어 $\{1\} \cup \{1, 2\} = \{1, 2\}$입니다. 이 말에는 원소가 나오지 않으므로 아무 불 대수에서나 "작거나 같다"의 뜻으로 삼을 수 있습니다. 명제로 읽으면 $a \le b$는 "$a$이면 $b$"에 해당합니다. (1)의 넷째 조건 $a' \vee b = 1$은 "$a$가 아니거나 $b$이다"가 늘 참이라는 말입니다.

순서를 얻고 나면 연산의 뜻이 또렷해집니다. $a \vee b$는 $a$와 $b$를 모두 덮는 것 가운데 가장 작은 것이고, $a \wedge b$는 둘 다에 들어가는 것 가운데 가장 큰 것입니다. 이렇게 읽으면 원소가 여럿이어도 순서를 정해 늘어놓을 필요 없이 집합 하나의 상한을 말할 수 있고, $\bigvee \emptyset$도 정해집니다. 아무것도 덮지 않아도 되는 것 가운데 가장 작은 것이므로 $0$입니다.

이 항목은 연산에서 출발해 순서를 얻었습니다. 거꾸로 순서에서 출발하는 이야기는 [[order-lattice|순서격자]]와 [[distributive-order-lattice|분배 순서격자]]에 있고, 유한한 분배 순서격자를 집합족으로 나타내는 정리는 [[birkhoff-representation-theorem|비르코프의 표현 정리]]입니다.

## 증명

:::idea
(1)은 흡수법칙과 드 모르간 법칙으로 네 조건을 오갑니다. (3)까지 얻으면 나머지는 상한과 하한의 뜻만으로 나오고, 하한에 대한 문장은 뒤집은 불 대수에서 읽으면 됩니다.
:::

:::hint
(1)에서 $a \wedge b' = 0$이면 $a = a \wedge (b \vee b')$을 분배법칙으로 펼쳐 보세요.
:::

:::hint
(5)의 (iii)에서 $u$가 모든 $a \wedge t$보다 크거나 같다고 하세요. $t \le u \vee a'$임을 보이면 $\bigvee T \le u \vee a'$입니다.
:::

:::proof
"법칙 ($k$)"는 [[laws-of-boolean-algebra|불 대수의 법칙]]의 ($k$)를 가리킨다. 교환법칙과 결합법칙은 따로 적지 않고 쓴다.

**(1)의 증명.** $a \vee b = b$이면 $a \wedge b = a \wedge (a \vee b) = a$이다(법칙 (3)). $a \wedge b = a$이면 $a \vee b = b \vee (b \wedge a) = b$이다(법칙 (3)). 그래서 첫째와 둘째가 같은 조건이다.

$a \wedge b = a$이면 (B5)와 법칙 (2)에 의해 $a \wedge b' = a \wedge b \wedge b' = a \wedge 0 = 0$이다. 거꾸로 $a \wedge b' = 0$이면 법칙 (9)와 (B4)에 의해 $a = (a \wedge b) \vee (a \wedge b') = (a \wedge b) \vee 0 = a \wedge b$이다. 그래서 둘째와 셋째가 같은 조건이다.

법칙 (6)과 (5)에 의해 $(a \wedge b')' = a' \vee b$이다. $a \wedge b' = 0$이면 $a' \vee b = 0' = 1$이고, $a' \vee b = 1$이면 $a \wedge b' = (a' \vee b)' = 1' = 0$이다(법칙 (5)). 그래서 셋째와 넷째가 같은 조건이다.

**(2)의 증명.** 법칙 (1)에 의해 $a \vee a = a$이므로 $a \le a$이다. $a \le b$이고 $b \le a$이면 $b = a \vee b = b \vee a = a$이다. $a \le b$이고 $b \le c$이면 $a \vee c = a \vee (b \vee c) = (a \vee b) \vee c = b \vee c = c$이므로 $a \le c$이다. 따라서 $\le$는 부분순서이다. (B4)에 의해 $0 \vee a = a$이므로 $0 \le a$이고, 법칙 (2)에 의해 $a \vee 1 = 1$이므로 $a \le 1$이다.

**(3)의 증명.** $a \vee (a \vee b) = (a \vee a) \vee b = a \vee b$이므로(법칙 (1)) $a \le a \vee b$이고, $a$와 $b$를 바꾸면 $b \le a \vee b$이다. $a \le c$이고 $b \le c$이면 $(a \vee b) \vee c = a \vee (b \vee c) = a \vee c = c$이므로 $a \vee b \le c$이다. 따라서 $a \vee b$는 $\{a, b\}$의 상한이다. 거꾸로 $a \vee b \le c$이면 (2)의 추이성에 의해 $a \le c$이고 $b \le c$이다.

(1)에 의해 $x \le y$는 $x \wedge y = x$와 같은 조건이다. $(a \wedge b) \wedge a = a \wedge b$이고 $(a \wedge b) \wedge b = a \wedge b$이므로(법칙 (1)) $a \wedge b \le a$이고 $a \wedge b \le b$이다. $c \le a$이고 $c \le b$이면 $c \wedge (a \wedge b) = (c \wedge a) \wedge b = c \wedge b = c$이므로 $c \le a \wedge b$이다. 따라서 $a \wedge b$는 $\{a, b\}$의 하한이다. 거꾸로 $c \le a \wedge b$이면 추이성에 의해 $c \le a$이고 $c \le b$이다.

**(4)의 증명.** (i) (1)에 의해 $a \le b$는 $a \wedge b' = 0$과 같은 조건이고, $b' \le a'$은 $b' \wedge (a')' = 0$과 같은 조건이다. 법칙 (5)에 의해 $(a')' = a$이므로 둘은 같은 조건이다.

(ii) $a \le c \le c \vee d$이고 $b \le d \le c \vee d$이므로 (3)에 의해 $a \vee b \le c \vee d$이다. $a \wedge b \le a \le c$이고 $a \wedge b \le b \le d$이므로 (3)에 의해 $a \wedge b \le c \wedge d$이다.

(iii) $B^{\mathrm{op}}$에서 $a$가 $b$보다 작거나 같다는 것은 $B$의 연산으로 $a \wedge b = b$라는 것이고, (1)에 의해 이것은 $b \le a$이다. 둘째 문장은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (1)이다.

**(5)의 증명.** (ii), (iii), (iv), (i), (v)의 순서로 보인다. 상한과 하한은 있으면 하나뿐이다(같은 항목의 (2)).

(ii) $s = \bigvee S$, $t = \bigvee T$라 하자. $S \cup T$의 원소는 $s$나 $t$보다 작거나 같으므로 (3)에 의해 $s \vee t$보다 작거나 같다. $u$가 $S \cup T$의 모든 원소보다 크거나 같으면 $s \le u$이고 $t \le u$이므로 $s \vee t \le u$이다. 따라서 $s \vee t$는 $S \cup T$의 상한이다. 하한에 대한 문장은 $B^{\mathrm{op}}$에서 상한에 대한 문장을 쓴 것이다((4)의 (iii)).

(iii) $s = \bigvee T$라 하자. $t \in T$이면 $t \le s$이므로 (4)의 (ii)에 의해 $a \wedge t \le a \wedge s$이다. $u \in B$가 모든 $t \in T$에 대하여 $a \wedge t \le u$를 만족한다고 하자. $t \in T$이면 법칙 (9)에 의해 $t = (t \wedge a) \vee (t \wedge a')$이고, $t \wedge a \le u$, $t \wedge a' \le a'$이므로 (4)의 (ii)에 의해 $t \le u \vee a'$이다. 따라서 $s \le u \vee a'$이고, (4)의 (ii), (B3), (B5), (B4), (3)에 의해
$$
\begin{aligned}
a \wedge s &\le a \wedge (u \vee a') \\
&= (a \wedge u) \vee (a \wedge a') \\
&= a \wedge u \le u
\end{aligned}
$$
이다. 그러므로 $a \wedge s$는 $\{a \wedge t : t \in T\}$의 상한이다. 하한에 대한 문장은 $B^{\mathrm{op}}$에서 상한에 대한 문장을 쓴 것이다.

(iv) $s = \bigvee T$라 하자. $t \in T$이면 $t \le s$이므로 (4)의 (i)에 의해 $s' \le t'$이다. $u \in B$가 모든 $t \in T$에 대하여 $u \le t'$을 만족한다고 하자. (4)의 (i)과 법칙 (5)에 의해 모든 $t \in T$에 대하여 $t \le u'$이므로 $s \le u'$이고, 다시 (4)의 (i)과 법칙 (5)에 의해 $u \le s'$이다. 따라서 $s'$은 $\{t' : t \in T\}$의 하한이다. 둘째 문장은 $B^{\mathrm{op}}$에서 첫째 문장을 쓴 것이다.

(i) $B$의 모든 원소가 $\emptyset$의 상계이므로 $\bigvee \emptyset$은 $B$의 최소 원소 $0$이다. $a \le a$이고 $a \le u$인 모든 $u$가 $a$보다 크거나 같으므로 $\bigvee \{a\} = a$이다. $T$가 원소를 $n$개 가지면 상한을 갖는다는 것을 정수 $n \ge 0$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 $T = \emptyset$이다([[finite-set|유한집합과 원소의 개수]]의 (F2)). $n$일 때 성립한다고 하고 $T$가 원소를 $n + 1$개 갖는다고 하자. 전단사 $h : \{1, \dots, n + 1\} \to T$가 있으므로 $x = h(n + 1)$은 $T$의 원소이다. $T - \{x\}$는 원소를 $n$개 가지므로([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)) 귀납 가정에 의해 상한을 갖고, $T = (T - \{x\}) \cup \{x\}$는 (ii)에 의해 상한을 갖는다. 하한에 대한 문장은 이것을 $B^{\mathrm{op}}$에서 쓴 것이다. $B^{\mathrm{op}}$의 $0$은 $B$의 $1$이므로 $\bigwedge \emptyset = 1$이다.

(v) $\{c_i : i \in I\}$는 $i$에 $c_i$를 대응시키는 함수 $I \to B$의 치역이므로 유한집합이다([[image-of-finite-set|유한집합의 상]]의 (1)). (i)에 의해 상한과 하한이 있다.

**(6)의 증명.** (i) $S \cup T = T$인 것은 정확히 $S$의 원소가 모두 $T$의 원소일 때, 곧 $S \subseteq T$일 때이다. 그래서 $\le$는 $\subseteq$이고, 상한이 합집합이라는 것은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (10)의 (ii)이다.

(ii) $0 \vee 0 = 0$, $0 \vee 1 = 1$, $1 \vee 1 = 1$이고 $1 \vee 0 = 1 \ne 0$이므로 $a \le b$가 성립하지 않는 것은 $a = 1$, $b = 0$일 때뿐이다. 이것은 수의 크기와 같다. $T \subseteq \{0, 1\}$이라 하자. $1 \in T$이면 $1$은 최대 원소이므로 $T$의 상한이다. $1 \notin T$이면 $T \subseteq \{0\}$이고 $0$은 $T$의 상계이면서 최소 원소이므로 상한은 $0$이다. $0 \in T$이면 $0$은 최소 원소이므로 $T$의 하한이다. $0 \notin T$이면 $T \subseteq \{1\}$이고 $1$은 $T$의 하계이면서 최대 원소이므로 하한은 $1$이다.

(iii) $f \vee g = g$인 것은 정확히 모든 $i \in I$에 대하여 $f(i) \vee g(i) = g(i)$일 때이므로 첫째 문장을 얻는다. $i \in I$마다 $s(i) = \bigvee \{f(i) : f \in T\}$라 하자. $f \in T$이면 모든 $i$에서 $f(i) \le s(i)$이므로 $f \le s$이다. $u \in B^I$가 모든 $f \in T$에 대하여 $f \le u$이면 $i$마다 $u(i)$는 $\{f(i) : f \in T\}$의 상계이므로 $s(i) \le u(i)$이고, 따라서 $s \le u$이다. 그러므로 $s$는 $T$의 상한이다. 값마다 계산하는 연산의 식에 의해 $(B^I)^{\mathrm{op}}$는 $(B^{\mathrm{op}})^I$와 같은 불 대수이므로, 하한에 대한 문장은 $B^{\mathrm{op}}$에서 상한에 대한 문장을 쓴 것이다((4)의 (iii)).

(iv) $d = N_S$, $e = N_T$라 하자($S, T \subseteq \{2, 3, 5\}$). [[boolean-algebra-examples|불 대수의 예]]의 (5)의 (iii)과 (i)에 의해 $d \vee e = e$는 $N_{S \cup T} = N_T$, 곧 $S \cup T = T$와 같은 조건이고, 이것은 $S \subseteq T$와 같다. 같은 (5)의 (ii)에 의해 이것은 $d \mid e$와 같은 조건이다.
:::

## 예시와 반례

:::example[네 조건을 하나씩 확인하기]
$\{0, 1\}^3$에서 $a = 010$, $b = 110$이라 합시다. 자리마다 $a$의 값이 $b$의 값보다 작거나 같으므로 (6)의 (iii)과 (ii)에 의해 $a \le b$입니다. (1)의 네 조건을 직접 계산하면 다음과 같습니다.

- $a \vee b = 110 = b$
- $a \wedge b = 010 = a$
- $b' = 001$이므로 $a \wedge b' = 000 = 0$
- $a' = 101$이므로 $a' \vee b = 111 = 1$
:::

:::example[30의 약수에서 여러 원소의 상한]
$\operatorname{Div}(30)$에서 $T = \{2, 3\}$과 $a = 15$로 (5)의 (iii)을 확인합니다. 순서는 나누어떨어짐이므로 $\bigvee T = 6$이고 $a \wedge \bigvee T = \gcd(15, 6) = 3$입니다. 한편 $a \wedge 2 = 1$, $a \wedge 3 = 3$이므로 $\{a \wedge t : t \in T\} = \{1, 3\}$이고 그 상한은 $3$입니다.
:::

:::counterexample[견줄 수 없는 두 원소]
불 대수의 순서는 전순서가 아닐 수 있습니다. $\mathscr{P}(\{1, 2\})$에서 $\{1\} \cup \{2\} = \{1, 2\}$는 $\{1\}$도 $\{2\}$도 아니므로 $\{1\} \le \{2\}$도 $\{2\} \le \{1\}$도 성립하지 않습니다. 그래서 "$a \le b$가 아니다"에서 "$b \le a$이다"를 끌어내면 안 됩니다.
:::

## 확인 질문

:::check[a ≤ b 이고 a ≤ b′ 이면 a 는 무엇인가?]
(3)에 의해 $a \le b \wedge b' = 0$이고, $0$은 최소 원소이므로 $a = 0$입니다.
:::

:::check[a ∧ c ≤ b 인 것과 a ≤ b ∨ c′ 인 것은 같은 조건인가?]
같습니다. (1)의 셋째 조건으로 바꾸면 앞의 것은 $a \wedge c \wedge b' = 0$입니다. 뒤의 것은 $a \wedge (b \vee c')' = 0$인데, 드 모르간 법칙에 의해 $(b \vee c')' = b' \wedge c$이므로 $a \wedge b' \wedge c = 0$입니다. 두 조건이 같습니다.
:::
