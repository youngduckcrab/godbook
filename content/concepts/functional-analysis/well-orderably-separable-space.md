---
title: 정렬 가분 공간
title_en: Well-Orderably Separable Spaces
aliases: [정렬 가분, 정렬 가분 거리공간, 정렬 가분 노름공간, 정렬된 조밀한 집합, well-orderably separable, space with a well-orderable dense subset]
kind: definition
field: functional-analysis
msc: ["46B26", "54D65", "03E25"]
level: grad
summary: 정렬할 수 있는 조밀한 부분집합이 있는 거리공간을 정렬 가분이라 한다. 가분이면 늘 정렬 가분이고, 전체를 정렬할 수 있는 거리공간도 정렬 가분이다. 조밀한 상과 곱, 생성하는 집합으로 정렬 가분을 확인하는 법과, 첨자 집합을 정렬할 수 있는 수열공간의 예를 증명한다.
requires: [separable-normed-space, normed-space, well-ordered-set, choice-function, zermelo-well-ordering-theorem, well-orders-of-products-and-sums, sums-and-finite-sequences-of-infinite-cardinals, self-pairing-set, sizes-of-function-sets-between-infinite-sets, equal-cardinality, metric-space, metric-space-examples, open-ball, topology-examples, dense-subset, closure-in-a-metric-space, interior-and-closure, continuous-map, continuity-in-metric-spaces, orthogonal-decomposition-of-a-hilbert-space, lp-space-on-a-set, finitely-supported-and-null-functions, space-of-bounded-operators, bounded-linear-operator, complex-number, image-and-preimage, countably-infinite-set, countable-ordinals]
sources:
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2절, Proposition 2.0.2 와 앞뒤 문단 (p.4)"
    checked: original
    note: "출처는 정렬된 조밀한 부분집합을 가진 바나흐 공간('a Banach space with a well-ordered dense subset')에서 한–바나흐 연장 정리가 성립한다고 적는다. 그 가정에 이름을 붙이지는 않는다. '정렬 가분'이라는 말은 이 강의가 정한 것이다. 이 항목은 바나흐 공간만이 아니라 거리공간에서 정한다. 바로 앞의 문단은 완비화가 가분이라고 해서 원래 노름공간이 가분인지는 분명하지 않다고 적는다."
  - ref: karagila-zornian-functional-analysis
    loc: "4.1 Extending linear functionals, Theorem 52 와 증명, 각주 1 (p.24)"
    checked: original
    note: "Theorem 52 는 가분인 바나흐 공간의 연장 정리이고, 조밀한 열의 차례를 써서 선택 없이 증명한다. 각주 1 은 조밀한 부분집합처럼 생성하는 집합을 정렬할 수 있으면 이것을 써서 선택 공리를 피할 수 있을 때가 있다고 적는다. 이 항목의 가정과 같은 생각이다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "3절 첫 문단 (p.6); 4절 4.1.3 Theorem (p.10)"
    checked: original
    note: "정렬된 조밀한 부분집합이 있는 힐베르트 공간('Every Hilbert space that has a well-ordered dense subset')에 정규직교 기저가 있다는 것을 적고 증명한다. 정렬 가분인 힐베르트 공간의 결과이다. 이 항목은 기저를 다루지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$와 노름공간은 [[normed-space|노름공간]]의 것이고, 거리공간에는 거리위상([[topology-examples|위상의 예]])을, 부분집합에는 부분공간 거리를 준다. 조밀하다는 것은 [[dense-subset|조밀한 부분집합]], 가분과 조밀한 수열은 [[separable-normed-space|가분 거리공간]]의 것이다. 정렬 순서, 정렬할 수 있다는 것, 최소 원소 $\min E$는 [[well-ordered-set|정렬집합]]의 것이고, 선택함수는 [[choice-function|선택함수]]의 것이다.

**정렬 가분.** $(X, d)$가 거리공간이라 하자. $X$에서 조밀한 부분집합 $D$와 $D$ 위의 정렬 순서 $\preceq$의 순서쌍 $(D, \preceq)$를 $X$의 **정렬된 조밀한 집합**(well-ordered dense set)이라 한다. $X$가 **정렬 가분**(well-orderably separable)인 것은 정확히 $X$의 정렬된 조밀한 집합이 있을 때, 곧 정렬할 수 있는 조밀한 부분집합이 $X$에 있을 때이다. 노름공간이 정렬 가분이라는 것은 노름이 정하는 거리로 그렇다는 뜻이다. 이 말은 이 강의가 정한 것이다.

다음이 성립한다. $X$와 $Y$는 거리공간이다.

1. (충분한 조건)
   - (i) $X$가 가분이면 $X$는 정렬 가분이다.
   - (ii) $X$를 정렬할 수 있으면 $X$는 정렬 가분이다. $X$에 선택함수가 있어도 그렇다.
   - (iii) $\emptyset$은 정렬 가분이고, 가분은 아니다.
2. (열린집합에서 고르기) $(D, \preceq)$가 $X$의 정렬된 조밀한 집합이고 $U$가 $X$의 열린집합이라 하자. $D \cap U$는 $U$에서 조밀하다. 따라서 $U$는 정렬 가분이고, 공집합이 아닌 열린집합 $U$마다 $\min(D \cap U) \in U$가 정해진다.
3. (조밀한 상)
   - (i) $W$가 정렬할 수 있는 집합이고 $g : W \to X$가 함수이면 상 $g(W)$를 정렬할 수 있다. 따라서 $g(W)$가 $X$에서 조밀하면 $X$는 정렬 가분이다.
   - (ii) $X$가 정렬 가분이고 $f : X \to Y$가 연속이며 $f(X)$가 $Y$에서 조밀하면 $Y$는 정렬 가분이다.
   - (iii) $X$의 조밀한 부분집합이 부분공간 거리로 정렬 가분이면 $X$는 정렬 가분이다.
4. (곱과 유한열) $W$와 $W'$을 정렬할 수 있으면 $W \times W'$을 정렬할 수 있고, $W$의 원소의 유한열 전체의 집합 $W^{<\omega}$([[self-pairing-set|짝지을 수 있는 집합]])도 정렬할 수 있다. $X$와 $Y$가 정렬 가분이면 최대 거리를 준 $X \times Y$도 정렬 가분이다.
5. (생성하는 집합) $X$가 $\mathbb{K}$ 위의 노름공간이고 $E \subseteq X$를 정렬할 수 있으며 [[orthogonal-decomposition-of-a-hilbert-space|생성]] $\operatorname{span}_{\mathbb{K}} E$가 $X$에서 조밀하면 $X$는 정렬 가분이다.
6. (수열공간) 집합 $I$를 정렬할 수 있으면 $1 \le p < \infty$인 모든 $p$에서 [[lp-space-on-a-set|공간]] $\ell^p(I)$가 정렬 가분이고, [[finitely-supported-and-null-functions|공간]] $\mathrm{c}_0(I)$도 정렬 가분이다.
7. (실수를 정렬할 수 있을 때) $\mathbb{R}$을 정렬할 수 있다고 하자. 그러면 $\ell^\infty(\mathbb{N})$을 정렬할 수 있다. 또 $X$가 가분 노름공간이면 [[space-of-bounded-operators|공간]] $\mathscr{L}(X, \mathbb{K})$를 정렬할 수 있다. 따라서 두 공간은 정렬 가분이다.
:::

:::english
$\mathbb{K}$ and normed spaces are as in the entry on normed spaces; a metric space carries its metric topology and a subset carries the subspace metric. Density is as in the entry on dense subsets, separability and dense sequences as in the entry on separable metric spaces. Well-orders, well-orderable sets and the least element $\min E$ are as in the entry on well-ordered sets, and choice functions as in the entry on choice functions.

**Well-orderable separability.** Let $(X, d)$ be a metric space. A pair $(D, \preceq)$ of a dense subset $D$ of $X$ and a well-order $\preceq$ on $D$ is called a **well-ordered dense set** of $X$. $X$ is **well-orderably separable** exactly when it has a well-ordered dense set, that is, when some dense subset of $X$ is well-orderable. A normed space is called well-orderably separable when it is so for the metric given by its norm. This term is introduced by this course.

The following hold, where $X$ and $Y$ are metric spaces.

1. (Sufficient conditions)
   - (i) If $X$ is separable, then $X$ is well-orderably separable.
   - (ii) If $X$ is well-orderable, then $X$ is well-orderably separable. The same holds if $X$ has a choice function.
   - (iii) $\emptyset$ is well-orderably separable and is not separable.
2. (Picking from open sets) Let $(D, \preceq)$ be a well-ordered dense set of $X$ and let $U$ be an open set of $X$. Then $D \cap U$ is dense in $U$. Hence $U$ is well-orderably separable, and every nonempty open set $U$ determines a point $\min(D \cap U) \in U$.
3. (Dense images)
   - (i) If $W$ is a well-orderable set and $g : W \to X$ is a function, then the image $g(W)$ is well-orderable. Hence, if $g(W)$ is dense in $X$, then $X$ is well-orderably separable.
   - (ii) If $X$ is well-orderably separable, $f : X \to Y$ is continuous and $f(X)$ is dense in $Y$, then $Y$ is well-orderably separable.
   - (iii) If some dense subset of $X$ is well-orderably separable with the subspace metric, then so is $X$.
4. (Products and finite sequences) If $W$ and $W'$ are well-orderable, then $W \times W'$ is well-orderable, and so is the set $W^{<\omega}$ of all finite sequences of elements of $W$. If $X$ and $Y$ are well-orderably separable, then so is $X \times Y$ with the max metric.
5. (Generating sets) If $X$ is a normed space over $\mathbb{K}$, $E \subseteq X$ is well-orderable and the linear span $\operatorname{span}_{\mathbb{K}} E$ is dense in $X$, then $X$ is well-orderably separable.
6. (Sequence spaces) If the set $I$ is well-orderable, then $\ell^p(I)$ is well-orderably separable for every $1 \le p < \infty$, and so is $\mathrm{c}_0(I)$.
7. (When the reals are well-orderable) Suppose that $\mathbb{R}$ is well-orderable. Then $\ell^\infty(\mathbb{N})$ is well-orderable. Moreover, if $X$ is a separable normed space, then $\mathscr{L}(X, \mathbb{K})$ is well-orderable. Hence both spaces are well-orderably separable.
:::

## 직관

힐베르트 공간 강의의 마지막 단원은 가분 공간에서 여러 정리를 증명했습니다. 증명을 다시 들여다보면 조밀한 점들에 자연수 번호가 붙어 있다는 것은 거의 쓰이지 않습니다. 쓰이는 것은 "조건에 맞는 점 가운데 번호가 가장 작은 것"이 늘 있다는 것뿐입니다.

번호가 자연수일 필요는 없습니다. 사람들이 줄을 서 있을 때, 줄이 아무리 길고 이상해도 어느 무리를 잡든 맨 앞사람이 있기만 하면 "맨 앞사람을 뽑는다"는 규칙이 통합니다. 정렬 순서가 바로 그런 줄입니다. 그래서 조밀한 부분집합에 정렬 순서가 하나 있다는 것을 가정으로 삼습니다.

이 가정은 두 가지 흔한 상황을 함께 담습니다. 가분인 공간은 아무 가정 없이 여기에 들어갑니다. 또 선택 공리를 받아들이면 모든 집합을 정렬할 수 있으므로 모든 거리공간이 여기에 들어갑니다. 이 강의의 정리들을 정렬 가분으로 진술해 두면, 선택 공리를 쓰지 않는 사람은 가분인 경우를 읽고 선택 공리를 쓰는 사람은 일반적인 경우를 읽으면 됩니다.

(2)는 열린집합에서만 통하는 방법입니다. 공집합이 아닌 열린집합에는 조밀한 점이 반드시 들지만 닫힌집합은 조밀한 점들이 통째로 비껴갈 수 있습니다. 닫힌집합에서 점을 정하려면 완비가 더 필요하고, 그것이 다음 항목입니다.

## 증명

:::proof
**(3)의 (i).** $\le_W$가 $W$ 위의 정렬 순서라 하자. $y \in g(W)$이면 $g^{-1}(\{y\})$은 $W$의 공집합이 아닌 부분집합이므로 최소 원소 $h(y)$가 있고 $g(h(y)) = y$이다. 따라서 $h : g(W) \to W$는 단사이고, [[well-ordered-set|정렬집합]]의 (5)의 (ii)에 의해 $g(W)$를 정렬할 수 있다. 뒤 문장은 정의이다.

**(1).** (i) $s : \mathbb{N} \to X$가 조밀한 수열이면 $(\mathbb{N}, \le)$가 정렬집합이므로(정렬집합의 (7)의 (i)) (3)의 (i)을 $g = s$에 쓴다.

(ii) $X$를 정렬할 수 있으면 $D = X$로 둔다. $X$에 선택함수가 있으면 [[zermelo-well-ordering-theorem|체르멜로의 정렬 정리]]의 (1)에 의해 $X$를 정렬할 수 있다.

(iii) $\emptyset$은 $\emptyset$에서 조밀하고 정렬할 수 있다(정렬집합의 (3)). 가분이 아니라는 것은 [[separable-normed-space|가분의 정의]]에 적혀 있다.

**(2).** $x \in U$이고 $\varepsilon$이 양의 실수라 하자. $B(x, r) \subseteq U$인 $r > 0$이 있다. $D$가 조밀하므로 [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 $d(x, a) < \min\{r, \varepsilon\}$인 $a \in D$가 있고, $a \in D \cap U$이다. 따라서 $D \cap U$는 $U$에서 조밀하다. $D \cap U$는 $D$의 부분집합이므로 $\preceq$를 제한한 순서로 정렬집합이다(정렬집합의 (4)). $U \ne \emptyset$이면 $D \cap U \ne \emptyset$이므로 최소 원소가 있다.

**(3)의 (ii).** $D$가 $X$에서 조밀하고 정렬할 수 있는 집합이라 하자. $f(D)$는 (i)에 의해 정렬할 수 있다. $y \in Y$이고 $\varepsilon > 0$이라 하자. $d_Y(y, f(x)) < \varepsilon / 2$인 $x \in X$가 있고, $f$가 연속이므로 [[continuity-in-metric-spaces|거리공간에서의 연속]]에 의해 $d(x, x') < \delta$이면 $d_Y(f(x), f(x')) < \varepsilon / 2$인 $\delta > 0$이 있다. $d(x, a) < \delta$인 $a \in D$를 잡으면 $d_Y(y, f(a)) < \varepsilon$이다. 따라서 $f(D)$는 $Y$에서 조밀하다.

**(3)의 (iii).** 조밀한 부분집합 $A$에서 조밀하고 정렬할 수 있는 집합을 $D$라 하자. $x \in X$와 $\varepsilon > 0$에 대하여 $d(x, a) < \varepsilon / 2$인 $a \in A$와 $d(a, b) < \varepsilon / 2$인 $b \in D$가 있으므로 $d(x, b) < \varepsilon$이다. 따라서 $D$는 $X$에서 조밀하다.

**(4).** 곱은 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (1)이다.

*유한열.* $V = (\mathbb{N} \times \{0\}) \cup (W \times \{1\})$이라 하자. 같은 항목의 (2)에 의해 $V$를 정렬할 수 있고, $V$는 무한집합이다. [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (6)에 의해 $|V^{<\omega}| = |V|$이므로 $V^{<\omega}$를 정렬할 수 있다(정렬집합의 (5)의 (iv)). $W$의 유한열 $(w_1, \dots, w_n)$을 $((w_1, 1), \dots, (w_n, 1))$로 보내는 사상 $W^{<\omega} \to V^{<\omega}$는 단사이므로 $W^{<\omega}$도 정렬할 수 있다.

*곱공간.* $D$, $D'$이 각각 $X$, $Y$에서 조밀하고 정렬할 수 있는 집합이면 $D \times D'$을 정렬할 수 있다. $(x, y) \in X \times Y$와 $\varepsilon > 0$에 대하여 $d(x, a) < \varepsilon$인 $a \in D$와 $d_Y(y, b) < \varepsilon$인 $b \in D'$이 있으므로 $D \times D'$은 최대 거리로 조밀하다.

**(5).** $\mathbb{K}$는 가분이므로([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)의 (i)) 조밀한 수열 $r : \mathbb{N} \to \mathbb{K}$가 있다. $W = \mathbb{N} \times E$라 하면 (4)에 의해 $W^{<\omega}$를 정렬할 수 있다. $W$의 유한열에 대하여
$$
\begin{aligned}
&g\bigl((k_1, e_1), \dots, (k_n, e_n)\bigr) \\
&\quad = \sum_{j=1}^{n} r(k_j)\, e_j
\end{aligned}
$$
로 $g : W^{<\omega} \to X$를 정한다. 길이가 $0$인 열의 값은 $0_X$이다. $g$의 상이 조밀하다는 것을 보이면 (3)의 (i)에 의해 끝난다.

$x \in X$이고 $\varepsilon > 0$이라 하자. 가정에 의해 $\lVert x - \sum_{j=1}^{n} \alpha_j e_j \rVert_X < \varepsilon / 2$인 정수 $n \ge 0$과 $\alpha_j \in \mathbb{K}$, $e_j \in E$가 있다. $j = 1, \dots, n$마다 $|\alpha_j - r(k_j)|\, (\lVert e_j \rVert_X + 1) < \varepsilon / (2n)$인 가장 작은 자연수 $k_j$를 잡으면
$$
\begin{aligned}
&\Bigl\lVert x - \sum_{j=1}^{n} r(k_j)\, e_j \Bigr\rVert_X \\
&\quad \le \Bigl\lVert x - \sum_{j=1}^{n} \alpha_j e_j \Bigr\rVert_X \\
&\qquad + \sum_{j=1}^{n} |\alpha_j - r(k_j)|\, \lVert e_j \rVert_X \\
&\quad < \varepsilon
\end{aligned}
$$
이다. $n = 0$이면 둘째 합이 없고 $\lVert x \rVert_X < \varepsilon / 2$이다.

**(6).** $E = \{e_s : s \in I\}$는 $s$를 $e_s$로 보내는 사상의 상이므로 (3)의 (i)에 의해 정렬할 수 있다. [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (2)에 의해 $\operatorname{span}_{\mathbb{K}} E = \mathrm{c}_{00}(I)$이고, 같은 항목의 (4)에 의해 이것은 $\ell^p(I)$($1 \le p < \infty$)와 $\mathrm{c}_0(I)$에서 조밀하다. (5)를 쓴다.

**(7).** [[sizes-of-function-sets-between-infinite-sets|무한집합 사이의 함수 전체의 크기]]의 (6)에 의해 $|\mathbb{R}^{\mathbb{N}}| = |\mathbb{R}|$이므로 $\mathbb{R}^{\mathbb{N}}$을 정렬할 수 있다. $\mathbb{K}^{\mathbb{N}}$도 정렬할 수 있다. $\mathbb{K} = \mathbb{C}$이면 수열 $(z_n)$을 실수부의 열과 허수부의 열의 순서쌍으로 보내는 사상 $\mathbb{C}^{\mathbb{N}} \to \mathbb{R}^{\mathbb{N}} \times \mathbb{R}^{\mathbb{N}}$이 단사이고 오른쪽을 (4)에 의해 정렬할 수 있기 때문이다. $\ell^\infty(\mathbb{N})$은 $\mathbb{K}^{\mathbb{N}}$의 부분집합이므로 정렬할 수 있다.

$X$가 가분 노름공간이고 $s$가 $X$에서 조밀한 수열이라 하자. $\varphi \in \mathscr{L}(X, \mathbb{K})$를 수열 $(\varphi(s(k)))$로 보내는 사상 $\mathscr{L}(X, \mathbb{K}) \to \mathbb{K}^{\mathbb{N}}$은 단사이다. 실제로 $\varphi$와 $\psi$의 값이 모든 $s(k)$에서 같으면 $\operatorname{Ker}(\varphi - \psi)$는 조밀한 닫힌집합이므로([[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (5)) $X$이다. 따라서 $\mathscr{L}(X, \mathbb{K})$를 정렬할 수 있다. 끝 문장은 (1)의 (ii)이다.
:::

## 예시와 반례

:::example[이산 거리를 준 집합]
집합 $S$에 이산 거리를 주면 $S$의 조밀한 부분집합은 $S$ 하나뿐입니다. $x \in S$마다 $d(x, a) < 1$, 곧 $a = x$인 점 $a$가 들어 있어야 하기 때문입니다. 따라서 이 거리공간이 정렬 가분인 것은 정확히 $S$를 정렬할 수 있을 때입니다. 가분인 것은 정확히 $S$가 공집합이 아닌 가산집합일 때이므로, 두 말의 차이가 그대로 드러납니다.
:::

:::example[가분이 아니면서 정렬 가분인 노름공간]
[[countable-ordinals|가산 서수 전체의 집합]]을 $W$라 합시다. $W$는 정렬할 수 있고 비가산입니다(같은 항목의 (1)). (6)에 의해 $\ell^2(W)$는 정렬 가분입니다. 그러나 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (7)의 (ii)에 의해 가분은 아닙니다. 이 강의의 정리들은 선택 공리 없이도 가분보다 넓은 범위에서 성립합니다.
:::

:::counterexample[조밀한 집합이 비껴가는 닫힌집합]
$\mathbb{R}$에서 $D = \mathbb{Q}$는 조밀하고 정렬할 수 있습니다. 닫힌집합 $F = \{\sqrt{2}\}$에 대하여 $D \cap F = \emptyset$이므로 (2)의 규칙 $\min(D \cap F)$는 아무 점도 주지 않습니다. (2)에서 $U$가 열린집합이라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[노름공간 $X$가 정렬 가분이고 $M$이 $X$의 유한차원 부분공간이면 $M$은 정렬 가분인가? $X$가 정렬 가분이라는 가정이 필요한가?]
$M$은 정렬 가분이고, 그 가정은 필요 없습니다. 유한차원인 노름공간은 가분이므로([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)의 (i)) (1)의 (i)에 의해 정렬 가분입니다.
:::

:::check[두 노름이 한 벡터공간 위에서 동치이고 한쪽으로 정렬 가분이면 다른 쪽으로도 그런가?]
그렇습니다. 동치인 두 노름은 같은 위상을 정하므로([[normed-space|노름공간]]의 (9)의 (i)) 항등사상이 연속인 전사이고, (3)의 (ii)를 쓰면 됩니다. 같은 집합 $D$를 그대로 써도 됩니다.
:::
