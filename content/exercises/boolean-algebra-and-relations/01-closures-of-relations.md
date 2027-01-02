---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[와셜의 알고리즘으로 줄 세우기]
$A = \{1, 2, 3, 4, 5\}$이고 $R = \{(1, 4), (2, 5), (3, 1), (4, 2)\}$라 하자.

1. [[warshall-algorithm|와셜의 알고리즘]]의 $W_1, \dots, W_5$를 차례로 구하라. 단계마다 새로 더해지는 쌍만 적으면 된다.
2. $\operatorname{tc}(R)$의 쌍은 몇 개인가? $i_A \cup \operatorname{tc}(R)$은 전순서임을 확인하고 원소를 작은 것부터 늘어놓아라.
:::

:::solution
**1.** $k$마다 $(i, k) \in W_{k-1}$인 $i$와 $(k, j) \in W_{k-1}$인 $j$를 찾아 $(i, j)$를 더한다.

- $k = 1$: 들어오는 것은 $3$, 나가는 것은 $4$이다. $(3, 4)$를 더한다.
- $k = 2$: 들어오는 것은 $4$, 나가는 것은 $5$이다. $(4, 5)$를 더한다.
- $k = 3$: 들어오는 것이 없다. 더할 것이 없다.
- $k = 4$: 들어오는 것은 $1$, $3$이고 나가는 것은 $2$, $5$이다. $(1, 2)$, $(1, 5)$, $(3, 2)$, $(3, 5)$를 더한다.
- $k = 5$: 나가는 것이 없다. 더할 것이 없다.

**2.** 와셜의 알고리즘의 (2)에 의해 $\operatorname{tc}(R) = W_5$이고, 처음의 네 쌍에 $1 + 1 + 4 = 6$쌍을 더한 $10$쌍이다. 나가는 쌍으로 묶어 적으면

- $3$에서 $1$, $4$, $2$, $5$로,
- $1$에서 $4$, $2$, $5$로,
- $4$에서 $2$, $5$로,
- $2$에서 $5$로

가는 쌍이다. 곧 $3, 1, 4, 2, 5$로 늘어놓으면 $(x, y) \in \operatorname{tc}(R)$인 것은 정확히 $x$가 $y$보다 앞에 있을 때이다. 따라서 $\operatorname{tc}(R)$은 비반사적이고 추이적이며 서로 다른 두 원소는 어느 한쪽으로 관계가 있으므로 엄격한 전순서이다. [[partial-order|부분순서와 전순서]]의 (2)에 의해 $i_A \cup \operatorname{tc}(R)$은 전순서이고, 작은 것부터 늘어놓으면 $3, 1, 4, 2, 5$이다.
:::

:::exercise[함수라는 것을 합성으로 말하기]
$R \subseteq A \times B$라 하자.

1. $R \circ R^{-1} \subseteq i_B$인 것은 정확히 $x \in A$마다 $x R y$인 $y \in B$가 많아야 하나일 때임을 보여라.
2. $i_A \subseteq R^{-1} \circ R$인 것은 정확히 $x \in A$마다 $x R y$인 $y \in B$가 적어도 하나 있을 때임을 보여라.
3. $f : A \to B$가 함수라 하자. $f^{-1} \circ f \subseteq i_A$인 것은 정확히 $f$가 단사일 때이고, $i_B \subseteq f \circ f^{-1}$인 것은 정확히 $f : A \to B$가 전사일 때임을 1과 2에서 이끌어 내라.
:::

:::solution
**1.** [[composition-of-relations|관계의 합성]]의 정의에 의해 $(y, y') \in R \circ R^{-1}$인 것은 $(y, x) \in R^{-1}$이고 $x R y'$인 $x \in A$가 있다는 것, 곧 $x R y$이고 $x R y'$인 $x \in A$가 있다는 것이다. 따라서 $R \circ R^{-1} \subseteq i_B$는 "$x R y$이고 $x R y'$이면 $y = y'$이다"가 모든 $x \in A$와 $y, y' \in B$에서 성립한다는 말이고, 이것은 $x$마다 그런 $y$가 많아야 하나라는 말이다.

**2.** $(x, x) \in R^{-1} \circ R$인 것은 $x R y$이고 $(y, x) \in R^{-1}$인 $y \in B$가 있다는 것이다. 두 조건은 같은 조건이므로 이것은 $x R y$인 $y \in B$가 있다는 것이다. 모든 $x \in A$에서 이것을 말하면 주장이 나온다.

**3.** $R = f^{-1} \subseteq B \times A$에 1과 2를 쓴다. $R^{-1} = f$이다.

1은 $f^{-1} \circ f \subseteq i_A$인 것이 정확히 $y \in B$마다 $(y, x) \in f^{-1}$, 곧 $f(x) = y$인 $x \in A$가 많아야 하나일 때라고 말한다. 이것은 $f(x) = f(x')$이면 $x = x'$이라는 것이므로 $f$가 [[injective-surjective-bijective|단사]]라는 말이다.

2는 $i_B \subseteq f \circ f^{-1}$인 것이 정확히 $y \in B$마다 $f(x) = y$인 $x \in A$가 적어도 하나 있을 때라고 말한다. 이것은 $f : A \to B$가 전사라는 말이다.
:::

:::exercise[앞으로만 밟아도 제자리로 돌아오는 관계]
$\mathbb{Z}$ 위의 두 관계를 다음과 같이 정한다. $x R y$는 "$y = x + 4$이거나 $y = x - 6$"이고, $x S y$는 "$y = x + 4$이거나 $y = x + 6$"이다.

1. $\operatorname{tc}(R)$은 법 $2$에 대한 [[congruence-modulo-n|합동]]임을 보여라.
2. $\operatorname{tc}(S) = \{(x, y) \in \mathbb{Z} \times \mathbb{Z} : y - x\text{는 } 4 \text{ 이상인 짝수}\}$임을 보여라.
3. $S$가 생성하는 동치관계 ${\sim_S}$는 무엇인가?
:::

:::solution
**1.** $x R y$이면 $y - x$는 $4$이거나 $-6$이므로 $x \equiv y \pmod 2$이다. 합동은 추이적이므로([[congruence-is-an-equivalence-relation|합동은 동치관계이다]]) [[transitive-closure|추이 폐포]]의 (1)에 의해 $\operatorname{tc}(R)$은 합동에 포함된다.

거꾸로 $x \equiv y \pmod 2$라 하자. 모든 정수 $x$에서
$$
\begin{gathered}
x,\ x + 4,\ x + 8,\ x + 2, \\
x,\ x + 4,\ x - 2
\end{gathered}
$$
는 각각 $x$에서 $x + 2$로, $x$에서 $x - 2$로 가는 $R$의 길이다. $y - x = 2c$인 정수 $c$가 있다. $c > 0$이면 첫째 길을 $c$번, $c < 0$이면 둘째 길을 $-c$번 이으면 $x$에서 $y$로 간다. $c = 0$이면 첫째 길과 둘째 길을 한 번씩 이으면 $x$로 돌아온다. 어느 경우에나 길이가 $1$ 이상인 길이므로 추이 폐포의 (2)에 의해 $(x, y) \in \operatorname{tc}(R)$이다.

**2.** 오른쪽 집합을 $U$라 하자. $4$와 $6$은 $4$ 이상인 짝수이므로 $S \subseteq U$이다. $y - x$와 $z - y$가 $4$ 이상인 짝수이면 그 합 $z - x$도 $8$ 이상인 짝수이므로 $U$는 추이적이다. 따라서 $\operatorname{tc}(S) \subseteq U$이다.

거꾸로 $y - x = 2c$이고 $c \ge 2$라 하자. $c$가 짝수이면 $c = 2e$인 $e \ge 1$이 있고, $4$를 $e$번 더하는 길로 $x$에서 $y$로 간다. $c$가 홀수이면 $c \ge 3$이고 $c = 3 + 2e$인 $e \ge 0$이 있으며 $2c = 6 + 4e$이므로, $6$을 한 번 더하고 $4$를 $e$번 더하는 길로 간다. 따라서 $U \subseteq \operatorname{tc}(S)$이다.

$S$의 추이 폐포는 대칭적이 아니다. $(0, 4)$는 들지만 $(4, 0)$은 들지 않는다.

**3.** 법 $2$에 대한 합동이다. 합동은 $S$를 포함하는 동치관계이므로 [[generated-equivalence-relation|관계가 생성하는 동치관계]]의 (1)에 의해 ${\sim_S}$는 합동에 포함된다. 거꾸로 $x$, $x + 6$, $x + 2$는 첫 걸음을 앞으로, 둘째 걸음을 $(x + 2) S (x + 6)$의 거꾸로 밟은 것이므로 같은 항목의 (2)에 의해 $x \sim_S x + 2$이다. ${\sim_S}$는 반사적이고 대칭적이고 추이적이므로, 이것을 되풀이하면 $y - x$가 짝수인 모든 $x$, $y$에서 $x \sim_S y$이다.
:::

:::exercise[부분순서로 넓힐 수 있는 관계]
$R$이 집합 $A$ 위의 관계라 하자. 반대칭적이라는 것과 부분순서는 [[partial-order|부분순서와 전순서]]의 뜻이다.

1. $R$을 포함하는 $A$ 위의 부분순서가 있는 것은 정확히 $\operatorname{tc}(R)$이 반대칭적일 때임을 보여라.
2. 1의 조건이 성립하면 $i_A \cup \operatorname{tc}(R)$은 $R$을 포함하는 부분순서 가운데 가장 작은 것임을 보여라.
3. 반대칭적이지만 어떤 부분순서에도 포함되지 않는 관계를 $\{1, 2, 3\}$ 위에서 하나 찾아라.
:::

:::solution
$T = i_A \cup \operatorname{tc}(R)$이라 하자. [[transitive-closure|추이 폐포]]의 (4)에 의해 $T$는 $R$을 포함하는 반사적이고 추이적인 관계 가운데 가장 작다.

**1.** $R \subseteq P$인 부분순서 $P$가 있다고 하자. $P$는 추이적이므로 추이 폐포의 (1)에 의해 $\operatorname{tc}(R) \subseteq P$이다. $(x, y)$와 $(y, x)$가 $\operatorname{tc}(R)$에 속하면 둘 다 $P$에 속하므로 $x = y$이다. 곧 $\operatorname{tc}(R)$은 반대칭적이다.

거꾸로 $\operatorname{tc}(R)$이 반대칭적이라 하자. $T$가 반대칭적임을 보이면 $T$가 구하는 부분순서이다. $(x, y), (y, x) \in T$라 하자. 둘 가운데 하나라도 $i_A$에 속하면 $x = y$이다. 둘 다 $i_A$에 속하지 않으면 둘 다 $\operatorname{tc}(R)$에 속하므로 가정에 의해 $x = y$이다.

**2.** 1의 증명에 의해 $T$는 $R$을 포함하는 부분순서이다. $P$가 $R$을 포함하는 부분순서이면 $P$는 반사적이고 추이적이므로 $T \subseteq P$이다.

**3.** $R = \{(1, 2), (2, 3), (3, 1)\}$이라 하자. $R$의 쌍을 뒤집은 $(2, 1)$, $(3, 2)$, $(1, 3)$은 $R$에 없으므로 $R$은 반대칭적이다. 그런데 $1, 2$와 $2, 3, 1$은 $R$의 길이므로 $(1, 2)$와 $(2, 1)$이 모두 $\operatorname{tc}(R)$에 속한다. $1 \ne 2$이므로 $\operatorname{tc}(R)$은 반대칭적이 아니고, 1에 의해 $R$을 포함하는 부분순서는 없다.
:::

:::exercise[되돌아오는 길이 없는 관계의 거듭제곱]
$A$가 원소를 $n$개 갖는 집합이고 $n \ge 1$이며 $R$이 $A$ 위의 관계라 하자.

1. $R^n = \emptyset$인 것은 정확히 $(x, x) \in \operatorname{tc}(R)$인 $x \in A$가 없을 때임을 보여라.
2. 1에서 $n$을 $n - 1$로 바꾸면 거짓임을 $n \ge 2$마다 보여라.
3. $A$가 무한집합이면 $(x, x) \in \operatorname{tc}(R)$인 $x$가 없으면서도 모든 $m \ge 0$에서 $R^m \ne \emptyset$일 수 있음을 보여라.
:::

:::solution
[[powers-of-a-relation|관계의 거듭제곱과 길]]의 (1)에 의해 $R^m \ne \emptyset$인 것은 정확히 길이 $m$인 $R$의 길이 있을 때이다.

**1.** $(x, x) \in \operatorname{tc}(R)$인 $x$가 있다고 하자. [[transitive-closure|추이 폐포]]의 (2)에 의해 $x$에서 $x$로 가는 길이 $k \ge 1$인 길이 있다. 이것을 $n$번 이으면 길이 $kn \ge n$인 길이 되고, 처음 $n$걸음만 남기면 길이 $n$인 길이다. 따라서 $R^n \ne \emptyset$이다.

거꾸로 $R^n \ne \emptyset$이라 하고 길이 $n$인 길 $a_0, a_1, \dots, a_n$을 잡자. 번호는 $n + 1$개이고 $A$의 원소는 $n$개이므로 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $0 \le i < j \le n$이고 $a_i = a_j$인 $i$, $j$가 있다. $a_i, a_{i+1}, \dots, a_j$는 $a_i$에서 $a_i$로 가는 길이 $j - i \ge 1$인 길이므로 $(a_i, a_i) \in \operatorname{tc}(R)$이다.

**2.** $A = \{1, \dots, n\}$이고 $R$이 $1 \le i \le n - 1$인 $i$마다의 $(i, i + 1)$로 이루어진 관계라 하자. 한 걸음마다 수가 커지므로 $(x, x) \in \operatorname{tc}(R)$인 $x$는 없다. 그러나 $1, 2, \dots, n$은 길이 $n - 1$인 길이므로 $R^{n-1} \ne \emptyset$이다.

**3.** $\mathbb{Z}$ 위에서 $x R y$를 $y = x + 1$로 정한다. 한 걸음마다 수가 커지므로 $(x, x) \in \operatorname{tc}(R)$인 $x$는 없다. 그러나 모든 $m \ge 0$에서 $0, 1, \dots, m$은 길이 $m$인 길이므로 $R^m \ne \emptyset$이다.
:::

:::exercise[두 동치관계의 합성]
$E$와 $F$가 집합 $A$ 위의 동치관계라 하자.

1. $E \circ F$가 동치관계인 것은 정확히 $E \circ F = F \circ E$일 때임을 보여라.
2. 1의 조건이 성립하면 $E \circ F$는 $E \cup F$가 생성하는 동치관계임을 보여라.
3. $E \circ F$가 동치관계가 아닌 예를 $\{1, 2, 3\}$ 위에서 들어라.
:::

:::solution
아래에서 "합성의 (k)"는 [[composition-of-relations|관계의 합성]]의 (k)이다. 합성의 (7)에 의해 $i_A \subseteq E$, $E^{-1} = E$, $E \circ E \subseteq E$이고 $F$도 같다.

**1.** $E \circ F$가 동치관계이면 대칭적이므로 합성의 (7)의 (ii)와 (3)에 의해
$$
\begin{aligned}
E \circ F &= (E \circ F)^{-1} \\
&= F^{-1} \circ E^{-1} = F \circ E
\end{aligned}
$$
이다.

거꾸로 $E \circ F = F \circ E$라 하자.

- 반사적: 합성의 (2)와 (4)에 의해 $i_A = i_A \circ i_A \subseteq E \circ F$이다.
- 대칭적: $(E \circ F)^{-1} = F^{-1} \circ E^{-1} = F \circ E = E \circ F$이다.
- 추이적: 합성의 (1)과 (4)에 의해
  $$
  \begin{aligned}
  &(E \circ F) \circ (E \circ F) \\
  &\quad = E \circ (F \circ E) \circ F \\
  &\quad = E \circ (E \circ F) \circ F \\
  &\quad = (E \circ E) \circ (F \circ F) \\
  &\quad \subseteq E \circ F
  \end{aligned}
  $$
  이다.

합성의 (7)에 의해 $E \circ F$는 동치관계이다.

**2.** 합성의 (2)와 (4)에 의해 $E = E \circ i_A \subseteq E \circ F$이고 $F = i_A \circ F \subseteq E \circ F$이다. 그러므로 $E \circ F$는 $E \cup F$를 포함하는 동치관계이다. $G$가 $E \cup F$를 포함하는 동치관계이면 합성의 (4)와 (7)의 (iii)에 의해 $E \circ F \subseteq G \circ G \subseteq G$이다. 따라서 $E \circ F$는 $E \cup F$를 포함하는 동치관계 가운데 가장 작고, [[generated-equivalence-relation|관계가 생성하는 동치관계]]의 (1)에 의해 그것은 $E \cup F$가 생성하는 동치관계이다.

**3.** $E = i_A \cup \{(1, 2), (2, 1)\}$, $F = i_A \cup \{(2, 3), (3, 2)\}$라 하자. 둘은 각각 분할 $\{\{1, 2\}, \{3\}\}$과 $\{\{1\}, \{2, 3\}\}$의 같은 조각에 있다는 관계이므로 동치관계이다. $F$를 먼저 하고 $E$를 나중에 하면 $3$에서 $2$로, $2$에서 $1$로 가므로 $(3, 1) \in E \circ F$이다. 한편 $1$에서 $F$로 가는 곳은 $1$뿐이고 거기서 $E$로 가는 곳은 $1$과 $2$뿐이므로 $(1, 3) \notin E \circ F$이다. $E \circ F$는 대칭적이 아니므로 동치관계가 아니다.
:::

:::exercise[쌍의 개수와 모둠의 개수]
$A$가 원소를 $n$개 갖는 집합이고 $R$이 원소를 $m$개 갖는 $A$ 위의 관계라 하자.

1. $R$이 생성하는 동치관계 ${\sim_R}$의 동치류는 $n - m$개 이상임을 $m$에 대한 귀납법으로 보여라.
2. $n \ge 1$이고 ${\sim_R}$의 동치류가 하나뿐이면 $m \ge n - 1$임을 보이고, $m = n - 1$인 예를 들어라.
3. 동치류가 $n - m$개보다 많은 예를 들어라.
:::

:::solution
**1.** $m = 0$이면 $R = \emptyset$이고 ${\sim_R} = i_A$이므로 동치류는 원소가 하나인 집합 $n$개이다.

$m$에서 성립한다고 하고 $R$이 원소를 $m + 1$개 갖는다고 하자. $(a, b) \in R$을 하나 잡고 $R' = R - \{(a, b)\}$라 하면 $R'$은 원소를 $m$개 가지므로, ${\sim_{R'}}$의 동치류 전체의 집합 $\mathcal{C}'$은 원소가 $n - m$개 이상이다. $\mathcal{C}'$에서 $a$가 든 동치류와 $b$가 든 동치류를 그 둘의 합집합 하나로 바꾼 것을 $\mathcal{S}$라 하자. 두 동치류가 같으면 $\mathcal{S} = \mathcal{C}'$이다. $\mathcal{S}$는 $A$의 분할이고 원소가 $|\mathcal{C}'| - 1$개 이상이다.

$R'$의 쌍은 [[generated-equivalence-relation|관계가 생성하는 동치관계]]의 (4)에 의해 $\mathcal{C}'$의 한 원소에 함께 들고, 따라서 $\mathcal{S}$의 한 원소에 함께 든다. $a$와 $b$도 $\mathcal{S}$의 한 원소에 함께 든다. 그러므로 같은 (4)에 의해 ${\sim_R}$의 동치류는 모두 $\mathcal{S}$의 어떤 원소에 포함된다. 동치류는 공집합이 아니고 $\mathcal{S}$의 서로 다른 원소는 만나지 않으므로 그런 원소는 하나뿐이다. 이 대응을 $q : \mathcal{C} \to \mathcal{S}$라 하자. $\mathcal{C}$는 ${\sim_R}$의 동치류 전체의 집합이다.

$Y \in \mathcal{S}$이면 $Y$는 공집합이 아니므로 $y \in Y$가 있고, $y$가 든 동치류는 $Y$와 만나므로 $q$로 $Y$에 간다. 곧 $q$의 섬유는 모두 원소가 $1$개 이상이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $|\mathcal{C}| \ge |\mathcal{S}|$이고
$$
\begin{aligned}
|\mathcal{C}| \ge |\mathcal{S}| &\ge |\mathcal{C}'| - 1 \\
&\ge n - (m + 1)
\end{aligned}
$$
이다.

**2.** 1에 의해 $1 \ge n - m$이므로 $m \ge n - 1$이다. $A = \{1, \dots, n\}$이고 $R$이 $1 \le i \le n - 1$인 $i$마다의 $(i, i + 1)$로 이루어지면 $R$은 원소가 $n - 1$개이다. $1, 2, \dots, n$을 앞뒤로 밟으면 어느 두 원소도 이어지므로 관계가 생성하는 동치관계의 (2)에 의해 동치류는 하나이다.

**3.** $A = \{1, 2\}$, $R = \{(1, 2), (2, 1)\}$이면 $n - m = 0$이지만 동치류는 $\{1, 2\}$ 하나이다. 둘째 쌍은 이미 이어진 두 원소를 다시 이을 뿐이어서 동치류를 줄이지 않는다.
:::
