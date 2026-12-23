---
title: 파동방정식의 에너지와 해의 유일성
title_en: Energy of the Wave Equation and Uniqueness
aliases: [파동의 에너지, 파동방정식의 에너지 보존, 줄의 에너지, 감쇠 파동방정식의 에너지, energy of the wave equation, conservation of energy for the wave equation, energy method, damped wave equation]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L20"]
level: undergrad
summary: "구간 [0, ℓ] 위의 파동방정식에서 에너지를 속도의 제곱과 기울기의 제곱의 적분으로 정한다. 일계 편도함수가 양 끝까지 연속으로 넓혀지는 해의 에너지의 도함수를 구하고, 끝을 붙잡거나 끝의 기울기가 0 이면 에너지가 보존되며 감쇠가 있으면 늘지 않는다는 것을 보인다. 이로부터 초기조건과 끝의 조건이 해를 하나로 정한다는 것을 얻는다."
requires: [interval, continuous-function, derivative, derivative-rules, derivative-and-monotonicity, continuously-differentiable, exponential-function, absolute-value, riemann-integral, monotonicity-of-the-integral, linearity-of-the-integral, oriented-integral, change-of-variables, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, leibniz-integral-rule, maximum-principle-for-harmonic-functions, metric-space-examples, continuous-map, euclidean-metric-on-rn, open-set-in-metric-space, partial-derivative, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, partial-differential-equation, partial-derivatives-of-improper-parameter-integrals, cosine-and-sine, derivatives-of-cosine-and-sine]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Uniqueness of the Solution 절, wave_equ_Rn.tex:85–221"
    checked: original
    note: "출처는 ℝⁿ 위의 파동방정식에서 시각마다 반지름이 줄어드는 공 위의 적분 E(t) 를 'energy' 라 부르고, E′(t) ≤ 0 과 E(0) = 0 에서 해가 뿔에서 0 이라는 것을 얻는다. 이 항목은 같은 방법을 고정된 구간 [0, ℓ] 과 끝의 조건에 쓴 것이다. 출처의 적분에는 c = 1 로 맞춘 뒤의 식이 들어 있고, 여기서는 기울기의 제곱에 c² 이 곱해진다. 출처는 해가 닫힌 띠 0 ≤ t ≤ T 에서 C² 이라고 가정한다."
  - ref: lebl-diffyqs
    loc: "4.7절 One-dimensional wave equation, Exercise 4.7.7 (p.250)"
    checked: original
    note: "출처의 연습문제는 공기의 저항이 있는 줄 y_tt = a²y_xx − k y_t 의 급수해를 구하게 한다. 이 항목의 감쇠 방정식에서 k = 2κ, a = c 인 것이다."
  - ref: trench-differential-equations-bvp
    loc: "The Wave Equation 절, Exercise 12.2.17, 12.2.34, 12.2.49, 이 판의 book/chapters/12/12.2.tex:731–754, 802–823, 867–891"
    checked: original
    note: "세 연습문제는 두 끝 가운데 하나나 둘에서 값 대신 기울기가 0 이라고 한 줄의 형식해를 다룬다. (3)과 (4)가 끝마다 값과 기울기 가운데 하나를 허락하므로 이 조건들에도 쓸 수 있다. Exercise 12.2.49 는 두 끝의 기울기가 0 인 경우이고 그 형식해에는 상수항 α₀ 이 있다. 확인 질문 '에너지가 0 인 해는 영함수인가?'의 u = 1 이 그런 해이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$c$와 $\ell$은 양의 실수, $\kappa$는 실수이고, $T$는 점을 둘 이상 갖는 [[interval|구간]]이다. 예를 들어 $\mathbb{R}$이나 $\{t : 0 \le t\}$이다. $T$의 안쪽 점, 곧 $\alpha < t < \beta$인 $\alpha, \beta \in T$가 있는 $t$ 전체의 집합을 $T^\circ$라 하고
$$
\begin{aligned}
E &= \{(x, t) \in \mathbb{R}^2 : \\
&\qquad 0 \le x \le \ell,\ t \in T\}, \\
G &= \{(x, t) \in \mathbb{R}^2 : \\
&\qquad 0 < x < \ell,\ t \in T^\circ\}
\end{aligned}
$$
라 하자. $G$는 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]]이다. 함수 $h : G \to \mathbb{R}$에 대하여 방정식
$$
\begin{aligned}
\partial_2\partial_2 u &= c^2\,\partial_1\partial_1 u \\
&\quad - 2\kappa\,\partial_2 u + h
\end{aligned} \qquad (\ast)
$$
을 생각한다. 그 목록은 [[partial-differential-equation|편미분방정식과 고전적 해]]의 $\mathcal{A}^{\le 2}$로 정한다. 곧 $G$에서의 해는 $G$에서 두 번 연속미분가능하고 $(\ast)$를 만족하는 함수이다. $\kappa = 0$이면 파동방정식이고, $\kappa > 0$이고 $h = 0$이면 **감쇠 파동방정식**(damped wave equation)이라 한다.

**닫힌 띠의 해.** 함수 $u : E \to \mathbb{R}$가 $(\ast)$의 **$E$까지 연속미분가능한 해**라는 것은 정확히, $u$가 $E$에서 연속이고 $G$에서 $(\ast)$의 해이며, $G$에서 $p = \partial_1 u$, $q = \partial_2 u$인 연속함수 $p, q : E \to \mathbb{R}$가 있을 때이다. $E$의 점마다 $G$의 점이 얼마든지 가까이 있으므로 이런 $p$와 $q$는 하나뿐이다. 이것을 $u$의 **기울기**와 **속도**라 한다.

**에너지.** $u$가 $(\ast)$의 $E$까지 연속미분가능한 해이고 $p$, $q$가 그 기울기와 속도일 때, $t \in T$에서
$$
\begin{aligned}
&\mathfrak{E}(t) \\
&= \frac{1}{2}\int_0^\ell \bigl(q(x, t)^2 \\
&\qquad\quad + c^2p(x, t)^2\bigr)\,dx
\end{aligned}
$$
로 정한 함수 $\mathfrak{E} : T \to \mathbb{R}$를 $u$의 **에너지**(energy)라 한다.

다음이 성립한다. (1)–(3)에서 $u$는 $(\ast)$의 $E$까지 연속미분가능한 해이고 $p$, $q$, $\mathfrak{E}$는 그 기울기, 속도, 에너지이다.

1. (끝까지의 미분계수)
   - (i) $0 \le x \le \ell$인 모든 $x$에서, $t$에서의 값이 $u(x, t)$인 함수 $T \to \mathbb{R}$는 [[derivative|미분가능]]하고 그 $t$에서의 미분계수는 $q(x, t)$이다. 모든 $t \in T$에서, $x$에서의 값이 $u(x, t)$인 함수 $[0, \ell] \to \mathbb{R}$는 미분가능하고 그 $x$에서의 미분계수는 $p(x, t)$이다. $x = 0$, $x = \ell$과 $T$의 끝점에서도 그렇다.
   - (ii) $U$가 $E$를 부분집합으로 갖는 $\mathbb{R}^2$의 열린집합에서 연속미분가능한 함수이고 $G$에서 $(\ast)$의 해이면, $U$를 $E$로 제한한 함수는 $(\ast)$의 $E$까지 연속미분가능한 해이고 그 기울기와 속도는 $\partial_1 U$와 $\partial_2 U$를 $E$로 제한한 것이다.
2. (**에너지 등식**) $h$가 $E$의 연속함수로 넓혀진다고 하고 그 함수도 $h$로 쓰자. 그러면 $\mathfrak{E}$는 연속미분가능하고 모든 $t \in T$에서
   $$
   \begin{aligned}
   &\mathfrak{E}'(t) \\
   &= c^2p(\ell, t)\,q(\ell, t) \\
   &\quad - c^2p(0, t)\,q(0, t) \\
   &\quad - 2\kappa\int_0^\ell q(x, t)^2\,dx \\
   &\quad + \int_0^\ell h(x, t)\,q(x, t)\,dx
   \end{aligned}
   $$
   이다.
3. (**에너지 보존과 감쇠**) $h = 0$이라 하고, $x = 0$과 $x = \ell$ 각각에서 다음 둘 가운데 하나가 성립한다고 하자: 그 끝에서 $u(x, t)$의 값이 모든 $t \in T$에서 같다; 모든 $t \in T$에서 $p(x, t) = 0$이다. 그러면 $\kappa = 0$일 때 $\mathfrak{E}$는 상수함수이고, $\kappa \ge 0$일 때 $\mathfrak{E}$는 [[derivative-and-monotonicity|단조감소]]이다.
4. (**유일성**) $h : G \to \mathbb{R}$는 아무 함수이고 $\kappa$는 아무 실수이며 $t_* \in T$라 하자. $u$와 $\tilde{u}$가 같은 $(\ast)$의 $E$까지 연속미분가능한 해이고 $p$, $q$와 $\tilde{p}$, $\tilde{q}$가 그 기울기와 속도일 때 다음을 가정한다.
   - (가) $0 \le x \le \ell$인 모든 $x$에서 $u(x, t_*) = \tilde{u}(x, t_*)$이고 $q(x, t_*) = \tilde{q}(x, t_*)$이다.
   - (나) $x = 0$과 $x = \ell$ 각각에서, 모든 $t \in T$에 대하여 $u(x, t) = \tilde{u}(x, t)$이거나 모든 $t \in T$에 대하여 $p(x, t) = \tilde{p}(x, t)$이다.

   그러면 $E$에서 $u = \tilde{u}$이다.
:::

:::english
$c$ and $\ell$ are positive real numbers, $\kappa$ is a real number and $T$ is an interval with at least two points, such as $\mathbb{R}$ or $\{t : 0 \le t\}$. Let $T^\circ$ be the set of interior points of $T$, $E = \{(x, t) : 0 \le x \le \ell,\ t \in T\}$ and $G = \{(x, t) : 0 < x < \ell,\ t \in T^\circ\}$; $G$ is open. For $h : G \to \mathbb{R}$ consider $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u - 2\kappa\,\partial_2 u + h$, called $(\ast)$. A solution on $G$ is a twice continuously differentiable function on $G$ satisfying $(\ast)$. For $\kappa > 0$ and $h = 0$ this is the **damped wave equation**.

**Solutions on the closed strip.** $u : E \to \mathbb{R}$ is a solution of $(\ast)$ **continuously differentiable up to $E$** exactly when $u$ is continuous on $E$, is a solution of $(\ast)$ on $G$, and there are continuous $p, q : E \to \mathbb{R}$ with $p = \partial_1 u$ and $q = \partial_2 u$ on $G$. Such $p$ and $q$ are unique; they are the **slope** and the **velocity** of $u$.

**Energy.** The **energy** of such a $u$ is $\mathfrak{E}(t) = \frac{1}{2}\int_0^\ell \bigl(q(x, t)^2 + c^2p(x, t)^2\bigr)\,dx$ for $t \in T$.

In (1)–(3), $u$ is a solution of $(\ast)$ continuously differentiable up to $E$, with slope $p$, velocity $q$ and energy $\mathfrak{E}$.

1. (Derivatives up to the ends) (i) For every $x \in [0, \ell]$ the function $t \in T$ with value $u(x, t)$ is differentiable with derivative $q(x, t)$, and for every $t \in T$ the function $x \in [0, \ell]$ with value $u(x, t)$ is differentiable with derivative $p(x, t)$, also at $x = 0$, at $x = \ell$ and at the end points of $T$. (ii) If $U$ is a continuously differentiable function on an open set of $\mathbb{R}^2$ containing $E$ and is a solution of $(\ast)$ on $G$, then its restriction to $E$ is a solution continuously differentiable up to $E$, with slope and velocity the restrictions of $\partial_1 U$ and $\partial_2 U$.
2. (**Energy identity**) Suppose $h$ extends to a continuous function on $E$, again written $h$. Then $\mathfrak{E}$ is continuously differentiable and $\mathfrak{E}'(t) = c^2p(\ell, t)\,q(\ell, t) - c^2p(0, t)\,q(0, t) - 2\kappa\int_0^\ell q(x, t)^2\,dx + \int_0^\ell h(x, t)\,q(x, t)\,dx$ for all $t \in T$.
3. (**Conservation and damping**) Let $h = 0$, and suppose that at each of $x = 0$ and $x = \ell$ either $u(x, t)$ has the same value for all $t \in T$, or $p(x, t) = 0$ for all $t \in T$. Then $\mathfrak{E}$ is constant if $\kappa = 0$, and decreasing (in the weak sense) if $\kappa \ge 0$.
4. (**Uniqueness**) Let $h : G \to \mathbb{R}$ be any function, $\kappa$ any real number and $t_* \in T$. Let $u$ and $\tilde{u}$ be solutions of the same $(\ast)$ continuously differentiable up to $E$, with slopes $p, \tilde{p}$ and velocities $q, \tilde{q}$. Assume (a) $u(x, t_*) = \tilde{u}(x, t_*)$ and $q(x, t_*) = \tilde{q}(x, t_*)$ for all $x \in [0, \ell]$, and (b) at each of $x = 0$ and $x = \ell$, either $u(x, t) = \tilde{u}(x, t)$ for all $t \in T$ or $p(x, t) = \tilde{p}(x, t)$ for all $t \in T$. Then $u = \tilde{u}$ on $E$.
:::

## 직관

길이가 $\ell$인 줄을 생각합니다. 줄의 작은 조각은 움직이는 빠르기의 제곱에 비례하는 운동에너지와, 늘어난 만큼의 탄성에너지를 갖습니다. 높이가 작으면 늘어난 길이는 기울기의 제곱에 비례합니다. 단위를 맞추어 둘을 더한 것이 $\mathfrak{E}$입니다.

에너지 등식의 첫 두 항은 줄의 양 끝에서 드나드는 에너지입니다. 끝에서 기울기에 비례하는 힘이 작용하고, 그 끝이 움직이면 일을 합니다. 끝을 붙잡아 두면 속도가 $0$이고, 끝이 자유롭게 미끄러지게 두면 기울기가 $0$이므로 어느 쪽이든 드나드는 에너지가 없습니다. 셋째 항은 저항으로 잃는 에너지, 넷째 항은 외력이 하는 일입니다.

유일성은 에너지의 이야기로 바뀝니다. 조건이 같은 두 해의 차는 힘이 없고 끝에서 드나드는 것도 없는 해이고, 처음에 에너지가 $0$입니다. 에너지가 계속 $0$이면 속도가 어디에서나 $0$이므로 그 차는 처음 값 $0$에 머뭅니다. $q$와 $p$의 제곱의 적분이 $0$이라는 데서 $q$와 $p$가 $0$이라는 것을 얻을 때 $q$와 $p$가 연속이라는 것이 쓰입니다.

해를 "$E$까지 연속미분가능한" 것으로 정한 까닭은 두 가지입니다. 방정식은 끝점 $x = 0$, $x = \ell$에서 요구하지 않으므로 줄 밖의 일을 알 필요가 없고, 그러면서도 끝에서의 기울기와 속도, 처음 속도라는 말이 뜻을 갖습니다. 그 뜻은 (1)에 의해 한쪽에서 잰 미분계수입니다.

## 증명

:::idea
에너지 등식은 먼저 조금 줄인 구간 $[\delta, \ell - \delta]$와 안쪽 시각에서 적분 기호 아래의 미분으로 얻습니다. 거기에서는 이계 편도함수까지 연속입니다. 시각에 대하여 적분한 꼴로 바꾸면 이계 편도함수가 나오지 않으므로 $\delta$를 $0$으로 보내고 시각을 $T$의 끝점까지 보낼 수 있습니다. 유일성은 두 해의 차의 에너지에 지수함수를 곱해 단조성을 봅니다.
:::

:::hint
$G$에서 $\frac{1}{2}(q^2 + c^2p^2)$을 $t$로 편미분하면 $\partial_1(c^2pq) - 2\kappa q^2 + hq$입니다.
:::

:::hint
(1)도 같은 방법입니다. $G$에서 성립하는 $u(x, t) - u(x, s) = \int_s^t q(x, \tau)\,d\tau$의 양쪽이 $x$에 대하여 $[0, \ell]$에서 연속입니다.
:::

:::proof
먼저 도구를 하나 적어 둔다. $r : E \to \mathbb{R}$가 연속이면 다음 세 함수는 연속이다.
$$
\begin{aligned}
&(x, s, t) \text{에서} \int_s^t r(x, \tau)\,d\tau, \\
&(t, a, b) \text{에서} \int_a^b r(x, t)\,dx, \\
&(\delta, s, t) \text{에서} \\
&\qquad \int_s^t\!\int_\delta^{\ell - \delta} r(x, \tau)\,dx\,d\tau
\end{aligned}
$$
여기서 $x, a, b \in [0, \ell]$, $s, t \in T$, $0 \le \delta \le \ell/4$이다. 치환 $\tau = s + (t - s)\theta$와 $x = a + (b - a)\theta$로 적분 구간을 $[0, 1]$로 바꾸고([[change-of-variables|치환적분]]의 (3). 구간의 길이가 $0$이면 양쪽이 $0$이다) [[partial-derivatives-of-improper-parameter-integrals|이상적분으로 정한 함수의 편도함수]]의 (2)를 쓰면 앞의 둘을 얻고, 셋째는 이것을 두 번 쓴 것이다. 이 사실을 $(\dagger)$라 하자.

**1의 증명.** (i) $0 < x < \ell$이고 $s, t \in T^\circ$이면 $t$에서의 값이 $u(x, t)$인 함수의 도함수가 $T^\circ$에서 연속함수 $q(x, t)$이므로([[partial-derivative|편도함수와 방향 미분계수]]의 (2)) [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (2)에 의해
$$
\begin{aligned}
&u(x, t) - u(x, s) \\
&\quad = \int_s^t q(x, \tau)\,d\tau
\end{aligned}
$$
이다. $u$는 $E$에서 연속이고 오른쪽은 $(\dagger)$에 의해 $(x, s, t)$의 연속함수이므로, 이 식은 $0 \le x \le \ell$인 모든 $x$와 모든 $s, t \in T$에서 성립한다. $s$를 고정하면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)에 의해 첫째 주장을 얻는다. $t \in T^\circ$이고 $0 < x, y < \ell$이면 $u(x, t) - u(y, t) = \int_y^x p(z, t)\,dz$이고, 같은 방법으로 둘째 주장을 얻는다.

(ii) $U$, $\partial_1 U$, $\partial_2 U$를 $E$로 제한한 함수는 연속이다. $\partial_1 U$와 $\partial_2 U$는 $G$에서 $U|_G$의 편도함수이므로 정의를 만족한다.

**2의 증명.** $E$에서 $m = \frac{1}{2}(q^2 + c^2p^2)$, $r = -2\kappa q^2 + hq$로 둔다. 둘 다 연속이다. $G$에서 $p = \partial_1 u$, $q = \partial_2 u$는 연속미분가능하고, [[symmetry-of-mixed-partial-derivatives]]의 (2)에 의해 $\partial_2 p = \partial_1 q$이다. $(\ast)$에서 $\partial_2 q = c^2\,\partial_1 p - 2\kappa q + h$이므로 $G$에서
$$
\begin{aligned}
\partial_2 m &= q\,\partial_2 q + c^2p\,\partial_2 p \\
&= c^2(q\,\partial_1 p + p\,\partial_1 q) + r \\
&= \partial_1(c^2pq) + r
\end{aligned}
$$
이고, $\partial_2 m$은 $G$에서 연속이다. $0 < \delta \le \ell/4$이고 $s, t \in T^\circ$, $s < t$라 하자. $[\delta, \ell - \delta] \times [s, t]$는 $G$에 들어 있으므로 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)과 (2)에 의해 $\tau$에서의 값이 $\int_\delta^{\ell - \delta} m(x, \tau)\,dx$인 함수는 $[s, t]$에서 연속미분가능하고, 그 도함수는
$$
\begin{aligned}
N_\delta(\tau) &= c^2(pq)(\ell - \delta, \tau) \\
&\quad - c^2(pq)(\delta, \tau) \\
&\quad + \int_\delta^{\ell - \delta} r(x, \tau)\,dx
\end{aligned}
$$
이다. 이 식은 $\delta = 0$이고 $\tau \in T$일 때도 정해진다. 미적분의 기본정리에 의해
$$
\begin{aligned}
&\int_\delta^{\ell - \delta} m(x, t)\,dx \\
&\quad - \int_\delta^{\ell - \delta} m(x, s)\,dx \\
&= \int_s^t N_\delta(\tau)\,d\tau
\end{aligned}
$$
이고, $s$와 $t$를 바꾸거나 $s = t$로 두어도 성립한다. $(\dagger)$에 의해 양쪽은 $0 \le \delta \le \ell/4$, $s, t \in T$에서 $(\delta, s, t)$의 연속함수이다($c^2(pq)(\ell - \delta, \tau)$와 $c^2(pq)(\delta, \tau)$의 $\tau$에 대한 적분은 $(\dagger)$의 첫째 함수이다). 따라서 등식은 $\delta = 0$이고 $s, t \in T$일 때도 성립한다. 곧
$$
\mathfrak{E}(t) - \mathfrak{E}(s) = \int_s^t N_0(\tau)\,d\tau
$$
이다. $N_0$은 $(\dagger)$에 의해 $T$에서 연속이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)에 의해 $\mathfrak{E}$는 연속미분가능하고 $\mathfrak{E}' = N_0$이다.

**3의 증명.** 한 끝에서 $u(x, t)$가 $t$에 따라 변하지 않으면 (1)의 (i)에 의해 그 끝에서 $q(x, t) = 0$이다. 그러므로 어느 경우든 그 끝에서 $p(x, t)\,q(x, t) = 0$이고, (2)에 의해 $\mathfrak{E}'(t) = -2\kappa\int_0^\ell q(x, t)^2\,dx$이다. $\kappa = 0$이면 이것은 $0$이고 $\kappa \ge 0$이면 $0$ 이하이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)과 (3)을 쓴다.

**4의 증명.** $z = u - \tilde{u}$는 $h = 0$인 $(\ast)$의 $E$까지 연속미분가능한 해이고, 그 기울기는 $p - \tilde{p}$, 속도는 $q - \tilde{q}$이다. 이것을 $p_z$, $q_z$라 하고 $z$의 에너지를 $\mathfrak{E}$라 하자. (나)에 의해 두 끝에서 $p_zq_z = 0$이므로((3)의 증명과 같다) 모든 $t \in T$에서 $\mathfrak{E}'(t) = -2\kappa\int_0^\ell q_z(x, t)^2\,dx$이다. $0 \le \frac{1}{2}\int_0^\ell q_z^2 \le \mathfrak{E}$이므로
$$
|\mathfrak{E}'(t)| \le 4|\kappa|\,\mathfrak{E}(t)
$$
이다. (가)에서 $z(x, t_*) = 0$이 $0 \le x \le \ell$에서 성립하므로 (1)의 (i)에 의해 $p_z(x, t_*) = 0$이고, $q_z(x, t_*) = 0$이다. 따라서 $\mathfrak{E}(t_*) = 0$이다.

$t$에서의 값이 $\mathfrak{E}(t)\exp(-4|\kappa|t)$인 함수의 도함수는 $\bigl(\mathfrak{E}'(t) - 4|\kappa|\,\mathfrak{E}(t)\bigr)\exp(-4|\kappa|t) \le 0$이므로 이 함수는 단조감소이다. $t \ge t_*$이면 그 값은 $t_*$에서의 값 $0$ 이하이고, $\mathfrak{E}(t) \ge 0$이므로 $\mathfrak{E}(t) = 0$이다. $t$에서의 값이 $\mathfrak{E}(t)\exp(4|\kappa|t)$인 함수의 도함수는 $0$ 이상이므로 이 함수는 단조증가이고, $t \le t_*$에서도 $\mathfrak{E}(t) = 0$이다.

$0$ 이상인 연속함수의 적분이 $0$이면 그 함수는 $0$이므로([[maximum-principle-for-harmonic-functions|조화함수의 최대 원리]]의 (1)의 (ii)) $E$에서 $q_z = 0$이다. (1)의 (i)에 의해 $x$마다 $t$에서의 값이 $z(x, t)$인 함수의 도함수가 $0$이므로 $z(x, t) = z(x, t_*) = 0$이다.
:::

## 예시와 반례

:::example[양 끝을 붙잡은 줄의 한 파동]
$\ell = \pi$이고 $u(x, t) = \sin x\cos(ct)$이면 $u(0, t) = u(\pi, t) = 0$이고 $q(x, t) = -c\sin x\sin(ct)$, $p(x, t) = \cos x\cos(ct)$입니다. $\int_0^\pi (\sin x)^2\,dx = \int_0^\pi (\cos x)^2\,dx = \frac{\pi}{2}$이므로
$$
\begin{aligned}
\mathfrak{E}(t) &= \frac{\pi c^2}{4}\bigl((\sin(ct))^2 \\
&\qquad\quad + (\cos(ct))^2\bigr) \\
&= \frac{\pi c^2}{4}
\end{aligned}
$$
입니다. $t = 0$에는 에너지가 모두 기울기에 있고, 줄이 편평해지는 $t = \frac{\pi}{2c}$에는 모두 속도에 있습니다.
:::

:::example[저항이 있는 줄]
$\ell = \pi$이고 $\kappa = c$라 합시다. $u(x, t) = (1 + ct)\exp(-ct)\sin x$는 $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u - 2c\,\partial_2 u$의 해이고 양 끝에서 $0$입니다. $q(x, t) = -c^2t\exp(-ct)\sin x$이고
$$
\begin{aligned}
\mathfrak{E}(t) &= \frac{\pi c^2}{4}\exp(-2ct) \\
&\quad \cdot (1 + 2ct + 2c^2t^2), \\
\mathfrak{E}'(t) &= -\pi c^5t^2\exp(-2ct)
\end{aligned}
$$
입니다. 도함수는 $-2c\int_0^\pi q(x, t)^2\,dx$와 같습니다. $t = 0$에서는 줄이 멈추어 있어서 $\mathfrak{E}'(0) = 0$입니다. 저항은 움직일 때만 에너지를 빼앗습니다.
:::

:::counterexample[한 끝을 일정한 빠르기로 들어 올리는 줄]
$u(x, t) = xt$는 $\kappa = 0$, $h = 0$인 $(\ast)$의 해이고 $p(x, t) = t$, $q(x, t) = x$입니다. $x = 0$은 붙잡혀 있지만 $x = \ell$에서는 값 $\ell t$도 변하고 기울기도 $0$이 아닙니다.
$$
\mathfrak{E}(t) = \frac{\ell^3}{6} + \frac{c^2\ell t^2}{2}
$$
이므로 에너지는 보존되지 않습니다. $\mathfrak{E}'(t) = c^2\ell t = c^2p(\ell, t)\,q(\ell, t)$이고, 이것은 끝을 들어 올리면서 넣은 일입니다.
:::

## 확인 질문

:::check[처음 속도에 대한 조건을 빼도 해가 하나뿐인가?]
아닙니다. $\ell = \pi$, $\kappa = 0$, $h = 0$일 때 $u = 0$과 $\tilde{u}(x, t) = \sin x\sin(ct)$는 모두 양 끝에서 $0$이고 $t = 0$에서 $0$이지만 서로 다릅니다. $\tilde{u}$의 처음 속도는 $c\sin x$이고 에너지는 $\frac{\pi c^2}{4}$입니다. 처음 모양이 같다는 것만으로는 두 해의 차의 에너지가 $0$이라고 할 수 없습니다.
:::

:::check[에너지가 0 인 해는 영함수인가?]
영함수가 아닐 수도 있습니다. $\mathfrak{E}(t) = 0$이면 $p$와 $q$가 그 시각에 $0$이라는 것까지만 알 수 있습니다. 모든 시각에 $0$이면 $u$는 상수함수입니다. $u = 1$은 양 끝의 기울기가 $0$인 해이고 에너지가 $0$입니다. (4)의 증명은 두 해의 차가 $t_*$에서 $0$이라는 것을 따로 씁니다.
:::
