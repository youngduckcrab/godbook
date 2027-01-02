---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[손으로 하는 크랭크–니컬슨 한 걸음]
[[crank-nicolson-for-the-schrodinger-equation|슈뢰딩거 방정식의 크랭크–니컬슨 방법]]을 $\ell = 3$, $J = 3$, $V = 0$에 쓴다. 안쪽 점은 $x_1 = 1$, $x_2 = 2$ 둘이다. $(U^0_1, U^0_2) = (1, 0)$이라 하자.

1. $k = 2$로 한 걸음을 가서 $U^1$을 정확히 구하라. $|U^1_1|^2 + |U^1_2|^2$은 얼마인가?
2. 자리만 격자로 바꾼 방정식 $iy' = L_hy$의 해를 구하여 시각 $2$에서 $|y_2|^2$과 $|U^1_2|^2$을 견주어라.
3. 두 값이 다른 까닭을 진동수로 설명하라. 같은 항목의 (3)의 (i)의 한계는 이 차이를 허락하는가?
:::

:::solution
**1.** $h = 1$이고 안쪽의 두 값에 대한 $L_h$의 행렬은
$$
\begin{pmatrix}1 & -\frac12 \\ -\frac12 & 1\end{pmatrix}
$$
이다. 고유벡터 $(1, 1)$과 $(1, -1)$의 고윳값은 $\mu_1 = \frac12$, $\mu_2 = \frac32$이다((1)의 (ii)의 $2\sin^2\frac{n\pi}{6}$과 같다). $k = 2$이면
$$
\begin{aligned}
g_1 &= \frac{1 - \frac i2}{1 + \frac i2} = \frac{3 - 4i}{5}, \\
g_2 &= \frac{1 - \frac{3i}{2}}{1 + \frac{3i}{2}} = \frac{-5 - 12i}{13}
\end{aligned}
$$
이다. $(1, 0) = \frac12(1, 1) + \frac12(1, -1)$이므로
$$
\begin{aligned}
U^1_1 &= \frac{g_1 + g_2}{2} = \frac{7 - 56i}{65}, \\
U^1_2 &= \frac{g_1 - g_2}{2} = \frac{32 + 4i}{65}
\end{aligned}
$$
이다. $|U^1_1|^2 = \frac{49}{65}$, $|U^1_2|^2 = \frac{16}{65}$이고 합은 $1$이다.

**2.** $y(t) = \frac12e^{-it/2}(1, 1) + \frac12e^{-3it/2}(1, -1)$이므로
$$
\begin{aligned}
|y_2(t)|^2 &= \tfrac14\bigl|1 - e^{-it}\bigr|^2 \\
&= \Bigl(\sin\frac t2\Bigr)^2
\end{aligned}
$$
이다. $t = 2$이면 $0.7080\ldots$이다. 크랭크–니컬슨 방법의 값 $\frac{16}{65} = 0.2461\ldots$과는 크게 다르다. 합이 정확히 $1$인 것은 답이 맞다는 증거가 아니다.

**3.** (3)의 (i)에서 $\omega_1 = \arctan\frac12 = 0.4636\ldots$, $\omega_2 = \arctan\frac32 = 0.9827\ldots$이다. 두 점 사이를 오가는 빠르기를 정하는 것은 차이 $\omega_2 - \omega_1 = 0.5191\ldots$인데, 참값은 $\mu_2 - \mu_1 = 1$이다. 거의 반의 빠르기로 오간다. 한계는 $\frac{k^2\mu_1^3}{12} = \frac1{24}$과 $\frac{k^2\mu_2^3}{12} = \frac98$이고, 실제 차이 $0.0363\ldots$과 $0.5172\ldots$은 그 안이다. 한계는 걸음이 너무 크다는 것을 미리 알려 주고 있었다.

같은 시각까지 걸음을 줄여 계산하면 다음과 같다.

| 걸음 수 | $k$ | 둘째 점의 확률 |
|---|---|---|
| $1$ | $2$ | $0.2462$ |
| $2$ | $1$ | $0.5116$ |
| $4$ | $\frac12$ | $0.6499$ |
| $8$ | $\frac14$ | $0.6929$ |
| $16$ | $\frac18$ | $0.7042$ |

마지막 두 줄에서 오차가 약 $\frac14$로 주는 것이 $k^2$의 모습이다.
:::

:::exercise[곱할 때 점을 얼마나 더 놓아야 하나]
$1 \le M \le M'$인 정수를 잡고 $\mathcal{T}_M$의 함수의 곱을 점 $2M' + 1$개에서의 값으로 계산한다. 기호는 [[periodic-sobolev-spaces-and-trigonometric-interpolation|주기적 소볼레프 공간과 삼각다항식 보간]]의 것이다.

1. 모든 $f, g \in \mathcal{T}_M$에서 $P_MI_{M'}(fg) = P_M(fg)$인 것은 정확히 $2M' + 1 \ge 3M + 1$일 때임을 보여라.
2. 모든 $u \in \mathcal{T}_M$에서 $P_MI_{M'}(|u|^2u) = P_M(|u|^2u)$인 것은 정확히 $M' \ge 2M$일 때임을 보여라.
3. $M = 32$이면 1과 2에서 점이 각각 몇 개 이상이어야 하는가? [[split-step-method-for-the-nonlinear-schrodinger-equation|비선형 방정식의 분할 단계 방법]]에서 이만큼의 점을 쓰면 겹침이 모두 없어지는가?
:::

:::solution
$N' = 2M' + 1$로 쓴다. $|\nu| \le M$일 때 주기적 소볼레프 공간과 삼각다항식 보간의 (6)의 (iii)에 의해 $w = fg$의 $I_{M'}w$의 계수에서 $w$의 계수를 뺀 것은
$$
\sum_{l \ne 0}\widehat{w}(\nu + N'l)
$$
이다. $l \ne 0$이면 $|\nu + N'l| \ge N' - M$이다.

**1.** $fg \in \mathcal{T}_{2M}$이다. $N' \ge 3M + 1$이면 $|\nu + N'l| \ge 2M + 1$이어서 위의 합이 $0$이다. 거꾸로 $N' \le 3M$이라 하자. $f = g = e_M$이면 $fg = e_{2M}$이다. $\nu = 2M - N'$은 $N' \ge 2M + 1$에서 $\nu \le -1$이고 $N' \le 3M$에서 $\nu \ge -M$이므로 $|\nu| \le M$이다. 이 $\nu$에서 $e_{2M}$의 계수는 $0$인데 $I_{M'}$의 계수는 $1$이다. 빠른 파동이 느린 파동으로 잘못 읽힌다.

**2.** $|u|^2u = u\,u\,\overline{u} \in \mathcal{T}_{3M}$이다. $M' \ge 2M$이면 $N' - M \ge 3M + 1$이므로 합이 $0$이다. 거꾸로 $M' \le 2M - 1$이라 하고 $u = e_M + e_{-M}$을 넣자. $u$는 실수값이고
$$
\begin{aligned}
|u|^2u &= u^3 \\
&= e_{3M} + 3e_M + 3e_{-M} + e_{-3M}
\end{aligned}
$$
이다. $\nu = 3M - N'$으로 두면 $2M + 1 \le N' \le 4M - 1$에서 $|\nu| \le M - 1$이므로 $u^3$의 계수는 $0$이다. 그런데 위의 합에는 $l = 1$인 항 $\widehat{w}(3M) = 1$이 있고 다른 항은 모두 $0$ 이상이다. 따라서 $I_{M'}$의 계수는 $0$이 아니다.

**3.** 1에서는 $2M' + 1 \ge 97$이므로 점이 $97$개 이상, 2에서는 $M' \ge 64$이므로 $129$개 이상이어야 한다. 그러나 분할 단계 방법이 점마다 곱하는 것은 $|u|^2u$가 아니라 $\exp(-i\kappa t|u|^{2\sigma})$이다. 이것을 곱한 함수는 일반적으로 삼각다항식이 아니어서 계수가 끝없이 이어지므로, 점을 몇 개 놓더라도 겹침이 모두 없어진다고 말할 수 없다. 점을 늘리면 겹치는 계수가 작아질 뿐이다. 겹침이 있어도 그 항목의 (2)의 (iii)에 의해 질량은 정확히 보존되므로, 질량을 재는 것으로는 겹침을 찾을 수 없다.
:::

:::exercise[단수가 다른 룽게–쿠타 방법 가운데 고르기]
[[explicit-schemes-for-the-schrodinger-equation|양함수 방법이 안 되는 까닭과 되는 조건]]의 기호를 쓰고 $V = 0$이라 하자. $R_2(z) = 1 + z + \frac12z^2$, $R_3(z) = R_2(z) + \frac16z^3$이고 $U^{m+1} = R(-ikL_h)U^m$인 방법을 $R = R_2$, $R_3$에서 생각한다.

1. $y$가 실수일 때 $|R_2(-iy)|^2 = 1 + \frac{y^4}{4}$, $|R_3(-iy)|^2 = 1 - \frac{y^4}{12} + \frac{y^6}{36}$임을 보여라. 모든 $U^0$에서 노름이 늘지 않는 $k$의 조건을 각각 구하라.
2. $R_2$에서, $T > 0$이 정해졌을 때 $k \le h^{8/3}$이면 $t_m \le T$인 모든 $m$에서 $\lVert U^m \rVert_h \le e^{2T}\lVert U^0 \rVert_h$임을 보여라. $\lambda > 0$을 고정하고 $k = \lambda h^2$으로 줄이면 이런 한계가 없음도 보여라.
3. $\ell = 1$, $J = 200$, $T = 1$이다. $R_2$는 $k \le h^{8/3}$, $R_3$은 1의 조건, 4단 방법은 그 항목의 (3)의 (i)의 조건을 지켜야 한다고 하자. $L_h$를 곱하는 횟수를 견주어라.
:::

:::solution
**1.** $R_2(-iy) = 1 - \frac{y^2}{2} - iy$이므로 절댓값의 제곱은 $(1 - \frac{y^2}{2})^2 + y^2 = 1 + \frac{y^4}{4}$이다. $R_3(-iy) = 1 - \frac{y^2}{2} - i(y - \frac{y^3}{6})$이므로
$$
\begin{aligned}
&\Bigl(1 - \frac{y^2}{2}\Bigr)^2 + \Bigl(y - \frac{y^3}{6}\Bigr)^2 \\
&\quad = 1 + \Bigl(\frac14 - \frac13\Bigr)y^4 + \frac{y^6}{36}
\end{aligned}
$$
이다. $Z^n$의 성분은 걸음마다 $R(-ik\mu_n)$배가 되고 $Z^1, \dots, Z^{J-1}$은 정규직교 기저이므로, 노름이 늘지 않는 것은 정확히 모든 $n$에서 $|R(-ik\mu_n)| \le 1$일 때이다. $V = 0$이면 모든 $\mu_n > 0$이다. 따라서 $R_2$에서는 어떤 $k > 0$도 안 되고, $R_3$에서는 $\frac{y^6}{36} \le \frac{y^4}{12}$, 곧 $k\mu_* \le \sqrt3$이 조건이다.

**2.** $V_0 = 0$이므로 $\frac{1}{h^2} \le \mu_* \le \frac{2}{h^2}$이다. $1 + x \le e^x$에서
$$
\begin{aligned}
\lVert U^m \rVert_h &\le \Bigl(1 + \frac{(k\mu_*)^4}{4}\Bigr)^{m/2}\lVert U^0 \rVert_h \\
&\le \exp\Bigl(\frac{mk \cdot k^3\mu_*^4}{8}\Bigr)\lVert U^0 \rVert_h
\end{aligned}
$$
이다. $k \le h^{8/3}$이면 $k^3\mu_*^4 \le h^8 \cdot \frac{16}{h^8} = 16$이고 $mk \le T$이므로 지수는 $2T$ 이하이다.

$k = \lambda h^2$이면 $k\mu_* \ge \lambda$이다. $|\mu_n| = \mu_*$인 $n$에서 $U^0 = Z^n$으로 두면 $\lVert U^m \rVert_h \ge \bigl(1 + \frac{\lambda^4}{4}\bigr)^{m/2}$이고, $T$까지의 걸음 수는 $h \to 0$일 때 한없이 커지므로 공통의 한계가 없다.

**3.** $\mu_* = \frac{2}{h^2}\cos^2\frac{\pi}{400} = 79995.06\ldots$이다. 걸음 수는 $R_2$가 $200^{8/3}$ 이상, $R_3$이 $\mu_*/\sqrt3$ 이상, 4단이 $\mu_*/(2\sqrt2)$ 이상인 정수이다.

| 방법 | 걸음 수 | $L_h$를 곱하는 횟수 |
|---|---|---|
| $R_2$ | $1367981$ | $2735962$ |
| $R_3$ | $46186$ | $138558$ |
| 4단 | $28283$ | $113132$ |

한 걸음의 값이 비싼 4단이 전체로는 가장 싸다. 이 셈은 노름이 커지지 않게 하는 데 필요한 최소한이며 오차의 크기를 말하지 않는다. 걸음에 이런 조건이 없는 크랭크–니컬슨 방법은 한 걸음마다 연립방정식을 풀지만, 구하는 정밀도가 $k\mu_* \approx 2$인 걸음을 요구하지 않을 때에는 걸음을 훨씬 크게 잡을 수 있다.
:::

:::exercise[고른 힘에서 분해의 오차를 정확히 재기]
$F$는 실수이고 $\mathbf{L}^2(\mathbb{R}; \mathbb{C})$에서 $E(t) = \mathsf{M}_{\exp(itFx)}$, $U_0(t)$는 [[free-schrodinger-equation|자유 슈뢰딩거 군]], $U_F(t)$는 [[particle-in-a-uniform-field|고른 힘을 받는 입자]]의 (1)의 군이다. $k > 0$에 대하여
$$
\begin{aligned}
L_k &= E(k)U_0(k), \\
S_k &= E(\tfrac k2)U_0(k)E(\tfrac k2)
\end{aligned}
$$
로 둔다. 퍼텐셜 $-Fx$는 유계도 주기적도 아니므로 [[strang-splitting-for-the-schrodinger-equation|스트랭 분해 방법]]의 오차 어림을 쓸 수 없다. 대신 직접 계산한다.

1. $S_k = e^{iF^2k^3/24}U_F(k)$임을 보여라.
2. $t = nk$일 때 $\lVert S_k^nu - U_F(t)u \rVert$를 정확히 구하라. 위치의 분포 $|u|^2$에는 오차가 얼마나 있는가?
3. $\lVert u \rVert = 1$이고 $xu$가 $\mathbf{L}^2$에 있으며 $\mathsf{D}u$가 있다고 하자. $L_k^nu$의 평균 위치와 평균 운동량을 $U_F(t)u$의 것과 견주어라. $F = 2$, $k = 0.1$, $t = 1$에서 2와 3의 오차는 얼마인가?
:::

:::solution
$q$가 실수일 때 먼저
$$
\begin{aligned}
&U_0(t)\mathsf{M}_{\exp(iqx)} \\
&\quad = e^{-iq^2t/2}\,\mathsf{M}_{\exp(iqx)}\,\tau_{qt}\,U_0(t)
\end{aligned}
$$
를 보인다. [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (4)에 의해 $\exp(iqx)$를 곱하면 푸리에 변환은 $a = \frac{q}{2\pi}$만큼 옮겨진다. $\xi = a + \eta$로 쓰면
$$
\begin{aligned}
&-2\pi^2it\xi^2 = -\frac{iq^2t}{2} \\
&\quad - 2\pi i(qt)\eta - 2\pi^2it\eta^2
\end{aligned}
$$
이고, 가운데 항은 $qt$만큼의 평행이동, 마지막 항은 $U_0(t)$이다.

**1.** $q = \frac{Fk}{2}$, $t = k$로 쓰면 $qk = \frac{Fk^2}{2}$, $\frac{q^2k}{2} = \frac{F^2k^3}{8}$이므로
$$
\begin{aligned}
S_k &= e^{-iF^2k^3/8}\,\mathsf{M}_{\exp(ikFx)} \\
&\qquad \cdot \tau_{Fk^2/2}\,U_0(k)
\end{aligned}
$$
이다. $U_F(k)$에서는 첫 위상이 $e^{-iF^2k^3/6}$이고 나머지가 같다. $\frac16 - \frac18 = \frac1{24}$이므로 구하는 식이다.

**2.** $U_F$는 군이므로 $S_k^n = e^{i\varphi}U_F(t)$, $\varphi = \frac{nF^2k^3}{24} = \frac{F^2k^2t}{24}$이다. 따라서 오차는
$$
\begin{aligned}
|e^{i\varphi} - 1|\,\lVert u \rVert &= 2\Bigl|\sin\frac{F^2k^2t}{48}\Bigr|\,\lVert u \rVert
\end{aligned}
$$
이다. $k^2$의 크기이다. 오차는 모두 자리와 상관없는 위상에 있으므로 $|u|^2$에는 오차가 없다.

**3.** $L_k = E(\frac k2)S_kE(-\frac k2)$이므로 $L_k^n = E(\frac k2)S_k^nE(-\frac k2)$이다. $u$의 평균 위치와 평균 운동량을 $\overline{x}$, $\overline{p}$라 하자. $E(-\frac k2)u$의 평균 위치는 $\overline{x}$, 평균 운동량은 $\overline{p} - \frac{Fk}{2}$이다. $S_k^n$은 위상을 빼면 $U_F(t)$이므로 고른 힘을 받는 입자의 (2)에 의해 그 뒤의 평균은
$$
\begin{gathered}
\overline{x} + \Bigl(\overline{p} - \frac{Fk}{2}\Bigr)t + \frac12Ft^2, \\
\overline{p} - \frac{Fk}{2} + Ft
\end{gathered}
$$
이다. 마지막 $E(\frac k2)$은 위치의 평균을 바꾸지 않고 운동량의 평균에 $\frac{Fk}{2}$를 더한다. 따라서 $L_k^nu$의 평균 운동량은 정확하고 평균 위치는 $-\frac{Fkt}{2}$만큼 틀린다.

$F = 2$, $k = 0.1$, $t = 1$이면 스트랭 분해의 오차는 $2\sin\frac{1}{1200} = 0.001666\ldots$이고 그마저 위상에만 있다. 리 분해의 평균 위치는 참값보다 $0.1$ 작다. 두 방법은 처음과 끝에 반 걸음의 곱셈을 하느냐만 다르다.
:::

:::exercise[수치가 만든 무늬를 피하는 걸음]
[[split-step-method-for-the-nonlinear-schrodinger-equation|비선형 방정식의 분할 단계 방법]]을 $\sigma = 1$, 상수 해 $a = 1$의 둘레에서 쓴다. $|\nu| \le M$인 계수를 갖고 계산한다고 하자.

1. $\kappa = 1$이고 $M = 64$일 때, 같은 항목의 (5)의 (iii)이 보장하는 $k$의 범위를 구하라.
2. $\kappa = -1$이고 $M = 32$, $k \le \frac{2\pi}{M^2}$이라 하자. $1 \le \nu \le M$ 가운데 $G$가 절댓값이 $1$보다 큰 고윳값을 갖는 것은 $\nu = 1$뿐임을 보여라. 이것은 수치가 만든 것인가?
3. $\kappa = -1$, $M = 32$에서 $k = 0.01$과 $k = 0.0101$을 견주어라. 어느 쪽에 수치가 만든 성장이 있는가? 그때 어떤 $\nu$가 자라는가?
:::

:::solution
**1.** $\frac12k \cdot 64^2 + 2\arctan k < \pi$이다. 왼쪽은 $k$에 따라 순증가하고, 수치로 풀면 등호는 $k = 0.00153248\ldots$에서이다. 따라서 $k \le 0.00153$이면 된다.

**2.** $\gamma = -1$, $g = -2k$, $|\phi| = \arctan k$이다. (5)의 (ii)에 의해 고윳값의 절댓값이 $1$보다 큰 것은 정확히 어떤 정수 $n$에서
$$
n\pi < \frac{k\nu^2}{2} < n\pi + 2\arctan k
$$
일 때이다. $0 < \theta \le \frac{kM^2}{2} \le \pi$이므로 $n \ge 1$인 띠에는 들지 않고, $n < 0$인 띠의 오른쪽 끝은 $-\pi + 2\arctan k < 0$이므로 역시 아니다. $n = 0$이면 $\nu^2 < \frac{4\arctan k}{k}$이다. $0 < \arctan k < k$이므로 오른쪽은 $4$보다 작고 $\nu = 1$만 남는다. $k \le \frac{2\pi}{1024} < 1$에서 $\arctan k > \frac k4$이므로 $\nu = 1$은 실제로 든다.

이것은 수치가 만든 것이 아니다. [[modulational-instability-of-plane-waves|평면파의 변조 불안정]]의 (3)에서 $q^2 < 4$인 무늬는 방정식에서도 자라고, $q = 1$에서 그 빠르기는 $\sqrt{\frac12(2 - \frac12)} = \frac{\sqrt3}{2}$이다. 없애면 안 되는 성장이다.

**3.** 두 $k$ 모두 2의 한계 $\frac{2\pi}{1024} = 0.006135\ldots$보다 크므로 2는 아무것도 보장하지 않는다. $n = 1$인 띠는
$$
\frac{2\pi}{k} < \nu^2 < \frac{2\pi}{k} + \frac{4\arctan k}{k}
$$
이고, $n = 2$인 띠는 $\nu^2 > \frac{4\pi}{k} > 1024$이어서 볼 필요가 없다.

$k = 0.01$이면 $628.31 < \nu^2 < 632.32$인데 $25^2 = 625$, $26^2 = 676$이므로 그런 정수 $\nu$가 없다. $k = 0.0101$이면 $622.09 < \nu^2 < 626.10$이므로 $\nu = 25$가 든다. 대각합에서 계산한 걸음마다의 배율은 $1.00905$이고, 단위 시간의 빠르기로 고치면 $0.892$로 $\nu = 1$의 진짜 성장 $0.866$보다도 빠르다. $25^2 > 4$이므로 방정식에서 이 무늬는 진동할 뿐이다.

처음값 $1 + 10^{-6}\cos25x$로 $t = 8$까지 실제로 계산하면 $\nu = 25$인 무늬의 크기가 $k = 0.0101$에서는 $7 \times 10^{-4}$쯤으로 자라고 $k = 0.01$에서는 $1.3 \times 10^{-6}$쯤에 머문다(계산으로 본 값). 그러나 $k = 0.01$이 괜찮은 것은 띠가 정수의 제곱을 비껴간 우연이다. 상수 해의 진폭이 조금만 달라져도 띠가 바뀌므로, 걸음은 2의 조건으로 고르는 것이 안전하다.
:::

:::exercise[움직이는 상자로 구간 줄이기]
$V = 0$이고 처음 상태가 $\pi^{-1/4}e^{-x^2/2 + 3ix}$인 파동묶음을 $0 \le t \le 2$에서 구하려고 한다. 양 끝에서 $0$인 $(-\ell, \ell)$의 문제로 바꾸고, 잘라서 생기는 $\mathbf{L}^2$의 오차를 $10^{-3}$ 이하로 하고 싶다. $u_\ell$은 [[domain-truncation-for-the-schrodinger-equation|영역을 자를 때의 오차와 되비침]]의 것이고 $(-\ell, \ell)$ 밖에서 $0$으로 늘인다.

1. 그 항목의 (2)에서 $z = 4.6$으로 잡아 충분한 $\ell$을 구하라.
2. [[symmetries-of-the-schrodinger-equation|슈뢰딩거 방정식의 대칭]]의 갈릴레이 변환으로 운동량을 먼저 없애면 충분한 $\ell$은 얼마로 줄어드는가? $z = 4.5$로 잡아라.
3. 2의 방법을 가만히 서 있는 퍼텐셜 장벽이 있는 문제에 그대로 쓸 수 있는가?
:::

:::solution
**1.** $s = 1$, $x_0 = 0$, $p = 3$이다. $s_t = \sqrt{1 + t^2}$은 $t$에 따라 커지므로 조건은 $t = 2$에서 가장 세고
$$
\begin{aligned}
\ell &\ge 1 + 6 + 4.6\sqrt5 \\
&= 17.28\ldots
\end{aligned}
$$
이다. $\ell = 17.3$으로 잡는다. 전체 오차는 두 부분의 합으로 어림한다.
$$
\begin{aligned}
&\lVert u(t) - u_\ell(t) \rVert \\
&\quad \le \lVert u(t) - \mathsf{M}_\chi u(t) \rVert \\
&\qquad + \lVert \mathsf{M}_\chi u(t) - u_\ell(t) \rVert
\end{aligned}
$$
$z = 4.6$에서 $e^{-z^2/2} = 2.55 \times 10^{-5}$ 이하이고, 둘째 항의 한계는
$$
\begin{aligned}
&2e^{-z^2/2}\bigl(3 + 6 + 2\sqrt{5.6}\bigr) \\
&\quad \le 6.99 \times 10^{-4}
\end{aligned}
$$
이므로 합은 $7.3 \times 10^{-4}$ 이하이다.

**2.** 처음 상태가 $\pi^{-1/4}e^{-x^2/2}$인 해를 $v$라 하면 갈릴레이 변환의 식에서
$$
\begin{aligned}
&u(x, t) = e^{i(3x - 9t/2)} \\
&\qquad \cdot v(x - 3t, t)
\end{aligned}
$$
이다. $v$를 구간을 잘라 계산하고 이 식으로 되돌리면 $\mathbf{L}^2$의 오차는 변하지 않는다. $v$에서는 $p = 0$이므로
$$
\ell \ge 1 + 4.5\sqrt5 = 11.06\ldots
$$
이면 되고 $\ell = 11.1$로 잡는다. 오차의 한계는 $z = 4.5$에서
$$
\begin{aligned}
&e^{-z^2/2} + 2e^{-z^2/2}\bigl(3 + 2\sqrt{5.5}\bigr) \\
&\quad \le 6.6 \times 10^{-4}
\end{aligned}
$$
이다. 구간이 $\frac{11.1}{17.3} = 0.64\ldots$배로 짧아졌다. 게다가 $v$에는 빠른 진동 $e^{3ix}$이 없으므로 격자의 간격도 더 크게 잡을 수 있다.

**3.** 그대로는 안 된다. 갈릴레이 변환의 퍼텐셜은 $V(x - 3t, t)$의 꼴로 함께 옮겨진다. 움직이는 좌표에서 보면 서 있는 장벽은 속도 $-3$으로 다가오는 퍼텐셜 $V(x + 3t)$가 되어, 시각에 따라 변하는 퍼텐셜을 다루는 방법이 필요하다. 또 장벽에서 되돌아온 파동은 운동량이 $-3$ 쪽이어서 움직이는 좌표에서 오히려 두 배로 빠르다. 구간을 줄이는 이득은 파동이 모두 비슷한 속도로 갈 때의 것이다.
:::

:::exercise[벽 앞에 둔 흡수층]
$k > 0$, $w_0 > 0$, $L > 0$이다. $x < 0$에서는 자유 입자이고 $0 < x < L$에는 흡수 퍼텐셜 $-iw_0$이 있으며 $x = L$은 벽이다. $k_c$와 $\mathsf{r}$은 [[domain-truncation-for-the-schrodinger-equation|영역을 자를 때의 오차와 되비침]]의 (4)의 (ii)의 것이다. 연속미분가능한 $\psi : (-\infty, L] \to \mathbb{C}$가 $x < 0$에서 $\psi(x) = e^{ikx} + Re^{-ikx}$이고, $0 < x < L$에서 $-\frac12\psi'' - iw_0\psi = \frac12k^2\psi$이며 $\psi(L) = 0$이라 하자.

1. $\rho = -e^{2ik_cL}$로 두면 $R = \dfrac{\mathsf{r} + \rho}{1 + \mathsf{r}\rho}$임을 보여라. 두 항은 각각 어디에서 되돌아온 파동인가?
2. $k = 5$, $w_0 = \frac12$, $L = 25$에서 $|R| \le 0.017$임을 보여라.
3. 같은 층에 느린 파동 $k = 1$이 들어오면 어떻게 되는가? $k = 1$에서 2와 같은 $|R|$을 얻는 $w_0$과 $L$을 찾아라.
:::

:::solution
**1.** $0 < x < L$에서 $\psi'' = -k_c^2\psi$이므로 $\psi = \alpha e^{ik_cx} + \beta e^{-ik_cx}$이다. $\psi(L) = 0$에서 $\beta = \rho\alpha$이고, $x = 0$에서 값과 도함수가 이어지는 조건은
$$
\begin{aligned}
1 + R &= \alpha(1 + \rho), \\
k(1 - R) &= k_c\alpha(1 - \rho)
\end{aligned}
$$
이다. 첫 식에 $k$를 곱해 둘째 식과 더하고 빼면
$$
\begin{aligned}
2k &= \alpha\bigl((k + k_c) + \rho(k - k_c)\bigr) \\
&= \alpha(k + k_c)(1 + \mathsf{r}\rho), \\
2kR &= \alpha\bigl((k - k_c) + \rho(k + k_c)\bigr) \\
&= \alpha(k + k_c)(\mathsf{r} + \rho)
\end{aligned}
$$
이다. 첫 식의 왼쪽이 $0$이 아니므로 나누어 구하는 식을 얻는다. $\mathsf{r}$은 층의 앞면에서 되돌아온 파동의 진폭이다. $\rho$는 층을 지나 벽에서 뒤집힌 뒤 앞면까지 돌아오는 동안 남는 진폭이고 $|\rho| = e^{-2L\operatorname{Im}k_c}$이다. 분모는 층 안에서 여러 번 오간 것을 모은 것이다.

**2.** $k_c = a + ib$로 쓰면 $a^2 - b^2 = k^2$, $ab = w_0$이다. $k = 5$, $w_0 = \frac12$이면 $k_c = 5.00099\ldots + 0.09998\ldots i$이므로 $|\rho| = e^{-50 \cdot 0.09998\ldots} \le 0.00675$이다. 영역을 자를 때의 오차와 되비침의 (4)의 (ii)에서 $|\mathsf{r}| \le \frac{w_0}{2k^2} = 0.01$이다. 따라서
$$
\begin{aligned}
|R| &\le \frac{|\mathsf{r}| + |\rho|}{1 - |\mathsf{r}||\rho|} \\
&\le \frac{0.01675}{1 - 0.0000675} \le 0.017
\end{aligned}
$$
이다. 식에 직접 넣으면 두 항의 위상이 어긋나 $|R| = 0.0041\ldots$로 더 작지만, 이 행운은 $L$을 조금 바꾸면 달라진다.

**3.** $k = 1$, $w_0 = \frac12$이면 $k_c^2 = 1 + i$이고 $k_c = 1.0986\ldots + 0.4550\ldots i$이다. $|\rho| = e^{-22.7\ldots}$은 무시할 만큼 작지만 $|\mathsf{r}| = 0.2168\ldots$이다. 파동은 층 안에서는 잘 없어지지만 앞면에서 이미 $|R|^2 \approx 0.047$의 확률이 되돌아온다. 느린 파동에는 이 층이 너무 급하게 시작한다.

$k$를 $\lambda$배, $w_0$을 $\lambda^2$배, $L$을 $\lambda^{-1}$배 하면 $k_c$는 $\lambda$배가 되고 $\mathsf{r}$과 $\rho$는 변하지 않는다. $\lambda = \frac15$로 두면 $k = 1$에서 $w_0 = \frac{1}{50}$, $L = 125$가 2와 같은 $R$을 준다. 약하고 다섯 배로 긴 층이 필요하다. 거꾸로 이 약한 층을 길이 $25$로 자르면 $|\rho| = 0.3679\ldots$이어서 벽의 반사가 남는다. 상수인 흡수층은 들어올 가장 느린 파동에 맞추어야 하고, 아주 느린 파동까지 포함하면 층이 계산하려던 영역보다 길어진다.
:::
