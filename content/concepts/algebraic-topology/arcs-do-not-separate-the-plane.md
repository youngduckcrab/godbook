---
title: 단순 호는 평면을 나누지 않는다
title_en: Arcs Do Not Separate the Plane
aliases: [단순 호, 호의 여집합은 연결이다, 비분리 정리, 양 끝을 뺀 호, simple arc, arc, nonseparation theorem, arc complement is connected]
kind: theorem
field: algebraic-topology
msc: ["54D05", "57N05", "55M25"]
level: undergrad
summary: 닫힌구간 [0, 1] 에서 복소평면으로 가는 단사인 연속 경로의 상을 단순 호라 한다. 단순 호는 [0, 1] 과 위상동형이고 두 끝점은 매개화를 어떻게 잡아도 같다. 단순 호는 콤팩트하고 축약가능하므로 평면을 나누지 않고, 공집합이 아닌 열린집합을 품지 않는다. 부분호와, 끝점 하나만 함께하는 두 단순 호의 합집합도 다룬다.
requires: [complex-plane-as-metric-space, subspace-topology, continuous-path, homeomorphism, injective-surjective-bijective, contractible-space, separation-by-a-compact-plane-set, metric-space-is-hausdorff, continuous-image-of-compact, removing-a-point, intermediate-value-theorem, continuous-logarithm, logarithm-criterion-for-plane-separation, circle-is-not-homeomorphic-to-an-interval, interior-and-closure, connected-subsets-of-reals, compact-metric-closed-and-bounded]
proof: full
sources:
  - ref: brown-jordan-curve-theorem
    loc: "4절, Proposition 4.3 과 그 증명, Corollary 4.4 (p.6)"
    checked: original
    note: "출처는 호를 단위구간 I 와 위상동형인 부분공간으로 정하고, 경로연결이고 국소 경로연결인 하우스도르프 공간 X 에서 한 점을 뺀 공간마다 Phragmen-Brouwer Property 를 가지면 X 의 호의 여집합이 경로연결이라는 것(Proposition 4.3)을 호를 거듭 이등분해 증명한다. Corollary 4.4 는 구면 Sⁿ 의 호의 여집합이 경로연결이라는 것이다. 이 항목의 (2)는 평면에서의 같은 결론이고, 이등분 대신 콤팩트하고 축약가능한 집합 위의 모든 함수가 연속 로그를 갖는다는 것으로 증명한다."
  - ref: isabelle-hol-plane-topology
    loc: "Jordan_Brouwer_nonseparation, Further_Topology.thy:1814–1817; continuous_logarithm_on_contractible, Further_Topology.thy:3972–3982"
    checked: original
    note: "출처 Jordan_Brouwer_nonseparation 은 차원이 2 이상인 유클리드 공간에서 구면과 위상동형인 집합의 진부분집합 T 의 여집합이 연결이라는 진술이다(출처의 진술에서 S 는 sphere a r 와 위상동형이고 T 는 S 의 진부분집합이다). 이 항목의 (2)는 평면의 콤팩트하고 축약가능한 집합에 대한 진술로 범위가 다르다. continuous_logarithm_on_contractible 은 축약가능한 집합 위의 0 이 되지 않는 연속함수가 연속 로그를 갖는다는 진술이고, 이 항목의 (2)의 증명이 콤팩트한 경우에 쓰는 사실과 같다."
  - ref: lebl-guide-complex-analysis
    loc: "4.7절, Lemma 4.7.2 와 그 증명 (pp.117–118)"
    checked: original
    note: "출처는 단사인 조각마다 연속미분가능한 경로의 점 p 의 작은 근방 W 에서 경로를 빼면 성분이 정확히 둘이라고 진술한다. 이 항목의 (2)는 평면 전체에서는 단순 호가 아무것도 나누지 않는다는 것이고, 경로는 연속이기만 하면 된다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 연속 경로와 그 상은 [[continuous-path]], 위상동형사상은 [[homeomorphism|위상동형사상]], 단사는 [[injective-surjective-bijective|단사, 전사, 전단사]], 축약가능은 [[contractible-space|축약가능한 공간]]의 것이다. "평면을 나눈다"는 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 것이다.

**단순 호.** 단사인 $\mathbb{C}$의 연속 경로 $\alpha : [0, 1] \to \mathbb{C}$의 상 $A = \alpha([0, 1])$을 **단순 호**(simple arc)라 하고, $\alpha$를 단순 호 $A$의 **매개화**라 한다. $\alpha(0)$과 $\alpha(1)$을 $A$의 **끝점**이라 한다. 아래 (1)의 (ii)에 의해 끝점 둘의 집합은 매개화를 어떻게 잡아도 같다. $A$에서 두 끝점을 뺀 $\alpha((0, 1))$을 **양 끝을 뺀 호**라 한다.

아래에서 $A$는 단순 호이고 $\alpha$는 그 매개화이다. 다음이 성립한다.

1. (매개화)
   - (i) $\alpha$를 $[0, 1]$에서 $A$로의 함수로 본 것은 위상동형사상이다. 따라서 $A$는 콤팩트하고 경로연결이며 축약가능하다.
   - (ii) $x \in A$에 대하여 $A - \{x\}$가 연결인 것은 정확히 $x = \alpha(0)$이거나 $x = \alpha(1)$일 때이다.
   - (iii) $\beta$도 $A$의 매개화이면 $\beta = \alpha \circ \varphi$인 위상동형사상 $\varphi : [0, 1] \to [0, 1]$이 정확히 하나 있다. $\varphi$는 순증가이고 $\varphi(0) = 0$, $\varphi(1) = 1$이거나, 순감소이고 $\varphi(0) = 1$, $\varphi(1) = 0$이다.
2. (평면을 나누지 않는다) $K$가 콤팩트하고 축약가능한 $\mathbb{C}$의 부분집합이면 $\mathbb{C} - K$는 연결이고 경로연결인 열린집합이며 유계가 아니다. 특히 단순 호 $A$의 여집합 $\mathbb{C} - A$가 그렇다.
3. (내부가 없다) $A$는 $\mathbb{C}$의 공집합이 아닌 열린집합을 포함하지 않는다. 곧 $\mathbb{C} - A$의 폐포는 $\mathbb{C}$이다.
4. (부분호와 이어 붙이기)
   - (i) $0 \le s < t \le 1$이면 $\alpha([s, t])$는 끝점이 $\alpha(s)$, $\alpha(t)$인 단순 호이다.
   - (ii) 단순 호 $A'$이 $A$에 포함되면 $A' = \alpha([s, t])$이고 $0 \le s < t \le 1$인 $s$, $t$가 정확히 하나씩 있다.
   - (iii) $B$가 단순 호이고 $A \cap B = \{q\}$이며 $q$가 $A$와 $B$의 공통의 끝점이면, $A \cup B$는 단순 호이고 그 끝점은 $A$와 $B$의 $q$가 아닌 끝점이다.
5. (선분) $p \ne q$인 복소수 $p$, $q$에 대하여 $p$와 $q$를 잇는 선분 $\{(1 - t)p + tq : 0 \le t \le 1\}$은 끝점이 $p$, $q$인 단순 호이다.
:::

:::english
The set $\mathbb{C}$ carries the metric topology of the entry on the complex plane as a metric space, and its subsets carry the subspace topology. Paths and their images, homeomorphisms, injectivity and contractibility are as in their entries. "Divides the plane" is as in the entry on the components of the complement of a compact plane set.

**Simple arc.** The image $A = \alpha([0, 1])$ of an injective path $\alpha : [0, 1] \to \mathbb{C}$ in $\mathbb{C}$ is called a **simple arc**, and $\alpha$ is called a **parametrization** of the simple arc $A$. The points $\alpha(0)$ and $\alpha(1)$ are called the **endpoints** of $A$. By (1)(ii) below, the set of the two endpoints does not depend on the parametrization. The set $\alpha((0, 1))$, that is, $A$ without its endpoints, is called the **arc without its endpoints**.

Below, $A$ is a simple arc and $\alpha$ is a parametrization of it. The following hold.

1. (Parametrizations)
   - (i) As a function from $[0, 1]$ to $A$, $\alpha$ is a homeomorphism. Hence $A$ is compact, path-connected and contractible.
   - (ii) For $x \in A$, the set $A - \{x\}$ is connected if and only if $x = \alpha(0)$ or $x = \alpha(1)$.
   - (iii) If $\beta$ is also a parametrization of $A$, there is exactly one homeomorphism $\varphi : [0, 1] \to [0, 1]$ with $\beta = \alpha \circ \varphi$. Either $\varphi$ is strictly increasing with $\varphi(0) = 0$, $\varphi(1) = 1$, or $\varphi$ is strictly decreasing with $\varphi(0) = 1$, $\varphi(1) = 0$.
2. (No separation of the plane) If $K$ is a compact and contractible subset of $\mathbb{C}$, then $\mathbb{C} - K$ is a connected and path-connected open set, and it is unbounded. In particular this holds for the complement $\mathbb{C} - A$ of a simple arc $A$.
3. (No interior) $A$ contains no nonempty open set in $\mathbb{C}$. That is, the closure of $\mathbb{C} - A$ is $\mathbb{C}$.
4. (Subarcs and joining)
   - (i) If $0 \le s < t \le 1$, then $\alpha([s, t])$ is a simple arc with endpoints $\alpha(s)$ and $\alpha(t)$.
   - (ii) If a simple arc $A'$ is contained in $A$, then there is exactly one $s$ and exactly one $t$ with $0 \le s < t \le 1$ and $A' = \alpha([s, t])$.
   - (iii) If $B$ is a simple arc, $A \cap B = \{q\}$, and $q$ is a common endpoint of $A$ and $B$, then $A \cup B$ is a simple arc whose endpoints are the endpoints of $A$ and $B$ other than $q$.
5. (Segments) For complex numbers $p \ne q$, the segment $\{(1 - t)p + tq : 0 \le t \le 1\}$ from $p$ to $q$ is a simple arc with endpoints $p$, $q$.
:::

## 직관

바닥에 놓인 끈 한 가닥을 생각합시다. 자기 자신과 닿지 않는 한 끈이 아무리 복잡하게 감겨 있어도, 끈을 넘지 않고 바닥의 어느 점에서 다른 점으로든 갈 수 있습니다. 나선으로 여러 번 감긴 끈의 한가운데에 서 있어도 끈 사이의 골을 따라 걸어 나오면 됩니다. (2)가 이것을 말합니다.

끈이 연속이기만 하면 골의 너비에 아무 보장이 없으므로 "골을 따라 걷는다"를 그대로 증명으로 바꾸기는 어렵습니다. 증명은 길을 찾는 대신 끈 위의 함수를 봅니다. 끈은 한끝으로 오므릴 수 있으므로 끈 위에서는 어떤 $z - a$의 로그도 연속으로 정할 수 있고, 연속 로그로 하는 판정에 의해 그런 집합은 평면을 나누지 못합니다. 두 끝이 만나 고리가 되면 오므릴 수 없어 이 증명이 통하지 않습니다.

## 증명

:::idea
(1)은 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 전단사가 위상동형사상이라는 것과, 구간에서 점을 뺐을 때 연결로 남는지를 보는 것입니다. (2)는 콤팩트하고 축약가능한 집합 위의 $0$이 아닌 연속함수가 모두 연속 로그를 갖는다는 것과 연속 로그로 하는 분리의 판정을 이은 것입니다. (3)은 단순 호가 원판을 품으면 원이 구간의 부분집합과 위상동형이 된다는 모순으로 합니다.
:::

:::hint
$K$가 콤팩트하고 축약가능하면 $K$ 위에서 연속 로그가 없는 함수가 있습니까?
:::

:::hint
(3)에서 $A$가 원판을 품으면 그 안의 원 하나를 $\alpha^{-1}$로 옮겨 보십시오.
:::

:::proof
**(1).** (i) $[0, 1]$은 콤팩트이고 $\mathbb{C}$는 [[metric-space-is-hausdorff|하우스도르프 공간]]이므로 [[continuous-image-of-compact|위상동형 판정]]의 (3)의 (ii)에 의해 $\alpha : [0, 1] \to A$는 위상동형사상이다. $[0, 1]$은 콤팩트하고 경로연결이며 축약가능하고([[contractible-space]]의 (6)의 (ii)), 이 성질들은 위상동형사상으로 옮겨진다.

(ii) [[removing-a-point|점을 빼서 위상동형이 아님을 보이기]]의 (3)의 (i)에 의해 $[0, 1]$에서 빼도 연결로 남는 점은 $0$과 $1$뿐이고, 그 항목의 (1)에 의해 $A - \{\alpha(t)\}$가 연결인 것은 $[0, 1] - \{t\}$가 연결인 것과 같다.

(iii) $\varphi = \alpha^{-1} \circ \beta$는 (i)에 의해 위상동형사상이고, $\beta = \alpha \circ \varphi$인 함수는 $\alpha$가 단사이므로 이것뿐이다. (ii)를 $\alpha$와 $\beta$에 쓰면 $\{\alpha(0), \alpha(1)\} = \{\beta(0), \beta(1)\}$이므로 $\{\varphi(0), \varphi(1)\} = \{0, 1\}$이다. $\varphi(0) = 0$, $\varphi(1) = 1$이라 하고 $0 \le s < t \le 1$이라 하자. $\varphi$는 단사이므로 $\varphi(s) \ne \varphi(t)$이다. $\varphi(t) < \varphi(s)$이면 $\varphi(s) \le 1 = \varphi(1)$이므로 $t < 1$이고, [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $\varphi(u) = \varphi(s)$인 $u \in [t, 1]$이 있다. $s < t \le u$이므로 $\varphi$가 단사라는 것과 어긋난다. 따라서 $\varphi$는 순증가이다. $\varphi(0) = 1$, $\varphi(1) = 0$이면 $1 - \varphi$에 이 결과를 쓴다.

**(2).** $K$는 부분공간 거리로 콤팩트 거리공간이고 축약가능하므로, [[continuous-logarithm|연속 로그]]의 (6)의 (i)에 의해 $K$에서 $\mathbb{C}$로 가고 $0$을 값으로 갖지 않는 모든 연속함수가 연속 로그를 갖는다. [[logarithm-criterion-for-plane-separation|연속 로그로 하는 분리의 판정]]의 (4)의 (iii)에 의해 $\mathbb{C} - K$는 연결이다. $K$는 닫힌집합이고 유계이므로 $\mathbb{C} - K$는 열린집합이고 유계가 아니며, [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 (1)에 의해 경로연결이다. $A$는 (1)의 (i)에 의해 콤팩트하고 축약가능하다.

**(3).** $A$가 공집합이 아닌 열린집합을 포함하면 $B(c, r) \subseteq A$인 $c \in \mathbb{C}$와 $r > 0$이 있다. $T = \{z : |z - c| = r/2\}$는 $A$에 포함되고, $w$에서의 값이 $c + (r/2)w$인 함수 $\mathbb{T} \to T$는 연속이고 그 역함수도 연속이므로 위상동형사상이다. (1)의 (i)에 의해 $\alpha^{-1}(T)$는 $T$와 위상동형이므로 $\mathbb{T}$는 $\mathbb{R}$의 부분집합 $\alpha^{-1}(T)$와 위상동형이다. 이것은 [[circle-is-not-homeomorphic-to-an-interval|원 𝕋 는 실수의 부분집합과 위상동형이 아니다]]의 (3)과 어긋난다. 따라서 $\operatorname{Int} A = \emptyset$이고, [[interior-and-closure|내부와 폐포]]의 (6)에 의해 $\overline{\mathbb{C} - A} = \mathbb{C}$이다.

**(4).** (i) $u$에서의 값이 $\alpha((1 - u)s + ut)$인 연속 경로는 단사이고 상이 $\alpha([s, t])$이다([[continuous-path]]의 (8)과 $s < t$).

(ii) $I = \alpha^{-1}(A')$은 (1)의 (i)에 의해 $A'$과 위상동형이므로 콤팩트하고 연결이며 원소가 둘 이상이다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $I$는 구간이고, 콤팩트이므로 [[compact-metric-closed-and-bounded|닫혀 있고 유계]]이다. 따라서 $s < t$인 $s$, $t$가 있어 $I = [s, t]$이고 $A' = \alpha([s, t])$이다. $s$와 $t$는 $I$의 최솟값과 최댓값이므로 하나씩뿐이다.

(iii) $q$가 $\alpha(1)$이고 $B$의 매개화 $\beta$의 $\beta(0)$이 되도록 $\alpha$나 $\beta$를 거꾸로 가는 연속 경로로 바꾼다. 이은 연속 경로 $\alpha \ast \beta$의 상은 $A \cup B$이다. $\alpha \ast \beta$는 $[0, \tfrac{1}{2}]$에서도 $[\tfrac{1}{2}, 1]$에서도 단사이다. $u < \tfrac{1}{2} < v$이고 두 값이 같으면 그 값은 $A \cap B = \{q\}$에 들어 $\alpha(2u) = q = \alpha(1)$인데 $2u < 1$이므로 $\alpha$가 단사라는 것과 어긋난다. 따라서 $\alpha \ast \beta$는 단사이고, 그 끝점은 $\alpha(0)$과 $\beta(1)$이다.

**(5).** $(1 - t)p + tq = p + t(q - p)$이고 $q - p \ne 0$이므로 $t$에서의 값이 이것인 함수는 연속이고 단사이다.
:::

## 예시와 반례

:::example[여러 번 감긴 나선]
$n$이 자연수이고 $\alpha(t) = (1 + t)\,e(nt)$라 합시다. $|\alpha(t)| = 1 + t$이므로 $\alpha$는 단사이고 상 $A$는 단순 호입니다. $A$는 $0$ 둘레를 $n$번 감지만 (2)에 의해 $0$과 $3$을 잇고 $A$를 만나지 않는 연속 경로가 있습니다. 하나를 적으면, 음의 실수 쪽으로 돌려 놓은 나선 $-(1 + t)\,e(nt)$를 따라가는 것입니다. $0$에서 $-1$로 곧장 간 뒤 이 나선을 따라 $-2$까지 가고, 거기서 절댓값이 $2$보다 큰 곳으로 나가면 됩니다. 절댓값이 $1 + t$인 $A$의 점은 $\alpha(t)$ 하나이므로 이 나선은 $A$와 만나지 않습니다. (2)는 이런 식을 찾지 않아도 연속 경로가 있다는 것을 보장합니다.
:::

:::counterexample[원 $\mathbb{T}$]
$\mathbb{T}$는 $e_0$의 상이지만 $e_0(0) = e_0(1)$이므로 $e_0$은 단사가 아닙니다. $\mathbb{T}$는 [[circle-is-not-homeomorphic-to-an-interval|구간과 위상동형이 아니므로]] 단순 호가 아니고, 평면을 나눕니다. 콤팩트하다는 것만으로는 (2)의 결론이 나오지 않습니다.
:::

:::counterexample[한 점만 떼어 낸 원]
$S = \mathbb{T} - \{1\}$은 $(0, 1)$과 위상동형이고 축약가능하지만 콤팩트가 아닙니다. 이때도 $\mathbb{C} - S$는 연결입니다. $B(0, 1)$과 $\{z : 1 < |z|\}$가 점 $1$에서 이어지기 때문입니다. 그러나 (2)는 이 집합에 쓸 수 없고, $\mathbb{C} - S$는 열린집합도 아닙니다.
:::

## 확인 질문

:::check[(4)의 (iii)에서 $A \cap B$가 두 끝점 모두이면 $A \cup B$는 단순 호인가?]
아닙니다. $\alpha \ast \beta$의 시작점과 끝점이 같아 단사가 아니고, 단사인 다른 매개화도 없습니다. 이때 $A \cup B$에서 어느 한 점을 빼도 연결로 남는데, 단순 호에는 (1)의 (ii)에 의해 빼면 끊어지는 점이 있기 때문입니다. 두 반호 $\{z \in \mathbb{T} : 0 \le \operatorname{Im} z\}$와 $\{z \in \mathbb{T} : \operatorname{Im} z \le 0\}$이 그 예입니다.
:::

:::check[닫힌 원판 $C(0, 1)$은 평면을 나누는가?]
나누지 않습니다. $C(0, 1)$은 콤팩트하고 축약가능하므로 (2)를 쓸 수 있습니다. 단순 호가 아니고 열린집합 $B(0, 1)$을 포함하지만 (2)의 앞부분은 그런 $K$에도 성립합니다.
:::
