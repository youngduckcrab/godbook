---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[언덕 옆에 놓은 파동묶음]
$V(x) = e^{-x^2}$이고 $a > 0$이며 $u_0 = J\bigl(\pi^{-1/4}e^{-(x-a)^2/2}\bigr) \in \mathbf{L}^2(\mathbb{R}; \mathbb{C})$이라 하자. $A = -\frac12\operatorname{lap} + V$, $u(t) = e^{-itA}u_0$이고, 평균 위치 $\overline{x}(t)$와 평균 운동량 $\overline{p}(t)$는 [[ehrenfest-theorem|에렌페스트 정리]]의 것이다.

1. $\overline{p}'(0)$을 구하고, 위치 $a$에 놓인 고전 입자가 받는 힘 $-V'(a)$와 견주어라. 두 값은 $a$가 얼마일 때 같은가? $a = 1$과 $a = 3$에서 두 값을 구하라.
2. 모든 $t$에서 $\overline{x}(-t) = \overline{x}(t)$이고 $\overline{p}(-t) = -\overline{p}(t)$임을 보여라.
3. $u_0$ 대신 $z_0 = c\,J\bigl(e^{-(x-a)^2/2} - e^{-(x+a)^2/2}\bigr)$에서 출발한다. $c > 0$은 $\lVert z_0 \rVert = 1$이 되게 잡는다. 모든 $t$에서 평균 위치가 $0$임을 보여라.
:::

:::solution
$V$와 $V'$은 연속이고 유계이며, $u_0$과 $z_0$은 급감소함수가 주는 원소이므로 $\mathbf{H}^2$에 들고 $x$를 곱한 것도 $\mathbf{L}^2$에 있다. 따라서 에렌페스트 정리의 가정이 성립한다.

**1.** 에렌페스트 정리의 (2)에 의해
$$
\begin{aligned}
&\overline{p}'(0) = -\langle V'u_0, u_0 \rangle \\
&\quad = \frac{1}{\sqrt\pi}\int_{\mathbb{R}}2x\,e^{-x^2}e^{-(x-a)^2}\,dx
\end{aligned}
$$
이다. $x^2 + (x - a)^2 = 2\bigl(x - \frac a2\bigr)^2 + \frac{a^2}{2}$이고, $x = \frac a2 + y$로 두면 $y$의 홀함수 부분은 없어지므로
$$
\begin{aligned}
\overline{p}'(0) &= \frac{1}{\sqrt\pi}\,a\,e^{-a^2/2}\sqrt{\frac\pi2} \\
&= \frac{a}{\sqrt2}\,e^{-a^2/2}
\end{aligned}
$$
이다([[gaussian-integral|가우스 적분]]의 (5)). 고전 입자가 받는 힘은 $-V'(a) = 2a\,e^{-a^2}$이다. 비는
$$
\frac{\overline{p}'(0)}{-V'(a)} = \frac{1}{2\sqrt2}\,e^{a^2/2}
$$
이므로 둘이 같은 것은 $a^2 = 3\ln2$, 곧 $a = 1.4420\ldots$일 때이다. 이보다 가까우면 파동묶음이 받는 힘이 더 작고, 멀면 더 크다.

| $a$ | $\overline{p}'(0)$ | $-V'(a)$ |
|---|---|---|
| $1$ | $0.4289$ | $0.7358$ |
| $3$ | $0.02357$ | $0.00074$ |

$a = 3$에서는 입자가 있을 자리의 힘은 거의 없지만, 언덕 쪽으로 뻗은 파동의 꼬리가 힘을 받아 평균이 서른 배 넘게 크다.

**2.** $w(t) = \overline{u(-t)}$로 두고 $w(t) = u(t)$임을 보이자. $w$는 연속이고, $u_0$이 실수인 원소이므로 $w(0) = u_0$이다. $v \in \mathbf{H}^2$이면 $\overline{v} \in \mathbf{H}^2$이고, $V$가 실수값이므로 $A\overline{v} = \overline{Av}$이다. [[unitary-group-of-a-self-adjoint-operator|자기수반작용소의 유니터리 군]]의 (5)의 (i)을 $u$와 $\overline{v}$에 쓰고 $\langle w(t), v \rangle = \overline{\langle u(-t), \overline{v} \rangle}$를 미분하면
$$
\begin{aligned}
&i\frac{d}{dt}\langle w(t), v \rangle \\
&\quad = -i\,\overline{(-i)\langle u(-t), A\overline{v} \rangle} \\
&\quad = \overline{\langle u(-t), \overline{Av} \rangle} \\
&\quad = \langle w(t), Av \rangle
\end{aligned}
$$
이다. 같은 (i)에 의해 $w(t) = e^{-itA}u_0 = u(t)$이다.

$x$는 실수값이고 $\langle xu(t), u(t) \rangle$는 실수이므로
$$
\begin{aligned}
\overline{x}(t) &= \langle xw(t), w(t) \rangle \\
&= \overline{\langle xu(-t), u(-t) \rangle} \\
&= \overline{x}(-t)
\end{aligned}
$$
이다. 양쪽을 미분하고 $\overline{x}' = \overline{p}$를 쓰면 $\overline{p}(t) = -\overline{p}(-t)$이다.

**3.** $Rf(x) = f(-x)$가 정하는 유니터리 사상을 $R$로 쓴다. $V$가 짝함수이므로 $R$은 $\mathbf{H}^2$을 자신으로 보내고 거기서 $AR = RA$이다. 자기수반작용소의 유니터리 군의 (3)에 의해 $R$은 모든 $e^{-itA}$와 교환하고, $Rz_0 = -z_0$이므로 $z(t) = e^{-itA}z_0$도 모든 $t$에서 $Rz(t) = -z(t)$이다. $R(xz(t)) = -xRz(t)$이고 $R$은 내적을 보존하므로
$$
\begin{aligned}
&\langle xz(t), z(t) \rangle = \langle R(xz(t)), Rz(t) \rangle \\
&\quad = -\langle xRz(t), Rz(t) \rangle \\
&\quad = -\langle xz(t), z(t) \rangle
\end{aligned}
$$
이다. 그러므로 평균 위치는 $0$이다. 두 봉우리는 언덕의 양쪽에서 밀려나지만 평균은 그것을 보지 못한다.
:::

:::exercise[당기거나 미는 벽]
$\Omega = (0, 1)$, $H = \mathbf{L}^2(\Omega; \mathbb{C})$이고 $\gamma$는 실수이다. $u \in \mathbf{H}^1(\Omega; \mathbb{C})$가 주는 $[0, 1]$의 연속함수를 $f_u$라 하고
$$
\begin{gathered}
X = \{u \in \mathbf{H}^1(\Omega; \mathbb{C}) : f_u(0) = 0\}, \\
a(v, u) = \tfrac12\langle \mathsf{D}v, \mathsf{D}u \rangle + \tfrac\gamma2f_v(1)\overline{f_u(1)}
\end{gathered}
$$
로 둔다.

1. $a$가 [[operators-from-semibounded-forms|아래로 유계인 형식이 정하는 작용소]]의 가정을 $c_0 = \gamma^2 + \frac14$, $c_1 = \frac14$로 만족함을 보이고, 이 형식이 정하는 작용소 $A$의 정의역과 값을 구하라. 오른쪽 끝에서 어떤 경계 조건이 나오는가?
2. $\min\operatorname{Sp}(A) \ge 0$인 것은 정확히 $\gamma \ge -1$일 때임을 보여라. $\gamma = -1$일 때 처음 상태 $\sqrt3\,x$는 어떻게 움직이는가?
3. $\gamma = 0$일 때 고윳값과 고유벡터의 정규직교 기저를 구하라. 가장 낮은 두 고유벡터 $\varphi_1$, $\varphi_2$에서 만든 $\frac{1}{\sqrt2}(\varphi_1 + \varphi_2)$에서 출발할 때, 오른쪽 벽에서의 밀도 $|u(1, t)|^2$을 구하라.
:::

:::solution
**1.** [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)를 실수부와 허수부에 쓰면 $u$를 $f_u(0)$, $f_u(1)$로 보내는 사상은 $\mathbf{H}^1$에서 유계이다. 따라서 $X$는 닫힌 부분공간이므로 힐베르트 공간이고 $a$는 유계이다. $a(v, u) = \overline{a(u, v)}$는 식에서 보이고, $X$는 $C_c^\infty(\Omega; \mathbb{C})$가 주는 원소를 품으므로 $H$에서 조밀하다.

$u \in X$라 하자. 같은 항목의 (4)를 실수부와 허수부에 쓰고 $f_u(0) = 0$을 넣으면
$$
\begin{aligned}
|f_u(1)|^2 &= 2\operatorname{Re}\langle \mathsf{D}u, u \rangle \\
&\le 2\lVert u \rVert\,\lVert \mathsf{D}u \rVert
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\tfrac{|\gamma|}{2}|f_u(1)|^2 \le |\gamma|\,\lVert u \rVert\,\lVert \mathsf{D}u \rVert \\
&\quad \le \tfrac14\lVert \mathsf{D}u \rVert^2 + \gamma^2\lVert u \rVert^2
\end{aligned}
$$
이고 $a(u, u) + (\gamma^2 + \frac14)\lVert u \rVert^2 \ge \frac14\lVert \mathsf{D}u \rVert^2 + \frac14\lVert u \rVert^2$이다.

**정의역.** $u \in D(A)$이고 $Au = h$라 하자. $v = J_\Omega\varphi$($\varphi \in C_c^\infty(\Omega; \mathbb{C})$)에서 $\frac12\langle \mathsf{D}v, \mathsf{D}u \rangle = \langle v, h \rangle$이므로 $\mathsf{D}u$의 약한 도함수는 $-2h$이다. 곧 $\mathsf{D}u \in \mathbf{H}^1$이고 $h = -\frac12\mathsf{D}\mathsf{D}u$이며, 구간 위의 소볼레프 공간의 (5)에 의해 $f_u$는 $[0, 1]$에서 연속미분가능하고 $\mathsf{D}u$가 주는 연속함수는 $f_u'$이다. 일반적인 $v \in X$에서 부분적분하면
$$
\begin{aligned}
&a(v, u) - \langle v, h \rangle \\
&\quad = \tfrac12f_v(1)\,\overline{\bigl(f_u'(1) + \gamma f_u(1)\bigr)}
\end{aligned}
$$
이다. $f_v(1) = 1$인 $v \in X$가 있으므로(예를 들어 $f_v(x) = x$) 괄호 안은 $0$이다. 거꾸로 $u, \mathsf{D}u \in \mathbf{H}^1$이고
$$
f_u(0) = 0, \quad f_u'(1) = -\gamma f_u(1)
$$
이면 위의 계산에 의해 $u \in D(A)$이고 $Au = -\frac12\mathsf{D}\mathsf{D}u$이다. 이것이 정의역이다. 오른쪽 끝의 조건은 $X$에 적지 않았는데도 형식에서 나온다.

**2.** 아래로 유계인 형식이 정하는 작용소의 (4)에 의해 $\min\operatorname{Sp}(A)$는 $a(u, u)/\lVert u \rVert^2$의 하한이다. $f_u(0) = 0$이므로 구간 위의 소볼레프 공간의 (2)에서 $|f_u(1)| \le \lVert \mathsf{D}u \rVert$이다. $\gamma \ge -1$이면
$$
\begin{aligned}
a(u, u) &\ge \tfrac12\lVert \mathsf{D}u \rVert^2 - \tfrac12|f_u(1)|^2 \\
&\ge 0
\end{aligned}
$$
이다. $\gamma < -1$이면 $f_u(x) = x$에서 $a(u, u) = \frac12(1 + \gamma) < 0$이다.

$\gamma = -1$이면 $f(x) = \sqrt3\,x$는 $f(0) = 0$, $f'(1) = \sqrt3 = f(1)$을 만족하므로 $D(A)$에 들고 $Af = 0$이다. $\int_0^13x^2dx = 1$이므로 노름은 $1$이고, [[unitary-group-of-a-self-adjoint-operator|자기수반작용소의 유니터리 군]]의 (6)에 의해 $e^{-itA}f = f$이다. 위상조차 돌지 않고 그대로 있다. 벽이 당기는 몫이 운동 에너지를 꼭 지운다.

**3.** $\gamma = 0$이면 오른쪽 조건은 $f'(1) = 0$이다. $k = 1, 2, \dots$에 대하여
$$
\begin{gathered}
\varphi_k(x) = \sqrt2\,\sin\bigl((k - \tfrac12)\pi x\bigr), \\
E_k = \frac{(2k - 1)^2\pi^2}{8}
\end{gathered}
$$
은 두 조건을 만족하고 $A\varphi_k = E_k\varphi_k$이며 노름은 $1$이다. 고윳값이 서로 다르므로 직교한다. 이것이 기저임을 보이자. $w \in H$가 모든 $\varphi_k$와 직교한다고 하고, $w$를 $x = 1$에 대하여 대칭으로 $(0, 2)$에 늘인 것을 $\tilde w$라 하자. $\sin\frac{m\pi x}{2}$는 $m = 2k - 1$이면 $x = 1$에 대하여 대칭이어서 $\tilde w$와의 내적이 $\sqrt2\,\langle w, \varphi_k \rangle = 0$이고, $m$이 짝수이면 $x = 1$에 대하여 반대칭이어서 내적이 $0$이다. [[particle-in-a-box|상자 안의 입자]]의 (1)에 의해 이 사인들은 $(0, 2)$에서 완전하므로 $\tilde w = 0$이고 $w = 0$이다. 따라서 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]의 (1)에 의해 기저이다. [[unbounded-self-adjoint-operators|유계가 아닌 자기수반작용소]]의 (10)에 의해 스펙트럼은 $\{E_k\}$이다.

$\varphi_1(1) = \sqrt2$, $\varphi_2(1) = -\sqrt2$이고 $E_2 - E_1 = \pi^2$이므로
$$
\begin{aligned}
&|u(1, t)|^2 \\
&\quad = \tfrac12\bigl|\sqrt2e^{-iE_1t} - \sqrt2e^{-iE_2t}\bigr|^2 \\
&\quad = 2 - 2\cos(\pi^2t)
\end{aligned}
$$
이다. 처음에는 오른쪽 벽에 아무것도 없고, $t = \frac1\pi$에 가장 큰 값 $4$가 되며, 주기 $\frac2\pi$로 되풀이한다.
:::

:::exercise[퍼텐셜마다 알맞은 정리]
$\mathbb{R}^3$에서 $r = \lVert x \rVert$이고 $c > 0$은 실수, $F \in \mathbb{R}^3$은 $0$이 아니다. 다음 퍼텐셜마다 이 단원까지의 정리 가운데 무엇으로 해를 얻는지 고르고, 그 정리의 가정을 확인하라. 얻은 해의 에너지가 아래로 유계인지도 말하라.

- (가) $-\dfrac1r + \dfrac{3}{r^{5/4}}$
- (나) $r^4 - 5r^2$
- (다) $-\dfrac{c}{r^{7/4}}$
- (라) $\dfrac{\cos t}{1 + r^2}$
- (마) $-\langle F, x \rangle$

(다)에는 [[schrodinger-operators-with-singular-potentials|특이점이 있는 퍼텐셜의 슈뢰딩거 방정식]]의 (1)을 쓸 수 없음도 보여라.
:::

:::solution
**(가)** 지수 $1$과 $\frac54$가 모두 $\frac32$보다 작으므로 특이점이 있는 퍼텐셜의 슈뢰딩거 방정식의 (2)에 의해 (1)의 (ii)의 가정이 성립하고 퍼텐셜은 무한소로 유계이다. (1)의 (i)에 의해 $-\frac12\operatorname{lap} + V$는 $\mathbf{H}^2$에서 자기수반이고 아래로 유계이다.

**(나)** 퍼텐셜이 위로 유계가 아니므로 유계인 섭동으로 볼 수 없다. $r^4 - 5r^2 = (r^2 - \frac52)^2 - \frac{25}{4}$이므로 $W = V + \frac{25}{4} \ge 0$이고 $W$는 연속이어서 상자마다 적분가능하다. 같은 항목의 (6)이 $W$에 대한 자기수반작용소 $B \ge 0$을 준다. $A = B - \frac{25}{4}$가 찾는 것이고 $A \ge -\frac{25}{4}$이다. 해는 $e^{-itA}u_0 = e^{25it/4}e^{-itB}u_0$이다.

**(다)** 먼저 무한소로 유계가 아님을 보인다. $\varphi \in C_c^\infty(\mathbb{R}^3)$이 $\varphi(0) \ne 0$이면 어떤 $\delta > 0$에서 $r \le \delta$일 때 $|\varphi| \ge \frac12|\varphi(0)|$이고
$$
\begin{aligned}
&\int_{\rho < r < \delta}|V\varphi|^2 \\
&\quad \ge \pi c^2|\varphi(0)|^2\int_\rho^\delta r^{-7/2}r^2\,dr
\end{aligned}
$$
이다. 오른쪽은 $\rho \to 0$일 때 한없이 커진다. 따라서 $VJ\varphi$는 $\mathbf{L}^2$에 없고($J\varphi \in \mathbf{H}^2$인데도), $V$는 무한소로 유계가 아니다.

대신 형식을 쓴다. $0 < s < 2$이고 $\varepsilon > 0$이면 모든 $r > 0$에서
$$
r^{-s} \le \varepsilon r^{-2} + \varepsilon^{-s/(2 - s)}
$$
이다. $r^{-(2 - s)} \ge \varepsilon^{-1}$이면 $r^{-s} \le \varepsilon r^{-2}$이고, 아니면 $r^{-s} < \varepsilon^{-s/(2 - s)}$이기 때문이다. $s = \frac74$이면 $\frac{s}{2 - s} = 7$이다. [[hardy-and-coulomb-inequalities|하디 부등식과 쿨롱 부등식]]의 (1)에서 $\lVert r^{-1}u \rVert^2 \le 4\lVert \mathsf{D}u \rVert^2$이므로 $u \in \mathbf{H}^1$이면 $r^{-7/8}u$가 $\mathbf{L}^2$에 있고([[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (2)의 (iii))
$$
\begin{aligned}
&c\,\lVert r^{-7/8}u \rVert^2 \\
&\quad \le 4c\varepsilon\lVert \mathsf{D}u \rVert^2 + c\varepsilon^{-7}\lVert u \rVert^2
\end{aligned}
$$
이다. $\varepsilon = \frac{1}{16c}$로 잡으면 $X = \mathbf{H}^1$에서
$$
\begin{aligned}
a(v, u) &= \tfrac12\langle \mathsf{D}v, \mathsf{D}u \rangle \\
&\quad - c\,\langle r^{-7/8}v, r^{-7/8}u \rangle
\end{aligned}
$$
는 유계이고
$$
\begin{aligned}
a(u, u) &\ge \tfrac14\lVert \mathsf{D}u \rVert^2 \\
&\quad - c(16c)^7\lVert u \rVert^2
\end{aligned}
$$
이다. [[operators-from-semibounded-forms|아래로 유계인 형식이 정하는 작용소]]의 가정이 $c_0 = c(16c)^7 + \frac14$, $c_1 = \frac14$로 성립하므로 (1)의 자기수반작용소 $A \ge -c_0$이 있고, 해는 $e^{-itA}u_0$이다. 정의역은 $\mathbf{H}^2$이 아니다. 위의 $J\varphi$가 $D(A)$에 든다면 $C_c^\infty(\mathbb{R}^3 - \{0\}; \mathbb{C})$의 함수와의 내적에서 $AJ\varphi$가 원점 밖에서 $-\frac12\operatorname{lap}\varphi + V\varphi$이어야 하는데, 이것은 제곱적분가능하지 않다.

**(라)** 시각에 따라 바뀌므로 군이 없다. $V$는 연속이고 $|V| \le 1$이며 $\partial_tV = -\frac{\sin t}{1 + r^2}$도 연속이고 유계이므로 [[dyson-series-for-time-dependent-potentials|시각에 따르는 퍼텐셜과 다이슨 급수]]의 (7)에 의해 임의의 $T > 0$에서 (1)과 (4)를 쓸 수 있다. 처음 상태마다 해가 하나이고, $u_0 \in \mathbf{H}^2$이면 C¹인 해이다. 한 시각의 작용소 $-\frac12\operatorname{lap} + V(\cdot, t)$는 [[kato-rellich-theorem|가토–렐리히 정리]]의 (5)에 의해 $-1$ 이상이다. 에너지의 평균은 보존되지 않아도 된다.

**(마)** $x$가 $F$의 방향으로 가면 한없이 내려가므로 (나)의 방법도, 유계인 섭동도 쓸 수 없다. 해의 공식이 있는 경우이다. [[particle-in-a-uniform-field|고른 힘을 받는 입자]]의 (1)의 $U_F(t)$가 유니터리 군이고, 그 생성작용소는 유계가 아닌 자기수반작용소의 (6)의 (iii)에 의해 자기수반이다. 에너지는 아래로 유계가 아니다. $\varphi \in C_c^\infty(\mathbb{R}^3)$의 노름이 $1$일 때 $\varphi(\cdot - \lambda F)$의 에너지의 평균은 $\varphi$의 것에서 $\lambda\lVert F \rVert^2$을 뺀 것이어서 $\lambda$가 커지면 한없이 내려간다([[unbounded-self-adjoint-operators|유계가 아닌 자기수반작용소]]의 (5)의 (vi)).
:::

:::exercise[상수를 붙인 두 아래 한계]
$g > 0$이고 $V : \mathbb{R} \to \mathbb{R}$는 $0 < |x| < 1$에서 $V(x) = -g|x|^{-1/4}$, 그 밖에서 $0$이다($x = 0, \pm1$은 뺀다). $A = -\frac12\operatorname{lap} + V$의 바닥 에너지를 아래에서 두 가지로 어림한다.

1. 모든 $\varepsilon > 0$과 $u \in \mathbf{H}^2$에서 $\lVert Vu \rVert \le \varepsilon\lVert A_0u \rVert + \beta_\varepsilon\lVert u \rVert$가 $\beta_\varepsilon = \frac32g^{4/3}\varepsilon^{-1/3}$으로 성립함을 보여라.
2. [[kato-rellich-theorem|가토–렐리히 정리]]의 (3)으로 $A \ge -2^{5/3}g^{4/3}$임을 보여라.
3. 형식으로 $A \ge -\frac{32}{9}g^2$임을 보여라.
4. 어느 쪽이 나은지는 $g$에 따라 다르다. 경계가 되는 $g$를 구하고, $g = \frac1{10}$과 $g = 10$에서 견주어라.
:::

:::solution
$u \in \mathbf{H}^1$의 연속함수를 $f$로 쓴다([[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 (4)의 (i)). $\varphi \in C_c^\infty$에서 $|\varphi|^2 \le \lVert \varphi \rVert\lVert \varphi' \rVert$이고([[ladyzhenskaya-and-sobolev-inequalities|라디젠스카야 부등식과 소볼레프 부등식]]의 (1)) 양쪽이 $\mathbf{H}^1$의 노름으로 연속이므로, 조밀성에 의해 모든 $x$에서
$$
|f(x)|^2 \le \lVert u \rVert\,\lVert \mathsf{D}u \rVert
$$
이다. 또
$$
\begin{aligned}
\int|V|^2 &= 2g^2\int_0^1x^{-1/2}\,dx = 4g^2, \\
\int|V| &= 2g\int_0^1x^{-1/4}\,dx = \frac{8g}{3}
\end{aligned}
$$
이다.

**1.** $u \in \mathbf{H}^2$이면 $\lVert \mathsf{D}u \rVert^2 = 2\langle A_0u, u \rangle \le 2\lVert A_0u \rVert\lVert u \rVert$이다. $f$가 유계이고 연속이므로 $Vf$는 제곱적분가능하고 $Vu$가 $\mathbf{L}^2$에 있으며
$$
\begin{aligned}
&\lVert Vu \rVert \le 2g\,\max|f| \\
&\quad \le 2g\,\lVert u \rVert^{1/2}\bigl(2\lVert A_0u \rVert\lVert u \rVert\bigr)^{1/4} \\
&\quad = 2^{5/4}g\,\lVert A_0u \rVert^{1/4}\lVert u \rVert^{3/4}
\end{aligned}
$$
이다. $a, b \ge 0$이면 $a^{1/4}b^{3/4} \le \frac14a + \frac34b$이다. $a = 4\varepsilon\lVert A_0u \rVert$, $b = (4\varepsilon)^{-1/3}(2^{5/4}g)^{4/3}\lVert u \rVert$로 두면 $a^{1/4}b^{3/4}$이 위의 마지막 식이고
$$
\begin{aligned}
\beta_\varepsilon &= \tfrac34(4\varepsilon)^{-1/3}2^{5/3}g^{4/3} \\
&= \tfrac32g^{4/3}\varepsilon^{-1/3}
\end{aligned}
$$
이다.

**2.** $A_0 \ge 0$이므로 $c = 0$으로 쓴다. $0 < \varepsilon < 1$이면 가토–렐리히 정리의 (3)의 $\gamma$는 $\frac{\beta_\varepsilon}{1 - \varepsilon}$이다. $\varepsilon^{1/3}(1 - \varepsilon)$의 도함수는 $\frac13\varepsilon^{-2/3}(1 - 4\varepsilon)$이므로 $\varepsilon = \frac14$에서 $\gamma$가 가장 작고, 그 값은
$$
\begin{aligned}
&\tfrac32g^{4/3}\cdot4^{1/3}\cdot\tfrac43 = 2\cdot4^{1/3}g^{4/3} \\
&\quad = 2^{5/3}g^{4/3}
\end{aligned}
$$
이다.

**3.** [[schrodinger-operators-with-singular-potentials|특이점이 있는 퍼텐셜의 슈뢰딩거 방정식]]의 (3)의 (ii)에 의해 $A$는 형식 $\frac12\lVert \mathsf{D}u \rVert^2 + \int V|f|^2$이 정하는 작용소이다. $u \in \mathbf{H}^1$에서
$$
\begin{aligned}
&\tfrac12\lVert \mathsf{D}u \rVert^2 + \int V|f|^2 \\
&\quad \ge \tfrac12\lVert \mathsf{D}u \rVert^2 - \tfrac{8g}{3}\lVert u \rVert\,\lVert \mathsf{D}u \rVert \\
&\quad \ge -\tfrac12\Bigl(\tfrac{8g}{3}\Bigr)^2\lVert u \rVert^2 \\
&\quad = -\tfrac{32}{9}g^2\lVert u \rVert^2
\end{aligned}
$$
이므로 [[operators-from-semibounded-forms|아래로 유계인 형식이 정하는 작용소]]의 (4)에 의해 $A \ge -\frac{32}{9}g^2$이다.

**4.** $\frac{32}{9}g^2 = 2^{5/3}g^{4/3}$을 풀면 $g^{2/3} = \frac{9}{32}\cdot2^{5/3}$, 곧 $g = \frac{27}{32}$이다. 이보다 작으면 3이, 크면 2가 낫다.

| $g$ | 2의 한계 | 3의 한계 |
|---|---|---|
| $\frac{1}{10}$ | $-0.1474$ | $-0.0356$ |
| $10$ | $-68.40$ | $-355.6$ |

방정식을 차분으로 바꾸어 계산하면 바닥 에너지는 각각 약 $-0.027$과 $-15.6$으로 나온다(계산으로 본 값이며 증명한 것이 아니다). 두 한계는 모두 참이지만 정확한 값은 아니다.
:::

:::exercise[계단으로 바꾼 퍼텐셜의 오차]
$T > 0$이고 $V : \mathbb{R}^n \times [0, T] \to \mathbb{R}$는 연속이고 유계이며 $\partial_tV$가 연속이고 $|\partial_tV| \le L$이다. $u$는 처음값이 $u_0 \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$인 [[dyson-series-for-time-dependent-potentials|시각에 따르는 퍼텐셜과 다이슨 급수]]의 해이다. $h = T/N$, $t_k = kh$로 두고, 구간 $[t_k, t_{k+1}]$에서 퍼텐셜을 한 시각 $s_k$의 것 $V(\cdot, s_k)$로 얼려
$$
w_{k+1} = e^{-ihA_k}w_k, \quad w_0 = u_0
$$
을 만든다($A_k = -\frac12\operatorname{lap} + V(\cdot, s_k)$).

1. $s_k = t_k$이면 $\lVert u(T) - w_N \rVert \le \frac{LT^2}{2N}\lVert u_0 \rVert$이고, $s_k = t_k + \frac h2$이면 $\lVert u(T) - w_N \rVert \le \frac{LT^2}{4N}\lVert u_0 \rVert$임을 보여라.
2. $V(x, t) = Lt$에서 두 방법의 오차를 정확히 구하라. 1의 상수에 대하여 무엇을 말해 주는가?
3. $V(x, t) = \cos(x - t)$($n = 1$)이고 $T = 1$, $\lVert u_0 \rVert = 1$이다. 1로 오차 $0.01$ 이하를 보장하려면 구간을 몇 개로 나누어야 하는가?
:::

:::solution
**1.** 계단 퍼텐셜은 $t$에 대하여 연속이 아니므로 다이슨 급수의 (5)를 $[0, T]$ 전체에 한꺼번에 쓸 수 없다. 구간마다 쓰고 이어 붙인다.

$U(t, s)$를 다이슨 급수의 (3)의 것이라 하고 $k$를 정하자. 시각을 $t_k$만큼 민 $V(\cdot, t_k + s)$와 시각에 따르지 않는 $V(\cdot, s_k)$는 둘 다 $[0, h]$에서 (7)의 조건을 만족하고, $w_k$에서 출발한 두 해는 (3)과 (6)에 의해 $U(t_k + s, t_k)w_k$와 $e^{-isA_k}w_k$이다. (5)에서
$$
\begin{aligned}
&\lVert U(t_{k+1}, t_k)w_k - w_{k+1} \rVert \\
&\quad \le \int_0^h\sup_x|V(x, t_k + s) \\
&\qquad\quad - V(x, s_k)|\,ds\;\lVert w_k \rVert \\
&\quad \le L\,\lVert u_0 \rVert\int_0^h|t_k + s - s_k|\,ds
\end{aligned}
$$
이다. 마지막 적분은 $s_k = t_k$이면 $\frac{h^2}{2}$, 가운데 시각이면 $\frac{h^2}{4}$이다. 또 $U(t_{k+1}, t_k)$는 노름을 보존하므로
$$
\begin{aligned}
&\lVert u(t_{k+1}) - w_{k+1} \rVert \\
&\quad \le \lVert u(t_k) - w_k \rVert \\
&\qquad + \lVert U(t_{k+1}, t_k)w_k - w_{k+1} \rVert
\end{aligned}
$$
이다. $N$개를 더하면 $\frac{Lh^2N}{2} = \frac{LT^2}{2N}$과 $\frac{LT^2}{4N}$이 된다.

**2.** 퍼텐셜이 $x$에 따르지 않으므로 위상만 돈다. $u(T) = e^{-iLT^2/2}U_0(T)u_0$이다. 왼쪽 시각을 쓰면 위상은
$$
Lh\sum_{k=0}^{N-1}kh = \frac{LT^2}{2} - \frac{LT^2}{2N}
$$
이므로 $\theta = \frac{LT^2}{2N}$으로 두면 오차는 정확히
$$
|1 - e^{i\theta}|\,\lVert u_0 \rVert = 2\Bigl|\sin\frac\theta2\Bigr|\,\lVert u_0 \rVert
$$
이다. $N$이 커지면 이것과 한계 $\theta\lVert u_0 \rVert$의 비가 $1$로 가므로 왼쪽 시각의 상수 $\frac12$은 더 작은 수로 바꿀 수 없다. 가운데 시각을 쓰면 $h\sum_k(k + \frac12)h = \frac{T^2}{2}$이어서 오차가 $0$이다. 이 예에서는 가운데 시각의 한계가 너무 크다. 그러나 이 예 하나로 가운데 시각의 상수를 줄일 수 있다고 말할 수는 없다.

**3.** $|\partial_tV| = |\sin(x - t)| \le 1$이므로 $L = 1$이다. 왼쪽 시각은 $\frac{1}{2N} \le \frac{1}{100}$에서 $N \ge 50$, 가운데 시각은 $\frac{1}{4N} \le \frac{1}{100}$에서 $N \ge 25$이면 된다.
:::

:::exercise[움직임이 지키는 부분공간은 심이다]
$A$가 힐베르트 공간 $H$의 자기수반작용소이고 $U(t) = e^{-itA}$라 하자. $D$는 $D(A)$에 포함되고 $H$에서 조밀한 부분공간이며, 모든 $t \in \mathbb{R}$에서 $U(t)D \subseteq D$이다.

1. $D$가 $A$의 심임을 증명하라.
2. $\mathbf{L}^2(\mathbb{R}; \mathbb{C})$에서 $\tau_tJf = Jf(\cdot - t)$로 정한 평행이동의 군을 생각하자. 정의역이 $\{J\varphi : \varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})\}$인 작용소 $J\varphi$에서 $J(-i\varphi')$으로가 본질적으로 자기수반임을 1로 보여라.
3. $U(t)D \subseteq D$라는 가정을 빼면 거짓임을 보여라.
:::

:::solution
**1.** $A$를 $D$로 제한한 것을 $B$라 하자. $D$가 조밀하므로 $B$는 대칭작용소이다. $\operatorname{Ran}(B - i)$와 $\operatorname{Ran}(B + i)$가 조밀함을 보인다.

$y \in H$가 모든 $x \in D$에서 $\langle (A - i)x, y \rangle = 0$을 만족한다고 하자. $x \in D$를 정하고 $g(t) = \langle U(t)x, y \rangle$로 둔다. [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (1)의 (iii)에 의해 $g$는 미분가능하고 $g'(t) = \langle -iAU(t)x, y \rangle$이다. $U(t)x \in D$이므로 $\langle AU(t)x, y \rangle = i\langle U(t)x, y \rangle$이고
$$
g'(t) = -i \cdot i\,g(t) = g(t)
$$
이다. 따라서 $g(t) = g(0)e^t$이다. 그런데 $|g(t)| \le \lVert x \rVert\lVert y \rVert$이므로 $g(0) = 0$, 곧 $\langle x, y \rangle = 0$이다. $x \in D$는 임의였고 $D$는 조밀하므로 $y = 0$이다. $A + i$일 때에는 $g' = -g$가 되고, $t \to -\infty$에서 같은 결론을 얻는다.

[[unbounded-self-adjoint-operators|유계가 아닌 자기수반작용소]]의 (3)의 (iii)에 의해 $B$는 본질적으로 자기수반이다. $A$는 $B$의 자기수반인 확장이므로 같은 (3)의 (iv)에 의해 $A = \overline{B}$이다. 곧 $D$는 $A$의 심이다.

**2.** $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$이면 $\frac ih(\tau_hJ\varphi - J\varphi)$는 $h \to 0$일 때 $J(-i\varphi')$으로 수렴한다. 차분몫 $\frac1h(\varphi(x - h) - \varphi(x))$가 한 콤팩트 집합 밖에서 $0$이고 $-\varphi'(x)$로 고르게 수렴하기 때문이다. 따라서 이 함수들이 주는 원소의 공간 $D$는 평행이동의 군의 생성작용소 $A$의 정의역에 들고, 거기서 $A$는 문제의 작용소이다. $D$는 조밀하고 $\tau_tD \subseteq D$이므로 1에 의해 $D$는 $A$의 심이고, 문제의 작용소의 폐포는 자기수반인 $A$이다.

**3.** 유계가 아닌 자기수반작용소의 (6)의 (iv)에서 $A = A_0$($\theta = 0$인 $A_\theta$, 정의역은 $f_u(1) = f_u(0)$인 $u$)과 $D = \mathbf{H}^1_0((0, 1); \mathbb{C})$을 보자. $D$는 $D(A)$에 포함되고 $H$에서 조밀하다. 그러나 $A$를 $D$로 제한한 $A_{00}$은 본질적으로 자기수반이 아니므로 그 폐포는 $A$가 아니고, $D$는 심이 아니다. 1에 의해 $U(t)D \subseteq D$가 깨지는 $t$가 있다. 실제로 이 군은 함수를 오른쪽으로 밀고 $1$을 넘어간 부분을 $0$으로 되돌려 넣으므로, 양 끝에서 $0$이던 함수가 끝에서 $0$이 아니게 된다.
:::

:::exercise[시간의 급수를 몇 항까지 더할까]
$n = 1$이고 $A_0 = -\frac12\mathsf{D}\mathsf{D}$, $U_0(t) = e^{-itA_0}$이다.

1. $u_0 \in \mathbf{L}^2(\mathbb{R}; \mathbb{C})$이고, $|\xi| > R$에서 $0$인 $w \in \mathcal{R}^2(\mathbb{R}; \mathbb{C})$에 대하여 $\mathbf{F}u_0 = Jw$라 하자. $E = 2\pi^2R^2$으로 두면 모든 $t$와 $N \ge 0$에서
   $$
   \begin{aligned}
   &\Bigl\lVert U_0(t)u_0 - \sum_{m=0}^{N}\frac{(-it)^m}{m!}A_0^mu_0 \Bigr\rVert \\
   &\quad \le \sum_{m=N+1}^{\infty}\frac{(|t|E)^m}{m!}\,\lVert u_0 \rVert
   \end{aligned}
   $$
   임을 보여라.
2. $\lVert u_0 \rVert = 1$이고 $|t|E = 5$일 때, 1의 한계가 $10^{-3}$ 이하가 되는 가장 작은 $N$을 구하라.
3. $s > 0$이고 $u_0 = J\bigl((\pi s^2)^{-1/4}e^{-x^2/(2s^2)}\bigr)$이면 급수가 수렴하는 $t$의 범위는 어떻게 되는가? 이 상태의 평균 에너지는 얼마인가? 평균 에너지가 작아도 급수가 늘 수렴하지 않는 까닭을 말하라.
:::

:::solution
**1.** $A_0^m$은 푸리에 변환 쪽에서 $(2\pi^2\xi^2)^m$을 곱하는 것이다([[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 (2)의 (iii)). $\mathbf{F}u_0$은 $|\xi| \le R$ 밖에서 $0$이므로 이 곱은 모든 $m$에서 $\mathbf{L}^2$에 있고 $A_0^mu_0$이 정해진다. $|\xi| \le R$이면 $\lambda = 2\pi^2\xi^2$은 $0 \le \lambda \le E$이고
$$
\begin{aligned}
&\Bigl|e^{-it\lambda} - \sum_{m=0}^{N}\frac{(-it\lambda)^m}{m!}\Bigr| \\
&\quad \le \sum_{m=N+1}^{\infty}\frac{(|t|E)^m}{m!}
\end{aligned}
$$
이다. [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (1)에 의해 $\mathbf{F}$는 노름을 보존하므로, 이 수를 $\mathbf{F}u_0$에 곱하여 적분하면 구하는 식이다. 오른쪽은 $N$이 커지면 모든 $t$에서 $0$으로 간다.

**2.** 나머지 $\sum_{m > N}\frac{5^m}{m!}$을 계산하면 $N = 16$에서 $2.95 \times 10^{-3}$, $N = 17$에서 $8.04 \times 10^{-4}$이다. 나머지는 $N$에 따라 줄어들므로 답은 $N = 17$이다. 처음 몇 항은 $\frac{5^5}{5!} = 26.0\ldots$처럼 커서, 항을 몇 개만 더하면 아무것도 더하지 않은 것보다 못하다.

**3.** [[nonuniqueness-for-the-schrodinger-equation|유일성과 자기수반성이 깨지는 예]]의 (5)의 (i)은 $e^{-\pi x^2}$에 대한 것이다. $\lambda = s\sqrt{2\pi}$로 두면 $e^{-x^2/(2s^2)} = e^{-\pi(x/\lambda)^2}$이다. $\delta_\lambda Jf = Jf(\cdot/\lambda)$로 쓰면 $A_0^m\delta_\lambda = \lambda^{-2m}\delta_\lambda A_0^m$이고 $\lVert \delta_\lambda v \rVert = \lambda^{1/2}\lVert v \rVert$이므로, 시각 $t$의 항의 노름은 $e^{-\pi x^2}$의 시각 $t/\lambda^2$의 항의 노름에 $m$과 상관없는 수를 곱한 것이다. 따라서 급수는 $|t| < \frac{\lambda^2}{2\pi} = s^2$에서 수렴하고 $|t| > s^2$에서 발산한다.

평균 에너지는
$$
\begin{aligned}
&\tfrac12\lVert \mathsf{D}u_0 \rVert^2 = \frac{1}{2s^4\sqrt{\pi s^2}}\int_{\mathbb{R}}x^2e^{-x^2/s^2}\,dx \\
&\quad = \frac{1}{4s^2}
\end{aligned}
$$
이다. 수렴하는 범위의 끝 $|t| = s^2$에서 평균 에너지와 시각의 곱은 겨우 $\frac14$이다. 1에서 중요한 것은 평균이 아니라 에너지의 위쪽 한계이다. 가우스 함수의 푸리에 변환은 어디서나 $0$이 아니어서 위쪽 한계가 없고, $A_0^m$은 $m$이 커질수록 큰 에너지의 꼬리를 키운다. 급수가 발산해도 해 $U_0(t)u_0$은 모든 $t$에서 있다.
:::
