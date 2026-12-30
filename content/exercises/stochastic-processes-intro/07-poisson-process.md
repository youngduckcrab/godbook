---
written_by: Claude
status: reviewed
sources:
  - ref: berglund-processus-aleatoires
    loc: "5.4절 Exercices, Exercice 5.6 (Le paradoxe de l'autobus) (p.82) — 문제 '정한 시각을 품은 간격'과 주제가 같다. 그 연습문제는 정한 시각에 온 사람이 다음 버스를 기다리는 시간을 구해 버스 사이의 평균 간격과 견준다. 여기서는 그 시각을 품은 간격이 길 확률을 아래에서 어림한다"
added: 2026-12-30
---

:::exercise[두 시각의 횟수]
$(N_t)$가 비율이 $\lambda > 0$인 [[poisson-process|포아송 과정]]이고, 아래의 시각은 모두 시각의 집합 $\mathcal{T}$의 원소라 하자.

1. $\lambda = 1$일 때 $P(N_1 = 2,\ N_3 = 5)$를 구하여라.
2. 1에서 $N_3 = 5$가 주어졌을 때 $N_1 = 2$일 조건부 확률을 구하고, 이 값이 $\lambda$에 관계없음을 보여라.
3. $s \le t$일 때 $\mathbb{E}(N_s N_t) = \lambda s + \lambda^2 st$임을 보여라.
:::

:::solution
**1.** 거의 확실히 $N_0 = 0$이므로 $N_1 = 2$, $N_3 = 5$는 $0$에서 $1$까지의 증분이 $2$, $1$에서 $3$까지의 증분이 $3$이라는 것이다. 포아송 과정의 (2)의 (i)에 의해
$$
\begin{aligned}
&P(N_1 = 2,\ N_3 = 5) \\
&\quad = \psi_1(2)\,\psi_2(3) \\
&\quad = \frac{e^{-1}}{2} \cdot \frac{8e^{-2}}{6} = \frac{2}{3}e^{-3}
\end{aligned}
$$
이다.

**2.** 비율이 $\lambda$이면 구하는 조건부 확률은
$$
\begin{aligned}
&\frac{\psi_\lambda(2)\,\psi_{2\lambda}(3)}{\psi_{3\lambda}(5)} \\
&\quad = \frac{5!}{2!\,3!} \cdot \frac{\lambda^2 (2\lambda)^3}{(3\lambda)^5} \\
&\quad = 10 \cdot \Bigl(\frac13\Bigr)^2 \Bigl(\frac23\Bigr)^3 = \frac{80}{243}
\end{aligned}
$$
이다. 지수함수의 값은 $e^{-\lambda} e^{-2\lambda} = e^{-3\lambda}$이어서 지워지고, $\lambda$의 거듭제곱도 지워진다.

**3.** $Y = N_t - N_s$로 두면 $N_s N_t = N_s^2 + N_s Y$이다. $N_s$는 거의 확실히 $0$에서 $s$까지의 증분과 같으므로 포아송분포 $\psi_{\lambda s}$를 따르고, $\mathbb{E}(N_s) = \lambda s$이다. 또
$$
\begin{aligned}
&\mathbb{E}\bigl(N_s(N_s - 1)\bigr) \\
&\quad = \sum_{k \ge 2} k(k - 1)\,e^{-\lambda s}\frac{(\lambda s)^k}{k!} \\
&\quad = (\lambda s)^2 \sum_{k \ge 2} \psi_{\lambda s}(k - 2) = (\lambda s)^2
\end{aligned}
$$
이므로 $\mathbb{E}(N_s^2) = \lambda s + \lambda^2 s^2$이다. $N_s$와 $Y$는 서로 독립이므로 $\mathbb{E}(N_s Y) = \lambda s \cdot \lambda(t - s)$이다. 더하면
$$
\begin{aligned}
\mathbb{E}(N_s N_t) &= \lambda s + \lambda^2 s^2 + \lambda^2 s(t - s) \\
&= \lambda s + \lambda^2 st
\end{aligned}
$$
이다. $\mathbb{E}(N_s)\,\mathbb{E}(N_t) = \lambda^2 st$이므로, 두 횟수의 곱의 평균은 평균의 곱보다 겹친 시간의 몫 $\lambda s$만큼 크다.
:::

:::exercise[모두 끝날 때까지의 시간]
$Y_1$, $Y_2$, $Y_3$이 서로 독립이고 저마다 비율이 $\alpha_1$, $\alpha_2$, $\alpha_3$인 지수분포를 따른다고 하자([[exponential-waiting-times|대기시간은 독립인 지수분포를 따른다]]).

1. $M = \max\{Y_1, Y_2\}$라 하자. $t \ge 0$에서 $P(M \le t)$를 구하고, $\mathbb{E}(M) = \dfrac{1}{\alpha_1} + \dfrac{1}{\alpha_2} - \dfrac{1}{\alpha_1 + \alpha_2}$임을 보여라. $\alpha_1 = 1$, $\alpha_2 = 2$일 때의 값은 얼마인가?
2. $\alpha_1 = \alpha_2 = \alpha_3 = 1$일 때 $\max\{Y_1, Y_2, Y_3\}$의 평균을 구하여라.
3. $M$이 지수분포를 따르지 않음을 보여라.
:::

:::solution
**1.** 거의 확실히 $Y_i > 0$이므로 대기시간은 독립인 지수분포를 따른다의 (2)에서 $a_i = 0$, $b_i = t$로 두면
$$
P(M \le t) = (1 - e^{-\alpha_1 t})(1 - e^{-\alpha_2 t})
$$
이다. 두 수의 최댓값과 최솟값의 합은 두 수의 합이므로 $M = Y_1 + Y_2 - \min\{Y_1, Y_2\}$이다. 같은 항목의 (3)의 (iii)에 의해 $\min\{Y_1, Y_2\}$는 비율이 $\alpha_1 + \alpha_2$인 지수분포를 따르고, (4)에 의해 세 함수의 평균은 $\frac{1}{\alpha_1}$, $\frac{1}{\alpha_2}$, $\frac{1}{\alpha_1 + \alpha_2}$이다. 평균을 더하고 빼면 식을 얻는다. $\alpha_1 = 1$, $\alpha_2 = 2$이면 $1 + \frac12 - \frac13 = \frac76$이다.

**2.** 세 수 $a \le b \le c$에서 쌍마다의 최솟값은 $a$, $a$, $b$이므로
$$
c = (a + b + c) - (a + a + b) + a
$$
이다. 곧 최댓값은 세 수의 합에서 쌍마다의 최솟값의 합을 빼고 세 수의 최솟값을 더한 것이다. 쌍의 최솟값은 비율이 $2$, 셋의 최솟값은 비율이 $3$인 지수분포를 따르므로 평균은
$$
3 \cdot 1 - 3 \cdot \tfrac12 + \tfrac13 = \tfrac{11}{6}
$$
이다. $\frac{11}{6} = \frac13 + \frac12 + 1$은 첫째가 끝날 때까지, 이어서 둘째까지, 셋째까지 걸리는 시간의 평균을 더한 것으로 읽을 수 있다.

**3.** $M$이 비율이 $\beta > 0$인 지수분포를 따른다고 하자. 그러면 $t > 0$에서 $1 - e^{-\beta t} = (1 - e^{-\alpha_1 t})(1 - e^{-\alpha_2 t})$이다. $1 + x \le e^x$에서 $1 - e^{-\alpha_i t} \le \alpha_i t$이므로 오른쪽은 $\alpha_1\alpha_2 t^2$ 이하이다. 한편 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $e^{\beta t} \ge 1 + \beta t$이므로 왼쪽은 $1 - \dfrac{1}{1 + \beta t} = \dfrac{\beta t}{1 + \beta t}$ 이상이다. 따라서 모든 $t > 0$에서
$$
\frac{\beta}{1 + \beta t} \le \alpha_1\alpha_2\,t
$$
이다. $t$를 $0$에 가깝게 하면 왼쪽은 $\beta > 0$에, 오른쪽은 $0$에 가까워지므로 모순이다.
:::

:::exercise[두 창구의 손님 모으기 경주]
가 창구에는 비율 $\alpha > 0$로, 나 창구에는 비율 $\beta > 0$로 손님이 온다. 두 도착은 서로 독립인 포아송 과정이고, 시각의 집합은 이진 시각을 모두 원소로 갖는다. 가 창구에 셋째 손님이 오는 것이 나 창구에 둘째 손님이 오는 것보다 먼저이면 가 창구가 이긴다고 하자.

1. $\alpha = 2$, $\beta = 1$일 때 가 창구가 이길 확률을 구하여라.
2. $\alpha = \beta$일 때 가 창구가 이길 확률을 구하여라.
:::

:::solution
두 창구의 도착을 한데 모은 과정의 $i$번째 도착이 가 창구의 것이면 $\varepsilon_i = 1$, 아니면 $\varepsilon_i = 0$이라 하자. [[superposition-and-thinning|겹치기와 솎아내기]]의 (3)에 의해 $(\varepsilon_i)$는 $1$일 확률이 $p = \dfrac{\alpha}{\alpha + \beta}$인 표이고, 거의 확실히 두 창구의 도착 시각은 겹치지 않는다. 따라서 $e_1, \dots, e_4 \in \{0, 1\}$ 가운데 $1$이 $k$개이면 $\varepsilon_1 = e_1, \dots, \varepsilon_4 = e_4$일 확률은 $p^k(1 - p)^{4-k}$이다.

처음 네 번의 도착 가운데 가 창구의 것이 셋 이상이면 나 창구의 것은 하나 이하이므로 가 창구가 이긴다. 가 창구의 것이 둘 이하이면 나 창구의 것이 둘 이상이므로 가 창구가 진다. 그러므로 이길 확률은 네 번 가운데 셋 이상이 $1$일 확률이고
$$
4p^3(1 - p) + p^4
$$
이다.

**1.** $p = \frac23$이므로 $4 \cdot \frac{8}{27} \cdot \frac13 + \frac{16}{81} = \frac{32}{81} + \frac{16}{81} = \frac{16}{27}$이다.

**2.** $p = \frac12$이므로 $\frac{4}{16} + \frac{1}{16} = \frac{5}{16}$이다. 이길 확률은 두 비율의 비로만 정해지고, 두 비율을 같은 배로 키워도 바뀌지 않는다.
:::

:::exercise[기차를 기다린 시간의 합]
승객이 비율이 $\lambda > 0$인 포아송 과정에 따라 역에 오고, 기차는 정해진 실수 시각 $t > 0$에 떠난다. $T_n$과 $\overline{N}_s$는 [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]의 것이다. $t$까지 온 승객이 기다린 시간의 합을
$$
W = \sum_{i \,:\, T_i \le t} (t - T_i)
$$
라 하자. $T_i \le t$인 $i$는 유한 개이다.

1. $m \ge 0$, $M = 2^m$, $h = \dfrac{t}{M}$이라 할 때 다음을 보여라.
   $$
   \begin{aligned}
   h \sum_{k=1}^{M} \overline{N}_{(k-1)h} &\le W \\
   &\le h \sum_{k=1}^{M} \overline{N}_{kh}
   \end{aligned}
   $$
2. $W$가 적분가능하고 $\mathbb{E}(W) = \dfrac{\lambda t^2}{2}$임을 보여라.
3. 기차가 시각 $0$과 $t$ 사이에 한 번 더, 시각 $s$($0 < s < t$)에도 떠나 그때까지 온 승객을 태워 간다고 하자. 두 기차의 승객이 기다린 시간의 합의 평균을 가장 작게 하는 $s$를 구하여라.
:::

:::solution
**1.** 모든 도착 시각은 양수이므로 $T_i \le t$인 승객은 저마다 한 구간 $((j - 1)h, jh]$에 온다($1 \le j \le M$). $(j - 1)h < T_i \le jh$인 승객 한 명이 세 식에 이바지하는 양을 견준다. 이 승객은 $k \ge j$인 $\overline{N}_{kh}$에 하나씩 세어지므로 오른쪽에 $h(M - j + 1) = t - (j - 1)h$를 보탠다. 왼쪽에는 $k - 1 \ge j$인 $k$에서 세어지므로 $h(M - j) = t - jh$를 보탠다. $W$에는 $t - T_i$를 보태고, 이 수는 두 수 사이에 있다. $T_i \le t$인 모든 $i$에 걸쳐 더하면 된다.

**2.** $\mathcal{T}^{*} = \{kt/2^m : k, m \in \mathbb{Z}_{\ge 0}\}$은 $0$을 원소로 갖는 가산집합이므로, 포아송 과정의 뜀과 도착 시각의 (3)에 의해 $(\overline{N}_s)_{s \in \mathcal{T}^{*}}$는 비율이 $\lambda$인 포아송 과정이다. 1의 왼쪽과 오른쪽을 $f_m$, $g_m$이라 하자. 이 함수들은 $\overline{N}_s$ 유한 개의 일차결합이므로 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (3)의 (iii)에 의해 적분가능하고 급수 표현의 족이 정해진다. $\mathbb{E}(\overline{N}_s) = \lambda s$이므로
$$
\begin{aligned}
\mathbb{E}(f_m) &= \lambda h^2\,\frac{M(M - 1)}{2} \\
&= \frac{\lambda t^2}{2}\Bigl(1 - \frac1M\Bigr), \\
\mathbb{E}(g_m) &= \lambda h^2\,\frac{M(M + 1)}{2} \\
&= \frac{\lambda t^2}{2}\Bigl(1 + \frac1M\Bigr)
\end{aligned}
$$
이다. 두 평균의 차 $\dfrac{\lambda t^2}{M}$은 $m$이 커질 때 $0$으로 수렴한다. [[events-with-determined-probability|확률이 정해지는 사건]]의 (5)의 (i)에 의해 $W$는 적분가능하고, $\mathbb{E}(W)$는 모든 $m$에서 두 평균 사이에 있는 하나뿐인 수 $\dfrac{\lambda t^2}{2}$이다.

**3.** 첫 기차의 승객이 기다린 시간의 합의 평균은 2에 의해 $\dfrac{\lambda s^2}{2}$이다. 시각 $s$ 뒤의 승객이 $t$까지 기다린 시간의 합은, 모든 승객이 $t$까지 기다렸을 때의 합 $W$에서 $s$까지 온 승객의 몫을 뺀 것이다. $s$까지 온 승객의 몫은 $s$까지 기다린 시간의 합에 $(t - s)\,\overline{N}_s$를 더한 것이므로, 평균은
$$
\begin{aligned}
&\frac{\lambda t^2}{2} - \frac{\lambda s^2}{2} - (t - s)\lambda s \\
&\quad = \frac{\lambda (t - s)^2}{2}
\end{aligned}
$$
이다. 전체의 평균은
$$
\begin{aligned}
&\frac{\lambda}{2}\bigl(s^2 + (t - s)^2\bigr) \\
&\quad = \lambda\Bigl(s - \frac t2\Bigr)^2 + \frac{\lambda t^2}{4}
\end{aligned}
$$
이므로 $s = \frac t2$일 때 가장 작고, 그 값은 기차가 한 번일 때의 절반이다.
:::

:::exercise[한 명씩 또는 두 명씩 오는 손님]
$(A_t)$와 $(B_t)$가 비율이 모두 $1$인 서로 독립인 포아송 과정이고 $M_t = A_t + 2B_t$라 하자. 혼자 오는 손님과 둘이 함께 오는 손님을 모두 센 것이다. 시각의 집합은 이진 시각의 집합 $D$이다.

1. $P(M_1 = 0)$, $\mathbb{E}(M_1)$, $P(M_1 = 3)$을 구하여라.
2. $(M_t)$가 어떤 비율의 포아송 과정도 아님을 보여라.
3. $D$의 원소 $0 = t_0 < t_1 < \dots < t_n$에서 증분 $M_{t_l} - M_{t_{l-1}}$들은 서로 독립이고, 저마다의 분포는 구간의 길이로만 정해짐을 보여라. [[characterization-of-the-poisson-process|포아송 과정의 특성화]]의 세 조건 가운데 무엇이 성립하지 않는지, 그 조건에 나오는 극한을 구해 답하여라.
:::

:::solution
**1.** $M_1 = 0$인 것은 $A_1 = B_1 = 0$일 때이므로 $P(M_1 = 0) = \psi_1(0)^2 = e^{-2}$이다. $\mathbb{E}(M_1) = \mathbb{E}(A_1) + 2\,\mathbb{E}(B_1) = 3$이다. $M_1 = 3$인 것은 $(A_1, B_1)$이 $(3, 0)$이거나 $(1, 1)$일 때이므로
$$
\begin{aligned}
P(M_1 = 3) &= \psi_1(3)\,\psi_1(0) + \psi_1(1)^2 \\
&= \Bigl(\frac16 + 1\Bigr)e^{-2} = \frac76\,e^{-2}
\end{aligned}
$$
이다.

**2.** 비율이 $\mu$인 포아송 과정이라 하자. $P(M_1 = 0) = e^{-\mu}$이므로 1에 의해 $\mu = 2$이다. 그런데 [[poisson-process|포아송 과정]]의 (2)의 (ii)에 의해 $\mathbb{E}(M_1) = \mu = 2$이어야 하므로 $\mathbb{E}(M_1) = 3$과 어긋난다.

**3.** $h_l = t_l - t_{l-1}$이라 하자. 서로 독립인 두 포아송 과정의 정의에 의해, $0$ 이상인 정수 $a_l$, $b_l$에 대하여 모든 $l$에서 $(A_t)$의 $l$번째 증분이 $a_l$이고 $(B_t)$의 $l$번째 증분이 $b_l$일 확률은 $\prod_l \psi_{h_l}(a_l)\,\psi_{h_l}(b_l)$이다. $k_1, \dots, k_n$을 정하고 모든 $l$에서 $a_l + 2b_l = k_l$인 유한 개의 경우를 더하면
$$
\begin{aligned}
&P\Bigl(\bigcap_{l=1}^{n} \{M_{t_l} - M_{t_{l-1}} = k_l\}\Bigr) \\
&\quad = \prod_{l=1}^{n} \sum_{a + 2b = k_l} \psi_{h_l}(a)\,\psi_{h_l}(b)
\end{aligned}
$$
이다. 곱의 $l$번째 인수는 $l$번째 증분이 $k_l$일 확률이고 $h_l$로만 정해진다. 따라서 증분은 서로 독립이고 분포는 길이로만 정해진다. 곧 특성화의 조건 (a)와 (b)에 해당하는 성질은 성립한다.

$h = 2^{-m}$이라 하자. $M_h = 1$인 것은 $A_h = 1$, $B_h = 0$일 때이므로
$$
\begin{aligned}
&2^m P(M_h \ge 2) \\
&\quad = \frac{1 - e^{-2h} - h e^{-2h}}{h} \\
&\quad = \frac{1 - e^{-2h}}{h} - e^{-2h}
\end{aligned}
$$
이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $1 - 2h \le e^{-2h} \le \dfrac{1}{1 + 2h}$이므로
$$
\frac{2}{1 + 2h} \le \frac{1 - e^{-2h}}{h} \le 2
$$
이다. $m$이 커지면 첫 항은 $2$로, $e^{-2h}$은 $1$로 수렴하므로 극한은 $2 - 1 = 1$이다. $0$이 아니므로 조건 (c)가 성립하지 않는다. 극한 $1$은 두 명이 함께 오는 비율이다.
:::

:::exercise[정한 시각을 품은 간격]
비율이 $\lambda > 0$인 포아송 과정의 도착 시각을 $T_1, T_2, \dots$라 하고 $T_0 = 0$으로 둔다. 실수 시각의 횟수 $\overline{N}_t$는 [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]의 것이다. $0 < \ell \le t$인 실수 $\ell$, $t$를 정하고, $T_n \le t < T_{n+1}$인 $n$에 대하여 $U = t - T_n$, $V = T_{n+1} - t$라 하자. $U + V$는 $t$를 품은 간격의 길이이다.

1. $0 < s \le t$이고 $r \ge 0$이면, $U \ge s$이고 $V > r$인 것은 정확히 $\overline{N}_{t+r} = \overline{N}_{t-s}$일 때임을 보이고, $P(U \ge s,\ V > r) = e^{-\lambda(s + r)}$임을 보여라.
2. $\{V > \ell\} \cup \{U \ge \ell\}$의 확률을 구하고, 이 사건이 일어나면 $U + V > \ell$임을 보여라.
3. $\lambda = \ell = 1$, $t \ge 1$일 때 2의 확률을 첫 간격 $T_1$이 $1$보다 클 확률과 견주고, 차이가 나는 까닭을 말하여라.
:::

:::solution
**1.** $U \ge s$는 $T_n \le t - s$, $V > r$는 $T_{n+1} > t + r$이라는 것이다. $T_n \le t < T_{n+1}$이므로 두 조건이 함께 성립하는 것은 $t - s$보다 크고 $t + r$ 이하인 도착 시각이 없을 때, 곧 $\overline{N}_{t+r} = \overline{N}_{t-s}$일 때이다. $s = t$이면 $n = 0$이라는 조건이고, 이때에도 같은 말이다. 포아송 과정의 뜀과 도착 시각의 (3)을 $\mathcal{T}^{*} = \{0,\ t - s,\ t + r\}$에 쓰면, 이 증분이 $0$일 확률은 $\psi_{\lambda(s + r)}(0) = e^{-\lambda(s + r)}$이다.

**2.** $\{V > \ell\}$은 $\overline{N}_{t+\ell} = \overline{N}_t$라는 것이므로 확률이 $e^{-\lambda\ell}$이다. $t < T_{n+1}$이므로 언제나 $V > 0$이다. 그래서 1에서 $s = \ell$, $r = 0$으로 두면 $P(U \ge \ell) = e^{-\lambda\ell}$이고, $s = r = \ell$로 두면 두 사건이 함께 일어날 확률은 $e^{-2\lambda\ell}$이다. 따라서 [[events-with-determined-probability|확률이 정해지는 사건]]의 (2)의 (i)에 의해 구하는 확률은
$$
2e^{-\lambda\ell} - e^{-2\lambda\ell}
$$
이다. $V > \ell$이면 $U \ge 0$이므로 $U + V > \ell$이고, $U \ge \ell$이면 $V > 0$이므로 역시 $U + V > \ell$이다.

**3.** 2의 확률은 $2e^{-1} - e^{-2} = 0.600\cdots$이고, $P(T_1 > 1) = e^{-1} = 0.367\cdots$이다. 따라서 $t$를 품은 간격은 적어도 $0.6$의 확률로 $1$보다 길지만, 첫 간격이 $1$보다 길 확률은 $0.4$보다 작다. 모든 간격 $T_{n+1} - T_n$은 같은 지수분포를 따르지만, 정한 시각을 품는 간격을 고르면 긴 간격이 뽑히기 쉽다. $V$만으로도 이미 평균이 $\frac1\lambda$인 지수분포의 꼬리를 가지고, 여기에 $U$가 더해진다.
:::

:::exercise[빈 시간의 확률로 정해지는 과정]
$P$가 $\mathcal{C}_{D,\mathbb{Z}_{\ge 0}}$ 위의 확률이고 [[characterization-of-the-poisson-process|포아송 과정의 특성화]]의 조건 (a), (b), (c)를 만족한다고 하자. $N_t$는 시각 $t \in D$의 좌표이다.

1. $P(N_1 = 0) = \frac14$이라 하자. $P(N_{1/2} = 0)$과 $P(N_2 \ge 2)$를 구하여라.
2. 1의 가정에서 $P(N_1 = 1)$을 구하고, $\frac14$보다 큼을 보여라.
3. $P(N_1 = 1) > \frac1e$일 수 있는가?
:::

:::solution
**1.** 특성화의 (1)에 의해 $(N_t)$는 비율이 $\lambda = -\ln\frac14 = 2\ln 2$인 포아송 과정이다. 따라서 $P(N_{1/2} = 0) = e^{-\lambda/2} = e^{-\ln 2} = \frac12$이다. 또 $2\lambda = 4\ln 2$이고 $e^{-2\lambda} = \frac{1}{16}$이므로
$$
\begin{aligned}
&P(N_2 \ge 2) \\
&\quad = 1 - \psi_{2\lambda}(0) - \psi_{2\lambda}(1) \\
&\quad = 1 - \frac{1 + 4\ln 2}{16} = 0.764\cdots
\end{aligned}
$$
이다.

**2.** $P(N_1 = 1) = \lambda e^{-\lambda} = \dfrac{2\ln 2}{4} = \dfrac{\ln 2}{2}$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)를 $x = \frac12$에 쓰면 $e^{1/2} < \bigl(1 - \frac12\bigr)^{-1} = 2$이므로 $\ln 2 > \frac12$이고, $\dfrac{\ln 2}{2} > \dfrac14$이다. 빈 시간의 확률 하나를 정하면 나머지 확률이 모두 정해지므로, $P(N_1 = 0) = P(N_1 = 1) = \frac14$인 과정은 (a), (b), (c)를 함께 만족하지 않는다.

**3.** 그럴 수 없다. $\lambda = -\ln P(N_1 = 0)$으로 두면 특성화의 (1)에 의해 $P(N_1 = 1) = \lambda e^{-\lambda}$이다. $1 + x \le e^x$에 $x = \lambda - 1$을 넣으면 $\lambda \le e^{\lambda - 1}$이므로 $\lambda e^{-\lambda} \le e^{-1}$이다. 등호는 $\lambda = 1$일 때 성립한다.
:::
