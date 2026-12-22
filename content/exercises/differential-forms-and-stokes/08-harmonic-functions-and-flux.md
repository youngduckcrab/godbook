---
written_by: Claude
status: reviewed
sources:
  - ref: guichard-calculus-online
    loc: "16.7 Surface Integrals, Exercise 16.7.12 — 전기장이 닫힌 겉면을 지나는 유량에서 안에 든 전하를 구한다. 문제 '세 겉면의 유량으로 찾는 세 점의 세기'는 겉면 셋의 유량에서 점마다의 세기를 구한다"
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Exercise 10.6.7 의 c), d) (p.133) — 평면에서 원점까지의 거리의 로그를 원점이 중심인 원에서 평균하고, 왜 그린 정리를 쓸 수 없는지 묻는다. 문제 '구면에서 잰 역수 거리의 평균'은 공간에서 거리의 역수를 쓰고, 구면의 중심이 거리를 재는 점과 달라도 된다"
added: 2026-12-22
---

:::exercise[계수 둘이 든 삼차식의 구면 평균]
$a$, $b$가 실수이고 $x \in \mathbb{R}^3$에서
$$
u(x) = x_1^3 + ax_1x_2^2 + bx_1x_3^2 + 3x_2x_3
$$
이라 하자. $M_{u,p}$는 [[mean-value-property-in-r3|ℝ³ 의 평균값 성질]]의 구면 평균이다.

1. $u$가 $\mathbb{R}^3$ 위의 조화함수가 되는 $a$, $b$를 모두 구하라.
2. $a = 1$, $b = -4$이고 $p = (1, 2, -1)$일 때 $\int_{s_{p,5}} u\,dA$를 구하라.
3. 아무 실수 $a$, $b$와 $p \in \mathbb{R}^3$, $\rho \ge 0$에서
   $$
   \begin{aligned}
   &M_{u,p}(\rho) \\
   &\quad = u(p) + \frac{3 + a + b}{3}\,p_1\rho^2
   \end{aligned}
   $$
   임을 보여라.
4. $a = b = 0$이고 $p_1 = 0$이면 모든 $\rho \ge 0$에서 $M_{u,p}(\rho) = u(p)$이지만 $u$는 조화함수가 아니다. 이것이 평균값 성질의 (4)와 어긋나지 않는 까닭을 말하라.
:::

:::solution
$u$는 다항식이므로 두 번 연속미분가능하고
$$
\begin{gathered}
\partial_1\partial_1u = 6x_1, \\
\partial_2\partial_2u = 2ax_1, \\
\partial_3\partial_3u = 2bx_1
\end{gathered}
$$
이므로 $\operatorname{lap} u(x) = 2(3 + a + b)x_1$이다.

**1.** $\operatorname{lap} u$가 모든 점에서 $0$인 것은 정확히 $3 + a + b = 0$일 때이다. $x_1 = 1$인 점을 보면 필요하고, 충분하다는 것은 분명하다. 답은 $b = -3 - a$인 모든 실수 $a$, $b$이다.

**2.** $a + b = -3$이므로 $u$는 조화함수이고
$$
u(p) = 1 + 4 - 4 - 6 = -5
$$
이다. ℝ³ 의 평균값 성질의 (3)에 의해
$$
\int_{s_{p,5}} u\,dA = 4\pi \cdot 25 \cdot (-5) = -500\pi
$$
이다.

**3.** $x_1$은 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (i)에 의해 조화함수이므로, 평균값 성질의 (3)에 의해 $\sigma > 0$이면 $\int_{C(p,\sigma)} x_1\,dx = \frac{4}{3}\pi\sigma^3p_1$이다. 평균값 성질의 (2)에 의해
$$
\begin{aligned}
M_{u,p}'(\sigma) &= \frac{2(3 + a + b)}{4\pi\sigma^2} \cdot \frac{4}{3}\pi\sigma^3p_1 \\
&= \frac{2(3 + a + b)}{3}\,p_1\sigma
\end{aligned}
$$
이고, $M_{u,p}'(0) = 0$이므로 이 식은 $\sigma = 0$에서도 맞다. 오른쪽은 $\frac{1}{3}(3 + a + b)p_1\sigma^2$의 도함수이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 $M_{u,p}(\rho) - \frac{1}{3}(3 + a + b)p_1\rho^2$은 상수이고, $\rho = 0$에서의 값은 $M_{u,p}(0) = u(p)$이다(평균값 성질의 (1)).

**4.** $a = b = 0$이면 $\operatorname{lap} u = 6x_1$이라 조화함수가 아니고, $p_1 = 0$이면 3의 둘째 항이 $0$이다. 평균값 성질의 (4)는 열린집합의 모든 점 $q$에서 작은 구면의 평균이 $u(q)$와 같을 것을 가정한다. 여기서는 $q_1 = 0$인 점에서만 같다. $q_1 \ne 0$이면 모든 $\rho > 0$에서 평균이 $u(q)$와 $q_1\rho^2$만큼 다르다. $q_1 = 0$인 점만으로 이루어진 집합은 공집합이 아닌 열린집합을 포함하지 않으므로, (4)를 더 작은 열린집합에 쓸 수도 없다.
:::

:::exercise[세 겉면의 유량으로 찾는 세 점의 세기]
$q_1 = (0, 0, 0)$, $q_2 = (3, 0, 0)$, $q_3 = (0, 0, 2)$이고 $\mu_1$, $\mu_2$, $\mu_3$은 모르는 실수이다. $F_q$를 [[flux-of-the-inverse-square-field|역제곱 벡터장의 유량]]의 벡터장이라 하고 $F = \mu_1F_{q_1} + \mu_2F_{q_2} + \mu_3F_{q_3}$이라 하자. $T$는 $(-1, -1, -1)$과 $(4, 1, 3)$이 정하는 닫힌 상자이다. $F$의 유량을 재었더니 구면 입방체 $s_{0,1}$에서 $8\pi$, 원환면 입방체 $w_{3,1}$에서 $-12\pi$, $\partial i_T$에서 $4\pi$였다.

1. $\mu_1$, $\mu_2$, $\mu_3$을 구하라.
2. $p = (1, 0, 0)$일 때 $s_{p,21/10}$ 위의 $F$의 유량을 구하라.
:::

:::solution
세 점이 저마다 겉면의 안쪽에 있는지 밖에 있는지 가려내고 역제곱 벡터장의 유량의 (4)를 쓴다. $F$의 유량은 $F_{q_i}$의 유량에 $\mu_i$를 곱해 더한 것이다([[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (1)의 (iii), [[chain-of-cubes|입방체 사슬]]의 (1)의 (ii)).

**1.** ($s_{0,1}$) 원점까지의 거리는 차례로 $0$, $3$, $2$이므로 $q_1$만 안쪽에 있고 나머지는 밖에 있다. (4)의 (i)에 의해 $4\pi\mu_1 = 8\pi$이고 $\mu_1 = 2$이다.

($w_{3,1}$) (4)의 (iii)의 $\tau$는 차례로
$$
\begin{gathered}
(0 - 3)^2 + 0 = 9, \\
(3 - 3)^2 + 0 = 0, \\
(0 - 3)^2 + 2^2 = 13
\end{gathered}
$$
이다. $\tau < 1$인 것은 $q_2$뿐이고 나머지는 $\tau > 1$이므로 $4\pi\mu_2 = -12\pi$, $\mu_2 = -3$이다.

($\partial i_T$) 세 점의 좌표는 모두 $-1 < x_1 < 4$, $-1 < x_2 < 1$, $-1 < x_3 < 3$을 만족하므로 세 점 모두 $\operatorname{Int} T$에 있다. (4)의 (ii)에 의해 $4\pi(\mu_1 + \mu_2 + \mu_3) = 4\pi$이고 $\mu_3 = 1 - 2 + 3 = 2$이다.

**2.** $p$까지의 거리는 차례로 $1$, $2$, $\sqrt{5}$이다. $\bigl(\frac{21}{10}\bigr)^2 = \frac{441}{100} < 5$이므로 $2 < \frac{21}{10} < \sqrt{5}$이고, $q_1$과 $q_2$는 안쪽에, $q_3$은 밖에 있다. 유량은 $4\pi(2 - 3) = -4\pi$이다.
:::

:::exercise[늘이는 비가 다른 두 조화함수의 곱]
$k$, $l$이 실수이고 $u, w : \mathbb{R}^3 \to \mathbb{R}$가 조화함수이며, 모든 $x \in \mathbb{R}^3$에서
$$
\begin{aligned}
\langle \operatorname{grad} u(x), x \rangle &= k\,u(x), \\
\langle \operatorname{grad} w(x), x \rangle &= l\,w(x)
\end{aligned}
$$
라 하자. $r > 0$이고 $s_{0,r}$은 중심이 원점인 구면 입방체이다.

1. $k \ne l$이면 $\int_{s_{0,r}} uw\,dA = 0$이고 $\int_{C(0,r)} uw = 0$임을 보여라.
2. $\int_{C(0,r)} \lVert \operatorname{grad} u \rVert^2 = \dfrac{k}{r}\int_{s_{0,r}} u^2\,dA$임을 보여라.
3. $\int_{s_{0,1}} x_1^2\,dA$와 $\int_{s_{0,1}} x_1^2x_2^2\,dA$를 2로 구하라. 1에서 $k \ne l$이라는 가정을 뺄 수 있는가?
:::

:::solution
**1.** $\operatorname{lap} u = 0$이므로 [[green-identities|그린의 첫째·둘째 항등식]]의 (1)에 $v = w$를 넣고 (5)의 (ii)를 $p = 0$으로 쓰면
$$
\begin{aligned}
&\int_{C(0,r)} \langle \operatorname{grad} w, \operatorname{grad} u \rangle \\
&\ = \int_{s_{0,r}} w(x)\,\langle \operatorname{grad} u(x), \\
&\qquad\qquad\quad r^{-1}x \rangle\,dA \\
&\ = \frac{k}{r}\int_{s_{0,r}} uw\,dA
\end{aligned}
$$
이다. $u$와 $w$를 바꾸면 왼쪽은 그대로이고 오른쪽은 $\frac{l}{r}\int_{s_{0,r}} uw\,dA$이다. 두 식을 빼면
$$
\frac{k - l}{r}\int_{s_{0,r}} uw\,dA = 0
$$
이고 $k \ne l$이므로 구면 위의 적분은 $0$이다.

이것은 모든 $\sigma > 0$에서 성립하므로 [[mean-value-property-in-r3|ℝ³ 의 평균값 성질]]의 (1)의 첫째 식에 의해 $0 < \sigma \le r$에서 $M_{uw,0}(\sigma) = 0$이다. 같은 (1)의 둘째 식에서 피적분함수 $\sigma^2M_{uw,0}(\sigma)$는 $[0, r]$에서 $0$이므로 공 위의 적분도 $0$이다.

**2.** 1의 첫 등식에서 $w = u$로 둔 것이다.

**3.** ($x_1^2$) $u(x) = x_1$은 조화함수이고 $\langle \operatorname{grad} u(x), x \rangle = x_1$이므로 $k = 1$이다. $\lVert \operatorname{grad} u \rVert^2 = 1$이므로 2에서 $r = 1$로 두면
$$
\int_{s_{0,1}} x_1^2\,dA = \operatorname{vol}(C(0, 1)) = \frac{4\pi}{3}
$$
이다([[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (3)).

($x_1^2x_2^2$) $u(x) = x_1x_2$는 $\operatorname{lap} u = 0$이고 $\langle \operatorname{grad} u(x), x \rangle = x_2x_1 + x_1x_2$이므로 $k = 2$이다. $\lVert \operatorname{grad} u \rVert^2 = x_1^2 + x_2^2$이다. $x_1^2 - x_2^2$과 $x_1^2 - x_3^2$은 원점에서 값이 $0$인 조화함수이므로 평균값 성질의 (3)에 의해 $C(0, 1)$ 위의 적분이 $0$이다. 따라서 $x_1^2$, $x_2^2$, $x_3^2$의 적분은 서로 같고, 그 합은
$$
\int_{C(0,1)} \lVert x \rVert^2\,dx = 4\pi\int_0^1 \rho^4\,d\rho = \frac{4\pi}{5}
$$
이므로 저마다 $\frac{4\pi}{15}$이다. 2에 의해
$$
\begin{aligned}
&\int_{s_{0,1}} x_1^2x_2^2\,dA \\
&\quad = \frac{1}{2}\int_{C(0,1)} (x_1^2 + x_2^2)\,dx \\
&\quad = \frac{1}{2} \cdot \frac{8\pi}{15} = \frac{4\pi}{15}
\end{aligned}
$$
이다.

가정은 뺄 수 없다. $u(x) = w(x) = x_1$이면 $k = l = 1$이고 $\int_{s_{0,1}} uw\,dA = \frac{4\pi}{3} \ne 0$이다.
:::

:::exercise[경계값이 같은 함수들의 그래디언트]
$c : T \to \mathbb{R}^n$이 $G$를 매개하는 입방체이고 $U$가 $G$를 포함하는 열린집합이며, $A$는 $\partial c$와 적분이 같고 상 $L$이 $U$에 포함되는 $(n - 1)$-입방체 사슬이라 하자. $u, w : U \to \mathbb{R}$는 두 번 연속미분가능하고, $G$의 모든 점에서 $\operatorname{lap} u = 0$, $L$의 모든 점에서 $w = u$이다.

1. $v = w - u$라 할 때
   $$
   \begin{aligned}
   &\int_G \lVert \operatorname{grad} w \rVert^2 \\
   &\quad = \int_G \lVert \operatorname{grad} u \rVert^2 \\
   &\qquad + \int_G \lVert \operatorname{grad} v \rVert^2
   \end{aligned}
   $$
   임을 보여라. 따라서 왼쪽은 $\int_G \lVert \operatorname{grad} u \rVert^2$ 이상이다.
2. $\int_G \lVert \operatorname{grad} w \rVert^2 = \int_G \lVert \operatorname{grad} u \rVert^2$이면 $G$의 모든 점에서 $w = u$임을 보여라.
3. $G = C(0, 1) \subseteq \mathbb{R}^3$, $u(x) = x_1$, $w(x) = \lVert x \rVert^2x_1$에서 두 적분을 구해 1의 부등식을 확인하라.
:::

:::solution
**1.** $\operatorname{grad} w = \operatorname{grad} u + \operatorname{grad} v$이므로
$$
\begin{aligned}
&\lVert \operatorname{grad} w \rVert^2 \\
&\quad = \lVert \operatorname{grad} u \rVert^2 \\
&\qquad + 2\langle \operatorname{grad} v, \operatorname{grad} u \rangle \\
&\qquad + \lVert \operatorname{grad} v \rVert^2
\end{aligned}
$$
이다. [[green-identities|그린의 첫째·둘째 항등식]]의 (1)과 (4)에 의해, $G$에서 $\operatorname{lap} u = 0$이므로
$$
\begin{aligned}
&\int_G \langle \operatorname{grad} v, \operatorname{grad} u \rangle \\
&\quad = \int_A v\,{\operatorname{fl}_{\operatorname{grad} u}}
\end{aligned}
$$
이다. $L$에서 $v = 0$이므로 오른쪽은 $0$이다([[chain-of-cubes|입방체 사슬]]의 (1)의 (iii)). $0$ 이상인 함수의 적분은 $0$ 이상이므로 부등식이 따라 나온다.

**2.** 1에 의해 $\int_G \lVert \operatorname{grad} v \rVert^2 = 0$이고, [[uniqueness-for-the-dirichlet-problem|경계값이 조화함수를 정한다]]의 (1)에 의해 $G$의 모든 점에서 $\operatorname{grad} v = 0$이다.

$G$에서 $\operatorname{lap} v = 0$임을 보이자. [[parametrized-region|입방체가 매개하는 영역]]의 (1)의 (ii)에 의해 $O = c(\operatorname{Int} T)$는 $G$에 포함되는 열린집합이고 $G = \overline{O}$이다. $O$에서 $v$의 편도함수가 모두 $0$이므로 $O$에서 $\operatorname{lap} v = 0$이다([[second-partial-derivatives|이계 편도함수]]의 (4)). $x \in G$에서 $\operatorname{lap} v(x) \ne 0$이면 $\operatorname{lap} v$가 연속이므로 $x$를 중심으로 하는 어떤 열린 공에서 $\operatorname{lap} v \ne 0$이다. $x \in \overline{O}$이므로 이 공은 $O$와 만나고, 이것은 모순이다.

따라서 $v$는 $G$에서 $\operatorname{lap} v = 0$이고 $L$에서 $0$이므로, 경계값이 조화함수를 정한다의 (2)에 의해 $G$에서 $v = 0$이다.

**3.** 그 항목의 (5)의 (i)에 의해 $L$을 단위구면으로 잡을 수 있고, 거기서 $\lVert x \rVert^2 = 1$이므로 $w = u$이다. $\lVert \operatorname{grad} u \rVert^2 = 1$이므로 $u$의 적분은 $\frac{4\pi}{3}$이다. $\operatorname{grad} w(x) = \lVert x \rVert^2e_1 + 2x_1x$이므로
$$
\begin{aligned}
&\lVert \operatorname{grad} w(x) \rVert^2 \\
&\quad = \lVert x \rVert^4 + 4x_1^2\lVert x \rVert^2 + 4x_1^2\lVert x \rVert^2 \\
&\quad = \lVert x \rVert^4 + 8x_1^2\lVert x \rVert^2
\end{aligned}
$$
이다. 3번 문제의 3에서 $\int_{s_{0,1}} x_1^2\,dA = \frac{4\pi}{3}$이므로, 반지름이 $\rho$인 구면에서 $8x_1^2\lVert x \rVert^2$의 구면 평균은 $\frac{8}{3}\rho^4$이다. [[mean-value-property-in-r3|ℝ³ 의 평균값 성질]]의 (1)에 의해
$$
\begin{aligned}
&\int_{C(0,1)} \lVert \operatorname{grad} w \rVert^2 \\
&\quad = 4\pi\int_0^1 \rho^2\Bigl(\rho^4 + \frac{8}{3}\rho^4\Bigr)\,d\rho \\
&\quad = 4\pi \cdot \frac{11}{3} \cdot \frac{1}{7} = \frac{44\pi}{21}
\end{aligned}
$$
이다. $\frac{4\pi}{3} = \frac{28\pi}{21} < \frac{44\pi}{21}$이다.
:::

:::exercise[라플라시안의 크기로 누르는 함숫값]
$p \in \mathbb{R}^3$, $r > 0$이고 $U$는 $C(p, r)$을 포함하는 $\mathbb{R}^3$의 열린집합이다.

1. $v : U \to \mathbb{R}$가 두 번 연속미분가능하고 $C(p, r)$의 모든 점에서 $\operatorname{lap} v \ge 0$이며 $\lVert x - p \rVert = r$인 모든 점에서 $v(x) \le 0$이면, $C(p, r)$의 모든 점에서 $v(x) \le 0$임을 보여라. 먼저 양수 $\varepsilon$에 대하여 $v_\varepsilon(x) = v(x) + \varepsilon(\lVert x - p \rVert^2 - r^2)$을 살펴라.
2. $u : U \to \mathbb{R}$가 두 번 연속미분가능하고 $\lVert x - p \rVert = r$인 모든 점에서 $u(x) = 0$이며, 실수 $\kappa$가 $C(p, r)$의 모든 점에서 $|\operatorname{lap} u| \le \kappa$를 만족하면, $C(p, r)$의 모든 점에서
   $$
   |u(x)| \le \frac{\kappa}{6}\bigl(r^2 - \lVert x - p \rVert^2\bigr)
   $$
   임을 보여라.
3. 2의 $\frac{1}{6}$을 더 작은 수로 바꿀 수 없음을 보여라.
:::

:::solution
**1.** $\varepsilon > 0$이라 하자. $\lVert x - p \rVert^2$의 라플라시안은 $6$이므로 $C(p, r)$에서 $\operatorname{lap} v_\varepsilon \ge 6\varepsilon$이고, 구면에서 $v_\varepsilon = v \le 0$이다. $C(p, r)$은 콤팩트이므로 연속함수 $v_\varepsilon$은 $C(p, r)$ 위의 최댓값을 어떤 점 $q$에서 갖는다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)).

$\lVert q - p \rVert < r$이라고 가정하자. $\rho = r - \lVert q - p \rVert > 0$으로 두면 삼각부등식에 의해 $C(q, \rho) \subseteq C(p, r)$이다. [[mean-value-property-in-r3|ℝ³ 의 평균값 성질]]의 (2)에 의해 $0 < \sigma \le \rho$에서
$$
\begin{aligned}
M_{v_\varepsilon,q}'(\sigma) &= \frac{1}{4\pi\sigma^2}\int_{C(q,\sigma)} \operatorname{lap} v_\varepsilon \\
&\ge \frac{6\varepsilon}{4\pi\sigma^2} \cdot \frac{4}{3}\pi\sigma^3 = 2\varepsilon\sigma
\end{aligned}
$$
이고, $\sigma = 0$에서는 양변이 $0$이다. $M_{v_\varepsilon,q}(\sigma) - \varepsilon\sigma^2$의 도함수가 $0$ 이상이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해
$$
M_{v_\varepsilon,q}(\rho) \ge v_\varepsilon(q) + \varepsilon\rho^2
$$
이다. 그런데 $C(q, \rho)$에서 $v_\varepsilon \le v_\varepsilon(q)$이고 $\int_E \cos t_2\,dt = 4\pi$이므로([[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (2)) $M_{v_\varepsilon,q}(\rho) \le v_\varepsilon(q)$이고, 이것은 모순이다.

따라서 $\lVert q - p \rVert = r$이고 $C(p, r)$에서 $v_\varepsilon \le v_\varepsilon(q) \le 0$이다. 곧 $C(p, r)$의 모든 점 $x$에서
$$
\begin{aligned}
v(x) &\le \varepsilon(r^2 - \lVert x - p \rVert^2) \\
&\le \varepsilon r^2
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수여도 되므로 $v(x) \le 0$이다.

**2.** $g(x) = \frac{\kappa}{6}(r^2 - \lVert x - p \rVert^2)$이라 하면 $\operatorname{lap} g = -\kappa$이고 구면에서 $g = 0$이다. $v = u - g$와 $v = -u - g$는 구면에서 $0$이고, $C(p, r)$에서 라플라시안이 차례로 $\operatorname{lap} u + \kappa \ge 0$, $-\operatorname{lap} u + \kappa \ge 0$이다. 1에 의해 $C(p, r)$에서 $u \le g$이고 $-u \le g$이다.

**3.** $\kappa = 6$이고 $u(x) = r^2 - \lVert x - p \rVert^2$이라 하자. $u$는 구면에서 $0$이고 $\operatorname{lap} u = -6$이므로 2의 가정을 만족한다. $u(p) = r^2$이다. $\frac{1}{6}$ 대신 $\gamma$를 쓴 부등식이 성립하면 $p$에서 $r^2 \le 6\gamma r^2$이므로 $\gamma \ge \frac{1}{6}$이다.
:::

:::exercise[구면에서 잰 역수 거리의 평균]
$p, q \in \mathbb{R}^3$이고 $d = \lVert p - q \rVert$, $r > 0$, $r \ne d$라 하자. $x \ne q$에서 $u(x) = \lVert x - q \rVert^{-1}$이고, $\rho > 0$, $\rho \ne d$에서
$$
N(\rho) = \frac{1}{4\pi\rho^2}\int_{s_{p,\rho}} u\,dA
$$
로 쓴다.

1. $r < d$이면 $N(r) = \dfrac{1}{d}$임을 보여라.
2. $d < r < R$이면 $N(r) - \dfrac{1}{r} = N(R) - \dfrac{1}{R}$임을 보여라. $v(x) = \lVert x - p \rVert^{-1}$로 두고 $\{x : r \le \lVert x - p \rVert \le R\}$에서 그린의 둘째 항등식을 써라.
3. $d < r$이면 $N(r) = \dfrac{1}{r}$임을 보여라.
4. $x \ne (1, 0, 0)$, $x \ne (0, 3, 4)$에서
   $$
   \begin{aligned}
   f(x) &= 3\lVert x - (1, 0, 0) \rVert^{-1} \\
   &\quad - 5\lVert x - (0, 3, 4) \rVert^{-1}
   \end{aligned}
   $$
   이라 하자. 중심이 원점이고 반지름이 $2$인 구면에서 $f$의 평균을 구하라.
:::

:::solution
[[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)와, $\psi(y) = y - q$로 둔 (3)의 (ii)에 의해 $u$는 $\mathbb{R}^3 - \{q\}$ 위의 조화함수이고 $\operatorname{grad} u = -F_q$이다. 여기서 $F_q$는 [[flux-of-the-inverse-square-field|역제곱 벡터장의 유량]]의 벡터장이다. 같은 까닭으로 $v$는 $\mathbb{R}^3 - \{p\}$ 위의 조화함수이고 $\operatorname{grad} v(x) = -\lVert x - p \rVert^{-3}(x - p)$이다.

**1.** $r < d$이면 $C(p, r) \subseteq \mathbb{R}^3 - \{q\}$이다. [[mean-value-property-in-r3|ℝ³ 의 평균값 성질]]의 (3)에 의해 $N(r) = u(p) = \frac{1}{d}$이다.

**2.** $K = \{x : r \le \lVert x - p \rVert \le R\}$라 하자. $d < r$이므로 $p$와 $q$는 $K$에 들지 않고, $K$는 열린집합 $\mathbb{R}^3 - \{p, q\}$에 포함된다. [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)의 (iii)에 의해 $K$를 매개하는 입방체가 있고 그 경계와 $s_{p,R} - s_{p,r}$의 적분이 같다. $\rho = r$, $\rho = R$에서
$$
\begin{aligned}
J(\rho) &= \int_{s_{p,\rho}} \bigl(v\,{\operatorname{fl}_{\operatorname{grad} u}} \\
&\qquad\qquad - u\,{\operatorname{fl}_{\operatorname{grad} v}}\bigr)
\end{aligned}
$$
로 쓰면, [[green-identities|그린의 첫째·둘째 항등식]]의 (2)와 (4)에 의해 $J(R) - J(r) = 0$이다.

$J(\rho)$를 계산하자. $s_{p,\rho}$의 상에서 $v = \frac{1}{\rho}$이고 $\lVert q - p \rVert = d < \rho$이므로, [[chain-of-cubes|입방체 사슬]]의 (1)의 (ii), (iii)과 역제곱 벡터장의 유량의 (4)의 (i)에 의해
$$
\begin{aligned}
\int_{s_{p,\rho}} v\,{\operatorname{fl}_{\operatorname{grad} u}} &= -\frac{1}{\rho}\int_{s_{p,\rho}} {\operatorname{fl}_{F_q}} \\
&= -\frac{4\pi}{\rho}
\end{aligned}
$$
이다. 또 $s_{p,\rho}$의 상에서
$$
\begin{aligned}
&\langle u(x)\operatorname{grad} v(x), \\
&\qquad \rho^{-1}(x - p) \rangle = -\rho^{-2}u(x)
\end{aligned}
$$
이므로 발산 정리 항목의 (3)의 (i)에 의해
$$
\begin{aligned}
\int_{s_{p,\rho}} u\,{\operatorname{fl}_{\operatorname{grad} v}} &= -\rho^{-2}\int_{s_{p,\rho}} u\,dA \\
&= -4\pi N(\rho)
\end{aligned}
$$
이다. 따라서 $J(\rho) = 4\pi\bigl(N(\rho) - \frac{1}{\rho}\bigr)$이고, $J(r) = J(R)$이 구하는 등식이다.

**3.** $R > r$이고 $R \ge 2d$라 하자. $\lVert x - p \rVert = R$이면 삼각부등식에 의해 $\bigl|\lVert x - q \rVert - R\bigr| \le d$이고 $\lVert x - q \rVert \ge R - d \ge \frac{1}{2}R$이므로
$$
\begin{aligned}
\Bigl|u(x) - \frac{1}{R}\Bigr| &= \frac{\bigl|R - \lVert x - q \rVert\bigr|}{R\,\lVert x - q \rVert} \\
&\le \frac{2d}{R^2}
\end{aligned}
$$
이다. [[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 (3)의 (ii)에 의해 $\bigl|N(R) - \frac{1}{R}\bigr| \le \frac{2d}{R^2}$이고, 2에 의해
$$
\Bigl|N(r) - \frac{1}{r}\Bigr| \le \frac{2d}{R^2}
$$
이다. $R$은 얼마든지 크게 잡을 수 있으므로 왼쪽은 $0$이다.

**4.** 원점에서 두 점까지의 거리는 $1$과 $5$이다. $1 < 2$이므로 첫째 항의 평균은 3에 의해 $3 \cdot \frac{1}{2}$이고, $5 > 2$이므로 둘째 항의 평균은 1에 의해 $-5 \cdot \frac{1}{5}$이다. 답은 $\frac{3}{2} - 1 = \frac{1}{2}$이다.
:::

:::exercise[경계에서 일차식인 사상]
$T \subseteq \mathbb{R}^n$은 비퇴화 닫힌 상자, $A$는 $n \times n$ 행렬, $b \in \mathbb{R}^n$이고, $f : T \to \mathbb{R}^n$은 두 번 연속미분가능한 $n$-입방체로서 $\partial T$의 모든 점에서 $f(t) = At + b$이다.

1. $\int_T \det\,[Df(t)]\,dt = \det A \cdot \operatorname{vol}(T)$임을 보여라.
2. $\det A \ne 0$이면 $f(T)$는 부피가 $0$인 집합이 아님을 보여라.
3. $T$가 모든 좌표가 $-1$과 $1$ 사이인 점의 집합이라 하자. 두 번 연속미분가능한 $n$-입방체 $g : T \to \mathbb{R}^n$으로서 $\partial T$의 모든 점에서 $g(t) = -t$이고 $g(T) \subseteq \partial T$인 것은 없음을 보여라.
4. 2에서 $\det A \ne 0$이라는 가정을 빼면 결론이 성립하지 않을 수 있음을 한 예로 보여라.
:::

:::solution
**1.** $h(t) = At + b$로 정한 $h : T \to \mathbb{R}^n$은 두 번 연속미분가능한 $n$-입방체이고 $T$의 모든 점에서 $[Dh(t)] = A$이다([[cube-in-rn|k-입방체]]의 (5)). $\partial T$에서 $f = h$이므로 [[no-smooth-retraction-of-a-box|스토크스 정리로 보는 상자의 수축사상]]의 (1)에 의해
$$
\begin{aligned}
&\int_T \det\,[Df(t)]\,dt \\
&\quad = \int_T \det A\,dt = \det A \cdot \operatorname{vol}(T)
\end{aligned}
$$
이다.

**2.** 1에 의해 $\int_T \det\,[Df(t)]\,dt \ne 0$이다. $\operatorname{Int} T$의 모든 점에서 $\det\,[Df(t)] = 0$이라고 가정하자. $T$의 가운데 점을 $z$라 하면 $t \in T$이고 $0 < s \le 1$일 때 $(1 - s)t + sz \in \operatorname{Int} T$이므로([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (5)), 연속함수 $\det\,[Df(t)]$는 $T$의 모든 점에서 $0$이고 적분이 $0$이 되어 모순이다. 따라서 $\det\,[Df(t_0)] \ne 0$인 $t_0 \in \operatorname{Int} T$가 있다. $f$를 $\operatorname{Int} T$로 제한한 것에 [[inverse-function-theorem|다변수 역함수 정리]]의 (1)을 쓰면 $f(T)$는 공집합이 아닌 열린집합을 포함한다. [[set-of-content-zero|부피가 0 인 집합]]의 (5)에 의해 부피가 $0$인 집합의 내부는 공집합이므로 $f(T)$는 부피가 $0$이 아니다.

**3.** 그런 $g$가 있다고 하자. $A = -I_n$, $b = 0$으로 두면 $\det A = (-1)^n \ne 0$이므로 2에 의해 $g(T)$는 부피가 $0$이 아니다. 그러나 $T$는 조르당 가측이므로 $\partial T$는 부피가 $0$이고([[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4), (5)), 그 부분집합 $g(T)$도 그렇다(부피가 0 인 집합의 (1)의 (i)). 이것은 모순이다.

**4.** $A$가 영행렬이고 $f$가 값이 늘 $b$인 상수 입방체이면 $\partial T$에서 $f(t) = At + b$이다. $f(T) = \{b\}$는 점 하나로 이루어진 집합이므로 부피가 $0$이다(부피가 0 인 집합의 (1)의 (iii)).
:::

:::exercise[조화함수와 역제곱 벡터장에 관한 틀린 주장 셋]
다음 주장은 모두 틀렸다. 저마다 반례를 하나씩 들어라.

1. $u$, $w$가 $\mathbb{R}^3$ 위의 조화함수이고 $uw$도 조화함수이면 $u$와 $w$ 가운데 하나는 상수이다.
2. $u$가 $\mathbb{R}^3 - \{0\}$ 위의 조화함수이고 모든 $r > 0$에서 $\int_{s_{0,r}} {\operatorname{fl}_{\operatorname{grad} u}} = 0$이면, $\mathbb{R}^3 - \{0\}$에서 $u$와 같은 $\mathbb{R}^3$ 위의 조화함수가 있다.
3. $F$가 $\mathbb{R}^3 - \{0\}$ 위의 연속미분가능한 벡터장이고 $\operatorname{div} F = 0$이며 모든 $r > 0$에서 $\int_{s_{0,r}} {\operatorname{fl}_F} = 4\pi$이면, $F(x) = \lVert x \rVert^{-3}x$이다.
:::

:::solution
**1.** $u(x) = x_1$, $w(x) = x_2$라 하자. 둘 다 상수가 아닌 조화함수이고, $uw = x_1x_2$는 이계 편도함수 $\partial_i\partial_i(uw)$가 모두 $0$이므로 조화함수이다. 두 그래디언트 $e_1$, $e_2$의 내적이 $0$이라는 것이 까닭이다.

**2.** $g(x) = \lVert x \rVert^{-3}$이고 $u(x) = x_1g(x)$라 하자. $\rho = \lVert x \rVert$로 쓰면 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 $g$는 두 번 연속미분가능하고
$$
\begin{aligned}
\operatorname{grad} g(x) &= -3\rho^{-5}x, \\
\operatorname{lap} g(x) &= 12\rho^{-5} - 6\rho^{-5} \\
&= 6\rho^{-5}
\end{aligned}
$$
이다. $\partial_1\partial_1(x_1g) = 2\partial_1g + x_1\partial_1\partial_1g$이고 $i \ne 1$이면 $\partial_i\partial_i(x_1g) = x_1\partial_i\partial_ig$이므로
$$
\begin{aligned}
\operatorname{lap} u(x) &= 2\,\partial_1g(x) + x_1\operatorname{lap} g(x) \\
&= -6\rho^{-5}x_1 + 6\rho^{-5}x_1 = 0
\end{aligned}
$$
이고 $u$는 조화함수이다. 또 $\operatorname{grad} u(x) = \rho^{-3}e_1 - 3\rho^{-5}x_1x$이므로 $\lVert x \rVert = r$인 점에서
$$
\begin{aligned}
&\langle \operatorname{grad} u(x), r^{-1}x \rangle \\
&\quad = r^{-4}x_1 - 3r^{-4}x_1 \\
&\quad = -2r^{-4}x_1
\end{aligned}
$$
이다. [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)의 (i)에 의해 유량은 $-2r^{-4}\int_{s_{0,r}} x_1\,dA$이고, 조화함수 $x_1$의 원점에서의 값이 $0$이므로 [[mean-value-property-in-r3|ℝ³ 의 평균값 성질]]의 (3)에 의해 $0$이다.

그러나 $t > 0$에서 $u(te_1) = t^{-2}$은 $t$가 작아질 때 얼마든지 커진다. $\mathbb{R}^3$ 위의 조화함수는 원점에서 연속이라 원점 가까이에서 유계이므로 $u$와 같을 수 없다.

**3.** $F(x) = \lVert x \rVert^{-3}x + e_1$이라 하자. [[flux-of-the-inverse-square-field|역제곱 벡터장의 유량]]의 (4)의 (i)에 의해 첫 항의 유량은 $4\pi$이다. 첫 항은 조화함수 $\lVert x \rVert^{-1}$의 그래디언트에 $-1$을 곱한 것이므로 발산이 $0$이다. 상수 벡터장 $e_1$은 발산이 $0$이고, 상자, 공, 원기둥, 원환면의 발산 정리의 (3)의 (ii)에 의해 $s_{0,r}$ 위의 유량도 $0$이다. 따라서 $F$는 가정을 모두 만족하지만 $\lVert x \rVert^{-3}x$가 아니다.
:::
