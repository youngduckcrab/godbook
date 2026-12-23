---
written_by: Claude
status: reviewed
sources:
  - ref: dionne-numerical-analysis
    loc: "Exercises, init_value_probl.tex:7460, 7473 — 문제 '차수가 $2$인 방법에서 걸음 고르기'와 같은 발상(걸음마다 섞이는 반올림 오차까지 넣은 상한을 가장 작게 하는 걸음 찾기. 거기서는 오일러 방법이다)"
  - ref: dionne-numerical-analysis
    loc: "Exercises, init_value_probl.tex:7845 — 문제 '국소 절단오차를 식으로 적을 수 있는 방정식'와 같은 종류(정의대로 국소 절단오차를 셈하여 차수를 정하기. 거기서는 사다리꼴 방법이다)"
added: 2026-12-23
---

:::exercise[$u' = u$에서 같은 걸음의 네 방법]
$u' = u$, $u(0) = 1$에 [[euler-methods|오일러 방법과 후진 오일러 방법]], [[absolute-stability-region|절대 안정 영역]]의 사다리꼴 방법, [[runge-kutta-methods|룽게–쿠타 방법]]의 고전적 4단 방법을 쓴다. 이 네 방법의 함수를 차례로 $R_{\mathrm{E}}$, $R_{\mathrm{B}}$, $R_{\mathrm{T}}$, $R_4$로 쓴다.

1. $h = \dfrac{1}{3}$로 세 걸음을 가서 시각 $1$에 이른 네 값을 분수로 구하여라.
2. $0 < h < 1$이면 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   R_{\mathrm{E}}(h) &< R_4(h) < \exp(h) \\
   &< R_{\mathrm{T}}(h) < R_{\mathrm{B}}(h)
   \end{aligned}
   $$
3. 1의 네 값을 $e$와의 차가 작은 것부터 늘어놓아라. $e$의 소수 값을 쓰지 말고 2를 이용하여라.
:::

:::solution
**1.** 절대 안정 영역 항목의 (4)에 의해 $k$걸음 뒤의 값은 $R(h)^k$이다.
$$
\begin{aligned}
R_{\mathrm{E}}\left(\tfrac{1}{3}\right)^3 &= \left(\tfrac{4}{3}\right)^3 = \tfrac{64}{27}, \\
R_{\mathrm{B}}\left(\tfrac{1}{3}\right)^3 &= \left(\tfrac{3}{2}\right)^3 = \tfrac{27}{8}, \\
R_{\mathrm{T}}\left(\tfrac{1}{3}\right)^3 &= \left(\tfrac{7/6}{5/6}\right)^3 = \tfrac{343}{125}, \\
R_4\left(\tfrac{1}{3}\right)^3 &= \left(\tfrac{2713}{1944}\right)^3
\end{aligned}
$$
이다. 마지막 줄에서 $1 + \dfrac{1}{3} + \dfrac{1}{18} + \dfrac{1}{162} + \dfrac{1}{1944} = \dfrac{2713}{1944}$이다. 소수로는 차례로 약 $2.3704$, $3.3750$, $2.7440$, $2.7181$이다.

**2.** $R_4(h) - R_{\mathrm{E}}(h) = \dfrac{h^2}{2} + \dfrac{h^3}{6} + \dfrac{h^4}{24} > 0$이다. [[exponential-power-series|지수함수의 멱급수]]의 (3)을 $N = 5$로 쓰면 $R_4(h) + \dfrac{h^5}{120} \le \exp(h)$이므로 둘째 부등식이 성립한다.

셋째 부등식을 위해 $p(s) = 2 - s - (2 + s)\exp(-s)$라 하자. [[exponential-function|지수함수]]의 (3)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]], [[chain-rule|연쇄 법칙]]에 의해 $p'(s) = (1 + s)\exp(-s) - 1$이다. $s > 0$이면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $1 + s < \exp(s)$이므로 $p'(s) < 0$이다. $p(0) = 0$이므로 [[mean-value-theorem|평균값 정리]]에 의해 $p(h) = h\,p'(c)$인 $0 < c < h$가 있고, $p(h) < 0$이다. 곧 $(2 - h)\exp(h) < 2 + h$이고, $2 - h > 0$으로 나누면 $\exp(h) < R_{\mathrm{T}}(h)$이다.

넷째 부등식은 $\left(1 + \dfrac{h}{2}\right)(1 - h) = 1 - \dfrac{h}{2} - \dfrac{h^2}{2} < 1 - \dfrac{h}{2}$를 양수 $(1 - h)\left(1 - \dfrac{h}{2}\right)$로 나눈 것이다.

**3.** $N \ge 2$이면 2를 $h = \dfrac{1}{N}$에서 쓰고 $N$제곱하면, $\exp\left(\dfrac{1}{N}\right)^N = e$이므로 $e$는 $R_4\left(\frac{1}{N}\right)^N$보다 크고 $R_{\mathrm{T}}\left(\frac{1}{N}\right)^N$보다 작다. $N = 5$에서는 $e < \left(\dfrac{11}{9}\right)^5 = \dfrac{161051}{59049} < 2.728$이다. 또 $\dfrac{2713}{1944} > 1.395$이므로 $2.714 < 1.395^3 < \left(\dfrac{2713}{1944}\right)^3 < e$이다.

그러므로 네 방법의 값과 $e$의 차는 다음과 같다.

- 4단 방법: 양수이고 $2.728 - 2.714 = 0.014$보다 작다.
- 사다리꼴 방법: $2.744 - 2.728 = 0.016$보다 크고 $2.744 - 2.714 = 0.03$보다 작다.
- 오일러 방법: $\dfrac{64}{27} < 2.371$이므로 $2.714 - 2.371 = 0.343$보다 크고, $\dfrac{64}{27} > 2.37$이므로 $2.728 - 2.37 = 0.358$보다 작다.
- 후진 오일러 방법: $3.375 - 2.728 = 0.647$보다 크다.

작은 것부터 4단, 사다리꼴, 오일러, 후진 오일러의 차례이다.
:::

:::exercise[국소 절단오차를 식으로 적을 수 있는 방정식]
$[0, 1]$에서 $u(t) = \dfrac{1}{1 + t}$은 $u' = -u^2$, $u(0) = 1$의 해이다. $h = h_N = \dfrac{1}{N}$이고, 스칼라 방정식의 수치해와 국소 절단오차는 [[one-step-method|한 단계 방법과 국소 절단오차]]의 (4)로 읽는다. 세 함수
$$
\begin{aligned}
\psi_1(x) &= -x^2, \\
\psi_2(x) &= -x^2 + hx^3, \\
\psi_3(x) &= -\frac{x^2}{1 + h|x|}
\end{aligned}
$$
가 정하는 증분함수 $\Phi(t, x) = \psi_i(x_1)e_1$을 생각한다. $\psi_1$은 오일러 방법이다.

1. $0 \le t \le 1 - h$이고 $x = u(t)$이면 $u(t + h) = \dfrac{x}{1 + hx}$임을 보이고, $\psi_1$과 $\psi_2$의 국소 절단오차를 $x$와 $h$로 적어라.
2. 이 해에서 $\psi_1$의 차수는 적어도 $1$이지만 적어도 $2$는 아니고, $\psi_2$의 차수는 적어도 $2$이지만 적어도 $3$은 아님을 보여라.
3. $1$에서 시작하는 $\psi_3$의 수치해는 모든 격자점에서 $u$의 값과 같음을 보여라. $N = 2$일 때 $1$에서 시작한 $\psi_1$, $\psi_2$의 수치해를 구하여 견주어라.
:::

:::solution
**1.** $\dfrac{1}{u(t + h)} = 1 + t + h = \dfrac{1}{x} + h$이므로 $u(t + h) = \dfrac{x}{1 + hx}$이다. 따라서
$$
\frac{u(t + h) - u(t)}{h} = -\frac{x^2}{1 + hx}
$$
이다. 국소 절단오차는 $e_1$에 다음 수를 곱한 것이다. $\psi_1$에서는
$$
x^2 - \frac{x^2}{1 + hx} = \frac{hx^3}{1 + hx}
$$
이고, $\psi_2$에서는
$$
\frac{hx^3}{1 + hx} - hx^3 = -\frac{h^2x^4}{1 + hx}
$$
이다.

**2.** $\dfrac{1}{2} \le x \le 1$이므로 두 수의 절댓값은 각각 $h$, $h^2$ 이하이다. 따라서 차수는 각각 적어도 $1$, 적어도 $2$이다.

$t = 0$이면 $x = 1$이므로 $\operatorname{TE}_N$은 $\psi_1$에서 $\dfrac{h}{1 + h} \ge \dfrac{h}{2}$ 이상이고, $\psi_2$에서 $\dfrac{h^2}{1 + h} \ge \dfrac{h^2}{2}$ 이상이다. $\psi_1$의 차수가 적어도 $2$이면 어떤 $C$가 있어 모든 $N$에서 $\dfrac{h_N}{2} \le Ch_N^2$, 곧 $N \le 2C$이어야 하는데 이것은 거짓이다. $\psi_2$의 차수가 적어도 $3$이라고 해도 똑같이 $N \le 2C$가 나온다.

**3.** 수치해를 $y_k$라 하고 $y_k = u(t_k)$라 하자. $x = y_k > 0$이므로 $|x| = x$이고
$$
\begin{aligned}
y_{k+1} &= x - \frac{hx^2}{1 + hx} \\
&= \frac{x}{1 + hx} = u(t_{k+1})
\end{aligned}
$$
이다. $y_0 = 1 = u(0)$이므로 귀납으로 결론이 나온다.

$h = \dfrac{1}{2}$이면 참값은 $1, \dfrac{2}{3}, \dfrac{1}{2}$이다. $\psi_1$은 $1, \dfrac{1}{2}, \dfrac{3}{8}$을 준다. $\psi_2$는 $1$, $1 - \dfrac{1}{2} + \dfrac{1}{4} = \dfrac{3}{4}$, $\dfrac{3}{4} - \dfrac{9}{32} + \dfrac{27}{256} = \dfrac{147}{256}$을 준다. 시각 $1$의 오차는 각각 $\dfrac{1}{8}$, $\dfrac{19}{256}$, $\psi_3$에서는 $0$이다. $\psi_3$은 이 방정식의 해를 알고 만든 것이어서 다른 방정식에는 쓸 수 없다.
:::

:::exercise[반 걸음 두 번과 한 걸음을 섞기]
$I = [a, b]$이고 $F : I \times \mathbb{R}^n \to \mathbb{R}^n$이 연속이라 하자. 걸음 $h$의 증분함수를 다음과 같이 만든다. $(t, x)$에서 걸음 $h$로 오일러 방법을 한 번 쓴 값을 $p$, 걸음 $\dfrac{h}{2}$로 두 번 쓴 값을 $q$라 하고, 실수 $\theta$에 대하여 새 값을 $x + h\,\Phi_\theta(t, x) = (1 - \theta)p + \theta q$로 정한다.

1. $\Phi_2$가 [[runge-kutta-methods|룽게–쿠타 방법]] 항목의 중점 방법임을 보여라.
2. $F$가 상태 변수에 대하여 $L$-립시츠이고 $\varphi$가 $I$ 위에서 $x' = F(t, x)$의 $3$번 연속미분가능한 해라 하자. $\varphi(a)$에서 시작하는 $\Phi_2$의 대역 오차에 대하여 무엇을 말할 수 있는가?
3. $[0, 1]$에서 $u' = u$의 해 $u(t) = \exp(t)$를 생각한다. $\Phi_\theta$의 이 해에서의 차수가 적어도 $2$인 것은 정확히 $\theta = 2$일 때임을 보여라.
:::

:::solution
**1.** $K_1 = F(t, x)$, $K_2 = F\left(t + \dfrac{h}{2}, x + \dfrac{h}{2}K_1\right)$라 하면 $p = x + hK_1$이고 $q = x + \dfrac{h}{2}K_1 + \dfrac{h}{2}K_2$이다. 따라서
$$
\begin{aligned}
&(1 - \theta)p + \theta q \\
&\quad = x + h\Bigl(\bigl(1 - \tfrac{\theta}{2}\bigr)K_1 + \tfrac{\theta}{2}K_2\Bigr)
\end{aligned}
$$
이다. $\theta = 2$이면 $\Phi_2(t, x) = K_2$이고 이것이 중점 방법이다.

**2.** 룽게–쿠타 항목의 (4)에 의해 $N$과 상관없는 실수 $C$가 있어 모든 자연수 $N$에서 $\operatorname{GE}_N \le Ch_N^2$이다. 차수가 적어도 $1$인 방법의 두 값을 섞어 차수가 적어도 $2$인 방법을 얻었다.

**3.** $\theta = 2$이면 1과 룽게–쿠타 항목의 (4)에 의해 차수가 적어도 $2$이다.

거꾸로 차수가 적어도 $2$라 하자. $t = 0$, $u(0) = 1$에서 $K_1 = e_1$, $K_2 = \left(1 + \dfrac{h}{2}\right)e_1$이므로 $\Phi_\theta(0, e_1) = \left(1 + \dfrac{\theta h}{4}\right)e_1$이다. $t = 0$에서 $\Phi_\theta$와 $\Phi_2$의 국소 절단오차의 차는
$$
\Phi_2(0, e_1) - \Phi_\theta(0, e_1) = \frac{(2 - \theta)h}{4}e_1
$$
이다. 두 방법의 차수가 모두 적어도 $2$이므로 실수 $C$, $C'$이 있어 모든 $N$에서 $\dfrac{|2 - \theta|}{4}h_N \le (C + C')h_N^2$, 곧 $|2 - \theta|N \le 4(C + C')$이다. 이것이 모든 $N$에서 성립하려면 $\theta = 2$이어야 한다.
:::

:::exercise[감쇠하는 진동에서 두 방법의 걸음]
$B = \begin{pmatrix} 0 & 1 \\ -2 & -2 \end{pmatrix}$이고 $x' = Bx$를 $[0, \infty)$에서 생각한다. $x_1$은 $u'' + 2u' + 2u = 0$을 만족한다. "안정 영역 (n)"은 [[absolute-stability-region|절대 안정 영역]]의 번호이다.

1. 오일러 방법의 모든 수치해가 $0$으로 가는 것은 정확히 $h < 1$일 때임을 보여라. $h = 1$이면 $0$이 아닌 벡터에서 시작한 수치해는 어떻게 움직이는가?
2. 중점 방법의 모든 수치해가 $0$으로 가는 것은 정확히 $h < h_*$일 때인 실수 $h_*$가 있고, $\dfrac{3}{2} < h_* < \dfrac{8}{5}$임을 보여라.
3. 사다리꼴 방법에서는 어떠한가?
:::

:::solution
$\iota(B)$의 고윳값은 $\lambda^2 + 2\lambda + 2 = 0$의 근 $-1 + i$, $-1 - i$이다. 안정 영역 (5)에 의해 $z$와 $\overline{z}$는 함께 영역에 들거나 들지 않으므로, 안정 영역 (3)의 (ii)에서 $z = h(-1 + i)$만 보면 된다.

**1.** $|1 + z|^2 = (1 - h)^2 + h^2 = 1 - 2h(1 - h)$이므로 $|1 + z| < 1$인 것은 정확히 $h < 1$일 때이다.

$h = 1$이면 $I_2 + B = \begin{pmatrix} 1 & 1 \\ -2 & -1 \end{pmatrix}$이고 $(I_2 + B)^2 = -I_2$이다. 따라서 $X_{k+2} = -X_k$이다. 수치해는 네 걸음마다 처음으로 돌아오고, 시작한 벡터가 $0$이 아니면 $0$으로 가지 않는다.

**2.** $z^2 = -2ih^2$이므로 중점 방법에서
$$
\begin{aligned}
R(z) &= 1 + z + \tfrac{1}{2}z^2 \\
&= (1 - h) + h(1 - h)i
\end{aligned}
$$
이고 $|R(z)|^2 = (1 - h)^2(1 + h^2)$이다. 전개하면
$$
\begin{aligned}
&|R(z)|^2 - 1 = h\,g(h), \\
&g(h) = h^3 - 2h^2 + 2h - 2
\end{aligned}
$$
이다. $g'(h) = 3h^2 - 4h + 2 = 3\left(h - \dfrac{2}{3}\right)^2 + \dfrac{2}{3} > 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $g$는 순증가이다. $g\left(\dfrac{3}{2}\right) = -\dfrac{1}{8} < 0$이고 $g\left(\dfrac{8}{5}\right) = \dfrac{22}{125} > 0$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 그 사이에 $g(h_*) = 0$인 $h_*$가 있다. $h > 0$에서 $|R(z)| < 1$인 것은 정확히 $g(h) < 0$, 곧 $h < h_*$일 때이다.

안정 영역 (6)의 (i)에 의하면 두 방법의 영역은 실수축에서 똑같이 $-2$와 $0$ 사이이다. 고윳값이 실수가 아닌 이 방정식에서는 걸음의 한계가 다르다.

**3.** $\operatorname{Re} z = -h < 0$이므로 안정 영역 (5)와 (3)의 (ii)에 의해 모든 양수 $h$에서 모든 수치해가 $0$으로 간다.
:::

:::exercise[오일러 방법에서 노름이 커지지 않는 걸음]
$B$가 $n \times n$ 실행렬, $\mu$가 양수이고 모든 $x \in \mathbb{R}^n$에서
$$
\langle Bx, x \rangle \le -\mu\lVert Bx \rVert^2
$$
이라 하자. $x' = Bx$에 [[euler-methods|오일러 방법과 후진 오일러 방법]]의 오일러 방법을 쓴다.

1. $h \le 2\mu$이면 모든 수치해가 모든 $k$에서 $\lVert X_{k+1} \rVert \le \lVert X_k \rVert$를 만족함을 보여라.
2. $B$가 $O$가 아닌 대칭행렬이고 고윳값이 모두 $0$ 이하이며 가장 작은 고윳값이 $-K$이면, $\mu = \dfrac{1}{K}$로 위의 가정이 성립함을 보여라. $h > \dfrac{2}{K}$이면 1의 결론이 성립하지 않음을 보여라.
3. $B = \begin{pmatrix} -1 & 2 \\ -2 & -1 \end{pmatrix}$에서 1의 결론이 성립하는 $h$를 모두 구하여라.
4. $B = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$에서는 $\langle Bx, x \rangle \le 0$이지만 어떤 양수 $\mu$에서도 가정이 성립하지 않고, 어떤 $h$에서도 1의 결론이 성립하지 않음을 보여라.
:::

:::solution
$X_{k+1} = X_k + hBX_k$이므로 $x = X_k$로 두면
$$
\begin{aligned}
&\lVert X_{k+1} \rVert^2 - \lVert X_k \rVert^2 \\
&\quad = 2h\langle Bx, x \rangle + h^2\lVert Bx \rVert^2
\end{aligned}
$$
이다. 이것을 (가)라 하자.

**1.** (가)의 오른쪽은 $h(h - 2\mu)\lVert Bx \rVert^2$ 이하이고, $h \le 2\mu$이면 $0$ 이하이다.

**2.** $B \ne O$이고 고윳값이 모두 $0$ 이하이므로 [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 $K > 0$이고, 고유벡터로 이루어진 정규직교 기저 $v_1, \dots, v_n$이 있다. $Bv_j = \lambda_jv_j$, $x = \sum_{j=1}^{n} c_jv_j$로 쓰면 $-K \le \lambda_j \le 0$이므로 $\lambda_j^2 \le -K\lambda_j$이고
$$
\begin{aligned}
\lVert Bx \rVert^2 &= \sum_{j=1}^{n} \lambda_j^2c_j^2 \\
&\le -K\sum_{j=1}^{n} \lambda_jc_j^2 \\
&= -K\langle Bx, x \rangle
\end{aligned}
$$
이다. $K$로 나누면 가정의 부등식이다. $h > \dfrac{2}{K}$이고 $v$가 $-K$에 속하는 고유벡터이면 $v$에서 시작한 수치해는 $X_1 = (1 - hK)v$이고 $1 - hK < -1$이므로 $\lVert X_1 \rVert > \lVert X_0 \rVert$이다.

**3.** $\langle Bx, x \rangle = -\lVert x \rVert^2$이고 $\lVert Bx \rVert^2 = 5\lVert x \rVert^2$이므로 (가)의 오른쪽은 $h(5h - 2)\lVert x \rVert^2$이다. $x \ne 0$에서 이것이 $0$ 이하인 것은 정확히 $h \le \dfrac{2}{5}$일 때이다. 이것은 $\mu = \dfrac{1}{5}$로 1을 쓴 것과 같은 한계이다.

**4.** $\langle Bx, x \rangle = 0$이고 $\lVert Bx \rVert = \lVert x \rVert$이므로 $x \ne 0$이면 가정의 왼쪽은 $0$, 오른쪽은 음수이다. (가)의 오른쪽은 $h^2\lVert x \rVert^2 > 0$이므로 $0$이 아닌 벡터에서 시작하면 노름이 걸음마다 커진다. [[a-stability|A-안정한 방법과 경직된 방정식]]의 (4)에서는 $\langle Bx, x \rangle \le 0$만으로 후진 오일러 방법과 사다리꼴 방법의 노름이 커지지 않았다. 오일러 방법에는 더 강한 가정이 필요하다.
:::

:::exercise[차수가 $2$인 방법에서 걸음 고르기]
$A$, $\delta$가 양수라 하자. 국소 절단오차의 노름이 $Ah^2$ 이하이고 걸음마다 노름이 $\delta$ 이하인 오차가 섞이면, [[convergence-of-one-step-methods|한 단계 방법의 수렴]]의 (3)의 괄호에는 $E(h) = Ah^2 + \dfrac{\delta}{h}$가 들어간다.

1. $h_0 = \sqrt[3]{\dfrac{\delta}{2A}}$이라 할 때 모든 양수 $h$에서
   $$
   \begin{aligned}
   &E(h) - 3Ah_0^2 \\
   &\quad = \frac{A(h - h_0)^2(h + 2h_0)}{h}
   \end{aligned}
   $$
   임을 보이고, $E$가 가장 작은 $h$와 그 값을 구하여라.
2. $A = \dfrac{1}{2}$, $\delta = 10^{-6}$일 때 $E$의 가장 작은 값을 구하여라. 국소 절단오차가 $\dfrac{h}{2}$ 이하인 방법에서 같은 $\delta$로 얻는 가장 작은 상한과 견주어라.
3. $\delta$가 $\dfrac{1}{1000}$배가 되면 2의 두 가장 작은 상한은 각각 몇 배가 되는가?
:::

:::solution
**1.** $\delta = 2Ah_0^3$이므로
$$
\begin{aligned}
&E(h) - 3Ah_0^2 \\
&\quad = \frac{A}{h}\bigl(h^3 - 3h_0^2h + 2h_0^3\bigr)
\end{aligned}
$$
이고, $(h - h_0)^2(h + 2h_0) = h^3 - 3h_0^2h + 2h_0^3$이다. 오른쪽은 $0$ 이상이고 $h = h_0$일 때만 $0$이다. 따라서 $E$는 $h = h_0$에서만 가장 작고 그 값은 $3Ah_0^2$이다.

**2.** $h_0 = \sqrt[3]{10^{-6}} = 10^{-2}$이고 가장 작은 값은 $\dfrac{3}{2} \cdot 10^{-4}$이다. 국소 절단오차가 $\dfrac{h}{2}$ 이하이면 수렴 항목의 (6)을 $M = 1$로 써서 $\sqrt{2 \cdot 10^{-6}} = \sqrt{2} \cdot 10^{-3}$이고, $h = \sqrt{2} \cdot 10^{-3}$에서 얻는다. $\dfrac{3}{2} \cdot 10^{-4} < 10^{-3}$이므로 앞의 상한이 더 작고, 걸음은 $7$배 넘게 크다.

**3.** $h_0$이 $\dfrac{1}{10}$배가 되므로 $3Ah_0^2$은 $\dfrac{1}{100}$배가 된다. $\sqrt{2M\delta}$는 $\dfrac{1}{\sqrt{1000}}$배, 곧 약 $\dfrac{1}{32}$배가 된다. 이것은 모두 상한의 비교이고 실제 오차의 값은 아니다.
:::

:::exercise[안쪽 점이 둘인 격자의 세 차분법]
$J = 3$이고 $f(x_1) = 1$, $f(x_0) = f(x_2) = f(x_3) = 0$이라 하자. 양함수, 음함수, 크랭크–니컬슨 차분법의 값을 차례로 $U_{j,m}$, $V_{j,m}$, $Z_{j,m}$으로 쓴다([[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]], [[implicit-scheme-for-the-heat-equation|열방정식의 음함수 차분법과 크랭크–니컬슨 차분법]]). $r$은 격자비이다.

1. 모든 $m$에서 다음을 보여라.
   $$
   \begin{aligned}
   2U_{1,m} &= (1 - r)^m + (1 - 3r)^m, \\
   2U_{2,m} &= (1 - r)^m - (1 - 3r)^m
   \end{aligned}
   $$
2. $U_{1,m}$과 $U_{2,m}$이 모두 $0$으로 수렴하는 $r$을 모두 구하여라. 그 가운데 $U_{1,1} < 0$인 $r$은 무엇인가?
3. $V_{1,m}$, $V_{2,m}$을 구하고, $m \ge 1$이면 두 값이 모두 양수임을 보여라.
4. $Z_{1,1}$과 $Z_{2,1}$을 구하고, $Z_{1,1} < 0$인 $r$을 모두 구하여라.
:::

:::solution
안쪽 점의 값을 $\mathbb{R}^2$의 벡터로 적으면 시작은 $(1, 0) = \dfrac{1}{2}(1, 1) + \dfrac{1}{2}(1, -1)$이다. 크기가 $2$인 이산 라플라스 행렬 $A = \begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$에서 $(1, 1)$과 $(1, -1)$은 각각 고윳값 $1$과 $3$에 속하는 고유벡터이다.

**1.** 양함수 차분법의 한 걸음은 안쪽 값의 벡터에 $I_2 - rA$를 곱하는 것이다. $(1, 1)$은 $1 - r$배, $(1, -1)$은 $1 - 3r$배가 되므로 $m$번 곱하면 주어진 식이 된다.

**2.** 두 값의 합과 차가 $(1 - r)^m$과 $(1 - 3r)^m$이므로, 두 값이 모두 $0$으로 수렴하는 것은 정확히 $|1 - r| < 1$이고 $|1 - 3r| < 1$일 때이다. $r > 0$이므로 $r < \dfrac{2}{3}$이다. 음함수 차분법 항목의 (5)의 (iii)이 주는 조건 $2r\left(\cos\dfrac{\pi}{6}\right)^2 = \dfrac{3r}{2} < 1$과 같다. $U_{1,1} = 1 - 2r$이므로 음수가 되는 것은 $\dfrac{1}{2} < r < \dfrac{2}{3}$일 때이다. 이 $r$에서는 처음 값이 모두 $0$ 이상인데 음수가 나오지만, $m$이 커지면 $0$으로 간다.

**3.** 음함수 차분법 항목의 (1)에 의해 한 걸음은 $(I_2 + rA)^{-1}$을 곱하는 것이고, 두 고유벡터는 각각 $\dfrac{1}{1 + r}$배, $\dfrac{1}{1 + 3r}$배가 된다. 따라서
$$
\begin{aligned}
2V_{1,m} &= \frac{1}{(1 + r)^m} + \frac{1}{(1 + 3r)^m}, \\
2V_{2,m} &= \frac{1}{(1 + r)^m} - \frac{1}{(1 + 3r)^m}
\end{aligned}
$$
이다. $1 < 1 + r < 1 + 3r$이므로 $m \ge 1$이면 둘 다 양수이다.

**4.** 같은 항목의 (6)의 식은 안쪽 값의 벡터에 대하여 $\left(I_2 + \dfrac{r}{2}A\right)Z_{m+1} = \left(I_2 - \dfrac{r}{2}A\right)Z_m$이다. 두 고유벡터는 각각 $\alpha = \dfrac{2 - r}{2 + r}$배, $\beta = \dfrac{2 - 3r}{2 + 3r}$배가 된다. $Z_{1,1} = \dfrac{\alpha + \beta}{2}$, $Z_{2,1} = \dfrac{\alpha - \beta}{2}$이므로 통분하면
$$
\begin{aligned}
Z_{1,1} &= \frac{4 - 3r^2}{(2 + r)(2 + 3r)}, \\
Z_{2,1} &= \frac{4r}{(2 + r)(2 + 3r)}
\end{aligned}
$$
이다. $Z_{1,1} < 0$인 것은 정확히 $3r^2 > 4$, 곧 $r > \dfrac{2}{\sqrt{3}}$일 때이다. 이 경계는 약 $1.155$이다. $Z_{2,1}$은 늘 양수이다.
:::
