---
title: 부분집합 위의 매끄러운 사상
title_en: "Smooth Maps on Subsets of Euclidean Space"
aliases: ["매끄러운 사상", "매끄러운 미분동형", "매끄러운 연장", "smooth map", "smooth diffeomorphism"]
kind: definition
field: real-analysis
msc: ["58C25", "57R35"]
level: undergrad
summary: "ℝᴺ 의 부분집합 X 위의 사상은 X 의 점마다 그 둘레의 열린집합까지 매끄럽게 늘릴 수 있을 때 매끄럽다고 한다. 열린집합 위의 뜻과 같다는 것, 연속, 성분·연산·합성·제한·국소성, 매끄러운 미분동형, 한 변수 함수와의 관계를 진술한다."
requires: [euclidean-metric-on-rn, metric-space-examples, open-set-in-metric-space, continuous-map, k-times-continuously-differentiable, continuity-of-maps-into-rn, rn-identifications-and-concatenation, injective-surjective-bijective, inverse-function, diffeomorphism-of-open-sets, invertible-linear-maps, homeomorphism, linear-map, subspace-topology, interval, higher-derivative, subspace-and-continuity, partial-derivative, inverse-function-theorem, rules-for-k-times-continuously-differentiable-maps, derivative-in-one-variable-and-total-derivative, exponential-function, derivatives-of-cosine-and-sine]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "2장 첫머리(2.1절 앞), p. 41; Theorem 1.2, p. 24"
    checked: original
    note: "출처는 ℝⁿ 의 부분집합 사이의 사상을 점마다 둘레의 열린집합으로 매끄럽게 늘릴 수 있을 때 매끄럽다고 하고, 양쪽이 매끄러운 위상동형사상을 미분동형이라 한다. 이 항목의 정의는 이것을 따르되 매끄럽다를 모든 자연수 k 에서 k번 연속미분가능하다는 것으로 쓴다. 미분동형의 정의에서는 연속을 따로 요구하지 않고 (2)에서 얻는다. 출처는 이런 사상과 미분동형이 합성에 대해 닫혀 있다는 것을 1장의 결과로 쉽게 확인할 수 있다고 적고((5)), 열린집합 사이의 매끄러운 사상의 역함수 정리는 Theorem 1.2 이다((1)의 (iii)). 이 항목의 증명은 이 사이트의 k번 연속미분가능한 사상의 규칙과 다변수 역함수 정리에서 쓴 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$N$, $P$, $Q$는 자연수이고 $\mathbb{R}^N$ 등에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]], $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. 성분 함수 $f_j$와 $f + h$, $uv$, $uf$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 것이고, 이어 붙인 벡터 $x \frown y$와 실수 $t$에 대한 $te_1 \in \mathbb{R}^1$은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. 아래에서 $X \subseteq \mathbb{R}^N$, $Y \subseteq \mathbb{R}^P$이다.

**열린집합 위의 매끄러운 사상.** $W \subseteq \mathbb{R}^N$이 열린집합일 때, 사상 $F : W \to \mathbb{R}^P$가 **매끄럽다**(smooth)는 것은 정확히 모든 자연수 $k$에서 $F$가 $k$번 연속미분가능할 때이다.

**부분집합 위의 매끄러운 사상.** 사상 $f : X \to \mathbb{R}^P$가 **매끄럽다**는 것은 정확히, 모든 $p \in X$에 대하여 $p$를 품는 열린집합 $W \subseteq \mathbb{R}^N$과 매끄러운 사상 $F : W \to \mathbb{R}^P$가 있어 모든 $x \in W \cap X$에서 $F(x) = f(x)$일 때이다. 이런 $F$를 $f$의 $p$ 근방에서의 **매끄러운 연장**이라 한다. $X$가 열린집합이면 두 정의는 아래 (1)에 의해 같다. 사상 $f : X \to Y$가 매끄럽다는 것은 $f$를 $X$에서 $\mathbb{R}^P$로의 사상으로 본 것이 매끄럽다는 뜻이고, 실숫값 함수 $u : X \to \mathbb{R}$가 매끄럽다는 것은 $x$에서의 값이 $u(x)e_1$인 사상 $X \to \mathbb{R}^1$이 매끄럽다는 뜻이다. $A \subseteq \mathbb{R}$일 때 사상 $\gamma : A \to \mathbb{R}^P$(또는 실함수 $\gamma : A \to \mathbb{R}$)가 매끄럽다는 것은 $te_1$에서의 값이 $\gamma(t)$인 $\{te_1 : t \in A\} \subseteq \mathbb{R}^1$ 위의 사상이 매끄럽다는 뜻이다.

**매끄러운 미분동형.** [[injective-surjective-bijective|전단사]] $f : X \to Y$가 **매끄러운 미분동형**(smooth diffeomorphism)이라는 것은 정확히 $f$와 [[inverse-function|역함수]] $f^{-1} : Y \to X$가 모두 매끄러울 때이다.

다음이 성립한다.

1. (열린집합 위에서)
   - (i) $X$가 $\mathbb{R}^N$의 열린집합이면, $f : X \to \mathbb{R}^P$가 부분집합 위의 사상으로서 매끄러운 것은 정확히 열린집합 위의 사상으로서 매끄러울 때이다.
   - (ii) $P = N$이고 $X$, $Y$가 $\mathbb{R}^N$의 열린집합이면, $f : X \to Y$가 매끄러운 미분동형인 것은 정확히 모든 자연수 $k$에서 $f$가 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 뜻으로 $k$번 연속미분가능한 미분동형일 때이다.
   - (iii) $U \subseteq \mathbb{R}^N$이 열린집합이고 $g : U \to \mathbb{R}^N$이 매끄러우며 $p \in U$에서 전미분 $Dg(p)$가 [[invertible-linear-maps|가역]]이라 하자. 그러면 $U$의 주어진 부분집합 $O$가 $p$를 품는 열린집합일 때, $p$를 품고 $O$에 포함된 열린집합 $V$가 있어 $g(V)$는 열린집합이고, $x$에서의 값이 $g(x)$인 함수 $V \to g(V)$는 매끄러운 미분동형이다.
2. (연속) 매끄러운 사상은 연속이다. 매끄러운 미분동형은 [[homeomorphism|위상동형사상]]이다.
3. (성분) $f : X \to \mathbb{R}^P$가 매끄러운 것은 정확히 모든 $j \in \{1, \dots, P\}$에서 $f_j : X \to \mathbb{R}$가 매끄러울 때이다. $f : X \to \mathbb{R}^P$, $h : X \to \mathbb{R}^Q$에 대하여 $x$에서의 값이 $f(x) \frown h(x)$인 사상 $f \frown h$가 매끄러운 것은 정확히 $f$와 $h$가 모두 매끄러울 때이다.
4. (연산) $f, h : X \to \mathbb{R}^P$와 $u, v : X \to \mathbb{R}$가 매끄럽고 $\alpha$가 실수이면 $f + h$, $\alpha f$, $uf$, $u + v$, $\alpha u$, $uv$는 매끄럽다. 모든 $x \in X$에서 $u(x) \ne 0$이면 $x$에서의 값이 $u(x)^{-1}$인 함수도 매끄럽다. 상수 사상과, [[linear-map|선형사상]] $\mathbb{R}^N \to \mathbb{R}^P$를 $X$로 제한한 사상은 매끄럽다.
5. (합성) $Z \subseteq \mathbb{R}^Q$이고 $f : X \to Y$와 $g : Y \to Z$가 매끄러우면 $g \circ f : X \to Z$는 매끄럽다. 항등사상 $i_X$는 매끄러운 미분동형이고, 매끄러운 미분동형의 역함수와 합성은 매끄러운 미분동형이다.
6. (제한) $f : X \to Y$가 매끄럽고 $X' \subseteq X$이면 $f|_{X'}$은 매끄럽다. $f$가 매끄러운 미분동형이면 $x$에서의 값이 $f(x)$인 함수 $X' \to f(X')$도 매끄러운 미분동형이다.
7. (국소성) 사상 $f : X \to \mathbb{R}^P$에 대하여, 모든 $p \in X$에 $p$를 품고 $X$에서 [[subspace-topology|열린]] 부분집합 $X_p$가 있어 $f|_{X_p}$가 매끄러우면 $f$는 매끄럽다.
8. (한 변수) $I$가 $\mathbb{R}$의 열린집합인 [[interval|구간]]이라 하자.
   - (i) 실함수 $\theta : I \to \mathbb{R}$가 매끄러운 것은 정확히 $\theta$가 [[higher-derivative|고계 도함수]]의 뜻으로 무한 번 미분가능할 때이다. 사상 $\gamma : I \to \mathbb{R}^P$가 매끄러운 것은 정확히 모든 $j$에서 $\gamma_j$가 무한 번 미분가능할 때이다.
   - (ii) $A \subseteq \mathbb{R}$이고 $\theta : A \to \mathbb{R}$와 $u : X \to \mathbb{R}$가 매끄러우며 모든 $x \in X$에서 $u(x) \in A$이면, $x$에서의 값이 $\theta(u(x))$인 함수 $\theta \circ u : X \to \mathbb{R}$는 매끄럽다. $\theta$ 대신 매끄러운 사상 $\gamma : A \to \mathbb{R}^P$이어도 $\gamma \circ u$는 매끄럽다.
   - (iii) 다항식의 꼴 $c_0 + c_1t + \cdots + c_rt^r$로 주어지는 함수, $\exp$, $\cos$, $\sin$은 $\mathbb{R}$ 위에서 매끄럽고, $t$에서의 값이 $\sqrt{t}$인 함수는 $\{t \in \mathbb{R} : t > 0\}$ 위에서 매끄럽다.
:::

:::english
Let $X \subseteq \mathbb{R}^N$ and $Y \subseteq \mathbb{R}^P$. A map from an open set $W \subseteq \mathbb{R}^N$ to $\mathbb{R}^P$ is **smooth** if it is $k$ times continuously differentiable for every natural number $k$. A map $f : X \to \mathbb{R}^P$ on an arbitrary subset is **smooth** if every $p \in X$ has an open neighbourhood $W$ in $\mathbb{R}^N$ and a smooth $F : W \to \mathbb{R}^P$ agreeing with $f$ on $W \cap X$ (a smooth extension near $p$). Maps into $Y$ and real-valued functions are judged as maps into $\mathbb{R}^P$ and $\mathbb{R}^1$, and maps on $A \subseteq \mathbb{R}$ as maps on $\{te_1 : t \in A\}$. A bijection $f : X \to Y$ is a **smooth diffeomorphism** if $f$ and $f^{-1}$ are smooth.

1. (Open sets) (i) On an open $X$ the two notions of smoothness agree. (ii) A map between open subsets of $\mathbb{R}^N$ is a smooth diffeomorphism exactly when it is a $k$ times continuously differentiable diffeomorphism for every $k$. (iii) If $g : U \to \mathbb{R}^N$ is smooth on an open set and $Dg(p)$ is invertible, then inside any open $O \subseteq U$ containing $p$ there is an open $V$ containing $p$ such that $g(V)$ is open and $g : V \to g(V)$ is a smooth diffeomorphism.
2. (Continuity) Smooth maps are continuous; smooth diffeomorphisms are homeomorphisms.
3. (Components) A map is smooth exactly when its components are; $f \frown h$ is smooth exactly when $f$ and $h$ are.
4. (Operations) Sums, scalar multiples and products of smooth maps and functions are smooth, and so is the reciprocal of a smooth function without zeros. Constants and restrictions of linear maps are smooth.
5. (Composition) Composites of smooth maps are smooth. Identities, inverses and composites of smooth diffeomorphisms are smooth diffeomorphisms.
6. (Restriction) Restrictions of smooth maps are smooth, and a smooth diffeomorphism restricts to one from $X'$ onto $f(X')$.
7. (Locality) A map that is smooth on a relatively open neighbourhood of each point of $X$ is smooth.
8. (One variable) Let $I$ be an open interval. (i) A real function on $I$ is smooth exactly when it is infinitely differentiable; a curve, when all its components are. (ii) If $\theta$ is smooth on $A \subseteq \mathbb{R}$ and $u : X \to \mathbb{R}$ is smooth with values in $A$, then $\theta \circ u$ is smooth; likewise for maps $A \to \mathbb{R}^P$. (iii) Polynomial functions, $\exp$, $\cos$, $\sin$ are smooth on $\mathbb{R}$, and the square root is smooth on the positive reals.
:::

## 직관

미분은 점 둘레의 모든 방향으로 조금씩 움직여 보아야 정해집니다. 그래서 곡선이나 구면처럼 둘레가 비어 있는 집합 $X$ 위의 함수에는 전미분을 바로 말할 수 없습니다. 여기서는 $X$의 점마다 그 둘레의 열린집합까지 매끄럽게 늘릴 수 있는 함수를 매끄럽다고 부릅니다. 매끄러운 함수를 $X$로 제한한 것만 매끄럽다고 하는 셈이고, 다만 늘리는 일은 점마다 따로 해도 됩니다.

연장은 하나로 정해지지 않습니다. 그래서 연장의 전미분을 $f$의 미분이라고 부르지 않습니다. 대신 "매끄럽다"는 성질만 쓰면 합성과 제한이 자유로워집니다. 증명은 모두 점 하나를 잡고, 그 둘레에서 연장끼리 같은 연산을 하는 것으로 끝납니다.

## 증명

:::idea
열린집합 위의 일은 모든 자연수 $k$에 대한 $k$번 연속미분가능의 규칙을 그대로 쓴다. 다만 $k$번 연속미분가능이 국소적인 성질이라는 것을 먼저 보인다. 부분집합 위의 일은 점마다 연장을 잡아 열린집합 위의 일로 바꾼다. 역함수 정리는 $k$마다 다른 열린집합을 줄 수 있으므로, 열린집합을 한 번만 잡고 그 위에서 모든 $k$를 다룬다.
:::

:::hint
(1)의 (i)에서 어려운 쪽은 "점마다 매끄러운 연장이 있으면 $f$ 자신이 $k$번 연속미분가능하다"이다. $k$에 대한 귀납법으로, 편도함수는 한 점의 둘레만으로 정해진다는 것을 써 보라.
:::

:::proof
**국소성의 보조 주장.** $U \subseteq \mathbb{R}^N$이 열린집합이고 $k$가 $0$ 이상인 정수이며 $g : U \to \mathbb{R}$라 하자. 모든 $p \in U$에 대하여 $p \in V \subseteq U$이고 $g|_V$가 $k$번 연속미분가능한 열린집합 $V$가 있으면 $g$는 $k$번 연속미분가능하다. 이것을 $k$에 대한 귀납법으로 보인다. $k = 0$이면 $g|_V$가 연속이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (4)에 의해 $g$는 모든 $p$에서 연속이다. $k$에서 성립한다고 하고 모든 $g|_V$가 $k + 1$번 연속미분가능하다고 하자. $k + 1$번 연속미분가능의 정의에 의해 $g|_V$는 연속이므로 $g$는 연속이다. $j \in \{1, \dots, N\}$이면 [[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii)에 의해 $V$의 모든 점에서 $\partial_jg$가 있고 $(\partial_jg)|_V = \partial_j(g|_V)$이며, 이것은 $k$번 연속미분가능하다. 귀납 가정에 의해 $\partial_jg$는 $k$번 연속미분가능하므로 $g$는 $k + 1$번 연속미분가능하다.

**(1).** (i) $X$가 열린집합이라 하자. $f$가 열린집합 위의 사상으로서 매끄러우면 모든 $p$에서 $W = X$, $F = f$로 둔다. 거꾸로 $f$가 부분집합 위의 사상으로서 매끄럽다고 하고 자연수 $k$와 $j \in \{1, \dots, P\}$를 고정한다. $p \in X$에서의 연장 $F : W \to \mathbb{R}^P$에 대하여 $V = W \cap X$는 $p$를 품는 열린집합이고, $f_j|_V = F_j|_V$는 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (3)에 의해 $k$번 연속미분가능하다. 보조 주장에 의해 $f_j$는 $k$번 연속미분가능하다. $j$와 $k$가 임의이므로 $f$는 열린집합 위의 사상으로서 매끄럽다.

(ii) (i)에 의해 $f$와 $f^{-1}$이 매끄럽다는 것은 모든 자연수 $k$에서 둘이 $k$번 연속미분가능하다는 것과 같고, 이것은 $f$가 모든 $k$에서 $k$번 연속미분가능한 미분동형의 정의를 만족한다는 것과 같다.

(iii) $g$는 $1$번 연속미분가능하므로 [[inverse-function-theorem|다변수 역함수 정리]]의 (1), (2), (3)에 의해, $p \in V \subseteq O$이고 $g(V)$가 열린집합이며 $g|_V$가 단사이고 모든 $x \in V$에서 $Dg(x)$가 가역인 열린집합 $V$가 있다. 이 $V$는 $k$와 상관없이 고정한다. 모든 자연수 $k$에서 $g|_V$는 $k$번 연속미분가능하므로 [[diffeomorphism-of-open-sets|열린집합 사이의 미분동형]]의 (2)의 (i)에 의해 함수 $V \to g(V)$는 $k$번 연속미분가능한 미분동형이다. (ii)에 의해 매끄러운 미분동형이다.

**(2).** $f$가 매끄럽고 $p \in X$이며 $F : W \to \mathbb{R}^P$가 $p$ 근방에서의 연장이라 하자. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)에 의해 $F$는 연속이므로 $F|_{W \cap X} = f|_{W \cap X}$는 연속이다. $W \cap X$는 $p$를 품고 $X$에서 열린집합이므로 부분공간 위상과 연속의 (4)에 의해 $f$는 $p$에서 연속이다. 매끄러운 미분동형은 전단사이고 $f$와 $f^{-1}$이 모두 연속이므로 위상동형사상이다. 공역을 $Y$로 보아도 연속인 것은 같은 항목의 (3)이다.

**(3).** $F$가 $f$의 $p$ 근방에서의 연장이면 $F_j$는 $f_j$의 연장이고, $k$번 연속미분가능은 성분마다 정한 것이므로 $F_j$는 매끄럽다. 거꾸로 $j$마다 연장 $F_j : W_j \to \mathbb{R}$가 있으면 $W = W_1 \cap \cdots \cap W_P$는 $p$를 품는 열린집합이고, $W$에서 $F_1, \dots, F_P$를 성분으로 갖는 사상이 $f$의 연장이다. $f \frown h$의 성분은 $f$의 성분과 $h$의 성분을 늘어놓은 것이므로 둘째 문장은 첫째 문장에서 나온다.

**(4).** $p \in X$에서 $f$, $h$, $u$, $v$의 연장을 잡고 그 정의역들의 교집합을 $W$라 하면 모두 $W$에서 정해진다. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)에 의해 연장들의 합, 상수배, 곱은 모든 $k$에서 $k$번 연속미분가능하고, $W \cap X$에서 $f + h$, $\alpha f$, $uf$, $u + v$, $\alpha u$, $uv$와 같다. $u$가 $0$이 되지 않으면, $u$의 연장 $\tilde{u} : W \to \mathbb{R}$에 대하여 $W' = \{x \in W : \tilde{u}(x) \ne 0\}$은 $\tilde{u}$가 연속이므로 열린집합이고 $W \cap X \subseteq W'$이다. 규칙의 (3)에 의해 $1/\tilde{u} : W' \to \mathbb{R}$는 $u$의 역수의 연장이다. 상수 사상과 선형사상은 규칙의 (1)에 의해 $\mathbb{R}^N$ 위에서 매끄럽고, 이것이 모든 점에서 연장이 된다.

**(5).** $p \in X$, $q = f(p)$라 하고 $F : W \to \mathbb{R}^P$를 $f$의 $p$ 근방에서의 연장, $G : V \to \mathbb{R}^Q$를 $g$의 $q$ 근방에서의 연장이라 하자. $F$가 연속이므로 $W' = \{x \in W : F(x) \in V\}$는 $p$를 품는 열린집합이다. 규칙의 (5)에 의해 $G \circ F|_{W'}$은 매끄럽고, $x \in W' \cap X$이면 $F(x) = f(x) \in V \cap Y$이므로 $G(F(x)) = g(f(x))$이다. 항등사상은 (4)에 의해 매끄럽고 역함수가 자기 자신이다. 미분동형의 정의는 $f$와 $f^{-1}$에 대하여 대칭이고, $f$와 $g$가 미분동형이면 $g \circ f$는 전단사이며 $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$이므로 앞의 결과에 의해 두 쪽이 모두 매끄럽다.

**(6).** $p \in X'$에서 $f$의 연장 $F : W \to \mathbb{R}^P$는 $W \cap X' \subseteq W \cap X$에서 $f$와 같다. 둘째 문장은 $f|_{X'}$과 $f^{-1}|_{f(X')}$에 첫째 문장을 쓴 것이다.

**(7).** $p \in X$라 하자. $X_p = O \cap X$인 열린집합 $O \subseteq \mathbb{R}^N$이 있다. $F : W \to \mathbb{R}^P$가 $f|_{X_p}$의 $p$ 근방에서의 연장이면 $F|_{W \cap O}$는 매끄럽고, $(W \cap O) \cap X = W \cap X_p$에서 $f$와 같다.

**(8).** (i) $U_I = \{te_1 : t \in I\}$는 $\mathbb{R}^1$의 열린집합이다([[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 (1)의 (i)). (1)과 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (4)에 의해 $\theta$가 매끄러운 것은 정확히 모든 자연수 $k$에서 $\theta$가 $k$번 미분가능하고 $\theta^{(k)}$가 연속일 때이다. 이것은 $\theta$가 무한 번 미분가능하다는 것을 준다. 거꾸로 무한 번 미분가능하면 [[higher-derivative|고계 도함수]]의 (7)에 의해 모든 $\theta^{(k)}$가 연속이다. $\gamma$에 대해서는 (3)을 쓴다.

(ii) $x$에서의 값이 $u(x)e_1$인 사상 $X \to \{te_1 : t \in A\}$와, $te_1$에서의 값이 $\theta(t)e_1$ 또는 $\gamma(t)$인 사상은 정의에 의해 매끄럽다. (5)를 쓴다.

(iii) 다항식의 꼴은 고계 도함수의 (8)에 의해 무한 번 미분가능하다. [[exponential-function|지수함수]]의 (3)에 의해 $\exp' = \exp$이므로 고계 도함수의 (9)에 의해 $\exp$는 무한 번 미분가능하고, $\cos$와 $\sin$은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)에 의해 그렇다. (i)을 쓴다. 제곱근을 보자. $V = \{te_1 : t > 0\}$은 $\mathbb{R}^1$의 열린집합이고, $g(te_1) = t^2e_1$로 정한 $g : V \to \mathbb{R}^1$은 매끄럽다. $Dg(te_1)e_1 = 2te_1 \ne 0_{\mathbb{R}^1}$이므로 $Dg(te_1)$은 가역이고, 양수의 제곱은 순증가하므로 $g$는 단사이며, $t > 0$이면 $g(\sqrt{t}\,e_1) = te_1$이므로 $g(V) = V$이다. 열린집합 사이의 미분동형의 (2)의 (i)에 의해 $g : V \to V$는 모든 $k$에서 미분동형이고, 그 역함수의 $te_1$에서의 값은 $\sqrt{t}\,e_1$이다.
:::

## 예시와 반례

:::example[반직선 위에서는 매끄러워지는 절댓값]
$A = \{t \in \mathbb{R} : t \ge 0\}$ 위의 함수 $\theta(t) = |t|$는 매끄럽습니다. $t$에서의 값이 $t$인 $\mathbb{R}$ 위의 함수가 모든 점에서 연장이 되기 때문입니다. 같은 식 $|t|$로 $\mathbb{R}$ 위에서 정한 함수는 $0$에서 미분가능하지 않으므로 (8)의 (i)에 의해 매끄럽지 않습니다. 정의역을 줄이면 매끄러워질 수 있다는 것을 보여 주는 예입니다.
:::

:::counterexample[닫힌 반직선의 끝에서 매끄럽지 않은 제곱근]
$A = \{t \in \mathbb{R} : t \ge 0\}$ 위의 $\theta(t) = \sqrt{t}$는 매끄럽지 않습니다. $0$의 근방에서 매끄러운 연장이 있다면 그것은 $0$에서 미분가능하므로, 어떤 실수 $L$에 대하여 $t > 0$이 $0$에 가까워질 때 $t^{-1}\sqrt{t}$가 $L$로 수렴해야 합니다. 그러나 $t = n^{-2}$이면 $t^{-1}\sqrt{t} = n$이고, 이 값은 $n$이 커지면 얼마든지 커집니다. (8)의 (iii)에서 제곱근의 정의역에 $0$을 넣을 수 없는 까닭입니다.
:::

:::counterexample[매끄러운 위상동형사상이지만 미분동형은 아닌 것]
$X = \{x \in \mathbb{R}^2 : x_2 = |x_1|\}$이라 하고 $f : X \to \mathbb{R}^1$을 $f(x) = x_1e_1$로 정합시다. $f$는 선형사상의 제한이므로 매끄럽고, $te_1$에서의 값이 $(t, |t|)$인 역함수도 연속이므로 위상동형사상입니다. 그러나 역함수의 둘째 성분 $|t|$는 $0$에서 미분가능하지 않으므로 $f$는 매끄러운 미분동형이 아닙니다. 꺾인 꼴을 펴는 사상이 한쪽으로만 매끄러운 경우입니다.
:::

## 확인 질문

:::check[$f$의 $p$ 근방에서의 매끄러운 연장이 둘이면 $p$에서의 전미분도 같은가?]
같지 않을 수 있습니다. $X = \{0_{\mathbb{R}^1}\} \subseteq \mathbb{R}^1$이고 $f(0_{\mathbb{R}^1}) = 0_{\mathbb{R}^1}$이면, 실수 $c$마다 $x$에서의 값이 $cx$인 사상이 연장이고 그 전미분은 $h$를 $ch$로 보내므로 $c$마다 다릅니다. $X$가 열린집합이면 연장의 전미분은 $f$ 자신의 전미분과 같습니다.
:::

:::check[$\mathbb{R}^N$의 유한 부분집합 위의 사상은 모두 매끄러운가?]
매끄럽습니다. $X$가 유한하면 각 $p \in X$에 대하여 $W = \mathbb{R}^N - (X - \{p\})$는 열린집합이고 $W \cap X = \{p\}$입니다. 값이 $f(p)$인 상수 사상이 $W$에서의 연장입니다.
:::
