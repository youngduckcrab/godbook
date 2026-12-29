---
title: 극값곡선의 정칙성
title_en: Regularity of Extremals
aliases: [극값곡선의 정칙성, 힐베르트의 정칙성 정리, 극값곡선의 미분가능성, regularity of extremals, Hilbert's differentiability theorem]
kind: theorem
field: calculus-of-variations
msc: ["49N60", "49K05"]
level: undergrad
summary: 극값곡선은 연속미분가능하다고만 했지만, 라그랑지언이 k번 연속미분가능하고 기울기에 대한 이계 편도함수가 곡선 위에서 0이 아니면 저절로 k번 연속미분가능하다. 이 조건이 깨지면 두 번 미분가능하지 않은 최소도 있다.
requires: [piecewise-c1-function, variational-functional, euler-lagrange-equation, weak-and-strong-minimum, k-times-continuously-differentiable, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, implicit-function-theorem, continuously-differentiable-map, continuous-partials-imply-differentiable, chain-rule-along-a-curve, jacobian-matrix, open-set-in-metric-space, continuity-of-maps-into-rn, composition-of-continuous-maps, rn-identifications-and-concatenation]
proof: full
sources:
  - ref: soga-tonelli-calculus-of-variations
    loc: "§1 Introduction (p.3), 가정 (L1), (L2) (p.1), 최소화 곡선의 C² 정칙성을 보이는 문단 (p.9)"
    checked: original
    note: "출처는 L 이 C² 이고 속도 변수에 대한 헤세 행렬이 양의 정부호인 경우에, 적분 꼴의 방정식에서 도함수가 연속이고 이어서 곡선이 C² 임을 몇 줄로 끌어낸다. 이 항목은 미지함수가 하나인 경우를 다루고, L_pp 가 곡선 위의 점에서 0이 아니라는 것만 가정하며, 음함수 정리를 끝점까지 쓰는 방법과 k 에 대한 귀납을 새로 적었다."
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "Example 4 (pp.6–7)"
    checked: original
    note: "반례 '꺾인 점은 없어지지 않는다'와 같은 문제이다. 출처는 꺾인 함수가 최소이고 C¹ 함수 가운데는 최소가 없다는 것을 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$와 꺾인 점은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, "$\Omega$ 안에 있다"는 [[variational-functional|변분 문제와 범함수]]의 것이며, 오일러–라그랑주 방정식의 적분 꼴과 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이다. 구간 위의 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이고, 구간 위의 곡선의 $k$번 연속미분가능은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이며, 열린집합 위의 함수의 것은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. $a < b$이고 $k$는 $2$ 이상인 정수이며, $L : \Omega \to \mathbb{R}$는 $k$번 연속미분가능하고, $y \in \mathsf{PC}^1[a, b]$는 $\Omega$ 안에 있다.

1. (한 점 근처에서) $y$가 적분 꼴을 만족하고, $x_0 \in [a, b]$가 $y$의 꺾인 점이 아니며 $L_{pp}(x_0, y(x_0), y'(x_0)) \ne 0$이라 하자. 그러면 실수 $\delta > 0$이 있어 $y$는 구간 $[a, b] \cap [x_0 - \delta, x_0 + \delta]$에서 $k$번 연속미분가능하다. $x_0$이 $a$나 $b$여도 된다.
2. (구간 전체에서) $y$가 극값곡선이고 모든 $x \in [a, b]$에서 $L_{pp}(x, y(x), y'(x)) \ne 0$이면, $y$는 $[a, b]$에서 $k$번 연속미분가능하고
   $$
   y'' = \frac{L_y - L_{px} - L_{py}\,y'}{L_{pp}}
   $$
   이다. 편도함수는 $(x, y(x), y'(x))$에서의 값이다.
3. (방정식의 두 꼴이 같아지는 경우) $\Omega$의 모든 점에서 $L_{pp} \ne 0$이고 $y$가 연속미분가능하다고 하자. $y$가 극값곡선인 것은 정확히 $y$가 두 번 미분가능하고 $[a, b]$의 모든 점에서 $L_{px} + L_{py}\,y' + L_{pp}\,y'' = L_y$일 때이다.
4. (곡선을 따라간 함수) $N$이 자연수, $m$이 $0$ 이상인 정수, $G$가 $\mathbb{R}^N$의 열린집합, $h : G \to \mathbb{R}$가 $m$번 연속미분가능한 함수, $I$가 구간이라 하자. $\gamma : I \to \mathbb{R}^N$이 $m$번 연속미분가능한 곡선이고 모든 $x \in I$에서 $\gamma(x) \in G$이면, $h \circ \gamma : I \to \mathbb{R}$는 $m$번 연속미분가능하다.
:::

:::english
Let $k\ge2$, let $L$ be $k$ times continuously differentiable, and let $y\in\mathsf{PC}^1[a,b]$ lie in $\Omega$. If $y$ satisfies the integral form of the Euler–Lagrange equation, $x_0$ is not a corner and $L_{pp}(x_0,y(x_0),y'(x_0))\ne0$, then $y$ is $k$ times continuously differentiable on $[a,b]\cap[x_0-\delta,x_0+\delta]$ for some $\delta>0$; $x_0$ may be an end point. If $y$ is an extremal and $L_{pp}\ne0$ along it, then $y$ is $k$ times continuously differentiable on $[a,b]$ and $y''=(L_y-L_{px}-L_{py}y')/L_{pp}$. If $L_{pp}\ne0$ on all of $\Omega$, a continuously differentiable $y$ is an extremal iff it is twice differentiable and satisfies $L_{px}+L_{py}y'+L_{pp}y''=L_y$. The last item states that $h\circ\gamma$ is $m$ times continuously differentiable when $h$ and the curve $\gamma$ are.
:::

## 직관

적분 꼴은 $L_p(x, y(x), q) = Z(x)$라는 방정식을 $q = y'(x)$가 푼다는 말로 읽을 수 있습니다. $Z$는 적분으로 만든 함수라 $y'$보다 한 단계 매끄럽습니다. 이 방정식을 $q$에 대해 풀 수 있으면 $y'$은 $Z$와 $y$만큼 매끄러워집니다.

$q$에 대해 풀 수 있는지는 왼쪽을 $q$로 미분한 것, 곧 $L_{pp}$가 $0$이 아닌지에 달려 있습니다. $0$이 아니면 음함수 정리가 $y'$을 연속미분가능한 함수로 돌려줍니다. 그러면 $y$는 두 번 미분가능하고, 방정식을 $y''$에 대해 풀어 같은 일을 되풀이합니다. 한 바퀴마다 한 단계씩 올라가고, 이 방법으로는 $L$이 매끄러운 만큼까지 갑니다.

꺾인 점은 이 방법으로 없어지지 않습니다. 꺾인 점에서는 같은 방정식을 두 개의 $q$가 풀고 있고, 음함수 정리는 한 $q$ 근처만 봅니다.

## 증명

:::idea
$F(x, q) = L_p(x, y(x), q) - Z(x)$에 음함수 정리를 써서 $y'$이 연속미분가능함을 얻는다. 끝점에서도 쓰려고 $y$와 $Z$를 접선으로 늘인다. 그 뒤는 $y''$의 식과 (4)로 귀납한다.
:::

:::hint
음함수 정리가 주는 함수 $g$가 $y'$과 같다는 것은 유일성에서 나온다. $y'$이 연속이라는 것을 어디에 쓰는가?
:::

:::hint
(4)는 $h \circ \gamma$의 도함수를 연쇄법칙으로 적고 $m$에 대해 귀납한다.
:::

:::proof
"규칙 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 번호이고, "E–L (n)"은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 번호이며, "조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다. $k \ge 2$이므로 $L$은 두 번 연속미분가능하다([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (iii)과 (2)의 (ii)).

**(4).** $m$에 대한 귀납법을 쓴다. $m = 0$이면 연속함수의 합성이다([[composition-of-continuous-maps|연속 사상의 합성]]의 (1)). $m$에서 참이라 하고 $h$와 $\gamma$가 $m + 1$번 연속미분가능하다고 하자. $h$의 편도함수는 연속이므로 $h$는 미분가능하고([[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능하다는 정리]]), [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)와 [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $h \circ \gamma$는 미분가능하고 그 도함수는 $N$개의 함수 $(\partial_j h \circ \gamma)\,\gamma_j'$의 합이다. $\partial_j h$는 $m$번 연속미분가능하고 $\gamma$도 $m$번 연속미분가능하므로 귀납 가정에 의해 $\partial_j h \circ \gamma$는 $m$번 연속미분가능하다. $\gamma_j'$도 그러므로 규칙 (2), (3)에 의해 도함수는 $m$번 연속미분가능하고, 규칙 (1)의 (ii)에 의해 $h \circ \gamma$는 $m + 1$번 연속미분가능하다.

**(1), 두 번 연속미분가능한 것.** 꺾인 점은 유한 개이므로 $\delta_1 > 0$을 잡아 $[\alpha, \beta] = [a, b] \cap [x_0 - \delta_1, x_0 + \delta_1]$에 $y$의 꺾인 점이 없게 한다. $\alpha < \beta$이다. $Z(x) = c + \int_a^x L_y(t, y(t), y'(t))\,dt$를 E–L (3)의 함수라 하자. 그 (3)에 의해 $[\alpha, \beta]$의 모든 $x$에서
$$
\begin{gathered}
L_p(x, y(x), y'(x)) = Z(x), \\
Z'(x) = L_y(x, y(x), y'(x))
\end{gathered}
$$
이다. 조각 (5)의 (iii)에 의해 $y$는 $[\alpha, \beta]$에서 연속미분가능하고, 따라서 $Z$도 그렇다.

$y$와 $Z$를 $[\alpha, \beta]$의 양쪽으로 접선을 따라 늘인다. 곧 $\hat{y} : (\alpha - 1, \beta + 1) \to \mathbb{R}$를 $[\alpha, \beta]$에서 $y$, $x < \alpha$이면 $y(\alpha) + y'(\alpha)(x - \alpha)$, $x > \beta$이면 $y(\beta) + y'(\beta)(x - \beta)$로 정하고, $\hat{Z}$도 $Z$로 같은 방법으로 정한다. $\alpha$와 $\beta$에서 양쪽의 한쪽 미분계수가 같으므로 조각 (9)의 (ii)와 (5)의 (ii), (iii)에 의해 $\hat{y}$와 $\hat{Z}$는 $(\alpha - 1, \beta + 1)$에 든 모든 닫힌구간에서 연속미분가능하고, 따라서 이 열린구간에서 연속미분가능하다. $J = (\alpha - 1, \beta + 1)$로 쓰고
$$
\begin{aligned}
U = \{(x, q) &\in \mathbb{R}^2 : x \in J, \\
&(x, \hat{y}(x), q) \in \Omega\}
\end{aligned}
$$
로 둔다. $(x, q)$를 $(x, \hat{y}(x), q)$로 보내는 함수가 $J \times \mathbb{R}$에서 연속이고([[continuity-of-maps-into-rn|ℝⁿ 값 함수의 연속]]의 (1)) $\Omega$가 열린집합이므로 $U$는 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]]이다. $U$에서
$$
F(x, q) = L_p(x, \hat{y}(x), q) - \hat{Z}(x)
$$
로 정한다. $L_p$는 연속미분가능하므로 위와 같은 연쇄법칙에 의해, $(x, \hat{y}(x), q)$에서의 값으로 적으면
$$
\begin{aligned}
\partial_1 F(x, q) &= L_{px} + L_{py}\,\hat{y}'(x) \\
&\quad - \hat{Z}'(x), \\
\partial_2 F(x, q) &= L_{pp}
\end{aligned}
$$
이고 둘 다 연속이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $F$는 연속미분가능하다.

$q_0 = y'(x_0)$으로 두면 $F(x_0, q_0) = 0$이고 $\partial_2 F(x_0, q_0) \ne 0$이다. [[implicit-function-theorem|음함수 정리]]의 (1)과 (4)를 $n = m = 1$로 쓰고 $\mathbb{R}^1$을 $\mathbb{R}$로 본다([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응]]의 (2)). 그러면 $x_0$을 포함하는 열린집합 $W$, $q_0$을 포함하는 열린집합 $W'$과 연속미분가능한 $g : W \to \mathbb{R}$가 있어, $x \in W$, $q \in W'$이고 $F(x, q) = 0$이면 $q = g(x)$이다. $y'$은 $[\alpha, \beta]$에서 연속이므로 $0 < \delta \le \delta_1$인 $\delta$가 있어, $I_0 = [a, b] \cap [x_0 - \delta, x_0 + \delta]$의 모든 $x$에서 $x \in W$이고 $y'(x) \in W'$이다. 이런 $x$에서 $F(x, y'(x)) = L_p(x, y(x), y'(x)) - Z(x) = 0$이므로 $y'(x) = g(x)$이다. $g$를 $x_0$을 포함하는 열린구간으로 제한하면 연속미분가능한 사상의 (4)의 (ii)에 의해 한 변수의 뜻으로도 연속미분가능하므로, $y'$은 $I_0$에서 연속미분가능하다. 곧 $y$는 $I_0$에서 두 번 연속미분가능하다.

**(1), $k$번 연속미분가능한 것.** $x$에서의 값이 $L_{pp}(x, y(x), y'(x))$인 함수는 $[\alpha, \beta]$에서 연속이고 $x_0$에서 $0$이 아니므로, $\delta$를 줄여 $I_0$에서 이 함수가 $0$이 아니게 한다. E–L (7)에 의해 $y|_{I_0}$은 극값곡선이고, E–L (6)에 의해 $I_0$에서
$$
\begin{aligned}
&L_{pp}\,y'' \\
&\quad = L_y - L_{px} - L_{py}\,y'
\end{aligned}
$$
이다. $2 \le m < k$이고 $y$가 $I_0$에서 $m$번 연속미분가능하다고 하자. 그러면 $x$에서의 값이 $(x, y(x), y'(x))$인 곡선은 $m - 1$번 연속미분가능하다. $L_y$, $L_{px}$, $L_{py}$, $L_{pp}$는 $k - 2$번 연속미분가능하고 $m - 1 \le k - 2$이므로, (4)와 규칙 (3), (4)에 의해 $y''$은 $m - 1$번 연속미분가능하다. 규칙 (1)의 (ii)에 의해 $y$는 $m + 1$번 연속미분가능하다. $m = 2$에서 시작해 되풀이하면 $y$는 $I_0$에서 $k$번 연속미분가능하다.

**(2).** (1)에 의해 $[a, b]$의 모든 점 $x_0$에서 $y$는 $x_0$ 근처에서 $k$번 연속미분가능하다. 미분가능, 미분계수, 연속은 그 점 근처의 값으로 정해지므로 $y$는 $[a, b]$에서 $k$번 연속미분가능하다. $y''$의 식은 E–L (6)을 $L_{pp}$로 나눈 것이다.

**(3).** 극값곡선이면 (2)에 의해 두 번 미분가능하고 E–L (6)에 의해 등식이 성립한다. 거꾸로도 E–L (6)이다.
:::

## 예시와 반례

:::example[곡선의 길이]
$L(x, y, p) = \sqrt{1 + p^2}$이면 $L_{pp} = (1 + p^2)^{-3/2} > 0$입니다. $L$은 모든 $k$에서 $k$번 연속미분가능하므로 극값곡선도 그렇습니다. (3)의 식은 $L_{pp}\,y'' = 0$, 곧 $y'' = 0$입니다. 극값곡선은 정확히 일차함수입니다.
:::

:::counterexample[$L_{pp}$가 $0$이 되면 두 번 미분가능하지 않은 최소가 있다]
$[-1, 1]$에서 $L(x, y, p) = y^2(2x - p)^2$, $y(-1) = 0$, $y(1) = 1$인 변분 문제를 봅시다. $x \le 0$에서 $y = 0$, $x \ge 0$에서 $y = x^2$인 함수는 허용함수이고, 어느 쪽에서도 $y$나 $2x - y'$이 $0$이므로 $\mathfrak{J}_L(y) = 0$입니다. $L \ge 0$이므로 [[weak-and-strong-minimum|전역 최소]]입니다. 이 $y$는 연속미분가능하므로 극값곡선입니다. 그러나 $y'$은 $x \le 0$에서 $0$, $x \ge 0$에서 $2x$라 $0$에서 미분가능하지 않습니다. $L_{pp} = 2y^2$이 $x \le 0$에서 $0$이어서 (1)의 가정이 $0$에서 깨집니다.
:::

:::counterexample[$L_{pp}$가 늘 $0$인 경우]
$L(x, y, p) = p$이면 $L_p = 1$, $L_y = 0$이므로 연속미분가능한 모든 함수가 극값곡선입니다. 두 번 미분가능하지 않은 $y(x) = x|x|$도 극값곡선입니다. 이 $L$은 모든 $k$에서 $k$번 연속미분가능하지만 $L_{pp} = 0$입니다.
:::

:::counterexample[꺾인 점은 없어지지 않는다]
$L = (p^2 - 1)^2$이고 $y$가 $[0, \tfrac{1}{2}]$에서 $x$, $[\tfrac{1}{2}, 1]$에서 $1 - x$이면, $y$는 적분 꼴을 만족하고 $L_{pp} = 12p^2 - 4$는 $p = \pm 1$에서 $8$입니다. (1)은 꺾인 점 $\tfrac{1}{2}$이 아닌 점 근처에서만 말합니다. 거기서 $y$는 일차함수입니다. $\tfrac{1}{2}$에서는 방정식 $4q(q^2 - 1) = 0$을 $q = 1$과 $q = -1$이 모두 풉니다.
:::

## 확인 질문

:::check[증명에서 $y$를 구간 밖으로 늘인 까닭은 무엇인가?]
음함수 정리는 열린집합에서 쓰는 정리이기 때문입니다. $x_0$이 $a$이거나 $b$이면 $x$가 한쪽으로만 움직일 수 있습니다. 접선을 따라 늘이면 $\hat{y}$가 연속미분가능하게 이어지고, $x_0$을 둘러싼 열린구간에서 정리를 쓴 뒤 $[a, b]$ 쪽의 결론만 가져옵니다.
:::

:::check[$L$이 세 번 연속미분가능하고 극값곡선을 따라 $L_{pp} \ne 0$이면 $y$는 몇 번 연속미분가능한가?]
세 번입니다. (2)를 $k = 3$으로 씁니다. $y''$의 식에 $L$의 이계 편도함수가 들어 있고 이것은 한 번 더 미분할 수 있으므로 $y''$은 연속미분가능합니다.
:::
