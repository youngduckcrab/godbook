---
title: 평면의 콤팩트 집합과 그 여집합의 성분
title_en: Components of the Complement of a Compact Plane Set
aliases: [평면을 나눈다, 두 점을 가른다, 여집합의 성분, 유계 성분과 유계가 아닌 성분, 평면의 분리, separation of the plane, separates two points, bounded component, unbounded component]
kind: definition
field: topology
msc: ["54D05", "57N05"]
level: undergrad
summary: 복소평면의 콤팩트 집합 K 의 여집합의 연결 성분은 모두 경로연결인 열린집합이고, 그 가운데 유계가 아닌 것은 정확히 하나이며, 성분의 경계는 K 에 들어간다. 여집합의 두 점이 서로 다른 성분에 들 때 K 가 두 점을 가른다고 한다. 닫힌 연속 경로의 감는 수는 그 상의 여집합의 성분마다 상수이고 유계가 아닌 성분에서 0 이다. 평면의 열린 연결집합에서 유한 개의 점을 빼도 연결이라는 것도 증명한다.
requires: [complex-plane-as-metric-space, subspace-topology, compact-metric-closed-and-bounded, interior-and-closure, boundary, connected-space, connected-component, continuous-path, path-connected-space, winding-number, compact-space, plane-and-complex-plane, compact-subsets-of-complex-plane, circle-from-interval, open-connected-sets-are-path-connected, properties-of-winding-number]
sources:
  - ref: brown-jordan-curve-theorem
    loc: "4절 The Phragmen-Brouwer Property, 첫 문단 (p.5); 5절, Theorem 5.2 의 증명 (p.7)"
    checked: original
    note: "출처 4절은 공간 X 의 부분집합 D 가 두 점 a 와 b 를 가른다(separates)는 것을 a 와 b 가 X 에서 D 를 뺀 공간의 서로 다른 성분에 드는 것으로 정한다. 이 항목의 (4)가 X = ℂ 이고 D 가 콤팩트인 경우이다. 출처의 표준 예(원에서 D = {+1}, E = {−1}, a = i, b = −i)는 평면이 아니라 원 안에서의 이야기이다. 출처 Theorem 5.2 의 증명은 성분 P 의 폐포에서 P 를 뺀 것이 곡선에 들어간다는 것을 국소 경로연결에서 얻는데, 이 항목의 (3)이 콤팩트 집합에 대한 같은 사실이다."
  - ref: isabelle-hol-plane-topology
    loc: "winding_number_constant, Winding_Numbers.thy:869–871; winding_number_zero_in_outside, Winding_Numbers.thy:909–911; no_bounded_connected_component_imp_winding_number_zero, Winding_Numbers.thy:1395–1398"
    checked: original
    note: "winding_number_constant 는 닫힌 경로의 감는 수가 상과 만나지 않는 연결집합 위에서 상수라는 진술이고, winding_number_zero_in_outside 는 상의 바깥쪽(outside)의 점에서 감는 수가 0 이라는 진술이다. 이 항목의 (6)이 두 사실을 함께 적은 것이다. 셋째 보조정리는 상을 품는 집합 S 의 여집합에 유계인 성분이 없으면 S 밖의 모든 점에서 감는 수가 0 이라는 진술이고, 둘째 것에서 얻는다."
  - ref: lebl-guide-complex-analysis
    loc: "4.1절, Proposition 4.1.3 과 그 증명 (pp.95–96), Exercise 4.1.8 (p.96)"
    checked: original
    note: "출처는 감는 수를 경로 적분으로 정하고, 순환 Γ 의 감는 수가 ℂ 에서 Γ 를 뺀 것의 성분마다 상수이며 유계가 아닌 성분에서 0 이라는 것을 적분의 어림으로 증명한다. 이 항목의 (6)은 연속 경로의 감는 수에 대한 같은 진술이고, 감는 수의 성질의 (7)과 (8)에서 얻는다. 예시 '중심이 같은 두 원'의 집합은 출처 Exercise 4.1.8(p.96)의 반지름이 다른 두 원과 같은 꼴이다. 출처의 문제는 두 원으로 만든 순환의 감는 수를 세 영역에서 구하는 것이다. 출처는 명제 뒤의 문장에서 Γ 가 콤팩트이므로 여집합의 유계가 아닌 성분이 하나뿐이라고 적으며, 이것이 이 항목의 (2)의 첫 문장이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
복소수 전체 $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 열린 공 $B(c, r)$과 닫힌 공 $C(c, r)$은 그 항목의 것이고, 유계는 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이다. 폐포 $\overline{U}$는 [[interior-and-closure|내부와 폐포]], 경계 $\partial U$는 [[boundary|경계]]의 것이고, 연결은 [[connected-space|연결공간]], 연결 성분은 [[connected-component|연결 성분]], 연속 경로는 [[continuous-path]], 경로연결은 [[path-connected-space|경로연결 공간]]의 것이다. 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]]의 것이다.

아래에서 $K$는 $\mathbb{C}$의 [[compact-space|콤팩트 부분집합]]이다. $K$는 닫힌집합이므로 $\mathbb{C} - K$는 열린집합이다. 부분공간 $\mathbb{C} - K$의 연결 성분을 **$\mathbb{C} - K$의 성분**이라 한다. 성분이 $\mathbb{C}$의 유계인 부분집합이면 **유계 성분**(bounded component), 아니면 **유계가 아닌 성분**(unbounded component)이라 한다.

1. (열려 있고 경로연결이다) $\mathbb{C} - K$의 성분은 모두 $\mathbb{C}$의 열린집합이고 경로연결이다.
2. (유계가 아닌 성분) $\mathbb{C} - K$의 유계가 아닌 성분은 정확히 하나이다. $c \in \mathbb{C}$이고 $R > 0$이며 $K \subseteq C(c, R)$이면, $\mathbb{C} - C(c, R)$은 유계가 아닌 성분에 포함되고 유계 성분은 모두 $C(c, R)$에 포함된다. $K = \emptyset$이면 성분은 $\mathbb{C}$ 하나뿐이다.
3. (성분의 경계) $U$가 $\mathbb{C} - K$의 성분이면 $U \cup K$는 닫힌집합이고 $\overline{U} \subseteq U \cup K$이며 $\partial U \subseteq K$이다. $U$와 다른 성분의 점은 $\overline{U}$에 들지 않는다.
4. (가른다) $a, b \in \mathbb{C}$라 하자. $a \notin K$, $b \notin K$이고 $a$와 $b$가 $\mathbb{C} - K$의 서로 다른 성분에 들 때 "**$K$가 $a$와 $b$를 가른다**"($K$ separates $a$ and $b$)고 한다. $\mathbb{C} - K$가 연결이 아닐 때 "**$K$가 평면을 나눈다**"고 한다.
   - (i) $a, b \in \mathbb{C} - K$에 대하여, $K$가 $a$와 $b$를 가르지 않는 것, $a$와 $b$를 모두 품고 $\mathbb{C} - K$에 포함되는 연결집합이 있는 것, $a$에서 $b$로 가고 상이 $\mathbb{C} - K$에 포함되는 연속 경로가 있는 것은 서로 같은 말이다.
   - (ii) $K$가 평면을 나누는 것, $K$가 어떤 두 점을 가르는 것, $\mathbb{C} - K$에 유계 성분이 있는 것은 서로 같은 말이다.
5. (더 큰 집합) $K \subseteq K'$이고 $K'$도 콤팩트이며 $a, b \notin K'$라 하자. $K$가 $a$와 $b$를 가르면 $K'$도 $a$와 $b$를 가른다.
6. (감는 수) $\gamma$가 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이고 $K = \gamma([0, 1])$이면, $a$에서의 값이 $W(\gamma, a)$인 함수는 $\mathbb{C} - K$의 성분마다 상수이고 유계가 아닌 성분에서 $0$이다.
7. (점을 빼기) $G$가 $\mathbb{C}$의 열린집합이고 연결이면, 모든 $a \in \mathbb{C}$에서 $G - \{a\}$는 열린집합이고 연결이다. 따라서 $E$가 $\mathbb{C}$의 유한 부분집합이면 $G - E$도 열린집합이고 연결이다.
8. ($\mathbb{R}^2$의 집합) $\mathbb{R}^2$의 부분집합과 점에 대하여 이 강의가 $\mathbb{C}$에서 정한 말은 [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]] $\varpi$로 옮겨 쓴다. 예컨대 $K_0 \subseteq \mathbb{R}^2$가 콤팩트이고 $a, b \in \mathbb{R}^2$일 때, "$K_0$이 $a$와 $b$를 가른다"는 것은 $\varpi(K_0)$이 $\varpi(a)$와 $\varpi(b)$를 가른다는 뜻이다. 이것은 $a$와 $b$가 $\mathbb{R}^2 - K_0$의 서로 다른 연결 성분에 든다는 것과 같다.
:::

:::english
The set $\mathbb{C}$ of complex numbers carries the metric topology of the entry on the complex plane as a metric space, and its subsets carry the subspace topology. The open ball $B(c, r)$ and the closed ball $C(c, r)$ are as in that entry, and boundedness is as in the entry on bounded and compact sets in metric spaces. The closure $\overline{U}$ and the boundary $\partial U$ are as in the entries on interior and closure and on the boundary; connectedness, connected components, paths and path-connectedness are as in their entries, and the winding number $W(\gamma, a)$ as in the entry on the winding number.

Below, $K$ is a compact subset of $\mathbb{C}$. Since $K$ is closed, $\mathbb{C} - K$ is open. The connected components of the subspace $\mathbb{C} - K$ are called the **components of $\mathbb{C} - K$**. A component is called a **bounded component** if it is a bounded subset of $\mathbb{C}$, and an **unbounded component** otherwise.

1. (Open and path-connected) Every component of $\mathbb{C} - K$ is an open set in $\mathbb{C}$ and is path-connected.
2. (The unbounded component) $\mathbb{C} - K$ has exactly one unbounded component. If $c \in \mathbb{C}$, $R > 0$ and $K \subseteq C(c, R)$, then $\mathbb{C} - C(c, R)$ is contained in the unbounded component and every bounded component is contained in $C(c, R)$. If $K = \emptyset$, then $\mathbb{C}$ is the only component.
3. (The boundary of a component) If $U$ is a component of $\mathbb{C} - K$, then $U \cup K$ is closed, $\overline{U} \subseteq U \cup K$ and $\partial U \subseteq K$. No point of a component other than $U$ belongs to $\overline{U}$.
4. (Separation) Let $a, b \in \mathbb{C}$. If $a \notin K$, $b \notin K$ and $a$, $b$ lie in different components of $\mathbb{C} - K$, we say that **$K$ separates $a$ and $b$**. If $\mathbb{C} - K$ is not connected, we say that **$K$ divides the plane**.
   - (i) For $a, b \in \mathbb{C} - K$ the following are equivalent: $K$ does not separate $a$ and $b$; there is a connected set containing $a$ and $b$ and contained in $\mathbb{C} - K$; there is a path from $a$ to $b$ whose image is contained in $\mathbb{C} - K$.
   - (ii) The following are equivalent: $K$ divides the plane; $K$ separates some two points; $\mathbb{C} - K$ has a bounded component.
5. (Larger sets) Let $K \subseteq K'$, let $K'$ also be compact, and let $a, b \notin K'$. If $K$ separates $a$ and $b$, then so does $K'$.
6. (Winding numbers) If $\gamma$ is a path in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$ and $K = \gamma([0, 1])$, then the function whose value at $a$ is $W(\gamma, a)$ is constant on each component of $\mathbb{C} - K$ and is $0$ on the unbounded component.
7. (Removing points) If $G$ is an open and connected subset of $\mathbb{C}$, then $G - \{a\}$ is open and connected for every $a \in \mathbb{C}$. Hence if $E$ is a finite subset of $\mathbb{C}$, then $G - E$ is also open and connected.
8. (Sets in $\mathbb{R}^2$) The terms that this course defines in $\mathbb{C}$ are used for subsets and points of $\mathbb{R}^2$ by way of the map $\varpi$ from $\mathbb{R}^2$ to $\mathbb{C}$. For example, for a compact $K_0 \subseteq \mathbb{R}^2$ and $a, b \in \mathbb{R}^2$, "$K_0$ separates $a$ and $b$" means that $\varpi(K_0)$ separates $\varpi(a)$ and $\varpi(b)$. This is the same as $a$ and $b$ lying in different connected components of $\mathbb{R}^2 - K_0$.
:::

## 직관

넓은 벌판에 울타리 $K$를 쳤다고 합시다. 성분은 울타리를 넘지 않고 걸어서 오갈 수 있는 땅 한 덩어리입니다. 울타리는 유계이므로 아주 멀리 나가면 모두 한 덩어리이고, 나머지 덩어리는 모두 울타리 근처에 갇혀 있습니다((2)). 한 덩어리의 가장자리에는 울타리만 있습니다((3)). 가장자리의 점이 울타리 밖이라면 그 점 둘레의 작은 원판이 두 덩어리를 이어 버리기 때문입니다. 울타리를 더 치면 갈라져 있던 두 점은 여전히 갈라져 있습니다((5)).

(7)은 말뚝 몇 개로는 벌판을 나눌 수 없다는 말입니다. 말뚝 하나를 피해 돌아갈 자리가 그 둘레에 늘 있습니다. 직선 위에서는 사정이 달라서, 한 점만 빼도 둘로 나뉩니다.

## 성질의 증명

:::proof
"연결 (4)"는 [[connected-space|연결공간]], "성분 (2)"는 [[connected-component|연결 성분]]의 번호이다. $K$가 닫힌집합이고 유계라는 것은 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)이다.

먼저 다음을 보인다.

**원환의 경로.** $c \in \mathbb{C}$이고 $I \subseteq \mathbb{R}_{>0}$이 사이의 점을 모두 가지면 $P = \{z \in \mathbb{C} : |z - c| \in I\}$는 경로연결이다. $z, w \in P$라 하자. $z \ne c$이고 $(z - c)/|z - c| \in \mathbb{T}$이므로 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iv)에 의해 $z = c + \rho e(s)$, $w = c + \rho' e(s')$인 $\rho, \rho' \in I$와 실수 $s, s'$이 있다. $t \in [0, 1]$에서의 값이
$$
\begin{aligned}
c &+ ((1 - t)\rho + t\rho') \\
&\quad \cdot e((1 - t)s + ts')
\end{aligned}
$$
인 함수는 연속이고 $z$에서 $w$로 가며, $c$까지의 거리 $(1 - t)\rho + t\rho'$이 $I$에 들므로 상이 $P$에 포함된다.

**(1).** $\mathbb{C} - K$는 열린집합이므로 [[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (4)이다.

**(2).** $K \subseteq C(c, R)$이고 $R > 0$이라 하자. $K$는 유계이므로 그런 $R$는 모든 $c$에 대해 있다. $E = \mathbb{C} - C(c, R)$은 $I = \{x : R < x\}$에 대한 원환의 경로에 의해 경로연결이고 $E \subseteq \mathbb{C} - K$이며 공집합이 아니다. 성분 (2)에 의해 $E$는 한 성분 $V$에 포함된다. $E$는 유계가 아니므로 $V$도 유계가 아니다. $V$와 다른 성분은 $V$와 만나지 않으므로 $C(c, R)$에 포함되고 유계이다. 따라서 유계가 아닌 성분은 $V$ 하나이다. $K = \emptyset$이면 $\mathbb{C}$가 연결공간이므로 성분은 $\mathbb{C}$ 하나이다.

**(3).** $U$와 다른 성분 전체의 합집합 $U'$은 (1)에 의해 열린집합이고, 성분들은 $\mathbb{C} - K$의 분할이므로(성분 (4)) $U \cup K = \mathbb{C} - U'$이다. 따라서 $U \cup K$는 닫힌집합이고 $\overline{U} \subseteq U \cup K$이다([[interior-and-closure|내부와 폐포]]의 (2)). 마지막 문장은 여기서 나온다. $U$는 열린집합이므로 $\partial U = \overline{U} - U \subseteq K$이다.

**(4).** (i) $a$와 $b$가 같은 성분에 들면 그 성분은 (1)에 의해 경로연결이므로 그런 연속 경로가 있다. 그런 연속 경로가 있으면 그 상이 $a$, $b$를 품는 연결집합이다([[continuous-path]]의 (6)). 그런 연결집합이 있으면 성분 (3)에 의해 $a$와 $b$는 같은 성분에 든다. (ii) $\mathbb{C} - K$는 (2)에 의해 공집합이 아니므로, 연결이 아닌 것은 성분이 둘 이상인 것과 같고(성분 (7)과 (4)), 이것은 서로 다른 성분에 드는 두 점이 있는 것과 같다. (2)에 의해 성분이 둘 이상인 것은 유계 성분이 있는 것과 같다.

**(5).** $K'$이 $a$와 $b$를 가르지 않으면 (4)의 (i)에 의해 $a$와 $b$를 모두 품는 연결집합 $D \subseteq \mathbb{C} - K' \subseteq \mathbb{C} - K$가 있고, 다시 (4)의 (i)에 의해 $K$도 $a$와 $b$를 가르지 않는다.

**(6).** $K$는 [[continuous-path]]의 (6)에 의해 콤팩트이다. 성분은 $K$와 만나지 않는 연결집합이므로 [[properties-of-winding-number|감는 수의 성질]]의 (7)의 (ii)에 의해 $W(\gamma, \cdot)$는 성분마다 상수이다. 모든 $t$에서 $|\gamma(t)| \le R$인 $R > 0$을 잡으면, $b = R + 1$은 (2)에 의해 유계가 아닌 성분에 들고 같은 항목의 (8)에 의해 $W(\gamma, b) = 0$이다.

**(7).** $G - \{a\} = G \cap (\mathbb{C} - \{a\})$는 열린집합이다. $a \notin G$이면 $G - \{a\} = G$이다. $a \in G$라 하고 $B(a, r) \subseteq G$인 $r > 0$을 잡는다. $P = B(a, r) - \{a\}$는 $I = (0, r)$에 대한 원환의 경로에 의해 경로연결이고 따라서 연결이다. $G - \{a\}$가 연결이 아니라 하자. 그러면 공집합이 아니고 서로소인 열린집합 $U$, $V$가 있어 $U \cup V = G - \{a\}$이다. $P \subseteq U \cup V$이므로 연결 (4)에 의해 $P \subseteq U$이거나 $P \subseteq V$이다. 이름을 바꾸어 $P \subseteq U$라 해도 된다. $U_1 = U \cup \{a\} = U \cup B(a, r)$은 열린집합이고 $U_1 \cup V = G$이며 $U_1 \cap V = \emptyset$이다. $U_1 \ne \emptyset$이고 $V \ne \emptyset$이므로 $G$가 연결이라는 것과 어긋난다.

$E$가 유한집합이면 $E$의 원소의 개수에 대한 귀납으로 한다. $E = \emptyset$이면 $G - E = G$이다. $E$의 원소가 $n + 1$개이고 $a \in E$이면, $E' = E - \{a\}$의 원소는 $n$개이므로 $G - E'$은 열린집합이고 연결이며, $G - E = (G - E') - \{a\}$에 앞의 결과를 쓴다.

**(8).** $\varpi$는 [[plane-and-complex-plane|ℝ² 와 ℂ]]의 (3)의 (i)에 의해 위상동형사상이므로, 콤팩트 집합, 연결집합, 연결 성분을 그런 것으로 옮긴다([[connected-space|연결공간]]의 (7)과 [[compact-space]]의 (7)). 따라서 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[중심이 같은 두 원]
$K = \{z : |z| = 1\} \cup \{z : |z| = 2\}$라 합시다. $B(0, 1)$, $\{z : 1 < |z| < 2\}$, $\{z : 2 < |z|\}$는 연결이고 서로소인 열린집합이며 합집합이 $\mathbb{C} - K$입니다. $\mathbb{C} - K$의 연결 부분집합은 이 가운데 하나에만 들 수 있으므로 이 셋이 성분이고, 앞의 둘이 유계 성분입니다. 첫째와 셋째의 경계는 각각 원 하나이고 둘째의 경계는 $K$ 전체입니다. $K$는 $0$과 $\tfrac{3}{2}$를 가르지만 $-\tfrac{3}{2}$와 $\tfrac{3}{2}$는 가르지 않습니다.
:::

:::example[선분은 평면을 나누지 않는다]
$K = \{\iota(x) : 0 \le x \le 1\}$이라 합시다. $K$는 $C(\tfrac{1}{2}, \tfrac{1}{2})$에 포함되고, 이 원판의 점 $z \notin K$는 $\operatorname{Im} z \ne 0$입니다. $z$에서 $\operatorname{Im} z$의 부호에 따라 곧장 위나 아래로 가는 반직선은 $K$를 만나지 않고 원판 밖으로 나갑니다. 따라서 $z$는 유계가 아닌 성분에 들고, 유계 성분은 없습니다. (4)의 (ii)에 의해 $K$는 평면을 나누지 않습니다.
:::

:::counterexample[콤팩트가 아닌 집합의 여집합]
$K$가 콤팩트가 아니면 (2)가 깨질 수 있습니다. 실수축 $\iota(\mathbb{R})$은 닫힌집합이지만 유계가 아니고, 그 여집합의 성분은 $\{z : 0 < \operatorname{Im} z\}$와 $\{z : \operatorname{Im} z < 0\}$ 둘이며 둘 다 유계가 아닙니다.
:::

## 확인 질문

:::check[$K = \{0, 1, i\}$이면 $\mathbb{C} - K$의 성분은 몇 개인가?]
하나입니다. (7)을 $G = \mathbb{C}$, $E = K$에 쓰면 $\mathbb{C} - K$는 연결입니다. (3)에 따라 그 경계는 $K$에 포함되는데, 여기서는 $K$와 같습니다.
:::

:::check[(5)에서 $K \subseteq K'$일 때 $K'$이 $a$와 $b$를 가르면 $K$도 가르는가?]
그렇지 않을 수 있습니다. $K'$이 원 $\mathbb{T}$이고 $K = \{1\}$이면 $K'$은 $0$과 $2$를 가르지만, $K$는 (7)에 의해 평면을 나누지 않으므로 어떤 두 점도 가르지 않습니다.
:::
