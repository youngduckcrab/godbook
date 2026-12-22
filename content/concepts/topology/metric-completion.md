---
title: 거리공간의 완비화
title_en: Completion of a Metric Space
aliases: [완비화, 거리를 보존하는 사상, metric completion, distance-preserving map]
kind: definition
field: topology
msc: ["54E50", "54E35"]
level: undergrad
summary: 거리공간 X 의 완비화는 완비 거리공간 Y 와 거리를 보존하는 사상 e 의 쌍으로, e 의 상이 Y 에서 조밀한 것이다. 거리를 보존하는 사상의 기본 성질을 정리하고, 보통 거리를 준 유리수의 완비화가 실수라는 것, 완비 거리공간 안에서 상의 폐포를 취하면 완비화가 된다는 것, 빈 공간과 유한한 공간의 경우를 증명한다.
requires: [set, function, subset, image-and-preimage, inverse-function, function-composition, injective-surjective-bijective, finite-set, image-of-finite-set, rational-and-irrational-numbers, rationals-are-dense, interval, metric-space, metric-space-examples, open-ball, topology-examples, closed-set, interior-and-closure, closure-in-a-metric-space, dense-subset, dense-subsets-of-the-reals, standard-topology-on-reals, sequence-in-a-space, convergence-in-metric-spaces, metric-space-is-hausdorff, cauchy-sequence-in-metric-space, complete-metric-space, closed-subset-of-complete-space, uniformly-continuous-map, lipschitz-map]
sources:
  - ref: stein-algebraic-number-theory
    loc: "14.2절 Completeness, Definition 14.2.1 과 그 뒤의 두 문단, Theorem 14.2.3 (p.147)"
    checked: original
    note: "출처는 거리공간과 코시 수열을 정한 Definition 14.2.1 뒤의 문단에서 거리공간 X 의 completion 을 X 의 코시 수열 전체를, 두 수열의 거리 d(x_n, y_n) 이 0 으로 수렴할 때 동치로 보아 나눈 집합으로 정의하고, 완비라는 것은 보일 수 있다고만 적는다. 이 항목은 그 집합을 만들지 않고, 완비 거리공간과 거리를 보존하는 사상의 쌍을 세 조건으로 정의한다. 출처 Theorem 14.2.3 은 절댓값을 갖는 체 K 를 완비인 체 K_v 에 K_v 가 K 의 폐포가 되도록 넣을 수 있다고 진술하며, 상이 조밀하다는 조건 (iii)은 이 꼴과 같다. 정의 뒤의 문단은 보통 절댓값의 거리로 ℚ 를 완비화한 것이 실수체 ℝ 이라고 적는다. 이것이 (4)이다."
  - ref: mathlib4-p-adic-numbers
    loc: "UniformSpace.Completion.coe_isometry, Topology/MetricSpace/Completion.lean:160"
    checked: original
    note: "거리공간에서 그 완비화로 가는 사상이 거리를 보존한다는 정리이다. 출처는 이런 사상을 Isometry 라 부르고 전사를 요구하지 않는다. 이 항목의 이름은 '거리를 보존하는 사상'이다. 다변수 해석학의 rn-identifications-and-concatenation 이 정한 거리를 보존하는 전단사는 이 항목의 사상 가운데 전단사인 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
거리공간과 그 예(보통 거리, 부분공간 거리)는 [[metric-space]], [[metric-space-examples]]의 것이고, 거리공간에는 늘 거리위상([[topology-examples]])을 준다. 완비는 [[complete-metric-space|완비 거리공간]], 폐포 $\overline{A}$는 [[interior-and-closure|내부와 폐포]], 조밀한 부분집합은 [[dense-subset|조밀한 부분집합]]의 것이다. 사상과 고른 연속은 [[uniformly-continuous-map|거리공간 사이의 고르게 연속인 사상]], $K$-립시츠는 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 것이고, 상 $e(X)$는 [[image-and-preimage|상과 역상]]의 것이다. 아래에서 $(X, d_X)$, $(Y, d_Y)$, $(Z, d_Z)$는 거리공간이다.

**거리를 보존하는 사상.** 사상 $e : X \to Y$가 **거리를 보존한다**(distance-preserving)는 것은 정확히 $X$의 모든 점 $x$, $x'$에서
$$
d_Y(e(x), e(x')) = d_X(x, x')
$$
일 때이다. 전사일 것은 요구하지 않는다. 거리를 보존하는 사상이 전단사이면 **거리를 보존하는 전단사**라 한다.

**완비화.** 거리공간 $(Y, d_Y)$와 사상 $e : X \to Y$의 쌍 $(Y, e)$가 $X$의 **완비화**(completion)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- (i) $(Y, d_Y)$는 완비이다.
- (ii) $e$는 거리를 보존한다.
- (iii) 상 $e(X)$는 $Y$에서 조밀하다.

쌍 $(Y, e)$를 말할 때 $Y$의 거리 $d_Y$는 함께 주어진 것으로 본다.

다음이 성립한다.

1. (거리를 보존하는 사상의 성질) $e : X \to Y$가 거리를 보존한다고 하자.
   - (i) $e$는 단사이고 $1$-립시츠이다. 따라서 고르게 연속이고 연속이다.
   - (ii) 항등함수 $i_X : X \to X$는 거리를 보존한다. $g : Y \to Z$도 거리를 보존하면 $g \circ e : X \to Z$는 거리를 보존한다. $e : X \to Y$가 전단사이면 역함수 $e^{-1} : Y \to X$도 거리를 보존하는 전단사이다.
   - (iii) $(x_n)$이 $X$의 수열이고 $p \in X$라 하자. $n$번째 항이 $e(x_n)$인 $Y$의 수열을 $(e(x_n))$으로 쓴다. $(x_n)$이 $X$의 코시 수열인 것은 정확히 $(e(x_n))$이 $Y$의 코시 수열일 때이다. $(x_n)$이 $p$로 수렴하는 것은 정확히 $(e(x_n))$이 $e(p)$로 수렴할 때이다.
2. (조밀을 거리로 말하기) $f : X \to Y$가 사상이면, $f(X)$가 $Y$에서 조밀한 것은 정확히 모든 $y \in Y$와 모든 실수 $r > 0$에 대하여 $d_Y(f(x), y) < r$인 $x \in X$가 있을 때이다.
3. (완비인 공간) $X$가 완비인 것은 정확히 $(X, i_X)$가 $X$의 완비화일 때이다.
4. (유리수와 실수) $\mathbb{R}$에 보통 거리를, $\mathbb{Q}$에 그 부분공간 거리를 주고, $\iota : \mathbb{Q} \to \mathbb{R}$를 모든 유리수 $q$에서 $\iota(q) = q$인 함수라 하자. $(\mathbb{R}, \iota)$는 $\mathbb{Q}$의 완비화이다.
5. (완비 거리공간 안의 폐포) $(Z, d_Z)$가 완비이고 $g : X \to Z$가 거리를 보존한다고 하자. $Y = \overline{g(X)}$에 $d_Z$의 부분공간 거리를 주고, $g$를 $X$에서 $Y$로의 함수로 본 것을 $e$라 하면 $(Y, e)$는 $X$의 완비화이다.
6. (빈 공간과 유한한 공간) $(Y, e)$가 $X$의 완비화라 하자.
   - (i) $X = \emptyset$인 것은 정확히 $Y = \emptyset$일 때이다. 거리공간 $(\emptyset, \emptyset)$과 함수 $\emptyset : \emptyset \to \emptyset$의 쌍은 빈 공간의 완비화이다.
   - (ii) $X$가 유한집합이면 $e : X \to Y$는 거리를 보존하는 전단사이다. 특히 $X$가 한 점이면 $Y$도 한 점이다.
:::

:::english
Metric spaces and their examples (the standard metric, the subspace metric) are as in the entries on metric spaces and their examples, and a metric space always carries its metric topology. Completeness, the closure $\overline{A}$ and dense subsets are those of the corresponding entries. Maps and uniform continuity are as in the entry on uniformly continuous maps, $K$-Lipschitz maps are as in the entry on Lipschitz maps, and the image $e(X)$ is as in the entry on images and preimages. Below, $(X, d_X)$, $(Y, d_Y)$, $(Z, d_Z)$ are metric spaces.

**Distance-preserving maps.** A map $e : X \to Y$ is **distance-preserving** exactly when
$$
d_Y(e(x), e(x')) = d_X(x, x')
$$
for all points $x$, $x'$ of $X$. Surjectivity is not required. A distance-preserving map that is bijective is called a **distance-preserving bijection**.

**Completion.** A pair $(Y, e)$ of a metric space $(Y, d_Y)$ and a map $e : X \to Y$ is a **completion** of $X$ exactly when the following three conditions all hold.

- (i) $(Y, d_Y)$ is complete.
- (ii) $e$ is distance-preserving.
- (iii) The image $e(X)$ is dense in $Y$.

When we speak of a pair $(Y, e)$, the metric $d_Y$ of $Y$ is regarded as given along with it.

The following hold.

1. (Properties of distance-preserving maps) Let $e : X \to Y$ be distance-preserving.
   - (i) $e$ is injective and $1$-Lipschitz. Hence it is uniformly continuous and continuous.
   - (ii) The identity function $i_X : X \to X$ is distance-preserving. If $g : Y \to Z$ is also distance-preserving, then so is $g \circ e : X \to Z$. If $e : X \to Y$ is bijective, then the inverse function $e^{-1} : Y \to X$ is a distance-preserving bijection as well.
   - (iii) Let $(x_n)$ be a sequence in $X$ and $p \in X$, and write $(e(x_n))$ for the sequence in $Y$ whose $n$th term is $e(x_n)$. Then $(x_n)$ is a Cauchy sequence in $X$ exactly when $(e(x_n))$ is a Cauchy sequence in $Y$, and $(x_n)$ converges to $p$ exactly when $(e(x_n))$ converges to $e(p)$.
2. (Density in terms of distance) If $f : X \to Y$ is a map, then $f(X)$ is dense in $Y$ exactly when for every $y \in Y$ and every real $r > 0$ there is $x \in X$ with $d_Y(f(x), y) < r$.
3. (Complete spaces) $X$ is complete exactly when $(X, i_X)$ is a completion of $X$.
4. (Rationals and reals) Give $\mathbb{R}$ the standard metric and $\mathbb{Q}$ its subspace metric, and let $\iota : \mathbb{Q} \to \mathbb{R}$ be the function with $\iota(q) = q$ for every rational $q$. Then $(\mathbb{R}, \iota)$ is a completion of $\mathbb{Q}$.
5. (Closures inside a complete metric space) Let $(Z, d_Z)$ be complete and let $g : X \to Z$ be distance-preserving. Give $Y = \overline{g(X)}$ the subspace metric of $d_Z$, and let $e$ be $g$ regarded as a function from $X$ to $Y$. Then $(Y, e)$ is a completion of $X$.
6. (Empty and finite spaces) Let $(Y, e)$ be a completion of $X$.
   - (i) $X = \emptyset$ exactly when $Y = \emptyset$. The pair of the metric space $(\emptyset, \emptyset)$ and the function $\emptyset : \emptyset \to \emptyset$ is a completion of the empty space.
   - (ii) If $X$ is a finite set, then $e : X \to Y$ is a distance-preserving bijection. In particular, if $X$ is a single point, so is $Y$.
:::

## 직관

유리수만 찍힌 수직선에는 구멍이 있습니다. 유리수의 수열이 서로 한없이 가까워지는데도 모여들 유리수가 없는 일이 생깁니다. 구멍을 모두 메우면 실수가 됩니다. 완비화는 이 일을 아무 거리공간에나 하는 것입니다.

세 조건은 메우는 일을 제대로 했는지 확인합니다. (i)은 구멍이 남지 않았다는 것입니다. (ii)는 메우면서 원래 있던 점들 사이의 거리를 바꾸지 않았다는 것입니다. (iii)은 필요 없는 점을 더하지 않았다는 것입니다. 새로 생긴 점의 아무리 가까운 곳에도 원래의 점이 있습니다. 아래의 반례는 조건을 하나씩 빼면 무엇이 잘못되는지 보여 줍니다.

완비화는 공간 $Y$ 하나가 아니라 쌍 $(Y, e)$입니다. $X$의 점이 $Y$의 어느 점이 되었는지를 $e$가 말해 줍니다. $X$가 $Y$의 부분집합이 아니어도 되므로, $Y$를 어떤 재료로 만들었는지는 묻지 않고 세 조건만 봅니다.

(4)는 이미 있는 실수를 두고 한 말입니다. 이 사이트의 실수는 계산 법칙과 순서, 최소상계 성질로 정한 것이고, (4)가 그것을 새로 정의하지는 않습니다. (5)는 완비화를 얻는 가장 손쉬운 방법입니다. $X$를 완비인 공간 안에 거리를 지키며 넣을 수만 있으면, 폐포를 취하는 것으로 끝납니다.

## 성질의 증명

:::proof
**(1)의 증명.** (i) $x \ne x'$이면 [[metric-space]]의 (1)에 의해 $0 < d_X(x, x') = d_Y(e(x), e(x'))$이므로 $e(x) \ne e(x')$이다. 따라서 $e$는 단사이다. $d_Y(e(x), e(x')) \le 1 \cdot d_X(x, x')$이므로 $e$는 $1$-립시츠이고, [[lipschitz-map]]의 (3)에 의해 고르게 연속이고 연속이다.

(ii) $d_X(i_X(x), i_X(x')) = d_X(x, x')$이다. $g$도 거리를 보존하면
$$
\begin{aligned}
&d_Z(g(e(x)), g(e(x'))) \\
&\quad = d_Y(e(x), e(x')) = d_X(x, x')
\end{aligned}
$$
이다. $e : X \to Y$가 전단사이고 $y$, $y' \in Y$이면, $x = e^{-1}(y)$, $x' = e^{-1}(y')$에 대하여 $d_X(e^{-1}(y), e^{-1}(y')) = d_X(x, x') = d_Y(e(x), e(x')) = d_Y(y, y')$이다. $e^{-1}$은 전단사이다.

(iii) 모든 자연수 $n$, $k$에서 $d_Y(e(x_n), e(x_k)) = d_X(x_n, x_k)$이므로, 두 수열이 코시 수열이라는 [[cauchy-sequence-in-metric-space]]의 두 조건은 같은 문장이다. 또 $d_Y(e(x_n), e(p)) = d_X(x_n, p)$이므로 [[convergence-in-metric-spaces]]의 (1)에 의해 두 수렴도 같은 말이다.

**(2)의 증명.** $f(X)$가 조밀한 것은 정확히 모든 $y \in Y$가 $\overline{f(X)}$에 속할 때이다. [[closure-in-a-metric-space|거리공간의 폐포]]의 (1)에 의해 이것은 정확히 모든 $y \in Y$와 모든 $r > 0$에 대하여 $B(y, r) \cap f(X) \ne \emptyset$일 때이고, 이 교집합이 공집합이 아니라는 것은 $d_Y(y, f(x)) < r$인 $x \in X$가 있다는 것이다.

**(3)의 증명.** (1)의 (ii)에 의해 $i_X$는 거리를 보존하고, $i_X(X) = X$는 [[dense-subset]]의 (1)에 의해 $X$에서 조밀하다. 따라서 $(X, i_X)$가 완비화인 것은 정확히 남은 조건 (i), 곧 $X$가 완비라는 것이 성립할 때이다.

**(4)의 증명.** $\mathbb{R}$은 [[complete-metric-space]]의 (2)에 의해 완비이다. $\mathbb{Q}$의 거리는 부분공간 거리이므로 [[metric-space-examples]]의 (3)에 의해 $\iota$는 거리를 보존한다. $\iota(\mathbb{Q}) = \mathbb{Q}$는 [[dense-subsets-of-the-reals]]의 (2)에 의해 보통 위상의 $\mathbb{R}$에서 조밀하고, 보통 위상은 보통 거리의 거리위상이다([[standard-topology-on-reals]]).

**(5)의 증명.** [[interior-and-closure]]의 (1)에 의해 $g(X) \subseteq Y$이므로 $e$는 뜻이 있고, $Y$는 닫힌집합이다. [[closed-set]]의 (6)에 의해 $Y$는 거리공간 $(Z, d_Z)$에서 닫힌집합이므로 [[closed-subset-of-complete-space]]의 (1)에 의해 $Y$는 완비이다. $Y$의 점 사이의 거리는 $d_Z$의 값이므로 $e$는 거리를 보존한다. $y \in Y$이고 $r > 0$이면, $y \in \overline{g(X)}$이므로 [[closure-in-a-metric-space|거리공간의 폐포]]의 (1)에 의해 $d_Z(y, g(x)) < r$인 $x \in X$가 있다. $d_Y(e(x), y) = d_Z(g(x), y) < r$이므로 (2)에 의해 $e(X)$는 $Y$에서 조밀하다.

**(6)의 증명.** (i) $X = \emptyset$이면 $e(X) = \emptyset$이 $Y$에서 조밀하므로 [[dense-subset]]의 (1)에 의해 $Y = \emptyset$이다. $Y = \emptyset$이면 $X$의 점 $x$에서의 값 $e(x)$가 있을 수 없으므로 $X = \emptyset$이다. $(\emptyset, \emptyset)$은 [[complete-metric-space]]의 (3)의 (i)에 의해 완비이고, 함수 $\emptyset$은 빈 공간의 항등함수이므로 (3)에 의해 그 쌍은 완비화이다.

(ii) $X$가 유한집합이면 [[image-of-finite-set]]의 (1)에 의해 $e(X)$는 유한집합이고, [[metric-space-is-hausdorff|거리공간의 하우스도르프 성질]]의 (2)에 의해 $Y$의 닫힌집합이다. [[interior-and-closure]]의 (3)에 의해 $e(X) = \overline{e(X)} = Y$이므로 $e : X \to Y$는 전사이다. (1)의 (i)에 의해 단사이므로 거리를 보존하는 전단사이다. $X$가 한 점이면 $Y = e(X)$도 한 점이다. $\blacksquare$
:::

## 예시와 반례

:::example[왼쪽 끝이 빠진 구간의 완비화]
$X = \{x \in \mathbb{R} : 0 < x \le 1\}$에 부분공간 거리를 줍시다. $X$는 완비가 아닙니다([[complete-metric-space]]의 (4)). $g : X \to \mathbb{R}$를 $g(x) = x$로 두면 $g$는 거리를 보존하고, $\overline{X} = [0, 1]$입니다([[closure-in-a-metric-space|거리공간의 폐포]]의 (6)). (5)에 의해 $[0, 1]$과 $x$를 $x$로 보내는 사상의 쌍이 $X$의 완비화입니다. 빠져 있던 점 $0$ 하나가 메워졌습니다.
:::

:::counterexample[세 조건 가운데 하나를 뺄 때]
세 조건은 서로 대신할 수 없습니다.

- 조건 (i)을 빼면 $(\mathbb{Q}, i_{\mathbb{Q}})$도 통과합니다. 그러나 보통 거리의 $\mathbb{Q}$는 완비가 아니므로 구멍이 그대로 남아 있습니다.
- 조건 (ii)를 빼면, 거리가 $1$인 두 점의 공간에서 한 점의 공간으로 가는 하나뿐인 사상도 통과합니다. 한 점의 공간은 완비이고 상은 전체이지만, 두 점이 하나로 뭉개졌습니다.
- 조건 (iii)을 빼면 $[0, 1]$에서 $\mathbb{R}$로 가는, $x$를 $x$로 보내는 사상도 통과합니다. $[0, 1]$은 이미 완비이므로 더할 점이 없는데 쓸데없는 점이 잔뜩 붙었습니다. $2$에서 거리가 $1$보다 가까운 곳에는 $[0, 1]$의 점이 없습니다.
:::

## 확인 질문

:::check[수직선에서 원점을 뺀 공간의 완비화는?]
$X = \mathbb{R} - \{0\}$에 부분공간 거리를 줍시다. $r > 0$이면 $\dfrac{r}{2} \in X$이고 $\left|\dfrac{r}{2} - 0\right| < r$이므로 $0$은 $X$의 폐포에 듭니다. 따라서 $\overline{X} = \mathbb{R}$이고, (5)에 의해 $\mathbb{R}$과 $x$를 $x$로 보내는 사상의 쌍이 완비화입니다.
:::

:::check[유리수를 √2 만큼 옮겨서 실수에 넣어도 완비화인가?]
그렇습니다. $e(q) = q + \sqrt{2}$로 정한 $e : \mathbb{Q} \to \mathbb{R}$는 $|e(q) - e(q')| = |q - q'|$이므로 거리를 보존합니다. 실수 $y$와 $r > 0$에 대하여 $y - \sqrt{2} < q < y - \sqrt{2} + r$인 유리수 $q$가 있고([[rationals-are-dense]]의 (2)), 이때 $|e(q) - y| < r$이므로 (2)에 의해 상이 조밀합니다. 그래서 $(\mathbb{R}, e)$도 $\mathbb{Q}$의 완비화입니다. (4)의 $(\mathbb{R}, \iota)$와 공간은 같지만 쌍은 다릅니다. 이 쌍에서는 유리수 $0$이 $\sqrt{2}$의 자리에 놓입니다.
:::
