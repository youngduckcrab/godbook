---
title: 한 집합을 한 점으로 모은 몫공간
title_en: Collapsing a Subset to a Point
aliases: [한 점으로 모으기, 부분집합을 한 점으로 모으는 관계, collapsing a subspace, collapse to a point]
kind: proposition
field: topology
msc: ["54B15"]
level: undergrad
summary: 위상공간의 부분집합 A 의 점들만 서로 묶는 관계는 동치관계이고, 그 몫공간에서 A 는 한 점이 된다. A 가 공집합이거나 한 점이면 아무것도 바뀌지 않는다. 모은 점이 열려 있는지 닫혀 있는지는 A 가 그런지와 같고, 포화된 집합은 A 를 통째로 담거나 A 와 만나지 않는 집합이다. 예로 닫힌구간 [0, 1] 에서 왼쪽 절반 [0, 1/2] 을 모은 공간이 [0, 1] 과 위상동형임을 보인다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, image-and-preimage, preimage-and-set-operations, relation, equivalence-relation, equivalence-class, operation-on-equivalence-classes, real-number-arithmetic, order-properties-of-reals, interval, topological-space, topology-examples, closed-set, open-and-closed-sets-of-reals, standard-topology-on-reals, subspace-topology, metric-subspace-topology, continuous-map, subspace-and-continuity, homeomorphism, homeomorphism-examples, pasting-lemma, compact-space, closed-interval-is-compact, hausdorff-space, metric-space-is-hausdorff, hausdorff-subspace-and-product, continuous-image-of-compact, quotient-topology, quotient-map, open-or-closed-surjection-is-a-quotient-map, universal-property-of-quotient-maps, quotient-map-and-quotient-space]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "The quotient topology 절의 예 collapse-space 와 그 뒤 문장, content/homeomorphisms.tex:165–173; 예 bag-closing-example, content/homeomorphisms.tex:174–183"
    checked: original
    note: "관계와 동치류는 출처의 예 collapse-space(167–170)와 같다. 출처는 부분집합을 U, 관계를 ∼_U 로 쓰고 동치류를 x ∉ U 이면 {x}, x ∈ U 이면 U 라고 적는다. 출처는 이 관계가 동치관계라는 것을 증명하지 않는다. 출처는 그 뒤 문장(173)에서 이 몫공간을 X/U 로 쓰기로 한다. 이 항목은 몫군 G/H 와 같은 꼴이 되는 X/U 를 쓰지 않고, 아래첨자를 붙인 ∼_U 도 쓰지 않는다(추상대수의 잉여류 관계 ∼_H 와 같은 꼴이다). 출처는 이 몫공간에서 U 를 한 점으로 모으고 나머지는 그대로 두었다고 직관으로 적는다(171). 이 항목의 (1)과 (3)이 그 말을 위상으로 적은 것이다. 출처의 예 bag-closing-example(174–183)은 [−1, 1] 에서 두 끝점 {−1, 1} 을 모으면 원과 위상동형이라고 증명 없이 적는다. 닫힌구간의 부분집합을 모은 몫공간을 알려진 공간과 위상동형이라고 보이는 점에서 (4)와 같은 꼴의 예이다. 출처의 연습문제 3.6(content/exercises.tex:112)은 T₃ 공간에서 닫힌집합 C 를 모은 몫공간 X/C 가 하우스도르프임을 보이라고 한다. (3)의 (i)의 닫힌집합 쪽(모은 점이 닫혀 있는 것은 정확히 모은 집합이 닫혀 있을 때)과 같은 대상이다. 출처는 ℝ/ℤ 의 예 뒤 문장(232)에서, ℝ/∼ 를 흔히 ℝ/ℤ 로 쓰지만 이것이 X/U 의 약속(ℤ 를 한 점으로 모은 공간)과 맞지 않는다고 경고한다. 확인 질문 '$\\mathbb{R}$에서 $\\mathbb{Z}$를 한 점으로 모으면 모은 점은 닫혀 있는가, 열려 있는가?'의 공간이 그 약속으로 ℝ/ℤ 라 쓰게 될 공간이다. 예시 '세 점 공간에서 닫힌 두 점을 모으기'의 세 점 공간은 출처 연습문제 1.2(content/exercises.tex:13)가 위상을 모두 구하라고 하는 세 점 집합과 같은 대상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(한 구간을 모은 몫이 닫힌 사상이지만 열린 사상이 아닌 예, 공집합·한 점을 모을 때의 경계, 몫사상 판정의 두 방향). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간, 열린집합, 닫힌집합은 [[topological-space]], [[closed-set]]의 것이고, 동치관계와 동치류 $[x]$, 몫집합 $X/{\sim}$는 [[operation-on-equivalence-classes|동치류 위의 연산]]의 것이다. 표준 몫사상, 몫공간, 포화된 집합은 [[quotient-topology|몫위상]]의 것이고, 몫사상은 [[quotient-map|몫사상]]의 것이며, $\bar f$는 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (3)의 것이다. 열린 사상, 닫힌 사상, 위상동형사상, $\simeq$는 [[homeomorphism|위상동형사상]]의 것이다. 아래에서 $(X, \mathcal{T}_X)$는 위상공간이고 $A \subseteq X$이다.

**한 집합을 한 점으로 모으는 관계.** $X$ 위의 관계 $\sim$을, $x, y \in X$에 대하여 $x \sim y$인 것이 정확히 "$x = y$이거나, $x \in A$이고 $y \in A$"일 때로 정한다. 이것을 $A$를 **한 점으로 모으는 관계**라 한다. 이 항목에서 $\sim$은 늘 이 관계이고, $q : X \to X/{\sim}$는 그 표준 몫사상이다.

1. (동치관계와 동치류) $\sim$은 $X$ 위의 동치관계이다. $x \in A$이면 $[x] = A$이고, $x \in X - A$이면 $[x] = \{x\}$이다. 따라서 $A \ne \emptyset$이면
   $$
   \begin{aligned} X/{\sim} &= \{A\} \\ &\quad \cup \bigl\{\{x\} : x \in X - A\bigr\} \end{aligned}
   $$
   이다.
2. (모을 것이 없을 때) $A = \emptyset$이거나 $A$가 한 점 집합이면 $\sim$은 같음 관계 $\{(x, y) \in X \times X : x = y\}$이고, $q : X \to X/{\sim}$는 위상동형사상이다.
3. (모은 점과 포화된 집합) $A \ne \emptyset$이라 하자.
   - (i) 몫공간의 한 점 집합 $\{A\}$가 열린집합인 것은 정확히 $A$가 $X$에서 열린집합일 때이고, $\{A\}$가 닫힌집합인 것은 정확히 $A$가 $X$에서 닫힌집합일 때이다.
   - (ii) $x \in X - A$이면, 몫공간의 한 점 집합 $\{\{x\}\}$가 열린(닫힌)집합인 것은 정확히 $\{x\}$가 $X$에서 열린(닫힌)집합일 때이다.
   - (iii) $U \subseteq X$가 $q$에 대하여 포화된 집합인 것은 정확히 $A \subseteq U$이거나 $A \cap U = \emptyset$일 때이다.
4. (예: 닫힌구간의 왼쪽 절반을 모으기) $X = [0, 1]$이고 $A = [0, \tfrac{1}{2}]$라 하자. 여기서 $[0, 1]$과 그 부분집합에는 $\mathbb{R}$의 보통 위상의 부분공간 위상을 준다. 함수 $f : [0, 1] \to [0, 1]$를
   $$
   f(t) = \begin{cases} 0 & \left(0 \le t \le \tfrac{1}{2}\right) \\ 2t - 1 & \left(\tfrac{1}{2} \le t \le 1\right) \end{cases}
   $$
   로 정한다($t = \tfrac{1}{2}$에서 두 식의 값은 모두 $0$이다).
   - (i) $f$는 $[0, 1]$에서 $[0, 1]$로의 연속인 전사이고, $t, t' \in [0, 1]$에서 $f(t) = f(t')$인 것은 정확히 $t \sim t'$일 때이다.
   - (ii) $f$는 몫사상이고, $\bar f : [0, 1]/{\sim} \to [0, 1]$는 위상동형사상이다. 따라서 $[0, 1]/{\sim} \simeq [0, 1]$이다.
   - (iii) $f$는 닫힌 사상이지만 열린 사상이 아니다. 예컨대 $U = \{t \in [0, 1] : t < \tfrac{1}{4}\}$는 $[0, 1]$에서 열린집합이고 $f(U) = \{0\}$은 $[0, 1]$에서 열린집합이 아니다.
:::

:::english
Topological spaces, open and closed sets, equivalence relations, classes $[x]$ and quotient sets $X/{\sim}$ are as in the corresponding entries. Canonical quotient maps, quotient spaces and saturated sets are as in the entry on quotient topologies, quotient maps as in the entry on quotient maps, and $\bar f$ as in (3) of the entry on the universal property of quotient maps. Open maps, closed maps, homeomorphisms and $\simeq$ are as in the entry on homeomorphisms. Below, $(X, \mathcal{T}_X)$ is a topological space and $A \subseteq X$.

**The relation collapsing a set to a point.** Define a relation $\sim$ on $X$ by declaring, for $x, y \in X$, that $x \sim y$ exactly when "$x = y$, or $x \in A$ and $y \in A$". It is called the relation **collapsing $A$ to a point**. In this entry $\sim$ always denotes this relation, and $q : X \to X/{\sim}$ is its canonical quotient map.

1. (Equivalence relation and classes) $\sim$ is an equivalence relation on $X$. If $x \in A$, then $[x] = A$, and if $x \in X - A$, then $[x] = \{x\}$. Hence, if $A \ne \emptyset$,
   $$
   \begin{aligned} X/{\sim} &= \{A\} \\ &\quad \cup \bigl\{\{x\} : x \in X - A\bigr\} \end{aligned}.
   $$
2. (Nothing to collapse) If $A = \emptyset$ or $A$ is a one-point set, then $\sim$ is the equality relation $\{(x, y) \in X \times X : x = y\}$ and $q : X \to X/{\sim}$ is a homeomorphism.
3. (The collapsed point and saturated sets) Let $A \ne \emptyset$.
   - (i) The one-point set $\{A\}$ of the quotient space is open exactly when $A$ is open in $X$, and $\{A\}$ is closed exactly when $A$ is closed in $X$.
   - (ii) If $x \in X - A$, the one-point set $\{\{x\}\}$ of the quotient space is open (closed) exactly when $\{x\}$ is open (closed) in $X$.
   - (iii) A set $U \subseteq X$ is saturated with respect to $q$ exactly when $A \subseteq U$ or $A \cap U = \emptyset$.
4. (Example: collapsing the left half of the closed interval) Let $X = [0, 1]$ and $A = [0, \tfrac{1}{2}]$, where $[0, 1]$ and its subsets carry the subspace topology of the standard topology of $\mathbb{R}$. Define $f : [0, 1] \to [0, 1]$ by
   $$
   f(t) = \begin{cases} 0 & \left(0 \le t \le \tfrac{1}{2}\right) \\ 2t - 1 & \left(\tfrac{1}{2} \le t \le 1\right) \end{cases}
   $$
   (both formulas give $0$ at $t = \tfrac{1}{2}$).
   - (i) $f$ is a continuous surjection from $[0, 1]$ to $[0, 1]$, and for $t, t' \in [0, 1]$, $f(t) = f(t')$ exactly when $t \sim t'$.
   - (ii) $f$ is a quotient map and $\bar f : [0, 1]/{\sim} \to [0, 1]$ is a homeomorphism. Hence $[0, 1]/{\sim} \simeq [0, 1]$.
   - (iii) $f$ is a closed map but not an open map. For instance, $U = \{t \in [0, 1] : t < \tfrac{1}{4}\}$ is open in $[0, 1]$, while $f(U) = \{0\}$ is not open in $[0, 1]$.
:::

## 직관

$A$의 점들은 모두 서로 묶이고, $A$ 밖의 점은 자기 자신하고만 묶입니다. 그래서 $A$가 공집합이 아니면 몫공간에서 $A$는 점 하나가 되고, 나머지 점은 하나씩 그대로 남습니다((1)). 비유하자면 책상 위에 흩어진 구슬 가운데 빨간 구슬만 한 주머니에 넣는 일입니다. 주머니가 몫공간의 점 $A$, 주머니에 넣지 않은 구슬이 한 점 집합 $\{x\}$에 맞습니다. 빨간 구슬이 하나도 없거나 하나뿐이면 주머니에 넣어도 달라지는 것이 없습니다((2)).

모은 점 $\{A\}$의 역상은 $A$ 자신이므로, 그 점이 열려 있는지 닫혀 있는지는 $A$가 그런지로 정해집니다((3)의 (i)). 그래서 열려 있지만 닫혀 있지 않은 $A$를 모으면, 모은 점 하나가 닫혀 있지 않은 몫공간이 생깁니다.

(4)는 모아서 오히려 익숙한 공간이 되는 예입니다. 왼쪽 절반 $[0, \tfrac{1}{2}]$을 점 $0$ 하나로 누르고 오른쪽 절반을 두 배로 늘이는 $f$가, 몫공간과 $[0, 1]$ 사이의 위상동형을 줍니다. 콤팩트에서 하우스도르프로 가는 연속 전사라서 몫사상이기 때문입니다. 이 $f$는 열린 사상이 아니므로, 몫사상이 열린 사상일 필요는 없다는 예이기도 합니다.

## 증명

:::idea
동치류를 직접 계산하고, 몫공간의 한 점 집합의 역상이 그 동치류라는 것으로 (3)을 얻는다. (4)는 붙이기 보조정리로 $f$의 연속을 얻고, 섬유가 동치류와 같다는 것을 경우를 나눠 확인한 뒤 "콤팩트에서 하우스도르프로"를 쓴다.
:::

:::hint
(3)의 (iii): $U$가 포화된 집합인 것은 모든 $x \in U$에서 $[x] \subseteq U$일 때입니다. $x$가 $A$에 들 때와 들지 않을 때 $[x]$는 무엇입니까?
:::

:::hint
(4)의 (iii): $\{0\}$이 $[0, 1]$에서 열려 있다면 $(0, 1] = [0, 1] - \{0\}$은 $[0, 1]$에서 닫혀 있고, $[0, 1]$은 $\mathbb{R}$에서 닫혀 있습니다.
:::

:::proof
아래에서 "몫위상 (5)"처럼 쓴 것은 [[quotient-topology|몫위상]]의 번호이고, "순서 (2)"는 [[order-properties-of-reals]]의 번호이며, 실수의 구체적인 계산은 [[real-number-arithmetic]]의 (K7)로 한다.

**(1).** 반사: 모든 $x$에서 $x = x$이다. 대칭: 정의의 조건 "$x = y$이거나, $x \in A$이고 $y \in A$"는 $x$와 $y$를 바꾸어도 같은 문장이다. 추이: $x \sim y$이고 $y \sim z$라 하자. $x = y$이면 $x \sim z$는 $y \sim z$이고, $y = z$이면 $x \sim z$는 $x \sim y$이다. 둘 다 아니면 $x, y \in A$이고 $y, z \in A$이므로 $x, z \in A$이고 $x \sim z$이다. 따라서 $\sim$은 [[equivalence-relation|동치관계]]이다.

$x \in A$라 하자. $y \in [x]$인 것은 정확히 $y \sim x$일 때, 곧 $y = x$이거나 $y \in A$일 때이고($x \in A$이므로), $x \in A$이므로 이것은 정확히 $y \in A$일 때이다. 따라서 $[x] = A$이다. $x \in X - A$이면 "$y \in A$이고 $x \in A$"는 거짓이므로 $y \sim x$인 것은 정확히 $y = x$일 때이고, $[x] = \{x\}$이다. $A \ne \emptyset$이라 하자. $X/{\sim}$의 원소는 어떤 $x$에 대한 $[x]$이고, 앞의 계산에 의해 그것은 $A$이거나 $x \in X - A$에 대한 $\{x\}$이다. 거꾸로 $a \in A$이면 $A = [a] \in X/{\sim}$이고, $x \in X - A$이면 $\{x\} = [x] \in X/{\sim}$이다. 따라서 등식이 성립한다.

**(2).** $A = \emptyset$이면 "$x \in A$이고 $y \in A$"는 늘 거짓이므로 $x \sim y$인 것은 정확히 $x = y$일 때이다. $A = \{a\}$이면 "$x \in A$이고 $y \in A$"는 $x = a = y$라는 뜻이므로 $x = y$를 뜻하고, 이때도 $x \sim y$인 것은 정확히 $x = y$일 때이다. 두 경우 모두 $\sim$은 같음 관계이고, 몫위상 (6)의 (i)에 의해 $q$는 위상동형사상이다.

**(3).** (i) $A \ne \emptyset$이므로 $a \in A$가 있고 (1)에 의해 $A = [a] \in X/{\sim}$이다. 몫위상 (5)의 (i)에 의해 $q^{-1}(\{A\}) = A$이다. 몫위상의 정의에 의해 $\{A\}$가 열린집합인 것은 정확히 $q^{-1}(\{A\}) = A$가 $X$에서 열린집합일 때이고, 몫위상 (3)에 의해 $\{A\}$가 닫힌집합인 것은 정확히 $A$가 $X$에서 닫힌집합일 때이다.

(ii) $x \in X - A$이면 (1)에 의해 $\{x\} = [x] \in X/{\sim}$이고, 몫위상 (5)의 (i)에 의해 $q^{-1}(\{\{x\}\}) = \{x\}$이다. 나머지는 (i)과 같다.

(iii) 몫위상 (5)의 (iii)에 의해 $U$가 포화된 집합인 것은 정확히 모든 $x \in U$에서 $[x] \subseteq U$일 때이다. $A \subseteq U$이거나 $A \cap U = \emptyset$이라 하자. $x \in U$이면, $x \in A$일 때 $A \cap U \ne \emptyset$이므로 $A \subseteq U$이고 (1)에 의해 $[x] = A \subseteq U$이며, $x \notin A$일 때 $[x] = \{x\} \subseteq U$이다. 따라서 $U$는 포화된 집합이다. 거꾸로 $U$가 포화된 집합이고 $A \cap U \ne \emptyset$이라 하자. $x \in A \cap U$가 있고 $[x] = A$이므로 $A = [x] \subseteq U$이다.

**(4).** [[metric-subspace-topology]]의 (2)에 의해 $\mathbb{R}$의 부분집합에 준 위상은 보통 위상의 부분공간 위상이고, [[subspace-topology]]의 (4)에 의해 $[0, 1]$의 부분집합에 $[0, 1]$의 부분공간 위상을 주어도 $\mathbb{R}$의 부분공간 위상을 주어도 같다. $B = [\tfrac{1}{2}, 1]$로 둔다.

먼저 실수에 관한 사실을 모은다. $0 < 2$이므로 순서 (6)의 (iv)를 $c = 2$로 쓰면, 실수 $a$, $b$에서 $a \le b$인 것은 정확히 $2a \le 2b$일 때이고 $a < b$인 것은 정확히 $2a < 2b$일 때이다. 순서 (2)의 (ii)에 의해 양변에 같은 수를 더해도 부등식은 그대로이다. 이것으로 다음을 얻는다. 아래에서 $2 \cdot \tfrac{1}{2} = 1$, $2 \cdot 1 - 1 = 1$, $2 \cdot \tfrac{1}{2} - 1 = 0$ 같은 계산은 (K7)이다.
- (가) $t \in B$, 곧 $\tfrac{1}{2} \le t \le 1$이면 $1 \le 2t \le 2$이고 $0 \le 2t - 1 \le 1$이다.
- (나) $\tfrac{1}{2} < t$이면 $1 < 2t$이고 $0 < 2t - 1$이다.
- (다) $2t - 1 = 2t' - 1$이면 양변에 $1$을 더해 $2t = 2t'$이고, $2 \ne 0$이므로 (K11)에 의해 $t = t'$이다.
- (라) $0 \le s \le 1$이고 $t = \tfrac{s + 1}{2}$이면 $1 \le s + 1 \le 2$이고, 순서 (6)의 (iv)를 $c = \tfrac{1}{2}$($0 < \tfrac{1}{2}$, 순서 (6)의 (i))로 쓰면 $\tfrac{1}{2} \le t \le 1$이며, (K) 법칙으로 계산하면 $2t - 1 = s$이다.

(i) **함수.** $g : A \to [0, 1]$를 $g(t) = 0$으로, $h : B \to [0, 1]$를 $h(t) = 2t - 1$로 정한다. (가)에 의해 $h$의 값은 $[0, 1]$에 든다. [[interval]]의 정의에 의해 $[0, 1] = A \cup B$이고 $A \cap B = \{\tfrac{1}{2}\}$이며, $g(\tfrac{1}{2}) = 0 = h(\tfrac{1}{2})$이다. [[pasting-lemma|붙이기 보조정리]]의 (1)에 의해 $f = g \cup h$는 $[0, 1]$에서 $[0, 1]$로의 함수이고, $f|_A = g$, $f|_B = h$이다. 이것이 위 식의 $f$이다.

**연속.** $A$와 $B$는 [[open-and-closed-sets-of-reals]]의 (2)에 의해 보통 거리에서 닫힌집합이고, [[closed-set]]의 (6)과 [[standard-topology-on-reals]]의 (5)에 의해 보통 위상에서 닫힌집합이며, [[subspace-topology]]의 (3)의 (i)에 의해 $[0, 1]$에서 닫힌집합이다. $g$는 상수함수이므로 [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 연속이다. [[homeomorphism-examples|위상동형의 예]]의 (1)을 $a = 2$, $b = -1$에 쓰면 $k(t) = 2t - 1$로 정한 $k : \mathbb{R} \to \mathbb{R}$는 위상동형사상이므로 연속이다. [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)에 의해 $k|_B : B \to \mathbb{R}$는 연속이고, 그 값이 모두 $[0, 1]$에 들므로 같은 항목의 (3)의 (i)에 의해 $h = k|_B : B \to [0, 1]$는 연속이다. [[pasting-lemma|붙이기 보조정리]]의 (3)에 의해 $f$는 연속이다.

**전사.** $s \in [0, 1]$이면 (라)의 $t$는 $B$에 들고 $f(t) = h(t) = 2t - 1 = s$이다.

**섬유.** $t, t' \in [0, 1]$이라 하자. 순서 (1)의 (iii)에 의해 각 점은 $A$에 들거나 $\tfrac{1}{2} < t$를 만족한다. 둘 다 $A$에 들면 $f(t) = 0 = f(t')$이고 $t \sim t'$이다. $t \in A$이고 $\tfrac{1}{2} < t'$이면 $f(t) = 0$이고 (나)에 의해 $0 < f(t')$이므로 순서 (1)의 (i)에 의해 $f(t) \ne f(t')$이며, $t' \notin A$이고 $t \ne t'$이므로($t \le \tfrac{1}{2} < t'$) $t \sim t'$도 아니다. $t$와 $t'$을 바꾼 경우도 같다. 둘 다 $\tfrac{1}{2} < t$, $\tfrac{1}{2} < t'$이면 $f(t) = 2t - 1$, $f(t') = 2t' - 1$이고 (다)에 의해 $f(t) = f(t')$인 것은 정확히 $t = t'$일 때이며, 둘 다 $A$에 들지 않으므로 $t \sim t'$인 것도 정확히 $t = t'$일 때이다. 따라서 모든 경우에 $f(t) = f(t')$인 것은 정확히 $t \sim t'$일 때이다.

(ii) $0 < 1$이므로 [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 $[0, 1]$은 콤팩트이다. [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (3)의 (i)에 의해 $\mathbb{R}$은 하우스도르프 공간이고, [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (1)에 의해 부분공간 위상을 준 $[0, 1]$도 하우스도르프 공간이다. [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (3)에 의해 $f$는 몫사상이다. (i)에 의해 [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (5)의 가정이 성립하므로 $\bar f$는 위상동형사상이고 $[0, 1]/{\sim} \simeq [0, 1]$이다.

(iii) [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (2)에 의해 $f$는 닫힌 사상이다. $U$를 본다. [[open-and-closed-sets-of-reals]]의 (1)에 의해 $\{x \in \mathbb{R} : x < \tfrac{1}{4}\}$는 보통 거리에서 열린집합이고, [[standard-topology-on-reals]]의 (5)에 의해 보통 위상에서 열린집합이다. $U$는 이것과 $[0, 1]$의 교집합이므로 [[subspace-topology]]의 부분공간 위상의 정의에 의해 $[0, 1]$에서 열린집합이다. $t \in U$이면 $t < \tfrac{1}{4} < \tfrac{1}{2}$이므로 순서 (1)의 (v)에 의해 $t \in A$이고 $f(t) = 0$이다. $0 \in U$이므로 $f(U) = \{0\}$이다.

$\{0\}$이 $[0, 1]$에서 열린집합이라 하자. [[closed-set]]의 정의에 의해 $[0, 1] - \{0\}$은 $[0, 1]$에서 닫힌집합이다. [[open-and-closed-sets-of-reals]]의 (2)에 의해 $[0, 1]$은 보통 거리에서, 위와 같이 보통 위상에서 닫힌집합이므로, [[subspace-topology]]의 (3)의 (iii)에 의해 $[0, 1] - \{0\}$은 $\mathbb{R}$에서 닫힌집합이다. 그런데 [[interval]]의 정의에 의해 $[0, 1] - \{0\} = (0, 1]$이고, [[open-and-closed-sets-of-reals]]의 (3)에 의해 $(0, 1]$은 보통 거리에서 닫힌집합이 아니며, [[closed-set]]의 (6)에 의해 보통 위상에서도 닫힌집합이 아니다. 모순이므로 $\{0\}$은 $[0, 1]$에서 열린집합이 아니고, $f$는 열린 사상이 아니다.
:::

## 예시와 반례

:::example[세 점 공간에서 닫힌 두 점을 모으기]
$X = \{1, 2, 3\}$에 [[topology-examples]]의 (8)의 (i)의 위상 $\{\emptyset, \{1\}, \{1, 2\}, X\}$를 주고 $A = \{2, 3\}$을 모읍니다. $X - A = \{1\}$이 열려 있으므로 $A$는 닫힌집합이고, $A$는 위상의 원소가 아니므로 열린집합이 아닙니다. (1)에 의해 $X/{\sim} = \{A, \{1\}\}$이고, (3)의 (i)에 의해 모은 점 $\{A\}$는 닫혀 있지만 열려 있지 않습니다. (3)의 (ii)에 의해 $\{\{1\}\}$은 열려 있습니다. 따라서 몫위상은 $\{\emptyset, \{\{1\}\}, X/{\sim}\}$입니다.
:::

:::counterexample[모은 집합 위에서 상수가 아닌 함수]
(4)의 $[0, 1]$에서 항등함수 $i : [0, 1] \to [0, 1]$를 봅니다. $0$과 $\tfrac{1}{2}$은 둘 다 $A$에 들어 $0 \sim \tfrac{1}{2}$이지만 $i(0) = 0 \ne \tfrac{1}{2} = i(\tfrac{1}{2})$입니다. [[quotient-map|몫사상]]의 (3)에 의해 $q$는 몫사상이고 [[quotient-topology|몫위상]]의 (5)의 (i)에 의해 $q(0) = q(\tfrac{1}{2})$이므로, [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (2)의 (i)에 의해 $g \circ q = i$인 함수 $g : [0, 1]/{\sim} \to [0, 1]$는 없습니다. 몫공간 위의 함수로 내려가는 것은 $A$ 위에서 상수인 함수뿐입니다.
:::

## 확인 질문

:::check[$\mathbb{R}$에서 $\mathbb{Z}$를 한 점으로 모으면 모은 점은 닫혀 있는가, 열려 있는가?]
닫혀 있고 열려 있지 않습니다. [[open-and-closed-sets-of-reals]]의 (5)에 의해 $\mathbb{Z}$는 보통 거리에서 닫힌집합이고 열린집합이 아니며, [[closed-set]]의 (6)과 [[standard-topology-on-reals]]의 (5)에 의해 보통 위상에서도 그렇습니다. $\mathbb{Z} \ne \emptyset$이므로 (3)의 (i)에 의해 모은 점 $\{\mathbb{Z}\}$는 몫공간에서 닫혀 있고 열려 있지 않습니다.
:::

:::check[(4)에서 $\{t \in [0, 1] : t < \tfrac{1}{4}\}$는 $q$에 대하여 포화된 집합인가?]
아닙니다. 이 집합은 $0 \in A$를 원소로 가지므로 $A$와 만나지만, $\tfrac{1}{2} \in A$를 원소로 갖지 않으므로 $A$를 포함하지 않습니다. (3)의 (iii)에 의해 포화된 집합이 아닙니다. 그래서 이 열린집합 $U$의 상 $q(U)$가 몫공간에서 열려 있다고 [[quotient-topology|몫위상]]의 (4)의 (iii)으로 말할 수 없습니다. 실제로 $\bar f \circ q = f$이므로 [[preimage-and-set-operations|역상과 집합의 연산]]의 (4)에 의해 $f(U) = \bar f(q(U))$이고, (4)의 (iii)에 의해 이것은 열려 있지 않으며, $\bar f$가 위상동형사상이므로 [[homeomorphism|위상동형사상]]의 (2)의 (i)에 의해 $q(U)$도 열려 있지 않습니다.
:::
