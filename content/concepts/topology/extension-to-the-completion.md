---
title: 완비화로의 연장과 유일성
title_en: Extension to the Completion and Uniqueness
aliases: [완비화의 유일성, 립시츠 사상의 연장, 연속인 연장, extension by continuity, uniqueness of the completion]
kind: theorem
field: topology
msc: ["54E50", "54C20"]
level: undergrad
summary: 자연수로 늘어놓을 수 있는 거리공간에서 완비 거리공간으로 가는 립시츠 사상은 완비화 위의 연속 사상으로 꼭 한 가지로 넓혀지고, 립시츠 상수와 거리의 보존이 그대로 옮겨진다. 그래서 그런 공간의 두 완비화 사이에는 원래 공간의 점을 맞추는 거리를 보존하는 전단사가 꼭 하나 있다. 점마다 가장 작은 번호를 써서 수열을 정하므로 고르는 곳이 없다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, recursion-theorem, well-ordering-principle, countably-infinite-set, rationals-are-countable, order-properties-of-reals, absolute-value, archimedean-property, square-root-exists, rationals-are-dense, metric-space, metric-space-examples, topology-examples, continuous-map, composition-of-continuous-maps, continuity-in-metric-spaces, sequence-in-a-space, convergence-in-metric-spaces, continuity-preserves-convergence, metric-space-is-hausdorff, limit-unique-in-hausdorff, cauchy-sequence-in-metric-space, complete-metric-space, uniformly-continuous-map, uniformly-continuous-preserves-cauchy, lipschitz-map, metric-completion]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "14.2절 Completeness, Theorem 14.2.3 과 그 증명 (p.147–148)"
    checked: original
    note: "출처는 절댓값을 갖는 체의 완비화가 'unique up to a unique isomorphism fixing K' 라고 진술한다. 증명은 K 의 원소를 움직이지 않는 연속인 자기동형이 항등함수뿐이라는 것을, K 가 조밀하므로 'we can choose the a_n above to be an element of K' 라 하며 K 의 원소를 자연수 n 마다 하나씩 잡아 보인다. 이 항목의 (1)은 같은 사실을 거리공간의 두 연속 사상에 대하여 수열 없이 보인다. 두 완비화 사이의 동형이 있다는 것은 출처의 증명이 따로 논하지 않는다. (3)과 (4)는 그것까지 다룬다."
  - ref: mathlib4-p-adic-numbers
    loc: "LipschitzWith.completion_extension, Topology/MetricSpace/Completion.lean:186–190; Isometry.completion_extension, 같은 파일:196–200"
    checked: original
    note: "완비 거리공간으로 가는 K-립시츠 사상의 연장이 K-립시츠라는 것과, 거리를 보존하는 사상의 연장이 거리를 보존한다는 것이다. 출처에는 정의역에 대한 가산 조건이 없다. 이 항목은 자연수에서 오는 전사가 있는 공간으로 좁혀, 점마다 가장 작은 번호로 수열을 정한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
완비화와 거리를 보존하는 사상은 [[metric-completion|거리공간의 완비화]]의 것이다. 거리공간에는 늘 거리위상([[topology-examples]])을 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]], 수열과 수렴은 [[sequence-in-a-space|위상공간의 수열과 수렴]]의 것이다. 완비는 [[complete-metric-space|완비 거리공간]], $L$-립시츠는 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 것이고($0 \le L$을 포함한다), 가산집합은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $(X, d_X)$는 거리공간이고 $(Y, e)$는 $X$의 완비화이며 $(Z, d_Z)$는 거리공간이다.

1. (연속인 연장은 많아야 하나) $F, G : Y \to Z$가 연속이고 $F \circ e = G \circ e$이면 $F = G$이다. 여기서 $X$에는 다른 조건이 없고 $Z$가 완비일 필요도 없다.

(2)–(5)에서는 $\mathbb{N}$에서 $X$로의 전사 $s : \mathbb{N} \to X$가 주어져 있다고 하자. 이때 $X \ne \emptyset$이다.

2. (점마다 정해지는 수열) $y \in Y$이고 $n$이 자연수이면 $d_Y(e(s(k)), y) < \dfrac{1}{n}$인 자연수 $k$가 있다. 그 가운데 가장 작은 것을 $k_y(n)$이라 하고 $x_n = s(k_y(n))$으로 두면, $(x_n)$은 $y$와 $s$로 정해지는 $X$의 수열이고 모든 자연수 $n$에서
   $$
   d_Y(e(x_n), y) < \frac{1}{n}
   $$
   이다. 따라서 $(e(x_n))$은 $y$로 수렴하고 $(x_n)$은 $X$의 코시 수열이다.
3. (연장) $Z$가 완비이고 $f : X \to Z$가 $L$-립시츠라 하자. $F \circ e = f$인 연속 사상 $F : Y \to Z$가 정확히 하나 있다. 이 $F$에 대하여 다음이 성립한다.
   - (i) $F$는 $L$-립시츠이다.
   - (ii) $f$가 거리를 보존하면 $F$도 거리를 보존한다.
   - (iii) $y \in Y$이고 $(w_n)$이 $(e(w_n))$이 $y$로 수렴하는 $X$의 수열이면 $(f(w_n))$은 $F(y)$로 수렴한다.
4. (완비화의 유일성) $(Y', e')$도 $X$의 완비화라 하자. $F \circ e = e'$인 연속 사상 $F : Y \to Y'$이 정확히 하나 있고, 이 $F$는 거리를 보존하는 전단사이다.
5. (이미 완비인 공간) $X$가 완비이면 $e : X \to Y$는 거리를 보존하는 전단사이다.
6. (가산인 공간) $X$가 가산집합이면 $X = \emptyset$이거나 $\mathbb{N}$에서 $X$로의 전사가 있고, 어느 경우에나 (3), (4), (5)가 성립한다. 특히 $\mathbb{Q}$에 어떤 거리를 주어도 그렇다.
:::

:::english
Completions and distance-preserving maps are as in the entry on completions of metric spaces. Metric spaces always carry their metric topology; continuity, sequences and convergence are those of the corresponding entries on topological spaces. Completeness is as in the entry on complete metric spaces, $L$-Lipschitz maps are as in the entry on Lipschitz maps (which includes $0 \le L$), and countable sets are as in the entry on countably infinite sets. Below, $(X, d_X)$ is a metric space, $(Y, e)$ is a completion of $X$, and $(Z, d_Z)$ is a metric space.

1. (At most one continuous extension) If $F, G : Y \to Z$ are continuous and $F \circ e = G \circ e$, then $F = G$. Here nothing further is assumed about $X$, and $Z$ need not be complete.

In (2)–(5), assume that a surjection $s : \mathbb{N} \to X$ is given. Then $X \ne \emptyset$.

2. (A sequence determined by each point) If $y \in Y$ and $n$ is a natural number, there is a natural number $k$ with $d_Y(e(s(k)), y) < \dfrac{1}{n}$. Let $k_y(n)$ be the least such number and put $x_n = s(k_y(n))$. Then $(x_n)$ is a sequence in $X$ determined by $y$ and $s$, and for every natural number $n$
   $$
   d_Y(e(x_n), y) < \frac{1}{n}.
   $$
   Hence $(e(x_n))$ converges to $y$ and $(x_n)$ is a Cauchy sequence in $X$.
3. (Extension) Let $Z$ be complete and let $f : X \to Z$ be $L$-Lipschitz. There is exactly one continuous map $F : Y \to Z$ with $F \circ e = f$. For this $F$ the following hold.
   - (i) $F$ is $L$-Lipschitz.
   - (ii) If $f$ is distance-preserving, so is $F$.
   - (iii) If $y \in Y$ and $(w_n)$ is a sequence in $X$ such that $(e(w_n))$ converges to $y$, then $(f(w_n))$ converges to $F(y)$.
4. (Uniqueness of the completion) Let $(Y', e')$ also be a completion of $X$. There is exactly one continuous map $F : Y \to Y'$ with $F \circ e = e'$, and this $F$ is a distance-preserving bijection.
5. (Spaces that are already complete) If $X$ is complete, then $e : X \to Y$ is a distance-preserving bijection.
6. (Countable spaces) If $X$ is a countable set, then $X = \emptyset$ or there is a surjection from $\mathbb{N}$ to $X$, and in either case (3), (4) and (5) hold. In particular this is so for $\mathbb{Q}$ with any metric.
:::

## 직관

지도에 도시 몇 곳의 기온만 적혀 있다고 해 봅시다. 가까운 두 곳의 기온이 거리에 비해 크게 다르지 않다는 것을 알면, 적혀 있지 않은 곳의 기온도 그 둘레의 값에서 읽어 낼 수 있습니다. 여기서 도시들이 $X$이고 지도 전체가 $Y$이며, "거리에 비해 크게 다르지 않다"가 립시츠 조건입니다.

$Y$의 점 $y$로 $X$의 점들 $x_1, x_2, \dots$가 다가가면 값 $f(x_1), f(x_2), \dots$도 서로 가까워집니다. $Z$가 완비이면 이 값들은 어떤 점으로 모이고, 그 점을 $F(y)$로 정합니다. 다른 길로 다가가도 같은 값이 나온다는 것이 (3)의 (iii)입니다.

다가가는 수열을 정하는 방법이 (2)입니다. $X$의 점에 번호가 붙어 있으므로, $y$에서 $\dfrac{1}{n}$보다 가까운 점 가운데 번호가 가장 작은 것을 $n$째 항으로 삼습니다. 같은 $y$에서는 누가 해도 같은 수열이 나옵니다. 한 점에 번호가 여러 개 붙어 있어도 괜찮습니다.

(4)는 완비화를 어떤 재료로 만들었든 결과가 같다는 말입니다. 두 완비화에서 $X$의 점끼리 짝을 지으면, 메워진 점들의 짝은 저절로 정해집니다.

## 증명

:::idea
유일성은 조밀한 곳에서 같은 두 연속 사상이 같다는 것이다. 존재는 점 $y$마다 (2)의 수열 $(x_n)$을 정하고 $F(y)$를 $(f(x_n))$의 극한으로 정한다. (4)는 두 방향의 연장을 만든 뒤 합성이 항등함수라는 것을 (1)로 확인한다.
:::

:::hint
(1)에서 $F(y) \ne G(y)$라 하고, 두 값의 거리의 절반을 $t$로 두자. $y$ 가까이에 $e(x)$를 하나 잡으면 $F(e(x)) = G(e(x))$가 두 값 모두에 $t$보다 가깝다.
:::

:::hint
(3)의 (i)과 (ii)에서는 두 점 $y$, $y'$에 (2)의 수열을 하나씩 정하고, 충분히 큰 번호 $n$ 하나에서 네 점의 거리를 견주자.
:::

:::proof
$\mathbb{N}$은 양의 정수의 집합이다. 거리공간은 [[metric-space-is-hausdorff|거리공간의 하우스도르프 성질]]의 (1)에 의해 하우스도르프 공간이므로, [[limit-unique-in-hausdorff]]의 (1)에 의해 수열의 극한은 있으면 하나뿐이다. 수렴은 [[convergence-in-metric-spaces]]의 (1)의 꼴로 쓴다.

**(1)의 증명.** $F(y) \ne G(y)$인 $y \in Y$가 있다고 하고 $t = \dfrac{1}{2}\, d_Z(F(y), G(y))$로 두자. $t > 0$이다. [[continuity-in-metric-spaces]]의 (2)에 의해 양수 $\delta_1$, $\delta_2$가 있어, $d_Y(y, w) < \delta_1$이면 $d_Z(F(y), F(w)) < t$이고 $d_Y(y, w) < \delta_2$이면 $d_Z(G(y), G(w)) < t$이다. $\delta = \min\{\delta_1, \delta_2\}$라 하자. [[metric-completion]]의 (2)에 의해 $d_Y(e(x), y) < \delta$인 $x \in X$가 있다. $z = F(e(x)) = G(e(x))$라 하면
$$
\begin{aligned}
2t &= d_Z(F(y), G(y)) \\
&\le d_Z(F(y), z) + d_Z(z, G(y)) < 2t
\end{aligned}
$$
가 되어 모순이다. 따라서 모든 $y \in Y$에서 $F(y) = G(y)$이다.

**(2)의 증명.** $\dfrac{1}{n} > 0$이므로 [[metric-completion]]의 (2)에 의해 $d_Y(e(x), y) < \dfrac{1}{n}$인 $x \in X$가 있고, $s$가 전사이므로 $x = s(k)$인 자연수 $k$가 있다. 따라서 그런 $k$의 집합은 공집합이 아니고, [[well-ordering-principle|정렬 원리]]의 (2)와 (1)에 의해 가장 작은 원소가 정확히 하나 있다. $k_y(n)$은 $n$마다 하나로 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $(x_n)$은 $X$의 수열이고, 정한 방법에 의해 $d_Y(e(x_n), y) < \dfrac{1}{n}$이다.

$\varepsilon > 0$이면 [[archimedean-property]]의 (3)에 의해 어떤 자연수 $M$이 있어 $n \ge M$인 모든 자연수 $n$에서 $\dfrac{1}{n} < \varepsilon$이다. 따라서 $(e(x_n))$은 $y$로 수렴한다. [[cauchy-sequence-in-metric-space]]의 (3)에 의해 $(e(x_n))$은 코시 수열이고, [[metric-completion]]의 (1)의 (iii)에 의해 $(x_n)$은 $X$의 코시 수열이다.

**(3)의 증명.** *사상 $F$.* $y \in Y$에 대하여 $(x_n)$을 (2)의 수열이라 하자. $f$는 [[lipschitz-map]]의 (3)에 의해 고르게 연속이므로 [[uniformly-continuous-preserves-cauchy|고른 연속과 코시 수열]]의 (1)에 의해 $(f(x_n))$은 $Z$의 코시 수열이고, $Z$가 완비이므로 수렴한다. 그 극한은 하나뿐이므로 그것을 $F(y)$로 정한다. $(x_n)$이 $y$로 정해지므로 $F(y)$도 $y$로 정해지고, 재귀 정리의 (1)에 의해 $F : Y \to Z$는 함수이다.

*(i)과 연속.* $y$, $y' \in Y$이고 $(x_n)$, $(x'_n)$이 각각 $y$, $y'$에 대한 (2)의 수열이라 하자. $\varepsilon > 0$이라 하자. 다음 네 부등식이 모두 성립하는 자연수 $n$이 있다. 각각은 어떤 번호부터 계속 성립하므로 네 번호 가운데 가장 큰 것을 $n$으로 하면 된다.
$$
\begin{gathered}
d_Y(e(x_n), y) < \varepsilon, \\
d_Y(e(x'_n), y') < \varepsilon, \\
d_Z(f(x_n), F(y)) < \varepsilon, \\
d_Z(f(x'_n), F(y')) < \varepsilon
\end{gathered}
$$
[[metric-space]]의 (4)에 의해 다음이 성립한다.
$$
\begin{aligned}
&\bigl|d_Y(y, y') - d_Y(e(x_n), e(x'_n))\bigr| < 2\varepsilon, \\
&\bigl|d_Z(F(y), F(y')) \\
&\qquad - d_Z(f(x_n), f(x'_n))\bigr| < 2\varepsilon
\end{aligned}
$$
$e$가 거리를 보존하므로 $d_Y(e(x_n), e(x'_n)) = d_X(x_n, x'_n)$이다. 따라서
$$
\begin{aligned}
&d_Z(F(y), F(y')) \\
&\quad < d_Z(f(x_n), f(x'_n)) + 2\varepsilon \\
&\quad \le L\, d_X(x_n, x'_n) + 2\varepsilon \\
&\quad \le L\,(d_Y(y, y') + 2\varepsilon) + 2\varepsilon \\
&\quad = L\, d_Y(y, y') + 2(L + 1)\varepsilon
\end{aligned}
$$
이다. 양수 $\eta$가 주어지면 $\varepsilon = \dfrac{\eta}{2(L + 1)}$로 두어 $d_Z(F(y), F(y')) - L\, d_Y(y, y') \le \eta$를 얻는다. $\eta$는 아무 양수이므로 [[order-properties-of-reals]]의 (9)에 의해 $d_Z(F(y), F(y')) \le L\, d_Y(y, y')$이다. 곧 $F$는 $L$-립시츠이고 [[lipschitz-map]]의 (3)에 의해 연속이다.

*(ii).* $f$가 거리를 보존하면 위에서 $d_Z(f(x_n), f(x'_n)) = d_X(x_n, x'_n) = d_Y(e(x_n), e(x'_n))$이므로, 위의 두 부등식에서 모든 양수 $\varepsilon$에 대하여
$$
\bigl|d_Z(F(y), F(y')) - d_Y(y, y')\bigr| < 4\varepsilon
$$
이다. [[order-properties-of-reals]]의 (9)와 [[absolute-value]]의 (2)에 의해 $d_Z(F(y), F(y')) = d_Y(y, y')$이다.

*$F \circ e = f$.* $x \in X$이고 $(x_n)$이 $y = e(x)$에 대한 (2)의 수열이라 하자. $(e(x_n))$이 $e(x)$로 수렴하므로 [[metric-completion]]의 (1)의 (iii)에 의해 $(x_n)$은 $x$로 수렴한다. $f$가 연속이므로 [[continuity-preserves-convergence|연속함수와 수열의 수렴]]의 (2)에 의해 $(f(x_n))$은 $f(x)$로 수렴하고, 극한의 유일성에 의해 $F(e(x)) = f(x)$이다.

*하나뿐이다.* $F \circ e = f = G \circ e$이고 $G : Y \to Z$가 연속이면 (1)에 의해 $F = G$이다.

*(iii).* $F$가 연속이므로 [[continuity-preserves-convergence|연속함수와 수열의 수렴]]의 (2)에 의해 $(F(e(w_n)))$은 $F(y)$로 수렴한다. $F(e(w_n)) = f(w_n)$이다.

**(4)의 증명.** $e' : X \to Y'$은 거리를 보존하므로 [[metric-completion]]의 (1)의 (i)에 의해 $1$-립시츠이고 $Y'$은 완비이다. (3)에 의해 $F \circ e = e'$인 연속 사상 $F : Y \to Y'$이 정확히 하나 있고, $F$는 거리를 보존한다. $(Y, e)$와 $(Y', e')$의 자리를 바꾸면 $G \circ e' = e$인 연속 사상 $G : Y' \to Y$가 있다. [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $F \circ G : Y' \to Y'$은 연속이고, $X$의 모든 점 $x$에서
$$
F(G(e'(x))) = F(e(x)) = e'(x)
$$
이다. 곧 $(F \circ G) \circ e' = i_{Y'} \circ e'$이다. 완비화 $(Y', e')$에 (1)을 쓰면 $F \circ G = i_{Y'}$이다. 그래서 $Y'$의 모든 점 $y'$은 $y' = F(G(y'))$이고 $F$는 전사이다. $F$는 거리를 보존하므로 단사이다. 따라서 $F$는 거리를 보존하는 전단사이다.

**(5)의 증명.** [[metric-completion]]의 (3)에 의해 $(X, i_X)$는 $X$의 완비화이다. 두 완비화 $(X, i_X)$와 $(Y, e)$에 (4)를 쓰면, $F \circ i_X = e$인 거리를 보존하는 전단사 $F : X \to Y$가 있다. $F = F \circ i_X = e$이다.

**(6)의 증명.** $X \ne \emptyset$이면 [[rationals-are-countable|유리수의 가산성]]의 (2)에 의해 $\mathbb{N}$에서 $X$로의 전사가 있으므로 (3), (4), (5)를 쓸 수 있다. $X = \emptyset$이면 [[metric-completion]]의 (6)의 (i)에 의해 $X$의 모든 완비화는 빈 공간이다. $\emptyset$에서 나가는 함수는 공집합 하나뿐이고, 이것은 [[continuous-map]]의 (7)에 의해 연속이다. 따질 점이 없으므로 이 함수는 모든 $L \ge 0$에 대하여 $L$-립시츠이고 거리를 보존하며, $\emptyset$에서 $\emptyset$으로의 함수로서 전단사이다. (3)의 (iii)은 따질 점 $y$가 없다. 따라서 (3), (4), (5)가 성립한다. $\mathbb{Q}$는 [[rationals-are-countable|유리수의 가산성]]의 (5)에 의해 가산 무한이다. $\blacksquare$
:::

## 예시와 반례

:::example[유리수에서 정한 식을 실수로 넓히기]
$X = \mathbb{Q}$, $Y = Z = \mathbb{R}$에 보통 거리를 주고 $f(q) = 3|q| - 1$이라 합시다. $|f(q) - f(q')| = 3\,\bigl||q| - |q'|\bigr| \le 3|q - q'|$이므로 $f$는 $3$-립시츠입니다. (3)에 의해 $f$의 연속인 연장은 하나뿐입니다. $F(y) = 3|y| - 1$은 같은 계산으로 $3$-립시츠이고 유리수에서 $f$와 같으므로 이것이 그 연장입니다.
:::

:::counterexample[연속이지만 넓혀지지 않는 함수]
립시츠 조건을 연속으로 바꾸면 (3)은 거짓이 됩니다. $c = \sqrt{2}$라 하고 $f : \mathbb{Q} \to \mathbb{R}$를 $q < c$이면 $f(q) = 0$, $q > c$이면 $f(q) = 1$로 정합시다. $c$가 무리수([[square-root-exists]]의 (3))이므로 $f$는 모든 유리수에서 정해집니다. 유리수 $q$에서 $|q - q'| < |q - c|$이면 $q$와 $q'$은 $c$의 같은 쪽에 있으므로 $f(q') = f(q)$이고, 따라서 $f$는 연속입니다.

$F : \mathbb{R} \to \mathbb{R}$가 연속이고 유리수에서 $f$와 같다고 합시다. $c$에서의 연속에 의해, $|y - c| < \delta$이면 $|F(y) - F(c)| < \dfrac{1}{2}$인 $\delta > 0$이 있습니다. 유리수의 조밀성([[rationals-are-dense]]의 (2))으로 $c - \delta < q < c < q' < c + \delta$인 유리수 $q$, $q'$을 잡으면
$$
\begin{aligned}
1 &= |F(q) - F(q')| \\
&\le |F(q) - F(c)| \\
&\quad + |F(c) - F(q')| < 1
\end{aligned}
$$
이 되어 모순입니다.
:::

:::counterexample[값이 사는 공간이 완비가 아닐 때]
$X = Z = \mathbb{Q}$이고 $f = i_{\mathbb{Q}}$라 하면 $f$는 거리를 보존합니다. $\mathbb{Q}$의 완비화 $(\mathbb{R}, \iota)$에서 $F \circ \iota = i_{\mathbb{Q}}$인 연속 사상 $F : \mathbb{R} \to \mathbb{Q}$가 있다고 합시다. $F$를 $\mathbb{R}$로 가는 사상으로 보아도 연속이고 유리수에서 항등함수와 같으므로 (1)에 의해 모든 실수 $y$에서 $F(y) = y$입니다. 그러면 $F(\sqrt{2}) = \sqrt{2}$가 유리수여야 하므로 모순입니다.
:::

## 확인 질문

:::check[립시츠 상수가 0이면 연장은?]
$f$가 $0$-립시츠이면 모든 $x$, $x'$에서 $d_Z(f(x), f(x')) \le 0$이므로 $f$는 상수 사상입니다. 전사 $s$가 있으므로 $X$에는 점이 있고, 그 값을 $z_0$이라 합시다. (3)의 (i)에 의해 $F$도 $0$-립시츠이므로 상수이고, $F(e(x)) = z_0$이므로 $F$는 값이 $z_0$인 상수 사상입니다.
:::

:::check[유리수의 두 완비화 (ℝ, ι) 와 (ℝ, e) 를 잇는 전단사는?]
$\iota(q) = q$이고 $e(q) = q + \sqrt{2}$라 합시다. 둘 다 보통 거리의 $\mathbb{Q}$의 완비화입니다. (4)의 $F : \mathbb{R} \to \mathbb{R}$는 $F(q) = q + \sqrt{2}$를 모든 유리수 $q$에서 만족하는 하나뿐인 연속 사상입니다. $F(y) = y + \sqrt{2}$가 연속이고 이 조건을 만족하므로 이것이 답입니다.
:::
