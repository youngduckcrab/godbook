---
title: 바나흐 공간
title_en: Banach Spaces
aliases: [바나흐, 바나흐 공간의 정의, Banach space]
kind: definition
field: functional-analysis
msc: ["46B20", "46A30", "03E25"]
level: undergrad
summary: 노름이 정하는 거리가 칸토어 완비인 노름공간을 바나흐 공간이라 부른다. 코시 수열로 정하는 보통의 정의와의 관계, 닫힌 부분공간과 바나흐인 부분공간, 좌표공간, 두 공간의 곱, 노름을 상수배 안에서 바꾸거나 전단사 선형사상으로 옮긴 공간을 다룬다.
requires: [normed-space, cantor-complete-metric-space, metric-space, open-ball, topology-examples, complete-metric-space, cauchy-sequence-in-metric-space, sequence-in-a-space, convergence-in-metric-spaces, closed-set, closure-in-a-metric-space, interior-and-closure, dense-subset, diameter, choice-function, injective-surjective-bijective, inverse-function, lipschitz-map, metric-space-examples, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, finite-sums-in-a-ring, linear-maps-over-a-field, standard-inner-product, standard-complex-inner-product, norm-in-inner-product-space, norm-in-complex-inner-product-space, cauchy-schwarz-inequality, complex-cauchy-schwarz-inequality, archimedean-property, order-properties-of-reals, recursion-theorem]
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "2절 Hilbert Spaces, Definition 2.0.1 과 그 뒤 문단 (p.5); 1절 Completeness and its Consequences, Theorem 1.0.2 의 (i), (ii)와 그 뒤 문단 (p.4); 4절 4.0.1 (iv) (p.8)"
    checked: original
    note: "바나흐 공간을 노름의 거리가 'σ-complete' 인 노름공간으로 정하는 출처의 정의이고, 이 항목의 정의와 같다('칸토어 완비'라는 이름은 cantor-complete-metric-space 의 메모를 볼 것). 출처는 가산 선택 공리가 있으면 보통의 정의와 같다고 적고, 유한차원 내적공간은 유계 닫힌집합이 콤팩트이므로 힐베르트 공간이라고 적는다. (4)의 𝕂ⁿ 이 그 경우이고, 이 항목의 증명은 콤팩트성 대신 좌표마다 한 점으로 좁혀 간다. 4.0.1 (iv)는 유한차원 내적공간이 선택 없이 σ-complete 라고 다시 적는다. Theorem 1.0.2 의 (ii)에서 (i)이 나온다는 것과 닫힌 부분집합에 관한 뒤 문단이 (3)의 두 문장을 거리공간에서 적은 것이다."
  - ref: arcozzi-functional-analysis
    loc: "1.1.2 Complete metric spaces and Banach spaces, 바나흐 공간의 정의 (p.5)"
    checked: original
    note: "출처는 노름이 정하는 거리로 완비인 노름공간을 바나흐 공간이라 하고, 완비를 모든 코시 수열이 수렴한다는 뜻으로 쓴다(p.3). 이 항목의 정의와 다르며, 두 정의의 관계가 (1)과 (2)이다."
  - ref: lebl-basic-analysis
    loc: "7.4.1 Cauchy sequences and completeness, Proposition 7.4.4 (p.279), Proposition 7.4.6 (p.280)"
    checked: original
    note: "ℝⁿ 이 코시 수열의 뜻으로 완비라는 것과, 그런 완비인 거리공간의 닫힌 부분집합이 완비라는 것이다. (4)와 (3)의 (i)을 코시 수열의 뜻으로 적은 것이다."
  - ref: sandoval-romero-measure-and-integration
    loc: "7.3 The spaces Lᵖ, 바나흐 공간의 정의 (p.208)"
    checked: original
    note: "모든 코시 수열이 수렴하는 노름공간을 바나흐 공간이라 한다. 이 항목의 정의와의 관계는 (1)과 (2)이다."
  - ref: trench-real-analysis
    loc: "8.1 Introduction to Metric Spaces, 연습문제 8.1.29 (a), trench_real_analysis.tex:38002–38005"
    checked: original
    note: "1 이상인 p 에 대하여 p-노름을 준 ℝⁿ 이 코시 수열의 뜻으로 완비임을 보이라는 문제이다. p = 2 이면 (4)의 좌표공간이고, 예시 '좌표가 둘인 공간의 다른 노름'은 p = 1 이고 좌표가 둘인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$, 노름공간, 노름이 정하는 거리, 노름공간의 부분공간과 곱, 동치인 노름은 [[normed-space|노름공간]]의 것이고, 칸토어 완비는 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 것이다. "완비"는 [[complete-metric-space|완비 거리공간]]의 뜻, 곧 모든 코시 수열이 수렴한다는 뜻이다. 선형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다.

**바나흐 공간.** $\mathbb{K}$ 위의 노름공간 $X$가 **바나흐 공간**(Banach space)인 것은 정확히 노름이 정하는 거리를 준 거리공간 $(X, d_X)$가 칸토어 완비일 때이다. 이때 $\lVert \cdot \rVert_X$로 $X$가 바나흐 공간이라고도 한다.

다음이 성립한다. 아래에서 $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이다.

1. (코시 수열) $X$가 바나흐 공간이면 $X$는 완비이다. 곧 $X$의 모든 코시 수열은 $X$의 점으로 수렴한다.
2. (코시 수열로 정한 정의와의 관계) 값 전체의 집합이 $X$에서 [[dense-subset|조밀한]] 수열 $\mathbb{N} \to X$가 있거나 $X$에 [[choice-function|선택함수]]가 있으면, $X$가 바나흐 공간인 것은 정확히 $X$가 완비일 때이다.
3. (부분공간) $W$가 $X$의 부분공간이라 하자.
   - (i) $X$가 바나흐 공간이고 $W$가 $X$의 닫힌집합이면 $W$는 바나흐 공간이다.
   - (ii) $W$가 바나흐 공간이면, $X$가 바나흐 공간이 아니더라도 $W$는 $X$의 닫힌집합이다.
4. (스칼라와 좌표공간) $\{0_X\}$는 바나흐 공간이다. $\mathbb{K}$는 절댓값을 노름으로 하여 바나흐 공간이고, 자연수 $n$에 대하여 $\mathbb{K}^n$은 표준내적이 정하는 노름으로 바나흐 공간이다.
5. (곱) $X$와 $Y$가 바나흐 공간이면 $X \times Y$는 바나흐 공간이다.
6. (전단사 선형사상으로 옮기기) $T : X \to Y$가 전단사인 선형사상이고 양의 실수 $c$, $C$가 있어 모든 $x \in X$에서
   $$
   c\, \lVert x \rVert_X \le \lVert Tx \rVert_Y \le C\, \lVert x \rVert_X
   $$
   라 하자. $X$가 바나흐 공간인 것은 정확히 $Y$가 바나흐 공간일 때이다. 특히 한 벡터공간 위의 두 노름이 동치이면, 한 노름으로 바나흐 공간인 것은 정확히 다른 노름으로 바나흐 공간일 때이다.
:::

:::english
The convention on scalars $\mathbb{K}$, normed spaces, the metric given by a norm, subspaces and products of normed spaces, and equivalent norms are as in the entry on normed spaces, and Cantor completeness is as in the entry on Cantor complete metric spaces. "Complete" is meant in the sense of the entry on complete metric spaces, that is, every Cauchy sequence converges. Linear maps are as in the entry on linear maps over a field and their kernels.

**Banach spaces.** A normed space $X$ over $\mathbb{K}$ is a **Banach space** exactly when the metric space $(X, d_X)$ with the metric given by the norm is Cantor complete. We also say that $X$ is a Banach space with $\lVert \cdot \rVert_X$.

The following hold. Below, $X$ and $Y$ are normed spaces over $\mathbb{K}$.

1. (Cauchy sequences) If $X$ is a Banach space, then $X$ is complete. That is, every Cauchy sequence in $X$ converges to a point of $X$.
2. (Relation to the definition by Cauchy sequences) If there is a sequence $\mathbb{N} \to X$ whose set of values is dense in $X$, or if $X$ has a choice function, then $X$ is a Banach space exactly when $X$ is complete.
3. (Subspaces) Let $W$ be a subspace of $X$.
   - (i) If $X$ is a Banach space and $W$ is a closed set of $X$, then $W$ is a Banach space.
   - (ii) If $W$ is a Banach space, then $W$ is a closed set of $X$, even if $X$ is not a Banach space.
4. (Scalars and coordinate spaces) $\{0_X\}$ is a Banach space. $\mathbb{K}$ is a Banach space with the absolute value as norm, and for a natural number $n$, $\mathbb{K}^n$ is a Banach space with the norm given by the standard inner product.
5. (Products) If $X$ and $Y$ are Banach spaces, then $X \times Y$ is a Banach space.
6. (Transport by a bijective linear map) Let $T : X \to Y$ be a bijective linear map and suppose there are positive real numbers $c$, $C$ such that
   $$
   c\, \lVert x \rVert_X \le \lVert Tx \rVert_Y \le C\, \lVert x \rVert_X
   $$
   for all $x \in X$. Then $X$ is a Banach space exactly when $Y$ is a Banach space. In particular, if two norms on one vector space are equivalent, then it is a Banach space with one of them exactly when it is a Banach space with the other.
:::

## 직관

벡터가 함수나 수열인 공간에서는 답을 한 번에 적지 못하고 점점 나은 근사를 만들어 가는 일이 많습니다. 근사가 서로 한없이 가까워질 때 그 끝에 정말로 벡터가 하나 있다는 보장이 필요합니다. 바나흐 공간은 그런 보장이 있는 노름공간입니다.

많은 책은 이 보장을 코시 수열로 적습니다. 이 강의는 점의 수열 대신 갈수록 작아지는 닫힌집합의 감소열로 적습니다. 실제로 쓸 때 근사가 "이 조건을 만족하는 벡터 전체"처럼 집합으로 주어지는 일이 많고, 그때 집합마다 벡터를 하나씩 고르지 않고도 끝에 있는 벡터를 얻을 수 있기 때문입니다. (1)에 의해 이 정의를 쓰면 코시 수열도 모두 수렴합니다. 거꾸로 코시 수열이 모두 수렴한다는 것만 알 때에는 (2)의 조건 가운데 하나가 있으면 바나흐 공간이라고 할 수 있습니다. 조밀한 수열이 있는 공간에서는 두 정의가 같은 말입니다.

(3)은 부분공간에서 닫혀 있다는 것과 바나흐라는 것이 거의 같은 말임을 보여 줍니다. 전체가 바나흐이면 정확히 같은 말이고, (ii)는 전체에 대해 아무것도 몰라도 됩니다. 스스로 구멍이 없는 부분공간은 어떤 큰 공간 안에 놓여도 바깥의 점으로 새어 나가지 않습니다.

## 증명

:::proof
**(1).** 칸토어 완비인 거리공간은 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (2)에 의해 완비이다.

**(2).** $X$가 바나흐 공간이면 (1)에 의해 완비이다. $X$가 완비이면 조밀한 수열이 있는 경우에는 같은 항목의 (3), 선택함수가 있는 경우에는 (4)에 의해 칸토어 완비이다.

**(3).** [[normed-space|노름공간]]의 (5)의 (i)에 의해 $W$의 노름이 정하는 거리는 $d_X$의 부분공간 거리이다. 따라서 두 문장은 칸토어 완비인 거리공간의 (5)의 (i)과 (ii)이다.

**(4).** 한 점으로 된 거리공간은 칸토어 완비인 거리공간의 (10)에 의해 칸토어 완비이다. $\mathbb{K}$의 노름이 정하는 거리는 노름공간의 (4)의 (i)에 의해 보통 거리나 복소평면의 거리이므로, 칸토어 완비인 거리공간의 (7)에 의해 칸토어 완비이다.

$\mathbb{K}^n$의 표준기저를 $e_1, \dots, e_n$이라 하고 $\lVert \cdot \rVert$를 표준내적이 정하는 노름이라 하자. 모든 $x = (x_1, \dots, x_n) \in \mathbb{K}^n$과 $k \in \{1, \dots, n\}$에서
$$
|x_k| \le \lVert x \rVert \le \sum_{j=1}^{n} |x_j|
$$
이다. $x_k = \langle x, e_k \rangle$이고($\mathbb{K} = \mathbb{R}$이면 [[standard-inner-product|ℝⁿ 의 표준내적]]의 (2), $\mathbb{K} = \mathbb{C}$이면 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (2)) $\lVert e_k \rVert = 1$이므로 첫 부등식은 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)와 [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]]의 (2)이고, 둘째 부등식은 $x = \sum_{j=1}^{n} x_j e_j$([[basis-over-a-field|체 위의 기저와 좌표]]의 (4))에 노름공간의 (1)의 (iii)을 쓴 것이다.

$(K_m)$을 $\mathbb{K}^n$의 공집합이 아니고 유계인 닫힌집합의 감소열이라 하고 $\delta_m = \operatorname{diam} K_m$이 $0$으로 수렴한다고 하자. $k \in \{1, \dots, n\}$에 대하여 $A^k_m = \{x_k : x \in K_m\}$은 $\mathbb{K}$의 공집합이 아닌 부분집합이고 $m$에 대하여 감소한다. $x, y \in K_m$이면 $|x_k - y_k| \le \lVert x - y \rVert \le \delta_m$이므로 $A^k_m$은 유계이고 $\operatorname{diam} A^k_m \le \delta_m$이다([[diameter|지름]]의 (1), (2)의 (iii)). $\mathbb{K}$가 칸토어 완비이므로 칸토어 완비인 거리공간의 (1)에 의해 모든 $\overline{A^k_m}$에 드는 점이 하나 있고 하나뿐이다. 이 점을 $p_k$라 하면 $p = (p_1, \dots, p_n) \in \mathbb{K}^n$이 정해진다. 같은 (1)의 (ii)에 의해 모든 $m$과 $x \in K_m$에서 $|x_k - p_k| \le \delta_m$이므로
$$
\lVert x - p \rVert \le \sum_{k=1}^{n} |x_k - p_k| \le n\, \delta_m
$$
이다. $m$을 고정하고 양의 실수 $\varepsilon$을 잡자. $l \ge m$이고 $n\, \delta_l < \varepsilon$인 $l$이 있고, $K_l$의 점은 $K_m$의 점이면서 $p$와의 거리가 $\varepsilon$보다 작다. [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 $p \in \overline{K_m} = K_m$이다. 따라서 $p$는 모든 $K_m$에 든다.

**(5).** 노름공간의 (7)에 의해 $X \times Y$의 노름이 정하는 거리는 최대 거리이므로 칸토어 완비인 거리공간의 (9)이다.

**(6).** $x, x' \in X$에 대하여 $Tx - Tx' = T(x - x')$이므로 $\lVert Tx - Tx' \rVert_Y \le C\, \lVert x - x' \rVert_X$이고 $\lVert x - x' \rVert_X \le c^{-1} \lVert Tx - Tx' \rVert_Y$이다. 따라서 $T$는 $C$-립시츠이고 $T^{-1}$은 $c^{-1}$-립시츠이며, 칸토어 완비인 거리공간의 (8)에 의해 첫 문장이 성립한다. 한 벡터공간 $V$ 위의 두 노름 $\lVert \cdot \rVert_a$, $\lVert \cdot \rVert_b$가 동치이고 $s$, $s'$이 $\lVert x \rVert_b \le s\, \lVert x \rVert_a$, $\lVert x \rVert_a \le s'\, \lVert x \rVert_b$인 양의 실수이면, 첫째 노름을 준 $V$에서 둘째 노름을 준 $V$로의 항등사상에 $c = s'^{-1}$, $C = s$로 앞의 결과를 쓴다.
:::

## 예시와 반례

:::example[좌표가 둘인 공간의 다른 노름]
$\mathbb{K}^2$는 (4)에 의해 표준내적의 노름으로 바나흐 공간입니다. $(s, t)$에서의 값이 $|s| + |t|$인 노름도 있습니다. (4)의 증명의 부등식에 의해 $\lVert (s, t) \rVert \le |s| + |t| \le 2 \lVert (s, t) \rVert$이므로 두 노름은 동치이고, (6)에 의해 $\mathbb{K}^2$는 이 노름으로도 바나흐 공간입니다. 벡터 $(3, 4)$의 크기는 첫째 노름으로 $5$, 둘째 노름으로 $7$입니다.
:::

:::counterexample[어떤 번호 뒤의 항이 모두 0인 수열의 공간]
$X$를 유계인 실수열 전체의 벡터공간이라 하고 $\lVert x \rVert_X = \sup\{|x(k)| : k \in \mathbb{N}\}$으로 둡시다. 이것은 노름입니다. $W$를 어떤 번호 뒤의 항이 모두 $0$인 수열 전체라 하면 $W$는 부분공간입니다. $n$번째까지의 항이 $1, 1/2, \dots, 1/n$이고 나머지가 $0$인 수열 $w_n \in W$를 생각합시다. $k$번째 항이 $1/k$인 수열을 $w$라 하면 $\lVert w_n - w \rVert_X = 1/(n + 1)$이므로 $(w_n)$은 $X$에서 $w$로 수렴하지만 $w \notin W$입니다. $W$는 닫힌집합이 아니므로 (3)의 (ii)에 의해 바나흐 공간이 아닙니다.
:::

## 확인 질문

:::check[바나흐 공간 $X$의 두 부분공간 $W_1$, $W_2$가 닫힌집합이면 $W_1 \cap W_2$는 바나흐 공간인가?]
그렇습니다. 두 닫힌집합의 교집합은 닫힌집합이고, 두 부분공간의 교집합은 부분공간입니다. (3)의 (i)을 쓰면 됩니다.
:::

:::check[노름공간 $X$에서 $0_X$가 아닌 벡터 $v$를 잡고 $L = \{\alpha v : \alpha \in \mathbb{K}\}$라 하자. $X$가 바나흐 공간인지 모를 때에도 $L$이 $X$의 닫힌집합이라고 할 수 있는가?]
그렇습니다. $\alpha$를 $\alpha v$로 보내는 사상 $\mathbb{K} \to L$은 전단사인 선형사상이고 $\lVert \alpha v \rVert_X = \lVert v \rVert_X\, |\alpha|$이므로 (6)을 $c = C = \lVert v \rVert_X$로 쓸 수 있습니다. (4)에 의해 $\mathbb{K}$가 바나흐 공간이므로 $L$도 바나흐 공간이고, (3)의 (ii)에 의해 닫힌집합입니다.
:::
