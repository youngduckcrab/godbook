---
title: 극값곡선으로 본 측지선
title_en: Geodesics as Extremals
aliases: [측지선의 변분적 뜻, 에너지 범함수와 측지선, 길이와 에너지, geodesics as extremals of energy, energy functional]
kind: theorem
field: calculus-of-variations
msc: ["53C22", "49K05", "53A05"]
level: undergrad
summary: 매개 곡면 위의 곡선의 속력의 제곱의 반을 적분한 것을 에너지라 하면, 두 번 연속미분가능한 곡선이 에너지의 극값곡선인 것은 정확히 측지선일 때이다. 끝점을 고정하고 에너지를 가장 작게 하는 것은 정확히 속력이 일정하면서 길이가 가장 짧은 곡선이다. 회전면의 경선은 두 위선을 잇는 곡선 가운데 가장 짧다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, interval, upper-bound-and-supremum, continuous-function, derivative, derivative-rules, fundamental-theorem-of-calculus-first-form, cosine-and-sine, definition-of-pi, standard-inner-product, partial-derivative, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, continuously-differentiable-map, k-times-continuously-differentiable-curve, piecewise-continuously-differentiable-curve, positive-definite-matrix, length-of-a-curve, regular-parametrized-surface, first-fundamental-form, curve-on-a-parametrized-surface, surface-of-revolution, examples-of-parametrized-surfaces, geodesic-on-a-parametrized-surface, examples-of-geodesics, piecewise-c1-function, weak-and-strong-minimum, euler-lagrange-for-several-functions]
proof: full
sources:
  - ref: chua-variational-principles
    loc: "Constrained variation of functionals 소절의 측지선 예 (원고 968–980행), Jacobi condition 소절의 단위구면 예 (원고 1590–1650행)"
    checked: original
    note: "출처는 단위구면에서 길이의 적분을 적고, 뒤에서 한 좌표를 다른 좌표의 함수로 본 길이의 첫 적분으로 적도를 찾아 이차 변분을 본다. 적도의 긴 쪽 호가 가장 짧지 않다는 말도 거기에 있고, 반례 '측지선이지만 가장 짧지 않은 곡선'과 같은 대상이다. 앞의 예는 적분 안에 sin²θ 를 적는데, 그 예의 매개화로 계산하면 cos²θ 이다. 이 항목은 일반 매개 곡면에서 에너지를 쓴다. 곡면의 측지선을 가속도가 접평면에 수직인 곡선으로 정의한 이 사이트의 정의와 잇는 (1)과, 꺾인 곡선과 속력이 0 인 곡선까지 견주는 (3), (4)는 이 자리의 범위 밖이다."
  - ref: teschl-ode-dynamical-systems
    loc: "Problem 8.8 (p.241)"
    checked: original
    note: "ℝⁿ 에서 속력의 적분과 속력의 제곱의 반의 적분을 견주는 부등식을 코시–슈바르츠 부등식으로 보이고, 위치에 따라 변하는 양의 정부호 행렬로 잰 길이와 그 극값곡선인 측지선으로 넓히라는 문제이다. (2)가 이 부등식의 곡면판이고, 증명의 발상이 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
정칙 매개 곡면과 $k$번 연속미분가능한 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]], 계수 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], $\mathbf{x}$ 위의 곡선 $\mathbf{x} \circ c$는 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]], 길이 $\ell$은 [[length-of-a-curve|곡선의 길이]], 측지선은 [[geodesic-on-a-parametrized-surface|측지선]]의 것이다. 두 성분의 곡선에 대한 $\mathfrak{J}_L$, 적분 꼴과 극값곡선은 [[euler-lagrange-for-several-functions|여러 미지함수의 오일러–라그랑주 방정식]]의 것이다. $\mathbf{x} : U \to \mathbb{R}^3$은 두 번 연속미분가능한 정칙 매개 곡면이고 $a < b$이다. $\{(t, u, p) : t \in \mathbb{R},\ u \in U,\ p \in \mathbb{R}^2\}$에서
$$
\begin{aligned}
L(t, u, p) &= \tfrac{1}{2}\bigl(E_{\mathbf{x}}(u)\,p_1^2 \\
&\quad + 2F_{\mathbf{x}}(u)\,p_1p_2 \\
&\quad + G_{\mathbf{x}}(u)\,p_2^2\bigr)
\end{aligned}
$$
로 정한다. $L$은 연속미분가능하다. 값이 모두 $U$에 있는 조각마다 연속미분가능한 곡선 $c : [a, b] \to \mathbb{R}^2$에 대하여
$$
\mathfrak{J}_L(c) = \frac{1}{2}\int_a^b \lVert (\mathbf{x} \circ c)'(t) \rVert^2\,dt
$$
이고, 이 수를 $c$의 **에너지**(energy)라 한다. $\ell(\mathbf{x} \circ c)$는 속력 $\lVert (\mathbf{x} \circ c)'(t) \rVert$의 적분이다. 다음이 성립한다.

1. (극값곡선은 측지선) $c : [a, b] \to \mathbb{R}^2$가 값이 모두 $U$에 있는 두 번 연속미분가능한 곡선이라 하자. $c$가 $L$의 극값곡선인 것은 정확히 $c$가 $\mathbf{x}$의 측지선일 때이다. $\mathbf{x}$가 세 번 연속미분가능하면 $L$의 모든 극값곡선은 두 번 연속미분가능하므로, 극값곡선과 $[a, b]$ 위의 측지선은 같은 것이다.
2. (길이와 에너지) 위와 같은 모든 $c$에서
   $$
   \ell(\mathbf{x} \circ c)^2 \le 2(b - a)\,\mathfrak{J}_L(c)
   $$
   이고, 등호는 정확히 유한 개의 점을 빼고 속력이 일정할 때 성립한다.
3. (에너지의 최소와 길이의 최소) $P$, $Q \in U$라 하고, 값이 모두 $U$에 있고 $c(a) = P$, $c(b) = Q$인 조각마다 연속미분가능한 곡선 $c$ 전체의 집합을 $\mathscr{C}$라 하자. $c_0 \in \mathscr{C}$에 대하여 다음 둘은 같다.
   - (가) 모든 $c \in \mathscr{C}$에서 $\mathfrak{J}_L(c_0) \le \mathfrak{J}_L(c)$이다.
   - (나) 유한 개의 점을 빼고 $\mathbf{x} \circ c_0$의 속력이 일정하고, 모든 $c \in \mathscr{C}$에서 $\ell(\mathbf{x} \circ c_0) \le \ell(\mathbf{x} \circ c)$이다.

   이때 $c_0$이 두 번 연속미분가능하면 $c_0$은 측지선이다.
4. (회전면의 경선) $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$이 [[surface-of-revolution|회전면]]이고 $\sigma_0 < \sigma_1$이 $I$의 원소라 하자. $c : [a, b] \to \mathbb{R}^2$가 값이 모두 $U_I$에 있는 조각마다 연속미분가능한 곡선이고 $c_1(a) = \sigma_0$, $c_1(b) = \sigma_1$이면
   $$
   \ell(\mathbf{x}_\alpha \circ c) \ge \int_{\sigma_0}^{\sigma_1} \lVert \alpha'(s) \rVert\,ds
   $$
   이다. 등호는 정확히 $c_2$가 상수함수이고 유한 개의 점을 빼고 $c_1' \ge 0$일 때 성립한다. 곧 두 위선을 잇는 가장 짧은 곡선은 경선을 되돌아가지 않고 따라가는 곡선이다.
:::

:::english
Let $\mathbf{x}:U\to\mathbb{R}^3$ be a $C^2$ regular parametrized surface and let $L(t,u,p)=\frac12(Ep_1^2+2Fp_1p_2+Gp_2^2)$, so that $\mathfrak{J}_L(c)=\frac12\int_a^b\lVert(\mathbf{x}\circ c)'\rVert^2$ is the energy of $c$. A $C^2$ curve $c$ in $U$ is an extremal of $L$ iff it is a geodesic of $\mathbf{x}$. If $\mathbf{x}$ is $C^3$, every extremal is $C^2$. For piecewise $C^1$ curves, $\ell(\mathbf{x}\circ c)^2\le2(b-a)\mathfrak{J}_L(c)$, with equality iff the speed is constant off a finite set. Among piecewise $C^1$ curves in $U$ with fixed end points, $c_0$ minimizes the energy iff it has constant speed and minimizes the length. On a surface of revolution, any curve joining the parallels $p_1=\sigma_0$ and $p_1=\sigma_1$ has length at least $\int_{\sigma_0}^{\sigma_1}\lVert\alpha'\rVert$, with equality iff $c_2$ is constant and $c_1$ is nondecreasing. It is not claimed that every short piece of a geodesic is shortest.
:::

## 직관

곡면 위의 가장 짧은 길을 찾고 싶다면 길이를 범함수로 삼는 것이 자연스럽습니다. 그런데 길이는 곡선을 어떤 빠르기로 달리는지를 모릅니다. 같은 길을 빨리 달리다 천천히 달려도 길이는 같으므로, 서로 다른 두 점을 잇는 가장 짧은 길이 하나 있으면 그것을 다르게 달린 곡선이 끝없이 많이 따라 나옵니다. 또 속력이 $0$이 되는 곳에서 길이의 피적분함수는 미분가능하지 않습니다.

에너지는 이 두 가지를 한꺼번에 고칩니다. 속력의 제곱은 어디서나 미분가능하고, 같은 길을 같은 시간에 달린다면 고르게 달릴 때 가장 작습니다. 그래서 에너지를 줄이는 것은 길을 줄이는 것과 고르게 달리는 것을 함께 하는 일입니다.

에너지의 오일러–라그랑주 방정식은 "가속도의 접평면 성분이 $0$"이라는 식으로 정리됩니다. 이것이 [[geodesic-on-a-parametrized-surface|측지선]]의 정의입니다. 곡면 위에서 옆으로 틀지도, 빨라지거나 느려지지도 않는 곡선입니다.

다만 극값곡선이라는 것은 최소라는 뜻이 아닙니다. 구면의 적도를 반 바퀴 넘게 돌면 측지선이지만 가장 짧지 않습니다.

## 증명

:::idea
$L_{p_j}$는 속도와 $\partial_j\mathbf{x}$의 내적이고 $L_{u_j}$는 속도와 $\partial_j\mathbf{x}$의 시간에 대한 도함수의 내적이다. 그래서 오일러–라그랑주 방정식에는 가속도와 $\partial_j\mathbf{x}$의 내적만 남는다. (3)은 임의의 곡선을 거의 일정한 속력으로 다시 달리게 해서 에너지를 길이로 어림한다.
:::

:::hint
$\gamma = \mathbf{x} \circ c$로 두고 $\langle \gamma', \partial_j\mathbf{x}(c) \rangle$를 $t$로 미분해 보라.
:::

:::hint
속력이 $0$인 곳이 있으면 호의 길이로 다시 매길 수 없다. 속력에 작은 수 $\varepsilon > 0$을 더해 매겨 보라.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호, "여러 함수 (n)"은 여러 미지함수의 오일러–라그랑주 방정식의 번호, "곡면 곡선 (n)"은 매개 곡면 위의 곡선과 그 길이의 번호이다. 제1 기본 형식의 (5)에 의해 세 계수는 연속미분가능하므로 $L$도 그렇다. $\mathfrak{J}_L(c)$의 식은 곡면 곡선 (2)의 (i)이고, 길이의 식은 곡면 곡선 (3)과 (4)이다.

**(1).** $u \in U$, $p \in \mathbb{R}^2$이면 $L(t, u, p) = \frac{1}{2}\lVert p_1\partial_1\mathbf{x}(u) + p_2\partial_2\mathbf{x}(u) \rVert^2$이다. $w = p_1\partial_1\mathbf{x}(u) + p_2\partial_2\mathbf{x}(u)$로 쓰면
$$
\begin{aligned}
L_{p_j} &= \langle w, \partial_j\mathbf{x}(u) \rangle, \\
L_{u_j} &= \langle w,\ p_1\partial_j\partial_1\mathbf{x}(u) \\
&\qquad\ + p_2\partial_j\partial_2\mathbf{x}(u) \rangle
\end{aligned}
$$
이다. $\gamma = \mathbf{x} \circ c$로 두자. $(t, c(t), c'(t))$에서 $w = \gamma'(t)$이다. $\partial_j\mathbf{x}$는 연속미분가능하므로 곡면 곡선 (1)에 의해 $t$에서의 값이 $\partial_j\mathbf{x}(c(t))$인 곡선은 미분가능하고 그 도함수는 $c_1'\,\partial_1\partial_j\mathbf{x}(c) + c_2'\,\partial_2\partial_j\mathbf{x}(c)$이다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]에 의해 $\partial_i\partial_j\mathbf{x} = \partial_j\partial_i\mathbf{x}$이므로
$$
\begin{aligned}
&\frac{d}{dt}\langle \gamma', \partial_j\mathbf{x}(c) \rangle \\
&\quad = \langle \gamma'', \partial_j\mathbf{x}(c) \rangle \\
&\qquad + \langle \gamma',\ c_1'\,\partial_j\partial_1\mathbf{x}(c) \\
&\qquad\qquad\ + c_2'\,\partial_j\partial_2\mathbf{x}(c) \rangle \\
&\quad = \langle \gamma'', \partial_j\mathbf{x}(c) \rangle + L_{u_j}
\end{aligned}
$$
이다. 왼쪽은 $L_{p_j}$의 도함수이므로, 여러 함수 (2)에 의해 $c$가 극값곡선인 것은 정확히 모든 $t$와 $j = 1, 2$에서 $\langle \gamma''(t), \partial_j\mathbf{x}(c(t)) \rangle = 0$일 때이다. 이것은 측지선의 (1)의 (나)이다.

$\mathbf{x}$가 세 번 연속미분가능하면 제1 기본 형식의 (5)에 의해 $L$은 두 번 연속미분가능하다. $(L_{p_jp_i})$는 $\mathbf{x}$의 제1 기본 형식의 행렬이고 양의 정부호이므로(제1 기본 형식의 (3)), 여러 함수 (4)에 의해 극값곡선은 두 번 연속미분가능하다.

**(2).** $v(t) = \lVert (\mathbf{x} \circ c)'(t) \rVert$는 조각마다 연속이다. 조각 (11)을 $1$과 $v$에 쓰면
$$
\Bigl(\int_a^b v\Bigr)^2 \le (b - a)\int_a^b v^2
$$
이고, 등호는 정확히 $v$가 유한 개의 점을 빼고 상수일 때 성립한다.

**(3).** 먼저 모든 $c \in \mathscr{C}$에서
$$
\begin{aligned}
2(b - a)\,m \le \ell(\mathbf{x} \circ c)^2, \\
m = \inf\{\mathfrak{J}_L(\tilde{c}) : \tilde{c} \in \mathscr{C}\}
\end{aligned}
$$
임을 보이자. 이것을 (다)라 하자. $\varepsilon > 0$이고 $v$가 $\mathbf{x} \circ c$의 속력, $\lambda = \ell(\mathbf{x} \circ c) + \varepsilon(b - a)$라 하자. $\lambda > 0$이고
$$
h(t) = a + \frac{b - a}{\lambda}\int_a^t (v + \varepsilon)
$$
으로 두면 조각 (7)에 의해 $h \in \mathsf{PC}^1[a, b]$이고 한쪽 값에서 $h' = (b - a)(v + \varepsilon)/\lambda > 0$이며 $h(a) = a$, $h(b) = b$이다. 조각 (12)에 의해 $\tilde{c} = c \circ h^{-1}$은 조각마다 연속미분가능하고 $\mathscr{C}$에 든다. $\mathbf{x} \circ \tilde{c}$의 $h(t)$에서의 속력은 유한 개의 점을 빼고
$$
\begin{aligned}
\frac{v(t)}{h'(t)} &= \frac{\lambda}{b - a}\cdot\frac{v(t)}{v(t) + \varepsilon} \\
&\le \frac{\lambda}{b - a}
\end{aligned}
$$
이므로 $m \le \mathfrak{J}_L(\tilde{c}) \le \lambda^2/(2(b - a))$이다. $\varepsilon > 0$은 임의이므로 $2(b - a)m \le \ell(\mathbf{x} \circ c)^2$이다.

(가)를 가정하면 $\mathfrak{J}_L(c_0) = m$이므로 (2)와 (다)에 의해 모든 $c \in \mathscr{C}$에서
$$
\begin{aligned}
\ell(\mathbf{x} \circ c_0)^2 &\le 2(b - a)\,\mathfrak{J}_L(c_0) \\
&\le \ell(\mathbf{x} \circ c)^2
\end{aligned}
$$
이다. 따라서 길이가 최소이다. $c = c_0$으로 두면 두 부등호가 모두 등호이므로 (2)에 의해 속력이 일정하다. 거꾸로 (나)를 가정하면 (2)의 등호와 (2)에 의해
$$
\begin{aligned}
2(b - a)\,\mathfrak{J}_L(c_0) &= \ell(\mathbf{x} \circ c_0)^2 \\
&\le \ell(\mathbf{x} \circ c)^2 \\
&\le 2(b - a)\,\mathfrak{J}_L(c)
\end{aligned}
$$
이므로 (가)가 성립한다.

(가)이면 $c_0$은 전역 최소이고 따라서 약한 극소이므로, 여러 함수 (2)에 의해 적분 꼴을 만족한다. $c_0$이 두 번 연속미분가능하면 극값곡선이고, (1)에 의해 측지선이다.

**(4).** 회전면의 (1)에 의해 $E = \lVert \alpha'(p_1) \rVert^2$, $F = 0$, $G = \alpha_1(p_1)^2$이다. 유한 개의 점을 빼고
$$
\begin{aligned}
&\lVert (\mathbf{x}_\alpha \circ c)' \rVert^2 \\
&\quad = \lVert \alpha'(c_1) \rVert^2(c_1')^2 \\
&\qquad + \alpha_1(c_1)^2(c_2')^2, \\
&\lVert (\mathbf{x}_\alpha \circ c)' \rVert \\
&\quad \ge \lVert \alpha'(c_1) \rVert\,|c_1'| \\
&\quad \ge \lVert \alpha'(c_1) \rVert\,c_1'
\end{aligned}
$$
이다. $A(\sigma) = \int_{\sigma_0}^{\sigma} \lVert \alpha'(s) \rVert\,ds$는 $I$에서 연속미분가능하고 $A' = \lVert \alpha' \rVert$이므로([[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]), 조각 (8)의 (iii)과 (6)에 의해 마지막 식의 적분은 $A(\sigma_1) - A(\sigma_0)$이다. 등호가 성립하면 조각 (4)에 의해 유한 개의 점을 빼고 두 부등호가 모두 등호이다. $\alpha_1 > 0$이고 $\lVert \alpha' \rVert > 0$이므로 이것은 $c_2' = 0$이고 $c_1' \ge 0$이라는 것과 같고, 조각 (6)에 의해 $c_2$는 상수이다. 거꾸로 그러면 등호가 성립한다.
:::

## 예시와 반례

:::example[평면]
$\mathbf{x}(p) = (p_1, p_2, 0)$이면 $L = \frac{1}{2}(p_1^2 + p_2^2)$이고 오일러–라그랑주 방정식은 $c_1'' = c_2'' = 0$입니다. 극값곡선은 정확히 $c(t) = q + tw$ 꼴의 곡선이고, [[examples-of-geodesics|측지선의 예]]의 (1)이 말하는 평면의 측지선과 같습니다.
:::

:::counterexample[가장 짧지만 측지선이 아닌 곡선]
같은 평면에서 $[0, 1]$ 위의 $c(t) = (t^2, 0)$은 $(0, 0)$에서 $(1, 0)$까지 선분을 따라가므로 길이가 $1$로 가장 짧습니다. 그러나 $c_1'' = 2 \ne 0$이므로 측지선이 아닙니다. 에너지는 $\frac{1}{2}\int_0^1 4t^2\,dt = \frac{2}{3}$로, 고르게 달리는 $(t, 0)$의 에너지 $\frac{1}{2}$보다 큽니다.
:::

:::counterexample[측지선이지만 가장 짧지 않은 곡선]
반지름 $1$인 구면 좌표 $\mathbf{x}(p) = (\cos p_1\cos p_2, \cos p_1\sin p_2, \sin p_1)$, $|p_1| < \pi/2$에서 적도 $c(t) = (0, t)$, $0 \le t \le 3\pi/2$는 측지선의 예의 (4)의 (ii)에 의해 측지선이고 길이는 $3\pi/2$입니다. 매개변수 평면의 같은 두 점을, 경선을 따라 $p_1 = \pi/3$까지 올라가 그 위선을 따라간 뒤 다시 내려오는 곡선으로 이으면 길이는
$$
2\cdot\frac{\pi}{3} + \frac{3\pi}{2}\cos\frac{\pi}{3} = \frac{17\pi}{12}
$$
로 더 짧습니다. 그러므로 (1)에서 측지선이 최소라는 결론은 나오지 않습니다.
:::

## 확인 질문

:::check[시간을 늘리면]
길이가 $\lambda$인 곡선을 길이가 $\tau$인 시간 구간에서 일정한 속력으로 달리면 에너지는 얼마입니까?

---

속력이 $\lambda/\tau$이므로 $\frac{1}{2}\tau(\lambda/\tau)^2 = \lambda^2/(2\tau)$입니다. (2)의 등호의 경우입니다. 같은 길이라도 시간이 길면 에너지가 작으므로, (3)에서 구간 $[a, b]$를 고정하고 견줍니다.
:::

:::check[이 정리가 말하지 않는 것]
측지선을 아주 짧게 자르면 그 조각은 두 끝점을 잇는 가장 짧은 곡선입니까?

---

이 정리만으로는 알 수 없습니다. (3)은 최소인 곡선이 측지선이라는 방향이고, (4)는 회전면의 경선에만 답합니다. 일반적인 측지선의 짧은 조각이 가장 짧다는 것은 여기서 증명하지 않았습니다.
:::
