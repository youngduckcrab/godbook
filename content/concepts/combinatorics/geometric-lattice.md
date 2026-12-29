---
title: 기하 순서격자
title_en: Geometric Lattices
aliases: [기하 순서격자, 기하격자, 순서격자의 원자, geometric lattice, semimodular lattice]
kind: definition
field: combinatorics
msc: ["06C10", "05B35"]
level: undergrad
summary: 유한 순서격자에서 모든 원소가 원자들의 상한이고, 두 원소의 하한이 한쪽의 바로 아래이면 상한은 다른 쪽의 바로 위일 때 이것을 기하 순서격자라 한다. 이 두 조건에서 두 원소 사이의 덮는 열의 길이가 모두 같다는 것과, 그 길이로 정한 랭크가 준모듈러 부등식을 만족한다는 것을 증명한다.
requires: [order-lattice, covering-relation-and-hasse-diagram, partial-order, incidence-algebra, finite-set, prime-number, well-ordering-principle, mathematical-induction, order-lattice-examples]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.2 Lattices, Geometric Lattices, p.66"
    checked: original
    note: "모든 원소가 원자들의 상한이라는 조건은 같고, 다른 조건은 랭크의 부등식 또는 두 원소가 모두 하한을 덮는 경우의 조건으로 적는다. 두 꼴이 같다고만 적고 증명하지 않는다. Example 4.2.6 이 원소 셋의 부분집합 전체와 원소 셋의 분할 전체를 기하인 예로, 사슬을 기하가 아닌 예로 든다. 예시 '부분집합 전체와 가운데가 나란한 순서격자'의 두 순서격자는 이것과 겹친다(원소 셋의 분할 전체는 가운데가 셋인 순서격자와 순서동형이다). 기하가 아닌 예로 든 것은 원소가 넷인 사슬이고, 확인 질문 '원소가 셋인 사슬은 두 조건 가운데 어느 것을 어기는가?'가 같은 종류이다."
  - ref: godsil-introduction-to-the-moebius-function
    loc: "14 Geometric Lattices, p.22–23 (정의), Lemma 14.1, 14.2 p.23"
    checked: original
    note: "여기의 정의와 같은 두 조건으로 정한다. (3)은 Lemma 14.2 의 한 방향이고, (4)는 p.23 의 연습문제이다. 두 보조정리에는 증명이 없어서 (1)–(5)의 증명은 이 항목에서 적었다. 이 강의록은 원자를 point 라고도 부른다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 출처 메모의 번호와 쪽수, 인용 번호를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
순서격자, $x \vee y$, $x \wedge y$, 최소 원소 $0_L$, 최대 원소 $1_L$, 유한 순서격자의 부분집합의 상한 $\sup S$는 [[order-lattice|순서격자]]의 것이고, $x \lessdot y$와 $\lessdot$로 이은 열과 그 길이는 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], 제한한 순서와 엄격한 부분 $\prec$는 [[partial-order|부분순서와 전순서]], 구간 $[x, y]$는 [[incidence-algebra|입사대수]]의 것이다. [[finite-set|유한집합]] $S$의 원소의 개수를 $|S|$로 쓴다. 아래에서 $(L, \preceq)$는 순서격자이고 $L$은 유한집합이다.

**원자.** $a \in L$이고 $0_L \lessdot a$이면 $a$를 $L$의 **원자**(atom)라 한다. 논리식의 원자식과는 다른 말이다. $x \in L$마다 $x$ 이하인 원자 전체의 집합을 $\operatorname{At}_L(x)$로 쓴다.

**기하 순서격자.** $L$이 **기하 순서격자**(geometric lattice)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (ㄱ) 모든 $x \in L$에서 $x = \sup \operatorname{At}_L(x)$이다.
- (ㄴ) $x, y \in L$이고 $x \wedge y \lessdot x$이면 $y \lessdot x \vee y$이다.

$x$가 원자로 이루어진 어떤 집합 $S$의 상한이면 $S \subseteq \operatorname{At}_L(x)$이므로 $x \preceq \sup \operatorname{At}_L(x) \preceq x$이다. 따라서 (ㄱ)은 모든 원소가 원자로 이루어진 어떤 집합의 상한이라는 것과 같다. $\sup \emptyset = 0_L$이므로 $x = 0_L$에서는 늘 성립한다.

다음이 성립한다. 아래에서 $L$은 기하 순서격자이고 $x, y, a, b, c \in L$이다.

1. (상한과 덮는 관계)
   - (i) $a \lessdot b$이면 $a \vee c = b \vee c$이거나 $a \vee c \lessdot b \vee c$이다.
   - (ii) $p$가 원자이고 $p \preceq c$가 아니면 $c \lessdot c \vee p$이다.
2. (랭크)
   - (i) $x \preceq y$이면 $x$에서 $y$까지 $\lessdot$로 이은 열은 길이가 모두 같다.
   - (ii) $0_L$에서 $x$까지 $\lessdot$로 이은 열의 공통의 길이를 $\rho_L(x)$로 쓰고 $x$의 **랭크**(rank)라 한다. $\rho_L(0_L) = 0$이고, $x \preceq y$이면 $x$에서 $y$까지 $\lessdot$로 이은 열의 길이는 $\rho_L(y) - \rho_L(x)$이다. $x \prec y$이면 $\rho_L(x) < \rho_L(y)$이다. $x \lessdot y$인 것은 정확히 $x \preceq y$이고 $\rho_L(y) = \rho_L(x) + 1$일 때이다.
3. (준모듈러 부등식)
   $$
   \begin{aligned}
   &\rho_L(x \vee y) + \rho_L(x \wedge y) \\
   &\quad \le \rho_L(x) + \rho_L(y)
   \end{aligned}
   $$
   이다.
4. (구간) $x \preceq y$이면 구간 $I = [x, y]$는 제한한 순서로 기하 순서격자이고, 두 원소의 상한과 하한은 $L$에서의 것과 같다. $0_I = x$, $1_I = y$이고, $z \in I$에서 $\rho_I(z) = \rho_L(z) - \rho_L(x)$이다.
5. (원자의 집합의 상한) $S$가 원자로 이루어진 집합이면 $\rho_L(\sup S) \le |S|$이다. $p$와 $q$가 서로 다른 원자이면 $\rho_L(p \vee q) = 2$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Lattices, $x \vee y$, $x \wedge y$, the least element $0_L$, the greatest element $1_L$ and the supremum $\sup S$ of a subset of a finite lattice are as in the entry on lattices in the sense of order theory, $x \lessdot y$, sequences linked by $\lessdot$ and their length as in the entry on the covering relation and Hasse diagrams, restricted orders and the strict part $\prec$ as in the entry on partial and total orders, and intervals $[x, y]$ as in the entry on incidence algebras. Write $|S|$ for the number of elements of a finite set $S$. Below, $(L, \preceq)$ is a lattice and $L$ is a finite set.

**Atoms.** If $a \in L$ and $0_L \lessdot a$, then $a$ is called an **atom** of $L$. This is different from atomic formulas in logic. For $x \in L$, write $\operatorname{At}_L(x)$ for the set of all atoms below or equal to $x$.

**Geometric lattices.** $L$ is a **geometric lattice** if and only if the following two conditions hold.

- (ㄱ) $x = \sup \operatorname{At}_L(x)$ for every $x \in L$.
- (ㄴ) If $x, y \in L$ and $x \wedge y \lessdot x$, then $y \lessdot x \vee y$.

If $x$ is the supremum of some set $S$ consisting of atoms, then $S \subseteq \operatorname{At}_L(x)$, so $x \preceq \sup \operatorname{At}_L(x) \preceq x$. Hence (ㄱ) says the same as that every element is the supremum of some set consisting of atoms. Since $\sup \emptyset = 0_L$, it always holds for $x = 0_L$.

The following hold. Below, $L$ is a geometric lattice and $x, y, a, b, c \in L$.

1. (Suprema and the covering relation)
   - (i) If $a \lessdot b$, then $a \vee c = b \vee c$ or $a \vee c \lessdot b \vee c$.
   - (ii) If $p$ is an atom and $p \preceq c$ does not hold, then $c \lessdot c \vee p$.
2. (Rank)
   - (i) If $x \preceq y$, then all sequences linked by $\lessdot$ from $x$ to $y$ have the same length.
   - (ii) Write $\rho_L(x)$ for the common length of the sequences linked by $\lessdot$ from $0_L$ to $x$, and call it the **rank** of $x$. Then $\rho_L(0_L) = 0$, and if $x \preceq y$, the length of a sequence linked by $\lessdot$ from $x$ to $y$ is $\rho_L(y) - \rho_L(x)$. If $x \prec y$, then $\rho_L(x) < \rho_L(y)$. We have $x \lessdot y$ if and only if $x \preceq y$ and $\rho_L(y) = \rho_L(x) + 1$.
3. (The semimodular inequality)
   $$
   \begin{aligned}
   &\rho_L(x \vee y) + \rho_L(x \wedge y) \\
   &\quad \le \rho_L(x) + \rho_L(y).
   \end{aligned}
   $$
4. (Intervals) If $x \preceq y$, then the interval $I = [x, y]$ with the restricted order is a geometric lattice, and suprema and infima of two elements are the same as in $L$. We have $0_I = x$, $1_I = y$, and $\rho_I(z) = \rho_L(z) - \rho_L(x)$ for $z \in I$.
5. (Suprema of sets of atoms) If $S$ is a set consisting of atoms, then $\rho_L(\sup S) \le |S|$. If $p$ and $q$ are different atoms, then $\rho_L(p \vee q) = 2$.

For computations and the order of integers, the proof uses (Z1) from the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

원자는 점이고, 랭크가 $2$인 원소는 직선, $3$인 원소는 평면이라고 생각하면 됩니다. (ㄱ)은 모든 도형이 그 위의 점들로 정해진다는 것입니다. (ㄴ)은 차원의 셈입니다. $x$가 $x \wedge y$보다 한 단계만 크면, $y$에 $x$를 보태는 것은 $y$에 점 하나를 보태는 것과 같아서 역시 한 단계만 커집니다.

이 두 조건에는 "랭크"라는 말이 없습니다. 그런데도 한 원소에서 다른 원소로 한 칸씩 올라가는 길의 길이가 언제나 같다는 것이 나오고, 그 길이가 매트로이드의 랭크와 똑같은 부등식을 만족합니다. 두 길의 첫걸음이 다르면 (ㄴ)이 두 첫걸음을 한 칸 위에서 다시 만나게 해 주고, 거기서부터는 더 짧은 길의 이야기가 됩니다.

(1), (2), (3)의 증명은 (ㄴ)만 씁니다. (ㄱ)은 구간이 다시 기하 순서격자라는 (4)에서, 그리고 뒤에서 원자들로 매트로이드를 만들 때 쓰입니다.

## 증명

:::idea
(1)은 $b$와 $a \vee c$에 (ㄴ)을 쓴 것이다. (2)는 열의 길이에 관한 귀납이다. 첫걸음 $x_1$, $y_1$이 다르면 $x_1 \vee y_1$이 둘을 모두 바로 위에서 덮으므로, 두 열을 이 원소를 지나는 열과 견준다. (3)은 $x \wedge y$에서 $x$까지의 열의 각 항에 $y$를 $\vee$로 붙여 (1)을 되풀이해 쓴다.
:::

:::hint
$a \lessdot b$이고 $b \preceq a \vee c$가 아니면 $b \wedge (a \vee c)$는 무엇입니까?
:::

:::hint
$x$에서 $y$까지의 두 열의 첫걸음 $x_1$, $y_1$이 다릅니다. $x_1 \wedge y_1$은 무엇이고, (ㄴ)은 $x_1 \vee y_1$에 대해 무엇을 말합니까?
:::

:::proof
**(1)의 증명.** (i): $b \preceq a \vee c$이면 $b \vee c \preceq a \vee c \preceq b \vee c$이므로 $a \vee c = b \vee c$이다. $b \preceq a \vee c$가 아니라 하고 $d = b \wedge (a \vee c)$라 하자. $a \preceq b$이고 $a \preceq a \vee c$이므로 $a \preceq d \preceq b$이고, $d = b$이면 $b \preceq a \vee c$가 되므로 $d \ne b$이다. $a \lessdot b$이므로 $d = a$이다. 곧 $b \wedge (a \vee c) \lessdot b$이다. (ㄴ)에 의해
$$
\begin{aligned}
a \vee c &\lessdot b \vee (a \vee c) \\
&= b \vee c
\end{aligned}
$$
이다. 마지막 등식은 $a \preceq b$에서 나온다.

(ii): (i)에서 $a = 0_L$, $b = p$로 두면 $c = p \vee c$이거나 $c \lessdot p \vee c$이다. $c = p \vee c$이면 $p \preceq c$이므로 뒤의 것이 성립한다.

**(2)의 증명.** (i): 정수 $m \ge 0$에 대하여 다음을 $m$에 관한 [[mathematical-induction|귀납법]]으로 보인다: $x, y \in L$이고 $x$에서 $y$까지 $\lessdot$로 이은 길이 $m$인 열이 있으면, $x$에서 $y$까지 $\lessdot$로 이은 열은 모두 길이가 $m$이다.

$m = 0$이면 $x = y$이다. 길이가 $1$ 이상인 열이 $x$에서 $x$까지 있다면 바로 위에서 덮는 관계의 (4)에 의해 $x \prec x$가 되므로 그런 열은 없다. $m \ge 1$이고 $m - 1$에서 성립한다고 하자. $x = x_0 \lessdot x_1 \lessdot \dots \lessdot x_m = y$를 길이 $m$인 열, $x = y_0 \lessdot y_1 \lessdot \dots \lessdot y_n = y$를 다른 열이라 하자. $x \ne y$이므로 $n \ge 1$이다. $x_1$에서 $y$까지는 길이 $m - 1$인 열이 있다.

$x_1 = y_1$이면 귀납 가정에 의해 $n - 1 = m - 1$이다.

$x_1 \ne y_1$이라 하자. $x \preceq x_1 \wedge y_1 \preceq x_1$이다. $x_1 \wedge y_1 = x_1$이면 $x \prec x_1 \preceq y_1$이고 $x \lessdot y_1$이므로 $x_1 = y_1$이 되어 어긋난다. $x \lessdot x_1$이므로 $x_1 \wedge y_1 = x$이다. $z = x_1 \vee y_1$이라 하자. $x_1 \wedge y_1 \lessdot x_1$이고 $x_1 \wedge y_1 \lessdot y_1$이므로 (ㄴ)을 두 번 써서 $y_1 \lessdot z$와 $x_1 \lessdot z$를 얻는다. $z \preceq y$이므로 바로 위에서 덮는 관계의 (2)의 (i)에 의해 $z$에서 $y$까지 $\lessdot$로 이은 열이 있다. 그 길이를 $l$이라 하자. $x_1$에서 $z$를 거쳐 $y$까지 길이 $l + 1$인 열이 있으므로 귀납 가정에 의해 $l + 1 = m - 1$이다. $y_1$에서 $z$를 거쳐 $y$까지도 길이 $l + 1 = m - 1$인 열이 있으므로, 귀납 가정을 $y_1$과 $y$에 쓰면 $n - 1 = m - 1$이다.

(ii): $0_L \preceq x$이므로 $0_L$에서 $x$까지의 열이 있고 (i)에 의해 $\rho_L(x)$가 정해진다. 원소 하나의 열에서 $\rho_L(0_L) = 0$이다. $x \preceq y$이면 $0_L$에서 $x$까지의 열에 $x$에서 $y$까지의 길이 $k$인 열을 이어 $0_L$에서 $y$까지의 열을 얻으므로 $\rho_L(y) = \rho_L(x) + k$이다. $x \prec y$이면 $k \ge 1$이다. $x \lessdot y$이면 $x$, $y$가 길이 $1$인 열이므로 $\rho_L(y) = \rho_L(x) + 1$이다. 거꾸로 $x \preceq y$이고 $\rho_L(y) = \rho_L(x) + 1$이면 $x$에서 $y$까지의 열의 길이가 $1$이므로 $x \lessdot y$이다.

**(3)의 증명.** $x \wedge y = z_0 \lessdot z_1 \lessdot \dots \lessdot z_k = x$를 열이라 하면 $k = \rho_L(x) - \rho_L(x \wedge y)$이다. $1 \le i \le k$이면 (1)의 (i)에 의해 $z_{i-1} \vee y$와 $z_i \vee y$는 같거나 앞의 것이 뒤의 것의 바로 아래이므로
$$
\rho_L(z_i \vee y) \le \rho_L(z_{i-1} \vee y) + 1
$$
이다. $z_0 \vee y = (x \wedge y) \vee y = y$이고 $z_k \vee y = x \vee y$이므로 $\rho_L(x \vee y) \le \rho_L(y) + k$이다. $k$의 값을 넣으면 부등식을 얻는다.

**(4)의 증명.** $u, v \in I$이면 $x \preceq u \wedge v$이고 $u \vee v \preceq y$이므로 $u \wedge v, u \vee v \in I$이다. 순서격자의 (7)에 의해 $I$는 순서격자이고 두 원소의 상한과 하한은 $L$에서의 것과 같다. 최소 원소는 $x$, 최대 원소는 $y$이다. $u, v \in I$이고 $u \prec w \prec v$이면 $w \in I$이므로, $I$에서 $u \lessdot v$인 것은 $L$에서 $u \lessdot v$인 것과 같다(바로 위에서 덮는 관계의 (5)의 (iii)). 따라서 (ㄴ)은 $I$에서도 성립한다.

(ㄱ)을 보인다. $z \in I$라 하고 $P = \{p \in \operatorname{At}_L(z) : p \preceq x \text{가 아니다}\}$라 하자. $p \in P$이면 (1)의 (ii)에 의해 $x \lessdot x \vee p$이고 $x \vee p \preceq z$이므로 $x \vee p$는 $z$ 이하인 $I$의 원자이다. $s$를 $\{x \vee p : p \in P\}$의 $I$에서의 상한이라 하자. $P = \emptyset$이면 $s = x$이다. $s \preceq z$이다. $q \in \operatorname{At}_L(z)$이면 $q \preceq x \preceq s$이거나 $q \in P$이고 $q \preceq x \vee q \preceq s$이다. $L$에서 $z = \sup \operatorname{At}_L(z)$이므로 $z \preceq s$이다. 따라서 $z = s$이고, $z$는 $I$의 원자로 이루어진 집합의 상한이다.

$I$에서 $x$부터 $z$까지 $\lessdot$로 이은 열은 $L$에서도 그런 열이므로 (2)의 (ii)에 의해 $\rho_I(z) = \rho_L(z) - \rho_L(x)$이다.

**(5)의 증명.** $|S|$에 관한 귀납법을 쓴다. $S = \emptyset$이면 $\sup S = 0_L$이다. $p \in S$이고 $S' = S - \{p\}$이면 $\sup S = \sup S' \vee p$이고, 이것은 $\sup S'$과 같거나 (1)의 (ii)에 의해 $\sup S'$을 바로 위에서 덮는다. 따라서 $\rho_L(\sup S) \le \rho_L(\sup S') + 1 \le |S|$이다. $p$와 $q$가 서로 다른 원자이면 $q \preceq p$가 아니다. $0_L \prec q \preceq p$이고 $0_L \lessdot p$이면 $q = p$이기 때문이다. 따라서 $p \lessdot p \vee q$이고 $\rho_L(p \vee q) = 2$이다.
:::

## 예시와 반례

:::example[부분집합 전체와 가운데가 나란한 순서격자]
$X$가 유한집합이면 $\mathscr{P}(X)$는 기하 순서격자입니다. 원자는 원소가 하나인 부분집합이고, $A \cap B$가 $A$에서 원소 하나를 뺀 것이면 $A \cup B$는 $B$에 그 원소를 더한 것입니다. 랭크는 원소의 개수입니다. [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 $M_3$도 기하 순서격자입니다. 원자는 $a$, $b$, $c$이고 어느 둘의 상한도 최대 원소이며, 최대 원소의 랭크는 $2$입니다.
:::

:::counterexample[오각형 모양의 순서격자]
같은 항목의 $N_5$는 기하 순서격자가 아닙니다. 원자는 $a$와 $c$이고 $b$ 이하인 원자는 $a$뿐이어서 그 상한이 $b$가 아니라 $a$이므로 (ㄱ)이 $b$에서 깨집니다. (ㄴ)도 깨집니다. $c \wedge a = 0 \lessdot c$이지만 $c \vee a = 1$과 $a$ 사이에 $b$가 있습니다. $0$에서 $1$까지 $\lessdot$로 이은 열도 $0, a, b, 1$과 $0, c, 1$로 길이가 다릅니다.
:::

:::counterexample[원자들의 상한이라는 조건만으로는 모자란다]
$\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 2\}$, $\{1, 2, 3\}$에 포함으로 순서를 준 것은 교집합으로 닫혀 있어 순서격자입니다. 모든 원소가 원자들의 상한입니다. 그러나 $\{3\} \wedge \{1\} = \emptyset \lessdot \{3\}$인데 $\{3\} \vee \{1\} = \{1, 2, 3\}$은 $\{1\}$의 바로 위가 아닙니다. $\emptyset$에서 $\{1, 2, 3\}$까지의 열도 $\{3\}$을 지나면 길이가 $2$이고 $\{1\}$과 $\{1, 2\}$를 지나면 $3$입니다.
:::

## 확인 질문

:::check[원소가 하나인 순서격자와 둘인 순서격자는 기하 순서격자인가?]
둘 다 그렇습니다. 원소가 하나이면 원자가 없고 $0_L = \sup \emptyset$이며 (ㄴ)의 가정이 성립하는 경우가 없습니다. 원소가 둘이면 최대 원소가 하나뿐인 원자이고, (ㄴ)의 가정은 $x = 1_L$, $y = 0_L$일 때만 성립하는데 그때 $0_L \lessdot 1_L$입니다.
:::

:::check[원소가 셋인 사슬은 두 조건 가운데 어느 것을 어기는가?]
(ㄱ)을 어깁니다. 원자가 가운데 원소 하나뿐이라 최대 원소가 원자들의 상한이 아닙니다. (ㄴ)은 성립합니다. 사슬에서 $x \wedge y \lessdot x$이면 $x \wedge y = y$이고 $x \vee y = x$이기 때문입니다.
:::
