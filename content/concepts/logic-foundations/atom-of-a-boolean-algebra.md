---
title: 불 대수의 원자
title_en: Atoms of a Boolean Algebra
aliases: [원자(불 대수), atom of a Boolean algebra, minimal nonzero element]
kind: definition
field: logic-foundations
msc: ["06E05"]
level: undergrad
summary: 불 대수에서 0이 아니면서 0과의 사이에 다른 원소가 없는 원소를 원자라 한다. 원자는 어떤 원소와 그 여원 가운데 정확히 하나의 아래에 있으며, 유한 불 대수에서는 0이 아닌 원소마다 그 아래에 원자가 있다.
requires: [set, subset, set-operations, power-set, function, number-of-functions, finite-set, subset-of-finite-set, number-of-elements-is-unique, well-ordering-principle, mathematical-induction, divisibility, even-and-odd, bounds-in-a-partially-ordered-set, boolean-algebra, boolean-algebra-examples, laws-of-boolean-algebra, order-of-a-boolean-algebra, boolean-algebra-isomorphism]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.4절의 첫머리, S134.xml:21–23, 정의 Atom, S134.xml:25–27, 그 뒤의 글, S134.xml:43–55, 연습문제 1번과 2번, S134.xml:110–156, 7번, S134.xml:238–253, 10번, S134.xml:259–260; 13.5절 연습문제 3번, S135.xml:107–118"
    checked: original
    note: "출처는 0이 아닌 a 가운데 모든 x에서 x ∧ a가 a이거나 0인 것을 원자라 정의하고, 이것이 0 바로 위의 원소라는 것은 증명할 수 있다고 적어 연습문제 10번으로 둔다. 이 항목은 0 바로 위의 원소라는 쪽을 정의로 삼고 둘이 같은 조건임을 (1)에서 보인다. 출처는 멱집합의 원자가 원소 하나짜리 집합이라는 것과 30의 약수의 원자가 2, 3, 5라는 것을 적는다((6)). 13.5절 연습문제 3번의 답은 길이 n인 0과 1의 열 가운데 1이 꼭 한 번 나오는 것이 원자라고 적는다((6)). 예시 '원자인지 확인하기'는 출처가 2에서 보이고 연습문제 1번이 3과 5에서 시키는 확인과 같은 종류이다. FC(ℕ)의 원자를 묻는 확인 질문의 불 대수는 연습문제 7번의 답에 나오는 집합족이다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Order/Atoms.lean:77–78 (IsAtom), :251 (IsAtom.inf_eq_bot_of_ne); Mathlib/Order/Atoms/Finite.lean:80 (Finite.to_isAtomic)"
    checked: original
    note: "최소 원소가 있는 순서에서 최소 원소가 아니면서 그보다 작은 것은 최소 원소뿐인 원소를 원자라 한다. 둘째는 (3), 셋째는 (4)에 해당하는 사실이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$B$가 [[boolean-algebra|불 대수]]이고, 순서 $\le$와 상한 $\bigvee T$가 [[order-of-a-boolean-algebra|불 대수의 순서]]의 것이라 하자. $p \in B$가 $B$의 **원자**(atom)인 것은 정확히 $p \ne 0$이고, $c \le p$인 모든 $c \in B$에 대하여 $c = 0$이거나 $c = p$일 때이다. $B$의 원자 전체의 집합을 $\operatorname{At}(B)$로 쓴다.

다음이 성립한다.

1. (같은 조건) $p \in B$이고 $p \ne 0$이면 다음 셋은 서로 같은 조건이다.
   - (i) $p$는 원자이다.
   - (ii) 모든 $b \in B$에 대하여 $p \wedge b = 0$이거나 $p \wedge b = p$이다.
   - (iii) 모든 $b \in B$에 대하여 $p \le b$와 $p \le b'$ 가운데 정확히 하나가 성립한다.
2. (원자와 연산) $p$가 $B$의 원자이고 $a, b \in B$, $T \subseteq B$라 하자.
   - (i) $p \le a \vee b$인 것은 정확히 $p \le a$이거나 $p \le b$일 때이다.
   - (ii) $p \le a \wedge b$인 것은 정확히 $p \le a$이고 $p \le b$일 때이다.
   - (iii) $p \le b'$인 것은 정확히 $p \le b$가 성립하지 않을 때이다.
   - (iv) $T$가 상한을 가질 때($T$가 유한집합이면 늘 그렇다), $p \le \bigvee T$인 것은 정확히 $p \le t$인 $t \in T$가 있을 때이다.
3. $p$와 $q$가 $B$의 서로 다른 원자이면 $p \wedge q = 0$이다. $p$, $q$가 원자이고 $p \le q$이면 $p = q$이다.
4. (유한한 경우) $B$가 [[finite-set|유한집합]]이면, $b \ne 0$인 모든 $b \in B$에 대하여 $p \le b$인 원자 $p$가 있다.
5. (동형) $f : B \to C$가 [[boolean-algebra-isomorphism|불 대수의 동형]]이면, $p \in B$가 $B$의 원자인 것은 정확히 $f(p)$가 $C$의 원자일 때이다.
6. (보기) [[boolean-algebra-examples|불 대수의 예]]의 불 대수에 대하여 다음이 성립한다.
   - (i) 집합 $X$에 대하여 $\mathscr{P}(X)$의 원자는 정확히 $\{x\}$($x \in X$)들이다.
   - (ii) 집합 $I$에 대하여 $\{0, 1\}^I$의 원자는 정확히 값이 $1$인 곳이 하나뿐인 함수들이다. 특히 정수 $n \ge 0$에 대하여 $\{0, 1\}^n$의 원자는 $1$이 정확히 한 번 나오는 열이고 모두 $n$개이다.
   - (iii) $\operatorname{Div}(30)$의 원자는 정확히 $2$, $3$, $5$이다.
:::

:::english
Let $B$ be a Boolean algebra, with its order $\le$ and with $\bigvee T$ denoting suprema. An element $p \in B$ is an **atom** of $B$ precisely when $p \ne 0$ and every $c \in B$ with $c \le p$ satisfies $c = 0$ or $c = p$. The set of all atoms of $B$ is written $\operatorname{At}(B)$.

The following hold.

1. (equivalent conditions) If $p \in B$ and $p \ne 0$, then the following three are equivalent.
   - (i) $p$ is an atom.
   - (ii) For every $b \in B$, $p \wedge b = 0$ or $p \wedge b = p$.
   - (iii) For every $b \in B$, exactly one of $p \le b$ and $p \le b'$ holds.
2. (atoms and the operations) Let $p$ be an atom of $B$, $a, b \in B$ and $T \subseteq B$.
   - (i) $p \le a \vee b$ precisely when $p \le a$ or $p \le b$.
   - (ii) $p \le a \wedge b$ precisely when $p \le a$ and $p \le b$.
   - (iii) $p \le b'$ precisely when $p \le b$ does not hold.
   - (iv) If $T$ has a supremum (as is always so when $T$ is finite), then $p \le \bigvee T$ precisely when there is $t \in T$ with $p \le t$.
3. If $p$ and $q$ are distinct atoms of $B$, then $p \wedge q = 0$. If $p$, $q$ are atoms and $p \le q$, then $p = q$.
4. (the finite case) If $B$ is finite, then for every $b \in B$ with $b \ne 0$ there is an atom $p$ with $p \le b$.
5. (isomorphisms) If $f : B \to C$ is an isomorphism of Boolean algebras, then $p \in B$ is an atom of $B$ precisely when $f(p)$ is an atom of $C$.
6. (examples)
   - (i) For a set $X$, the atoms of $\mathscr{P}(X)$ are precisely the sets $\{x\}$ with $x \in X$.
   - (ii) For a set $I$, the atoms of $\{0, 1\}^I$ are precisely the functions that take the value $1$ at exactly one place. In particular, for an integer $n \ge 0$, the atoms of $\{0, 1\}^n$ are the sequences in which $1$ occurs exactly once, and there are $n$ of them.
   - (iii) The atoms of $\operatorname{Div}(30)$ are precisely $2$, $3$ and $5$.
:::

## 직관

$\mathscr{P}(\{1, 2, 3\})$에서 공집합이 아닌 것 가운데 더 줄일 수 없는 것은 $\{1\}$, $\{2\}$, $\{3\}$입니다. $\{1, 2\}$는 아래에 $\{1\}$이 있어 아직 줄일 수 있습니다. 이렇게 $0$ 바로 위에 있어 더 쪼갤 수 없는 원소가 원자입니다.

원자는 원소가 보이지 않는 불 대수에서 "점"의 구실을 합니다. 점 하나는 집합 $S$ 안에 있거나 밖에 있거나 둘 가운데 정확히 하나입니다. (1)의 (iii)이 바로 그 말입니다. $\{1, 2\}$는 점이 아니어서 $S = \{1, 3\}$ 안에도, 그 여집합 $\{2\}$ 안에도 들어가지 못합니다. (2)는 점이 합집합, 교집합, 여집합에 드는 조건과 똑같이 생겼습니다.

"원자"라는 말은 다른 강의에도 나옵니다. [[geometric-lattice|기하 순서격자]]의 원자는 최소 원소 바로 위의 원소라는 같은 뜻이고, 모형론의 [[atomic-model|원자 모형]]은 다른 말입니다.

## 증명

:::idea
원자 $p$와 아무 $b$를 $\wedge$로 묶으면 $p$보다 작거나 같으므로 $0$이거나 $p$입니다. 앞의 것은 $p \le b'$, 뒤의 것은 $p \le b$와 같은 말입니다. 유한한 경우에 원자를 찾으려면 아래에 있는 원소가 가장 적은 것을 잡습니다.
:::

:::hint
$p \wedge b = 0$이 $p \le b'$과 같은 조건이라는 것은 불 대수의 순서의 (1)에서 나옵니다.
:::

:::hint
(4)에서는 $c \ne 0$이고 $c \le b$인 $c$마다 $c$보다 작거나 같은 원소의 개수를 세어 보세요.
:::

:::proof
"순서 ($k$)"는 [[order-of-a-boolean-algebra|불 대수의 순서]]의 ($k$)를, "법칙 ($k$)"는 [[laws-of-boolean-algebra|불 대수의 법칙]]의 ($k$)를 가리킨다. 모든 $x, b \in B$에 대하여 다음 두 가지를 쓴다.

- (가) $x \wedge b = x$인 것은 정확히 $x \le b$일 때이다(순서 (1)).
- (나) $x \wedge b = 0$인 것은 정확히 $x \le b'$일 때이다. 순서 (1)을 $x$와 $b'$에 쓰면 $x \le b'$은 $x \wedge (b')' = 0$과 같고, $(b')' = b$이다(법칙 (5)).

**(1)의 증명.** $p \ne 0$이라 하자.

(i)이면 (ii)이다: $p \wedge b \le p$이므로(순서 (3)) 원자의 정의에 의해 $p \wedge b$는 $0$이거나 $p$이다.

(ii)이면 (iii)이다: (가)와 (나)에 의해 $p \le b$이거나 $p \le b'$이다. 둘 다 성립하면 $p \wedge b = p$이고 $p \wedge b = 0$이라 $p = 0$이 되어 가정에 어긋난다.

(iii)이면 (i)이다: $c \le p$이고 $c \ne 0$이라 하자. $p \le c'$이면 $c \le p \le c'$이므로 (가)에 의해 $c = c \wedge c' = 0$이 되어 모순이다. 따라서 (iii)에 의해 $p \le c$이고, $c \le p$와 함께 $c = p$이다.

**(2)의 증명.** (iii)은 (1)의 (iii)이고, (ii)는 순서 (3)이다.

(iv) $s = \bigvee T$라 하자. $p \le t$인 $t \in T$가 있으면 $p \le t \le s$이다. 거꾸로 $p \le s$이고, $p \le t$인 $t \in T$가 없다고 하자. $t \in T$이면 (iii)에 의해 $p \le t'$이고, 순서 (4)의 (i)과 법칙 (5)에 의해 $t \le p'$이다. 그래서 $p'$은 $T$의 상계이고 $s \le p'$이며, $p \le s \le p'$이 된다. (가)에 의해 $p = p \wedge p' = 0$이 되어 $p \ne 0$에 어긋난다. 유한집합이 상한을 갖는 것은 순서 (5)의 (i)이다.

(i) 순서 (3)에 의해 $a \vee b = \bigvee \{a, b\}$이므로 (iv)를 $T = \{a, b\}$에 쓴 것이다.

**(3)의 증명.** $p \le q$이면 $q$가 원자이고 $p \ne 0$이므로 $p = q$이다. $p \ne q$이면 $p \le q$가 아니므로 (2)의 (iii)에 의해 $p \le q'$이고, (나)에 의해 $p \wedge q = 0$이다.

**(4)의 증명.** $c \in B$에 대하여 $D(c) = \{d \in B : d \le c\}$라 하자. $B$가 유한집합이므로 $D(c)$는 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). [[number-of-elements-is-unique|원소의 개수]] $|D(c)|$ 가운데 $c \ne 0$이고 $c \le b$인 $c$에 대한 것 전체의 집합은 $0$ 이상인 정수의 집합이고, $c = b$인 것이 있으므로 공집합이 아니다. 따라서 가장 작은 것이 있다([[well-ordering-principle|정렬 원리]]의 (가)). $p \ne 0$, $p \le b$이고 $|D(p)|$가 그 가장 작은 값이라 하자.

$e \le p$이고 $e \ne 0$이라 하자. $e \ne p$라고 가정하면, 추이성에 의해 $D(e) \subseteq D(p)$이다. $p \in D(p)$이지만 $p \notin D(e)$이다. $p \le e$이면 $e \le p$와 함께 $e = p$가 되기 때문이다. 그래서 $|D(e)| < |D(p)|$이다([[subset-of-finite-set|유한집합의 부분집합]]의 (2)). 그런데 $e \ne 0$이고 $e \le p \le b$이므로 $|D(p)|$가 가장 작다는 것에 어긋난다. 따라서 $e = p$이고, $p$는 원자이다.

**(5)의 증명.** $f(0) = 0$이고 $f$가 단사이므로 $p \ne 0$인 것은 정확히 $f(p) \ne 0$일 때이다. $C$의 원소는 모두 $f(c)$($c \in B$) 꼴이고, [[boolean-algebra-isomorphism|불 대수의 준동형과 동형]]의 (3)의 (ii)에 의해 $f(c) \le f(p)$인 것은 정확히 $c \le p$일 때이다. 또 $f(c) = 0$인 것은 정확히 $c = 0$일 때이고 $f(c) = f(p)$인 것은 정확히 $c = p$일 때이다. 따라서 원자의 조건이 $p$와 $f(p)$에서 같다.

**(6)의 증명.** (i) 순서 (6)의 (i)에 의해 $\mathscr{P}(X)$의 순서는 $\subseteq$이고 $0 = \emptyset$이다. $x \in X$이면 $\{x\} \ne \emptyset$이고 $\{x\}$의 부분집합은 $\emptyset$과 $\{x\}$뿐이므로 $\{x\}$는 원자이다. 거꾸로 $P$가 원자이면 $P \ne \emptyset$이므로 $x \in P$인 $x$가 있고, $\{x\} \subseteq P$이며 $\{x\} \ne \emptyset$이므로 $\{x\} = P$이다.

(ii) $S \subseteq I$에 $c_S$를 대응시키는 것은 $\mathscr{P}(I)$에서 $\{0, 1\}^I$로의 동형이다([[boolean-algebra-isomorphism|불 대수의 준동형과 동형]]의 (4)의 (i)). (5)와 (i)에 의해 $\{0, 1\}^I$의 원자는 정확히 $c_{\{i\}}$($i \in I$)들, 곧 값이 $1$인 곳이 $i$ 하나뿐인 함수들이다. $i$에 $c_{\{i\}}$를 대응시키는 것은 $I$에서 원자 전체의 집합으로의 전단사이므로, $I = \{1, \dots, n\}$이면 원자는 $n$개이다([[finite-set|유한집합과 원소의 개수]]의 (F2), (F4)).

(iii) $S$에 $N_S$를 대응시키는 것은 $\mathscr{P}(\{2, 3, 5\})$에서 $\operatorname{Div}(30)$으로의 동형이다(같은 항목의 (4)의 (iii)). (5)와 (i)에 의해 원자는 $N_{\{2\}} = 2$, $N_{\{3\}} = 3$, $N_{\{5\}} = 5$이다.
:::

## 예시와 반례

:::example[원자인지 확인하기]
$\operatorname{Div}(30)$에서 $5$와 $10$을 (1)의 (ii)로 견주어 봅시다. 불 대수의 $0$은 수 $1$입니다.

- $5$와의 최대공약수는 $b = 1, 2, 3, 6$이면 $1$, $b = 5, 10, 15, 30$이면 $5$입니다. 늘 $1$이거나 $5$이므로 $5$는 원자입니다.
- $10 \wedge 6 = \gcd(10, 6) = 2$는 $1$도 $10$도 아니므로 $10$은 원자가 아닙니다.
:::

:::example[부분 불 대수의 원자는 원소가 여럿인 집합일 수 있다]
$C = \{\emptyset, \{1, 2\}, \{3, 4\}, \{1, 2, 3, 4\}\}$는 $\mathscr{P}(\{1, 2, 3, 4\})$의 부분 불 대수입니다. $\{1, 2\}$와 $\{3, 4\}$의 합집합은 전체, 교집합은 공집합이고 서로 여집합이기 때문입니다. $C$ 안에서 $\{1, 2\}$보다 작은 것은 $\emptyset$뿐이므로 $\{1, 2\}$는 $C$의 원자입니다. 같은 집합이 $\mathscr{P}(\{1, 2, 3, 4\})$에서는 원자가 아닙니다. 원자인지는 어느 불 대수에서 보는지에 달려 있습니다.
:::

:::counterexample[유한하지 않으면 원자가 하나도 없을 수 있다]
(4)에서 유한하다는 가정을 빼면 결론이 성립하지 않는 불 대수가 있습니다. 정수의 집합 $S \subseteq \mathbb{Z}$가 자연수 $N$을 주기로 갖는다는 것을 "모든 정수 $x$에 대하여 $x \in S$인 것은 정확히 $x + N \in S$일 때이다"로 정하고, 주기를 적어도 하나 갖는 $S$ 전체의 집합을 $\mathcal{M}$이라 합시다.

**$\mathcal{M}$은 $\mathscr{P}(\mathbb{Z})$의 부분 불 대수입니다.** $\emptyset$과 $\mathbb{Z}$는 $1$을 주기로 갖습니다. $S$가 $N$을 주기로 가지면 $\mathbb{Z} - S$도 그렇고, 주기의 조건을 $k$번 되풀이하면([[mathematical-induction|수학적 귀납법]]) 모든 자연수 $k$에 대하여 $kN$도 $S$의 주기입니다. 그래서 $S$가 $N$을, $T$가 $M$을 주기로 가지면 둘 다 $NM$을 주기로 갖고, $S \cup T$와 $S \cap T$도 $NM$을 주기로 갖습니다.

**$\mathcal{M}$에는 원자가 없습니다.** $S \in \mathcal{M}$, $S \ne \emptyset$이라 하고 $N$을 $S$의 주기, $x$를 $S$의 원소라 합시다. $R = \{y \in S : 2N \mid y - x\}$라 하면 $S$도 "$2N \mid y - x$"라는 조건도 $2N$을 주기로 가지므로 $R \in \mathcal{M}$이고, $x \in R$이므로 $R \ne \emptyset$입니다. $x + N \in S$이지만, $N = 2Nk$인 정수 $k$가 있으면 $1 = 2k$가 되어 $1$이 [[even-and-odd|짝수]]가 되므로 $2N$은 $N$을 나누지 않고, $x + N \notin R$입니다. 따라서 $R \subseteq S$이고 $R$은 $\emptyset$도 $S$도 아니므로 $S$는 원자가 아닙니다.
:::

## 확인 질문

:::check[1이 원자인 불 대수의 원소는 몇 개인가?]
두 개입니다. 모든 $b \in B$에 대하여 $b \le 1$이므로 $1$이 원자이면 $b$는 $0$이거나 $1$이고, 원자는 $0$이 아니므로 $0 \ne 1$입니다. 거꾸로 원소가 $0$과 $1$ 둘뿐이면 $1$은 원자입니다.
:::

:::check[ℕ 의 부분집합 가운데 유한하거나 여집합이 유한한 것의 불 대수 FC(ℕ) 의 원자는 무엇인가?]
$\{n\}$($n \in \mathbb{N}$)들입니다. $\{n\}$은 유한집합이라 $\mathrm{FC}(\mathbb{N})$에 속하고, 부분집합이 $\emptyset$과 $\{n\}$뿐이므로 원자입니다. 거꾸로 $P$가 원자이면 $n \in P$인 $n$이 있고, $\{n\}$은 $\mathrm{FC}(\mathbb{N})$의 원소이면서 $P$의 부분집합이므로 $\{n\} = P$입니다.
:::
