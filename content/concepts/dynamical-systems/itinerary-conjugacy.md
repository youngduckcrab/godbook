---
title: 여정과 이동 사상
title_en: Itineraries and the Conjugacy with the Shift Map
aliases: [여정, 여정 사상, 기호 동역학의 켤레, 늘어나는 두 조각의 사상, itinerary, itinerary map, symbolic dynamics, expanding interval map]
kind: theorem
field: dynamical-systems
msc: ["37B10", "37E05", "37B05"]
level: undergrad
summary: 서로소인 두 닫힌구간을 저마다 [0, 1] 전체로 일정한 비율 이상 늘이는 함수에서, 끝없이 두 구간 안에 머무는 점의 집합을 다룬다. 점이 차례로 어느 구간에 있는지를 적은 글자의 열이 여정이다. 여정은 이 집합 위의 함수를 두 글자의 이동 사상으로 옮기는 위상 켤레임을 증명하고, 매개수가 2 보다 큰 텐트 사상과 2 + √5 보다 큰 로지스틱 사상에 쓴다.
requires: [set, set-operations, function, image-and-preimage, injective-surjective-bijective, sequence-of-sets, recursion-theorem, mathematical-induction, interval, absolute-value, power-of-a-real-number, geometric-sequence-limit, limit-of-sequence, square-root-exists, upper-bound-and-supremum, derivative-and-monotonicity, continuous-function, inverse-of-strictly-monotone-function, intermediate-value-theorem, countably-infinite-set, metric-space-examples, metric-subspace-topology, metric-space-is-hausdorff, closed-set, open-and-closed-sets-of-reals, subspace-and-continuity, subspace-topology, continuity-agrees-with-analysis, homeomorphism, cluster-point-in-a-space, compact-space, closed-interval-is-compact, compact-subset-of-hausdorff-is-closed, connected-subsets-of-reals, continuous-image-of-compact, diameter, cantor-intersection-theorem, iterates-of-a-map, periodic-point-of-a-map, logistic-map, truncated-tent-maps, space-of-infinite-sequences-of-letters, shift-map, topological-conjugacy, devaney-chaos]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "11.4절 Cantor sets and the tent map, (11.15)–(11.19), Lemma 11.4 (pp.298–299), (11.23) (p.300), (11.26), Theorem 11.5 (p.301); 11.7절 Homoclinic orbits as source for chaos, (11.51)–(11.56), Theorem 11.21 (p.311), Theorem 11.23 (p.312)"
    checked: original
    note: "출처는 텐트 사상(μ > 2, Theorem 11.5)에서 여정이 위상동형사상임을 증명하고, 로지스틱 사상(μ > 2 + √5, Theorem 11.21)에는 같은 증명이 통한다고 적으며, 더 일반인 연속미분가능한 구간 사상(Theorem 11.23)에도 같은 증명이 적용된다고 적는다. 이 항목은 텐트 사상과 로지스틱 사상에 공통된 가정을 (가), (나)로 적어 한 번에 증명한다. Theorem 11.23 은 f(I₀), f(I₁) 이 I₀ ∪ I₁ 을 포함하기만 하면 되고 1 < α ≤ |f′| ≤ β 를 가정하며, 이 항목은 상이 [0, 1] 전체이고 두 점의 거리가 λ 배 이상 늘어난다고 가정한다. (2)의 증명은 감소하는 구간의 교집합이 한 점이라는 출처의 길을 따르고, h⁻¹ 의 연속은 두 점의 거리로 보이는 대신 콤팩트성으로 얻는다. 출처의 Λ_n 은 이 항목의 K_n 이고, 글자는 0, 1 이며 거리는 Σ|x_n − y_n|/2ⁿ 이다. (3)의 구간을 포함하지 않는다는 것은 출처(p.299)에서 길이의 합이 0 으로 간다는 것으로, 고립점이 없다는 것은 부분구간의 끝점으로 나온다. (6)에서 K_∞ 밖의 점의 궤도가 유계가 아니라고 한 것을 출처는 그런 점이 −∞ 로 간다고 적는다. (5)의 도함수의 어림은 출처의 (11.53), (11.54)이고, 출처(p.311)는 일반의 μ > 4 를 Robinson 의 책에 맡긴다."
  - ref: ruette-chaos-on-the-interval
    loc: "5.3절 Positive entropy maps are Li-Yorke chaotic, Definition 5.13 (p.113), Proposition 5.15 (p.114)"
    checked: original
    note: "출처는 서로소인 두 닫힌구간이 저마다 둘의 합집합을 덮는 구간 사상(strict horseshoe)에서, 늘어난다는 가정 없이 한쪽 방향의 켤레(semi-conjugacy)를 두 글자의 이동 사상으로 만든다. 그 함수는 가산집합 밖에서 단사이다. (1)의 구간 J_w 와 같은 성질을 갖는 닫힌구간의 족 (5.5)–(5.7)을 쓴다. 이 항목은 (나)를 가정해 위상 켤레를 얻는다."
  - ref: dionne-numerical-analysis
    loc: "부록 Logistic Map, discrete_dyn.tex:649–696; Chaos, discrete_dyn.tex:741–745, 766–769"
    checked: original
    note: "출처는 μ > 4 인 로지스틱 사상에서 n 번까지만 [0, 1] 에 머무는 점의 집합을 빼 나가 끝까지 머무는 점의 집합을 만들고, 그것이 칸토어 집합이고 그 위에서 함수가 혼돈이라고 증명 없이 적는다. 빠진 점의 궤도는 −∞ 로 간다고 적는다. (5)의 조건 μ > 2 + √5 는 출처 768행에 'repelling hyperbolic set' 이 되는 조건으로 나온다. 참고 '매개수가 4 와 2 + √5 사이인 로지스틱 사상'이 다루지 않는다고 한 범위도 출처의 진술에는 들어 있다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절 Entropy of classical dynamical systems, (12.5)–(12.7) (p.114), (12.16)–(12.21) (p.116)"
    checked: original
    note: "출처는 공간을 유한 개의 조각으로 나누고 점마다 걸음마다 든 조각의 이름을 적은 열을 대응시켜, 이동 사상과의 등식 (12.7)을 얻는다. 여정과 같은 구성이다. 기울기 2 인 텐트 사상에서는 그 대응이 분모가 2 의 거듭제곱인 점들을 빼면 전단사라고 적는다. 반례 '두 구간이 한 점에서 만나는 경우'와 같은 함수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
닫힌구간은 [[interval|구간]]의 것, 곧 $a < b$인 $[a, b]$이고, 순단조는 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 것이다. 반복, 궤도와 $f$-불변은 [[iterates-of-a-map|함수의 반복과 궤도]], 위상 켤레는 [[topological-conjugacy|위상 켤레]], 혼돈은 [[devaney-chaos|데바니의 혼돈과 초깃값에 대한 민감성]]의 것이다. $\{1, 2\}^{\mathbb{N}}$과 낱말 $w$, 집합 $[w]$는 [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]]의 것이고, $\operatorname{shift}$는 $\{1, 2\}^{\mathbb{N}}$ 위의 [[shift-map|이동 사상]]이다. $\mathbb{R}$의 부분집합에는 보통 거리의 부분공간 거리를 준다.

**가정.** $J_1$, $J_2$는 $[0, 1]$에 포함되는 서로소인 닫힌구간이고 $f : J_1 \cup J_2 \to [0, 1]$은 연속함수이며, 다음이 성립한다고 하자.

- (가) $i = 1, 2$에서 $f$를 $J_i$로 제한한 것은 순단조이고 $f(J_i) = [0, 1]$이다.
- (나) 실수 $\lambda > 1$이 있어, $x$, $y$가 같은 $J_i$의 원소이면 $|f(x) - f(y)| \ge \lambda|x - y|$이다.

**머무는 점의 집합.** $K_1 = J_1 \cup J_2$로 두고 자연수 $n$에 대하여
$$
K_{n+1} = \{x \in K_1 : f(x) \in K_n\}
$$
으로 [[recursion-theorem|재귀적으로 정한다]]. $K_\infty$는 모든 자연수 $n$에서 $x \in K_n$인 $x$ 전체의 집합이다. $x \in K_\infty$이면 모든 $n$에서 $x \in K_{n+1}$이므로 $f(x) \in K_n$이고, 따라서 $f(x) \in K_\infty$이다. $f$를 $K_\infty$로 제한한 함수를 $F : K_\infty \to K_\infty$로 쓴다.

**여정.** $x \in K_\infty$이면 모든 자연수 $n$에서 $F^{n-1}(x) \in J_1 \cup J_2$이고 $J_1 \cap J_2 = \emptyset$이다. $F^{n-1}(x) \in J_i$인 $i$를 $n$번째 글자로 하는 열을 $h(x) \in \{1, 2\}^{\mathbb{N}}$으로 쓰고 $x$의 **여정**(itinerary)이라 한다. 곧 $h(x)_n = i$인 것은 정확히 $F^{n-1}(x) \in J_i$일 때이다.

**낱말의 구간.** 길이가 $1$ 이상인 낱말 $w$에 대하여 집합 $J_w \subseteq [0, 1]$을 길이에 대한 재귀로 정한다. 길이 $1$인 낱말 $(i)$에서는 $J_{(i)} = J_i$이고, 길이가 $2$ 이상인 낱말 $w = (w_1, \dots, w_{n+1})$에서는 첫 글자를 지운 낱말 $w' = (w_2, \dots, w_{n+1})$에 대하여
$$
J_w = \{x \in J_{w_1} : f(x) \in J_{w'}\}
$$
이다.

다음이 성립한다. (1)–(3)에서 $n$은 자연수이고 $w$는 길이 $n$인 낱말이다.

1. (낱말의 구간의 모양)
   - (i) $J_w$는 닫힌구간이고 그 길이는 $\left(\frac{1}{\lambda}\right)^n$ 이하이다. 글자 $j$에 대하여 $J_{wj} \subseteq J_w$이다.
   - (ii) $v$가 $w$와 다른 길이 $n$인 낱말이면 $J_v \cap J_w = \emptyset$이다. $K_n$은 길이 $n$인 낱말 $2^n$개의 구간 $J_w$의 합집합이다. 따라서 $K_{n+1} \subseteq K_n$이다.
   - (iii) $x \in K_\infty$일 때, $x \in J_w$인 것은 정확히 $h(x) \in [w]$일 때이다.
2. (여정은 위상 켤레이다) $K_\infty$는 공집합이 아닌 콤팩트 집합이고 $F(K_\infty) = K_\infty$이다. $h : K_\infty \to \{1, 2\}^{\mathbb{N}}$은 $F$를 $\operatorname{shift}$로 옮기는 위상 켤레이다.
3. ($K_\infty$와 $F$의 성질)
   - (i) $K_\infty$에는 [[cluster-point-in-a-space|고립점]]이 없고, $K_\infty$는 비가산이다.
   - (ii) $K_\infty$는 어떤 구간도 포함하지 않는다.
   - (iii) $F$는 데바니의 뜻으로 혼돈이고, $F^n(x) = x$인 $x \in K_\infty$는 정확히 $2^n$개이다.
4. (텐트 사상) $\mu > 2$이고 $g = \operatorname{tent}_\mu : \mathbb{R} \to \mathbb{R}$가 [[truncated-tent-maps|텐트 사상]]이면,
   $$
   J_1 = \left[0, \frac1\mu\right], \quad J_2 = \left[1 - \frac1\mu, 1\right]
   $$
   과 $f = g|_{J_1 \cup J_2}$는 $\lambda = \mu$로 가정을 만족한다.
5. (로지스틱 사상) $\mu > 2 + \sqrt5$이고 $g = \operatorname{lgs}_\mu : \mathbb{R} \to \mathbb{R}$가 [[logistic-map|로지스틱 사상]]이라 하자. $r = \sqrt{1 - \frac4\mu}$로 두면
   $$
   \begin{gathered}
   J_1 = \left[0, \frac{1 - r}{2}\right], \\
   J_2 = \left[\frac{1 + r}{2}, 1\right]
   \end{gathered}
   $$
   과 $f = g|_{J_1 \cup J_2}$는 $\lambda = \mu r = \sqrt{\mu^2 - 4\mu}$로 가정을 만족한다.
6. (머무는 점) (4)와 (5)에서 $K_\infty$는 $0$ 이상인 모든 정수 $m$에서 $g^m(x) \in [0, 1]$인 실수 $x$ 전체의 집합이다. 또 $x$가 $K_\infty$의 원소가 아닌 실수이면 $g$에 의한 $x$의 궤도는 유계가 아니다.
:::

:::english
A closed interval is an interval $[a, b]$ with $a < b$, and strictly monotone functions are as in the entry on inverses of strictly monotone functions. Iterates, orbits and $f$-invariant sets are as in the entry on iterates and orbits, topological conjugacy as in the entry of that name, and chaos as in the entry on Devaney chaos. The space $\{1, 2\}^{\mathbb{N}}$, words $w$ and the sets $[w]$ are as in the entry on the space of infinite sequences of letters, and $\operatorname{shift}$ is the shift map on $\{1, 2\}^{\mathbb{N}}$. Subsets of $\mathbb{R}$ carry the subspace metric of the usual metric.

**Hypotheses.** Let $J_1$, $J_2$ be disjoint closed intervals contained in $[0, 1]$, and let $f : J_1 \cup J_2 \to [0, 1]$ be a continuous function such that the following hold.

- (a) For $i = 1, 2$ the restriction of $f$ to $J_i$ is strictly monotone and $f(J_i) = [0, 1]$.
- (b) There is a real $\lambda > 1$ such that $|f(x) - f(y)| \ge \lambda|x - y|$ whenever $x$, $y$ lie in the same $J_i$.

**The set of points that stay.** Put $K_1 = J_1 \cup J_2$ and define recursively, for natural numbers $n$,
$$
K_{n+1} = \{x \in K_1 : f(x) \in K_n\}.
$$
Let $K_\infty$ be the set of all $x$ with $x \in K_n$ for every natural number $n$. If $x \in K_\infty$, then $x \in K_{n+1}$, hence $f(x) \in K_n$, for every $n$, so $f(x) \in K_\infty$. We write $F : K_\infty \to K_\infty$ for the restriction of $f$ to $K_\infty$.

**Itineraries.** If $x \in K_\infty$, then $F^{n-1}(x) \in J_1 \cup J_2$ for every natural number $n$, and $J_1 \cap J_2 = \emptyset$. The sequence $h(x) \in \{1, 2\}^{\mathbb{N}}$ whose $n$th letter is the $i$ with $F^{n-1}(x) \in J_i$ is called the **itinerary** of $x$. That is, $h(x)_n = i$ exactly when $F^{n-1}(x) \in J_i$.

**The intervals of words.** For words $w$ of length at least $1$ define sets $J_w \subseteq [0, 1]$ by recursion on the length. For the word $(i)$ of length $1$ put $J_{(i)} = J_i$, and for a word $w = (w_1, \dots, w_{n+1})$ of length at least $2$, with $w' = (w_2, \dots, w_{n+1})$ the word obtained by deleting its first letter, put
$$
J_w = \{x \in J_{w_1} : f(x) \in J_{w'}\}.
$$

The following hold. In (1)–(3), $n$ is a natural number and $w$ is a word of length $n$.

1. (Shape of the intervals of words)
   - (i) $J_w$ is a closed interval of length at most $\left(\frac{1}{\lambda}\right)^n$. For a letter $j$ we have $J_{wj} \subseteq J_w$.
   - (ii) If $v$ is a word of length $n$ different from $w$, then $J_v \cap J_w = \emptyset$. The set $K_n$ is the union of the $2^n$ intervals $J_w$ over the words $w$ of length $n$. Hence $K_{n+1} \subseteq K_n$.
   - (iii) For $x \in K_\infty$ we have $x \in J_w$ exactly when $h(x) \in [w]$.
2. (The itinerary is a topological conjugacy) $K_\infty$ is a nonempty compact set and $F(K_\infty) = K_\infty$. The function $h : K_\infty \to \{1, 2\}^{\mathbb{N}}$ is a topological conjugacy carrying $F$ to $\operatorname{shift}$.
3. (Properties of $K_\infty$ and $F$)
   - (i) $K_\infty$ has no isolated points and is uncountable.
   - (ii) $K_\infty$ contains no interval.
   - (iii) $F$ is chaotic in the sense of Devaney, and there are exactly $2^n$ points $x \in K_\infty$ with $F^n(x) = x$.
4. (Tent maps) If $\mu > 2$ and $g = \operatorname{tent}_\mu : \mathbb{R} \to \mathbb{R}$ is the tent map, then
   $$
   J_1 = \left[0, \frac1\mu\right], \quad J_2 = \left[1 - \frac1\mu, 1\right]
   $$
   and $f = g|_{J_1 \cup J_2}$ satisfy the hypotheses with $\lambda = \mu$.
5. (Logistic maps) Let $\mu > 2 + \sqrt5$ and let $g = \operatorname{lgs}_\mu : \mathbb{R} \to \mathbb{R}$ be the logistic map. With $r = \sqrt{1 - \frac4\mu}$,
   $$
   \begin{gathered}
   J_1 = \left[0, \frac{1 - r}{2}\right], \\
   J_2 = \left[\frac{1 + r}{2}, 1\right]
   \end{gathered}
   $$
   and $f = g|_{J_1 \cup J_2}$ satisfy the hypotheses with $\lambda = \mu r = \sqrt{\mu^2 - 4\mu}$.
6. (The points that stay) In (4) and (5), $K_\infty$ is the set of all real $x$ with $g^m(x) \in [0, 1]$ for every integer $m \ge 0$. If a real number $x$ is not in $K_\infty$, then the orbit of $x$ under $g$ is not bounded.
:::

## 직관

방이 둘뿐인 집을 생각합니다. 점은 한 걸음마다 $f$가 시키는 대로 자리를 옮기고, 우리는 그 점이 지금 어느 방에 있는지만 적습니다. 첫째 방이면 $1$, 둘째 방이면 $2$입니다. 이렇게 적은 끝없는 기록이 여정입니다. 정확한 자리는 버리고 방 번호만 남겼으니 많은 것을 잃었을 것 같습니다. 이 정리는 아무것도 잃지 않았다고 말합니다. 기록 전체를 알면 출발점을 정확히 되찾을 수 있습니다.

까닭은 늘어남에 있습니다. 같은 방에 있는 두 점의 거리는 한 걸음마다 $\lambda$배 이상으로 벌어집니다. 처음 $n$개의 기록이 같은 두 점은 $n$걸음 동안 줄곧 같은 방에 있었으므로 거리가 $\lambda^n$배 이상 벌어졌는데, 그래도 $1$을 넘을 수는 없습니다. 그러니 처음 거리는 $\left(\frac{1}{\lambda}\right)^n$ 이하였습니다. 기록이 끝까지 같으면 거리는 $0$입니다.

거꾸로 어떤 기록을 내밀어도 그대로 걷는 점이 있습니다. 두 방이 저마다 $[0, 1]$ 전체로 펼쳐지기 때문입니다. "첫째 방에 있다가 둘째 방으로 가는 점"의 자리는 첫째 방 안의 작은 닫힌구간이고, 조건을 하나 더할 때마다 그 안에서 더 작은 닫힌구간이 남습니다. 끝없이 줄어드는 닫힌구간들은 한 점을 남깁니다.

한 걸음을 걷는다는 것은 기록에서는 첫 글자를 지우는 것입니다. 그래서 여정이라는 눈금으로 보면 $F$는 이동 사상이 됩니다. 이동 사상에서 이미 아는 것, 곧 주기점의 개수와 혼돈이 모두 $F$로 넘어옵니다. 두 방이 떨어져 있다는 조건은 방 번호가 조금 움직인다고 갑자기 바뀌지 않게 해 줍니다. 여정의 연속이 여기서 나옵니다.

머무는 점은 드뭅니다. $\mu > 2$인 텐트 사상에서 두 방 사이의 점은 한 걸음에 $1$을 넘어가고, 그 뒤로는 음수 쪽으로 끝없이 달아납니다. 남은 두 방에서도 가운데가 빠지고, 남은 네 토막에서도 가운데가 빠집니다. 끝까지 남는 것이 $K_\infty$입니다. 구간은 하나도 남지 않지만 점은 셀 수 없이 많이 남고, 어느 점도 외따로 있지 않습니다.

## 증명

:::idea
$f$를 $J_i$로 제한한 것의 역함수로 $J_w$를 뒤에서부터 만들면 닫힌구간이고 길이가 줄어든다. 무한 열 $s$의 처음 $n$글자의 구간들은 감소열이고 교집합이 한 점이므로 $h$는 전단사이다. $h$의 연속은 $J_1$과 $J_2$가 서로소인 닫힌집합이라는 것에서, $h^{-1}$의 연속은 $K_\infty$의 콤팩트성에서 나온다.
:::

:::hint
길이 $n + 1$인 낱말 $w$에 대하여 $f$는 $J_w$를 $J_{w'}$으로 어떻게 보내는가? 순단조인 연속함수의 역함수는 닫힌구간을 닫힌구간으로 보낸다.
:::

:::hint
$K_\infty$가 $x < y$인 두 점 사이를 모두 포함한다고 하자. $x$와 $y$가 다른 $J_i$에 있을 수 있는가? 같은 $J_i$에 있다면 $f(x)$와 $f(y)$ 사이는 어떻게 되는가?
:::

:::hint
로지스틱 사상에서는 $g(x) - g(y) = \mu(x - y)(1 - x - y)$를 쓴다.
:::

:::proof
"글자열 ($k$)"는 [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]]의 번호이다.

**1의 증명.** (i) $i = 1, 2$에서 $f$를 $J_i$로 제한한 것은 (가)에 의해 $J_i$에서 $[0, 1]$로의 순단조인 연속 전단사이다. 그 역함수를 $g_i : [0, 1] \to J_i$라 하면, [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (2)와 (3)에 의해 $g_i$는 순단조이고 연속이며, (나)에 의해 $|g_i(a) - g_i(b)| \le \frac1\lambda|a - b|$이다. $[a, b] \subseteq [0, 1]$이 닫힌구간이면, $g_i$의 단조성과 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $g_i([a, b])$는 $g_i(a)$와 $g_i(b)$를 두 끝점으로 하는 닫힌구간이고 그 길이는 $\frac1\lambda(b - a)$ 이하이다.

$n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $J_{(i)} = J_i = g_i([0, 1])$이므로 $n = 1$에서 성립한다. 길이 $n + 1$인 낱말 $w$에 대하여 $J_w = g_{w_1}(J_{w'})$이고, 가정에 의해 $J_{w'}$은 길이가 $\left(\frac1\lambda\right)^n$ 이하인 닫힌구간이므로 $J_w$는 길이가 $\left(\frac1\lambda\right)^{n+1}$ 이하인 닫힌구간이다. 포함 관계도 귀납법으로 얻는다. $J_{(i,j)} \subseteq J_i$이고, 길이 $n + 1$인 $w$에 대하여 가정에 의해 $J_{w'j} \subseteq J_{w'}$이므로 $J_{wj} = g_{w_1}(J_{w'j}) \subseteq g_{w_1}(J_{w'}) = J_w$이다.

(ii) 서로소라는 것을 $n$에 대한 귀납법으로 보인다. $n = 1$이면 $J_1 \cap J_2 = \emptyset$이다. $v \ne w$가 길이 $n + 1$인 낱말이고 $x \in J_v \cap J_w$라 하자. $x \in J_{v_1} \cap J_{w_1}$이므로 $v_1 = w_1$이고, 따라서 $v' \ne w'$인데 $f(x) \in J_{v'} \cap J_{w'}$이므로 가정과 모순이다. 합집합도 귀납법으로 보인다. $K_1 = J_1 \cup J_2$이고, $x \in K_{n+1}$인 것은 정확히 $x \in J_i$인 글자 $i$와 $f(x) \in J_u$인 길이 $n$의 낱말 $u$가 있을 때, 곧 첫 글자가 $i$이고 나머지가 $u$인 낱말 $w$에 대하여 $x \in J_w$일 때이다. (i)의 포함 관계에 의해 $K_{n+1} \subseteq K_n$이다.

(iii) $n$에 대한 귀납법으로, $x \in J_w$인 것이 정확히 $1 \le k \le n$인 모든 $k$에서 $F^{k-1}(x) \in J_{w_k}$일 때임을 보인다. $n = 1$이면 분명하다. $w$의 길이가 $n + 1$이면 $x \in J_w$는 $x \in J_{w_1}$이고 $F(x) \in J_{w'}$이라는 것이고, 가정에 의해 뒤의 것은 $1 \le k \le n$인 모든 $k$에서 $F^{k-1}(F(x)) = F^k(x) \in J_{w_{k+1}}$이라는 것이다. 여정의 정의에 의해 이것은 $h(x) \in [w]$와 같다.

**2의 증명.** *콤팩트.* 닫힌구간은 [[closed-interval-is-compact|콤팩트이고]] $K_n$은 닫힌구간 $2^n$개의 합집합이므로 [[compact-space|콤팩트 공간]]의 (6)에 의해 $\mathbb{R}$의 콤팩트 집합이다. $K_\infty$는 모든 $K_n$의 교집합이므로 [[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (3)의 (ii)에 의해 콤팩트이다.

*전단사.* $s \in \{1, 2\}^{\mathbb{N}}$이라 하고 $L_n = J_{(s_1, \dots, s_n)}$으로 두자. (1)의 (i)에 의해 $(L_n)$은 공집합이 아닌 콤팩트 집합들의 감소열이고, 지름은 $\left(\frac1\lambda\right)^n$ 이하이다. $0 < \frac1\lambda < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 지름은 $0$으로 수렴한다. [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (4)에 의해 모든 $L_n$에 드는 점 $p$가 정확히 하나 있다. (1)의 (ii)에 의해 모든 $n$에서 $p \in L_n \subseteq K_n$이므로 $p \in K_\infty$이고, (1)의 (iii)에 의해 모든 $n$에서 $h(p) \in [(s_1, \dots, s_n)]$이므로 $h(p) = s$이다. 거꾸로 $x \in K_\infty$이고 $h(x) = s$이면 (1)의 (iii)에 의해 모든 $n$에서 $x \in L_n$이므로 $x = p$이다. 따라서 $h$는 전단사이고, 특히 $K_\infty \ne \emptyset$이다.

*켤레의 등식.* $x \in K_\infty$와 자연수 $n$에 대하여 $h(F(x))_n = i$인 것은 정확히 $F^{n-1}(F(x)) = F^n(x) \in J_i$일 때, 곧 $h(x)_{n+1} = i$일 때이다. 따라서 $h \circ F = \operatorname{shift} \circ h$이다. $\operatorname{shift}$는 [[shift-map|이동 사상]]의 (3)에 의해 전사이고 $F = h^{-1} \circ \operatorname{shift} \circ h$이므로 $F$도 전사이다. 곧 $F(K_\infty) = K_\infty$이다.

*위상동형.* $F$는 연속함수를 제한하고 공역을 줄인 것이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)와 (3)에 의해 연속이고, [[iterates-of-a-map|함수의 반복과 궤도]]의 (3)에 의해 모든 $F^m$이 연속이다. $J_1$과 $J_2$는 $\mathbb{R}$에서 닫힌집합이고 $K_\infty$는 서로소인 $J_1 \cap K_\infty$와 $J_2 \cap K_\infty$의 합집합이므로, 두 집합은 $K_\infty$에서 닫힌집합이고 서로의 여집합이어서 $K_\infty$에서 열린집합이다. 따라서 모든 자연수 $k$와 글자 $j$에서 $\{x \in K_\infty : h(x)_k = j\}$, 곧 $J_j \cap K_\infty$의 $F^{k-1}$에 의한 역상은 $K_\infty$에서 열린집합이고, 글자열 (4)에 의해 $h$는 연속이다. $K_\infty$는 콤팩트이고 거리공간 $\{1, 2\}^{\mathbb{N}}$은 [[metric-space-is-hausdorff|하우스도르프 공간]]이므로, [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (3)의 (i)에 의해 연속인 전단사 $h$는 위상동형사상이다.

**3의 증명.** (i) $x$가 $K_\infty$의 고립점이면 $\{x\} = U \cap K_\infty$인 $\mathbb{R}$의 열린집합 $U$가 있으므로 $\{x\}$는 $K_\infty$에서 열린집합이고, [[homeomorphism|위상동형사상]]의 (2)의 (i)에 의해 $\{h(x)\}$는 $\{1, 2\}^{\mathbb{N}}$에서 열린집합이다. 이것은 $\{1, 2\}^{\mathbb{N}}$에 고립점이 없다는 글자열 (7)과 모순이다. $\{1, 2\}^{\mathbb{N}}$은 글자열 (7)에 의해 [[countably-infinite-set|비가산]]이다. $h$는 전단사이므로 $K_\infty$도 무한집합이고, $\mathbb{N}$에서 $K_\infty$로의 전단사가 있으면 $h$와 합성해 $\mathbb{N}$에서 $\{1, 2\}^{\mathbb{N}}$으로의 전단사가 생기므로 모순이다. 따라서 $K_\infty$는 비가산이다.

(ii) $K_\infty$가 구간을 포함한다고 하면 $x < y$이고 $[x, y] \subseteq K_\infty$인 $x$, $y$가 있다. 일반으로 $u < v$이고 $[u, v] \subseteq K_\infty$라 하자. $u$와 $v$가 서로 다른 $J_i$에 있다면, 왼쪽에 있는 구간의 오른쪽 끝점과 오른쪽에 있는 구간의 왼쪽 끝점의 한가운데 점은 $u$와 $v$ 사이에 있으면서 $J_1 \cup J_2$의 원소가 아니므로 모순이다. 따라서 $u$, $v$는 같은 $J_i$의 원소이고, $[u, v] \subseteq J_i$이다. $f$는 $J_i$에서 순단조인 연속함수이므로 $f([u, v])$는 $f(u)$와 $f(v)$를 두 끝점으로 하는 닫힌구간이고, $F(K_\infty) \subseteq K_\infty$이므로 $K_\infty$에 포함된다. 이것을 $[x, y]$에서 시작해 되풀이하면, $0$ 이상인 모든 정수 $m$에서 $F^m(x)$와 $F^m(y)$를 두 끝점으로 하는 닫힌구간이 $K_\infty$에 포함되고, 두 점은 같은 $J_i$의 원소이다. 곧 $h(x) = h(y)$이고, $h$가 단사이므로 $x = y$이다. 이것은 $x < y$와 모순이다.

(iii) 이동 사상은 [[devaney-chaos|데바니의 혼돈과 초깃값에 대한 민감성]]의 (6)에 의해 혼돈이고, 그 항목의 (2)에 의해 혼돈은 위상 켤레로 옮겨진다. [[topological-conjugacy|위상 켤레]]의 (1)에 의해 $h \circ F^n = \operatorname{shift}^n \circ h$이고 $h$는 전단사이므로, $F^n(x) = x$인 $x$의 개수는 $\operatorname{shift}^n(s) = s$인 $s$의 개수와 같고, 이동 사상의 (4)에 의해 $2^n$이다.

**4의 증명.** $\frac1\mu < \frac12$이므로 $J_1$과 $J_2$는 서로소이고 $[0, 1]$에 포함된다. [[truncated-tent-maps|텐트 사상]]의 진술에 의해 $J_1$에서 $g(x) = \mu x$, $J_2$에서 $g(x) = \mu(1 - x)$이다. 두 식은 일차식이고 $g(0) = 0$, $g\left(\frac1\mu\right) = 1$, $g\left(1 - \frac1\mu\right) = 1$, $g(1) = 0$이므로 (가)가 성립하고, 같은 $J_i$의 $x$, $y$에서 $|g(x) - g(y)| = \mu|x - y|$이므로 (나)가 $\lambda = \mu$로 성립한다.

**5의 증명.** $\mu > 4$이므로 $0 < r < 1$이고, $J_1$과 $J_2$는 $[0, 1]$에 포함되는 서로소인 닫힌구간이다. [[logistic-map|로지스틱 사상]]의 (1)에 의해 $g$는 연속이고 $J_1$에서 순증가, $J_2$에서 순감소하며, $g(x) = \frac\mu4 - \mu\left(x - \frac12\right)^2$이므로
$$
\begin{aligned}
g\left(\frac{1 \pm r}{2}\right) &= \frac\mu4(1 - r^2) \\
&= \frac\mu4 \cdot \frac4\mu = 1
\end{aligned}
$$
이다. $g(0) = g(1) = 0$이므로 사잇값 정리에 의해 (가)가 성립한다. 모든 실수 $x$, $y$에서
$$
g(x) - g(y) = \mu(x - y)(1 - x - y)
$$
이다. $x, y \in J_1$이면 $1 - x - y \ge r$이고, $x, y \in J_2$이면 $x + y - 1 \ge r$이므로 두 경우 모두 $|g(x) - g(y)| \ge \mu r|x - y|$이다. $(\mu r)^2 = \mu^2 - 4\mu = (\mu - 2)^2 - 4$이고 $\mu - 2 > \sqrt5$이므로 $(\mu r)^2 > 1$, 곧 $\mu r > 1$이다. 따라서 (나)가 $\lambda = \mu r$로 성립한다.

**6의 증명.** 먼저
$$
\{x \in [0, 1] : g(x) \in [0, 1]\} = J_1 \cup J_2
$$
임을 보인다. $J_1 \cup J_2$가 왼쪽에 포함되는 것은 (가)이다. $x \in [0, 1]$이 $J_1 \cup J_2$의 원소가 아니면 $x$는 두 구간 사이에 있다. 텐트 사상이면 $\frac1\mu < x < 1 - \frac1\mu$이므로 $\mu x > 1$이고 $\mu(1 - x) > 1$이며, $g(x)$는 둘 가운데 하나이다. 로지스틱 사상이면 $\left|x - \frac12\right| < \frac r2$이므로 $g(x) > \frac\mu4(1 - r^2) = 1$이다. 두 경우 모두 $g(x) > 1$이다.

자연수 $n$에 대하여 $K_n$은 $0 \le m \le n$인 모든 정수 $m$에서 $g^m(x) \in [0, 1]$인 실수 $x$ 전체의 집합임을 귀납법으로 보인다. $n = 1$은 위의 등식이다. $n$에서 성립하면, $x \in K_{n+1}$인 것은 정확히 $x \in K_1$이고 $0 \le m \le n$인 모든 $m$에서 $g^m(g(x)) = g^{m+1}(x) \in [0, 1]$일 때이므로 $n + 1$에서도 성립한다. 따라서 $K_\infty$는 진술과 같다.

$x \notin K_\infty$이면 $g^m(x) \notin [0, 1]$인 정수 $m \ge 0$이 있다. $y < 0$이면 텐트 사상에서는 $g(y) = \mu y$이고 로지스틱 사상에서는 $g(y) = \mu y(1 - y) < \mu y$이므로 $g(y) \le \mu y < 0$이다. $y > 1$이면 텐트 사상에서는 $g(y) = \mu(1 - y) < 0$이고 로지스틱 사상에서도 $g(y) = \mu y(1 - y) < 0$이다. 그러므로 $z = g^m(x)$이거나 $z = g^{m+1}(x)$로 두어 $z < 0$이 되게 할 수 있고, 귀납법으로 모든 자연수 $n$에서 $g^n(z) \le \mu^n z$이다. $\mu > 1$이므로 등비수열의 극한의 (3)에 의해 $(\mu^n)$은 유계가 아니고, 따라서 $x$의 궤도는 유계가 아니다.
:::

## 예시와 반례

:::example[기울기가 4인 텐트 사상의 네 구간]
$\operatorname{tent}_4$에서 $J_1 = [0, \frac14]$, $J_2 = [\frac34, 1]$이고 길이 $2$인 낱말의 구간은
$$
\begin{gathered}
J_{(1,1)} = \left[0, \tfrac{1}{16}\right], \quad J_{(1,2)} = \left[\tfrac{3}{16}, \tfrac14\right], \\
J_{(2,2)} = \left[\tfrac34, \tfrac{13}{16}\right], \quad J_{(2,1)} = \left[\tfrac{15}{16}, 1\right]
\end{gathered}
$$
입니다. 왼쪽에서 오른쪽으로 늘어놓으면 낱말의 차례가 $(1,1), (1,2), (2,2), (2,1)$이 되어 사전 순서가 아닙니다. $J_2$에서 $f$가 순감소라 뒤집히기 때문입니다.
:::

:::example[여정에서 점을 되찾기]
$\operatorname{tent}_4$에서 여정이 $1, 2, 1, 2, \dots$인 점 $x$를 찾아봅니다. 이 열은 $\operatorname{shift}^2(s) = s$를 만족하므로 $F^2(x) = x$입니다. $y = F(x)$로 두면 $x \in J_1$이므로 $y = 4x$이고, $y \in J_2$이므로 $x = 4(1 - y)$입니다. 풀면 $x = \frac{4}{17}$, $y = \frac{16}{17}$입니다. 정말로 $\frac{4}{17} \le \frac14$이고 $\frac{16}{17} \ge \frac34$입니다. 여정이 모두 $2$인 점은 $x = 4(1 - x)$에서 $\frac45$입니다.
:::

:::counterexample[두 구간이 한 점에서 만나는 경우]
$\operatorname{tent}_2$에서 $J_1 = [0, \frac12]$, $J_2 = [\frac12, 1]$로 두면 (가)가 성립하고 (나)도 $\lambda = 2$로 성립하지만 두 구간은 서로소가 아닙니다. 이때 모든 점이 머물러 $K_\infty = [0, 1]$이고, $\frac12$은 두 구간에 모두 들어 첫 글자를 정할 수 없습니다. 어느 쪽으로 정하든 $h$는 연속이 될 수 없습니다. 연속이면 첫 글자가 $1$인 점의 집합과 $2$인 점의 집합이 $[0, 1]$을 공집합이 아닌 두 열린집합으로 나누는데, $[0, 1]$은 [[connected-subsets-of-reals|연결집합]]입니다.
:::

:::counterexample[늘어나지 않는 조각이 있는 함수]
$J_1 = [0, \frac13]$, $J_2 = [\frac23, 1]$이라 하고, $J_2$에서 $f(x) = 3x - 2$, $J_1$에서 $x \le \frac16$이면 $f(x) = x$, $x \ge \frac16$이면 $f(x) = 5x - \frac23$으로 정합니다. $f$는 연속이고 (가)를 만족하지만, $[0, \frac16]$의 두 점 사이의 거리는 늘어나지 않으므로 (나)가 깨집니다. $[0, \frac16]$의 점은 모두 고정점이라 $K_\infty$는 구간을 포함하고, 이 점들의 여정은 모두 $1, 1, 1, \dots$이어서 $h$는 단사가 아닙니다.
:::

:::remark[매개수가 4 와 2 + √5 사이인 로지스틱 사상]
$4 < \mu \le 2 + \sqrt5$이면 (5)의 두 구간과 $f$는 그대로 정해지고 (가)도 성립합니다. 하지만 $J_1$의 오른쪽 끝점 가까이에서 거리가 늘어나는 비율이 $\mu r$에 얼마든지 가까워지고 $\mu r \le 1$이므로 (나)를 만족하는 $\lambda > 1$이 없습니다. 그래서 이 항목의 증명은 이 경우에 쓸 수 없습니다. 결론이 거짓이라는 뜻은 아닙니다. 이 항목은 이 범위의 $\mu$를 다루지 않습니다.
:::

## 확인 질문

:::check[1/μ 의 여정]
$\mu > 2$일 때 $\operatorname{tent}_\mu$에 대한 $\frac1\mu$과 $1 - \frac1\mu$의 여정은 무엇일까요?

---

$\frac1\mu \in J_1$이고 $f\left(\frac1\mu\right) = 1 \in J_2$, $f(1) = 0 \in J_1$이며 $0$은 고정점입니다. 따라서 $\frac1\mu$의 여정은 $1, 2, 1, 1, 1, \dots$입니다. $1 - \frac1\mu \in J_2$도 한 걸음에 $1$로 가므로 여정은 $2, 2, 1, 1, 1, \dots$입니다. 두 점은 첫 글자만 다릅니다.
:::

:::check[주기 5인 점의 개수]
$F$의 주기 $5$인 점과 주기 $5$인 주기 궤도는 몇 개일까요?

---

$F^5(x) = x$인 점은 (3)의 (iii)에 의해 $32$개입니다. 이런 점의 가장 작은 주기는 $5$의 약수인 $1$이나 $5$이고, 고정점은 $2$개이므로 주기 $5$인 점은 $30$개입니다. 한 궤도에 $5$개씩 있으므로 주기 $5$인 주기 궤도는 $6$개입니다.
:::
