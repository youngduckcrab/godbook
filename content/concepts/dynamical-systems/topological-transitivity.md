---
title: 위상적으로 추이적인 함수
title_en: Topologically Transitive Maps
aliases: [위상적 추이성, 위상적으로 추이적, 추이적인 함수, topological transitivity, topologically transitive, transitive map]
kind: definition
field: dynamical-systems
msc: ["37B05", "37B20"]
level: undergrad
summary: 공집합이 아닌 어느 두 열린집합 U, V 에 대해서도 U 의 점 가운데 몇 걸음 뒤에 V 에 들어가는 것이 있는 연속함수를 위상적으로 추이적이라 한다. 조밀한 궤도와의 관계, 고립점이 있는 경우와 유한한 공간의 경우, 한 걸음 이상을 요구하는 정의와의 비교, 연속인 전사로 옮겨진다는 것, 이동 사상이 추이적이라는 것을 증명한다.
requires: [set, metric-space-is-hausdorff, continuous-image-of-compact, set-operations, function, function-composition, image-and-preimage, preimage-and-set-operations, injective-surjective-bijective, mathematical-induction, finite-set, subset-of-finite-set, well-ordering-principle, family-of-sets, sequence-of-sets, topological-space, closed-set, neighborhood, topology-examples, continuous-map, hausdorff-space, cluster-point-in-a-space, dense-subset, closure-by-neighborhoods, iterates-of-a-map, periodic-point-of-a-map, space-of-infinite-sequences-of-letters, shift-map, topological-conjugacy]
sources:
  - ref: ruette-chaos-on-the-interval
    loc: "2.1.1소절 Definitions, Definition 2.1, Proposition 2.3, Lemma 2.4 (pp.11–12); 2.2절 Accessible endpoints and mixing, Definition 2.26, Lemma 2.28 (pp.21–22); 5.3절, Proposition 5.15 의 증명 (p.116)"
    checked: original
    note: "출처의 정의도 n ≥ 0 이고, 공간은 콤팩트 거리공간이다. (1)은 출처의 증명 첫머리에, (2)는 Proposition 2.3 의 ii), (3)은 i)의 마지막 문장(유한하거나 고립점이 없다)과 그 증명에 있다. 출처의 (3)의 증명은 궤도가 조밀한 점의 집합이 조밀하다는 것을 먼저 쓰지만, 이 항목은 그것 없이 고립점 하나에서 바로 시작한다. 이 항목은 (2)와 (3)을 T₁ 공간에서 진술한다. Lemma 2.4 의 ii)는 추이적인 구간 사상이 전사라는 것으로, 확인 질문 '추이적인 함수와 전사'의 닫힌구간인 경우이다. 두 글자의 이동 사상이 추이적이라는 것은 출처 p.116 에 증명 없이 있다. (7)의 둘째 문장이 말하는 성질, 곧 공집합이 아닌 모든 열린집합 U 의 어떤 상 fⁿ(U) 이 전체라는 것은 출처의 'locally eventually onto' 와 같은 말이다(Definition 2.26, Lemma 2.28)."
  - ref: teschl-ode-dynamical-systems
    loc: "11.3절 On the definition of chaos, 'topologically transitive' 의 정의와 데바니의 정의 다음 문장 (p.296), Problem 11.3 (p.298)"
    checked: original
    note: "출처는 n ∈ ℕ 으로 정의한다. (4)가 하우스도르프 공간에서 이 차이가 없음을 준다. 출처의 Problem 11.3 은 앞으로 가는 조밀한 궤도가 있는 닫힌 불변집합이 추이적임을 보이라는 문제로, 고립점에 관한 조건은 적혀 있지 않다. 반례 '고립점이 있을 때의 조밀한 궤도'가 그 조건이 필요함을 보인다. 유한하고 추이적이면 주기 궤도 하나라는 것은 p.296 의 데바니의 정의 바로 뒤에 증명 없이 있다. 이동 사상에 관한 (7)을 출처는 Lemma 11.9 (p.303)의 조밀한 궤도에서 얻는다."
  - ref: planetmath-dynamical-systems
    loc: "topologically transitive, 37B99-TopologicallyTransitive.tex:49–57"
    checked: original
    note: "출처는 f 가 연속인 전사라고 가정하고 n > 0 으로 정의하며, 콤팩트 거리공간에서는 조밀한 궤도가 있는 것과 같은 말이라고 적는다."
  - ref: mathlib4-dynamics
    loc: "Dynamics/Transitive.lean: IsTopologicallyTransitive (39줄), isTopologicallyTransitive_iff_dense_iUnion_preimage (73줄)"
    checked: original
    note: "출처는 모노이드의 작용으로 정의한다. 0 이상인 정수가 반복으로 작용하는 경우가 이 항목의 정의이고, 역상의 합집합이 조밀하다는 판정이 (1)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
반복 $f^n$과 궤도는 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, 주기 궤도는 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다. $T_1$ 공간과 하우스도르프 공간은 [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 것이고, "$X$의 고립점"은 [[cluster-point-in-a-space|집적점]]의 고립점에서 $A = X$로 둔 것, 곧 $\{x\}$가 열린집합인 점 $x$이다. $U \subseteq X$이고 $n$이 $0$ 이상인 정수일 때 $f^{-n}(U)$는 $f^n$에 의한 $U$의 역상 $\{x \in X : f^n(x) \in U\}$이다. 아래에서 $X$는 위상공간이고 $f : X \to X$는 [[continuous-map|연속함수]]이다.

**위상적으로 추이적.** $f$가 **위상적으로 추이적**(topologically transitive)인 것은 정확히, $X$의 공집합이 아닌 모든 열린집합 $U$, $V$에 대하여
$$
f^n(U) \cap V \ne \emptyset
$$
인 정수 $n \ge 0$이 있을 때이다. 줄여서 "추이적"이라 한다. $n = 0$도 허락하므로 $U \cap V \ne \emptyset$이면 조건은 저절로 성립한다.

다음이 성립한다.

1. (역상으로 보기) $f^n(U) \cap V \ne \emptyset$인 것은 정확히 $U \cap f^{-n}(V) \ne \emptyset$일 때이다. $f$가 추이적인 것은 정확히, 공집합이 아닌 모든 열린집합 $V$에 대하여
   $$
   \begin{aligned}
   \{x \in X : {}&f^n(x) \in V \text{인} \\
   &\text{정수 } n \ge 0 \text{이 있다}\},
   \end{aligned}
   $$
   곧 $f^{-n}(V)$($n \ge 0$) 전체의 합집합이 $X$에서 조밀할 때이다. 이 합집합은 $f$가 추이적이 아니어도 열린집합이다.
2. (조밀한 궤도에서) $X$가 고립점이 없는 $T_1$ 공간이고 어떤 점 $x$의 궤도가 $X$에서 조밀하면 $f$는 추이적이다. 이때 공집합이 아닌 모든 열린집합 $V$와 모든 정수 $M \ge 0$에 대하여 $f^n(x) \in V$이고 $n \ge M$인 $n$이 있다.
3. (고립점이 있는 경우와 유한한 경우) $X$가 $T_1$ 공간이고 $f$가 추이적이며 $X$에 고립점이 있으면, $X$는 유한집합이고 하나의 주기 궤도이다. 따라서 다음이 성립한다.
   - (i) $X$가 무한집합인 $T_1$ 공간이고 $f$가 추이적이면 $X$에는 고립점이 없다.
   - (ii) $X$가 공집합이 아닌 유한한 $T_1$ 공간일 때, $f$가 추이적인 것은 정확히 $X$가 하나의 주기 궤도일 때이다.
4. (한 걸음 이상으로) $X$가 하우스도르프 공간이고 $f$가 추이적이면, 공집합이 아닌 모든 열린집합 $U$, $V$에 대하여 $f^n(U) \cap V \ne \emptyset$인 자연수 $n$이 있다.
5. (항등함수) $X$가 하우스도르프 공간이고 $X$에 서로 다른 두 점이 있으면 항등함수 $i_X$는 추이적이 아니다.
6. (옮기기) $Y$가 위상공간이고 $g : Y \to Y$가 연속함수이며 $h : X \to Y$가 $h \circ f = g \circ h$인 연속인 전사라 하자. $f$가 추이적이면 $g$는 추이적이다. 따라서 $f$와 $g$가 [[topological-conjugacy|위상 켤레]]이면, $f$가 추이적인 것은 정확히 $g$가 추이적일 때이다.
7. (이동 사상) $N$이 자연수이면 $\{1, \dots, N\}^{\mathbb{N}}$ 위의 [[shift-map|이동 사상]]은 추이적이다. 더 자세히, 공집합이 아닌 모든 열린집합 $U$에 대하여 $\operatorname{shift}^n(U) = \{1, \dots, N\}^{\mathbb{N}}$인 정수 $n \ge 0$이 있다.
:::

:::english
The iterates $f^n$ and orbits are as in the entry on iterates and orbits of a map, and periodic orbits are as in the entry on periodic points and least periods. $T_1$ spaces and Hausdorff spaces are as in the entry of that name, and an "isolated point of $X$" is an isolated point in the sense of the entry on cluster points with $A = X$, that is, a point $x$ for which $\{x\}$ is open. For $U \subseteq X$ and an integer $n \ge 0$, $f^{-n}(U)$ is the preimage $\{x \in X : f^n(x) \in U\}$ of $U$ under $f^n$. Throughout, $X$ is a topological space and $f : X \to X$ is a continuous function.

**Topologically transitive.** $f$ is **topologically transitive** exactly when for all nonempty open sets $U$, $V$ of $X$ there is an integer $n \ge 0$ with
$$
f^n(U) \cap V \ne \emptyset.
$$
We say "transitive" for short. Since $n = 0$ is allowed, the condition holds automatically when $U \cap V \ne \emptyset$.

The following hold.

1. (In terms of preimages) $f^n(U) \cap V \ne \emptyset$ exactly when $U \cap f^{-n}(V) \ne \emptyset$. The map $f$ is transitive exactly when for every nonempty open set $V$ the set
   $$
   \begin{aligned}
   \{x \in X : {}&f^n(x) \in V \text{ for some} \\
   &\text{integer } n \ge 0\},
   \end{aligned}
   $$
   that is, the union of all $f^{-n}(V)$ with $n \ge 0$, is dense in $X$. This union is open whether or not $f$ is transitive.
2. (From a dense orbit) If $X$ is a $T_1$ space without isolated points and the orbit of some point $x$ is dense in $X$, then $f$ is transitive. In this case, for every nonempty open set $V$ and every integer $M \ge 0$ there is an $n \ge M$ with $f^n(x) \in V$.
3. (Isolated points and finite spaces) If $X$ is a $T_1$ space, $f$ is transitive and $X$ has an isolated point, then $X$ is finite and is a single periodic orbit. Hence the following hold.
   - (i) If $X$ is an infinite $T_1$ space and $f$ is transitive, then $X$ has no isolated point.
   - (ii) If $X$ is a nonempty finite $T_1$ space, then $f$ is transitive exactly when $X$ is a single periodic orbit.
4. (At least one step) If $X$ is a Hausdorff space and $f$ is transitive, then for all nonempty open sets $U$, $V$ there is a natural number $n$ with $f^n(U) \cap V \ne \emptyset$.
5. (The identity) If $X$ is a Hausdorff space with two distinct points, then the identity $i_X$ is not transitive.
6. (Carrying over) Let $Y$ be a topological space, $g : Y \to Y$ a continuous function and $h : X \to Y$ a continuous surjection with $h \circ f = g \circ h$. If $f$ is transitive, then $g$ is transitive. Hence if $f$ and $g$ are topologically conjugate, then $f$ is transitive exactly when $g$ is transitive.
7. (The shift map) If $N$ is a natural number, the shift map on $\{1, \dots, N\}^{\mathbb{N}}$ is transitive. More precisely, for every nonempty open set $U$ there is an integer $n \ge 0$ with $\operatorname{shift}^n(U) = \{1, \dots, N\}^{\mathbb{N}}$.
:::

## 직관

물통에 잉크를 한 방울 떨어뜨리고 저어 봅시다. 잘 섞이는 젓기라면, 방울을 어디에 떨어뜨리든 시간이 지나면 잉크의 일부가 물통의 어느 구석에나 한 번은 닿습니다. 추이적이라는 것은 이런 말입니다. 아무리 작은 열린집합 $U$에서 출발해도 그 안의 어떤 점은 언젠가 $V$에 들어갑니다. 공간을 서로 오가지 않는 두 부분으로 쪼갤 수 없다는 뜻이기도 합니다.

(1)은 화살을 거꾸로 본 것입니다. "$U$에서 $V$로 가는 점이 있다"는 "$V$로 가게 될 점들의 모임이 $U$와 만난다"와 같습니다. $U$를 마음대로 바꾸어도 만나니, $V$로 가게 될 점들은 어디에나 빽빽하게 있습니다.

점 하나가 온 공간을 빽빽하게 돌아다니면 추이적일 것 같습니다. 그 점이 $U$에 들렀다가 나중에 $V$에 들르면 되기 때문입니다. 그런데 순서가 문제입니다. $V$에 먼저 들르고 그 뒤로는 $V$에 다시 오지 않을 수 있습니다. 고립점이 없으면 이런 일이 없습니다. $V$에서 이미 지나온 유한 개의 점을 빼도 $V$에는 남는 것이 있고, 조밀한 궤도는 그 남은 곳에도 들러야 하므로 $V$에 끝없이 다시 옵니다.

고립점이 있으면 이야기가 아주 단순해집니다. 고립점 하나로 된 열린집합 $\{a\}$에서 출발해 어디든 갈 수 있고 어디서든 $\{a\}$로 올 수 있어야 하므로, $a$는 제자리로 돌아오고 그 유한한 고리가 공간 전체가 됩니다. (3)이 이것입니다.

## 성질의 증명

:::proof
[[iterates-of-a-map|함수의 반복과 궤도]]의 (3)에 의해 $f^n$은 연속이므로, $V$가 열린집합이면 $f^{-n}(V)$는 열린집합이다.

**1의 증명.** 두 조건은 모두 $x \in U$이고 $f^n(x) \in V$인 $x$가 있다는 말이다. $V$에 대하여 $W_V$를 $f^{-n}(V)$($n \ge 0$) 전체의 합집합이라 하자. 이것은 열린집합들의 합집합이므로 열린집합이다. $f$가 추이적이라는 것은 공집합이 아닌 모든 열린집합 $U$, $V$에서 $U \cap W_V \ne \emptyset$이라는 것이고, [[closure-by-neighborhoods|근방으로 본 폐포]]의 (4)에 의해 이것은 공집합이 아닌 모든 열린집합 $V$에서 $W_V$가 조밀하다는 것과 같다.

**2의 증명.** 먼저 $V$가 공집합이 아닌 열린집합이고 $F$가 유한집합이면 $V - F$도 공집합이 아닌 열린집합임을 보인다. $T_1$ 공간에서 유한집합은 [[hausdorff-space|닫힌집합]]이므로 $V - F$는 열린집합이다. $V - F = \emptyset$이면 $V \subseteq F$는 유한집합이고, $a \in V$를 잡으면 $V - (V - \{a\}) = \{a\}$가 열린집합이 되어 고립점이 없다는 것에 어긋난다.

$V$와 $M$이 주어지면 $F = \{f^i(x) : 0 \le i < M\}$은 유한집합이다($M = 0$이면 공집합이다). 궤도가 조밀하므로 $f^n(x) \in V - F$인 $n \ge 0$이 있고, $f^n(x) \notin F$이므로 $n \ge M$이다. 이제 $U$, $V$가 공집합이 아닌 열린집합이면 $f^i(x) \in U$인 $i \ge 0$이 있고, 방금 보인 것을 $M = i$로 쓰면 $f^j(x) \in V$이고 $j \ge i$인 $j$가 있다. $f^{j-i}(f^i(x)) = f^j(x)$이므로 $f^{j-i}(U) \cap V \ne \emptyset$이다.

**3의 증명.** $a$가 고립점이라 하자. $V$가 공집합이 아닌 열린집합이면 $\{a\}$와 $V$에 정의를 써서 $f^n(a) \in V$인 $n \ge 0$이 있다. 따라서 $a$의 궤도 $O$는 조밀하다. $a$가 주기점임을 보인다. $X = \{a\}$이면 $f(a) = a$이다. $X \ne \{a\}$이면 $T_1$ 공간에서 $\{a\}$가 닫힌집합이므로 $X - \{a\}$는 공집합이 아닌 열린집합이다. $X - \{a\}$와 $\{a\}$에 정의를 쓰면 $z \ne a$이고 $f^n(z) = a$인 $z$와 $n \ge 0$이 있고, $f^0(z) = z \ne a$이므로 $n \ge 1$이다. $f(f^{n-1}(z)) = a$이므로 열린집합 $f^{-1}(\{a\})$는 공집합이 아니다. $\{a\}$와 $f^{-1}(\{a\})$에 정의를 쓰면 $f(f^m(a)) = a$인 $m \ge 0$이 있고, $f^{m+1}(a) = a$이다.

그러므로 $a$는 주기점이고, [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (2)에 의해 $O$는 유한집합이다. $T_1$ 공간에서 유한집합 $O$는 닫힌집합이고 조밀하므로 $O = X$이다.

(i)은 대우이다. (ii) $X$가 유한한 $T_1$ 공간이면 $x \in X$에 대하여 $X - \{x\}$가 유한집합이어서 닫힌집합이므로 $\{x\}$는 열린집합이다. 따라서 $X$의 모든 점이 고립점이고, $f$가 추이적이면 $X$는 하나의 주기 궤도이다. 거꾸로 $X$가 하나의 주기 궤도이고 $u \in U$, $v \in V$이면, 주기점과 가장 작은 주기의 (2)에 의해 $u$의 궤도는 $X$이므로 $f^n(u) = v$인 $n \ge 0$이 있다.

**4의 증명.** $U$, $V$가 공집합이 아닌 열린집합이라 하자. $U \cap V = \emptyset$이면 정의가 주는 $n$은 $0$이 아니다. $U \cap V \ne \emptyset$이라 하자. $X$에 고립점이 있으면 (3)에 의해 $X$는 하나의 주기 궤도이고, 그 주기를 $n$이라 하면 $u \in U \cap V$에 대하여 $f^n(u) = u \in V$이다. $X$에 고립점이 없으면 $U \cap V$는 한 점 집합이 아니므로 서로 다른 두 점 $a$, $b$를 갖는다. $a$의 근방 $U'$과 $b$의 근방 $V'$을 $U' \cap V' = \emptyset$이게 잡고, $U \cap U'$과 $V \cap V'$에 정의를 쓰면 $f^n(U \cap U') \cap (V \cap V') \ne \emptyset$인 $n \ge 0$이 있다. 두 집합이 서로소이므로 $n \ne 0$이다.

**5의 증명.** 서로 다른 두 점 $a$, $b$의 근방 $U$, $V$를 $U \cap V = \emptyset$이게 잡으면, 모든 $n \ge 0$에서 $i_X^n(U) \cap V = U \cap V = \emptyset$이다.

**6의 증명.** $U$, $V$가 $Y$의 공집합이 아닌 열린집합이면, $h$가 연속인 전사이므로 $h^{-1}(U)$와 $h^{-1}(V)$는 $X$의 공집합이 아닌 열린집합이다. $x \in h^{-1}(U)$이고 $f^n(x) \in h^{-1}(V)$인 $x$와 $n \ge 0$이 있다. [[topological-conjugacy|위상 켤레]]의 (1)에 의해 $g^n(h(x)) = h(f^n(x)) \in V$이고 $h(x) \in U$이다. 둘째 문장은 $h$와 $h^{-1}$에 이것을 쓴 것이다.

**7의 증명.** $U$가 공집합이 아닌 열린집합이면 [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]]의 (3)에 의해 $[w] \subseteq U$인 낱말 $w$가 있다. $w$의 길이를 $n$이라 하면 [[shift-map|이동 사상]]의 (3)에 의해 $\operatorname{shift}^n([w])$는 공간 전체이고, $\operatorname{shift}^n(U)$도 그렇다. 따라서 공집합이 아닌 어떤 $V$와도 만난다.
:::

## 예시와 반례

:::example[세 점을 차례로 도는 함수]
이산위상을 준 $X = \{1, 2, 3\}$에서 $f(1) = 2$, $f(2) = 3$, $f(3) = 1$이면 $X$는 하나의 주기 궤도이므로 (3)의 (ii)에 의해 추이적입니다. $f(1) = 2$, $f(2) = 1$, $f(3) = 3$이면 $\{3\}$에서 출발해 $\{1\}$에 갈 수 없으므로 추이적이 아닙니다.
:::

:::counterexample[고립점이 있을 때의 조밀한 궤도]
이산위상을 준 $X = \{0, 1\}$에서 모든 $x$에 대해 $f(x) = 1$이라 합시다. $0$의 궤도는 $\{0, 1\} = X$이므로 조밀합니다. 하지만 $U = \{1\}$, $V = \{0\}$이면 모든 $n \ge 0$에서 $f^n(U) = \{1\}$이 $V$와 만나지 않으므로 추이적이 아닙니다. (2)에서 고립점이 없다는 가정을 뺄 수 없습니다.
:::

:::counterexample[아주 멀리까지 가지만 돌아오지 않는 함수]
$X = \{x \in \mathbb{R} : x > 0\}$에서 $f(x) = 2x$라 합시다. $U = (2, 3)$에서 출발한 점은 늘 $2$보다 크므로 $V = (0, 1)$에 들어가지 않습니다. 가까운 두 점의 거리가 끝없이 벌어지더라도 추이적이 아닐 수 있습니다.
:::

:::remark[n 의 범위에 관한 두 정의]
책에 따라 $n \ge 0$ 대신 $n \ge 1$을 요구합니다. (4)에 의해 하우스도르프 공간에서는 두 정의가 같은 함수를 가리킵니다. 거리공간은 모두 [[metric-space-is-hausdorff|하우스도르프 공간]]입니다.
:::

## 확인 질문

:::check[추이적인 함수와 전사]
$X$가 콤팩트 하우스도르프 공간이고 $f$가 추이적이면 $f$는 전사일까요?

---

그렇습니다. [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (2)에 의해 $f(X)$는 닫힌집합입니다. $f(X) \ne X$라면 $V = X - f(X)$는 공집합이 아닌 열린집합입니다. $X$와 $V$에 (4)를 쓰면 $f^n(X) \cap V \ne \emptyset$인 자연수 $n$이 있는데, $n \ge 1$이면 $f^n(X) \subseteq f(X)$이므로 모순입니다.
:::

:::check[불변인 열린집합]
$f$가 추이적이고 $W$가 공집합이 아닌 $f$-불변인 열린집합이면 $W$는 조밀할까요?

---

그렇습니다. $V$가 공집합이 아닌 열린집합이면 $f^n(W) \cap V \ne \emptyset$인 $n \ge 0$이 있고, $W$가 $f$-불변이므로 $f^n(W) \subseteq W$입니다. 따라서 $W \cap V \ne \emptyset$입니다.
:::
