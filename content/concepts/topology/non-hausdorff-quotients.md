---
title: 하우스도르프가 아닌 몫공간의 예
title_en: Examples of Non-Hausdorff Quotient Spaces
aliases: [유리수 차이로 붙인 실수, 열린구간을 한 점으로 모은 실수, 세 점 몫공간, non-Hausdorff quotient]
kind: proposition
field: topology
msc: ["54B15", "54D10"]
level: undergrad
summary: 차가 유리수인 실수끼리 붙인 몫공간은 밀착위상을 갖고, 실수에서 열린구간을 한 점으로 모은 몫공간과 닫힌구간에서 그 내부를 한 점으로 모은 세 점 몫공간은 T₁ 공간이 아니다. 하우스도르프 공간의 몫공간이 하우스도르프 공간이 아닐 수 있다는 예이다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, image-and-preimage, preimage-and-set-operations, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, real-number-arithmetic, real-order-axioms, order-properties-of-reals, rational-and-irrational-numbers, rationals-are-dense, interval, topological-space, topology-examples, closed-set, open-set-in-metric-space, open-ball, open-and-closed-sets-of-reals, standard-topology-on-reals, subspace-topology, metric-subspace-topology, continuous-map, continuity-criteria, homeomorphism, product-topology, maps-into-a-product, hausdorff-space, metric-space-is-hausdorff, quotient-topology, quotient-map, universal-property-of-quotient-maps, collapsing-a-subset, connected-space, hausdorff-and-quotients]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "The quotient topology 절의 예 collapse-space, content/homeomorphisms.tex:165–173; Interior, closure, boundary, and limit points 절의 예, content/topological-spaces.tex:625–627; 연습문제 1.2, content/exercises.tex:13"
    checked: original
    note: "(2)와 (3)의 관계는 출처의 예 collapse-space(165–173)의 x ∼ y 를 'x = y 이거나 x, y ∈ U' 로 정한 관계이고, 이 사이트의 collapsing-a-subset 의 관계이다. 출처의 예 bag-closing-example(174–183)은 [−1, 1] 의 두 끝점 {−1, 1} 을 모으고, (3)은 [0, 1] 에서 두 끝점을 뺀 (0, 1) 을 모은다. 출처의 예(topological-spaces.tex:625–627)는 ℚ 가 ℝ 에서 조밀하다는 것, 곧 모든 근방이 유리수를 품는다는 것을 보인다. (1)의 (ii)의 증명은 같은 사실을 이 사이트의 rationals-are-dense (2)로 쓴다. 출처의 연습문제 1.2 는 세 점 집합 {a, b, c} 위의 위상을 모두 구하라고 한다. (3)의 몫위상은 그런 위상의 하나이다. 출처의 예(content/topological-spaces.tex:677–683)는 세 점 집합 위의 위상 {∅, {b}, {c}, {b, c}, X} 가 T₀ 이지만 T₁ 이 아니라고 적는다. (3)과 같은 결론(세 점 공간이 T₁ 이 아니다)을 다른 위상으로 보인 것이다. 출처의 예(content/topological-spaces.tex:668–670)는 점이 둘 이상인 밀착공간이 T₀ 도 T₁ 도 T₂ 도 아니라고 적는다. (1)의 (ii)(iii)의 몫공간(밀착위상이고 서로 다른 두 점이 있다)과 같은 결론이다. 확인 질문 '(3)의 몫공간은 연결공간인가?'는 출처 연습문제 2.2(content/exercises.tex:76)가 다른 위상의 세 점 공간에 묻는 것과 같은 물음이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(ℝ/ℚ 가 밀착위상인 까닭 — 공집합이 아닌 열린 U 에 U + ℚ = ℝ, 하우스도르프 판정에 열린 사상 가정이 쓰이는 곳, 공집합의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간, 열린집합, 닫힌집합은 [[topological-space]], [[closed-set]]의 것이고, 이산위상과 밀착위상, 세 점 위의 위상은 [[topology-examples]]의 것이다. $T_1$ 공간과 하우스도르프 공간은 [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 것이고, 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이다. 동치관계, 동치류 $[x]$, 몫집합은 [[operation-on-equivalence-classes|동치류 위의 연산]]의 것이고, 표준 몫사상과 몫공간은 [[quotient-topology|몫위상]]의 것이며, 한 집합을 한 점으로 모으는 관계는 [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 것이다. 유리수와 무리수, $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 구간의 기호는 [[interval]]의 것이다. $\mathbb{R}$에는 보통 위상을, $\mathbb{R}$의 부분집합에는 그 부분공간 위상을, $\mathbb{R} \times \mathbb{R}$에는 곱위상을 준다. 아래 (1), (2), (3)에서 $\sim$은 각각 그 번호에서 정한 관계이고 $q$는 그 표준 몫사상이다.

1. (차가 유리수인 실수끼리 붙이기) $\mathbb{R}$ 위의 관계 $\sim$을, 실수 $x$, $y$에 대하여 $x \sim y$인 것이 정확히 $x - y$가 유리수일 때로 정한다.
   - (i) $\sim$은 동치관계이고, 실수 $x$의 동치류는 $[x] = \{x + r : r \in \mathbb{Q}\}$이다. 특히 $[0] = \mathbb{Q}$이다.
   - (ii) 몫공간 $\mathbb{R}/{\sim}$의 위상은 밀착위상이다.
   - (iii) 무리수 $z$에 대하여 $[0] \ne [z]$이다. 따라서 $\mathbb{R}/{\sim}$에는 서로 다른 두 점이 있고, $\mathbb{R}/{\sim}$는 $T_1$ 공간이 아니며 하우스도르프 공간도 아니다.
   - (iv) $\sim$은 $\mathbb{R} \times \mathbb{R}$의 닫힌집합이 아니다.
2. (열린구간을 한 점으로 모으기) $A = (0, 1)$이고 $\sim$이 $\mathbb{R}$에서 $A$를 한 점으로 모으는 관계라 하자.
   - (i) 몫공간 $\mathbb{R}/{\sim}$의 한 점 집합 $\{A\}$는 열린집합이고 닫힌집합이 아니다. 따라서 $\mathbb{R}/{\sim}$는 $T_1$ 공간이 아니고 하우스도르프 공간도 아니다.
   - (ii) $\{0\}$은 $\mathbb{R}/{\sim}$의 점이고 $\{0\} \ne A$이다. $\mathbb{R}/{\sim}$의 열린집합 $V$가 $\{0\} \in V$를 만족하면 $A \in V$이다.
3. (닫힌구간에서 열린구간을 모으기) $A = (0, 1)$이고 $\sim$이 $[0, 1]$에서 $A$를 한 점으로 모으는 관계라 하자. 그러면 $[0, 1]/{\sim} = \{\{0\}, A, \{1\}\}$이고 이 세 점은 서로 다르며, 몫위상은
   $$
   \begin{aligned} & \bigl\{\emptyset, \{A\}, \{\{0\}, A\}, \\ & \quad \{A, \{1\}\}, [0, 1]/{\sim}\bigr\} \end{aligned}
   $$
   이다. $\{0\}$을 $1$로, $A$를 $2$로, $\{1\}$을 $3$으로 보내는 함수는 몫공간 $[0, 1]/{\sim}$에서 [[topology-examples]]의 (8)의 (ii)의 위상을 준 $\{1, 2, 3\}$으로의 위상동형사상이다. 이 몫공간은 $T_1$ 공간이 아니다.
:::

:::english
Topological spaces, open sets and closed sets are as in the corresponding entries, and the discrete and indiscrete topologies and the topologies on three points are as in the entry on examples of topologies. $T_1$ spaces and Hausdorff spaces are as in the entry on $T_1$ and Hausdorff spaces, and homeomorphisms and $\simeq$ are as in the entry on homeomorphisms. Equivalence relations, equivalence classes $[x]$ and quotient sets are as in the entry on operations on equivalence classes; canonical quotient maps and quotient spaces are as in the entry on quotient topologies; and the relation collapsing a set to a point is as in the entry on collapsing a subset to a point. Rational and irrational numbers and $\mathbb{Q}$ are as in the entry on rational and irrational numbers, and interval notation is as in the entry on intervals. $\mathbb{R}$ carries the standard topology, subsets of $\mathbb{R}$ carry the subspace topology, and $\mathbb{R} \times \mathbb{R}$ carries the product topology. In each of (1), (2), (3) below, $\sim$ is the relation defined in that item and $q$ is its canonical quotient map.

1. (Identifying reals whose difference is rational) Define a relation $\sim$ on $\mathbb{R}$ by letting $x \sim y$ exactly when $x - y$ is rational, for real numbers $x$, $y$.
   - (i) $\sim$ is an equivalence relation, and the class of a real number $x$ is $[x] = \{x + r : r \in \mathbb{Q}\}$. In particular, $[0] = \mathbb{Q}$.
   - (ii) The topology of the quotient space $\mathbb{R}/{\sim}$ is the indiscrete topology.
   - (iii) For an irrational number $z$, $[0] \ne [z]$. Hence $\mathbb{R}/{\sim}$ has two distinct points, and $\mathbb{R}/{\sim}$ is neither a $T_1$ space nor a Hausdorff space.
   - (iv) $\sim$ is not closed in $\mathbb{R} \times \mathbb{R}$.
2. (Collapsing an open interval to a point) Let $A = (0, 1)$ and let $\sim$ be the relation on $\mathbb{R}$ collapsing $A$ to a point.
   - (i) The singleton $\{A\}$ in the quotient space $\mathbb{R}/{\sim}$ is open and not closed. Hence $\mathbb{R}/{\sim}$ is neither a $T_1$ space nor a Hausdorff space.
   - (ii) $\{0\}$ is a point of $\mathbb{R}/{\sim}$ and $\{0\} \ne A$. If $V$ is an open set of $\mathbb{R}/{\sim}$ with $\{0\} \in V$, then $A \in V$.
3. (Collapsing the open interval in a closed interval) Let $A = (0, 1)$ and let $\sim$ be the relation on $[0, 1]$ collapsing $A$ to a point. Then $[0, 1]/{\sim} = \{\{0\}, A, \{1\}\}$, these three points are distinct, and the quotient topology is
   $$
   \begin{aligned} & \bigl\{\emptyset, \{A\}, \{\{0\}, A\}, \\ & \quad \{A, \{1\}\}, [0, 1]/{\sim}\bigr\}. \end{aligned}
   $$
   The function sending $\{0\}$ to $1$, $A$ to $2$ and $\{1\}$ to $3$ is a homeomorphism from the quotient space $[0, 1]/{\sim}$ onto $\{1, 2, 3\}$ with the topology of (8)(ii) in the entry on examples of topologies. This quotient space is not a $T_1$ space.
:::

## 직관

$\mathbb{R}$은 하우스도르프 공간이지만, 점을 붙이는 방법에 따라 몫공간은 하우스도르프 공간이 아닐 수 있습니다. 세 예는 그것이 일어나는 두 가지 모습을 보여 줍니다.

(1)에서는 동치류 하나하나가 $\mathbb{R}$ 안에 빽빽이 퍼져 있습니다. 동치류 $[x]$는 $x$를 유리수만큼 옮긴 점 전체이므로 어느 열린구간과도 만납니다. 그래서 공집합이 아닌 열린집합의 역상이 포화된 집합이려면 $\mathbb{R}$ 전체여야 하고, 몫공간에는 공집합과 전체 말고 열린집합이 없습니다. 동치류 $[0] = \mathbb{Q}$가 닫혀 있지 않다는 것이 [[hausdorff-and-quotients|몫공간과 하우스도르프 성질]]의 (1)로 보면 $T_1$이 아닌 까닭입니다.

(2)와 (3)에서는 모은 집합이 열려 있지만 닫혀 있지 않습니다. 모은 점 $A$는 그 자체로 열린 한 점 집합 $\{A\}$를 갖지만, 경계에 있던 점 $0$은 $A$와 떨어질 수 없습니다. $0$ 둘레의 열린집합은 $0$에 가까운 양수를 품고, 그 양수는 모두 $A$에 들어 한 점 $A$로 갔기 때문입니다. 비유하자면 문턱 바로 앞에 선 사람($0$)은 방 안 사람들 전체를 하나로 묶은 무리($A$)와 늘 한 울타리 안에 들게 됩니다.

## 증명

:::idea
(1)의 (ii)는 유리수의 조밀성으로 공집합이 아닌 포화된 열린집합이 모든 실수를 품는다는 것을 보인다. (2)와 (3)은 [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 (1)과 (3)으로 몫위상을 열린구간의 열림·닫힘으로 바꿔 계산한다.
:::

:::hint
(1)의 (ii): $q^{-1}(V)$가 공집합이 아닌 열린집합이면 어떤 열린구간 $(a - \varepsilon, a + \varepsilon)$을 품습니다. 실수 $x$에 유리수 $\rho$를 더해 이 구간에 넣을 수 있습니까?
:::

:::hint
(1)의 (iv): $y$를 $(0, y)$로 보내는 연속함수로 $\sim$의 역상을 계산해 봅니다.
:::

:::hint
(3): 몫공간의 부분집합은 여덟 개입니다. [[quotient-topology|몫위상]]의 (5)의 (ii)로 각각에 속한 동치류의 합집합이 $[0, 1]$에서 열려 있는지 봅니다.
:::

:::proof
아래에서 "몫위상 (5)"처럼 쓴 것은 [[quotient-topology|몫위상]]의 번호이고, "모으기 (1)"처럼 쓴 것은 [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 번호이며, "실수 (6)"처럼 쓴 것은 [[open-and-closed-sets-of-reals]]의 번호이고, "순서 (2)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이다. 실수의 덧셈과 뺄셈의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로 한다. [[standard-topology-on-reals]]의 (5)와 [[closed-set]]의 (6)에 의해 $\mathbb{R}$의 부분집합이 보통 위상에서 열린(닫힌)집합인 것은 정확히 보통 거리에서 열린(닫힌)집합일 때이고, 아래에서는 이것을 따로 적지 않는다.

**(1)의 (i).** [[rationals-are-dense|유리수의 조밀성]]의 (1)에 의해 정수 $0$은 유리수이고, 유리수 $p$, $p'$에서 $-p$와 $p + p'$은 유리수이다. 반사: $x - x = 0$이다. 대칭: $x - y$가 유리수이면 $y - x = -(x - y)$도 유리수이다. 추이: $x - y$와 $y - z$가 유리수이면 $x - z = (x - y) + (y - z)$도 유리수이다. 따라서 $\sim$은 [[equivalence-relation|동치관계]]이다. [[equivalence-class|동치류]]의 정의에 의해 $y \in [x]$인 것은 정확히 $y \sim x$, 곧 $y - x$가 유리수일 때이다. 이때 $r = y - x$로 두면 $r \in \mathbb{Q}$이고 $y = x + r$이다. 거꾸로 $r \in \mathbb{Q}$이면 $(x + r) - x = r$이므로 $x + r \in [x]$이다. 따라서 $[x] = \{x + r : r \in \mathbb{Q}\}$이고, $x = 0$이면 $0 + r = r$이므로 $[0] = \mathbb{Q}$이다.

**(1)의 (ii).** 몫위상의 정의와 [[topological-space]]의 조건 (i)에 의해 $\emptyset$과 $\mathbb{R}/{\sim}$는 열린집합이다. $V$가 공집합이 아닌 열린집합이라 하고 $U = q^{-1}(V)$로 두자. 몫위상의 정의에 의해 $U$는 $\mathbb{R}$의 열린집합이고, 몫위상 (4)의 (i)에 의해 포화된 집합이다. $V \ne \emptyset$이므로 $P \in V$가 있고, 몫집합의 정의에 의해 $P = [a]$인 실수 $a$가 있으며, $q(a) = [a] = P \in V$이므로 $a \in U$이다. [[open-set-in-metric-space|거리공간의 열린집합]]의 정의에 의해 $B(a, \varepsilon) \subseteq U$인 실수 $\varepsilon > 0$이 있고, [[open-ball|열린 공]]의 (5)에 의해 $B(a, \varepsilon) = (a - \varepsilon, a + \varepsilon)$이다.

$x$가 실수라 하자. $0 < \varepsilon$이므로 순서 (3)의 (ii)와 [[real-order-axioms|실수의 순서 공리]]의 (W2)에 의해 $-\varepsilon < \varepsilon$이고, 순서 (2)의 (ii)에 의해 양변에 $a$를 더하면 $a - \varepsilon < a + \varepsilon$이며, 다시 양변에 $-x$를 더하면 $(a - \varepsilon) - x < (a + \varepsilon) - x$이다. [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $(a - \varepsilon) - x < \rho < (a + \varepsilon) - x$인 유리수 $\rho$가 있고, 순서 (2)의 (ii)에 의해 양변에 $x$를 더하면 $a - \varepsilon < x + \rho < a + \varepsilon$이다. 따라서 $u = x + \rho \in U$이다. $x - u = -\rho$는 유리수이므로 $x \sim u$이고, $U$가 포화된 집합이므로 몫위상 (5)의 (iii)에 의해 $x \in U$이다. 따라서 $U = \mathbb{R}$이다. 몫위상 (5)의 (i)에 의해 $q$는 전사이므로 몫위상 (4)의 (ii)에 의해 $V = q(q^{-1}(V)) = q(\mathbb{R}) = \mathbb{R}/{\sim}$이다. 따라서 몫위상은 $\{\emptyset, \mathbb{R}/{\sim}\}$, 곧 밀착위상이다.

**(1)의 (iii).** $z$가 무리수라 하자. $z - 0 = z$는 유리수가 아니므로 $0 \sim z$가 아니고, [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]에 의해 $[0] \ne [z]$이다. [[open-and-closed-sets-of-reals]]의 (6)의 (i)을 $a = 0$, $b = 1$에 쓰면 무리수가 있으므로, $[0]$과 그 무리수의 동치류는 $\mathbb{R}/{\sim}$의 서로 다른 두 점이다. (ii)에 의해 $\mathbb{R}/{\sim}$의 위상은 밀착위상이므로, [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 (4)에 의해 $\mathbb{R}/{\sim}$는 $T_1$ 공간이 아니고 하우스도르프 공간도 아니다.

**(1)의 (iv).** $j(y) = (0, y)$로 정한 $j : \mathbb{R} \to \mathbb{R} \times \mathbb{R}$는 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (4)의 (ii)에 의해 연속이다. 실수 $y$에 대하여 역상의 정의에 의해 $y \in j^{-1}(\sim)$인 것은 정확히 $(0, y) \in \sim$, 곧 $0 - y = -y$가 유리수일 때이다. [[rationals-are-dense|유리수의 조밀성]]의 (1)에 의해 $-y$가 유리수이면 $y = -(-y)$도 유리수이고, $y$가 유리수이면 $-y$도 유리수이므로, $j^{-1}(\sim) = \mathbb{Q}$이다. $\sim$이 닫힌집합이라면 [[continuity-criteria|연속의 판정]]의 (1)에 의해 $\mathbb{Q}$가 $\mathbb{R}$의 닫힌집합이 되어 실수 (6)의 (ii)와 어긋난다. 따라서 $\sim$은 닫힌집합이 아니다.

**(2).** 순서 (5)의 (ii)에 의해 $0 < 1$이고, 순서 (8)을 $c = 1$에 쓰면 $0 < \tfrac{1}{2} < 1$이므로 $\tfrac{1}{2} \in A$이고 $A \ne \emptyset$이다.

(i) 실수 (1)에 의해 $A$는 $\mathbb{R}$의 열린집합이고, 실수 (4)에 의해 닫힌집합이 아니다. 모으기 (3)의 (i)에 의해 $\{A\}$는 몫공간의 열린집합이고 닫힌집합이 아니다. $A$는 몫공간의 점이고 $\{A\}$가 닫힌집합이 아니므로, [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 (2)의 (a)에서 (b)로 몫공간은 $T_1$ 공간이 아니고, 같은 항목의 (1)에 의해 하우스도르프 공간도 아니다.

(ii) $0 \notin A$이므로 모으기 (1)에 의해 $[0] = \{0\}$은 몫집합의 원소이고, $\tfrac{1}{2} \in A$이며 $\tfrac{1}{2} \ne 0$이므로 $A \ne \{0\}$이다. $V$가 열린집합이고 $\{0\} \in V$라 하자. $U = q^{-1}(V)$는 $\mathbb{R}$의 열린집합이고, $q(0) = \{0\} \in V$이므로 $0 \in U$이다. 앞과 같이 $(-\varepsilon, \varepsilon) \subseteq U$인 실수 $\varepsilon > 0$이 있다. 순서 (1)의 (iii)에 의해 $\varepsilon \le 1$이거나 $1 < \varepsilon$이다. $\varepsilon \le 1$이면 $t = \tfrac{\varepsilon}{2}$로, $1 < \varepsilon$이면 $t = \tfrac{1}{2}$로 둔다. 순서 (8)에 의해 앞의 경우 $0 < t < \varepsilon \le 1$이고, 뒤의 경우 $0 < t < 1 < \varepsilon$이다. 어느 경우에도 순서 (1)의 (v)에 의해 $0 < t < 1$이고 $t < \varepsilon$이며, 순서 (3)의 (ii)에 의해 $-\varepsilon < 0$이므로 (W2)에 의해 $-\varepsilon < t$이다. 따라서 $t \in (-\varepsilon, \varepsilon) \subseteq U$이고 $t \in A$이다. 모으기 (1)에 의해 $q(t) = [t] = A$이고, $t \in U = q^{-1}(V)$이므로 $A \in V$이다.

**(3).** [[interval]]의 정의에 의해 $A \subseteq [0, 1]$이고 $[0, 1] - A = \{0, 1\}$이다. (2)와 같이 $\tfrac{1}{2} \in A$이므로 $A \ne \emptyset$이다. 모으기 (1)에 의해 $[0, 1]/{\sim} = \{A\} \cup \{\{0\}, \{1\}\}$이다. $\tfrac{1}{2}$은 $A$에 들고 $\{0\}$과 $\{1\}$에 들지 않으며, $0 \ne 1$이므로, 세 집합 $\{0\}$, $A$, $\{1\}$은 서로 다르다.

$[0, 1]$의 몇 부분집합의 열림을 먼저 본다. [[metric-subspace-topology|거리 부분공간의 위상]]의 (2)에 의해 $[0, 1]$의 위상은 보통 위상의 부분공간 위상이다.
- (가) $A = (0, 1)$, $[0, 1) = (-1, 1) \cap [0, 1]$, $(0, 1] = (0, 2) \cap [0, 1]$, $[0, 1]$은 $[0, 1]$에서 열린집합이다. 실수 (1)에 의해 $(0, 1)$, $(-1, 1)$, $(0, 2)$는 $\mathbb{R}$의 열린집합이고, [[subspace-topology]]의 부분공간 위상의 정의에 의해 그것과 $[0, 1]$의 교집합은 $[0, 1]$에서 열려 있으며, $A \cap [0, 1] = A$이다. $[0, 1]$은 [[topological-space]]의 조건 (i)에 의해 열려 있다. 교집합의 등식은 [[interval]]의 정의와 순서로 원소마다 확인한다.
- (나) $\{0\}$은 $[0, 1]$에서 열린집합이 아니다. 이것은 모으기 (4)의 (iii)의 마지막 문장이다.
- (다) $\{1\}$은 $[0, 1]$에서 열린집합이 아니다. 열려 있다면 [[closed-set]]의 정의에 의해 $[0, 1] - \{1\} = [0, 1)$은 $[0, 1]$에서 닫혀 있다. 실수 (2)에 의해 $[0, 1]$은 $\mathbb{R}$의 닫힌집합이므로, [[subspace-topology]]의 (3)의 (iii)에 의해 $[0, 1)$은 $\mathbb{R}$의 닫힌집합이 되어 실수 (3)과 어긋난다.
- (라) $\{0, 1\}$은 $[0, 1]$에서 열린집합이 아니다. 열려 있다면 (가)의 $[0, 1)$과의 교집합 $\{0, 1\} \cap [0, 1) = \{0\}$이 [[topological-space]]의 조건 (iii)에 의해 $[0, 1]$에서 열려 있어 (나)와 어긋난다.

몫위상 (5)의 (ii)에 의해 $\mathcal{V} \subseteq [0, 1]/{\sim}$가 열린집합인 것은 정확히 $\bigcup \mathcal{V}$가 $[0, 1]$에서 열린집합일 때이다. 여덟 부분집합의 합집합은 다음과 같다: $\emptyset$은 $\emptyset$, $\{A\}$는 $(0, 1)$, $\{\{0\}\}$은 $\{0\}$, $\{\{1\}\}$은 $\{1\}$, $\{\{0\}, \{1\}\}$은 $\{0, 1\}$, $\{\{0\}, A\}$는 $[0, 1)$, $\{A, \{1\}\}$은 $(0, 1]$, 세 점 전체는 $[0, 1]$. (가)–(라)와 $\emptyset$이 열려 있다는 것에 의해 열린 것은 정확히 주어진 다섯이다.

$\varphi$를 $\{0\}$을 $1$로, $A$를 $2$로, $\{1\}$을 $3$으로 보내는 함수라 하자. 세 점이 서로 다르므로 $\varphi$는 함수이고 전단사이다. 몫위상의 다섯 원소의 상은 차례로 $\emptyset$, $\{2\}$, $\{1, 2\}$, $\{2, 3\}$, $\{1, 2, 3\}$이고, 이것은 [[topology-examples]]의 (8)의 (ii)의 위상의 다섯 원소 전체이다. 따라서 $\varphi$는 열린 사상이다. 또 그 위상의 각 원소의 역상은 몫위상의 원소이므로 $\varphi$는 연속이다. [[homeomorphism|위상동형사상]]의 (1)에 의해 연속인 전단사이고 열린 사상인 $\varphi$는 위상동형사상이다.

$\{A\}$의 여집합 $\{\{0\}, \{1\}\}$이 열린집합이 아니므로 [[closed-set]]의 정의에 의해 $\{A\}$는 닫힌집합이 아니고, [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 (2)의 (a)에서 (b)로 이 몫공간은 $T_1$ 공간이 아니다.
:::

## 예시와 반례

:::example[유리수 차이로 붙인 몫공간 위의 연속함수]
(1)의 몫공간 $\mathbb{R}/{\sim}$에서 $\mathbb{R}$로 가는 연속함수는 상수입니다. $g : \mathbb{R}/{\sim} \to \mathbb{R}$가 연속이고 $P$, $P'$이 몫공간의 두 점이라 합시다. $g(P) \ne g(P')$이라면 [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (3)의 (i)에 의해 $g(P)$와 $g(P')$을 각각 품고 서로 만나지 않는 열린집합 $W$, $W'$이 있습니다. 그 역상 $g^{-1}(W)$, $g^{-1}(W')$은 열린집합이고 각각 $P$와 $P'$을 품어 공집합이 아니므로, (1)의 (ii)에 의해 둘 다 $\mathbb{R}/{\sim}$ 전체입니다. 그러면 $g(P) \in W \cap W'$이 되어 $W \cap W' = \emptyset$과 어긋납니다. 따라서 $g(P) = g(P')$입니다. 차가 유리수이면 같은 값을 갖는 연속함수 $f : \mathbb{R} \to \mathbb{R}$는 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (3)에 의해 이런 $g$를 하나 정하므로 상수함수입니다.
:::

:::counterexample[열린구간 대신 닫힌구간을 모은 몫공간]
(2)에서 $A$ 대신 닫힌구간 $B = [0, 1]$을 $\mathbb{R}$에서 한 점으로 모읍니다. [[open-and-closed-sets-of-reals]]의 (2)에 의해 $B$는 보통 거리에서 닫힌집합이고, [[closed-set]]의 (6)과 [[standard-topology-on-reals]]의 (5)에 의해 보통 위상에서도 닫힌집합이므로 [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 (3)의 (i)에 의해 모은 점 $\{B\}$는 닫혀 있습니다. $x \notin B$인 실수 $x$에 대하여 $\{x\}$는 [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (2)에 의해 보통 거리에서, 같은 까닭으로 보통 위상에서 닫힌집합이므로, [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 (3)의 (ii)에 의해 몫공간의 한 점 집합 $\{\{x\}\}$도 닫혀 있습니다. [[hausdorff-and-quotients|몫공간과 하우스도르프 성질]]의 (1)로 말하면 동치류 $B$와 $\{x\}$가 모두 닫혀 있으므로 이 몫공간은 $T_1$ 공간입니다. 모은 집합이 열린구간이냐 닫힌구간이냐에 따라 (2)의 (i)의 결론이 달라집니다.
:::

## 확인 질문

:::check[(2)에서 열린구간 대신 한 점 집합 $\{\tfrac{1}{2}\}$을 모으면 몫공간은 하우스도르프 공간인가?]
그렇습니다. [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 (2)에 의해 한 점 집합을 모으는 관계는 같음 관계이고 표준 몫사상은 위상동형사상입니다. [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (3)의 (i)에 의해 $\mathbb{R}$은 하우스도르프 공간이므로, [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 (7)에 의해 몫공간도 하우스도르프 공간입니다.
:::

:::check[(3)의 몫공간은 연결공간인가?]
그렇습니다. 이 몫공간은 [[topology-examples]]의 (8)의 (ii)의 공간과 위상동형입니다. 그 공간의 열린집합 가운데 공집합과 전체가 아닌 것은 $\{2\}$, $\{1, 2\}$, $\{2, 3\}$이고, 모두 $2$를 품습니다. 그래서 공집합이 아니고 서로 만나지 않는 두 열린집합이 없으므로 분리가 없고 [[connected-space|연결공간]]의 정의에 의해 연결공간입니다. 그 성질은 [[connected-space|연결공간]]의 (7)에 의해 위상동형으로 옮겨 갑니다.
:::
