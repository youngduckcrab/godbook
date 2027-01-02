---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[세제곱 반응항의 해가 버티는 시간]
$\partial_tu = \operatorname{lap}u + u^3$을 $\mathbb{R}^n$에서 생각한다.

1. $|u_0| \le 1$일 때 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 (1)이 주는 시간 $T(1)$을 계산하라. $\mathcal{L}_R$은 가장 작은 것을 쓴다.
2. [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]을 쓰면 $|u_0| \le 1$인 모든 처음 값에서 $T^* \ge \frac12$임을 보이고, $\frac12$을 더 큰 수로 바꿀 수 없음을 보여라. $|u_0| \le \frac{1}{10}$이면 어떤가?
3. $n = 1$이고 $u_0(x) = \sin x$라 하자. 해가 있는 모든 시각과 모든 정수 $k$에서 $u(k\pi, t) = 0$임을 보여라.
:::

:::solution
**1.** $M = 1$이므로 $|y| \le 2$를 본다. $|y^3|$의 최댓값은 $A = 8$이고, 평균값 정리에 의해 가장 작은 립시츠 상수는 $3y^2$의 최댓값 $\mathcal{L} = 12$이다. 그러므로
$$
T(1) = \min\Bigl\{\frac19, \frac{1}{26}\Bigr\} = \frac{1}{26}
$$
이다.

**2.** $|f(y)| = |y|^3$이므로 최대 존재 시각과 폭발의 양자택일의 (5)를 $p = 3$으로 쓸 수 있다. $|u_0| \le M$이면 $T^* \ge \dfrac{1}{2M^2}$이고, $M = 1$이면 $T^* \ge \frac12$이다. 1의 시간은 한 번에 보장되는 걸음이고, 실제로 버티는 시간은 그 열세 배 이상이다.

$u_0 = 1$이면 $y' = y^3$, $y(0) = 1$의 해 $y(t) = (1 - 2t)^{-1/2}$을 $x$에 관계없는 함수로 본 것이 해이다([[spatially-homogeneous-solutions|자리에 관계없는 해와 그것이 만드는 장벽]]의 (1)과 (2)의 (iii)). 이것은 $t \to \frac12$일 때 한없이 커지므로 $T^* = \frac12$이고, 더 큰 수로 바꿀 수 없다. $M = \frac{1}{10}$이면 $T^* \ge 50$이다.

**3.** $u$를 최대 해라 하자. 적분방정식의 해의 (5)의 (i)에서 $P = -1$, $b = 2k\pi$로 두면 $u(2k\pi - x, t)$는 처음 값이 $\sin(2k\pi - x) = -\sin x$인 해이다. $f(-y) = -f(y)$이므로 (5)의 (ii)에 의해 $-u(x, t)$도 처음 값이 $-\sin x$인 해이다. (2)의 유일성에 의해
$$
u(2k\pi - x, t) = -u(x, t)
$$
이다. $x = k\pi$로 두면 $u(k\pi, t) = -u(k\pi, t)$이므로 $u(k\pi, t) = 0$이다. 이 해는 길이가 $\pi$인 구간마다 경계값이 $0$인 문제의 해이기도 하다.
:::

:::exercise[모든 시각에 있는가: 방법을 고르라]
$\mathbb{R}^n$에서 처음 값은 유계인 연속함수이고 확산계수는 모두 양수이다. 아래의 방정식마다 해가 모든 시각에 있는지, [[global-existence-for-reaction-diffusion-systems|모든 시간의 존재를 얻는 네 가지 방법]] 가운데 무엇으로 알 수 있는지 정하라. 결론이 나오지 않으면 네 방법이 저마다 어디에서 막히는지 적어라.

1. $\partial_tu = \operatorname{lap}u + u^2\sin u$
2. $f_1(y) = y_1 + y_2 - y_1^3$, $f_2(y) = y_2 - y_1 - y_2^3$
3. $f_1(y) = -y_1y_2^2$, $f_2(y) = y_1y_2^2$, 처음 값의 두 성분은 모두 $0$ 이상이고 $d_1 = d_2$
4. 3과 같되 $d_1 \ne d_2$이고, 두 성분의 처음 값의 상한이 모두 양수
:::

:::solution
네 반응항은 모두 연속미분가능하므로 국소 립시츠이다.

**1.** 있다. $|f(s)|$는 일차식으로 눌리지 않고, $\sin s$의 부호가 끝없이 바뀌므로 (3)의 조건 $sf(s) \le 0$도 큰 $|s|$ 전체에서는 성립하지 않는다. 직사각형을 찾는다. $f(\pm k\pi) = 0$이므로 모든 자연수 $k$에서 $[-k\pi, k\pi]$의 두 끝에서 $f$는 바깥을 향하지 않는다. $|u_0| \le k\pi$인 $k$를 잡으면 (2)에 의해 $T^* = \infty$이고 $|u| \le k\pi$이다.

**2.** 있다. $K \ge \sqrt2$이고 $|y_1|, |y_2| \le K$인 정사각형을 본다. $y_1 = K$이면
$$
\begin{aligned}
f_1(y) &\le K + K - K^3 \\
&= K(2 - K^2) \le 0
\end{aligned}
$$
이고, $y_2 = K$이면 $f_2(y) \le K + K - K^3 \le 0$이다. $f(-y) = -f(y)$이므로 나머지 두 변에서는 부호가 반대이다. 처음 값을 담도록 $K$를 크게 잡으면 (2)에 의해 $T^* = \infty$이고 $|u| \le K$이다.

**3.** 있다. $y_1 = 0$이면 $f_1 = 0$, $y_2 = 0$이면 $f_2 = 0$이므로 $f$는 준양성이고, $f_1 + f_2 = 0$이다. 확산계수가 같으므로 (5)의 (ii)에 의해 $T^* = \infty$이고 두 성분은 모두 $0$과 $\sup(u_{0,1} + u_{0,2})$ 사이에 있다.

**4.** 네 방법으로는 결론이 나오지 않는다.

- 일차식: $y_1 = y_2 = s$이면 $|f(y)| = s^3$이므로 (1)을 쓸 수 없다.
- 직사각형: 처음 값을 담는 유계 직사각형의 위쪽 끝을 $\beta_1$, $\beta_2$라 하면 둘 다 양수이다. 점 $(\beta_1, \beta_2)$에서 $f_2 = \beta_1\beta_2^2 > 0$이므로 $f$가 바깥을 향한다.
- 한 성분씩: 두 성분은 $0$ 이상이고, $f_1 \le 0$이므로 $u_1$은 처음 값의 상한 $P$ 이하이다. 이것을 둘째 식에 넣어도 반응항의 상계가 $Pu_2^2$이라 유한한 시각에 커지는 장벽만 나온다.
- 합: $d_1 \ne d_2$이므로 $u_1 + u_2$는 방정식 하나를 만족하지 않는다.

그렇다고 해가 폭발한다는 뜻은 아니다. 이 네 방법이 답하지 못할 뿐이다.
:::

:::exercise[먹이가 모자라 꺼지는 반응]
그레이–스콧 모형
$$
\begin{aligned}
\partial_tu &= d_1\operatorname{lap}u - uv^2 + \alpha_0(1 - u), \\
\partial_tv &= d_2\operatorname{lap}v + uv^2 - qv
\end{aligned}
$$
을 $\mathbb{R}^n$에서 생각한다. $d_1, d_2, \alpha_0 > 0$이고 $q = \alpha_0 + \beta_0$, $\beta_0 \ge 0$이다. 처음 값은 연속이고 $0 \le u \le 1$, $0 \le v \le Q$이며 $0 < Q < q$이다.

1. 해가 모든 시각에 있고 언제나 $0 \le u \le 1$, $0 \le v \le Q$임을 보여라.
2. 모든 $x$와 $t \ge 0$에서
   $$
   v(x, t) \le \frac{qQ}{q - Q}\,e^{-qt}
   $$
   임을 보여라.
3. $q = 0.1$이다. $v$의 처음 값이 어디서나 $0.05$ 이하이면 $t = 50$에서 $v$는 얼마 이하인가?
:::

:::solution
**1.** 직사각형 $\mathsf{R} = [0, 1] \times [0, Q]$의 네 변을 본다.

- $u = 0$에서 $f_1 = \alpha_0 > 0$이다.
- $u = 1$에서 $f_1 = -v^2 \le 0$이다.
- $v = 0$에서 $f_2 = 0$이다.
- $v = Q$이고 $0 \le u \le 1$이면 $f_2 = Q(uQ - q) \le Q(Q - q) < 0$이다.

$f$가 면에서 바깥을 향하지 않으므로 [[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형과 음이 아닌 해]]의 (1)에 의해 $\mathsf{R}$는 지켜지고 $T^* = \infty$이다. $d_1$과 $d_2$가 달라도 된다.

**2.** $y' = y^2 - qy$, $y(0) = Q$의 해는
$$
y(t) = \frac{q}{1 + (\frac qQ - 1)e^{qt}}
$$
이다. 미분하여 확인할 수 있다. $T > 0$이라 하고 $G = \mathbb{R}^n \times (0, T]$에서 방정식
$$
\begin{gathered}
\partial_tw = d_2\operatorname{lap}w + g(x, t, w), \\
g(x, t, s) = u(x, t)s^2 - qs
\end{gathered}
$$
를 생각한다. $0 \le u \le 1$이므로 $|s|, |s'| \le R$이면 $|g(x, t, s) - g(x, t, s')| \le (2R + q)|s - s'|$이고, [[comparison-on-space-time-regions|아랫해와 윗해, 시공간 영역 위의 비교 원리]]의 가정이 성립한다. $v$는 이 방정식의 고전적 해이다. $y$를 $x$에 관계없는 함수로 보면
$$
y' = y^2 - qy \ge u(x, t)y^2 - qy
$$
이므로 (1)에 의해 윗해이다. 둘 다 유계이고 처음에 $v \le Q = y(0)$이므로 (5)에 의해 $v \le y$이다. $T$는 아무 양수여도 된다. 분모에서 $1$을 버리면
$$
y(t) \le \frac{q}{\frac{q - Q}{Q}\,e^{qt}} = \frac{qQ}{q - Q}\,e^{-qt}
$$
이다.

**3.** $Q = 0.05$로 두면 $\dfrac{0.1 \cdot 0.05}{0.05} = 0.1$이므로 $v \le 0.1\,e^{-5} \approx 6.7 \times 10^{-4}$이다. 분모의 $1$을 버리지 않아도 $y(50) = \dfrac{0.1}{1 + e^5} \approx 6.7 \times 10^{-4}$로 거의 같다.
:::

:::exercise[한곳에 놓인 낮은 언덕이 미치는 범위]
$u$는 $\mathbb{R}$에서 $\partial_tu = \partial_x\partial_xu - u + u^2$의 최대 해이고, 처음 값은 연속이며 $0 \le u_0 \le \frac12$이고 $|x| > 1$에서 $0$이다.

1. 해가 모든 시각에 있고 $0 \le u \le \frac12$임을 보여라.
2. $u$가 $\partial_tw = \partial_x\partial_xw - \frac12w$의 아랫해임을 보이고, 이것을 써서 모든 $x$와 $t \ge 0$에서
   $$
   u(x, t) \le \frac12\,e^{-t/4}\,e^{(1 - |x|)/2}
   $$
   임을 보여라.
3. $u(x, t) \ge 0.01$인 점은 언제나 $|x| \le 8.83 - \frac t2$에 있음을 보여라. 시각 $18$ 뒤에는 어떤가?
4. 2에서 $u$를 곧바로 처음 방정식의 윗해와 견주지 않고 1을 먼저 쓴 까닭은 무엇인가?
:::

:::solution
$f(s) = -s + s^2$이다.

**1.** $f(0) = 0$이고 $f(\frac12) = -\frac14 < 0$이므로 $f$는 $[0, \frac12]$의 두 끝에서 바깥을 향하지 않는다. [[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형과 음이 아닌 해]]의 (1)에 의해 $T^* = \infty$이고 $0 \le u \le \frac12$이다.

**2.** $0 \le s \le \frac12$에서 $f(s) = -s(1 - s) \le -\frac12s$이므로 1에 의해
$$
\partial_tu \le \partial_x\partial_xu - \tfrac12u
$$
이다. $u$는 $t > 0$에서 고전적 해이므로 [[comparison-on-space-time-regions|아랫해와 윗해, 시공간 영역 위의 비교 원리]]의 (1)에 의해 선형방정식의 고전적인 아랫해이다.

$w_\pm(x, t) = \frac12e^{-t/4}e^{(1 \mp x)/2}$이라 하자. $\partial_tw_\pm = -\frac14w_\pm$이고
$$
\begin{aligned}
\partial_x\partial_xw_\pm - \tfrac12w_\pm &= \bigl(\tfrac14 - \tfrac12\bigr)w_\pm \\
&= -\tfrac14w_\pm
\end{aligned}
$$
이므로 둘 다 선형방정식의 해이다. (2)에 의해
$$
\begin{aligned}
W(x, t) &= \min\{w_+, w_-\} \\
&= \tfrac12e^{-t/4}e^{(1 - |x|)/2}
\end{aligned}
$$
은 윗해이고, $0 < W \le \frac12e^{1/2}$이므로 유계이다. $|x| \le 1$이면 $W(x, 0) \ge \frac12 \ge u_0(x)$이고 $|x| > 1$이면 $W(x, 0) > 0 = u_0(x)$이다. $u$와 $W$가 유계이고 $u$가 고전적이므로, 모든 $T > 0$에서 $G = \mathbb{R} \times (0, T]$에 (5)를 쓰면 $u \le W$이다.

**3.** $u(x, t) \ge 0.01$이면 $W(x, t) \ge 0.01$이므로
$$
\frac{1 - |x|}{2} - \frac t4 \ge -\ln 50
$$
이고, $|x| \le 1 + 2\ln 50 - \frac t2 < 8.83 - \frac t2$이다. $t > 17.66$이면 오른쪽이 음수이므로 그런 점이 없다. 시각 $18$ 뒤에는 어디서나 $u < 0.01$이다.

**4.** $W$의 값은 $\frac12e^{1/2} \approx 0.82$까지 커지고, $s > \frac12$이면 $f(s) > -\frac12s$이다. 그래서 $W$가 처음 방정식의 윗해라는 부등식은 처음 무렵 $0$ 가까이에서 성립하지 않는다. $u$가 $\frac12$을 넘지 않는다는 것을 먼저 알면 $u$ 쪽에서만 반응항을 눌러도 되고, $W$는 선형방정식만 상대하면 된다.
:::

:::exercise[고르지 않으면 총량이 적다]
열린 상자 $\mathsf{B}$에서 모든 면에 노이만 조건을 주고 $\partial_tu = \operatorname{lap}u + u(1 - u)$를 생각한다. 처음 값 $u_0 \in C(\overline{\mathsf{B}})$는 $0$ 이상이고 영함수가 아니다. 평균을
$$
m(t) = \frac{1}{\operatorname{vol}(\mathsf{B})}\int_{\mathsf{B}} u(x, t)\,dx
$$
라 하고, $y$를 $y' = y(1 - y)$, $y(0) = m(0)$의 해라 하자.

1. 해가 모든 시각에 있고 $u \ge 0$임을 보여라.
2. 모든 $t \ge 0$에서 $m(t) \le y(t)$임을 보여라.
3. $u_0$이 상수가 아니면 모든 $t > 0$에서 $m(t) < y(t)$임을 보여라.
4. $m(0) = 0.2$이면 평균이 $0.5$에 이르는 것은 아무리 일러도 언제인가?
:::

:::solution
**1.** $K = \max\{1, \max u_0\}$이라 하면 $f(0) = 0$이고 $f(K) \le 0$이므로 $f$는 $[0, K]$의 두 끝에서 바깥을 향하지 않는다. [[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형과 음이 아닌 해]]의 (2)에 의해 $T^* = \infty$이고 $0 \le u \le K$이다.

**2.** [[reflection-method-for-reaction-diffusion|반사법]]의 (4)에 의해 $m$은 $[0, \infty)$에서 연속이고 $t > 0$에서 미분가능하며
$$
m' = \frac{1}{\operatorname{vol}(\mathsf{B})}\int_{\mathsf{B}} (u - u^2)
$$
이다.
$$
\begin{aligned}
&V(t) \\
&\ = \frac{1}{\operatorname{vol}(\mathsf{B})}\int_{\mathsf{B}} \bigl(u(x, t) - m(t)\bigr)^2\,dx
\end{aligned}
$$
라 하자. $V \ge 0$이고, 제곱을 펴면 $u^2$의 평균은 $m^2 + V$이다. 그러므로
$$
m' = m - m^2 - V
$$
이다. $D = y - m$이라 하면 $D(0) = 0$이고 $t > 0$에서
$$
D' = (1 - y - m)D + V
$$
이다. $1 - y - m$은 연속이므로 $E(t) = \exp\bigl(-\int_0^t (1 - y - m)\bigr)$으로 두면 $(DE)' = VE \ge 0$이다. $DE$는 $[0, \infty)$에서 연속이고 $0$에서 $0$이므로 $DE \ge 0$, 곧 $D \ge 0$이다.

**3.** $u_0$이 연속이고 상수가 아니면 $V(0) > 0$이다. $u$가 $\overline{\mathsf{B}} \times [0, 1]$에서 연속이므로 $V$도 연속이고, 어떤 $\delta > 0$이 있어 $[0, \delta]$에서 $V > 0$이다. 그러면 $DE$는 $[0, \delta]$에서 순증가하고 그 뒤로 줄지 않으므로 모든 $t > 0$에서 $D(t) > 0$이다.

**4.** 2에 의해 $m(t) = 0.5$이면 $y(t) \ge 0.5$이다. $y(t) = \dfrac{0.2e^t}{0.8 + 0.2e^t}$이므로([[spatially-homogeneous-solutions|자리에 관계없는 해와 그것이 만드는 장벽]]의 (2)의 (i)) $e^t \ge 4$, 곧 $t \ge \ln 4 \approx 1.39$이다. 몰려 있으면 몰린 곳에서 서로 방해하므로 이보다 더 걸린다. 처음에 고르면 정확히 이때이다.
:::

:::exercise[한 줄로 선 세 경쟁자와 둥글게 선 세 경쟁자]
세 종의 밀도가 $\mathbb{R}^n$에서 $\partial_tu_i = d_i\operatorname{lap}u_i + f_i(u)$를 따르고
$$
f_i(y) = y_i\Bigl(1 - y_i - \sum_{j \ne i} a_{ij}y_j\Bigr)
$$
이다. $d_i > 0$이고 $a_{ij} \ge 0$이다. 모든 해의 성분은 $0$ 이상이고 유계인 연속함수이다. 두 해 $u$, $v$가 $[0, T]$에서 있다고 하자.

1. $a_{13} = a_{31} = 0$이라 하자. 처음에 $u_1 \le v_1$, $u_2 \ge v_2$, $u_3 \le v_3$이면 $[0, T]$에서 늘 그러함을 보여라.
2. 1의 경우에 첫째 종을 더 많이 풀어 놓으면 나머지 두 종은 모두 줄어드는가? $a_{12} = a_{21} = a_{23} = a_{32} = 1$이고 처음 값이 상수인 예로 답하라.
3. 여섯 개의 $a_{ij}$가 모두 양수이면, 어떤 부호 $\varepsilon_i \in \{1, -1\}$을 골라도 $z_i = \varepsilon_iu_i$의 연립방정식은 $z$가 움직이는 집합 전체에서 협력하지 않음을 보여라.
:::

:::solution
**1.** $z = (u_1, -u_2, u_3)$으로 두면 $z$의 값은
$$
K = \{z : z_1 \ge 0,\ z_2 \le 0,\ z_3 \ge 0\}
$$
에 들고 $\partial_tz_i = d_i\operatorname{lap}z_i + g_i(z)$이다. 여기서
$$
\begin{aligned}
g_1(z) &= z_1(1 - z_1 + a_{12}z_2), \\
g_2(z) &= z_2(1 + z_2 - a_{21}z_1 - a_{23}z_3), \\
g_3(z) &= z_3(1 - z_3 + a_{32}z_2)
\end{aligned}
$$
이다. $K$는 볼록한 닫힌집합이고 $g$는 다항식이며, $K$에서
$$
\begin{gathered}
\partial_2g_1 = a_{12}z_1 \ge 0, \\
\partial_2g_3 = a_{32}z_3 \ge 0, \\
\partial_1g_2 = -a_{21}z_2 \ge 0, \\
\partial_3g_2 = -a_{23}z_2 \ge 0
\end{gathered}
$$
이고 $\partial_3g_1 = \partial_1g_3 = 0$이다. 그러므로 $g$는 $K$에서 협력한다. $v$에서 같은 방법으로 만든 것을 $\tilde z$라 하면 가정은 처음에 $z \le \tilde z$라는 것이고, [[comparison-for-reaction-diffusion-systems|연립방정식의 비교: 협력과 경쟁]]의 (2)에 의해 늘 $z \le \tilde z$이다. 이것이 구하는 순서이다.

**2.** 아니다. 둘째 종은 늘지 않지만 셋째 종은 줄지 않는다. 처음 값을 $u = (\frac12, \frac12, \frac12)$, $v = (1, \frac12, \frac12)$로 두자. 유일성에 의해 두 해는 $x$에 관계없고 상미분방정식 $y' = f(y)$의 해이다. $D = v - u$라 하면 $t = 0$에서 $D_2 = D_3 = 0$이고
$$
\begin{aligned}
D_2'(0) &= -\tfrac12\cdot\bigl(1 - \tfrac12\bigr) = -\tfrac14, \\
D_3'(0) &= 0
\end{aligned}
$$
이다. $y_3'' = y_3'(1 - y_3 - y_2) + y_3(-y_3' - y_2')$이고 $t = 0$에서 $y_2$, $y_3$, $y_3'$은 두 해에서 같으므로
$$
D_3''(0) = -\tfrac12D_2'(0) = \tfrac18 > 0
$$
이다. 따라서 작은 $t > 0$에서 $v_2 < u_2$이고 $v_3 > u_3$이다. 첫째 종은 둘째 종을 누르고, 셋째 종은 적이 줄어 이득을 본다.

**3.** $\varepsilon_i^2 = 1$이므로 $z$의 방정식의 반응항은 $g_i(z) = \varepsilon_if_i(\varepsilon_1z_1, \varepsilon_2z_2, \varepsilon_3z_3)$이고, $i \ne j$이면
$$
\partial_jg_i(z) = \varepsilon_i\varepsilon_j\,\partial_jf_i(y) = -\varepsilon_i\varepsilon_j\,a_{ij}y_i
$$
이다($y_i = \varepsilon_iz_i$). $y_i > 0$인 점에서 이것이 $0$ 이상이려면 $\varepsilon_i\varepsilon_j = -1$이어야 한다. 세 쌍 $(1, 2)$, $(2, 3)$, $(1, 3)$에서 모두 그래야 하지만 부호는 둘뿐이므로 셋 가운데 둘은 같다. 그래서 불가능하다. 종이 둘이면 부호를 하나 뒤집어 협력으로 바꿀 수 있고, 같은 항목의 (3)이 그것이다. 셋이 서로 경쟁하면 이 길이 막히며, 순서를 쓰지 않는 다른 방법이 필요하다.
:::
