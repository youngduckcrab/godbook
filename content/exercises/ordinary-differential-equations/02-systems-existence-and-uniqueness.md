---
written_by: Claude
status: reviewed
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.2. The basic existence and uniqueness result, Problem 2.7 (p.39) — 문제 '$x_1' = x_2$, $x_2' = 2t$의 피카르 사상'과 비슷한 발상(피카르 반복을 직접 계산하기)"
added: 2026-12-03
---

:::exercise[$x_1' = x_2$, $x_2' = 2t$의 피카르 사상]
$D = \mathbb{R} \times \mathbb{R}^2$이고 $F(t, x) = (x_2,\ 2t)$, $t_0 = 0$, $x_0 = (0, 1)$이라 하자.

1. $a = b = 1$로 두면 $F$가 $R = [-1, 1] \times C(x_0, 1)$ 위에서 상태 변수에 대하여 $1$-립시츠이고 $R$의 모든 점에서 $\lVert F(t, x) \rVert \le 4$임을 보이고, $L = 1$, $M = 4$로 [[local-existence-for-systems|연립 방정식의 국소 존재와 유일성]]의 (1)의 $h_*$를 구하라.
2. $h = h_*$에 대한 피카르 사상 $T$를 상수 곡선 $\kappa_{x_0}$에 차례로 적용해 $T\kappa_{x_0}$, $T(T\kappa_{x_0})$, $T(T(T\kappa_{x_0}))$를 구하고, 이것으로 $I_0$ 위의 초깃값 문제 $x' = F(t, x)$, $x(0) = (0, 1)$의 해를 구하라.
3. 이 초깃값 문제의 $\mathbb{R}$ 위의 해가 정확히 하나 있고 그것이 $\varphi(t) = \bigl(t + \tfrac{1}{3}t^3,\ 1 + t^2\bigr)$임을 보여라.
:::

:::solution
연립 1계 미분방정식과 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이고, 상태 변수에 대한 립시츠 조건은 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이며, 곡선의 적분은 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 것이다. $F$의 두 성분 $x_2$와 $2t$는 좌표 함수와 사영의 합성과 상수배이므로 연속이고([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i), [[lipschitz-map|립시츠 사상]]의 (6)의 (iv)), 같은 항목의 (1)에 의해 $F$는 연속이다.

**1.** 같은 시각의 두 점 $(t, x)$, $(t, y)$에서 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (ii)와 (i)에 의해
$$
\begin{aligned}
&\lVert F(t, x) - F(t, y) \rVert \\
&\quad \le |x_2 - y_2| + |2t - 2t| \\
&\quad \le \lVert x - y \rVert
\end{aligned}
$$
이므로 $F$는 $D$ 전체에서, 따라서 $R$ 위에서도 상태 변수에 대하여 $1$-립시츠이다. $(t, x) \in R$이면 $|t| \le 1$이고 같은 항목의 (3)의 (i)에 의해 $|x_2 - 1| \le \lVert x - x_0 \rVert \le 1$이므로 $|x_2| \le 2$이다. 같은 항목의 (2)와 (3)의 (ii)에 의해 $\lVert F(t, x) \rVert \le |x_2| + |2t| \le 4$이다. 따라서
$$
\begin{aligned}
h_* &= \min\{1,\ 1 \cdot (4 + 1 \cdot 1)^{-1}\} \\
&= \tfrac{1}{5}
\end{aligned}
$$
이고, 국소 존재와 유일성의 (1)에 의해 $h = \tfrac{1}{5}$는 설정의 조건을 만족한다. $I_0 = [-\tfrac{1}{5}, \tfrac{1}{5}]$이다.

**2.** 국소 존재와 유일성의 (2)에 의해 $T$는 $Z$에서 $Z$로 가는 사상이고 $\kappa_{x_0} \in Z$이므로 아래의 세 곡선은 모두 $Z$에 든다. 성분마다 적분하면(벡터값 함수의 적분의 (1), [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)) $t \in I_0$에서
$$
\begin{aligned}
(T\kappa_{x_0})(t) &= (0, 1) + \int_0^t (1,\ 2s)\,ds \\
&= (t,\ 1 + t^2)
\end{aligned}
$$
이다. 이것을 $\psi_1$이라 하면 $F(s, \psi_1(s)) = (1 + s^2,\ 2s)$이므로
$$
\begin{aligned}
(T\psi_1)(t) &= (0, 1) + \int_0^t (1 + s^2,\ 2s)\,ds \\
&= \bigl(t + \tfrac{1}{3}t^3,\ 1 + t^2\bigr)
\end{aligned}
$$
이다. 이것을 $\psi_2$라 하면 $\psi_2$의 둘째 성분이 $\psi_1$의 것과 같으므로 $F(s, \psi_2(s)) = (1 + s^2,\ 2s) = F(s, \psi_1(s))$이고, $T\psi_2 = T\psi_1 = \psi_2$이다. 곧 $\psi_2$는 $T$의 고정점이고, 같은 항목의 (2)에 의해 $\psi_2$는 $I_0$ 위의 해이며, (4)에 의해 $I_0$ 위의 해는 이것뿐이다.

**3.** 1에서 $F$는 $D$ 전체에서 상태 변수에 대하여 $1$-립시츠이고 연속이므로, [[global-existence-under-global-lipschitz|전역 립시츠 조건 아래 구간 전체의 존재]]의 (1)에 의해 조건 (띠)가 성립하고, 그 (3)을 $I = \mathbb{R}$로 쓰면 $\mathbb{R}$ 위의 해가 정확히 하나 있다. $\varphi$의 성분은 다항함수이므로 미분가능하고 $\varphi_1'(t) = 1 + t^2 = \varphi_2(t)$, $\varphi_2'(t) = 2t$이며 $\varphi(0) = (0, 1)$이다. 연립 1계 미분방정식의 (1)에 의해 $\varphi$는 $\mathbb{R}$ 위의 해이므로 그 하나뿐인 해이다. 2의 $\psi_2$는 그 $I_0$으로의 제한이다.
:::

:::exercise[2계 방정식의 해의 이계도함수의 연속]
$D \subseteq \mathbb{R} \times \mathbb{R}^2$이고 $H : D \to \mathbb{R}$가 연속이라 하자. $I'$이 구간이고 $f : I' \to \mathbb{R}$가 $I'$ 위에서 2계 방정식 $y'' = H(t, y, y')$의 해이면, $f$의 이계도함수 $f''$이 연속함수임을 보여라.
:::

:::solution
2계 방정식과 그 해, $\Phi_f$와 $F_H$는 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 것($n = 2$)이고, 연립 1계 미분방정식과 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이다.

고계 방정식을 연립으로 바꾸기의 (1)에 의해 $\Phi_f(t) = (f(t), f'(t))$로 정한 곡선 $\Phi_f$는 $I'$ 위에서 $x' = F_H(t, x)$의 해이다. 같은 항목의 (4)에 의해 $H$가 연속이므로 $F_H$는 연속이다. 연립 1계 미분방정식의 (2)의 (iii)에 의해 $\Phi_f$는 연속미분가능하다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 연속미분가능의 정의에 의해 둘째 성분 $f'$은 연속미분가능한 실함수이고, 곧 $f'$의 도함수 $f''$은 연속함수이다.

:::

:::exercise[$F(t, -x) = -F(t, x)$인 방정식의 해]
$n$이 자연수이고 $F : \mathbb{R} \times \mathbb{R}^n \to \mathbb{R}^n$가 연속이며 상태 변수에 대하여 국소 립시츠이고, 모든 $(t, x)$에서 $F(t, -x) = -F(t, x)$라 하자.

1. $\varphi$가 구간 $I'$ 위에서 $x' = F(t, x)$의 해이면 $-\varphi$도 $I'$ 위의 해임을 보여라.
2. $\varphi$, $\psi$가 구간 $I_1$, $I_2$ 위의 해이고 어떤 $t_1 \in I_1 \cap I_2$에서 $\varphi(t_1) = -\psi(t_1)$이면, $I_1 \cap I_2$의 모든 $t$에서 $\varphi(t) = -\psi(t)$임을 보여라.
3. 2를 써서, 해 $\varphi$가 어느 한 시각에 $0_{\mathbb{R}^n}$이면 정의역 전체에서 $0_{\mathbb{R}^n}$임을 보여라.
:::

:::solution
연립 1계 미분방정식과 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이고, 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이다. $D = \mathbb{R} \times \mathbb{R}^n$이므로 해의 조건 (a)는 늘 성립한다.

**1.** $-\varphi = (-1)\varphi$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 $I'$에서 미분가능하고, 모든 $t \in I'$에서
$$
\begin{aligned}
(-\varphi)'(t) &= -\varphi'(t) = -F(t, \varphi(t)) \\
&= F(t, -\varphi(t))
\end{aligned}
$$
이다. 따라서 $-\varphi$는 $I'$ 위의 해이다.

**2.** 1에 의해 $-\psi$는 $I_2$ 위의 해이고 $\varphi(t_1) = (-\psi)(t_1)$이다. [[uniqueness-on-an-interval|구간 위의 유일성]]의 (1)에 의해 $I_1 \cap I_2$의 모든 $t$에서 $\varphi(t) = -\psi(t)$이다.

**3.** $\varphi$가 구간 $I'$ 위의 해이고 $\varphi(t_1) = 0_{\mathbb{R}^n}$이라 하자. 그러면 $\varphi(t_1) = -\varphi(t_1)$이므로 2를 $\psi = \varphi$, $I_1 = I_2 = I'$로 쓰면 $I'$의 모든 $t$에서 $\varphi(t) = -\varphi(t)$, 곧 $2\varphi(t) = 0_{\mathbb{R}^n}$이고 $\varphi(t) = 0_{\mathbb{R}^n}$이다.
:::

:::exercise[$y'' = -3y' - 2y$, $y(0) = 1$, $y'(0) = 0$]
$D = \mathbb{R} \times \mathbb{R}^2$이고 $H(t, x) = -2x_1 - 3x_2$라 하자.

1. $H$가 상태 변수에 대하여 $5$-립시츠이고 연속임을 보이고, $F_H$가 상태 변수에 대하여 몇-립시츠인지 하나 구하라.
2. $0$을 품는 모든 구간 $I'$ 위에서 초깃값 문제
   $$
   \begin{gathered}
   y'' = -3y' - 2y, \\
   y(0) = 1,\ y'(0) = 0
   \end{gathered}
   $$
   의 해가 정확히 하나 있고, 그것이 $f(t) = 2\exp(-t) - \exp(-2t)$의 $I'$으로의 제한임을 보여라.
:::

:::solution
2계 방정식, 초깃값 문제, $\Phi_f$와 $F_H$는 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 것($n = 2$)이고, 상태 변수에 대한 립시츠 조건은 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이다. 이 방정식은 $y'' = H(t, y, y')$이다.

**1.** 같은 시각의 두 점에서 [[triangle-inequality|삼각부등식]]의 (1), [[absolute-value|절댓값]]의 (4)와 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)에 의해
$$
\begin{aligned}
&|H(t, x) - H(t, y)| \\
&\quad = |2(y_1 - x_1) + 3(y_2 - x_2)| \\
&\quad \le 2|x_1 - y_1| + 3|x_2 - y_2| \\
&\quad \le 5\lVert x - y \rVert
\end{aligned}
$$
이다. 따라서 $H$는 상태 변수에 대하여 $5$-립시츠이다. $H$는 좌표 함수와 사영의 합성([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i), [[lipschitz-map|립시츠 사상]]의 (6)의 (iv))의 상수배의 합이므로 같은 항목의 (2)에 의해 연속이다. 상태 변수에 대한 립시츠 조건의 (6)에 의해 $F_H(t, x) = (x_2,\ -2x_1 - 3x_2)$는 상태 변수에 대하여 $(1 + 5)$-립시츠, 곧 $6$-립시츠이다.

**2.** 고계 방정식을 연립으로 바꾸기의 (4)에 의해 $F_H$는 연속이고, 1에 의해 $D$ 전체에서 상태 변수에 대하여 $6$-립시츠이다. [[global-existence-under-global-lipschitz|전역 립시츠 조건 아래 구간 전체의 존재]]의 (1)에 의해 (띠)가 성립하고, 그 (3)을 $I = \mathbb{R}$로 쓰면 $\mathbb{R}$ 위에서 초깃값 문제 $x' = F_H(t, x)$, $x(0) = (1, 0)$의 해 $\Psi$가 정확히 하나 있고, $0 \in I' \subseteq \mathbb{R}$인 구간 $I'$ 위의 해는 $\Psi|_{I'}$뿐이다.

고계 방정식을 연립으로 바꾸기의 (3)에 의해 $I'$ 위에서 2계 초깃값 문제의 해 $g$와 연립 초깃값 문제의 해 $\Phi_g$는 하나씩 맞는다. 연립의 해가 $\Psi|_{I'}$ 하나뿐이므로 2계 초깃값 문제의 $I'$ 위의 해도 정확히 하나이고, 그것은 $(\Psi|_{I'})_1 = \Psi_1|_{I'}$이다.

이제 $f$가 $\mathbb{R}$ 위의 해임을 본다. [[chain-rule|연쇄법칙]]과 [[exponential-function|지수함수]]의 (3), [[derivative-rules|미분법]]의 (6)에 의해 $f$는 2번 미분가능하고
$$
\begin{aligned}
f'(t) &= -2\exp(-t) + 2\exp(-2t), \\
f''(t) &= 2\exp(-t) - 4\exp(-2t)
\end{aligned}
$$
이다. 그러면
$$
\begin{aligned}
&-3f'(t) - 2f(t) \\
&\quad = 6\exp(-t) - 6\exp(-2t) \\
&\qquad - 4\exp(-t) + 2\exp(-2t) \\
&\quad = 2\exp(-t) - 4\exp(-2t) \\
&\quad = f''(t)
\end{aligned}
$$
이고, 지수함수의 (1)에 의해 $f(0) = 2 - 1 = 1$, $f'(0) = -2 + 2 = 0$이다. 따라서 $f$는 $\mathbb{R}$ 위에서 2계 초깃값 문제의 해이고, 위에서 $I' = \mathbb{R}$로 두면 $f = \Psi_1$이다. 그러므로 $I'$ 위의 하나뿐인 해는 $f|_{I'}$이다.
:::

:::exercise[시각이 $0$ 이상인 곳에서만 정해진 $x' = x$]
$D = \{(t, x) \in \mathbb{R} \times \mathbb{R}^2 : 0 \le t\}$이고 $F(t, x) = x$로 정한 $F : D \to \mathbb{R}^2$를 생각한다. $x_0 \in \mathbb{R}^2$라 하자.

1. $F$가 연속이고 $D$ 위에서 상태 변수에 대하여 $1$-립시츠이며, 따라서 국소 립시츠임을 보여라.
2. 어떤 양수 $h$에 대해서도 $[-h, h]$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(0) = x_0$의 해가 없음을 보여라. 반면 $[0, h]$ 위에서는 해가 있음을 보여라.
3. 2가 [[local-existence-for-systems|연립 방정식의 국소 존재와 유일성]]의 (5)와 어긋나지 않는 까닭을 밝혀라.
:::

:::solution
연립 1계 미분방정식, 해, 초깃값 문제와 $\mathbb{R} \times \mathbb{R}^2$의 거리 $d$는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이고, 상태 변수에 대한 립시츠 조건은 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이다.

**1.** $F$는 $(t, x)$를 $x$로 보내는 사영을 $D$로 제한한 것이므로 [[lipschitz-map|립시츠 사상]]의 (6)의 (iv)와 (5), (3)에 의해 연속이다. 같은 시각의 두 점에서 $\lVert F(t, x) - F(t, y) \rVert = \lVert x - y \rVert$이므로 $F$는 상태 변수에 대하여 $1$-립시츠이고, 같은 항목의 (3)에 의해 국소 립시츠이다.

**2.** $I'$이 $0$을 품는 구간이고 $\varphi$가 $I'$ 위의 해라 하자. 해의 조건 (a)에 의해 모든 $t \in I'$에서 $(t, \varphi(t)) \in D$, 곧 $0 \le t$이다. $[-h, h]$는 $-h < 0$을 원소로 가지므로, $I' = [-h, h]$ 위의 해는 없다.

$[0, h]$ 위에서 $\varphi(t) = \exp(t)x_0$으로 두면 모든 $t$에서 $(t, \varphi(t)) \in D$이고, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)($u\gamma$의 규칙)과 (4), [[exponential-function|지수함수]]의 (3)에 의해 $\varphi'(t) = \exp(t)x_0 = F(t, \varphi(t))$이며, 지수함수의 (1)에 의해 $\varphi(0) = x_0$이다. 따라서 $\varphi$는 $[0, h]$ 위의 해이다.

**3.** 국소 존재와 유일성의 (5)는 $D$가 $(\mathbb{R} \times \mathbb{R}^2, d)$의 열린집합이라고 가정한다. 이 $D$는 열린집합이 아니다. $(0, x_0) \in D$이지만, 양수 $r$마다 $(-\tfrac{r}{2}, x_0)$은
$$
d\bigl((0, x_0), (-\tfrac{r}{2}, x_0)\bigr) = \max\{\tfrac{r}{2}, 0\} < r
$$
이어서 열린 공 $B((0, x_0), r)$에 들지만 $D$에는 들지 않는다. (1)–(4)의 설정으로 보아도, 양수 $a$, $b$에 대하여 $R = [-a, a] \times C(x_0, b)$는 $(-a, x_0)$을 품으므로 $R \subseteq D$가 성립하지 않는다. 연속과 국소 립시츠만으로는 $t_0$의 양쪽에서 해가 있다는 결론을 얻을 수 없다.
:::
