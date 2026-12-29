---
title: 푸앵카레–벤딕손 정리의 일반형
title_en: The Generalized Poincaré–Bendixson Theorem
aliases: [일반화된 푸앵카레 벤딕손 정리, 평면의 ω-극한집합의 분류, 평형점을 품는 ω-극한집합, generalized Poincaré–Bendixson theorem, classification of planar omega-limit sets, limit set with equilibria]
kind: theorem
field: dynamical-systems
msc: ["37E35", "34C05", "37C70"]
level: undergrad
proof: full
summary: "평면에서 콤팩트 집합에 머무는 해의 ω-극한집합에 평형점이 유한 개뿐이면, 그 집합은 평형점 하나이거나, 주기해의 궤도이거나, 평형점들과 양쪽 시각으로 평형점에 다가가는 궤도들로 이루어지거나 가운데 정확히 하나이다. ω-극한집합이 점근 안정인 평형점을 품으면 해는 그 점으로 수렴한다."
requires: [set, subset, function, finite-set, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, interval, derivative-and-monotonicity, derivative-rules, chain-rule, real-power, limit-at-infinity, real-function-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, continuity-of-maps-into-rn, compact-space, heine-borel-in-rn, connected-space, curves-and-mean-value-inequality, continuously-differentiable-map, continuously-differentiable-rules, continuously-differentiable-maps-are-locally-lipschitz, plane-and-complex-plane, equilibrium-and-stability, flow-of-an-autonomous-system, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, poincare-bendixson-theorem]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.3절 The Poincaré–Bendixson theorem, Lemma 7.15 와 Theorem 7.16 (pp.223–224), Theorem 7.16 의 증명과 뒤의 예 (pp.224–225), 'even infinitely many' 의 문단과 그 예 (p.225)"
    checked: original
    note: "출처 Theorem 7.16 은 ω±(x) 가 공집합이 아니고 콤팩트이며 연결이고 평형점이 유한 개일 때, 평형점 하나이거나, 주기해의 궤도이거나, 유한 개의 평형점 x_j 와 ω±(y) ∈ {x_j} 인 닫히지 않은 궤도들로 이루어진다고 진술한다((2), (4)). 출처의 증명은 평형점과 평형점 아닌 점을 함께 품을 때 ω±(y) 가 평형점이 아닌 점을 품으면 y 의 궤도가 주기해의 궤도가 되어 모순임을 보인다. 이 부분은 평형점이 유한 개라는 가정을 쓰지 않으므로, 이 항목은 (1)로 따로 진술한다. 출처는 셋째 경우의 예로 불변인 두 곡선으로 둘러싸인 영역의 벡터장과, 에너지 E(x, y) = y²/2 + x²(x² − 1) 가 줄어드는 벡터장을 든다. 뒤의 것에서는 원점과 두 궤도로 된 8자 모양의 집합이 ω-극한집합이다. 예시 '평형점에 끝없이 들르며 도는 해'는 한 평형점에서 나와 같은 평형점으로 돌아가는 궤도가 ω-극한집합에 든다는 점에서 이 뒤의 예와 같은 종류이고, 방정식은 다르다. 출처 Lemma 7.15 는 ω±(x) 안에서 서로 다른 두 평형점을 정해진 방향으로 잇는 궤도가 많아야 하나라는 것이고, 이어서 같은 평형점을 잇는 궤도는 여럿, 'even infinitely many' 일 수도 있다고 적는다. 이 항목은 이 두 가지를 다루지 않는다."
  - ref: afp-poincare-bendixson
    loc: "poincare_bendixson_general, Poincare_Bendixson.thy:2682–2694; fixed_point_in_ω_limit_set_imp_ω_limit_set_singleton_fixed_point, Poincare_Bendixson.thy:2595–2602"
    checked: original
    note: "이 원본의 poincare_bendixson_general 은 해가 콤팩트 집합 K 에 갇히고 K 의 평형점이 유한 개일 때의 세 갈래이고, 셋째 갈래에서 평형점이 아닌 점이 있다는 것과 ω-극한집합과 α-극한집합이 각각 평형점 하나라는 것을 함께 적는다. 이 항목의 (2)와 같은 꼴이다. 원본은 세 갈래를 '또는'으로 잇고, 이 항목은 정확히 하나라고 진술한다. fixed_point_in_ω_limit_set_imp_ω_limit_set_singleton_fixed_point 는 셋째 갈래에 쓰는 보조정리이다."
  - ref: planetmath-dynamical-systems
    loc: "Poincaré–Bendixson theorem, 34C05-PoincareBendixsonTheorem.tex:41–51"
    checked: original
    note: "출처는 평면의 벡터장에서 공집합이 아니고 콤팩트이며 연결이고 평형점을 유한 개만 품는 ω-극한집합의 세 갈래를 증명 없이 적고, 'The same result holds when replacing omega limit sets by alpha limit sets.' 라고 덧붙인다((4))."
  - ref: lebl-diffyqs
    loc: "8.4절 Limit cycles, Theorem 8.4.1 뒤의 문단 (p.374). 쪽수는 version 6.12 의 PDF"
    checked: original
    note: "출처는 영역에 임계점이 있으면 해가 임계점들과 그것을 잇는 궤도로 된 고리로 다가가거나 한 임계점으로 다가갈 수 있다고 증명 없이 말한다. (2)의 (다)와 (가)가 그 두 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$U$는 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$, 평형점, 점근 안정, "$\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다"는 말은 그 항목의 것이고, $\omega_f(x)$는 [[omega-limit-set|ω-극한집합]]의 것이다. "주기해의 궤도"와 $\omega_{-f}(x)$는 [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]]의 것이다.

(1)과 (2)에서 $K$는 $U$의 콤팩트 부분집합이고 $x \in U$, $t_1 \in I_x$, $0 \le t_1$이며, $t_1 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$라 하고 $\omega = \omega_f(x)$라 하자. 다음이 성립한다.

1. (평형점이 있을 때의 나머지 점) $\omega$에 평형점이 있고 $y \in \omega$가 평형점이 아니라 하자. 그러면 $I_y = \mathbb{R}$이고 $\varphi_y$는 단사이며, $\omega_f(y)$와 $\omega_{-f}(y)$는 $\omega$에 포함되는 공집합이 아닌 콤팩트 연결집합이고 그 점은 모두 평형점이다.
2. (일반형) $\omega$에 드는 평형점 전체의 집합이 [[finite-set|유한집합]]이라 하자. $K$에 드는 평형점이 유한 개이면 그렇다. 그러면 다음 셋 가운데 정확히 하나가 성립한다.
   - (가) $\omega = \{p\}$인 평형점 $p$가 있다. 이때 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다.
   - (나) $\omega$는 주기해의 궤도이다.
   - (다) $\omega$에는 평형점도 있고 평형점이 아닌 점도 있다. 평형점이 아닌 모든 $y \in \omega$에서 $I_y = \mathbb{R}$이고 $\varphi_y$는 단사이며, $\omega_f(y) = \{p_+\}$, $\omega_{-f}(y) = \{p_-\}$인 $\omega$의 평형점 $p_+$, $p_-$가 있다. $\varphi_y(t)$는 $t$가 $\infty$로 갈 때 $p_+$로, $\varphi_y(-t)$는 $t$가 $\infty$로 갈 때 $p_-$로 수렴한다. $p_+$와 $p_-$는 $y$에 따라 다를 수 있고, $p_+ = p_-$여도 된다.
3. (점근 안정인 평형점) $x \in U$이고 $0$ 이상인 모든 실수가 $I_x$에 든다고 하자($K$는 가정하지 않는다). $p \in \omega_f(x)$가 점근 안정인 평형점이면 $\omega_f(x) = \{p\}$이고 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다.
4. (시각 뒤집기) $K$가 $U$의 콤팩트 부분집합이고 $x \in U$, $t_1 \in I_x$, $t_1 \le 0$이며, $t \le t_1$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$라 하자. 그러면 (1)과 (2)는 $\omega = \omega_{-f}(x)$로 두고 (가)의 $\varphi_x(t)$를 $\varphi_x(-t)$로 바꾸어도 성립한다.
:::

:::english
$U$ is an open subset of $\mathbb{R}^2$ and $f : U \to \mathbb{R}^2$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^2$, equilibrium points, asymptotic stability and the phrase "$\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$" are those of that entry, and $\omega_f(x)$ is that of the entry on the ω-limit set. "The orbit of a periodic solution" and $\omega_{-f}(x)$ are those of the Poincaré–Bendixson theorem.

In (1) and (2), let $K$ be a compact subset of $U$, let $x \in U$, $t_1 \in I_x$ and $0 \le t_1$, suppose that $\varphi_x(t) \in K$ for all $t \in I_x$ with $t_1 \le t$, and let $\omega = \omega_f(x)$. The following hold.

1. (The other points when there is an equilibrium point) Suppose that $\omega$ contains an equilibrium point and that $y \in \omega$ is not an equilibrium point. Then $I_y = \mathbb{R}$ and $\varphi_y$ is injective, and $\omega_f(y)$ and $\omega_{-f}(y)$ are nonempty compact connected sets contained in $\omega$, all of whose points are equilibrium points.
2. (The **generalized Poincaré–Bendixson theorem**) Suppose that the set of all equilibrium points in $\omega$ is a finite set. This is so if there are only finitely many equilibrium points in $K$. Then exactly one of the following three holds.
   - (a) There is an equilibrium point $p$ with $\omega = \{p\}$. In this case $\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$.
   - (b) $\omega$ is the orbit of a periodic solution.
   - (c) $\omega$ contains an equilibrium point and also a point that is not an equilibrium point. For every $y \in \omega$ that is not an equilibrium point, $I_y = \mathbb{R}$ and $\varphi_y$ is injective, and there are equilibrium points $p_+$, $p_-$ in $\omega$ with $\omega_f(y) = \{p_+\}$ and $\omega_{-f}(y) = \{p_-\}$. As $t$ tends to $\infty$, $\varphi_y(t)$ converges to $p_+$ and $\varphi_y(-t)$ converges to $p_-$. The points $p_+$ and $p_-$ may depend on $y$, and $p_+ = p_-$ is allowed.
3. (An asymptotically stable equilibrium point) Let $x \in U$ and suppose that every real number that is at least $0$ belongs to $I_x$ ($K$ is not assumed). If $p \in \omega_f(x)$ is an asymptotically stable equilibrium point, then $\omega_f(x) = \{p\}$ and $\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$.
4. (Reversal of time) Let $K$ be a compact subset of $U$, let $x \in U$, $t_1 \in I_x$ and $t_1 \le 0$, and suppose that $\varphi_x(t) \in K$ for all $t \in I_x$ with $t \le t_1$. Then (1) and (2) hold with $\omega = \omega_{-f}(x)$ and with $\varphi_x(t)$ in (a) replaced by $\varphi_x(-t)$.
:::

## 직관

앞의 정리는 $\omega$에 평형점이 없을 때를 다루었습니다. 평형점이 있으면 어떤 일이 생길까요? 가장 간단한 것은 해가 그 평형점으로 수렴하는 것입니다. 그런데 다른 가능성이 하나 더 있습니다. 해가 평형점 가까이에 와서 오래 머물다가 다시 떠나 크게 돌고, 또 와서 더 오래 머물다가 떠나는 일을 끝없이 되풀이할 수 있습니다. 이때 $\omega$에는 평형점도 들고, 크게 돌 때 다가가는 길도 듭니다.

그 길 위의 점 $y$에서 출발한 해는 어디로 갈까요? $y$의 해가 평형점이 아닌 점으로 끝없이 되돌아온다면, 앞의 정리의 (3)에 의해 $\omega$ 전체가 주기해의 궤도여야 합니다. 주기해의 궤도에는 평형점이 없으므로 그럴 수 없습니다. 그래서 $y$의 해는 앞으로도 뒤로도 평형점들에만 다가갑니다. 평형점이 유한 개이면 한 평형점으로 수렴합니다. 결국 $\omega$는 평형점들과, 평형점에서 나와 평형점으로 들어가는 궤도들로 되어 있습니다. 나온 점과 들어가는 점이 같아도 됩니다.

평형점이 유한 개라는 가정은 "평형점들에만 다가간다"를 "한 평형점으로 수렴한다"로 바꾸는 데 쓰입니다. 평형점이 무한히 많으면 해가 평형점들로 된 집합을 따라 끝없이 흘러갈 수 있고, 아래의 반례가 그렇습니다.

## 증명

:::idea
$\omega$에 평형점이 하나라도 있으면 $\omega$는 주기해의 궤도일 수 없다. 그러므로 [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]]의 (2)와 (3)의 결론이 나오게 하는 일은 $\omega$ 안에서 일어나지 않는다. 남는 것은 평형점에만 다가가는 해이고, 유한 개의 점에만 다가가는 해는 그 가운데 하나로 수렴한다.
:::

:::hint
$y \in \omega$가 평형점이 아니고 $\omega_f(y)$에 평형점이 아닌 점이 있다면, 앞의 정리의 (3)은 $\omega$에 대하여 무엇을 말하는가?
:::

:::hint
(2)의 세 경우는 $\omega$에 평형점이 있는지, 평형점이 아닌 점이 있는지로 나뉜다.
:::

:::proof
"PB (n)"은 [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]]의 번호, "콤팩트 (n)"은 [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 번호이다.

**(1)** 주기해의 궤도에는 평형점이 없다([[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (4)의 (ii)). 따라서 $\omega$는 주기해의 궤도가 아니다. PB (3)에 의해 $I_y = \mathbb{R}$이고, $\omega_f(y)$와 $\omega_{-f}(y)$는 공집합이 아니며 $\omega$에 포함된다. 둘 가운데 하나라도 평형점이 아닌 점을 품으면 PB (3)에 의해 $\omega$가 주기해의 궤도가 되므로, 두 집합의 점은 모두 평형점이다. $y$의 해는 두 방향 모두 콤팩트 집합 $\omega$에 머물므로 콤팩트 (2)와 (4)를 $f$와 $-f$에 쓰면 두 집합은 콤팩트하고 연결이다. $\varphi_y$가 주기해이면 $y$의 궤도는 $\omega$에 포함되므로 PB (2)에 의해 $\omega$가 그 궤도가 되어 모순이다. $y$는 평형점도 아니므로 해의 궤도와 주기해의 (3)에 의해 $\varphi_y$는 단사이다.

**(2)** $\omega \subseteq K$이므로 $K$에 드는 평형점이 유한 개이면 $\omega$에 드는 평형점도 유한 개이다. $\omega$는 공집합이 아니다. 세 경우로 나눈다.

$\omega$에 평형점이 없으면 PB (1)에 의해 (나)이다. $\omega$의 점이 모두 평형점이면 $\omega$는 유한집합이고, 콤팩트 (6)에 의해 (가)이다. $\omega$에 평형점도 있고 평형점이 아닌 점도 있다고 하자. $y \in \omega$가 평형점이 아니면 (1)에 의해 $I_y = \mathbb{R}$이고 $\varphi_y$는 단사이며, $\omega_f(y)$는 $\omega$에 드는 평형점만으로 된 집합이므로 유한집합이다. $y$의 해는 $\omega$에 머물므로 콤팩트 (6)에 의해 $\omega_f(y) = \{p_+\}$인 평형점 $p_+$가 있고 $\varphi_y(t)$는 $p_+$로 수렴한다. $-f$에 같은 말을 쓰면 $p_-$를 얻는다. 곧 (다)이다.

(가)에서는 $\omega$에 평형점만 있고, (나)에서는 평형점이 없으며, (다)에서는 둘 다 있으므로 셋 가운데 둘이 함께 성립하지 않는다.

**(3)** 점근 안정의 정의에 의해 양수 $\eta$가 있어, $\lVert y - p \rVert < \eta$인 모든 $y \in U$에서 $\varphi_y(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다. $p \in \omega_f(x)$이므로 $0 \le s$이고 $\lVert \varphi_x(s) - p \rVert < \eta$인 $s$가 있다. $y = \varphi_x(s)$라 하자. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (2)에 의해 $0 \le t$이면 $\varphi_x(s + t) = \varphi_y(t)$이므로 $\varphi_x(t)$도 $t$가 $\infty$로 갈 때 $p$로 수렴한다. [[omega-limit-set|ω-극한집합]]의 (5)에 의해 $\omega_f(x) = \{p\}$이다.

**(4)** $x' = -f(x)$의 $x$에서 출발한 해는 시각 $-t_1$부터 $K$에 머물므로 이 방정식에 (1)과 (2)를 쓴다. 두 방정식의 평형점이 같고, 주기해의 궤도도 같은 집합이다(PB (5)). $\varphi_y$가 단사인 것과 $\varphi_y(-t)$가 $t$에 대하여 단사인 것은 같은 말이고, (다)의 $p_+$와 $p_-$는 자리만 바뀐다.
:::

## 예시와 반례

:::example[평형점에 끝없이 들르며 도는 해]
$\mathbb{R}^2$에서 $V(x) = 1 - \lVert x \rVert^2$이라 하고
$$
f(x) = V(x)^3x + (1 - x_1)Jx
$$
라 합시다. $J$는 [[plane-and-complex-plane|직각 회전]] $Jx = (-x_2, x_1)$입니다. 두 성분이 다항식이므로 $f$는 연속미분가능하고([[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]) 가정을 만족합니다. $\langle x, f(x) \rangle = V(x)^3\lVert x \rVert^2$이고 $\langle Jx, f(x) \rangle = (1 - x_1)\lVert x \rVert^2$이므로 평형점은 $0$과 $e_1$뿐입니다.

$0 < \lVert x \rVert < 1$이라 하고 $v(t) = V(\varphi_x(t))$로 두면 $v' = -2v^3(1 - v)$입니다. $0 \le t$이고 $v$가 $[0, t]$에서 양수인 동안 $v$는 단조감소이고
$$
\bigl(v^{-2}\bigr)' = 4(1 - v)
$$
이므로, $c = v(0)^{-2}$이라 하면
$$
\begin{aligned}
&c + 4(1 - v(0))t \\
&\quad \le v(t)^{-2} \le c + 4t
\end{aligned}
$$
입니다. 오른쪽 부등식 때문에 $v$는 어느 시각에도 $0$이 되지 않습니다. 따라서 해는 콤팩트 집합 $K = \{z : \lVert x \rVert \le \lVert z \rVert \le 1\}$에 머물고, 왼쪽 부등식에 의해 $v(t)$는 $0$으로 수렴합니다. [[omega-limit-set|ω-극한집합]]의 (7)에 의해 $\omega = \omega_f(x)$는 단위원에 포함됩니다.

(가)가 아닌 까닭은 이렇습니다. (가)이면 $\varphi_x(t)$는 단위원 위의 평형점 $e_1$로 수렴합니다. $w = \varphi_x(t)$의 두 좌표의 비 $q = w_2/w_1$은 충분히 큰 $t$에서 정의되고 $0$으로 수렴합니다. 그런데
$$
\begin{aligned}
q'(t) &= \frac{\langle Jw, f(w) \rangle}{w_1^2} \\
&= \frac{(1 - w_1)\lVert w \rVert^2}{w_1^2} \\
&\ge 1 - \lVert w \rVert \ge \frac{v(t)}{2} \\
&\ge \frac{1}{2\sqrt{c + 4t}}
\end{aligned}
$$
이고, 마지막 식은 $\tfrac{1}{4}\sqrt{c + 4t}$의 도함수입니다([[real-power|양수의 실수 거듭제곱]]의 (7), [[chain-rule|연쇄 법칙]]). 그래서 $q(t) - \tfrac{1}{4}\sqrt{c + 4t}$는 단조증가이고 $q$는 위로 유계일 수 없습니다. 모순입니다.

(나)도 아닙니다. $\omega$가 주기해의 궤도이면 $e_1$을 품지 않습니다. $\omega$의 점 가운데 첫째 좌표가 가장 큰 점 $z$에서는 그 점을 지나는 해의 첫째 좌표의 도함수가 $0$이므로 $f(z)_1 = -(1 - z_1)z_2 = 0$입니다. $z$는 단위원 위의 $e_1$이 아닌 점이므로 $z_2 = 0$이고 $z = -e_1$입니다. 그러면 $\omega$의 점은 모두 첫째 좌표가 $-1$ 이하이므로 $\omega = \{-e_1\}$인데, $-e_1$은 평형점이 아니므로 한 점짜리 궤도일 수 없습니다.

따라서 (다)입니다. $\omega$는 $e_1$과, 단위원을 따라 $e_1$에서 나와 $e_1$로 돌아가는 궤도의 점을 품습니다. $p_+$와 $p_-$는 모두 $e_1$입니다.
:::

:::counterexample[평형점이 무한히 많은 ω-극한집합]
앞의 예에서 $1 - x_1$을 $V(x)$로 바꾸어
$$
f(x) = V(x)^3x + V(x)Jx
$$
라 합시다. 이번에는 단위원의 모든 점이 평형점입니다. $0 < \lVert x \rVert < 1$이면 $v(t) = V(\varphi_x(t))$에 대한 계산은 앞과 같으므로 $\omega_f(x)$는 단위원에 포함되고, 그 점은 모두 평형점입니다. $\omega_f(x)$가 유한집합이면 [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (6)에 의해 해는 단위원의 한 점 $e$로 수렴합니다. 이때 $w = \varphi_x(t)$에 대하여 $q = \langle w, Je \rangle / \langle w, e \rangle$는 $0$으로 수렴하지만
$$
\begin{aligned}
q'(t) &= \frac{v(t)\lVert w \rVert^2}{\langle w, e \rangle^2} \\
&\ge v(t) \ge \frac{1}{\sqrt{c + 4t}}
\end{aligned}
$$
이고 마지막 식은 $\tfrac{1}{2}\sqrt{c + 4t}$의 도함수이므로 앞과 같은 모순이 생깁니다. 따라서 $\omega_f(x)$는 평형점만으로 된 무한집합이고, (2)의 (가), (나), (다)가 모두 성립하지 않습니다. 해는 단위원에 한없이 다가가면서도 어느 점으로도 수렴하지 않습니다.
:::

## 확인 질문

:::check[(2)의 가정에서 $\omega$에 드는 평형점이 모두 점근 안정이면 세 경우 가운데 무엇이 남는가?]
(가)와 (나)입니다. $\omega$에 평형점 $p$가 있으면 (3)에 의해 $\omega = \{p\}$이므로 (가)입니다. 평형점이 없으면 (나)입니다. 따라서 (다)가 되려면 $\omega$에 점근 안정이 아닌 평형점이 있어야 합니다. 위의 첫 예에서는 (다)이므로 $e_1$은 점근 안정이 아닙니다.
:::

:::check[(다)에서 $y \in \omega$가 평형점이 아니면 $y$의 궤도는 언제 $p_+$에 닿는가?]
어느 시각에도 닿지 않습니다. 평형점이 아닌 점에서 출발한 해는 평형점을 지나지 않습니다([[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (4)의 (ii)). $\varphi_y(t)$는 $p_+$로 수렴할 뿐입니다. $x$에서 출발한 해도 마찬가지로 $\omega$의 점에 닿지 않습니다. 닿는다면 [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]]의 (4)에 의해 $x$가 평형점이거나 $\varphi_x$가 주기해이고, 그때 $\omega$는 $x$의 궤도이므로 (다)일 수 없습니다.
:::
