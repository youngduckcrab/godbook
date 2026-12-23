---
title: 가분 완비 거리공간의 조밀한 궤도
title_en: Dense Orbits in Separable Complete Metric Spaces
aliases: [추이성과 조밀한 궤도, dense orbit, transitivity implies a dense orbit]
kind: theorem
field: dynamical-systems
msc: ["37B05", "37B20", "54E52"]
level: undergrad
summary: 가분인 완비 거리공간 위의 위상적으로 추이적인 연속함수에는 궤도가 조밀한 점이 있고, 그런 점 전체가 조밀하다는 것을 베어 범주 정리로 증명한다. 고립점이 없으면 추이적인 것과 조밀한 궤도가 있는 것이 같은 말이다. 이동 사상을 주기점만의 공간으로 제한하면 추이적이지만 조밀한 궤도가 없어, 완비라는 가정을 뺄 수 없다.
requires: [set, set-operations, function, image-and-preimage, finite-set, family-of-sets, recursion-theorem, absolute-value, real-order-axioms, archimedean-property, adding-or-removing-an-element, metric-space, metric-space-examples, open-ball, open-ball-is-open, open-set-in-metric-space, metric-space-is-hausdorff, topological-space, topology-examples, hausdorff-space, cluster-point-in-a-space, continuous-map, uniformly-continuous-map, dense-subset, closure-by-neighborhoods, complete-metric-space, separable-normed-space, baire-category-theorem, pairing-of-natural-numbers, lipschitz-map, iterates-of-a-map, periodic-point-of-a-map, space-of-infinite-sequences-of-letters, shift-map, topological-transitivity]
proof: full
sources:
  - ref: ruette-chaos-on-the-interval
    loc: "2.1.1소절 Definitions, Proposition 2.3 (pp.11–12)"
    checked: original
    note: "출처는 콤팩트 거리공간에서 (1)을 진술하고, 공집합이 아닌 열린집합으로 된 가산 기저 (Uₖ)를 잡아 f⁻ⁿ(Uₖ) 의 합집합들의 교집합이 조밀하다는 것으로 증명한다. 이 항목의 증명도 같은 길이며, 가산 기저 대신 조밀한 수열 하나와 짝짓기로 열린 공을 늘어놓는다. 가정은 콤팩트 대신 가분과 완비로 두었다. (2)는 출처 명제의 마지막 문장에 대응한다."
  - ref: planetmath-dynamical-systems
    loc: "topologically transitive, 37B99-TopologicallyTransitive.tex:57"
    checked: original
    note: "콤팩트 거리공간 위의 연속인 전사가 추이적인 것은 정확히 조밀한 궤도가 있을 때라고 증명 없이 적는다."
  - ref: teschl-ode-dynamical-systems
    loc: "11.3절 On the definition of chaos, 'topologically transitive' 의 정의와 그 다음 문장 (p.296), Problem 11.3 (p.298)"
    checked: original
    note: "출처는 거꾸로의 방향, 곧 앞으로 가는 조밀한 궤도가 있으면 추이적이라는 것을 말하고 증명을 Problem 11.3 으로 남긴다. (2)의 한 방향이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
거리공간에는 거리위상([[topology-examples|위상의 예]])을 준다. [[complete-metric-space|완비]], [[separable-normed-space|가분]]과 조밀한 수열, [[cluster-point-in-a-space|고립점]]은 앞에서 정한 그대로이고, 반복과 궤도는 [[iterates-of-a-map|함수의 반복과 궤도]], 추이적이라는 것은 [[topological-transitivity|위상적으로 추이적인 함수]]의 것이다.

$(X, d)$가 가분인 완비 거리공간이고 $f : X \to X$가 연속함수라 하자. 가분이므로 $X \ne \emptyset$이다. 궤도가 $X$에서 조밀한 점 $x \in X$ 전체의 집합을 $D$라 하자. 다음이 성립한다.

1. (조밀한 궤도) $f$가 추이적이면 $D$는 $X$에서 조밀하다. 특히 $D \ne \emptyset$이다. 또 $D$는 $X$의 열린집합의 어떤 수열의 교집합이다.
2. (같은 말이 되는 경우) $X$에 고립점이 없으면, $f$가 추이적인 것은 정확히 $D \ne \emptyset$일 때이다.
3. (주기점과의 차이) $X$가 무한집합이면 $D$의 모든 점의 궤도는 무한집합이다. 특히 $D$의 점은 주기점이 아니다.
4. (완비를 뺄 수 없다) $N \ge 2$인 자연수 $N$에 대하여 $P$를 [[shift-map|이동 사상]]의 주기점 전체의 집합이라 하고, $P \subseteq \{1, \dots, N\}^{\mathbb{N}}$에 부분공간 거리를 주자. $P$는 $\operatorname{shift}$-불변이고 가분이며 무한집합이고, $\operatorname{shift}|_P : P \to P$는 추이적이다. 그러나 $\operatorname{shift}|_P$에는 $P$에서 조밀한 궤도가 없다.
:::

:::english
Metric spaces carry the metric topology. Completeness, separability and dense sequences, and isolated points are as defined earlier; iterates and orbits are as in the entry on iterates and orbits of a map, and transitivity is as in the entry on topologically transitive maps.

Let $(X, d)$ be a separable complete metric space and $f : X \to X$ a continuous function. Since $X$ is separable, $X \ne \emptyset$. Let $D$ be the set of all points $x \in X$ whose orbit is dense in $X$. The following hold.

1. (Dense orbits) If $f$ is transitive, then $D$ is dense in $X$. In particular $D \ne \emptyset$. Moreover $D$ is the intersection of some sequence of open subsets of $X$.
2. (When the two are equivalent) If $X$ has no isolated point, then $f$ is transitive exactly when $D \ne \emptyset$.
3. (Contrast with periodic points) If $X$ is infinite, then every point of $D$ has an infinite orbit. In particular no point of $D$ is a periodic point.
4. (Completeness cannot be dropped) For a natural number $N \ge 2$ let $P$ be the set of all periodic points of the shift map, and give $P \subseteq \{1, \dots, N\}^{\mathbb{N}}$ the subspace metric. Then $P$ is $\operatorname{shift}$-invariant, separable and infinite, and $\operatorname{shift}|_P : P \to P$ is transitive. However, $\operatorname{shift}|_P$ has no orbit that is dense in $P$.
:::

## 직관

추이적이라는 말은 "어느 동네 $U$에서도 어느 동네 $V$로 가는 점이 있다"입니다. 그런데 $V$를 바꾸면 그 점도 바뀔 수 있습니다. 이 정리는 한 점이 모든 동네를 다 방문하게 할 수 있다고 말합니다.

동네를 하나 정해 봅시다. 언젠가 그 동네에 들르는 점들의 모임은 열려 있고, 추이적이라는 가정에 의해 어디에나 빽빽합니다. 동네를 늘어놓을 수 있을 만큼만 골라, 이를테면 조밀한 수열의 점을 중심으로 하고 반지름이 자연수의 역수인 공들만 생각하면, 이런 모임이 한 줄로 늘어섭니다. 모든 동네에 들르는 점은 이 모임들의 교집합에 있습니다. 빽빽하고 열린 모임을 끝없이 많이 겹쳐도 여전히 빽빽하다는 것이 베어 범주 정리이고, 완비라는 가정이 그 자리에서 쓰입니다. 가분이라는 가정은 동네를 한 줄로 늘어놓는 데 쓰입니다.

(4)는 완비가 아니면 무엇이 잘못되는지를 보여 줍니다. 주기점만 남긴 공간에서도 어느 낱말에서 어느 낱말로든 갈 수 있습니다. 두 낱말을 이어 붙여 되풀이하면 되기 때문입니다. 하지만 남아 있는 점은 모두 유한한 고리만 도는 점이라, 무한한 공간을 혼자서 다 돌아볼 수 없습니다. 모든 동네를 방문하는 점은 주기점들 사이의 빠진 자리에 있었고, 그 자리를 지워 버린 것입니다.

## 증명

:::idea
조밀한 수열의 점을 중심으로 하고 반지름이 $\frac1j$인 공들을 짝짓기 함수로 한 줄로 늘어놓는다. 공마다 "언젠가 그 공에 들어가는 점 전체"는 열린 조밀한 집합이고, 이 집합들의 교집합이 정확히 $D$이다. 교집합에 베어 범주 정리를 쓴다.
:::

:::hint
점 $x$의 궤도가 조밀하다는 것을, 늘어놓은 공 하나하나에 대한 조건으로 바꾸어 적어 보라.
:::

:::proof
**1의 증명.** $a : \mathbb{N} \to X$를 $X$에서 조밀한 수열이라 하고, [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 $\kappa_1$, $\kappa_2$로 자연수 $m$마다
$$
\begin{gathered}
B_m = B\!\left(a(\kappa_1(m)),\ \frac{1}{\kappa_2(m)}\right), \\
\begin{aligned}
G_m = \{x \in X : {}&f^n(x) \in B_m \text{인} \\
&\text{정수 } n \ge 0 \text{이 있다}\}
\end{aligned}
\end{gathered}
$$
으로 둔다. 자연수 $k$, $j$마다 $\kappa_1(m) = k$, $\kappa_2(m) = j$인 $m$이 있으므로, $B(a(k), 1/j)$는 모두 $B_m$ 가운데 하나이다. $a$를 하나 정한 뒤에는 $B_m$과 $G_m$이 모두 식으로 정해진다.

$D$가 $G_m$($m \in \mathbb{N}$) 전체의 교집합임을 보인다. $x \in D$이면 $x$의 궤도는 공집합이 아닌 열린집합 $B_m$과 만나므로 모든 $m$에서 $x \in G_m$이다. 거꾸로 모든 $m$에서 $x \in G_m$이라 하고 $U$를 $X$의 공집합이 아닌 열린집합이라 하자. $y \in U$와 $B(y, r) \subseteq U$인 $r > 0$을 잡고, [[archimedean-property|아르키메데스 성질]]의 (3)으로 $\frac1j < \frac r2$인 자연수 $j$를, 조밀한 수열이라는 것에서 $d(y, a(k)) < \frac1j$인 자연수 $k$를 잡는다. $z \in B(a(k), 1/j)$이면 $d(y, z) < \frac2j < r$이므로 $B(a(k), 1/j) \subseteq U$이다. 이 공은 어떤 $B_m$이고 $x \in G_m$이므로 $x$의 궤도는 $U$와 만난다. [[closure-by-neighborhoods|근방으로 본 폐포]]의 (4)에 의해 $x \in D$이다.

$f$가 추이적이 아니어도 [[topological-transitivity|위상적으로 추이적인 함수]]의 (1)에 의해 $G_m$은 열린집합이고, $f$가 추이적이면 같은 (1)에 의해 조밀하다. 따라서 추이적이면 [[baire-category-theorem|베어 범주 정리]]의 (1)에 의해 $D$는 조밀하고 공집합이 아니다.

**2의 증명.** $f$가 추이적이면 (1)에 의해 $D \ne \emptyset$이다. 거꾸로 $D \ne \emptyset$이면, 거리공간은 [[metric-space-is-hausdorff|T₁ 공간]]이고 $X$에 고립점이 없으므로 위상적으로 추이적인 함수의 (2)에 의해 $f$는 추이적이다.

**3의 증명.** $x \in D$의 궤도 $O$가 유한집합이면, $O$는 T₁ 공간의 유한 부분집합이므로 닫힌집합이고 조밀하므로 $O = X$가 되어 $X$가 유한집합이다. 주기점의 궤도는 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (2)에 의해 유한집합이다.

**4의 증명.** $x \in P$이면 같은 (2)에 의해 $\operatorname{shift}(x)$도 주기점이므로 $P$는 $\operatorname{shift}$-불변이다. $\operatorname{shift}|_P$는 [[shift-map|이동 사상]]의 (2)와 [[lipschitz-map|립시츠 사상]]의 (5)에 의해 립시츠 사상이고 연속이다. 이동 사상의 (5)에 의해 모든 자연수 $n$에 대하여 주기 $n$인 점이 있고, 서로 다른 $n$에서 얻은 점은 서로 다르므로 $P$는 무한집합이다.

$P$의 공집합이 아닌 열린집합은 길이가 $1$ 이상인 어떤 낱말 $w$에 대하여 $[w] \cap P$를 포함한다. 실제로 $p$가 그 열린집합의 점이면 $P$에서의 열린 공 $B(p, r) \cap P$([[open-ball|열린 공]]의 (7))가 그 안에 있는 $r > 0$이 있고, $\frac1n < r$인 자연수 $n$에 대하여 $w = (p_1, \dots, p_n)$으로 두면 $[w] = B(p, 1/n) \subseteq B(p, r)$이다. $P$의 두 열린집합에서 이렇게 얻은 낱말을 $w$, $v$, 그 길이를 $n$, $l$이라 하고, $w$ 뒤에 $v$를 붙인 길이 $n + l$인 낱말을 $u$라 하자. 이동 사상의 (4)에 의해 $u^{\infty}$는 주기점이고 $[w]$에 속하며, $\operatorname{shift}^n(u^{\infty})$는 $v$로 시작하고 $P$에 속한다. 따라서 $\operatorname{shift}|_P$는 추이적이다.

$P$가 가분임을 보인다. [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]]의 수열 $(c^{(i)})$에 대하여, 자연수 $m$마다 $c^{(\kappa_1(m))}$의 처음 $\kappa_2(m)$글자로 된 낱말을 되풀이한 열을 $q_m$이라 하면 $(q_m)$은 $P$의 수열이다. $x \in P$이고 $\varepsilon > 0$이면 $\frac1n < \varepsilon$인 자연수 $n$과 $d(x, c^{(i)}) < \frac1n$인 자연수 $i$가 있고, $\kappa_1(m) = i$, $\kappa_2(m) = n$인 $m$에서 $q_m$, $c^{(i)}$, $x$는 처음 $n$글자가 같으므로 $d(x, q_m) < \frac1n < \varepsilon$이다.

$P$의 모든 점은 $\operatorname{shift}|_P$의 주기점이고 그 궤도는 유한집합이다. $P$의 유한 부분집합은 $P$에서 닫힌집합이고 $P$는 무한집합이므로, 조밀한 궤도는 없다.
:::

## 예시와 반례

:::example[이동 사상의 조밀한 궤도가 많다는 것]
$N \ge 2$이면 $\{1, \dots, N\}^{\mathbb{N}}$은 가분인 완비 거리공간이고 이동 사상은 추이적입니다. [[shift-map|이동 사상]]의 (7)은 궤도가 조밀한 열 하나를 식으로 주었습니다. 이 정리의 (1)은 어떤 낱말로 시작하는 열 가운데에도 궤도가 조밀한 것이 있다고 말합니다. 직접 만들 수도 있습니다. (7)의 열 $s^*$ 앞에 원하는 낱말을 붙이면, 그 낱말의 길이만큼 옮긴 뒤로는 $s^*$의 궤도를 그대로 따라갑니다.
:::

:::counterexample[추이적이 아니면서 조밀한 궤도가 있는 유한한 공간]
이산 거리를 준 $X = \{0, 1\}$은 가분인 완비 거리공간입니다. 모든 $x$에서 $f(x) = 1$이면 $0$의 궤도는 $X$이므로 $D \ne \emptyset$이지만 $f$는 추이적이 아닙니다. (2)에서 고립점이 없다는 가정이 하는 일입니다. 이때 $D = \{0\}$은 조밀하지도 않습니다.
:::

## 확인 질문

:::check[조밀한 궤도를 갖는 점의 다음 점]
가분인 완비 거리공간 $X$가 무한집합이고 $f$가 추이적일 때, $x \in D$이면 $f(x) \in D$일까요?

---

그렇습니다. [[topological-transitivity|위상적으로 추이적인 함수]]의 (3)의 (i)에 의해 $X$에는 고립점이 없습니다. 같은 항목의 (2)에 의해 공집합이 아닌 모든 열린집합 $V$에 대하여 $f^n(x) \in V$이고 $n \ge 1$인 $n$이 있습니다. $f^n(x) = f^{n-1}(f(x))$이므로 $f(x)$의 궤도도 $V$와 만납니다.
:::

:::check[연속이 쓰인 자리]
(1)의 증명에서 $f$가 연속이라는 것은 어디에 쓰였을까요?

---

$G_m$이 열린집합이라는 대목입니다. $G_m$은 열린 공 $B_m$의 $f^n$에 의한 역상들의 합집합이고, $f$가 연속이면 $f^n$도 연속이어서 이 역상들이 열린집합입니다. 베어 범주 정리는 열린 조밀한 집합의 수열에 대한 정리이므로 이것이 필요합니다.
:::
