---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[격자 위에서도 반주기 뒤에 뒤집힌다]
외력이 없고 $r = 1$인 [[leapfrog-scheme|도약법]]이다.

1. $N = 3$이고 $F = 0$, $kG = (0, 1, 0, 0)$일 때 $U^0, \dots, U^6$을 구하라.
2. 처음 모양과 처음 속도가 무엇이든 모든 $j \ge 0$과 $0 \le i \le N$에서 $U^{j+N}_i = -U^j_{N-i}$임을 보여라. 그래서 $U^{j+2N} = U^j$이다.
:::

:::solution
**1.** $r = 1$이면 $j \ge 1$에서 $U^{j+1}_i = U^j_{i+1} + U^j_{i-1} - U^{j-1}_i$이다.

| $j$ | $U^j$ |
|---|---|
| $0$ | $(0, 0, 0, 0)$ |
| $1$ | $(0, 1, 0, 0)$ |
| $2$ | $(0, 0, 1, 0)$ |
| $3$ | $(0, 0, 0, 0)$ |
| $4$ | $(0, 0, -1, 0)$ |
| $5$ | $(0, -1, 0, 0)$ |
| $6$ | $(0, 0, 0, 0)$ |

**2.** 사인 벡터로 나눈다. 같은 항목의 (6)에 의해 $U^j = \sum_{m=1}^{N-1} a^j_ms^m$으로 하나로 쓰이고 $\delta^2s^m = -4\sigma_m^2s^m$이다. $\theta_m = \frac{m\pi}{N}$으로 두면 $1 - 2\sigma_m^2 = \cos\theta_m$이므로 $j \ge 1$에서
$$
a^{j+1}_m = 2\cos\theta_m\,a^j_m - a^{j-1}_m
$$
이다. $0 < \theta_m < \pi$라 $\sin\theta_m \ne 0$이므로, $j = 0$, $1$에서 값이 맞도록 실수 $A$, $B$를 잡아 모든 $j \ge 0$에서 $a^j_m = A\cos j\theta_m + B\sin j\theta_m$이 되게 할 수 있다. 덧셈정리에 의해 두 수열이 같은 점화식을 만족하기 때문이다. $N\theta_m = m\pi$이므로
$$
a^{j+N}_m = (-1)^ma^j_m
$$
이다. 한편 $s^m_{N-i} = \sin\bigl(m\pi - \frac{m\pi i}{N}\bigr) = -(-1)^ms^m_i$이다. 따라서
$$
\begin{aligned}
U^{j+N}_i &= \sum_{m} (-1)^ma^j_ms^m_i \\
&= -\sum_{m} a^j_ms^m_{N-i} = -U^j_{N-i}
\end{aligned}
$$
이다. 두 번 쓰면 $U^{j+2N} = U^j$이다. 표에서는 $U^4$가 $U^1$을 좌우로 뒤집고 부호를 바꾼 것이다.

줄의 해가 시각 $\frac{\ell}{c}$ 뒤에 좌우와 위아래로 뒤집히는 것과 같은 성질이다. 첫 걸음이 해의 값과 다르더라도 이 성질은 정확하다.
:::

:::exercise[첫 걸음의 항 하나]
$\ell = c = 1$, $r = 1$, $f(x) = \sin\pi x$, $g = 0$이다. 줄의 해는 $\cos\pi t\,\sin\pi x$이다. 첫 걸음에서 $\frac{r^2}{2}\delta^2F$를 빠뜨려 $U^1 = F$로 두고 그 뒤로는 도약법의 식을 그대로 썼다.

1. 모든 격자점에서 $U^j_i - u(x_i, t_j)$를 정확히 구하라.
2. 이 잘못은 오차를 $h$의 몇 제곱으로 만드는가? 빠뜨리지 않으면 어떠한가?
:::

:::solution
**1.** $k = h = \frac1N$이고 $\theta = \frac{\pi}{N} = \pi k$라 하자. 앞 문제의 풀이에서처럼 $U^j = a_js^1$이고 $a_{j+1} = 2\cos\theta\,a_j - a_{j-1}$, $a_0 = a_1 = 1$이다.
$$
a_j = \frac{\cos\bigl((j - \frac12)\theta\bigr)}{\cos\frac{\theta}{2}}
$$
는 이 점화식을 만족하고 $j = 0$과 $j = 1$에서 $1$이므로 이것이 답이다. 분자를 펼치면 $a_j = \cos j\theta + \sin j\theta\,\frac{\sin(\theta/2)}{\cos(\theta/2)}$이고 $j\theta = \pi t_j$이므로
$$
\begin{aligned}
&U^j_i - u(x_i, t_j) \\
&\quad = \frac{\sin(\pi h/2)}{\cos(\pi h/2)}\sin\pi t_j\,\sin\pi x_i
\end{aligned}
$$
이다.

**2.** $N$이 짝수이면 격자점 $x = \frac12$, $t = \frac12$에서 오차가 $\frac{\sin(\pi h/2)}{\cos(\pi h/2)}$이고 이것은 $\frac{\pi h}{2}$보다 크다. 그래서 $h^2$의 상수배로 누를 수 없고, $h$를 반으로 줄여도 오차는 반쯤만 준다. 이를테면 $N = 20$에서 $0.0787$이다. 빠뜨리지 않으면 [[leapfrog-scheme|파동방정식의 도약법]]의 (3)의 (i)에 의해 오차가 $0$이다.

빠뜨린 항은 한 번만 쓰이고 크기도 $h^2$의 정도이다. 그런데 결과는 줄이 반 걸음 늦게 출발한 것과 거의 같다. 그 반 걸음의 늦음이 끝까지 남는다. 안쪽의 식이 아무리 정확해도 출발이 틀리면 만회할 길이 없다.
:::

:::exercise[두 끝이 자유로운 줄의 이산 에너지]
두 끝의 조건이 $\partial_xu = 0$인 줄을 도약법으로 푼다. $V_0$와 $V_N$도 구하는 값이고 $(\delta^2V)_0 = 2(V_1 - V_0)$, $(\delta^2V)_N = 2(V_{N-1} - V_N)$으로 둔다. $w_0 = w_N = \frac12$, $1 \le i \le N - 1$에서 $w_i = 1$로 두고
$$
\begin{aligned}
\langle V, W \rangle_w &= h\sum_{i=0}^{N} w_iV_iW_i, \\
\lVert V \rVert_w &= \sqrt{\langle V, V \rangle_w}
\end{aligned}
$$
로 쓴다. 외력은 없고 $d^j = \frac1k(U^{j+1} - U^j)$이며 $\mathsf{D}$와 $\langle \cdot, \cdot \rangle_{\mathsf{D}}$는 [[leapfrog-scheme|파동방정식의 도약법]]의 것이다.

1. $\langle \delta^2V, W \rangle_w = -h^2\langle \mathsf{D}V, \mathsf{D}W \rangle_{\mathsf{D}}$임을 보여라.
2. $E_j = \frac12\lVert d^j \rVert_w^2 + \frac{c^2}{2}\langle \mathsf{D}U^{j+1}, \mathsf{D}U^j \rangle_{\mathsf{D}}$가 $j$에 따라 변하지 않음을 보여라.
3. $r < 1$이면 모든 $J \ge 0$에서 $\lVert U^J \rVert_w \le \lVert U^0 \rVert_w + t_J\sqrt{\dfrac{2E_0}{1 - r^2}}$임을 보여라. 오른쪽이 $t_J$에 따라 커지는 것을 없앨 수 있는가?
:::

:::solution
**1.** 무게 $w_0 = w_N = \frac12$이 끝의 $2$를 지워
$$
\begin{aligned}
&\tfrac1h\langle \delta^2V, W \rangle_w \\
&= (V_1 - V_0)W_0 + (V_{N-1} - V_N)W_N \\
&\ + \sum_{i=1}^{N-1}\bigl((V_{i+1} - V_i) \\
&\qquad - (V_i - V_{i-1})\bigr)W_i
\end{aligned}
$$
이다. 차 $V_{i+1} - V_i$($0 \le i \le N - 1$)마다 모으면 $W_i - W_{i+1}$이 곱해져 있다. 따라서 오른쪽은 $-\sum_{i=0}^{N-1}(V_{i+1} - V_i)(W_{i+1} - W_i)$이고, $h$를 곱하면 말한 식이다.

**2.** $j \ge 1$이라 하자. $d^j - d^{j-1} = \frac{r^2}{k}\delta^2U^j$이고 $d^j + d^{j-1} = \frac1k(U^{j+1} - U^{j-1})$이므로 1에 의해
$$
\begin{aligned}
&\tfrac12\lVert d^j \rVert_w^2 - \tfrac12\lVert d^{j-1} \rVert_w^2 \\
&= \frac{r^2}{2k^2}\langle \delta^2U^j, U^{j+1} - U^{j-1} \rangle_w \\
&= -\frac{c^2}{2}\langle \mathsf{D}U^j, \mathsf{D}U^{j+1} - \mathsf{D}U^{j-1} \rangle_{\mathsf{D}}
\end{aligned}
$$
이다. $r^2h^2 = c^2k^2$을 썼다. 옮기면 $E_j = E_{j-1}$이다.

**3.** $(V_{i+1} - V_i)^2 \le 2V_{i+1}^2 + 2V_i^2$을 더하면 안쪽 점은 두 번, 끝점은 한 번 나오므로 $\lVert \mathsf{D}V \rVert_{\mathsf{D}}^2 \le \frac{4}{h^2}\lVert V \rVert_w^2$이다. $\overline{U} = \frac12(U^{j+1} + U^j)$로 쓰면
$$
\begin{aligned}
&\langle \mathsf{D}U^{j+1}, \mathsf{D}U^j \rangle_{\mathsf{D}} \\
&\quad = \lVert \mathsf{D}\overline{U} \rVert_{\mathsf{D}}^2 - \frac{k^2}{4}\lVert \mathsf{D}d^j \rVert_{\mathsf{D}}^2 \\
&\quad \ge -\frac{k^2}{h^2}\lVert d^j \rVert_w^2
\end{aligned}
$$
이므로 $E_0 = E_j \ge \frac12(1 - r^2)\lVert d^j \rVert_w^2$이다. $U^J = U^0 + k\sum_{j=0}^{J-1} d^j$에 삼각부등식을 쓰면 된다.

없앨 수 없다. 모든 점을 같은 속도 $1$로 밀면 $U^j_i = t_j$가 도약법의 식을 만족하고, $E_j = \frac{\ell}{2}$로 일정한데 $\lVert U^J \rVert_w = t_J\sqrt{\ell}$은 한없이 커진다. 끝을 붙잡은 줄에서는 기울기가 크기를 눌렀지만, 끝이 자유로우면 줄 전체가 떠내려갈 수 있다. 도약법이 틀린 것이 아니라 줄이 실제로 그렇게 움직인다.
:::

:::exercise[처음 속도를 심프슨 공식으로 넣기]
$r = 1$, $H = 0$이고 $u$는 양 끝을 붙잡은 줄의 해이다. 처음 속도 $g$는 $[0, \ell]$에서 네 번 연속미분가능하고 $|g^{(4)}| \le M$이다. 첫 걸음을 안쪽의 $i$에서
$$
\begin{aligned}
U^1_i &= \tfrac12(F_{i+1} + F_{i-1}) \\
&\quad + \frac{k}{6}\bigl(G_{i-1} + 4G_i + G_{i+1}\bigr)
\end{aligned}
$$
로 바꾸면 모든 $j \ge 0$에서
$$
|U^j - v^j|_\infty \le \frac{M}{180}\,t_jh^4
$$
임을 보여라. $v^j_i = u(x_i, t_j)$이다.
:::

:::solution
**첫 걸음의 오차.** $ck = h$이고 달랑베르 식에 의해
$$
\begin{aligned}
v^1_i &= \tfrac12(F_{i+1} + F_{i-1}) \\
&\quad + \frac{1}{2c}\int_{x_i - h}^{x_i + h} g
\end{aligned}
$$
이다. $1 \le i \le N - 1$이므로 적분 구간은 $[0, \ell]$ 안에 있다. $U^1_i$의 둘째 항은 이 적분을 심프슨 공식 $\frac{h}{3}(G_{i-1} + 4G_i + G_{i+1})$로 바꾼 것이다($\frac{1}{2c}\cdot\frac{h}{3} = \frac{k}{6}$). [[trapezoidal-and-simpson-rules|사다리꼴 공식, 중점 공식, 심프슨 공식]]의 (1)의 (iii)에 의해 $e^1 = U^1 - v^1$은
$$
|e^1|_\infty \le \frac{1}{2c}\cdot\frac{h^5}{90}M = \frac{Mh^5}{180c}
$$
를 만족한다.

**뒤의 걸음.** $e^j = U^j - v^j$는 $e^0 = 0$이고, [[leapfrog-scheme|파동방정식의 도약법]]의 (3)의 (ii)에 의해 $j \ge 1$에서
$$
e^{j+1}_i = e^j_{i+1} + e^j_{i-1} - e^{j-1}_i
$$
이다. $e^j$를 번호 $i$에 대하여 홀이고 주기가 $2N$인 열로 모든 정수까지 늘이면, 두 끝에서 $0$이므로 이 식은 모든 정수 $i$에서 성립한다. 그러면 모든 $j \ge 0$에서
$$
e^j_i = \sum_{l=0}^{j-1} e^1_{i - j + 1 + 2l}
$$
이다. $j = 0$(빈 합)과 $j = 1$은 분명하다. $j - 1$과 $j$에서 성립하면 $e^j_{i+1} + e^j_{i-1}$은 번호 $i - j, i - j + 2, \dots, i + j$의 합에 번호 $i - j + 2, \dots, i + j - 2$의 합을 더한 것이고, 뒤의 것이 바로 $e^{j-1}_i$이므로 $j + 1$에서도 성립한다.

항이 $j$개이므로
$$
|e^j|_\infty \le j\cdot\frac{Mh^5}{180c} = \frac{M}{180}\,t_jh^4
$$
이다. $jh = ct_j$를 썼다.

$r = 1$에서는 첫 걸음 말고는 오차가 생기지 않는다. 그래서 첫 걸음에만 공을 들이면 전체의 차수가 올라간다. $U^1 = F + kG + \frac12\delta^2F$를 그대로 쓰면 심프슨 공식 대신 중점 공식을 쓴 것이라 $h^2$에 머문다.
:::

:::exercise[잘게 나눌수록 나빠지는 계산]
$\ell = c = 1$이고 쿠란트 수를 조금 넘긴 $r = 1.01$로 도약법을 쓴다. 처음 속도는 $0$이다.

1. $a_N = r\cos\frac{\pi}{2N} \le 1$인 $N$을 모두 구하라. 이런 $N$에서는 처음 모양이 $s^{N-1}$이어도 $|U^j|_\infty \le 1$임을 보여라.
2. 컴퓨터의 반올림 때문에 처음 모양에 $10^{-16}s^{N-1}$이 섞였다고 하자. $N = 100$과 $N = 200$에서 $t$가 $1$을 넘기 직전의 걸음에 이 부분은 얼마나 커져 있는가?
3. 어떤 사람이 $N = 10$과 $N = 100$에서 그럴듯한 그림을 얻고 "$r = 1.01$도 괜찮다"고 결론지었다. 무엇을 놓쳤는가?
:::

:::solution
**1.** $\cos\frac{\pi}{2N} \le \frac{1}{1.01}$은 $\frac{\pi}{2N} \ge \arccos\frac{1}{1.01} \approx 0.14084$와 같고, $\frac{\pi}{2 \cdot 0.14084} \approx 11.15$이므로 $2 \le N \le 11$이다.

이때 $0 < a_N \le 1$이므로 $\sin\frac{\vartheta}{2} = a_N$인 $\vartheta \in (0, \pi]$가 있다. $\sigma_{N-1} = \cos\frac{\pi}{2N}$이므로 [[leapfrog-scheme|파동방정식의 도약법]]의 (6)의 (i)에 의해 $r^2\delta^2s^{N-1} = -4a_N^2s^{N-1} = (2\cos\vartheta - 2)s^{N-1}$이다. 첫 걸음은 $U^1 = \cos\vartheta\,s^{N-1}$이고, $\cos((j+1)\vartheta) + \cos((j-1)\vartheta) = 2\cos\vartheta\cos j\vartheta$이므로 모든 $j$에서 $U^j = \cos(j\vartheta)\,s^{N-1}$이다. 절댓값은 $1$을 넘지 않는다.

**2.** [[leapfrog-instability|쿠란트 수가 1 보다 클 때의 불안정성]]의 (1)에 의해 이 부분의 계수는 절댓값이 $10^{-16}\cosh(j\chi_N)$이다. $k = \frac{1.01}{N}$이므로 마지막 걸음은 $N = 100$에서 $J = 99$, $N = 200$에서 $J = 198$이다.

| $N$ | $\chi_N$ | 계수의 크기 |
|---|---|---|
| $100$ | $0.2808$ | 약 $5.9 \times 10^{-5}$ |
| $200$ | $0.2822$ | 약 $9.2 \times 10^{7}$ |

**3.** $N = 10$에서는 1에 의해 커지는 모양이 하나도 없다. $N = 100$에서는 커지고 있지만 반올림에서 출발한 것이 아직 눈에 보일 만큼 자라지 않았다. 걸음의 배율은 $N$이 커져도 거의 같은데 시각 $1$까지의 걸음 수가 $N$에 비례하므로, 격자를 한 번만 더 잘게 나누면 계산이 무너진다. 간격을 줄이면 오차가 줄어야 한다는 것이 수렴의 뜻이다. 간격 두엇에서 그림이 멀쩡하다는 것은 수렴의 증거가 아니고, $r \le 1$이라는 조건은 "거의" 지켜서는 안 된다.
:::

:::exercise[방법을 고르라: 줄에 대한 세 주문]
길이 $1$, $c = 1$이고 양 끝을 붙잡은 고른 줄이다. 처음 속도는 $0$이다. 주문마다 도약법과 음함수 차분법 가운데 무엇을 어떤 $r$로 쓸지 까닭과 함께 정하고, 물음에 답하라.

1. $x = \frac15$을 당겼다 놓은 꺾인 처음 모양이 $1000$번 왕복한 뒤($t = 2000$)의 값을 $x = \frac{i}{N}$인 점에서 알고 싶다. $N$은 $5$의 배수이다. 오차는 얼마인가?
2. 처음 모양은 $\sin\pi x$뿐이지만, 다른 장치와 맞물려 있어서 $N = 1000$을 바꿀 수 없다. $t = 20$까지의 값을 오차 $0.01$ 이하로, 되도록 적은 걸음으로 얻고 싶다.
3. 처음 모양이 $0 < x < \frac14$에서만 $0$이 아니다. $x = \frac12$인 격자점에서 소식이 닿기 전의 계산값이 정확히 $0$이어야 한다.
:::

:::solution
**1.** **$r = 1$인 도약법.** 꺾인 모양에서는 매끄러움 가정에 기대는 오차의 식을 쓸 수 없고, $r < 1$이면 잔 파동이 늦어져 오래 갈수록 모양이 흐트러진다. 음함수 차분법은 어떤 $r$에서도 늦어진다. 그런데 계수가 상수이고 처음 속도가 $0$이므로 $r = 1$을 쓸 수 있고, [[leapfrog-scheme|파동방정식의 도약법]]의 (3)의 (i)에 의해 처음 모양이 꺾여 있어도 격자점의 값이 $\frac12\bigl(\widetilde{f}(x_i + t_j) + \widetilde{f}(x_i - t_j)\bigr)$와 정확히 같다. 오차는 $0$이다. 더구나 $2000$은 주기 $2$의 정수배이므로 답은 처음 모양 그대로이고, 사실은 한 걸음도 계산할 것이 없다.

**2.** **$r = 10$인 음함수 차분법.** 도약법은 $r \le 1$이어야 안정하므로 $k \le \frac{1}{1000}$이고 적어도 $20000$걸음이 든다. 바라는 것은 파장이 긴 모양 하나인데 잔 격자가 걸음을 묶는다. 음함수 차분법은 [[implicit-scheme-for-the-wave-equation|음함수 차분법]]의 (2)에 의해 $r$과 상관없이 안정하므로 걸음을 키울 수 있다. 남는 것은 늦어지는 정도이다.

$p = \frac{\pi}{2000}$, $\vartheta = 2\arctan(r\sin p)$라 하면 $U^j = \cos(j\vartheta)\,s^1$이다. $\delta^2s^1 = -4(\sin p)^2s^1$을 첫 걸음과 뒤의 식에 넣으면 확인된다. 해는 $\cos(\pi t_j)\,s^1$이므로 오차는
$$
\begin{aligned}
|j\vartheta - \pi t_j| &= \pi t_j\bigl(1 - q_I(r, p)\bigr) \\
&\le 20\pi\bigl(1 - q_I(r, p)\bigr)
\end{aligned}
$$
이하이다. $q_I$는 같은 항목의 (4)의 비이다. $r = 10$이면 $1 - q_I \approx 8.3 \times 10^{-5}$이고 오차는 $0.0052$ 이하이다. $k = \frac{1}{100}$이므로 $2000$걸음이면 된다. $r = 20$이면 이 상한이 $0.021$이 되어 $0.01$을 보장하지 못한다. 걸음마다 연립방정식을 풀지만 행렬이 세 대각선에만 있어서 품이 $N$에 비례하므로 걸음이 열 배 줄어든 이득이 남는다.

**3.** **$r = 1$인 도약법.** 음함수 차분법은 한 걸음에 모든 곳의 값을 서로 얽으므로, 일반으로 닿지 않은 곳의 값이 $0$이라는 보장이 없다(같은 항목의 (5)). 도약법은 [[cfl-condition-is-necessary|CFL 조건의 필요성]]의 (1)에 의해 걸음마다 한 칸씩만 소식을 나른다. 그러나 $r < 1$이면 격자의 소식이 걸음마다 $h$, 시간으로 $k = rh$마다 $h$를 가므로 속력이 $\frac1r > 1$이다. 진짜보다 먼저 닿을 수 있다. $r = 1$이면 두 속력이 같아서, $t_j \le \frac14$인 동안 $|x_l - \frac12| \le t_j$인 격자점에서 처음 모양이 모두 $0$이고 계산값도 정확히 $0$이다.

세 주문에서 $r$을 정한 까닭이 다르다. $r = 1$은 고른 줄에서만 누리는 행운이고, 음함수는 격자가 필요보다 잘 때 쓸모가 있다.
:::
