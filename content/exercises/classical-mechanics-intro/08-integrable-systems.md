---
written_by: Claude
status: reviewed
sources:
  - ref: brauner-analytical-mechanics
    loc: "Problem 6.6 (p.122) — 문제 '균일한 자기장 속의 두 원환면 조'의 1의 괄호 {v₁, v₂}와 같은 계산(자기장 속에서 속도 성분끼리의 푸아송 괄호). 문헌은 3차원의 일반 자기장에서 괄호와 운동방정식을 묻고, 이 문제는 평면의 균일한 자기장에서 보존량의 조와 준위집합을 묻는다"
added: 2026-12-30
---

:::exercise[균일한 자기장 속의 두 원환면 조]
$n = 2$, $b > 0$이고 $\mathbb{R}^4$에서
$$
\begin{aligned}
v_1 &= p_1 + \tfrac{b}{2}q_2, & v_2 &= p_2 - \tfrac{b}{2}q_1, \\
w_1 &= p_1 - \tfrac{b}{2}q_2, & w_2 &= p_2 + \tfrac{b}{2}q_1
\end{aligned}
$$
라 하자. $H = \tfrac{1}{2}(v_1^2 + v_2^2)$, $G = \tfrac{1}{2}(w_1^2 + w_2^2)$이다.

1. $v_1$, $v_2$, $w_1$, $w_2$의 괄호를 모두 구하고, $(H, w_1)$과 $(H, G)$가 모두 $H$의 [[completely-integrable-system|보존량의 조]]임을 보여라. $H$, $w_1$, $w_2$는 모두 $x' = X_H(x)$의 제일적분인데, 왜 $w_1$과 $w_2$를 한 조에 함께 넣을 수 없는가?
2. $c > 0$이고 $d$가 실수일 때 $\{H = c,\ w_1 = d\}$가 콤팩트인지 판정하라.
3. $c_1, c_2 > 0$일 때 $K = \{H = c_1,\ G = c_2\}$의 주기 격자를 구하고, $x' = X_H(x)$의 $K$ 위의 진동수 벡터를 구하라. $K$ 위의 해는 주기해인가?
:::

:::solution
**1.** $\{q_i, p_i\} = 1$이고 좌표 함수의 나머지 괄호는 $0$이므로
$$
\begin{aligned}
\{v_1, v_2\} &= \tfrac{b}{2} + \tfrac{b}{2} = b, \\
\{w_1, w_2\} &= -\tfrac{b}{2} - \tfrac{b}{2} = -b, \\
\{v_1, w_2\} &= -\tfrac{b}{2} + \tfrac{b}{2} = 0, \\
\{v_2, w_1\} &= \tfrac{b}{2} - \tfrac{b}{2} = 0
\end{aligned}
$$
이다. $\{v_1, w_1\}$에는 $p_1$과 $q_2$만, $\{v_2, w_2\}$에는 $p_2$와 $q_1$만 나타나므로 둘 다 $0$이다. 따라서 $w_1$, $w_2$와 $H$의 괄호는 $0$이고 $\{H, G\} = 0$이다. 두 조는 모두 조건 (a), (b)를 만족한다.

$(q, p)$를 $(v_1, v_2, w_1, w_2)$로 보내는 선형사상은 가역이다. $p_i = \tfrac{1}{2}(v_i + w_i)$이고 $q_1 = (w_2 - v_2)/b$, $q_2 = (v_1 - w_1)/b$이기 때문이다. 그러므로 네 함수의 그래디언트는 일차독립이다. $\operatorname{grad} H = v_1\operatorname{grad} v_1 + v_2\operatorname{grad} v_2$이고 $\operatorname{grad} G$도 같은 꼴이므로, $(H, w_1)$의 정칙점은 정확히 $v \ne 0$인 점이고 $(H, G)$의 정칙점은 정확히 $v \ne 0$이고 $w \ne 0$인 점이다. 두 집합은 모두 조밀하므로 (c)도 성립한다.

$\{w_1, w_2\} = -b \ne 0$이므로 $w_1$과 $w_2$를 함께 넣으면 조건 (a)가 깨진다. 완전 적분가능계의 (1)로도 알 수 있다. $H$, $w_1$, $w_2$의 괄호가 모두 $0$이었다면 $v \ne 0$인 점에서 독립인 함수가 자유도 $2$보다 많게 된다.

**2.** 콤팩트가 아니다. 이 집합은 $v_1^2 + v_2^2 = 2c$이고 $w_1 = d$인 점 전체이고, $w_2$에는 아무 조건이 없다. 곧 원과 직선의 곱이고 유계가 아니다.

**3.** $K$는 좌표 $(v, w)$에서 원 두 개의 곱이므로 콤팩트이고 연결이며, 1에 의해 모든 점이 정칙점이다. $x' = X_H(x)$에서는
$$
\begin{aligned}
v_1' &= \{v_1, H\} = bv_2, \\
v_2' &= \{v_2, H\} = -bv_1
\end{aligned}
$$
이고 $w' = 0$이다. $x' = X_G(x)$에서는
$$
\begin{aligned}
w_1' &= \{w_1, G\} = -bw_2, \\
w_2' &= \{w_2, G\} = bw_1
\end{aligned}
$$
이고 $v' = 0$이다. 따라서 $f = (H, G)$의 작용 $g^a$는 $v$를 각 $-ba_1$만큼, $w$를 각 $ba_2$만큼 돌린다. $v \ne 0$이고 $w \ne 0$이므로 제자리로 돌아오는 것은 정확히 $ba_1$과 $ba_2$가 모두 $2\pi$의 정수배일 때이다. 주기 격자는
$$
\Gamma = \frac{2\pi}{b}\mathbb{Z}^2
$$
이다. $\mathbb{Z}$-기저를 $(2\pi/b, 0)$, $(0, 2\pi/b)$로 두면 $x_0 \in K$에서 출발한 $x' = X_H(x)$의 해는 $g^{(t, 0)}(x_0) = \Theta(bt, 0)$이므로 [[conditionally-periodic-motion|조건부 주기 운동]]의 진동수 벡터는 $(b, 0)$이다. 이것은 $(1, 0)$의 실수배이므로 그 항목의 (3)에 의해 모든 해가 주기해이고, 가장 작은 주기는 $2\pi/b$이다. 궤도는 $K$에서 조밀하지 않다.

$q_1 = (w_2 - v_2)/b$, $q_2 = (v_1 - w_1)/b$이고 $w$는 일정하므로, 자리는 중심이 $(w_2, -w_1)/b$이고 반지름이 $\lVert v \rVert/b$인 원을 돈다. 2의 준위집합은 중심의 한 좌표만, 3의 준위집합은 원점에서 중심까지의 거리를 정한 것이다. 같은 $H$라도 보존량의 조를 어떻게 고르느냐에 따라 준위집합이 콤팩트이기도 하고 아니기도 하다.
:::

:::exercise[주기가 에너지에 의존하지 않는 다른 퍼텐셜]
$\kappa > 0$이고 $\mathcal{D} = \{(q, p) \in \mathbb{R}^2 : q > 0\}$에서
$$
H(q, p) = \tfrac{1}{2}p^2 + \tfrac{1}{2}q^2 + \frac{\kappa}{2q^2}
$$
라 하자.

1. $y > \sqrt{\kappa}$라 하자. 에너지가 $y$인 해를 따라 $u = q^2$이 $u'' = -4(u - y)$와 $(u')^2 = 4(y^2 - \kappa) - 4(u - y)^2$을 만족함을 보여라. 이것으로 $M_y = \{H = y\}$가 주기해 하나의 궤도이고 가장 작은 주기가 $\pi$임을 보여라.
2. [[action-integrals-and-examples|작용 적분과 예]]의 (2)의 $A(y)$를 모든 $y > \sqrt{\kappa}$에서 구하고, 작용 $I = A/2\pi$로 $H$를 나타내라. 적분을 직접 계산하지 않아도 된다.
3. 자유도가 $1$일 때 "모든 주기해의 가장 작은 주기가 $\pi$이다"라는 것만으로 퍼텐셜을 (평행이동을 빼고) 알 수 있는가?
:::

:::solution
**1.** 해밀턴 방정식은 $q' = p$, $p' = -q + \kappa q^{-3}$이다. $u' = 2qp$이고
$$
\begin{aligned}
u'' &= 2p^2 + 2q(-q + \kappa q^{-3}) \\
&= 2p^2 - 2q^2 + 2\kappa q^{-2} \\
&= 4H - 4q^2 = -4(u - y)
\end{aligned}
$$
이다. 또 $p^2 = 2y - u - \kappa/u$이므로
$$
\begin{aligned}
(u')^2 &= 4up^2 = 4(2yu - u^2 - \kappa) \\
&= 4(y^2 - \kappa) - 4(u - y)^2
\end{aligned}
$$
이다. $r = \sqrt{y^2 - \kappa}$라 하면 $0 < r < y$이다.

$(q, p) \in \mathcal{D}$가 $M_y$의 점인 것은 정확히 $u = q^2$, $s = qp$가 $(u - y)^2 + s^2 = r^2$을 만족할 때이다. 이것은 위의 계산과 같은 식이다. 따라서 $M_y$의 점마다 $u = y + r\cos\alpha$, $s = -r\sin\alpha$인 실수 $\alpha$가 있다. 거꾸로
$$
\begin{aligned}
q(t) &= \sqrt{y + r\cos(2t)}, \\
p(t) &= q'(t) = -\frac{r\sin(2t)}{q(t)}
\end{aligned}
$$
로 둔 곡선은 모든 실수에서 정의되고, $u = q^2$에 대하여 $u'' = -4(u - y)$이며 값은 $M_y$에 있다. $u'' = 2p^2 + 2qp'$과 $u'' = 4H - 4q^2$을 견주면 $2qp' = -2q^2 + 2\kappa q^{-2}$이고 $q > 0$이므로 $p' = -q + \kappa q^{-3}$이다. 곧 이 곡선은 해이다. $M_y$의 모든 점은 $t = \alpha/2$에서의 값이므로 $M_y$는 이 해의 궤도이다. $r > 0$이고 $q$는 $u$로 정해지므로 가장 작은 주기는 $\cos(2t)$의 가장 작은 주기 $\pi$이다.

**2.** $M_y$는 주기해의 궤도이므로 콤팩트이고 연결이다. $\operatorname{grad} H = 0$이면 $p = 0$이고 $q^4 = \kappa$이어서 $H = \sqrt{\kappa}$이므로, $y > \sqrt{\kappa}$이면 $M_y$의 모든 점에서 $\operatorname{grad} H \ne 0$이다. 그러므로 $y$마다 작용 적분과 예의 (2)를 쓸 수 있고, $M_y$는 연결이므로 그 항목의 $K_y$는 $M_y$이다. 따라서 $A$는 $(\sqrt{\kappa}, \infty)$에서 미분가능하고 $A'(y) = \pi$이며, $A(y) = \pi y + C$인 실수 $C$가 있다.

$C$는 $y$를 $\sqrt{\kappa}$로 보내어 정한다. $q^2 + \kappa q^{-2} \ge 2\sqrt{\kappa}$이므로 에너지가 $y$인 해에서 $0 \le p^2 \le 2(y - \sqrt{\kappa})$이고
$$
\begin{aligned}
0 \le A(y) &= \int_0^{\pi} p(t)^2\,dt \\
&\le 2\pi(y - \sqrt{\kappa})
\end{aligned}
$$
이다. $y$가 $\sqrt{\kappa}$로 가면 $A(y)$는 $0$으로 가므로 $C = -\pi\sqrt{\kappa}$이다. 따라서
$$
\begin{aligned}
A(y) &= \pi(y - \sqrt{\kappa}), \\
I &= \tfrac{1}{2}(H - \sqrt{\kappa}), \\
H &= 2I + \sqrt{\kappa}
\end{aligned}
$$
이다.

**3.** 알 수 없다. $\mathbb{R}^2$의 $\tfrac{1}{2}(p^2 + 4q^2)$에서도 평형점이 아닌 모든 해의 가장 작은 주기가 $\pi$이고, 작용으로 쓴 해밀토니안은 $2I$이다. 두 해밀토니안은 작용만으로 쓰면 상수만큼만 다르지만 퍼텐셜은 평행이동으로 겹치지 않는다. 하나는 $q > 0$에서만 정의되고 $q$가 $0$으로 갈 때 끝없이 커진다. $\kappa$를 바꾸는 것만으로도 서로 다른 예를 얼마든지 얻는다.
:::

:::exercise[보존량의 조를 바꾸면]
$f = (f_1, \dots, f_n)$, $c$, $K$와 주기 격자 $\Gamma$는 [[compact-level-sets-are-tori|콤팩트 준위집합은 원환면]]의 것이다. $\mathcal{G}$는 $f$의 값을 모두 포함하는 $\mathbb{R}^n$의 열린집합이고, $\chi$는 $\mathcal{G}$에서 $\mathbb{R}^n$의 열린집합으로의 매끄러운 미분동형이며 $\widetilde{f} = \chi \circ f$라 하자. $C = [D\chi(c)]$로 쓴다.

1. $\{\widetilde{f}_i, \widetilde{f}_j\} = 0$이고 $\widetilde{f}$와 $f$의 정칙점이 같으며, $K$가 $\widetilde{f}$의 한 준위집합의 연결 성분임을 보여라.
2. $\widetilde{f}$에 관한 $K$의 주기 격자가 $\widetilde{\Gamma} = \{(C^T)^{-1}a : a \in \Gamma\}$임을 보여라.
3. $H$가 매끄럽고 모든 $i$에서 $\{H, f_i\} = 0$이라 하자. $v_1, \dots, v_n$이 $\Gamma$의 $\mathbb{Z}$-기저이고 $\widetilde{v}_i = (C^T)^{-1}v_i$이면, 두 기저에 관한 $K$ 위의 진동수 벡터가 같음을 보여라.
:::

:::solution
**1.** 연쇄 법칙에 의해, $f(x) = y$이면
$$
\begin{aligned}
&\operatorname{grad} \widetilde{f}_i(x) \\
&\quad = \sum_{k=1}^{n} \frac{\partial \chi_i}{\partial y_k}(y)\operatorname{grad} f_k(x) \qquad (\ast)
\end{aligned}
$$
이다. 괄호는 두 그래디언트에 대하여 쌍선형이고 $\{f_k, f_l\} = 0$이므로 $\{\widetilde{f}_i, \widetilde{f}_j\} = 0$이다. $[D\chi(y)]$가 가역이므로 $\widetilde{f}_i$들의 그래디언트가 일차독립인 것은 정확히 $f_k$들의 그래디언트가 일차독립일 때이다. $\chi$는 단사이므로 $\widetilde{f}(x) = \chi(c)$인 것은 정확히 $f(x) = c$일 때이다. 두 준위집합이 같으므로 연결 성분도 같다.

**2.** $\widetilde{f}$의 작용을 $\widetilde{g}^a$로 쓴다. $x \in K$이고 $a \in \mathbb{R}^n$이라 하자. $K$에서 $f = c$이므로 $(\ast)$에 $\mathbb{J}$를 곱하면 $K$의 점에서 $X_{\widetilde{f}_i} = \sum_k c_{ik}X_{f_k}$이다. $c_{ik}$는 $C$의 성분이다. [[commuting-hamiltonian-flows|교환하는 해밀턴 흐름]]의 (5)의 (ii)에 의해, $s$에서의 값이 $\widetilde{g}^{sa}(x)$인 곡선의 도함수는 그 점에서의
$$
\begin{aligned}
\sum_{i=1}^{n} a_iX_{\widetilde{f}_i} &= \sum_{k=1}^{n}\Bigl(\sum_{i=1}^{n} c_{ik}a_i\Bigr)X_{f_k} \\
&= \sum_{k=1}^{n} (C^Ta)_kX_{f_k}
\end{aligned}
$$
의 값이다. $s$에서의 값이 $g^{sC^Ta}(x)$인 곡선도 같은 방정식을 만족하고, 두 곡선은 $s = 0$에서 $x$이다. 두 곡선은 모두 $K$에 머물고, 맨 왼쪽 식은 $a_1\widetilde{f}_1 + \cdots + a_n\widetilde{f}_n$의 해밀턴 벡터장이므로 해의 유일성에 의해 두 곡선이 같다. $s = 1$에서
$$
\widetilde{g}^a(x) = g^{C^Ta}(x)
$$
이다. 따라서 $a \in \widetilde{\Gamma}$인 것은 정확히 $C^Ta \in \Gamma$일 때이다.

**3.** 2에 의해 $\widetilde{v}_1, \dots, \widetilde{v}_n$은 $\widetilde{\Gamma}$의 $\mathbb{Z}$-기저이다. 같은 $x_0 \in K$를 써서 만든 사상은
$$
\begin{aligned}
\widetilde{\Theta}(\theta) &= \widetilde{g}^{(\theta_1\widetilde{v}_1 + \cdots + \theta_n\widetilde{v}_n)/2\pi}(x_0) \\
&= g^{(\theta_1v_1 + \cdots + \theta_nv_n)/2\pi}(x_0) \\
&= \Theta(\theta)
\end{aligned}
$$
이다. [[conditionally-periodic-motion|조건부 주기 운동]]의 (1)에서 진동수 벡터는 $\Theta$와 $X_H$만으로 정해지므로 둘은 같다. 보존량의 눈금을 바꾸면 각 보존량의 흐름을 따라 걸리는 시각은 바뀌지만, 원환면과 그 위의 각과 진동수는 바뀌지 않는다.
:::

:::exercise[외딴 평형점과 외딴 주기해]
$\mathcal{D}$는 $\mathbb{R}^{2n}$의 열린집합이고 $F, H : \mathcal{D} \to \mathbb{R}$는 매끄러우며 $\{F, H\} = 0$이라 하자.

1. $x_0$이 $x' = X_H(x)$의 평형점이고, $x_0$을 품는 어떤 열린집합에 다른 평형점이 없다고 하자. $\operatorname{grad} F(x_0) = 0$임을 보여라.
2. $x_0$에서 출발한 $x' = X_H(x)$의 최대 해가 가장 작은 주기가 $T$인 주기해이고 그 궤도가 $\mathcal{O}$라 하자. $\operatorname{grad} F(x_0)$과 $\operatorname{grad} H(x_0)$이 일차독립이면, $\mathcal{O}$를 품는 모든 열린집합 $W \subseteq \mathcal{D}$가 $\mathcal{O}$와 다른, 가장 작은 주기가 $T$인 주기해의 궤도를 포함함을 보여라.
3. $n \ge 2$이고 $H$의 해밀턴 방정식이 보존량의 조 $f$를 갖는 완전 적분가능계라 하자. 1의 외딴 평형점과 2의 결론이 성립하지 않는 주기해가 지나는 점은 모두 $f$의 정칙점이 아님을 보여라.
:::

:::solution
$x' = X_F(x)$, $x' = X_H(x)$의 해를 [[commuting-hamiltonian-flows|교환하는 해밀턴 흐름]]에서처럼 $\varphi^F_s(x)$, $\varphi^H_t(x)$로 쓴다.

**1.** $V$를 $x_0$ 말고는 평형점이 없는 $x_0$의 열린 근방이라 하자. $\delta > 0$을 잡아 $|s| < \delta$이면 $\varphi^F_s(x_0)$이 정의되고 $V$에 들게 한다. 모든 실수 $t$에서 $\varphi^H_t(x_0) = x_0$이므로, 교환하는 해밀턴 흐름의 (2)를 $J = \mathbb{R}$로 쓰면
$$
\begin{aligned}
\varphi^H_t(\varphi^F_s(x_0)) &= \varphi^F_s(\varphi^H_t(x_0)) \\
&= \varphi^F_s(x_0)
\end{aligned}
$$
이다. 곧 $\varphi^F_s(x_0)$은 $V$에 드는 $H$의 평형점이므로 $x_0$이다. $s$로 미분하면 $X_F(x_0) = 0$이고, $\mathbb{J}$가 가역이므로 $\operatorname{grad} F(x_0) = 0$이다.

**2.** $\mathcal{O}$는 콤팩트이다([[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (5)의 (ii)). $\varphi^F_s(x)$가 정의되고 $W$에 드는 $(s, x)$ 전체의 집합은 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (3), (4)에 의해 열린집합이고 $s = 0$, $x \in \mathcal{O}$인 점을 모두 품는다. $\mathcal{O}$가 콤팩트이므로 $\delta > 0$이 있어, $|s| \le \delta$이고 $x \in \mathcal{O}$이면 $\varphi^F_s(x)$가 정의되고 $W$에 든다.

$|s| \le \delta$이고 $y_s = \varphi^F_s(x_0)$이라 하자. 교환하는 해밀턴 흐름의 (2)를 $J = \mathbb{R}$로 쓰면 모든 $t$에서
$$
\varphi^H_t(y_s) = \varphi^F_s(\varphi^H_t(x_0))
$$
이다. 따라서 $y_s$의 궤도는 $W$에 포함된다. $\varphi^F_s$는 정의된 곳에서 단사이므로 $\varphi^H_t(y_s) = y_s$인 것은 정확히 $\varphi^H_t(x_0) = x_0$일 때이다. 그러므로 $y_s$에서 출발한 해도 가장 작은 주기가 $T$인 주기해이다.

이제 $|s| \le \delta$인 어떤 $s$에서 $y_s \notin \mathcal{O}$임을 보이면 된다. 그렇지 않다고 하자. 자연수 $k$마다 $s_k = \delta/k$로 두면 $y_{s_k} = \varphi^H_{t_k}(x_0)$이고 $-T/2 < t_k \le T/2$인 $t_k$가 정확히 하나 있다. $k$가 커지면 $y_{s_k}$는 $x_0$으로 간다. $t_k$가 $0$으로 가지 않으면 $0$이 아닌 $t_*$로 수렴하는 부분수열이 있고 $\varphi^H_{t_*}(x_0) = x_0$, $0 < |t_*| \le T/2$이므로 $T$가 가장 작은 주기라는 것에 어긋난다. 따라서 $t_k$는 $0$으로 간다. 두 흐름을 $0$에서 미분하면, $0$으로 가는 벡터 $\varepsilon_k$, $\varepsilon_k'$이 있어
$$
\begin{aligned}
y_{s_k} - x_0 &= s_k(X_F(x_0) + \varepsilon_k) \\
&= t_k(X_H(x_0) + \varepsilon_k')
\end{aligned}
$$
이다. $X_H(x_0) \ne 0$이므로 $t_k/s_k$는 유계이고, 어떤 부분수열을 따라 실수 $\lambda$로 수렴한다. 극한을 취하면 $X_F(x_0) = \lambda X_H(x_0)$이다. 이것은 두 그래디언트가 일차독립이라는 가정에 어긋난다.

**3.** 외딴 평형점 $x_0$에서는 1에 의해 모든 $i$에서 $\operatorname{grad} f_i(x_0) = 0$이다. 다음으로 주기해가 지나는 점 $x_0$이 $f$의 정칙점이라 하자. $x_0$은 평형점이 아니므로 $\operatorname{grad} H(x_0) \ne 0$이다. $n \ge 2$이고 $\operatorname{grad} f_1(x_0), \dots, \operatorname{grad} f_n(x_0)$은 일차독립이므로 모두 $\operatorname{grad} H(x_0)$의 실수배일 수는 없다. 실수배가 아닌 $\operatorname{grad} f_i(x_0)$을 골라 $F = f_i$로 두면 2의 결론이 성립한다. 따라서 2의 결론이 성립하지 않는 주기해는 정칙점을 지나지 않는다.

$n = 1$이면 1은 그대로이지만 3의 뒷부분의 논증은 쓸 수 없다. 이때에는 $\operatorname{grad} H$와 독립인 $\operatorname{grad} f_1$이 없기 때문이다.
:::

:::exercise[자리의 합으로 나누어 갈라지는 해밀토니안]
$V_1, V_2 : \mathbb{R} \to \mathbb{R}$는 매끄럽고 $\mathcal{D} = \{(q, p) \in \mathbb{R}^4 : q_1 + q_2 > 0\}$에서
$$
\begin{aligned}
H &= \frac{\tfrac{1}{2}\lVert p \rVert^2 + V_1(q_1) + V_2(q_2)}{q_1 + q_2}, \\
F &= \tfrac{1}{2}p_1^2 + V_1(q_1) - q_1H
\end{aligned}
$$
라 하자.

1. $(H, F)$가 $H$의 [[completely-integrable-system|보존량의 조]]임을 보여라.
2. 실수 $E$, $a$에 대하여 $K_1 = \tfrac{1}{2}p_1^2 + V_1(q_1) - Eq_1$, $K_2 = \tfrac{1}{2}p_2^2 + V_2(q_2) - Eq_2$라 하자. $\mathcal{D}$에서 $H = E$, $F = a$인 것은 정확히 $K_1 = a$, $K_2 = -a$일 때임을 보여라.
3. $H = E$인 점에서 $X_H$와 $X_F$를 $X_{K_1}$과 $X_{K_2}$로 나타내고, 그런 점이 $(H, F)$의 정칙점인 것은 정확히 $\operatorname{grad} K_1$과 $\operatorname{grad} K_2$가 모두 $0$이 아닐 때임을 보여라.
:::

:::solution
$\varrho = q_1 + q_2$로 쓴다.

**1.** $H_{p_i} = p_i/\varrho$이고 $H_{q_i} = (V_i'(q_i) - H)/\varrho$이므로
$$
\begin{aligned}
\{q_1, H\} &= \frac{p_1}{\varrho}, \\
\{p_1, H\} &= \frac{H - V_1'(q_1)}{\varrho}
\end{aligned}
$$
이다. [[poisson-bracket|푸아송 괄호]]의 (2)에 의해
$$
\begin{aligned}
\{F, H\} &= p_1\{p_1, H\} \\
&\quad + (V_1'(q_1) - H)\{q_1, H\} \\
&= 0
\end{aligned}
$$
이다. 따라서 (a)와 (b)가 성립한다. $F_{p_1} = p_1 - q_1p_1/\varrho = q_2p_1/\varrho$이고 $F_{p_2} = -q_1p_2/\varrho$이므로, $H$와 $F$를 $p_1$, $p_2$로 미분하여 만든 행렬식은
$$
\begin{aligned}
&H_{p_1}F_{p_2} - H_{p_2}F_{p_1} \\
&\quad = -\frac{p_1p_2(q_1 + q_2)}{\varrho^2} = -\frac{p_1p_2}{\varrho}
\end{aligned}
$$
이다. $p_1p_2 \ne 0$이면 정칙점이고, 이런 점은 $\mathcal{D}$에서 조밀하다.

**2.** 정의에서 $\mathcal{D}$의 모든 점에서
$$
\begin{aligned}
K_1 &= F + q_1(H - E), \\
K_1 + K_2 &= \varrho(H - E)
\end{aligned}
$$
이다. $H = E$, $F = a$이면 $K_1 = a$, $K_2 = -a$이다. 거꾸로 $K_1 = a$, $K_2 = -a$이면 $\varrho > 0$이므로 둘째 식에서 $H = E$이고 첫 식에서 $F = a$이다.

**3.** 2의 두 식을 $H = E$인 점에서 미분하면 $\operatorname{grad} K_1 = \operatorname{grad} F + q_1\operatorname{grad} H$이고 $\operatorname{grad} K_1 + \operatorname{grad} K_2 = \varrho\operatorname{grad} H$이다. $\mathbb{J}$를 곱해 풀면
$$
\begin{aligned}
X_H &= \frac{1}{\varrho}(X_{K_1} + X_{K_2}), \\
X_F &= X_{K_1} - q_1X_H \\
&= \frac{1}{\varrho}(q_2X_{K_1} - q_1X_{K_2})
\end{aligned}
$$
이다. 계수의 행렬식은 $(-q_1 - q_2)/\varrho^2 = -1/\varrho \ne 0$이므로 $X_H$, $X_F$가 일차독립인 것은 정확히 $X_{K_1}$, $X_{K_2}$가 일차독립일 때이다. $K_1$은 $(q_1, p_1)$만의 함수이고 $K_2$는 $(q_2, p_2)$만의 함수이므로, 이것은 두 그래디언트가 모두 $0$이 아니라는 것과 같다.

에너지가 $E$인 해에서 시각의 눈금을 $\varrho$로 나누어 고치면 $(q_1, p_1)$과 $(q_2, p_2)$는 각각 자유도가 $1$인 해밀토니안 $K_1$, $K_2$의 해가 된다. 두 운동은 $E$와 시각의 눈금으로만 이어져 있다.
:::

:::exercise[원점을 지나는 두 원의 곱에서 읽는 작용]
앞의 문제 '자리의 합으로 나누어 갈라지는 해밀토니안'에서 $V_i(q_i) = \tfrac{1}{2}q_i^2$이라 하자. 곧
$$
\begin{aligned}
H &= \frac{\lVert p \rVert^2 + \lVert q \rVert^2}{2(q_1 + q_2)}, \\
F &= \tfrac{1}{2}(p_1^2 + q_1^2) - q_1H
\end{aligned}
$$
이다. $\mathcal{E}$를 $E > 0$이고 $0 < |a| < \tfrac{1}{2}E^2$인 $(E, a)$ 전체의 집합이라 하고, $y = (E, a) \in \mathcal{E}$에 대하여 $M_y = \{H = E,\ F = a\}$라 하자.

1. $M_y$는 평면의 원 두 개의 곱이고 모든 점이 $(H, F)$의 정칙점임을 보여라. $a = 0$이면 무엇이 달라지는가?
2. $M_y$의 주기 격자가 $2\pi(E, 1)$과 $2\pi(E, -1)$을 $\mathbb{Z}$-기저로 가짐을 보여라.
3. $M_y$를 품는 어떤 열린집합 위에, 작용이
   $$
   \begin{aligned}
   I_1 &= \tfrac{1}{2}H^2 + F, \\
   I_2 &= \tfrac{1}{2}H^2 - F
   \end{aligned}
   $$
   인 작용–각 좌표가 있음을 보여라. $H$를 작용으로 나타내고, $M_y$ 위의 모든 해가 가장 작은 주기가 $4\pi E$인 주기해임을 보여라.
:::

:::solution
**1.** 앞의 문제의 2에 의해 $M_y$는 $\mathcal{D}$에서
$$
\begin{aligned}
(q_1 - E)^2 + p_1^2 &= E^2 + 2a, \\
(q_2 - E)^2 + p_2^2 &= E^2 - 2a
\end{aligned}
$$
로 정해지는 집합이다. $r_1 = \sqrt{E^2 + 2a}$, $r_2 = \sqrt{E^2 - 2a}$는 양수이다. $a \ne 0$이므로
$$
\begin{aligned}
(r_1 + r_2)^2 &= 2E^2 + 2\sqrt{E^4 - 4a^2} \\
&< 4E^2
\end{aligned}
$$
이다. 두 식을 만족하는 점에서는 $q_1 + q_2 \ge 2E - r_1 - r_2 > 0$이므로, 이런 점은 모두 $\mathcal{D}$에 있다. 따라서 $M_y$는 두 원의 곱 전체이고 콤팩트이며 연결이다. $\operatorname{grad} K_i$의 $0$이 아닐 수 있는 성분은 $q_i - E$와 $p_i$이고, $r_i > 0$이므로 둘이 함께 $0$이 되지 않는다. 앞의 문제의 3에 의해 $M_y$의 모든 점은 정칙점이다.

$a = 0$이면 $r_1 = r_2 = E$이고 두 원은 모두 자기 평면의 원점을 지난다. 두 원의 곱에서 $q = 0$, $p = 0$인 점은 $\mathcal{D}$에 없고, 준위집합은 그 한 점이 빠져 있어 콤팩트가 아니다.

**2.** $\tau \in \mathbb{R}^2$에 대하여 $x(\tau)$를
$$
q_i = E + r_i\sin\tau_i, \quad p_i = r_i\cos\tau_i
$$
인 $M_y$의 점이라 하자. $x$는 $\mathbb{R}^2$에서 $M_y$로의 전사이고, $x(\tau) = x(\tau')$인 것은 정확히 $\tau - \tau' \in 2\pi\mathbb{Z}^2$일 때이다. $X_{K_i}$의 $0$이 아닐 수 있는 성분은 $q_i' = p_i$와 $p_i' = E - q_i$이므로, $X_{K_i}(x(\tau))$는 $x$를 $\tau_i$로 편미분한 것이다. 앞의 문제의 3에 의해 $b \in \mathbb{R}^2$일 때 $\tau(s)$가
$$
\begin{aligned}
\tau_1' &= \frac{b_1 + q_2b_2}{q_1 + q_2}, \\
\tau_2' &= \frac{b_1 - q_1b_2}{q_1 + q_2}
\end{aligned}
$$
를 만족하면($q_i = E + r_i\sin\tau_i$) $x(\tau(s))$의 도함수는 $b_1X_H + b_2X_F$이다. 이 방정식은
$$
\begin{aligned}
q_1\tau_1' + q_2\tau_2' &= b_1, \\
\tau_1' - \tau_2' &= b_2
\end{aligned}
$$
와 같다. 따라서
$$
\begin{aligned}
\Lambda_1(\tau) &= E(\tau_1 + \tau_2) \\
&\quad - r_1\cos\tau_1 - r_2\cos\tau_2, \\
\Lambda_2(\tau) &= \tau_1 - \tau_2
\end{aligned}
$$
로 두면 방정식은 $(\Lambda(\tau(s)))' = b$라는 말이다.

$\Lambda : \mathbb{R}^2 \to \mathbb{R}^2$은 전단사이다. $\tau_1 = \tau_2 + d$로 $\Lambda_2$의 값을 정하면 $\Lambda_1$의 $\tau_2$에 대한 도함수는 $q_1 + q_2 \ge 2E - r_1 - r_2 > 0$이어서, $\Lambda_1$은 모든 실수를 정확히 한 번씩 값으로 갖기 때문이다. $\Lambda$의 야코비 행렬식은 $-(q_1 + q_2) \ne 0$이므로 역함수도 매끄럽다. 그러므로 $\tau(s) = \Lambda^{-1}(\Lambda(\tau) + sb)$는 모든 실수에서 정의된 해이다. [[commuting-hamiltonian-flows|교환하는 해밀턴 흐름]]의 (5)의 (ii)에 의해 $s$에서의 값이 $g^{sb}(x(\tau))$인 곡선도 같은 점에서 출발한 $b_1H + b_2F$의 해밀턴 방정식의 해이므로
$$
g^b(x(\tau)) = x\bigl(\Lambda^{-1}(\Lambda(\tau) + b)\bigr)
$$
이다. 이것이 $x(\tau)$인 것은 정확히 어떤 $m \in \mathbb{Z}^2$에서
$$
\begin{aligned}
b &= \Lambda(\tau + 2\pi m) - \Lambda(\tau) \\
&= 2\pi\bigl(E(m_1 + m_2),\ m_1 - m_2\bigr) \\
&= 2\pi m_1(E, 1) + 2\pi m_2(E, -1)
\end{aligned}
$$
일 때이다. $(E, 1)$과 $(E, -1)$은 일차독립이므로 이것이 주장이다.

**3.** $c \in \mathcal{E}$를 고정하고 $y = (E, a)$에 대하여 $w_1(y) = 2\pi(E, 1)$, $w_2(y) = 2\pi(E, -1)$이라 하자. [[period-lattice-depends-smoothly|주기 격자의 매끄러운 의존]]을 $c$와 $v_i = w_i(c)$에 쓰고, 그 (5)로 $B \subseteq \mathcal{E}$가 되게 줄인다. $y \in B$이면 $M_y$는 연결이므로 $K_y = M_y$이고, $\hat v_1(y)$, $\hat v_2(y)$와 $w_1(y)$, $w_2(y)$는 같은 격자의 $\mathbb{Z}$-기저이다. 따라서 $\hat v_i(y)$를 $w_1(y)$, $w_2(y)$로 나타낸 계수는 정수이고 $y$에 연속으로 의존한다. $B$는 연결이므로 계수는 상수이고, $y = c$에서 보면 $\hat v_i = w_i$이다.

[[action-angle-coordinates|작용–각 좌표]]의 (1)에 의해 $M_c$를 품는 열린집합 위의 작용–각 좌표로서
$$
\begin{aligned}
\operatorname{grad} I_1(y) &= (E, 1), \\
\operatorname{grad} I_2(y) &= (E, -1)
\end{aligned}
$$
인 것이 있다. $\tfrac{1}{2}E^2 + a$와 $\tfrac{1}{2}E^2 - a$도 같은 그래디언트를 가지므로 작용은 이것과 상수만큼만 다르다. 작용에 상수를 더해도 조건 (a), (b), (c)는 그대로이므로 $I_1 = \tfrac{1}{2}H^2 + F$, $I_2 = \tfrac{1}{2}H^2 - F$로 고칠 수 있다.

두 식을 더하면 $H^2 = I_1 + I_2$이고 $H > 0$이므로
$$
\begin{aligned}
h(I) &= \sqrt{I_1 + I_2}, \\
\operatorname{grad} h(I) &= \frac{1}{2h(I)}(1, 1)
\end{aligned}
$$
이다. 작용–각 좌표의 (2)에 의해 에너지가 $E$인 원환면 위의 해는 두 각이 모두 빠르기 $1/(2E)$로 늘어난다. 시각 $t > 0$에 제자리로 돌아오는 것은 정확히 $t/(2E)$가 $2\pi$의 정수배일 때이므로, 가장 작은 주기는 $4\pi E$이다. $c$는 $\mathcal{E}$의 아무 점이어도 되므로 모든 $M_y$에서 성립한다.

$2\pi I_i = \pi r_i^2$은 $i$번째 원의 넓이이다.
:::

:::exercise[조밀한 궤도와 또 하나의 보존량]
$\Psi : \mathbb{R}^n \times D \to \mathcal{U}$는 $f$에 대한 [[action-angle-coordinates|작용–각 좌표]]이고, $H$는 매끄러우며 모든 $i$에서 $\{H, f_i\} = 0$이라 하자. $h$는 그 항목의 (2)의 것이다. 곧 $H(\Psi(\phi, I)) = h(I)$이다.

1. $I_0 \in D$이고 $\operatorname{grad} h(I_0)$의 성분들이 $\mathbb{Q}$ 위에서 일차독립이라 하자. $G : \mathcal{U} \to \mathbb{R}$가 연속이고 $x' = X_H(x)$의 $\mathcal{U}$ 안의 모든 해를 따라 일정하면, $G$는 원환면 $\Psi(\mathbb{R}^n \times \{I_0\})$에서 상수함수임을 보여라.
2. $D$의 모든 점에서 $\det \operatorname{Hess} h \ne 0$이라 하자. $G : \mathcal{U} \to \mathbb{R}$가 매끄러운 $x' = X_H(x)$의 제일적분이면, $G(\Psi(\phi, I)) = \gamma(I)$인 매끄러운 $\gamma : D \to \mathbb{R}$가 있음을 보여라. 이때 $\mathcal{U}$의 모든 점에서 $\operatorname{grad} G$가 $\operatorname{grad} f_1, \dots, \operatorname{grad} f_n$의 일차결합임을 보여라.
3. $\det \operatorname{Hess} h \ne 0$이라는 가정을 뺄 수 없음을 평면의 케플러 문제로 보여라.
:::

:::solution
**1.** $\Psi(\phi_0, I_0)$에서 출발한 해의 값은 $\Psi(\phi_0 + t\operatorname{grad} h(I_0), I_0)$이다. 작용–각 좌표의 (3)에 의해 $\Psi(\mathbb{R}^n \times \{I_0\})$은 $f$의 한 준위집합의 콤팩트인 연결 성분이고 모든 점이 정칙점이므로, [[conditionally-periodic-motion|조건부 주기 운동]]을 쓸 수 있다.

이 원환면의 진동수 벡터를 구한다. $y = \eta(I_0)$이라 하고, 작용–각 좌표의 (3)이 주는 $\mathbb{Z}$-기저 $v_i = 2\pi\operatorname{grad} I_i(y)$를 쓴다. 좌표 $(\phi, I)$에서 $f_k$는 $\eta_k(I)$이므로 작용–각 좌표의 (2)에 의해 $f_k$의 흐름은 $\phi$를 빠르기 $\operatorname{grad} \eta_k(I_0)$로 옮긴다. 따라서 $g^{v_i}$는 $\phi$를
$$
\begin{aligned}
&2\pi\sum_{k=1}^{n} \frac{\partial I_i}{\partial y_k}(y)\operatorname{grad} \eta_k(I_0) \\
&\quad = 2\pi e_i
\end{aligned}
$$
만큼 옮긴다. $I = \eta^{-1}$이기 때문이다. 그러므로 $x_0 = \Psi(\phi_0, I_0)$이면 $\Theta(\theta) = \Psi(\phi_0 + \theta, I_0)$이고, 이 기저에 관한 진동수 벡터는 $\operatorname{grad} h(I_0)$이다. 그 성분들이 $\mathbb{Q}$ 위에서 일차독립이므로 조건부 주기 운동의 (4)에 의해 해의 궤도는 이 원환면에서 조밀하다. $G$는 궤도 위에서 상수이고 연속이므로 원환면 전체에서 상수이다.

**2.** 먼저 성분들이 $\mathbb{Q}$ 위에서 일차독립인 벡터가 $\mathbb{R}^n$에서 조밀함을 보인다. $\ell_1 < \cdots < \ell_n$이 처음 $n$개의 소수이고 $u_i = \ln \ell_i$라 하자. 정수 $m_i$가 $m_1u_1 + \cdots + m_nu_n = 0$을 만족하면, 음수인 $m_i$의 항을 반대쪽으로 옮기고 [[laws-of-logarithm|로그의 성질]]으로 합쳐 두 자연수의 로그가 같다는 식을 얻는다. $\ln$은 단사이므로 두 자연수가 같고, 양쪽에 같은 소수가 나오지 않으므로 소인수분해가 하나뿐이라는 것에서 모든 $m_i = 0$이다([[fundamental-theorem-of-arithmetic|산술의 기본 정리]]의 (2)). 따라서 $u_1, \dots, u_n$은 $\mathbb{Q}$ 위에서 일차독립이고 모두 양수이다. $s_1, \dots, s_n$이 $0$이 아닌 유리수이면 $s_1u_1, \dots, s_nu_n$도 $\mathbb{Q}$ 위에서 일차독립이다. $0$이 아닌 유리수는 $\mathbb{R}$에서 조밀하므로 이런 벡터는 $\mathbb{R}^n$에서 조밀하다.

$O \subseteq D$가 공집합이 아닌 열린집합이라 하자. $\operatorname{grad} h$의 야코비 행렬은 $\operatorname{Hess} h$이고 가역이므로, [[inverse-function-theorem|다변수 역함수 정리]]의 (1)과 (3)에 의해 $\operatorname{grad} h$에 의한 $O$의 상은 공집합이 아닌 열린집합을 포함한다. 따라서 $\operatorname{grad} h(I)$의 성분들이 $\mathbb{Q}$ 위에서 일차독립인 $I$가 $O$에 있다. 곧 이런 $I$ 전체의 집합 $D'$은 $D$에서 조밀하다.

$\gamma(I) = G(\Psi(0, I))$로 둔다. $\gamma$는 매끄럽다. $\phi \in \mathbb{R}^n$을 고정하면 $I$에서의 값이 $G(\Psi(\phi, I)) - \gamma(I)$인 함수는 연속이고, 1에 의해 $D'$에서 $0$이다. $D'$은 조밀하므로 이 함수는 $D$에서 $0$이다.

$\Psi$는 심플렉틱 조건을 만족하므로 [[canonical-transformation|정준변환]]의 (1)의 (라)에 의해
$$
\begin{aligned}
\{G, f_i\} \circ \Psi &= \{G \circ \Psi, f_i \circ \Psi\} \\
&= \{\gamma(I), \eta_i(I)\} = 0
\end{aligned}
$$
이다. 마지막 괄호가 $0$인 것은 두 함수가 모두 $\phi$에 의존하지 않기 때문이다. $\Psi$는 전사이므로 $\mathcal{U}$에서 $\{G, f_i\} = 0$이다. $\mathcal{U}$의 모든 점은 $f$의 정칙점이므로(작용–각 좌표의 (3)) [[completely-integrable-system|완전 적분가능계]]의 (1)에 의해 $f_1, \dots, f_n, G$의 그래디언트는 일차종속이고, $\operatorname{grad} G$는 나머지의 일차결합이다.

**3.** [[action-integrals-and-examples|작용 적분과 예]]의 (4)의 좌표에서 $h(I) = -k^2/(2I_1^2)$이다. $h$는 $I_2$에 의존하지 않으므로 $\det \operatorname{Hess} h = 0$이다. 이 문제에는 $\{G, H\} = 0$이지만 $\{G, \ell\} \ne 0$인 $G$가 있다. 라플라스–룽게–렌츠 벡터의 첫 성분
$$
G = p_2\ell - \frac{k q_1}{\lVert q \rVert}
$$
이다. $\{p_2, H\} = -kq_2/\lVert q \rVert^3$이고 $\{\ell, H\} = 0$이며, $q_1/\lVert q \rVert$의 해를 따른 도함수는
$$
\begin{aligned}
&\frac{p_1\lVert q \rVert^2 - q_1(q_1p_1 + q_2p_2)}{\lVert q \rVert^3} \\
&\quad = -\frac{q_2\ell}{\lVert q \rVert^3}
\end{aligned}
$$
이므로 $\{G, H\} = -kq_2\ell/\lVert q \rVert^3 + kq_2\ell/\lVert q \rVert^3 = 0$이다.

한편 $\ell$의 흐름은 $q$와 $p$를 같은 각만큼 돌리고, $\ell$과 $\lVert q \rVert$는 그대로 둔다. 따라서 벡터 $(p_2\ell - kq_1/\lVert q \rVert,\ -p_1\ell - kq_2/\lVert q \rVert)$도 같은 각만큼 돌아간다. 이 벡터의 길이의 제곱은
$$
\begin{aligned}
&\ell^2\lVert p \rVert^2 - \frac{2k\ell(q_1p_2 - q_2p_1)}{\lVert q \rVert} + k^2 \\
&\quad = 2H\ell^2 + k^2
\end{aligned}
$$
이고, 그 항목의 (4)의 영역 $0 < |\lambda| < k/\sqrt{-2E}$에서는 양수이다. 그러므로 첫 성분 $G$는 어느 원환면 $M_y$에서도 상수가 아니다. 1의 결론과 2의 결론이 모두 성립하지 않는다. 이 원환면들에서는 모든 해가 주기해이고 궤도가 조밀하지 않다.
:::
