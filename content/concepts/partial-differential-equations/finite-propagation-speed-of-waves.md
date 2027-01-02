---
title: 파동의 유한한 전파 속도와 유일성
title_en: Finite Propagation Speed and Uniqueness for the Wave Equation
aliases: [유한한 전파 속도, 파동방정식의 유일성, 여러 차원의 의존 영역, 파동의 에너지 보존, 파동의 영향 영역, finite propagation speed, uniqueness for the wave equation, domain of dependence in several dimensions, conservation of energy]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35A02", "35L15", "35B30"]
level: grad
summary: 한 점에서의 해의 값은 그 점을 꼭짓점으로 하는 거꾸로 선 빛원뿔의 밑면에서의 초깃값과 원뿔 안의 외력만으로 정해진다는 것을 보인다. 이로부터 크기에 조건을 두지 않은 유일성과, 파동이 속력 c 보다 빨리 퍼지지 않는다는 것과, 전체 공간의 에너지가 보존된다는 것을 얻는다.
requires: [energy-in-a-backward-cone, wave-equation-in-several-dimensions, domain-of-dependence, divergence-theorem-on-balls-in-rn, parameter-integrals-over-open-sets, integral-on-an-open-set, derivative-and-monotonicity, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, interval, open-ball, heine-borel-in-rn, norm-in-inner-product-space, symmetry-of-mixed-partial-derivatives, heat-equation-in-n-variables, tychonoff-nonuniqueness-example, initial-value-problem-for-the-heat-equation, properties-of-heat-flow, finite-sum-of-reals]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Uniqueness of the Solution 절, 정리는 wave_equ_Rn.tex:91–108, 따름정리는 247–255"
    checked: original
    note: "출처의 정리는 외력이 없는 방정식에서 밑면의 초깃값이 0 이면 원뿔에서 해가 0 이라는 것이고, 따름정리는 ℝⁿ × ℝ 에서 초깃값이 같은 두 해가 같다는 것이다. (1)과 (2)는 그것을 낮은 차수의 항과 외력이 있는 방정식, 시각 구간의 끝이 있는 해로 넓힌 것이다. (3)–(5)의 증명은 이 사이트에서 썼다."
  - ref: minucci-hyperbolic-equations-and-general-relativity
    loc: "3.3.3절, Corollary 3.3.1, Corollary 3.3.2 (p.77)"
    checked: original
    note: "밑면에서 초깃값이 0 이면 자른 원뿔 안에서 해가 0 이라는 것과, 한 점의 값이 그 점을 꼭짓점으로 하는 특성 원뿔이 t = 0 에서 자르는 공 안의 초깃값으로 정해진다는 것이다. 외력이 없을 때의 (1)이다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.3.1절 (p.143); 11.1.2절 (p.189)"
    checked: original
    note: "p.143 은 n = 1 에서 의존 영역과 영향 영역을 정하고 영향 영역을 빛원뿔이라 부른다. p.189 는 열방정식에서 처음 온도가 구간 밖에서 0 이어도 t > 0 이면 해가 어디서나 0 이 아니라고 적으며, (5)의 (ii)의 열방정식 쪽과 견줄 수 있다."
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1.3절, Lemma 1.9 (pp.6–7)"
    checked: original
    note: "같은 이름의 성질을 비선형 항이 있는 방정식의 두 해에 대하여 적는다. 이 항목의 (1)은 일차식의 낮은 차수 항만 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수이다. 점 $(x, t)$, $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$과 $\Omega \times I$에서의 해, 초깃값 $u(\cdot, 0)$, $\partial_tu(\cdot, 0)$은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이다. 거꾸로 선 빛원뿔
$$
\begin{aligned}
&\Gamma(p, t_0) = \{(x, t) : \\
&\quad 0 \le t \le t_0,\ \lVert x - p \rVert \le c(t_0 - t)\}
\end{aligned}
$$
과 에너지 밀도 $e_u = \frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2$은 [[energy-in-a-backward-cone|거꾸로 선 빛원뿔 안의 에너지]]의 것이고, [[open-ball|열린 공과 닫힌 공]]은 $B(p, r)$, $C(p, r)$로 쓴다. $C(p, 0) = \{p\}$로 둔다.

**낮은 차수의 항이 있는 방정식.** 이 항목에서 $(\ast)$는 방정식
$$
\begin{aligned}
&\partial_t\partial_tu = c^2\operatorname{lap} u + a\,\partial_tu \\
&\ + \langle b, \operatorname{grad} u \rangle + qu + h
\end{aligned} \quad (\ast)
$$
이다. $a$, $q$, $h$는 실숫값 함수이고 $b$는 $\mathbb{R}^n$ 값 함수이며, $a = q = 0$, $b = 0$이어도 된다. $(\ast)$의 해는 이 식의 낮은 차수의 항을 모두 외력으로 보았을 때의 해를 말한다.

다음이 성립한다. (2)–(4)에서 $I$는 $0$을 품고 점을 둘 이상 갖는 [[interval|구간]]이다.

1. (**의존 영역**) $p \in \mathbb{R}^n$, $t_0 > 0$이고, $U \subseteq \mathbb{R}^n$은 $C(p, ct_0) \subseteq U$인 열린집합, $I$는 $[0, t_0] \subseteq I$인 구간이라 하자. $u_1, u_2 : U \times I \to \mathbb{R}$는 저마다 어떤 외력에 대한 해이고, $0 < t < t_0$인 $\Gamma(p, t_0)$의 모든 점에서 **같은** $(\ast)$를 만족한다고 하자. 여기서 $a, q : \Gamma(p, t_0) \to \mathbb{R}$와 $b : \Gamma(p, t_0) \to \mathbb{R}^n$은 연속이고 $h$는 아무 함수이다. $B(p, ct_0)$의 모든 점에서
   $$
   \begin{gathered}
   u_1(x, 0) = u_2(x, 0), \\
   \partial_tu_1(x, 0) = \partial_tu_2(x, 0)
   \end{gathered}
   $$
   이면 $\Gamma(p, t_0)$의 모든 점에서 $u_1 = u_2$이다.
2. (**유일성**) $a, q : \mathbb{R}^n \times I \to \mathbb{R}$와 $b : \mathbb{R}^n \times I \to \mathbb{R}^n$이 연속이고 $h : \mathbb{R}^n \times I^\circ \to \mathbb{R}$가 함수라 하자. $\mathbb{R}^n \times I$에서 $(\ast)$의 해인 두 함수의 초깃값이 같으면 두 함수는 같다. 해와 초깃값의 크기에는 아무 조건도 없다.
3. (**퍼지는 속력**) $a$, $b$, $q$가 (2)와 같고 $u$가 $\mathbb{R}^n \times I$에서 $(\ast)$의 해라 하자. $R \ge 0$이고, $\lVert x \rVert > R$인 모든 $x$에서 $u(x, 0) = \partial_tu(x, 0) = 0$이며, $\lVert x \rVert > R + c|t|$이고 $t \in I^\circ$인 모든 $(x, t)$에서 $h(x, t) = 0$이라 하자. 그러면 $t \in I$이고 $\lVert x \rVert \ge R + c|t|$인 모든 $(x, t)$에서 $u(x, t) = 0$이다.
4. (**에너지의 보존**) $h : \mathbb{R}^n \times I \to \mathbb{R}$가 연속이고 $u$가 $\mathbb{R}^n \times I$에서 $\partial_t\partial_tu = c^2\operatorname{lap} u + h$의 해라 하자. $u$의 초깃값이 어떤 공 밖에서 $0$이고, $I$에 포함되는 모든 닫힌구간 $I_0$에 대하여 $t \in I_0$, $\lVert x \rVert > R_0$이면 $h(x, t) = 0$인 실수 $R_0$이 있다고 하자. 그러면 모든 $t \in I$에서 $u(\cdot, t)$, $\partial_tu(\cdot, t)$, $\partial_ju(\cdot, t)$는 어떤 공 밖에서 $0$이고,
   $$
   \mathfrak{E}_u(t) = \int_{\mathbb{R}^n} e_u(x, t)\,dx
   $$
   로 정한 $\mathfrak{E}_u : I \to \mathbb{R}$는 연속미분가능하며
   $$
   \mathfrak{E}_u'(t) = \int_{\mathbb{R}^n} h(x, t)\,\partial_tu(x, t)\,dx
   $$
   이다. 특히 $h = 0$이면 $\mathfrak{E}_u$는 상수함수이다. $\mathfrak{E}_u$를 $u$의 **에너지**(energy)라 한다.
5. (**열방정식과 다른 점**)
   - (i) $\mathbb{R}^n \times [0, \infty)$에서 파동방정식의 해이고 초깃값이 모두 $0$인 것은 영함수뿐이다. 그러나 $\mathbb{R} \times [0, \infty)$에서 연속이고 $\mathbb{R} \times (0, \infty)$에서 [[heat-equation-in-n-variables|열방정식]] $\partial_tu = \operatorname{lap} u$의 해이며 $u(\cdot, 0) = 0$인, 영함수가 아닌 $u$가 있다.
   - (ii) $f : \mathbb{R} \to \mathbb{R}$가 $0$ 이상이고 어떤 구간 $[-R, R]$ 밖에서 $0$이며 영함수가 아닌 연속함수라 하자. $f$의 [[initial-value-problem-for-the-heat-equation|열핵 적분]]은 모든 실수 $x$와 모든 $t > 0$에서 양수이다. $u$가 $\mathbb{R} \times [0, \infty)$에서 파동방정식의 해이고 초깃값이 $f$와 $0$이면 $|x| \ge R + ct$, $t > 0$인 모든 점에서 $u(x, t) = 0$이다.
:::

:::english
Let $n$ be a natural number and $c$ a positive real number. Points $(x, t)$, the symbols $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$, solutions on $\Omega \times I$ and the initial data $u(\cdot, 0)$, $\partial_tu(\cdot, 0)$ are those of the entry on the wave equation in several dimensions. The backward light cone $\Gamma(p, t_0) = \{(x, t) : 0 \le t \le t_0,\ \lVert x - p \rVert \le c(t_0 - t)\}$ and the energy density $e_u = \frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2$ are those of the entry on the energy in a backward light cone. Open and closed balls are $B(p, r)$ and $C(p, r)$, with $C(p, 0) = \{p\}$.

**The equation with lower-order terms.** In this entry $(\ast)$ is the equation $\partial_t\partial_tu = c^2\operatorname{lap} u + a\,\partial_tu + \langle b, \operatorname{grad} u \rangle + qu + h$. Here $a$, $q$, $h$ are real-valued and $b$ is $\mathbb{R}^n$-valued; $a = q = 0$, $b = 0$ is allowed. A solution of $(\ast)$ is a solution in the sense obtained by regarding all lower-order terms as part of the forcing term.

The following hold. In (2)–(4), $I$ is an interval with at least two points and $0 \in I$.

1. (Domain of dependence) Let $p \in \mathbb{R}^n$, $t_0 > 0$, let $U \subseteq \mathbb{R}^n$ be open with $C(p, ct_0) \subseteq U$ and $I$ an interval with $[0, t_0] \subseteq I$. Let $u_1, u_2 : U \times I \to \mathbb{R}$ be solutions, each for some forcing term, that satisfy the **same** equation $(\ast)$ at all points of $\Gamma(p, t_0)$ with $0 < t < t_0$. Here $a, q : \Gamma(p, t_0) \to \mathbb{R}$ and $b : \Gamma(p, t_0) \to \mathbb{R}^n$ are continuous and $h$ is any function. If $u_1(x, 0) = u_2(x, 0)$ and $\partial_tu_1(x, 0) = \partial_tu_2(x, 0)$ at all points of $B(p, ct_0)$, then $u_1 = u_2$ at all points of $\Gamma(p, t_0)$.
2. (Uniqueness) Let $a, q : \mathbb{R}^n \times I \to \mathbb{R}$ and $b : \mathbb{R}^n \times I \to \mathbb{R}^n$ be continuous and $h : \mathbb{R}^n \times I^\circ \to \mathbb{R}$ a function. Two solutions of $(\ast)$ on $\mathbb{R}^n \times I$ with the same initial data are equal. No condition is placed on the size of the solutions or of the data.
3. (Speed of spreading) Let $a$, $b$, $q$ be as in (2) and $u$ a solution of $(\ast)$ on $\mathbb{R}^n \times I$. Let $R \ge 0$, let $u(x, 0) = \partial_tu(x, 0) = 0$ for all $x$ with $\lVert x \rVert > R$, and let $h(x, t) = 0$ for all $(x, t)$ with $t \in I^\circ$ and $\lVert x \rVert > R + c|t|$. Then $u(x, t) = 0$ for all $(x, t)$ with $t \in I$ and $\lVert x \rVert \ge R + c|t|$.
4. (Conservation of energy) Let $h : \mathbb{R}^n \times I \to \mathbb{R}$ be continuous and $u$ a solution of $\partial_t\partial_tu = c^2\operatorname{lap} u + h$ on $\mathbb{R}^n \times I$. Suppose the initial data of $u$ vanish outside some ball, and that for every closed interval $I_0$ contained in $I$ there is a real $R_0$ with $h(x, t) = 0$ for $t \in I_0$, $\lVert x \rVert > R_0$. Then for every $t \in I$ the functions $u(\cdot, t)$, $\partial_tu(\cdot, t)$, $\partial_ju(\cdot, t)$ vanish outside some ball, and the function $\mathfrak{E}_u : I \to \mathbb{R}$, $\mathfrak{E}_u(t) = \int_{\mathbb{R}^n} e_u(x, t)\,dx$, is continuously differentiable with $\mathfrak{E}_u'(t) = \int_{\mathbb{R}^n} h(x, t)\,\partial_tu(x, t)\,dx$. In particular $\mathfrak{E}_u$ is constant if $h = 0$. We call $\mathfrak{E}_u$ the **energy** of $u$.
5. (Contrast with the heat equation)
   - (i) The only solution of the wave equation on $\mathbb{R}^n \times [0, \infty)$ whose initial data are both $0$ is the zero function. But there is a function $u$ that is not the zero function, is continuous on $\mathbb{R} \times [0, \infty)$, is a solution of the heat equation $\partial_tu = \operatorname{lap} u$ on $\mathbb{R} \times (0, \infty)$ and satisfies $u(\cdot, 0) = 0$.
   - (ii) Let $f : \mathbb{R} \to \mathbb{R}$ be continuous, nonnegative, zero outside some interval $[-R, R]$ and not the zero function. The heat kernel integral of $f$ is positive for all real $x$ and all $t > 0$. If $u$ is a solution of the wave equation on $\mathbb{R} \times [0, \infty)$ with initial data $f$ and $0$, then $u(x, t) = 0$ at all points with $|x| \ge R + ct$, $t > 0$.
:::

## 직관

번개가 친 뒤 천둥이 들릴 때까지 기다려야 하는 것은 소리가 유한한 속력으로 오기 때문입니다. 거꾸로 말하면, 지금 여기에서 들리는 것은 시간 $t_0$ 전에 거리 $ct_0$ 안에서 일어난 일로만 정해집니다. 그보다 먼 곳에서 무슨 일이 있었든 아직 알 수 없습니다. (1)이 이 말입니다. 공간이 한 차원일 때는 달랑베르 공식에서 읽을 수 있었지만([[domain-of-dependence|의존 구간과 영향 영역]]), 여기서는 해의 공식을 모른 채 에너지만으로 얻습니다. 그래서 차원을 가리지 않고, 계수가 자리와 시각에 따라 변하는 낮은 차수의 항이 있어도 됩니다.

유일성에 크기의 조건이 없다는 것도 여기서 나옵니다. 한 점의 값을 정하는 데 유계인 원뿔만 쓰므로 무한히 먼 곳의 사정은 끼어들지 못합니다. 열방정식에서는 아주 먼 곳의 온도도 곧바로 영향을 미치고, 그래서 해가 지나치게 커지는 것을 막는 조건을 두어야 유일합니다.

(3)은 (1)을 초깃값 쪽에서 본 것입니다. 처음에 반지름 $R$인 공 안에서만 일어난 일은 시각 $t$에 반지름 $R + c|t|$인 공 밖에 아무 흔적도 남기지 않습니다. 그러면 시각마다 파동은 유계인 곳에만 있으므로, 전체 공간의 에너지를 셀 때 먼 곳의 경계에서 드나드는 것이 없습니다. 그것이 (4)입니다.

이 정리는 공 **안쪽**이 언제 조용해지는지는 말하지 않습니다. 파동이 지나간 뒤에도 안쪽에 무엇이 남는지는 공간의 차원에 따라 다릅니다.

:::figure{name="finite-propagation-speed-of-waves" alt="위는 시각과 첫 좌표의 평면에 그린 거꾸로 선 원뿔의 단면과, 자료가 있는 구간에서 위로 넓어지는 영역이다. 아래는 시각 0의 평면에서 원뿔의 밑면인 원판과 자료가 있는 원판이 떨어져 있는 모습이다."}
$n = 2$, $c = 1$이고 처음 자료는 반지름이 $R = 1$인 원판 안에만 있습니다. 위는 꼭짓점이 $p = (p_1, 0)$, 시각 $t_0$인 원뿔 $\Gamma(p, t_0)$의 $x_2 = 0$인 단면이고, 아래는 그 밑면입니다. 꼭짓점을 옮겨 밑면이 자료에서 떨어지게 하면 꼭짓점은 (3)의 $\lVert x \rVert \ge R + ct$인 곳에 있고 $u(p, t_0) = 0$입니다.
:::

## 증명

:::idea
두 해의 차는 외력이 없는 방정식을 만족하고 밑면에서 초깃값이 $0$이다. 앞 항목의 (4)를 쓰면 원뿔의 단면마다 $e_u + \frac{1}{2}u^2$의 적분이 $0$이다. (2)와 (3)은 점마다 그 점을 꼭짓점으로 하는 원뿔을 잡으면 된다.
:::

:::hint
(4)에서 $t$의 닫힌구간 하나를 잡으면 그 시각들에서 해가 모두 같은 공 안에만 있다. 그 공보다 큰 공에 발산 정리를 쓰면 경계의 항이 $0$이다.
:::

:::proof
**1의 증명.** $w = u_1 - u_2$는 $U \times I$에서 어떤 외력에 대한 해이고([[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (1)), $0 < t < t_0$인 $\Gamma = \Gamma(p, t_0)$의 점에서
$$
\begin{aligned}
\partial_t\partial_tw &= c^2\operatorname{lap} w + a\,\partial_tw \\
&\quad + \langle b, \operatorname{grad} w \rangle + qw
\end{aligned}
$$
이다. $a$, $b$, $q$는 콤팩트 집합 $\Gamma$에서 연속이므로 유계이다. [[energy-in-a-backward-cone|거꾸로 선 빛원뿔 안의 에너지]]의 (4)를 $w$와 $h_1 = 0$에 쓰면, $B_t = B(p, c(t_0 - t))$로 쓸 때
$$
\Psi(t) = \int_{B_t} \bigl(e_w + \tfrac{1}{2}w^2\bigr)(x, t)\,dx
$$
는 $0 \le t < t_0$에서 $\Psi(t) \le e^{Kt}\Psi(0)$을 만족한다. $B_0 = B(p, ct_0)$에서 $w(x, 0) = 0$이고 $\partial_tw(x, 0) = 0$이다. $B_0$은 열린집합이므로 여러 차원의 파동방정식의 (6)에 의해 $B_0$에서 $\partial_jw(x, 0) = 0$이다. 따라서 $\Psi(0) = 0$이고 모든 $t$에서 $\Psi(t) = 0$이다. 피적분함수는 연속이고 $0$ 이상이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)에 의해 $B_t$에서 $w(\cdot, t) = 0$이다. $w$는 연속이므로 $0 \le t < t_0$이면 $B_t$의 폐포 $C(p, c(t_0 - t))$에서도 $w(\cdot, t) = 0$이고, $w(p, t_0) = \lim_{t \to t_0} w(p, t) = 0$이다.

**2의 증명.** 두 해를 $u_1$, $u_2$라 하고 $(x_0, t_0) \in \mathbb{R}^n \times I$라 하자. $t_0 = 0$이면 가정이다. $t_0 > 0$이면 $[0, t_0] \subseteq I$이므로 (1)을 $U = \mathbb{R}^n$, $p = x_0$에 써서 꼭짓점에서 $u_1(x_0, t_0) = u_2(x_0, t_0)$을 얻는다. $t_0 < 0$이면 $v_i(x, t) = u_i(x, -t)$로 둔다. $v_i$는 $-I = \{-t : t \in I\}$에서 해이고([[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (1)), $a(x, t)$ 대신 $-a(x, -t)$, $b$, $q$, $h$ 대신 $b(x, -t)$, $q(x, -t)$, $h(x, -t)$를 쓴 $(\ast)$를 만족한다. 초깃값은 $u_i(\cdot, 0)$과 $-\partial_tu_i(\cdot, 0)$이므로 서로 같다. 앞의 경우를 시각 $-t_0 > 0$에 쓴다.

**3의 증명.** 시각을 뒤집는 (2)의 방법으로 $t_0 \ge 0$인 점만 보면 된다. $(x_0, t_0)$이 $\lVert x_0 \rVert > R + ct_0$을 만족한다고 하자. $t_0 = 0$이면 가정이다. $t_0 > 0$이고 $(x, t) \in \Gamma(x_0, t_0)$이면
$$
\begin{aligned}
\lVert x \rVert &\ge \lVert x_0 \rVert - c(t_0 - t) \\
&> R + ct
\end{aligned}
$$
이다. 따라서 $0 < t < t_0$인 원뿔의 점에서 $h = 0$이고, 밑면에서 $u$의 초깃값은 $0$이다. 곧 원뿔에서 $u$와 영함수는 $h = 0$인 같은 $(\ast)$를 만족하고 초깃값이 같으므로 (1)에 의해 $u(x_0, t_0) = 0$이다.

$\lVert x_0 \rVert = R + ct_0$이면, $\lVert x \rVert > R + ct_0$인 점 $x$가 $x_0$에 얼마든지 가까이 있고 그런 점에서 $u(x, t_0) = 0$이므로 연속에 의해 $u(x_0, t_0) = 0$이다.

**4의 증명.** 초깃값이 $C(0, R)$ 밖에서 $0$이라 하자. $0$을 품고 점을 둘 이상 갖는 닫힌구간 $I_0 \subseteq I$를 아무것이나 잡고, $R_0$을 가정의 것, $\tau$를 $I_0$의 점의 절댓값 가운데 가장 큰 것이라 하자. $R_1 = \max(R, R_0, 0)$으로 두면 $I_0$에서 (3)을 $R_1$로 쓸 수 있으므로, $t \in I_0$이고 $\lVert x \rVert > R_1 + c\tau$이면 $u(x, t) = 0$이다. 이런 $x$ 전체는 열린집합이므로 거기서 $\partial_ju(\cdot, t)$도 $0$이고, $t \in I_0^\circ$이면 $\partial_tu(x, t) = 0$이다. $\partial_tu$는 연속이므로 $I_0$의 끝점에서도 그렇다.

$r = R_1 + c\tau + 1$, $B = B(0, r)$라 하자. $t \in I_0$이면 $\mathfrak{E}_u(t) = \int_B e_u(x, t)\,dx$이다. $e_u$는 콤팩트 집합 $C(0, r) \times I_0$에서 연속이고 유계이므로 [[parameter-integrals-over-open-sets|매개변수가 있는 열린집합 위의 적분]]의 (1)에 의해 $\mathfrak{E}_u$는 $I_0$에서 연속이다. $I_0^\circ$에서는 $\partial_te_u$가 연속이므로 같은 항목의 (4)를 쓸 수 있다. $I_0^\circ \times \mathbb{R}^n$의 모든 점에서 앞 항목의 (1)의 계산에 의해 $\partial_te_u = \operatorname{div}(c^2\,\partial_tu\operatorname{grad} u) + h\,\partial_tu$이므로
$$
\begin{aligned}
\mathfrak{E}_u'(t) &= \int_B \partial_te_u(x, t)\,dx \\
&= \int_B h(x, t)\,\partial_tu(x, t)\,dx
\end{aligned}
$$
이다. 발산의 적분은 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리]]의 (1)에 의해 구면 $\lVert x \rVert = r$ 위의 평균의 배수이고 그 구면에서 $\operatorname{grad} u = 0$이므로 $0$이다. 오른쪽을 $\theta(t)$라 하면 $\theta$는 $I_0$의 모든 점에서 정해지고 연속이다. 따라서 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (1)에 의해 $s, t \in I_0$이고 $s < t$이면 $\mathfrak{E}_u(t) - \mathfrak{E}_u(s) = \int_s^t \theta$이고, [[fundamental-theorem-of-calculus-second-form|둘째 꼴]]의 (4)에 의해 $\mathfrak{E}_u$는 $I_0$에서 끝점까지 연속미분가능하며 도함수는 $\theta$이다.

$I$의 점 $t$마다, $0$과 $t$를 품고 $I$에서 $t$의 어떤 둘레를 포함하는 닫힌구간 $I_0 \subseteq I$가 있으므로 $I$ 전체에서 성립한다. $h = 0$이면 도함수가 $0$이므로 [[derivative-and-monotonicity|도함수의 부호와 단조]]의 (1)에 의해 상수이다.

**5의 증명.** (i) 앞 문장은 (2)이다. 뒤의 것은 [[tychonoff-nonuniqueness-example|티호노프의 유일하지 않은 해]]의 (2)의 함수이다.

(ii) $f$는 연속이고 유계이므로 [[properties-of-heat-flow|열흐름의 성질]]의 (2)를 $a = 0$으로 쓸 수 있고, 첫 주장이 나온다. 뒤의 주장은 (3)이다.
:::

## 예시와 반례

:::example[속력 c 는 더 줄일 수 없다]
$F : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하고 $s < 0$이면 $F(s) > 0$, $s \ge 0$이면 $F(s) = 0$이라 합시다. 예를 들어 $s < 0$에서 $F(s) = |s|^3$입니다. 평면파 $u(x, t) = F(x_1 - ct)$는 처음에 $x_1 \ge 0$에서 초깃값이 $0$이고, 시각 $t > 0$에는 정확히 $x_1 \ge ct$인 곳에서 $0$입니다. 꼭짓점이 $(p, t_0)$이고 밑면이 $x_1 \ge 0$에 드는 원뿔은 $p_1 \ge ct_0$인 것이므로, (1)이 $0$이라고 말하는 곳과 실제로 $0$인 곳이 꼭 맞습니다.
:::

:::example[초깃값이 아무리 커도 유일하다]
$n = 1$에서 $f(x) = e^{x^4}$, $g = 0$이면 달랑베르 공식의 $u(x, t) = \frac{1}{2}(f(x + ct) + f(x - ct))$가 해이고, (2)에 의해 이것뿐입니다. 열방정식에서는 처음 온도가 이렇게 빨리 커지면 열핵 적분이 수렴하지 않습니다.
:::

:::counterexample[밑면보다 작은 공에서만 초깃값이 같을 때]
$n = 1$, $c = 1$, $t_0 = 1$, $p = 0$이라 합시다. $F$가 $s \le \frac{1}{2}$에서 $0$이고 $s > \frac{1}{2}$에서 $(s - \frac{1}{2})^3$이면 $u(x, t) = F(x + t)$는 해이고, $B(0, \frac{1}{2})$에서 초깃값이 모두 $0$입니다. 그러나 $u(0, 1) = \frac{1}{8}$입니다. 밑면 $B(0, 1)$ 전체에서 초깃값을 알아야 꼭짓점의 값을 압니다.
:::

:::counterexample[공간에 경계가 있으면 유일성이 그대로는 성립하지 않는다]
$\Omega = (0, 1)$에서 초깃값이 모두 $0$이어도 해는 여럿입니다. $F$가 $s \le 0$에서 $0$이고 $s > 0$에서 $s^3$이면 $u(x, t) = F(ct - x)$는 $(0, 1) \times [0, \infty)$에서 파동방정식의 해이고, $0 < x < 1$에서 $u(x, 0) = \partial_tu(x, 0) = 0$입니다. 그러나 $t > 0$이면 $0$이 아닌 값이 왼쪽 끝에서 들어옵니다. (1)은 밑면이 $\Omega$ 안에 드는 원뿔에서만 말하므로 어긋나지 않습니다. 경계가 있는 곳에서는 경계에서의 조건을 함께 주어야 합니다.
:::

## 확인 질문

:::check[$\mathbb{R}^n$에서 $(x_0, t_0)$의 값을 바꾸지 않고 마음대로 고칠 수 있는 초깃값은 어디의 것입니까? $t_0 > 0$입니다.]
$C(x_0, ct_0)$ 밖의 것입니다. 정확히는 고친 초깃값에도 해가 있다고 할 때, $B(x_0, ct_0)$에서 초깃값이 그대로이면 (1)에 의해 $(x_0, t_0)$의 값이 그대로입니다.
:::

:::check[(3)에서 $R = 0$이고 $h = 0$이면 무엇을 얻습니까?]
영함수뿐입니다. 초깃값이 원점 밖에서 모두 $0$이고 $u(\cdot, 0)$과 $\partial_tu(\cdot, 0)$은 연속이므로 원점에서도 $0$입니다. 따라서 (2)에 의해 $u = 0$입니다. 한 점에만 놓인 자료에서 퍼지는 파동은 이 항목의 뜻의 해로는 나타낼 수 없습니다.
:::
