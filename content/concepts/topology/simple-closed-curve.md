---
title: 단순 닫힌 곡선
title_en: Simple Closed Curves
aliases: [조르당 곡선, 단순 폐곡선, 단순 닫힌 곡선의 매개화, Jordan curve, simple closed curve, parametrization of a simple closed curve]
kind: definition
field: topology
msc: ["54D05", "57N05"]
level: undergrad
summary: 원 𝕋 에서 복소평면으로 가는 단사인 연속함수의 상을 단순 닫힌 곡선이라 한다. 시작점과 끝점만 같고 그 밖에서는 단사인 연속 경로로 매개화해도 같은 집합들이 나온다. 단순 닫힌 곡선은 두 점에서 두 단순 호로 나뉘고, 가까운 두 점은 짧은 호로 이어지며, 두 매개화의 감는 수는 부호만 다를 수 있다.
requires: [subspace-topology, circle-from-interval, continuous-path, arcs-do-not-separate-the-plane, winding-number, injective-surjective-bijective, continuous-map, plane-and-complex-plane, periodic-curve, metric-space-is-hausdorff, continuous-image-of-compact, quotient-map, universal-property-of-quotient-maps, circle-is-not-homeomorphic-to-an-interval, removing-a-point, exponential-covering-of-circle, interior-and-closure, properties-of-winding-number, degree-of-circle-map, continuous-on-compact-is-uniformly-continuous]
sources:
  - ref: brown-jordan-curve-theorem
    loc: "4절, 호의 정의 (p.6); 5절, Theorem 5.1 의 증명 (p.7); Theorem 5.2 의 증명 (p.8)"
    checked: original
    note: "출처는 호를 단위구간 I 와 위상동형인 부분공간으로 정한다. 단순 닫힌 곡선 C 를 두 점 a, b 에서만 만나는 두 호 A, B 의 합집합으로 쓰는 것과(5.1 의 증명), 한 점 x 의 근방 N 에 대하여 D ⊆ N ∩ C 이고 두 점에서만 만나는 두 호 D, E 로 C 를 나누는 것을(5.2 의 증명) 증명 없이 쓴다. 이 항목의 (2)와 (4)가 그런 나누기를 증명한다."
  - ref: isabelle-hol-plane-topology
    loc: "exists_double_arc, Jordan_Curve.thy:165–171; exists_double_arc_explicit, Jordan_Curve.thy:216–225; winding_number_reversepath, Winding_Numbers.thy:197–199"
    checked: original
    note: "출처는 단순 닫힌 경로 g 의 상의 서로 다른 두 점 a, b 에 대하여, a 에서 b 로 가는 호와 b 에서 a 로 가는 호가 있어 상의 교집합이 {a, b} 이고 합집합이 g 의 상이라고 진술한다. 이 항목의 (2)의 (i)의 앞부분과 같다. 출처의 단순 닫힌 경로는 [0, 1] 위의 연속함수로, 이 항목의 매개화와 같은 꼴이다. exists_double_arc_explicit 은 두 호를 매개화의 정의역의 두 부분의 상으로 적은 꼴이다. winding_number_reversepath 는 거꾸로 간 경로의 감는 수가 부호만 바뀐다는 진술로, 이 항목의 (3)의 (ii)와 같다."
  - ref: planetmath-plane-topology
    loc: "Jordan curve theorem, 54D05-JordanCurveTheorem.tex:60–76"
    checked: original
    note: "출처는 조르당 곡선 정리의 진술에서 simple closed curve 라는 말을, 그 앞의 글에서 Jordan curve 라는 말을 쓴다."
  - ref: lebl-guide-complex-analysis
    loc: "4.7절, Lemma 4.7.2 앞의 정의 (p.117); 4.1.2 소절 Winding numbers, Definition 4.1.1 뒤 문단 (p.94), Exercise 4.1.7 (p.96)"
    checked: original
    note: "출처는 γ(a) = γ(b) 이고 (a, b] 에서 단사인 경로를 simple closed 라 부른다. 이 항목의 매개화는 [0, 1) 에서 단사라고 하며, 두 끝값이 같으므로 같은 조건이다. 반례 '원을 두 바퀴 도는 연속 경로'는 출처가 감는 수 2 의 예로 드는 e^{2it} 와 같고, Exercise 4.1.7 은 원을 n 번 도는 경로의 감는 수를 묻는다."
  - ref: teschl-ode-dynamical-systems
    loc: "7.3 The Poincaré–Bendixson theorem, 첫 문단, p.220"
    checked: original
    note: "출처는 원의 위상동형인 상을 Jordan curve 라 부른다. 이 항목의 (1)의 (i)에 의해 단사인 연속함수의 상이라는 정의와 같은 뜻이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{T} = \{z \in \mathbb{C} : |z| = 1\}$에 [[subspace-topology|부분공간 위상]]을 준다. $e : \mathbb{R} \to \mathbb{T}$와 $e_0 : [0, 1] \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이고, 연속 경로와 $\gamma^-$, $\alpha \ast \beta$는 [[continuous-path]], 단순 호와 그 끝점은 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]], 감는 수 $W$는 [[winding-number|감는 수]]의 것이다.

**단순 닫힌 곡선.** [[injective-surjective-bijective|단사]]인 [[continuous-map|연속함수]] $h : \mathbb{T} \to \mathbb{C}$의 상 $h(\mathbb{T})$를 **단순 닫힌 곡선**(simple closed curve)이라 한다. **조르당 곡선**(Jordan curve)이라고도 한다. 단순 닫힌 곡선은 함수가 아니라 점의 집합이고, 이 강의는 이것을 $\mathcal{J}$로 쓴다.

**매개화.** $\gamma : [0, 1] \to \mathbb{C}$가 연속 경로이고 $\gamma(0) = \gamma(1)$이며, $\gamma$를 $[0, 1)$로 제한한 것이 단사이고 상이 $\mathcal{J}$일 때, $\gamma$를 단순 닫힌 곡선 $\mathcal{J}$의 **매개화**라 한다.

아래에서 $\mathcal{J}$는 단순 닫힌 곡선이다. 다음이 성립한다.

1. (두 가지 꼴과 위상)
   - (i) $h : \mathbb{T} \to \mathbb{C}$가 단사이고 연속이며 상이 $\mathcal{J}$이면, $h$를 $\mathbb{T}$에서 $\mathcal{J}$로의 함수로 본 것은 위상동형사상이다. 따라서 $\mathcal{J}$는 콤팩트하고 경로연결이다.
   - (ii) (i)의 $h$마다 $h \circ e_0$은 $\mathcal{J}$의 매개화이고, $\mathcal{J}$의 매개화 $\gamma$마다 $\gamma = h \circ e_0$인 (i)의 $h$가 정확히 하나 있다. 또 $\gamma(0) = \gamma(1)$이고 $[0, 1)$에서 단사인 연속 경로 $\gamma : [0, 1] \to \mathbb{C}$의 상은 언제나 단순 닫힌 곡선이다.
   - (iii) $x \in \mathcal{J}$이면 $\gamma(0) = x$인 $\mathcal{J}$의 매개화 $\gamma$가 있고, $\mathcal{J} - \{x\}$는 경로연결이다. $\mathcal{J}$는 단순 호가 아니다. $\mathcal{J}$는 $\mathbb{C}$의 공집합이 아닌 열린집합을 포함하지 않으므로 $\mathbb{C} - \mathcal{J}$의 폐포는 $\mathbb{C}$이다.
2. (두 단순 호로 나누기)
   - (i) $p$와 $q$가 $\mathcal{J}$의 서로 다른 점이면, 끝점이 $p$, $q$이고 $\mathcal{J} = A \cup B$, $A \cap B = \{p, q\}$인 단순 호 $A$, $B$가 있다. 끝점이 $p$, $q$이고 $\mathcal{J}$에 포함되는 단순 호는 $A$와 $B$ 둘뿐이다.
   - (ii) 거꾸로 $A$와 $B$가 같은 두 끝점 $p$, $q$를 갖는 단순 호이고 $A \cap B = \{p, q\}$이면 $A \cup B$는 단순 닫힌 곡선이다. $\alpha$가 $p$에서 $q$로 가는 $A$의 매개화이고 $\beta$가 $q$에서 $p$로 가는 $B$의 매개화이면 $\alpha \ast \beta$는 $A \cup B$의 매개화이다.
3. (매개화와 감는 수) $\gamma$가 $\mathcal{J}$의 매개화라 하자.
   - (i) $\delta$도 $\mathcal{J}$의 매개화이면, $\varepsilon \in \{1, -1\}$이 있어 모든 $a \in \mathbb{C} - \mathcal{J}$에서 $W(\delta, a) = \varepsilon\,W(\gamma, a)$이다.
   - (ii) $\gamma^-$는 $\mathcal{J}$의 매개화이고, 모든 $a \in \mathbb{C} - \mathcal{J}$에서 $W(\gamma^-, a) = -W(\gamma, a)$이다.
   - (iii) $x \in \mathcal{J}$이면 $\delta(0) = x$이고 모든 $a \in \mathbb{C} - \mathcal{J}$에서 $W(\delta, a) = W(\gamma, a)$인 $\mathcal{J}$의 매개화 $\delta$가 있다.
4. (가까운 두 점을 잇는 짧은 호) 모든 실수 $r > 0$에 대하여 실수 $\rho > 0$이 있어, $0 < |p - q| < \rho$인 모든 $p, q \in \mathcal{J}$에서 (2)의 (i)의 두 단순 호 가운데 적어도 하나가 $B(p, r)$에 포함된다.
5. ($\mathbb{R}^2$의 주기 곡선) $\mathbb{R}^2$의 부분집합은 그것을 [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]] $\varpi$로 옮긴 것이 단순 닫힌 곡선일 때 단순 닫힌 곡선이라 한다. $L > 0$이고 $\gamma : \mathbb{R} \to \mathbb{R}^2$가 연속인 단순 $L$-주기 곡선([[periodic-curve|주기 곡선]])이면 $\gamma(\mathbb{R})$는 이 뜻으로 단순 닫힌 곡선이고, $s \in [0, 1]$에서의 값이 $\varpi(\gamma(Ls))$인 함수는 $\varpi(\gamma(\mathbb{R}))$의 매개화이다.
:::

:::english
The set $\mathbb{T} = \{z \in \mathbb{C} : |z| = 1\}$ carries the subspace topology. The functions $e : \mathbb{R} \to \mathbb{T}$ and $e_0 : [0, 1] \to \mathbb{T}$ are those of the entry on the circle as an interval with its ends glued. Paths, $\gamma^-$ and $\alpha \ast \beta$ are as in the entry on paths, simple arcs and their endpoints as in the entry on arcs, and winding numbers $W$ as in their entry.

**Simple closed curve.** The image $h(\mathbb{T})$ of an injective continuous function $h : \mathbb{T} \to \mathbb{C}$ is called a **simple closed curve**, or a **Jordan curve**. A simple closed curve is a set of points, not a function. This course denotes it by $\mathcal{J}$.

**Parametrization.** Let $\gamma : [0, 1] \to \mathbb{C}$ be a path with $\gamma(0) = \gamma(1)$ whose restriction to $[0, 1)$ is injective and whose image is $\mathcal{J}$. Then $\gamma$ is called a **parametrization** of the simple closed curve $\mathcal{J}$.

Below, $\mathcal{J}$ is a simple closed curve. The following hold.

1. (Two forms, and topology)
   - (i) If $h : \mathbb{T} \to \mathbb{C}$ is injective and continuous with image $\mathcal{J}$, then $h$, as a function from $\mathbb{T}$ to $\mathcal{J}$, is a homeomorphism. Hence $\mathcal{J}$ is compact and path-connected.
   - (ii) For each $h$ as in (i), $h \circ e_0$ is a parametrization of $\mathcal{J}$, and for each parametrization $\gamma$ of $\mathcal{J}$ there is exactly one $h$ as in (i) with $\gamma = h \circ e_0$. Also, the image of a path $\gamma : [0, 1] \to \mathbb{C}$ with $\gamma(0) = \gamma(1)$ that is injective on $[0, 1)$ is always a simple closed curve.
   - (iii) If $x \in \mathcal{J}$, there is a parametrization $\gamma$ of $\mathcal{J}$ with $\gamma(0) = x$, and $\mathcal{J} - \{x\}$ is path-connected. The set $\mathcal{J}$ is not a simple arc. It contains no nonempty open set in $\mathbb{C}$, so the closure of $\mathbb{C} - \mathcal{J}$ is $\mathbb{C}$.
2. (Splitting into two simple arcs)
   - (i) If $p$ and $q$ are different points of $\mathcal{J}$, there are simple arcs $A$, $B$ with endpoints $p$, $q$ such that $\mathcal{J} = A \cup B$ and $A \cap B = \{p, q\}$. The only simple arcs with endpoints $p$, $q$ contained in $\mathcal{J}$ are $A$ and $B$.
   - (ii) Conversely, if $A$ and $B$ are simple arcs with the same two endpoints $p$, $q$ and $A \cap B = \{p, q\}$, then $A \cup B$ is a simple closed curve. If $\alpha$ is a parametrization of $A$ from $p$ to $q$ and $\beta$ is a parametrization of $B$ from $q$ to $p$, then $\alpha \ast \beta$ is a parametrization of $A \cup B$.
3. (Parametrizations and winding numbers) Let $\gamma$ be a parametrization of $\mathcal{J}$.
   - (i) If $\delta$ is also a parametrization of $\mathcal{J}$, there is $\varepsilon \in \{1, -1\}$ with $W(\delta, a) = \varepsilon\,W(\gamma, a)$ for all $a \in \mathbb{C} - \mathcal{J}$.
   - (ii) $\gamma^-$ is a parametrization of $\mathcal{J}$, and $W(\gamma^-, a) = -W(\gamma, a)$ for all $a \in \mathbb{C} - \mathcal{J}$.
   - (iii) If $x \in \mathcal{J}$, there is a parametrization $\delta$ of $\mathcal{J}$ with $\delta(0) = x$ and $W(\delta, a) = W(\gamma, a)$ for all $a \in \mathbb{C} - \mathcal{J}$.
4. (Short arcs between nearby points) For every real $r > 0$ there is a real $\rho > 0$ such that for all $p, q \in \mathcal{J}$ with $0 < |p - q| < \rho$, at least one of the two simple arcs in (2)(i) is contained in $B(p, r)$.
5. (Periodic curves in $\mathbb{R}^2$) A subset of $\mathbb{R}^2$ is called a simple closed curve if its image under the map $\varpi$ from $\mathbb{R}^2$ to $\mathbb{C}$ is one. If $L > 0$ and $\gamma : \mathbb{R} \to \mathbb{R}^2$ is a continuous simple $L$-periodic curve, then $\gamma(\mathbb{R})$ is a simple closed curve in this sense, and the function whose value at $s \in [0, 1]$ is $\varpi(\gamma(Ls))$ is a parametrization of $\varpi(\gamma(\mathbb{R}))$.
:::

## 직관

고무줄 하나를 끊지도 겹치지도 않고 바닥에 아무렇게나 늘여 놓은 모양이 단순 닫힌 곡선입니다. 매개화는 고무줄 위를 한 바퀴 도는 개미의 위치입니다. 출발한 자리로 돌아올 때까지 같은 자리를 두 번 지나지 않습니다. 개미가 어디서 출발하든, 어느 방향으로 돌든, 빠르기를 어떻게 바꾸든 지나간 자리는 같습니다. 다만 도는 방향이 바뀌면 감는 수의 부호가 바뀝니다((3)).

고무줄의 두 자리에 표시를 하면 고무줄은 두 토막이 됩니다((2)). 두 표시가 바닥에서 가까우면 두 토막 가운데 하나는 표시 근처를 벗어나지 않습니다((4)). 고무줄이 멀리 돌아와 자기 자신에게 가까이 다가갈 수는 있지만, 고무줄 하나를 정해 두면 얼마나 가까운지에 양수인 한계가 있기 때문입니다.

연속이라는 것만 요구하므로 접선이 없는 점이 있어도 되고, 길이가 정해지지 않아도 됩니다.

## 성질의 증명

:::idea
원 $\mathbb{T}$는 콤팩트이므로 단사인 연속함수가 위상동형사상이 되고, 원에 관한 사실이 $\mathcal{J}$로 옮겨집니다. (3)은 두 매개화가 $\mathbb{T}$에서 $\mathbb{T}$로의 위상동형사상만큼 다르고 그런 사상의 감는 수가 $1$이거나 $-1$이라는 데서 나옵니다. (4)는 $h$의 역함수와 $h$의 고른 연속을 차례로 씁니다.
:::

:::hint
(3)에서 위상동형사상 $f : \mathbb{T} \to \mathbb{T}$와 그 역함수의 감는 수의 곱은 무엇입니까?
:::

:::proof
**(1).** (i) $\mathbb{T}$는 콤팩트이고([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (4)) $\mathbb{C}$는 [[metric-space-is-hausdorff|하우스도르프 공간]]이므로 [[continuous-image-of-compact|위상동형 판정]]의 (3)의 (ii)에 의해 $h : \mathbb{T} \to \mathcal{J}$는 위상동형사상이다. $\mathbb{T}$는 콤팩트하고 경로연결이다.

(ii) $h$가 (i)의 함수이면 $h \circ e_0$은 연속이고 두 끝에서 값이 $h(1)$이다. $e_0$은 $[0, 1)$에서 $\mathbb{T}$로의 전단사이므로([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iii)) $h \circ e_0$은 $[0, 1)$에서 단사이고 상은 $h(\mathbb{T}) = \mathcal{J}$이다. 거꾸로 $\gamma(0) = \gamma(1)$이고 $[0, 1)$에서 단사인 연속 경로 $\gamma$를 잡는다. $e_0(s) = e_0(t)$이면 $s = t$이거나 $\{s, t\} = \{0, 1\}$이므로 $\gamma(s) = \gamma(t)$이다. $e_0$은 [[quotient-map|몫사상]]이므로([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (3)) [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (2)에 의해 $h \circ e_0 = \gamma$인 함수 $h : \mathbb{T} \to \mathbb{C}$가 정확히 하나 있고 연속이다. $\mathbb{T}$의 두 점을 $e_0(s)$, $e_0(t)$($s, t \in [0, 1)$)로 쓰면, $h$의 값이 같을 때 $\gamma(s) = \gamma(t)$이고 $s = t$이므로 $h$는 단사이다. 따라서 $\gamma$의 상 $h(\mathbb{T})$는 단순 닫힌 곡선이다.

(iii) $h$가 (i)의 함수이고 $x = h(z_0)$이라 하자. $z$에서의 값이 $h(z_0 z)$인 함수는 단사이고 연속이며 상이 $\mathcal{J}$이고 $1$에서의 값이 $x$이다. 이것과 $e_0$의 합성이 $x$에서 시작하는 매개화이다. [[circle-is-not-homeomorphic-to-an-interval|원 𝕋 는 실수의 부분집합과 위상동형이 아니다]]의 (1)에 의해 $\mathbb{T}$에서 어느 한 점을 빼도 경로연결이므로, [[removing-a-point|점을 빼서 위상동형이 아님을 보이기]]의 (1)에 의해 $\mathcal{J} - \{x\}$는 경로연결이다. $\alpha$가 단순 호의 매개화이면 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (1)의 (ii)에 의해 그 호에서 $\alpha(\tfrac{1}{2})$을 뺀 것은 연결이 아니므로, $\mathcal{J}$는 단순 호가 아니다.

$B(c, r) \subseteq \mathcal{J}$이고 $r > 0$이라 하자. $h(z) = c$인 $z \in \mathbb{T}$와 $e(t) = -z$인 실수 $t$를 잡으면, [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (ii)에 의해 $\mathbb{T} - \{z\}$는 열린구간 $(t - \tfrac{1}{2}, t + \tfrac{1}{2})$과 위상동형이고, 따라서 $\mathcal{J} - \{c\}$도 그렇다. 원 $\{w : |w - c| = r/2\}$는 $\mathcal{J} - \{c\}$에 포함되고 $\mathbb{T}$와 위상동형이므로, $\mathbb{T}$가 실수의 어떤 부분집합과 위상동형이다. 이것은 [[circle-is-not-homeomorphic-to-an-interval|원 𝕋 는 실수의 부분집합과 위상동형이 아니다]]의 (3)과 어긋난다. 따라서 $\operatorname{Int} \mathcal{J} = \emptyset$이고, [[interior-and-closure|내부와 폐포]]의 (6)에 의해 $\mathbb{C} - \mathcal{J}$의 폐포는 $\mathbb{C}$이다.

**(2).** (i) (1)의 (iii)에 의해 $\gamma(0) = p$인 매개화 $\gamma$가 있고, $q = \gamma(t_0)$인 $t_0 \in (0, 1)$이 있다. $A = \gamma([0, t_0])$, $B = \gamma([t_0, 1])$로 둔다. $\gamma$는 $[0, t_0]$에서 단사이다. $0 < t < 1$이면 $\gamma(t) \ne \gamma(0) = \gamma(1)$이므로 $\gamma$는 $[t_0, 1]$에서도 단사이다. 두 구간에서 [[continuous-path]]의 (7)로 $[0, 1]$ 위의 연속 경로를 만들면 $A$와 $B$는 끝점이 $p$, $q$인 단순 호이고 $A \cup B = \mathcal{J}$이다. $s \in [0, t_0]$, $t \in [t_0, 1]$이고 $\gamma(s) = \gamma(t)$이면, $t < 1$일 때 $s = t = t_0$이고 $t = 1$일 때 $\gamma(s) = \gamma(0)$이므로 $s = 0$이다. 따라서 $A \cap B = \{p, q\}$이다.

$C$가 끝점이 $p$, $q$이고 $\mathcal{J}$에 포함되는 단순 호라 하자. $C^{\circ} = C - \{p, q\}$는 열린구간 $(0, 1)$의 연속인 상이므로 연결이고 공집합이 아니며, 서로소인 두 집합 $A - \{p, q\} = \mathcal{J} - B$와 $B - \{p, q\} = \mathcal{J} - A$의 합집합에 포함된다. $A$와 $B$는 닫힌집합이므로 이 둘은 $\mathcal{J}$의 열린집합이고, $C^{\circ}$는 둘 가운데 하나에 포함된다. $C^{\circ} \subseteq A$라 하면 $C \subseteq A$이다. $\alpha$가 $A$의 매개화이면 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (4)의 (ii)와 (i)에 의해 $C = \alpha([s, t])$이고 $C$의 끝점은 $\alpha(s)$, $\alpha(t)$이다. 끝점의 집합은 매개화와 무관하므로 $\{\alpha(s), \alpha(t)\} = \{p, q\} = \{\alpha(0), \alpha(1)\}$이고, $\alpha$가 단사이고 $s < t$이므로 $s = 0$, $t = 1$이다. 곧 $C = A$이다. $C^{\circ} \subseteq B$이면 $A$와 $B$를 바꾸어 $C = B$를 얻는다.

(ii) $\gamma = \alpha \ast \beta$는 $p$에서 시작해 $p$에서 끝나고 상이 $A \cup B$이다. $\gamma$는 $[0, \tfrac{1}{2}]$에서도 $[\tfrac{1}{2}, 1]$에서도 단사이다. $u < \tfrac{1}{2} < v < 1$이고 $\gamma(u) = \gamma(v)$이면 이 값은 $A \cap B = \{p, q\}$에 든다. $\alpha(2u)$가 $p$나 $q$이고 $2u < 1$이므로 $\alpha(2u) = p$이다. 그러면 $\beta(2v - 1) = p = \beta(1)$이므로 $v = 1$이 되어 어긋난다. 따라서 $\gamma$는 $[0, 1)$에서 단사이고, (1)의 (ii)에 의해 $A \cup B$는 단순 닫힌 곡선이다.

**(3).** $\gamma = h \circ e_0$인 (1)의 (ii)의 $h$를 잡는다.

(ii) $\gamma^-$의 상은 $\mathcal{J}$이고 두 끝에서 값이 같다. $0 < t < 1$이면 $\gamma(1 - t) \ne \gamma(1)$이므로 $\gamma^-$는 $[0, 1)$에서 단사이다. 감는 수는 [[properties-of-winding-number|감는 수의 성질]]의 (3)이다.

(iii) $x = \gamma(\tau)$인 $\tau \in [0, 1)$을 잡고 $\delta(s) = h(e(\tau + s))$로 둔다. $e(\tau + s) = e(\tau)e(s)$이므로 $\delta$는 (1)의 (iii)의 증명에서 만든 매개화이고 $\delta(0) = x$이다. $H(s, t) = h(e(t\tau + s))$는 $[0, 1] \times [0, 1]$에서 연속이고 상이 $\mathcal{J}$에 포함되며, $e(t\tau + 1) = e(t\tau)$이므로 $H(0, t) = H(1, t)$이다. $H_0 = \gamma$, $H_1 = \delta$이므로 [[properties-of-winding-number|감는 수의 성질]]의 (2)의 (i)에 의해 $W(\delta, a) = W(\gamma, a)$이다.

(i) $\delta = k \circ e_0$인 단사인 연속함수 $k : \mathbb{T} \to \mathbb{C}$를 잡으면, (1)의 (i)에 의해 $f = h^{-1} \circ k : \mathbb{T} \to \mathbb{T}$는 위상동형사상이고 $\delta = h \circ f \circ e_0$이다. $f$의 감는 수를 $n$, $f^{-1}$의 감는 수를 $m$이라 하면 [[degree-of-circle-map|원 위 사상의 감는 수와 호모토피 분류]]의 (6)과 (2)에 의해 $mn = 1$이므로 $n \in \{1, -1\}$이다. 같은 항목의 (3)의 (ii)에 의해 $F_0 = f$이고 $F_1 = q_n$인 연속함수 $F : \mathbb{T} \times [0, 1] \to \mathbb{T}$가 있다. $H(s, t) = h(F(e_0(s), t))$는 연속이고 상이 $\mathcal{J}$에 포함되며 $H(0, t) = H(1, t)$이므로, [[properties-of-winding-number|감는 수의 성질]]의 (2)의 (i)에 의해 모든 $a \in \mathbb{C} - \mathcal{J}$에서 $W(\delta, a) = W(h \circ q_n \circ e_0, a)$이다. $n = 1$이면 $h \circ q_1 \circ e_0 = \gamma$이다. $n = -1$이면 $q_{-1}(e_0(s)) = e(-s) = e(1 - s)$이므로 $h \circ q_{-1} \circ e_0 = \gamma^-$이고 (ii)를 쓴다. 따라서 $\varepsilon = n$으로 둘 수 있다.

**(4).** $h$를 (1)의 (i)의 함수라 하자. $h \circ e$는 $[-1, 2]$에서 연속이므로 [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상의 고른 연속]]의 (1)에 의해, $0 < \eta < \tfrac{1}{2}$인 $\eta$가 있어 $|s - s'| < \eta$인 모든 $s, s' \in [-1, 2]$에서 $|h(e(s)) - h(e(s'))| < r$이다. [[exponential-covering-of-circle|e 는 피복 사상이다]]의 $\psi_0 : \mathbb{T} - \{-1\} \to (-\tfrac{1}{2}, \tfrac{1}{2})$는 연속이고 $\psi_0(1) = 0$이므로, 실수 $\kappa > 0$이 있어 $|w - 1| < \kappa$인 모든 $w \in \mathbb{T}$에서 $w \ne -1$이고 $|\psi_0(w)| < \eta$이다. $h^{-1} : \mathcal{J} \to \mathbb{T}$는 콤팩트 거리공간 위의 연속함수이므로 실수 $\rho > 0$이 있어 $|p - q| < \rho$인 모든 $p, q \in \mathcal{J}$에서 $|h^{-1}(p) - h^{-1}(q)| < \kappa$이다.

$p, q \in \mathcal{J}$이고 $0 < |p - q| < \rho$라 하자. $h^{-1}(p) = e(s)$인 $s \in [0, 1)$을 잡고 $w = h^{-1}(q)/e(s)$로 두면 $w \in \mathbb{T}$이고
$$
|w - 1| = |h^{-1}(q) - h^{-1}(p)| < \kappa
$$
이다. $\sigma = \psi_0(w)$로 두면 $|\sigma| < \eta$이고 $e(\sigma) = w$이므로 $h^{-1}(q) = e(s + \sigma)$이며, $p \ne q$이므로 $\sigma \ne 0$이다. $u \in [0, 1]$에서의 값이 $h(e(s + u\sigma))$인 연속 경로는 $p$에서 $q$로 간다. $u, u' \in [0, 1]$이 다르면 $0 < |u\sigma - u'\sigma| < 1$이므로 $e$의 값이 다르고, 따라서 이 연속 경로는 단사이다. $|u\sigma| < \eta$이고 $s + u\sigma \in [-1, 2]$이므로 그 상은 $B(p, r)$에 포함된다. 이 상은 끝점이 $p$, $q$이고 $\mathcal{J}$에 포함되는 단순 호이므로 (2)의 (i)에 의해 두 단순 호 가운데 하나이다.

**(5).** $s$에서의 값이 $\varpi(\gamma(Ls))$인 함수는 [[plane-and-complex-plane|ℝ² 와 ℂ]]의 (3)에 의해 연속이고, $\gamma(L) = \gamma(0)$이므로 두 끝에서 값이 같다. [[periodic-curve|주기 곡선]]의 (6)의 (ii)에 의해 $\gamma$는 $[0, L)$에서 단사이고 $\varpi$는 전단사이므로 이 함수는 $[0, 1)$에서 단사이다. [[periodic-curve|주기 곡선]]의 (1)의 (iii)에 의해 $\gamma(\mathbb{R}) = \gamma([0, L))$이다. (1)의 (ii)를 쓴다.
:::

## 예시와 반례

:::example[정사각형의 둘레]
$0$, $1$, $1 + i$, $i$를 차례로 잇는 네 선분의 합집합을 $\mathcal{J}$라 합시다. $0$에서 $1$을 거쳐 $1 + i$로 가는 두 선분은 $1$에서만 만나므로 합집합 $A$는 단순 호이고, $1 + i$에서 $i$를 거쳐 $0$으로 가는 두 선분의 합집합 $B$도 그렇습니다. $A \cap B = \{0, 1 + i\}$이므로 (2)의 (ii)에 의해 $\mathcal{J}$는 단순 닫힌 곡선입니다.
:::

:::example[원 $\mathbb{T}$에서의 $\rho$]
$\mathcal{J} = \mathbb{T}$이고 $r = 1$이면 (4)에서 $\rho = 1$로 둘 수 있습니다. $|p - q| < 1$이면 $p$에서 $q$까지 짧은 쪽으로 도는 호의 모든 점은 $p$에서의 거리가 $|p - q|$ 이하이기 때문입니다. $r = 1$이고 $\rho = 2$이면 안 됩니다. $p = 1$, $q = e(\tfrac{2}{5})$이면 $|p - q| < 2$이지만 두 호가 모두 $p$에서의 거리가 $1$ 이상인 점 $q$를 품습니다.
:::

:::counterexample[한 점에서 만나는 두 원]
$S = \{z : |z - 1| = 1\} \cup \{z : |z + 1| = 1\}$이라 합시다. $S$는 $0$에서 시작해 두 원을 차례로 도는 연속 경로의 상이지만 단순 닫힌 곡선이 아닙니다. $S - \{0\}$은 실수부가 양수인 부분과 음수인 부분으로 나뉘어 연결이 아닌데, (1)의 (iii)에 의해 단순 닫힌 곡선에서는 한 점을 빼도 경로연결로 남기 때문입니다.
:::

:::counterexample[원을 두 바퀴 도는 연속 경로]
$\gamma(s) = e(2s)$의 상은 단순 닫힌 곡선 $\mathbb{T}$이지만, $\gamma(0) = \gamma(\tfrac{1}{2})$이므로 $\gamma$는 $\mathbb{T}$의 매개화가 아닙니다. $W(\gamma, 0) = 2$이고 $W(e_0, 0) = 1$이므로 (3)의 (i)의 결론도 성립하지 않습니다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 $A$와 $B$가 끝점 말고 한 점에서 더 만나면 $A \cup B$는 단순 닫힌 곡선이 될 수 있는가?]
될 수 없습니다. 만나는 점을 $x$라 하고 $A \cup B$가 단순 닫힌 곡선이라 합시다. $A$와 $B$는 끝점이 $p$, $q$이고 $A \cup B$에 포함되는 단순 호이므로 (2)의 (i)에 의해 두 단순 호 $A_1$, $B_1$ 가운데 하나씩입니다. $A = B$이면 합집합이 단순 호가 되어 (1)의 (iii)과 어긋나고, $A \ne B$이면 교집합이 $\{p, q\}$이므로 $x$가 있을 수 없습니다.
:::

:::check[단순 닫힌 곡선 $\mathcal{J}$에서 서로 다른 두 점 $p$, $q$를 빼면 연결인가?]
아닙니다. $\mathcal{J} - \{p, q\}$는 (2)의 (i)의 두 단순 호에서 끝점을 뺀 두 집합의 합집합이고, 두 집합은 서로소이며 공집합이 아니고 $\mathcal{J}$의 열린집합입니다.
:::
