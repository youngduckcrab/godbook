---
title: 파동방정식의 일반해
title_en: General Solution of the Wave Equation
aliases: [파동방정식의 두 진행파, 파동방정식의 평행사변형 등식, general solution of the wave equation, travelling waves, parallelogram identity for the wave equation]
kind: theorem
field: partial-differential-equations
msc: ["35L05"]
level: undergrad
summary: "볼록인 열린집합에서 파동방정식의 해는 정확히 F(x + ct) + H(x − ct) 꼴의 함수이다. F 와 H 는 두 번 연속미분가능하고 상수를 주고받는 것을 빼면 하나뿐이다. 그래서 띠나 반평면에서 정해진 해는 평면 전체의 해로 하나의 방법으로 넓혀지고, 변이 특성선인 평행사변형의 마주 보는 꼭짓점에서 값의 합이 같다."
requires: [interval, derivative, higher-derivative, chain-rule, derivative-and-monotonicity, fundamental-theorem-of-calculus-second-form, continuous-function, convex-set, linear-map, open-set-in-metric-space, euclidean-metric-on-rn, homeomorphism, partial-derivative, second-partial-derivatives, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, symmetry-of-mixed-partial-derivatives, partial-differential-equation, linear-change-of-variables-in-pde, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, absolute-value]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, D'Alembert Method 절, Over the Real Line 소절, wave_equ.tex:62–133; 같은 절 Over a Finite Interval 소절, wave_equ.tex:326–338"
    checked: original
    note: "출처는 η = x − ct, ξ = x + ct 로 바꾸어 얻은 방정식을 ξ 로 적분하고 다시 η 로 적분해 u(x, t) = F(x − ct) + G(x + ct) 를 얻는다. 이 항목의 F 는 출처의 G 이고 H 는 출처의 F 이다. 출처는 이 소절에서 x 가 실수 전체이고 t > 0 인 곳을 다룬다. 이 항목은 볼록인 열린집합에서 진술하고, F 와 H 가 두 번 연속미분가능하다는 것과 상수를 빼고 하나뿐이라는 것을 함께 증명한다. (5)의 평행사변형 등식은 둘째 자리의 u(a) + u(c) = u(d) + u(b) 이다. 111행의 셋째 항은 ∂²u/∂η∂ξ 로 적혀 있는데 83–91행의 ∂²u/∂x² 의 식대로라면 ∂²u/∂ξ² 이다. 그다음 줄의 결론은 맞다."
  - ref: lebl-diffyqs
    loc: "4.8절 D'Alembert solution of the wave equation, 4.8.1 소절 Change of variables (p.252–253), 4.8.3 소절 (p.255), Exercise 4.8.5 (p.257)"
    checked: original
    note: "출처는 𝜕²y/𝜕ξ𝜕η = 0 을 η 로 적분하고 다시 ξ 로 적분해 y = A(x − at) + B(x + at) 를 얻고, 해가 속도 a 로 서로 반대로 가는 두 파동의 겹침이라고 적는다. Exercise 4.8.5 는 사인 급수의 항마다 삼각함수의 항등식을 써서 달랑베르 식을 얻게 한다. 예시 '서 있는 파동을 두 진행파로 나누기'가 한 항에서 하는 계산이다."
  - ref: trench-differential-equations-bvp
    loc: "The Wave Equation 절, Theorem 12.2.2 의 증명, 식 (12.2.10), 이 판의 book/chapters/12/12.2.tex:239–258; The Plucked String 소절, 12.2.tex:553–557"
    checked: original
    note: "예시 '서 있는 파동을 두 진행파로 나누기'의 등식은 식 (12.2.10)에서 n = 1, L = π 인 경우이다. The Plucked String 소절은 x + at 와 x − at 의 함수인 두 항을 'traveling waves' 라 부른다."
  - ref: lebl-guide-complex-analysis
    loc: "7.1절 Harmonic Functions, Remark 7.1.9 (p.169)"
    checked: original
    note: "속도가 1 인 파동방정식의 연산자를 두 일계 연산자의 곱으로 나누어 해를 A(x + t) + B(x − t) 꼴로 적고, 라플라시안을 같은 방법으로 나누는 것과 견준다. (1)의 분해와 같은 꼴이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$c$는 양의 실수이다. $\mathbb{R}^2$의 점을 $(x, t)$로 쓰고 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 파동방정식 $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 (ii)의 것이다. 곧 두 번 연속미분가능하고 방정식을 만족하는 함수이다. [[interval|구간]] $I$ 위의 실함수 $F$가 **두 번 연속미분가능하다**는 것은 정확히 $F$가 $2$번 미분가능하고 이계도함수 $F''$이 연속함수일 때이다([[higher-derivative|고계 도함수]]). $\mathbb{R}$의 열린집합인 구간을 여기서는 **열린구간**이라 하고, $\mathbb{R}$과 $\{s : a < s\}$, $\{s : s < a\}$도 여기에 넣는다. 볼록은 [[convex-set|볼록집합]]의 것이다.

$G$가 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]]일 때
$$
\begin{aligned}
I &= \{x + ct : (x, t) \in G\}, \\
J &= \{x - ct : (x, t) \in G\}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (두 파동의 합) $I_0$, $J_0$이 열린구간이고 $I \subseteq I_0$, $J \subseteq J_0$이며, $F : I_0 \to \mathbb{R}$와 $H : J_0 \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. 그러면
   $$
   u(x, t) = F(x + ct) + H(x - ct)
   $$
   로 정한 $u : G \to \mathbb{R}$는 $G$에서 파동방정식의 해이다. $G$의 모든 점에서
   $$
   \begin{aligned}
   \partial_1 u &= F'(x + ct) \\
   &\quad + H'(x - ct), \\
   \partial_2 u &= c\,F'(x + ct) \\
   &\quad - c\,H'(x - ct), \\
   \partial_1\partial_1 u &= F''(x + ct) \\
   &\quad + H''(x - ct)
   \end{aligned}
   $$
   이다.
2. (**일반해**) $G$가 공집합이 아니고 볼록이면 $I$와 $J$는 열린구간이다. 이때 $u : G \to \mathbb{R}$가 $G$에서 파동방정식의 해인 것은 정확히, 두 번 연속미분가능한 $F : I \to \mathbb{R}$와 $H : J \to \mathbb{R}$가 있어 $G$의 모든 $(x, t)$에서 $u(x, t) = F(x + ct) + H(x - ct)$일 때이다.
3. (상수를 빼고 하나뿐) $G$가 공집합이 아니고 볼록이며, 함수 $F, F_1 : I \to \mathbb{R}$와 $H, H_1 : J \to \mathbb{R}$가 $G$의 모든 $(x, t)$에서
   $$
   \begin{aligned}
   &F(x + ct) + H(x - ct) \\
   &\quad = F_1(x + ct) + H_1(x - ct)
   \end{aligned}
   $$
   를 만족한다고 하자. 그러면 어떤 실수 $C$가 있어 $I$에서 $F_1 = F + C$이고 $J$에서 $H_1 = H - C$이다.
4. (해를 넓히기) $G$가 공집합이 아니고 볼록이라 하자.
   $$
   \begin{aligned}
   \widehat{G} = \{(x, t) \in \mathbb{R}^2 :\ &x + ct \in I, \\
   &x - ct \in J\}
   \end{aligned}
   $$
   는 $G$를 부분집합으로 갖는 볼록인 열린집합이다. $u$가 $G$에서 파동방정식의 해이면, $\widehat{G}$에서 파동방정식의 해이고 $G$에서 $u$와 같은 함수 $\widehat{u} : \widehat{G} \to \mathbb{R}$가 정확히 하나 있다. $A$가 열린구간이고 $G$가
   $$
   \begin{aligned}
   &\{(x, t) : x \in \mathbb{R},\ t \in A\}, \\
   &\{(x, t) : x \in A,\ t \in \mathbb{R}\}
   \end{aligned}
   $$
   가운데 하나이면 $\widehat{G} = \mathbb{R}^2$이다.
5. (**평행사변형 등식**) $\chi(\xi, \eta) = \bigl(\frac{\xi + \eta}{2}, \frac{\xi - \eta}{2c}\bigr)$는 [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (5)의 사상이다. $G$가 볼록이고 $u$가 $G$에서 파동방정식의 해이며, 실수 $\xi_1, \xi_2, \eta_1, \eta_2$에 대하여 네 점 $\chi(\xi_i, \eta_j)$가 모두 $G$의 점이면
   $$
   \begin{aligned}
   &u(\chi(\xi_1, \eta_1)) + u(\chi(\xi_2, \eta_2)) \\
   &\quad = u(\chi(\xi_1, \eta_2)) \\
   &\qquad + u(\chi(\xi_2, \eta_1))
   \end{aligned}
   $$
   이다. 특히 실수 $s$에 대하여 $(x, t \pm s)$와 $(x \pm cs, t)$가 모두 $G$의 점이면
   $$
   \begin{aligned}
   &u(x, t + s) + u(x, t - s) \\
   &\quad = u(x + cs, t) + u(x - cs, t)
   \end{aligned}
   $$
   이다.
:::

:::english
$c$ is a positive real number, points of $\mathbb{R}^2$ are written $(x, t)$, and solutions of the wave equation $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u$ are twice continuously differentiable functions satisfying it. A real function $F$ on an interval is **twice continuously differentiable** exactly when it is twice differentiable and $F''$ is continuous. Intervals that are open subsets of $\mathbb{R}$, unbounded ones included, are called open intervals here.

For an open set $G$ of $\mathbb{R}^2$ put $I = \{x + ct : (x, t) \in G\}$ and $J = \{x - ct : (x, t) \in G\}$.

1. (Sums of two waves) If $I_0 \supseteq I$ and $J_0 \supseteq J$ are open intervals and $F : I_0 \to \mathbb{R}$, $H : J_0 \to \mathbb{R}$ are twice continuously differentiable, then $u(x, t) = F(x + ct) + H(x - ct)$ is a solution of the wave equation on $G$, with $\partial_1 u = F'(x + ct) + H'(x - ct)$, $\partial_2 u = c\,F'(x + ct) - c\,H'(x - ct)$ and $\partial_1\partial_1 u = F''(x + ct) + H''(x - ct)$.
2. (**General solution**) If $G$ is nonempty and convex, then $I$ and $J$ are open intervals, and $u : G \to \mathbb{R}$ is a solution of the wave equation on $G$ exactly when there are twice continuously differentiable $F : I \to \mathbb{R}$ and $H : J \to \mathbb{R}$ with $u(x, t) = F(x + ct) + H(x - ct)$ on $G$.
3. (Uniqueness up to a constant) Let $G$ be nonempty and convex, and let functions $F, F_1 : I \to \mathbb{R}$ and $H, H_1 : J \to \mathbb{R}$ satisfy $F(x + ct) + H(x - ct) = F_1(x + ct) + H_1(x - ct)$ on $G$. Then there is a real number $C$ with $F_1 = F + C$ on $I$ and $H_1 = H - C$ on $J$.
4. (Extending solutions) Let $G$ be nonempty and convex. Then $\widehat{G} = \{(x, t) : x + ct \in I,\ x - ct \in J\}$ is a convex open set containing $G$, and every solution $u$ of the wave equation on $G$ is the restriction of exactly one solution $\widehat{u}$ on $\widehat{G}$. If $G$ is $\{(x, t) : x \in \mathbb{R},\ t \in A\}$ or $\{(x, t) : x \in A,\ t \in \mathbb{R}\}$ for an open interval $A$, then $\widehat{G} = \mathbb{R}^2$.
5. (**Parallelogram identity**) Let $\chi(\xi, \eta) = \bigl(\frac{\xi + \eta}{2}, \frac{\xi - \eta}{2c}\bigr)$ be the map of (5) of the entry on linear changes of variables. If $G$ is convex, $u$ is a solution on $G$ and the four points $\chi(\xi_i, \eta_j)$ lie in $G$, then $u(\chi(\xi_1, \eta_1)) + u(\chi(\xi_2, \eta_2)) = u(\chi(\xi_1, \eta_2)) + u(\chi(\xi_2, \eta_1))$. In particular $u(x, t + s) + u(x, t - s) = u(x + cs, t) + u(x - cs, t)$ whenever the four points $(x, t \pm s)$ and $(x \pm cs, t)$ lie in $G$.
:::

## 직관

$H(x - ct)$는 시각 $0$의 그래프 $H(x)$를 오른쪽으로 $ct$만큼 민 것입니다. 모양이 변하지 않고 속도 $c$로 오른쪽으로 갑니다. $F(x + ct)$는 같은 속도로 왼쪽으로 갑니다. 이 정리는 파동방정식의 해가 이런 두 파동을 겹친 것뿐이라고 말합니다. 두 파동은 서로 지나가면서 상대의 모양을 바꾸지 않습니다.

까닭은 특성좌표에 있습니다. $\xi = x + ct$와 $\eta = x - ct$로 쓰면 방정식은 $\partial_1\partial_2 v = 0$이 됩니다. $\eta$에 대한 변화율이 $\xi$에 따라 달라지지 않으므로 그 변화율은 $\eta$만의 함수이고, 그것을 적분해 빼면 $\xi$만의 함수가 남습니다. "$\xi$에 따라 달라지지 않는다"는 말은 $\eta$를 고정하고 $\xi$를 끊김 없이 움직일 수 있어야 쓸 수 있습니다. $G$가 볼록이라는 가정이 그것을 보장합니다. 볼록이 아니면 (2)가 깨지기도 합니다.

(4)는 이 꼴이 주는 뜻밖의 결과입니다. 띠 $0 < x < \pi$에서만 정해진 해라도, 모든 시각에서 정해져 있으면 $F$와 $H$는 실수 전체에서 정해지고, 따라서 해는 평면 전체로 넓혀집니다. 줄의 끝에서 일어나는 일을 줄 밖까지 이어진 파동으로 설명할 수 있는 것은 이 때문입니다.

(5)의 네 점은 변의 방향이 $x = ct$와 $x = -ct$에 나란한 평행사변형의 꼭짓점입니다. 세 꼭짓점의 값을 알면 나머지 하나의 값을 압니다.

## 증명

:::idea
(1)은 연쇄법칙입니다. (2)는 특성좌표에서 $\partial_2 v$가 $\eta$만의 함수라는 것을 보이고 적분합니다. (3)은 한 좌표를 고정하고 다른 좌표를 조금 움직여 두 함수의 차가 상수라는 것을 얻습니다. (4)와 (5)는 (2)의 꼴에서 바로 나옵니다.
:::

:::hint
$G$를 특성좌표로 옮긴 집합 $V$에서 $\eta$를 고정하면 $\xi$가 움직이는 범위는 열린구간입니다.
:::

:::hint
$k(\eta) = \partial_2 v(\xi, \eta)$는 $\xi$를 어떻게 잡아도 같은 값입니다. $H' = k$인 $H$를 만들고 $v - H$를 봅니다.
:::

:::proof
$\chi$는 [[homeomorphism|위상동형사상]]이고 그 역은 $(x, t)$를 $(x + ct, x - ct)$로 보낸다([[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (5)). 이 역을 $T$라 하면 $T : \mathbb{R}^2 \to \mathbb{R}^2$는 [[linear-map|선형사상]]이다. $V = T(G) = \chi^{-1}(G)$로 둔다. $V$는 열린집합이고 $I = \{\xi : (\xi, \eta) \in V\}$, $J = \{\eta : (\xi, \eta) \in V\}$이다.

**1의 증명.** $x + ct$와 $x - ct$는 $(x, t)$의 일차식이므로 두 번 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 연산]]의 (1)). 같은 항목의 (6)과 (2)에 의해 $u$는 두 번 연속미분가능하고, (6)의 편도함수의 식에서 $\partial_1 u$와 $\partial_2 u$의 식을 얻는다. $F'$과 $H'$에 (6)을 한 번 더 쓰면 $\partial_1\partial_1 u = F''(x + ct) + H''(x - ct)$이고 $\partial_2\partial_2 u = c^2F''(x + ct) + c^2H''(x - ct)$이다. 그러므로 $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u$이다.

**2의 증명.** $V$는 볼록집합의 선형사상에 의한 상이므로 볼록이고, $I$와 $J$는 $V$의 두 좌표 함수에 의한 상이므로 $\mathbb{R}$의 볼록집합이다([[convex-set|볼록집합]]의 (2)의 (iii)). $(\xi, \eta) \in V$이면 $V$가 열린집합이므로 $\xi$와 $\eta$에 가까운 수도 각각 $I$와 $J$에 든다. 따라서 $I$와 $J$는 공집합이 아닌 열린집합이고, 볼록이면서 점을 둘 이상 가지므로 구간이다([[convex-set|볼록집합]]의 (4)). 같은 까닭으로 $\eta \in J$마다 $\{\xi : (\xi, \eta) \in V\}$는 열린구간이고, $\xi \in I$마다 $\{\eta : (\xi, \eta) \in V\}$는 열린구간이다.

$F$와 $H$가 있으면 $u$가 해라는 것은 (1)이다. 거꾸로 $u$가 해라 하고 $v = u \circ \chi : V \to \mathbb{R}$라 하자. $v$는 두 번 연속미분가능하고 $V$에서 $\partial_1\partial_2 v = 0$이다([[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (5)). $\eta \in J$를 고정하면, $\xi$에서의 값이 $\partial_2 v(\xi, \eta)$인 함수는 열린구간 $\{\xi : (\xi, \eta) \in V\}$에서 미분가능하고 도함수가 $0$이므로 상수함수이다([[second-partial-derivatives|이계 편도함수]]의 (2), [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)). 그 값을 $k(\eta)$라 하자. 그러면 함수 $k : J \to \mathbb{R}$가 정해지고, $V$의 모든 점에서 $\partial_2 v(\xi, \eta) = k(\eta)$이다.

$k$는 미분가능하고 $k'$은 연속이다. $\eta_0 \in J$이면 $(\xi_0, \eta_0) \in V$인 $\xi_0$이 있고, $\eta_0$에 가까운 $\eta$에서는 $(\xi_0, \eta) \in V$이고 $k(\eta) = \partial_2 v(\xi_0, \eta)$이다. 그런 $\eta$에서 $k$는 미분가능하고 $k'(\eta) = \partial_2\partial_2 v(\xi_0, \eta)$이며, 이것은 $\eta$의 연속함수이다.

$\eta_* \in J$를 하나 잡고 $H(\eta) = \int_{\eta_*}^{\eta} k$로 둔다. $H' = k$이므로([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)) $H : J \to \mathbb{R}$는 두 번 연속미분가능하다. $(\xi, \eta) \in V$에서의 값이 $v(\xi, \eta) - H(\eta)$인 함수를 생각한다. $\xi \in I$를 고정하면 이것은 열린구간 $\{\eta : (\xi, \eta) \in V\}$에서 $\eta$에 대하여 미분가능하고 도함수가 $k(\eta) - k(\eta) = 0$이므로 상수함수이다. 그 값을 $F(\xi)$라 하면 $V$에서 $v(\xi, \eta) = F(\xi) + H(\eta)$이다. $(\xi_0, \eta_0) \in V$이면 $\xi_0$에 가까운 $\xi$에서 $F(\xi) = v(\xi, \eta_0) - H(\eta_0)$이므로 $F$는 두 번 연속미분가능하다. $u = v \circ T$이므로 $u(x, t) = F(x + ct) + H(x - ct)$이다.

**3의 증명.** 가정은 $V$의 모든 $(\xi, \eta)$에서 $F_1(\xi) - F(\xi) = H(\eta) - H_1(\eta)$라는 것이다. $\xi_0 \in I$이면 $(\xi_0, \eta_0) \in V$인 $\eta_0$이 있고, $\xi_0$에 가까운 $\xi$에서 $F_1(\xi) - F(\xi) = H(\eta_0) - H_1(\eta_0)$이다. 곧 $F_1 - F$는 $\xi_0$ 가까이에서 상수이므로 $\xi_0$에서 미분가능하고 미분계수가 $0$이다. $\xi_0$은 구간 $I$의 아무 점이므로 $F_1 - F$는 어떤 상수 $C$이다. $\eta \in J$이면 $(\xi, \eta) \in V$인 $\xi$가 있으므로 $H(\eta) - H_1(\eta) = F_1(\xi) - F(\xi) = C$이다.

**4의 증명.** $T(\widehat{G})$는 $\xi \in I$, $\eta \in J$인 $(\xi, \eta)$ 전체의 집합이다. 이것은 볼록인 열린집합이므로 $\widehat{G}$도 그렇고, $G \subseteq \widehat{G}$이다. (2)의 $F$와 $H$로 $\widehat{u}(x, t) = F(x + ct) + H(x - ct)$로 정하면, (1)에 의해 $\widehat{u}$는 $\widehat{G}$에서 해이고 $G$에서 $u$와 같다. $w$도 그런 함수라 하자. $\widehat{G}$의 점의 $x + ct$ 전체는 $I$이고 $x - ct$ 전체는 $J$이므로, (2)에 의해 $w(x, t) = F_1(x + ct) + H_1(x - ct)$인 $F_1 : I \to \mathbb{R}$, $H_1 : J \to \mathbb{R}$가 있다. $G$에서 $w = u$이므로 (3)에 의해 $F_1 = F + C$, $H_1 = H - C$이고, 따라서 $w = \widehat{u}$이다.

$G = \{(x, t) : x \in \mathbb{R},\ t \in A\}$이면 $t \in A$를 고정하고 $x$를 움직여 $I = J = \mathbb{R}$을 얻는다. $G = \{(x, t) : x \in A,\ t \in \mathbb{R}\}$이면 $x \in A$를 고정하고 $t$를 움직인다. 두 집합은 모두 볼록인 열린집합이다.

**5의 증명.** (2)의 $F$와 $H$로 쓰면 $u(\chi(\xi_i, \eta_j)) = F(\xi_i) + H(\eta_j)$이므로 양쪽이 모두 $F(\xi_1) + F(\xi_2) + H(\eta_1) + H(\eta_2)$이다. $\xi_1 = x + ct + cs$, $\eta_1 = x - ct - cs$, $\xi_2 = x + ct - cs$, $\eta_2 = x - ct + cs$로 두면 $\chi(\xi_1, \eta_1) = (x, t + s)$, $\chi(\xi_2, \eta_2) = (x, t - s)$, $\chi(\xi_1, \eta_2) = (x + cs, t)$, $\chi(\xi_2, \eta_1) = (x - cs, t)$이다.
:::

## 예시와 반례

:::example[서 있는 파동을 두 진행파로 나누기]
$u(x, t) = \sin x\cos(ct)$는 자리마다 제자리에서 오르내리는 것처럼 보이는 해입니다. 사인의 덧셈정리([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2))에서
$$
\begin{aligned}
&\sin x\cos(ct) \\
&\quad = \tfrac{1}{2}\sin(x + ct) \\
&\qquad + \tfrac{1}{2}\sin(x - ct)
\end{aligned}
$$
입니다. 높이가 절반인 두 사인 파동이 서로 반대쪽으로 가고, 그 겹침이 제자리에서 오르내리는 모양이 됩니다. $F(s) = H(s) = \frac{1}{2}\sin s$로 잡은 것이고, (3)에 의해 다른 선택은 $F(s) = \frac{1}{2}\sin s + C$, $H(s) = \frac{1}{2}\sin s - C$뿐입니다.
:::

:::example[u(x, t) = xt 의 두 파동]
$\partial_2\partial_2 u = 0 = c^2\,\partial_1\partial_1 u$이므로 $u(x, t) = xt$는 모든 $c$에서 해입니다. $\chi$로 옮기면 $v(\xi, \eta) = \frac{(\xi + \eta)(\xi - \eta)}{4c} = \frac{\xi^2 - \eta^2}{4c}$이므로
$$
\begin{aligned}
xt &= \frac{(x + ct)^2}{4c} \\
&\quad - \frac{(x - ct)^2}{4c}
\end{aligned}
$$
입니다. 두 파동은 속도 $c$마다 다르지만 합은 같습니다.
:::

:::example[사분면에서 정해진 해를 넓히기]
$G = \{(x, t) : x > 0,\ t > 0\}$은 볼록인 열린집합이고 $I = \{s : 0 < s\}$, $J = \mathbb{R}$입니다. 따라서 $\widehat{G} = \{(x, t) : x + ct > 0\}$입니다. 이 사분면의 해는 $x + ct > 0$인 반평면까지 넓혀집니다. 평면 전체로는 넓혀지지 않는 해도 있습니다. $u(x, t) = (x + ct)^{-1}$이 그렇습니다. $x + ct$가 $0$에 가까워지면 값이 얼마든지 커지기 때문입니다.
:::

:::counterexample[원점에서 끝나는 반직선을 뺀 평면]
$G = \mathbb{R}^2 - \{(s, s) : s \le 0\}$이라 하고 $c = 1$이라 합시다. $G$는 열린집합이지만 볼록이 아닙니다. $G$의 점은 특성좌표로 $\eta = x - t \ne 0$이거나 $\xi = x + t > 0$인 점입니다. $\xi < 0$이고 $\eta > 0$이면 $u(x, t) = (x + t)^3$, $G$의 다른 점에서는 $u(x, t) = 0$으로 정합니다.

$u$는 해입니다. 식이 바뀌는 $G$의 점은 $\xi = 0$, $\eta > 0$인 점뿐이고, 그 둘레에서 $u$는 $\xi < 0$일 때 $\xi^3$, $\xi \ge 0$일 때 $0$인 $\xi$만의 두 번 연속미분가능한 함수입니다. $\xi < 0$, $\eta = 0$인 점은 $G$에서 빠져 있습니다. $G$의 점마다 그 둘레에서 (1)을 쓸 수 있으므로 $u$는 $G$에서 해입니다([[partial-differential-equation|편미분방정식과 고전적 해]]의 (4)의 (ii)).

그러나 $u(x, t) = F(x + t) + H(x - t)$인 $F$와 $H$는 없습니다. 있다면 $\xi = -1$에서 $\eta = 1$과 $\eta = -1$의 값을 빼서 $H(1) - H(-1) = -1$이고, $\xi = 1$에서 같은 뺄셈을 하면 $H(1) - H(-1) = 0$이기 때문입니다. $\xi = -1$에서는 $\eta$를 $1$에서 $-1$까지 $G$ 안에서 움직일 수 없습니다.
:::

## 확인 질문

:::check[속도가 다른 두 파동방정식을 함께 만족하는 해는 무엇인가?]
$c$와 $c'$이 서로 다른 양의 실수이고 $u : \mathbb{R}^2 \to \mathbb{R}$가 두 방정식의 해이면 $c^2\,\partial_1\partial_1 u = c'^2\,\partial_1\partial_1 u$이므로 $\partial_1\partial_1 u = 0$이고 $\partial_2\partial_2 u = 0$입니다. (2)의 $F$와 $H$로 쓰면 모든 $\xi$, $\eta$에서 $F''(\xi) + H''(\eta) = 0$이므로 $F''$과 $H''$은 $a$와 $-a$인 상수입니다. 적분해서 정리하면 $u(x, t) = p + qx + rt + sxt$ 꼴이고, 이 꼴의 함수는 모든 속도에서 해입니다.
:::

:::check[c = 1 인 해가 u(0, 0) = 2, u(1, 1) = 5, u(−1, 1) = 1 을 만족하면 u(0, 2) 는 얼마인가?]
해가 $\mathbb{R}^2$에서 정해져 있다고 합시다. (5)의 둘째 식을 $(x, t) = (0, 1)$, $s = 1$에 쓰면 $u(0, 2) + u(0, 0) = u(1, 1) + u(-1, 1) = 6$이므로 $u(0, 2) = 4$입니다. 네 점은 변이 $x = t$와 $x = -t$에 나란한 정사각형의 꼭짓점입니다.
:::
