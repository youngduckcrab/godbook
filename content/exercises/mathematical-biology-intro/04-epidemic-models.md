---
written_by: Claude
status: reviewed
sources:
  - ref: britton-pardoux-stochastic-epidemics
    loc: "4.2.5절 Time of extinction in the SIRS model, (4.2.17) 과 그 아래 (p.83) — 문제 '회복한 사람이 다시 걸릴 수 있을 때'와 같은 발상(결정론적 SIRS 모형과 두 평형점)"
added: 2027-01-01
---

:::exercise[두 처음 상태의 비교]
$\beta = 3$, $\gamma = 1$인 SIR 모형을 생각하자. 비율과 상수는 모두 계산을 보이려고 만든 것이다.

1. $x = (0.9, 0.1, 0)$일 때 $I$의 최댓값을 구하고, $0.05 < S_\infty < 0.06$임을 보여라.
2. $x = (0.3, 0.1, 0.6)$일 때 $I$가 언제 가장 큰지 말하고, $0.13 < S_\infty < 0.14$임을 보여라.
:::

:::solution
$\mathcal{R} = 3$이다.

**1.** $\mathcal{R}x_1 = 2.7 > 1$이므로 [[sir-epidemic-model|SIR 모형]]의 (4)의 (ii)에 의해 최댓값은
$$
\begin{aligned}
&x_1 + x_2 - \frac{1 + \ln(\mathcal{R}x_1)}{\mathcal{R}} \\
&\quad = 1 - \frac{1 + \ln 2.7}{3}
\end{aligned}
$$
이고 약 $0.336$이다. $S$가 $\frac13$이 되는 때에 그렇다.

[[final-size-equation|최종 규모 방정식]]의 (1)에 의해 $S_\infty$는 $0 < y \le 0.9$에서
$$
h(y) = \ln\frac{0.9}{y} - 3(1 - y)
$$
의 하나뿐인 근이다. $h(0.05) = \ln 18 - 2.85$는 약 $0.040$으로 양수이고, $h(0.06) = \ln 15 - 2.82$는 약 $-0.112$로 음수이다. $h$는 연속이므로 [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $0.05$와 $0.06$ 사이에 근이 있고, 근은 하나뿐이므로 그것이 $S_\infty$이다.

**2.** $\mathcal{R}x_1 = 0.9 \le 1$이므로 SIR 모형의 (4)의 (i)에 의해 $0 \le t$에서 $I$는 순감소한다. 따라서 $I$는 처음에 가장 크고 그 값은 $0.1$이다. 이번에는
$$
h(y) = \ln\frac{0.3}{y} - 3(0.4 - y)
$$
의 근을 찾는다. $h(0.13)$은 약 $0.026$으로 양수이고 $h(0.14)$는 약 $-0.018$로 음수이므로 1과 같은 이유로 $0.13 < S_\infty < 0.14$이다.

$I$가 처음부터 줄어도 새로 걸리는 사람이 없는 것은 아니다. 2에서도 $S$는 $0.3$에서 $0.14$ 아래까지 내려간다.
:::

:::exercise[최종 규모에서 기초 재생산수로]
$0 < z < 1$이라 하자.

1. $1 - z = \exp(-\mathcal{R}z)$인 양수 $\mathcal{R}$이 정확히 하나 있고 그것이 $1$보다 큼을 보여라. 그 $\mathcal{R}$을 $z$의 식으로 나타내어라.
2. $z = \frac12$과 $z = \frac34$일 때 $\mathcal{R}$을 구하여라. 수는 만든 것이다.
3. 처음에 걸린 비율이 $\varepsilon$($0 < \varepsilon < z$)이고 회복한 사람이 없었으며, 끝날 때까지 한 번이라도 걸린 비율이 $z$라 하자. 이때의 $\mathcal{R}$을 구하고, 1의 식을 대신 쓰면 크게 나오는지 작게 나오는지 말하여라.
4. 3에서 $\mathcal{R} > 1$이라고 할 수 있는가?
:::

:::solution
**1.** 양쪽에 로그를 쓰면 $\ln(1 - z) = -\mathcal{R}z$이므로
$$
\mathcal{R} = \frac{-\ln(1 - z)}{z}
$$
하나뿐이고, $0 < 1 - z < 1$이므로 이 수는 양수이다. [[final-size-equation|최종 규모 방정식]]의 (2)의 (i)에 의해 $\mathcal{R} \le 1$이면 그 방정식의 해는 $0$뿐이다. $z \ne 0$이 해이므로 $\mathcal{R} > 1$이다.

**2.** $z = \frac12$이면 $\mathcal{R} = 2\ln 2$로 약 $1.386$이고, $z = \frac34$이면 $\mathcal{R} = \frac43\ln 4 = \frac83\ln 2$로 약 $1.848$이다.

**3.** 처음 상태는 $(1 - \varepsilon, \varepsilon, 0)$이고 한 번이라도 걸린 비율은 $1 - S_\infty$이다. 최종 규모 방정식의 (3)에 의해 $1 - z = (1 - \varepsilon)\exp(-\mathcal{R}z)$이므로
$$
\begin{aligned}
\mathcal{R} &= \frac1z\ln\frac{1 - \varepsilon}{1 - z} \\
&= \frac{-\ln(1 - z)}{z} + \frac{\ln(1 - \varepsilon)}{z}
\end{aligned}
$$
이다. $\varepsilon < z$이므로 이것은 양수이다. $\ln(1 - \varepsilon) < 0$이므로 1의 식은 실제보다 큰 수를 준다.

**4.** 할 수 없다. $z = \frac12$, $\varepsilon = \frac25$이면 $\mathcal{R} = 2\ln\frac65$이고, [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln\frac65 < \frac15$이므로 $\mathcal{R} < \frac25$이다. 처음에 걸린 비율이 크면 $\mathcal{R}$이 작아도 최종 규모는 클 수 있다.
:::

:::exercise[문턱 아래에서 새로 걸리는 비율]
SIR 모형에서 $x \in M$이고 $x_1$과 $\varepsilon = x_2$가 양수라 하자. $q = x_1 - S_\infty$는 시각 $0$ 뒤에 새로 걸리는 비율이다.

1. $q = x_1\bigl(1 - \exp(-\mathcal{R}(q + \varepsilon))\bigr)$임을 보여라.
2. $\mathcal{R}x_1 < 1$이면 다음이 성립함을 보여라.
   $$
   q < \frac{\mathcal{R}x_1}{1 - \mathcal{R}x_1}\,\varepsilon
   $$
3. $\mathcal{R}x_1 = 1$이면
   $$
   q \ge \sqrt{\frac{2\varepsilon}{\mathcal{R}}} - \varepsilon
   $$
   임을 보여라. 이때 $q \le C\varepsilon$이 늘 성립하는 상수 $C$가 있는가?
:::

:::solution
**1.** $x_1 + x_2 + x_3 = 1$이므로 $1 - S_\infty - x_3 = x_1 + \varepsilon - S_\infty = q + \varepsilon$이다. [[sir-epidemic-model|SIR 모형]]의 (3)에 의해 $S_\infty = x_1\exp(-\mathcal{R}(q + \varepsilon))$이고, 이것을 $q = x_1 - S_\infty$에 넣으면 된다.

**2.** $S_\infty < x_1$이므로(SIR 모형의 (3)의 (iii)) $q > 0$이다. $s = \mathcal{R}(q + \varepsilon)$은 양수이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $1 - \exp(-s) < s$이다. 따라서 1에서
$$
q < \mathcal{R}x_1(q + \varepsilon)
$$
이고, $(1 - \mathcal{R}x_1)q < \mathcal{R}x_1\varepsilon$이다. $1 - \mathcal{R}x_1$이 양수이므로 나누면 된다.

**3.** 먼저 $s \ge 0$에서 $\exp(-s) \le 1 - s + \frac{s^2}{2}$임을 보이자. $k(s) = 1 - s + \frac{s^2}{2} - \exp(-s)$라 하면 $k(0) = 0$이고 $k'(s) = -1 + s + \exp(-s) \ge 0$이다(지수함수의 덧셈 법칙의 (4)). [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $k$는 단조증가이므로 $k(s) \ge 0$이다.

$\mathcal{R}x_1 = 1$이므로 1의 양쪽에 $\mathcal{R}$을 곱하면 $\mathcal{R}q = 1 - \exp(-s)$이다. $\mathcal{R}q = s - \mathcal{R}\varepsilon$이므로
$$
\mathcal{R}\varepsilon = s - 1 + \exp(-s) \le \frac{s^2}{2}
$$
이고 $s \ge \sqrt{2\mathcal{R}\varepsilon}$이다. 따라서
$$
q = \frac{s}{\mathcal{R}} - \varepsilon \ge \sqrt{\frac{2\varepsilon}{\mathcal{R}}} - \varepsilon
$$
이다.

$\mathcal{R} > 1$을 정하고 $x = \left(\frac1{\mathcal{R}}, \varepsilon, 1 - \frac1{\mathcal{R}} - \varepsilon\right)$에서 $\varepsilon$을 $0$에 가깝게 하면 $\frac q\varepsilon \ge \sqrt{\frac{2}{\mathcal{R}\varepsilon}} - 1$은 얼마든지 커진다. 그래서 그런 $C$는 없다. 문턱 아래에서는 새로 걸리는 비율이 $\varepsilon$의 상수배로 묶이지만, 문턱에서는 $\sqrt\varepsilon$ 정도로 훨씬 크다.
:::

:::exercise[SIS 모형을 로지스틱 방정식으로 읽기]
$1 < \mathcal{R} = \beta/\gamma$인 SIS 모형에서 감염된 비율의 방정식은 $y' = \beta y(1 - y) - \gamma y$이다.

1. 이 식은 로지스틱 방정식이다. 성장률과 환경 수용력을 $\beta$, $\gamma$로 나타내어라.
2. $0 < y_0 < \frac12\left(1 - \frac1{\mathcal{R}}\right)$일 때 감염된 비율이 가장 빨리 늘어나는 때의 비율과 그 빠르기를 구하여라.
3. $\beta = 3$, $\gamma = 1$, $y_0 = \frac16$일 때 해의 식, 극한, 가장 빨리 늘어나는 시각을 구하여라.
4. $\beta = \gamma = 3$, $y_0 = \frac16$이면 비율이 처음의 반이 되는 시각은 언제인가? 다시 그 반이 되는 데는 얼마나 걸리는가? 수는 만든 것이다.
:::

:::solution
**1.**
$$
\begin{aligned}
&\beta y(1 - y) - \gamma y \\
&\quad = (\beta - \gamma)y\Bigl(1 - \frac{y}{(\beta - \gamma)/\beta}\Bigr)
\end{aligned}
$$
이고 $\beta > \gamma$이므로, 성장률이 $r = \beta - \gamma$이고 환경 수용력이 $K = 1 - \frac{\gamma}{\beta} = 1 - \frac{1}{\mathcal{R}}$인 로지스틱 방정식이다.

**2.** [[logistic-growth-equation|로지스틱 방정식과 그 해]]의 (3)에 의해 비율이 $\frac K2 = \frac12\left(1 - \frac1{\mathcal{R}}\right)$일 때 가장 빠르고, 그 빠르기는 $\dfrac{rK}{4} = \dfrac{(\beta - \gamma)^2}{4\beta}$이다. $y_0 < \frac K2$이므로 그 시각은 양수이다.

**3.** $r = 2$, $K = \frac23$이다. 로지스틱 방정식과 그 해의 (1)에 의해
$$
\begin{aligned}
u(t) &= \frac{\frac23 \cdot \frac16}{\frac16 + \frac12\exp(-2t)} \\
&= \frac{2}{3 + 9\exp(-2t)}
\end{aligned}
$$
이고 $\frac23$로 수렴한다. 가장 빠른 시각은
$$
t_0 = \frac12\ln\frac{2/3 - 1/6}{1/6} = \frac{\ln 3}{2}
$$
이다. 그때의 비율은 $\frac13$, 빠르기도 $\frac{4}{12} = \frac13$이다. [[sis-epidemic-model|SIS 모형]]의 (2)에 넣어도 같은 식이 나온다.

**4.** $\mathcal{R} = 1$이므로 $K$가 $0$이 되어 로지스틱 방정식으로 읽을 수 없다. SIS 모형의 (3)의 (ii)에 의해
$$
u(t) = \frac{1/6}{1 + t/2} = \frac{1}{6 + 3t}
$$
이다. $u(t) = \frac1{12}$인 때는 $t = 2$이고 $u(t) = \frac1{24}$인 때는 $t = 6$이다. 처음 반이 되는 데는 $2$, 다시 반이 되는 데는 $4$가 걸린다. 지수함수로 줄 때와 달리 반이 되는 데 걸리는 시간이 갈수록 길어진다.
:::

:::exercise[회복한 사람이 다시 걸릴 수 있을 때]
$\beta$, $\gamma$, $\omega$는 양수이다. SIR 모형에서 회복한 사람이 비율 $\omega$로 다시 걸릴 수 있는 사람이 된다고 하자. 감염된 비율을 $x_1$, 걸릴 수 있는 비율을 $x_2$라 하고 회복한 비율을 $1 - x_1 - x_2$로 두면
$$
\begin{aligned}
x_1' &= \beta x_1x_2 - \gamma x_1, \\
x_2' &= \omega(1 - x_1 - x_2) - \beta x_1x_2
\end{aligned}
$$
이다. $E_0 = (0, 1)$이고 $\mathcal{R} = \beta/\gamma$라 하자.

1. $\mathcal{R} < 1$이면 $E_0$이 점근 안정이고 $\mathcal{R} > 1$이면 불안정임을 보여라.
2. 첫 좌표가 양수인 평형점을 구하여라. 그것은 언제 있는가?
3. 2의 평형점이 점근 안정임을 보여라.
4. $\omega$가 $0$에 다가갈 때와 한없이 커질 때 2의 평형점의 첫 좌표의 극한을 구하고, 어떤 모형이 떠오르는지 말하여라.
:::

:::solution
오른쪽 성분이 다항식이므로 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정이 성립한다. 점 $(x_1, x_2)$에서의 야코비 행렬은
$$
\begin{pmatrix} \beta x_2 - \gamma & \beta x_1 \\ -\omega - \beta x_2 & -\omega - \beta x_1 \end{pmatrix}
$$
이다.

**1.** $E_0$은 평형점이고 거기에서의 야코비 행렬은
$$
\begin{pmatrix} \beta - \gamma & 0 \\ -\omega - \beta & -\omega \end{pmatrix}
$$
이다. $F = \begin{pmatrix} \beta \end{pmatrix}$, $V = \begin{pmatrix} \gamma \end{pmatrix}$, $C = \begin{pmatrix} -\omega - \beta \end{pmatrix}$, $H = \begin{pmatrix} -\omega \end{pmatrix}$로 두면 [[next-generation-threshold|차세대 행렬과 문턱]]의 (3)의 꼴이다. $V$는 정칙 M-행렬이고 $H$의 근은 $-\omega < 0$이며, 그 항목의 (1)에 의해 $(F, V)$의 기초 재생산수는 $\beta/\gamma = \mathcal{R}$이다. (3)에서 결론이 나온다. $\mathcal{R}$은 $\omega$에 기대지 않는다.

**2.** $x_1 \ne 0$이면 첫 식에서 $x_2 = \frac\gamma\beta = \frac1{\mathcal{R}}$이다. 이것을 둘째 식에 넣으면 $\beta x_1x_2 = \gamma x_1$이므로
$$
\omega\Bigl(1 - \frac1{\mathcal{R}}\Bigr) = (\omega + \gamma)x_1
$$
이다. 따라서 첫 좌표가 $0$이 아닌 평형점은
$$
E^* = \Bigl(\frac{\omega}{\omega + \gamma}\Bigl(1 - \frac1{\mathcal{R}}\Bigr),\ \frac1{\mathcal{R}}\Bigr)
$$
이고, 첫 좌표가 양수인 것은 정확히 $\mathcal{R} > 1$일 때이다. $\mathcal{R} = 1$이면 이 점은 $E_0$과 같다.

**3.** $\mathcal{R} > 1$이고 $E^* = (I^*, S^*)$라 하자. $\beta S^* = \gamma$이므로 야코비 행렬은
$$
\begin{pmatrix} 0 & \beta I^* \\ -\omega - \gamma & -\omega - \beta I^* \end{pmatrix}
$$
이다. 대각합 $-\omega - \beta I^*$는 음수이고 행렬식 $\beta I^*(\omega + \gamma)$는 양수이다. [[stability-of-planar-linear-systems|평면 선형 연립 방정식의 점근 안정 판정]]의 (1)에 의해 모든 복소수 근의 실수부가 음수이므로, [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (1)에 의해 $E^*$는 점근 안정이다.

**4.** $\omega$가 $0$에 다가가면 $\frac{\omega}{\omega + \gamma}$가 $0$으로 수렴하므로 첫 좌표도 $0$으로 수렴한다. 회복한 사람이 다시 걸리지 않는 SIR 모형에서는 감염된 비율이 $0$으로 간다. $\omega$가 한없이 커지면 첫 좌표는 $1 - \frac1{\mathcal{R}}$로 수렴한다. 회복하면 곧바로 다시 걸릴 수 있는 [[sis-epidemic-model|SIS 모형]]의 양수인 평형점과 같은 값이다. 이것은 평형점의 식을 견준 것이고, 해가 서로 가까워진다는 주장은 아니다.
:::

:::exercise[남에게 옮기는 두 단계]
감염된 사람이 첫째 단계를 거쳐 둘째 단계로 가고, 두 단계에서 모두 남에게 옮긴다고 하자. $\beta_1$, $\beta_2$, $\sigma$, $\gamma$는 양수이고
$$
\begin{aligned}
F &= \begin{pmatrix} \beta_1 & \beta_2 \\ 0 & 0 \end{pmatrix}, \\
V &= \begin{pmatrix} \sigma & 0 \\ -\sigma & \gamma \end{pmatrix}
\end{aligned}
$$
이다. $p = \beta_1/\sigma$, $q = \beta_2/\gamma$로 쓴다.

1. $V$가 정칙 M-행렬임을 보이고 $(F, V)$의 기초 재생산수 $\mathcal{R}$을 구하여라.
2. 단계를 옮겨 가는 것도 "새 감염"으로 세어
   $$
   \begin{aligned}
   F' &= \begin{pmatrix} \beta_1 & \beta_2 \\ \sigma & 0 \end{pmatrix}, \\
   V' &= \begin{pmatrix} \sigma & 0 \\ 0 & \gamma \end{pmatrix}
   \end{aligned}
   $$
   로 나누면, $F'(V')^{-1}$은 레슬리 행렬이 됨을 보여라. 그 스펙트럼 반지름 $\mathcal{R}'$을 구하여라.
3. $\mathcal{R}$과 $\mathcal{R}'$이 $1$의 같은 쪽에 있음을 레슬리 행렬의 성질로 보여라.
4. $\beta_1 = 2$, $\sigma = 2$, $\beta_2 = 1$, $\gamma = \frac12$일 때 두 수를 구하여라. 수는 만든 것이다.
:::

:::solution
**1.** $V$의 대각성분이 아닌 성분은 $0$과 $-\sigma$로 $0$ 이하이다. $x = \left(1, \frac{2\sigma}{\gamma}\right)$는 $x > 0$이고 $Vx = (\sigma, -\sigma + 2\sigma) = (\sigma, \sigma) > 0$이므로 [[m-matrix|정칙 M-행렬]]의 (1)에 의해 $V$는 정칙 M-행렬이다.

$a = (1, 0)$, $b = (\beta_1, \beta_2)$라 하면 $F$의 $(i, j)$ 성분은 $a_ib_j$이다. $Vy = a$를 풀면 $y_1 = \frac1\sigma$, $y_2 = \frac{\sigma y_1}{\gamma} = \frac1\gamma$이므로 [[next-generation-matrix-examples|차세대 행렬의 예]]의 (1)에 의해
$$
\mathcal{R} = \langle b, V^{-1}a \rangle = \frac{\beta_1}{\sigma} + \frac{\beta_2}{\gamma} = p + q
$$
이다. 각 단계에 머무는 동안 옮기는 몫을 더한 것이다.

**2.** $V'$은 대각성분이 양수인 대각행렬이므로 정칙 M-행렬이고
$$
F'(V')^{-1} = \begin{pmatrix} p & q \\ 1 & 0 \end{pmatrix}
$$
이다. 이것은 번식률이 $p$, $q$이고 생존율이 $1$인 [[leslie-matrix|레슬리 행렬]]이다. 그 항목의 (3)에 의해 $\mathcal{R}'$은
$$
\frac{p}{\lambda} + \frac{q}{\lambda^2} = 1
$$
의 하나뿐인 양수인 근이다. 곧 $\lambda^2 - p\lambda - q = 0$의 양수인 근이므로
$$
\mathcal{R}' = \frac{p + \sqrt{p^2 + 4q}}{2}
$$
이다.

**3.** 2의 레슬리 행렬에서 $l_1 = l_2 = 1$이므로 그 항목의 (4)의 $R_0$는 $p + q = \mathcal{R}$이다. 같은 (4)에 의해 $\mathcal{R}' > 1$, $\mathcal{R}' = 1$, $\mathcal{R}' < 1$인 것은 각각 정확히 $\mathcal{R} > 1$, $\mathcal{R} = 1$, $\mathcal{R} < 1$일 때이다. $F - V = F' - V'$이므로 [[next-generation-threshold|차세대 행렬과 문턱]]의 (2)에서도 같은 결론이 나온다.

**4.** $p = 1$, $q = 2$이므로 $\mathcal{R} = 3$이고 $\mathcal{R}' = \frac{1 + 3}{2} = 2$이다. 두 수는 다르지만 모두 $1$보다 크다.
:::

:::exercise[정칙 M-행렬의 합]
1. 정칙 M-행렬 $V$와 $W$에 대하여 $Vx > 0$이고 $Wx > 0$인 $x > 0$이 있으면 $V + W$도 정칙 M-행렬임을 보여라.
2. $V = \begin{pmatrix} 1 & -2 \\ -\frac14 & 1 \end{pmatrix}$가 정칙 M-행렬이고 $V^T$도 그러함을 보여라.
3. $V + V^T$는 정칙 M-행렬이 아님을 보여라.
4. 정칙 M-행렬에 대각성분이 $0$ 이상인 대각행렬을 더하면 어떻게 되는가?
:::

:::solution
**1.** $V + W$의 대각성분이 아닌 성분은 $0$ 이하인 두 수의 합이므로 $0$ 이하이다. 또 $(V + W)x = Vx + Wx > 0$이다. [[m-matrix|정칙 M-행렬]]의 (1)의 (라)가 성립하므로 $V + W$는 정칙 M-행렬이다.

**2.** 대각성분이 아닌 성분은 $-2$와 $-\frac14$로 $0$ 이하이고, $x = (3, 1)$이면 $Vx = \left(1, \frac14\right) > 0$이다. 그러므로 $V$는 정칙 M-행렬이고, 그 항목의 (3)의 (i)에 의해 $V^T$도 정칙 M-행렬이다.

**3.**
$$
V + V^T = \begin{pmatrix} 2 & -\frac94 \\ -\frac94 & 2 \end{pmatrix}
$$
이고 $y = (1, 1)$이면 $(V + V^T)y = -\frac14y$이다. $V + V^T$가 정칙 M-행렬이라고 하자. 그러면 역행렬이 있고 그 성분은 모두 $0$ 이상이다. 위 식의 양쪽에 역행렬을 곱하면 $y = -\frac14(V + V^T)^{-1}y$인데, 오른쪽은 모든 성분이 $0$ 이하이고 왼쪽은 모두 $1$이므로 모순이다.

1과 견주면, $Vx > 0$이고 $V^Tx > 0$인 $x > 0$은 없다. 실제로 $Vx > 0$이면 $x_1 > 2x_2$이고 $V^Tx > 0$이면 $x_2 > 2x_1$이므로 함께 성립할 수 없다.

**4.** 더한 행렬을 $E$라 하면 $V + E$의 대각성분이 아닌 성분은 $V$의 것과 같고 $V \le V + E$이다. 정칙 M-행렬의 (3)의 (ii)에 의해 $V + E$는 정칙 M-행렬이고 $(V + E)^{-1} \le V^{-1}$이다. $E = O$이면 $V$ 그대로이다.
:::

:::exercise[드나드는 빠르기와 평형 비율]
$0 < \gamma < \beta$를 정해 두고, 출생과 사망이 있는 SIR 모형에서 $\mu$만 바꾸어 보자.

1. 감염된 비율이 양수인 평형점이 있는 $\mu$의 범위를 구하고, 그 평형점의 감염된 비율 $I^*(\mu)$가
   $$
   I^*(\mu) = \frac{\mu}{\gamma + \mu} - \frac{\mu}{\beta}
   $$
   임을 보여라.
2. 그 범위에서 $I^*(\mu)$가 가장 큰 $\mu$와 최댓값을 구하여라.
3. 범위의 양 끝에 다가갈 때 $I^*(\mu)$의 극한을 구하여라.
4. $\beta = 4$, $\gamma = 1$일 때 2의 답을 적어라. 수는 만든 것이다.
:::

:::solution
**1.** $\mathcal{R} = \dfrac{\beta}{\gamma + \mu}$이다. [[sir-with-births-and-deaths|출생과 사망이 있는 SIR 모형]]의 (2)에 의해 감염된 비율이 양수인 평형점이 있는 것은 정확히 $\mathcal{R} > 1$일 때, 곧 $0 < \mu < \beta - \gamma$일 때이고, 그 비율은
$$
\begin{aligned}
I^*(\mu) &= \frac{\mu(\mathcal{R} - 1)}{\beta} \\
&= \frac{\mu}{\gamma + \mu} - \frac\mu\beta
\end{aligned}
$$
이다.

**2.** $\dfrac{\mu}{\gamma + \mu} = 1 - \dfrac{\gamma}{\gamma + \mu}$이므로 도함수는
$$
\frac{\gamma}{(\gamma + \mu)^2} - \frac1\beta
$$
이다. 이것은 $\gamma + \mu < \sqrt{\beta\gamma}$이면 양수, $\gamma + \mu > \sqrt{\beta\gamma}$이면 음수이다. $\gamma < \sqrt{\beta\gamma} < \beta$이므로 $\mu_0 = \sqrt{\beta\gamma} - \gamma$는 범위 안에 있다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $I^*$는 $\mu_0$까지 순증가하고 그 뒤로 순감소하므로 $\mu_0$에서 가장 크다. 최댓값은
$$
\begin{aligned}
I^*(\mu_0) &= 1 - \frac{\gamma}{\sqrt{\beta\gamma}} - \frac{\sqrt{\beta\gamma} - \gamma}{\beta} \\
&= 1 - 2\sqrt{\frac\gamma\beta} + \frac\gamma\beta \\
&= \Bigl(1 - \sqrt{\frac\gamma\beta}\Bigr)^2
\end{aligned}
$$
이다.

**3.** $\mu$가 $0$에 다가가면 두 항이 모두 $0$으로 수렴하므로 극한은 $0$이다. $\mu$가 $\beta - \gamma$에 다가가면 $\frac{\beta - \gamma}{\beta} - \frac{\beta - \gamma}{\beta} = 0$으로 수렴한다. 앞의 끝에서는 새로 태어나는 걸릴 수 있는 사람이 적고, 뒤의 끝에서는 $\mathcal{R}$이 $1$에 다가간다.

**4.** $\mu_0 = 2 - 1 = 1$이고 최댓값은 $\left(1 - \frac12\right)^2 = \frac14$이다.
:::
