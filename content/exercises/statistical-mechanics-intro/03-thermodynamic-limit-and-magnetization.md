---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-31
---

:::exercise[마름모꼴 영역의 변의 개수]
$\Lambda$가 $\mathbb{Z}^d$의 공집합이 아닌 유한 부분집합이라 하자.

1. $2|\mathbb{E}_{\Lambda}| + |\delta(\Lambda)| = 2d|\Lambda|$임을 보여라.
2. $d = 2$이고 $r$이 $0$ 이상인 정수일 때 $D_r = \{x \in \mathbb{Z}^2 : \|x\|_1 \le r\}$이라 하자. $|D_r|$, $|\delta(D_r)|$, $|\mathbb{E}_{D_r}|$을 구하라.
3. $r$마다 $D_r$의 경계 조건 $\eta_r$이 정해져 있다고 하자. $r$이 $\infty$로 갈 때
   $$
   \frac{1}{|D_r|}\bigl(\ln Z^{\eta_r}_{D_r} - \ln Z^{\mathrm{f}}_{D_r}\bigr)
   $$
   가 $0$으로 수렴함을 보여라.
:::

:::solution
**1.** $x \in \Lambda$와 $x$를 한 끝으로 갖는 $\mathbb{E}^d$의 변의 쌍을 센다. 점마다 이웃이 $2d$개이므로 쌍은 $2d|\Lambda|$개이다. 두 끝이 모두 $\Lambda$에 있는 변은 두 번, 한 끝만 $\Lambda$에 있는 변은 한 번 세어진다.

**2.** 첫 좌표가 $i$($|i| \le r$)인 $D_r$의 점은 $2(r - |i|) + 1$개이므로
$$
\begin{aligned}
|D_r| &= (2r + 1) \\
&\quad + 2\sum_{k=1}^{r}\bigl(2(r - k) + 1\bigr) \\
&= (2r + 1) + 2r^2
\end{aligned}
$$
이다. $1$부터 차례로 더한 홀수 $r$개의 합이 $r^2$이라는 것을 썼다.

$\delta(D_r)$의 변은 $\|x\|_1 = r$인 점 $x$에서 $\|y\|_1 = r + 1$인 이웃 $y$로 간다. $r \ge 1$이면 $\|x\|_1 = r$인 점은 $4r$개이다. 그 가운데 좌표축 위의 $4$개는 그런 이웃이 $3$개이고, 나머지 $4r - 4$개는 $2$개이다. 따라서
$$
|\delta(D_r)| = 12 + 2(4r - 4) = 8r + 4
$$
이다. $r = 0$이면 $4$개이므로 같은 식이 성립한다. 1에 의해
$$
\begin{aligned}
2|\mathbb{E}_{D_r}| &= 4(2r^2 + 2r + 1) \\
&\quad - (8r + 4) = 8r^2
\end{aligned}
$$
이고 $|\mathbb{E}_{D_r}| = 4r^2$이다.

**3.** [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 (2)의 (ii)에 의해 그 절댓값은
$$
\frac{\beta\,|\delta(D_r)|}{|D_r|} = \frac{\beta(8r + 4)}{2r^2 + 2r + 1}
$$
이하이다. $r \ge 1$이면 $8r + 4 \le 12r$이고 분모는 $2r^2$보다 크므로 이 수는 $\frac{6\beta}{r}$ 이하이고 $0$으로 수렴한다.
:::

:::exercise[1차원에서 경계가 원점에 미치는 영향]
$d = 1$, $h = 0$이고 $\beta = \frac{1}{2}\ln 5$라 하자.

1. $\tanh\beta = \frac{2}{3}$임을 확인하라.
2. $\langle \sigma_0 \rangle^{+}_{\Lambda_n} \le \frac{1}{100}$인 $0$ 이상의 정수 $n$ 가운데 가장 작은 것을 구하라. $\bigl(\frac{2}{3}\bigr)^{13}$은 약 $0.005138$이다.
3. 2의 $n$에서는 $\Lambda_n$의 모든 경계 조건 $\eta$에서 $|\langle \sigma_0 \rangle^{\eta}_{\Lambda_n}| \le \frac{1}{100}$임을 보여라.
:::

:::solution
**1.** $\exp(2\beta) = 5$이므로
$$
\tanh\beta = \frac{\exp(2\beta) - 1}{\exp(2\beta) + 1} = \frac{4}{6} = \frac{2}{3}
$$
이다.

**2.** $t = \frac{2}{3}$이라 하자. [[spontaneous-magnetization|자발 자화]]의 (5)에 의해
$$
\langle \sigma_0 \rangle^{+}_{\Lambda_n} = \frac{2t^{n+1}}{1 + t^{2n+2}}
$$
이고, [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 (5)의 (iii)에 의해 이 값은 $n$에 대하여 커지지 않는다. 그러므로 $n = 12$에서 $\frac{1}{100}$보다 크고 $n = 13$에서 $\frac{1}{100}$ 이하이면 답은 $13$이다.

$n = 12$이면 $2t^{13}$은 약 $0.010276$이고 분모는 $1 + t^{26} < 1.00003$이므로 값은 $0.01027$보다 크다. $n = 13$이면 분모가 $1$보다 크므로 값은 $2t^{14} = \frac{2}{3}\cdot 2t^{13}$보다 작고, 이것은 약 $0.00685$이다. 따라서 답은 $13$이다.

**3.** $\sigma_0$은 증가함수이므로 격자 위의 이징 모형과 경계 조건의 (5)의 (ii)에 의해
$$
\langle \sigma_0 \rangle^{-}_{\Lambda_n} \le \langle \sigma_0 \rangle^{\eta}_{\Lambda_n} \le \langle \sigma_0 \rangle^{+}_{\Lambda_n}
$$
이다. $h = 0$이므로 같은 항목의 (4)에 의해 맨 왼쪽은 $-\langle \sigma_0 \rangle^{+}_{\Lambda_n}$이다. $n = 13$에서 $\langle \sigma_0 \rangle^{+}_{\Lambda_n} \le \frac{1}{100}$이므로 구하는 부등식이 나온다.
:::

:::exercise[층을 쌓아 차원을 올리기]
$\beta \ge 0$이고 $h$가 실수라 하자. $d$차원 격자의 압력을 $\psi_d(\beta, h)$로 쓴다.

1. $h \ge 0$이라 하자. $\mathbb{Z}^{d+1}$의 상자 $B_N$에서 마지막 좌표만 다른 두 점을 잇는 변의 상호작용을 $s$로 바꾼 자유 경계 조건의 이징 모형의 분배함수를 $Z(s)$라 하자. $0 \le s$이면 $\ln Z(s)$의 미분계수가 $0$ 이상이고 $N^d(N - 1)$ 이하임을 보여라.
2. $\psi_d(\beta, h) \le \psi_{d+1}(\beta, h) \le \psi_d(\beta, h) + \beta$임을 보여라.
3. 모든 자연수 $d$에서 다음을 보여라.
   $$
   \begin{aligned}
   0 &\le \psi_d(\beta, 0) - \ln(2\cosh\beta) \\
   &\le (d - 1)\beta
   \end{aligned}
   $$
:::

:::solution
**1.** 마지막 좌표만 다른 변은 $N^d(N - 1)$개이다. 이 변의 집합을 $F$라 하면 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (8)에 의해 $\ln Z(s)$의 미분계수는 $\sum_{e \in F}\langle \sigma_e \rangle_s$이다. $\langle \cdot \rangle_s$는 그 모형의 기댓값이다. $\sigma_e \le 1$이므로 이 수는 $|F|$ 이하이다. $s \ge 0$, $\beta \ge 0$, $h \ge 0$이므로 [[griffiths-first-inequality|그리피스의 첫째 부등식]]의 (4)에 의해 $\langle \sigma_e \rangle_s \ge 0$이고, 미분계수는 $0$ 이상이다.

**2.** $\psi_d$와 $\psi_{d+1}$은 $h$의 부호를 바꾸어도 같으므로([[ising-pressure|압력의 존재]]의 (3)) $h \ge 0$이라 해도 된다. $s = 0$이면 $B_N$은 마지막 좌표로 나눈 $N$개의 층으로 갈라지고, 층마다 $\mathbb{Z}^d$의 상자 $B_N$ 위의 모형과 같다. 유한 그래프 위의 이징 모형의 (4)의 (ii)를 되풀이해 쓰면 $\ln Z(0) = N\ln Z^{\mathrm{f}}_{B_N}$이고, 오른쪽의 $B_N$은 $\mathbb{Z}^d$의 것이다.

$Z(\beta)$는 $\mathbb{Z}^{d+1}$의 상자 $B_N$의 자유 경계 조건의 분배함수이다. 1과 [[mean-value-theorem|평균값 정리]]에 의해
$$
\begin{aligned}
0 &\le \ln Z(\beta) - \ln Z(0) \\
&\le \beta N^d(N - 1)
\end{aligned}
$$
이다. $\beta = 0$이면 모두 $0$이다. $N^{d+1}$로 나누면, 차원을 위첨자로 적어
$$
\begin{aligned}
\psi^{(d)}_N(\beta, h) &\le \psi^{(d+1)}_N(\beta, h) \\
&\le \psi^{(d)}_N(\beta, h) + \beta
\end{aligned}
$$
이다. $N$을 $\infty$로 보내면 압력의 존재의 (1)과 [[limits-preserve-inequalities|극한과 부등식]]에 의해 구하는 부등식이 나온다.

**3.** 압력의 존재의 (5)에 $h = 0$을 넣으면 $\psi_1(\beta, 0) = \ln(\exp(\beta) + \exp(-\beta)) = \ln(2\cosh\beta)$이다. 2를 $d - 1$번 쓰면 구하는 부등식이다. $d = 1$이면 양쪽이 모두 등호이다.
:::

:::exercise[플러스 상태에서 본 상자의 평균 스핀]
$h = 0$이고 $m = m^*(\beta) > 0$이라 하자. $0$ 이상인 정수 $k$에 대하여
$$
M_k = \frac{1}{|\Lambda_k|}\sum_{x \in \Lambda_k}\sigma_x
$$
로 둔다. $\mu^{\pm} = \mu^{\pm}_{\beta,0}$은 무한한 배열 위의 확률이고, $\{M_k \ge c\}$는 $\Lambda_k$의 스핀으로 정한 $M_k$의 값이 $c$ 이상인 배열의 집합이다.

1. $\langle M_k \rangle^{+} = m$이고 $\langle M_k^2 \rangle^{+} \ge m^2$임을 보여라.
2. 모든 $k$에서 $\mu^{+}(M_k \ge \frac{m}{2}) \ge \frac{m}{2 - m}$임을 보여라.
3. 모든 $k$에서 $\mu^{-}(M_k \le -\frac{m}{2}) \ge \frac{m}{2 - m}$임을 보여라.
:::

:::solution
$M_k$는 $\{-1, 1\}^{\Lambda_k}$ 위의 국소 함수이고 값은 $-1$과 $1$ 사이에 있다.

**1.** [[infinite-volume-spin-correlations|무한 격자의 스핀 상관]]의 (3)의 (i)에 의해 $\langle \cdot \rangle^{+}$는 선형이고, [[spontaneous-magnetization|자발 자화]]의 (3)에 의해 모든 $x$에서 $\langle \sigma_x \rangle^{+} = m$이다. 따라서 $\langle M_k \rangle^{+} = m$이다. $M_k$는 증가함수이므로 무한 격자의 스핀 상관의 (3)의 (ii)에서 $f = g = M_k$로 두면 $\langle M_k^2 \rangle^{+} \ge m^2$이다.

**2.** $p = \mu^{+}(M_k \ge \frac{m}{2})$라 하자. 모든 배열에서 $M_k$는, $M_k \ge \frac{m}{2}$이면 $1$ 이하이고 아니면 $\frac{m}{2}$ 이하이다. 무한 격자의 스핀 상관의 (4)에 의해 $\langle M_k \rangle^{+}$는 $\Lambda_k$ 위의 배열마다의 확률로 구한 평균이므로
$$
m = \langle M_k \rangle^{+} \le p + (1 - p)\frac{m}{2}
$$
이다. 정리하면 $\frac{m}{2} \le p\bigl(1 - \frac{m}{2}\bigr)$이다. $m < 1$이므로(자발 자화의 (1)) 나누어 $p \ge \frac{m}{2 - m}$을 얻는다.

**3.** $f : \{-1, 1\}^F \to \mathbb{R}$에 대하여 $f'(\sigma) = f(-\sigma)$로 둔다. [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (5)의 (ii)에 의해 $f$는 $\sigma_A$($A \subseteq F$)의 일차결합이고, $(-\sigma)_A = (-1)^{|A|}\sigma_A$이다. $h = 0$이면 무한 격자의 스핀 상관의 (3)의 (iii)에 의해 $\langle \sigma_A \rangle^{-} = (-1)^{|A|}\langle \sigma_A \rangle^{+}$이므로 $\langle f \rangle^{-} = \langle f' \rangle^{+}$이다.

$f$를 $M_k \le -\frac{m}{2}$이면 $1$, 아니면 $0$인 함수로 두자. $M_k(-\sigma) = -M_k(\sigma)$이므로 $f'$은 $M_k \ge \frac{m}{2}$이면 $1$, 아니면 $0$이다. 따라서 $\mu^{-}(M_k \le -\frac{m}{2}) = \mu^{+}(M_k \ge \frac{m}{2})$이고 2에서 결론이 나온다.
:::

:::exercise[압력의 기울기와 이웃한 스핀의 상관]
$h \ge 0$이라 하고 $1 \le i \le d$에서 $c_i(\beta, h) = \langle \sigma_0\sigma_{e_i} \rangle^{\mathrm{f}}_{\beta,h}$로 쓴다.

1. $0 \le \beta < \beta'$이면 다음을 보여라.
   $$
   \begin{aligned}
   &\frac{\psi(\beta', h) - \psi(\beta, h)}{\beta' - \beta} \\
   &\quad \le \sum_{i=1}^{d} c_i(\beta', h)
   \end{aligned}
   $$
2. $\psi(\beta, 0) \ge d\beta$임을 보여라.
3. $\beta > 0$이면 모든 $i$에서 $c_i(\beta, 0) \ge 1 - \frac{\ln 2}{\beta}$임을 보여라.
:::

:::solution
**1.** $N$이 자연수이고 $\psi_N(\beta, h) = N^{-d}\ln Z^{\mathrm{f}}_{B_N;\beta,h}$라 하자. [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (8)에 의해 $\psi_N$의 $\beta$에 대한 미분계수는
$$
\frac{1}{N^d}\sum_{e \in \mathbb{E}_{B_N}}\langle \sigma_e \rangle^{\mathrm{f}}_{B_N;\beta,h}
$$
이다.

$s \in [\beta, \beta']$이고 $e = \{x, x + e_i\} \in \mathbb{E}_{B_N}$이라 하자. $B_N \subseteq \Lambda_n$인 모든 $n$에서 [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 (6)에 의해 $\langle \sigma_e \rangle^{\mathrm{f}}_{B_N;s,h} \le \langle \sigma_e \rangle^{\mathrm{f}}_{\Lambda_n;\beta',h}$이다. $n$을 $\infty$로 보내고 평행이동([[infinite-volume-spin-correlations|무한 격자의 스핀 상관]]의 (2)의 (iii))을 쓰면
$$
\langle \sigma_e \rangle^{\mathrm{f}}_{B_N;s,h} \le \langle \sigma_e \rangle^{\mathrm{f}}_{\beta',h} = c_i(\beta', h)
$$
이다. $\mathbb{E}_{B_N}$에서 $i$번째 좌표의 방향인 변은 $N^{d-1}(N - 1) \le N^d$개이고 $c_i(\beta', h) \ge 0$이므로, $s$에서의 미분계수는 $\sum_i c_i(\beta', h)$ 이하이다. [[mean-value-theorem|평균값 정리]]에 의해
$$
\begin{aligned}
&\psi_N(\beta', h) - \psi_N(\beta, h) \\
&\quad \le (\beta' - \beta)\sum_{i=1}^{d} c_i(\beta', h)
\end{aligned}
$$
이고, $N$을 $\infty$로 보내면 [[ising-pressure|압력의 존재]]의 (1)에 의해 결론이 나온다.

**2.** 모든 스핀이 $1$인 배열 하나의 가중치만 남기면 $Z^{\mathrm{f}}_{B_N;\beta,0} \ge \exp(\beta|\mathbb{E}_{B_N}|)$이다. $|\mathbb{E}_{B_N}| = dN^{d-1}(N - 1)$이므로
$$
\psi_N(\beta, 0) \ge d\beta\Bigl(1 - \frac{1}{N}\Bigr)
$$
이고, $N$을 $\infty$로 보내면 $\psi(\beta, 0) \ge d\beta$이다.

**3.** 압력의 존재의 (3)에 의해 $\psi(0, 0) = \ln 2$이다. 1에서 $\beta$, $\beta'$ 자리에 $0$, $\beta$를 넣고 2를 쓰면
$$
\begin{aligned}
d - \frac{\ln 2}{\beta} &\le \frac{\psi(\beta, 0) - \psi(0, 0)}{\beta} \\
&\le \sum_{j=1}^{d} c_j(\beta, 0)
\end{aligned}
$$
이다. 모든 $j$에서 $c_j(\beta, 0) \le 1$이므로 $j \ne i$인 $d - 1$개를 $1$로 바꾸면 $c_i(\beta, 0) \ge 1 - \frac{\ln 2}{\beta}$이다.
:::

:::exercise[외부장과 상자의 극한을 취하는 순서]
$\beta \ge 0$을 고정하고 위첨자 $\ast$가 $\mathrm{f}$, $+$, $-$ 가운데 하나라 하자. $h > 0$과 $0$ 이상인 정수 $n$에 대하여 $a^{\ast}_n(h) = \langle \sigma_0 \rangle^{\ast}_{\Lambda_n;\beta,h}$로 쓴다.

1. 세 경계 조건에서 먼저 $h$를 $0$으로 오른쪽에서 보내고 다음에 $n$을 $\infty$로 보낸 극한을 구하라.
2. 세 경계 조건에서 먼저 $n$을 $\infty$로 보내고 다음에 $h$를 $0$으로 오른쪽에서 보낸 극한을 구하라.
3. 두 순서의 결과가 같은 것은 언제인가?
:::

:::solution
$m^* = m^*(\beta)$로 쓴다.

**1.** $n$을 고정하면 $\langle \sigma_0 \rangle^{\ast}_{\Lambda_n;\beta,h}$는 모든 실수 $h$에서 정해진 연속함수이다([[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (8)). 따라서 $h$를 $0$으로 보낸 극한은 $\langle \sigma_0 \rangle^{\ast}_{\Lambda_n;\beta,0}$이다.

- $\mathrm{f}$이면 이 값은 유한 그래프 위의 이징 모형의 (1)에 의해 $0$이고, $n$을 보낸 극한도 $0$이다.
- $+$이면 $n$을 보낸 극한은 [[spontaneous-magnetization|자발 자화]]의 (1)에 의해 $m^*$이다.
- $-$이면 $n$을 보낸 극한은 $m^{-}(\beta, 0)$이고, 자발 자화의 (3)에 의해 $-m^*$이다.

**2.** $h > 0$을 고정하고 $n$을 보내면 [[infinite-volume-spin-correlations|무한 격자의 스핀 상관]]의 (1)에 의해 극한은 $\langle \sigma_0 \rangle^{\ast}_{\beta,h}$이다. $\pm$이면 이것은 $m^{\pm}(\beta, h)$이다. $\mathrm{f}$이면 [[magnetization-as-derivative|압력의 미분계수와 자화]]의 (5)에 의해 $m^{-}(\beta, h)$이다. 같은 항목의 (4)에 의해 $h$를 $0$으로 오른쪽에서 보내면 $m^{+}(\beta, h)$와 $m^{-}(\beta, h)$는 모두 $m^*$로 수렴한다. 따라서 세 경계 조건에서 결과가 모두 $m^*$이다.

**3.** 두 순서의 결과는 다음과 같다.

| 경계 조건 | $h$ 먼저 | $n$ 먼저 |
|---|---|---|
| $\mathrm{f}$ | $0$ | $m^*$ |
| $+$ | $m^*$ | $m^*$ |
| $-$ | $-m^*$ | $m^*$ |

$+$에서는 언제나 같다. $\mathrm{f}$와 $-$에서는 정확히 $m^*(\beta) = 0$일 때 같다.

상자가 유한하면 외부장이 사라질 때 경계 조건만 남는다. 상자를 먼저 키우면 아주 약한 외부장도 상자 전체에서 모이므로, 경계 조건이 무엇이었든 외부장의 방향이 이긴다.
:::

:::exercise[플러스 상태로 가는 경계 조건]
$\beta \ge 0$이고 $h$가 실수라 하자. $n$마다 $\Lambda_n$의 경계 조건 $\eta_n$이 정해져 있고, 모든 $x \in \mathbb{Z}^d$에서
$$
\lim_{n \to \infty}\langle \sigma_x \rangle^{\eta_n}_{\Lambda_n;\beta,h} = m^{+}(\beta, h)
$$
라 하자. $x \in \Lambda_n$인 $n$에서만 생각한다.

1. 모든 국소 함수 $f$에서 $\langle f \rangle^{\eta_n}_{\Lambda_n;\beta,h}$가 $\langle f \rangle^{+}_{\beta,h}$로 수렴함을 보여라.
2. $\zeta_n$도 $\Lambda_n$의 경계 조건이고 모든 $y$에서 $\eta_n(y) \le \zeta_n(y)$이면 $\zeta_n$에서도 1의 결론이 성립함을 보여라.
3. $h = 0$이고 $m^*(\beta) > 0$이라 하자. 한 점의 스핀 대신 "$|A| = 2$인 모든 $A$에서 $\langle \sigma_A \rangle^{\eta_n}_{\Lambda_n}$이 $\langle \sigma_A \rangle^{+}$로 수렴한다"를 가정하면 1의 결론이 나오지 않음을 보여라.
:::

:::solution
**1.** $f : \{-1, 1\}^F \to \mathbb{R}$라 하자. $F = \emptyset$이면 $f$는 상수이므로 확인할 것이 없다. $F \ne \emptyset$이면 $F$와 $\{-1, 1\}^F$가 유한집합이므로, 모든 $x \in F$와 $\sigma$에서 $|f(\sigma^{x+}) - f(\sigma^{x-})| \le 2c$인 실수 $c$가 있다.

$F \subseteq \Lambda_n$이라 하고, $\langle \cdot \rangle^{\eta_n}_{\Lambda_n}$과 $\langle \cdot \rangle^{+}_{\Lambda_n}$이 정하는 $\{-1, 1\}^F$ 위의 두 확률을 생각한다. [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 (5)의 (ii)에 의해 모든 증가함수의 기댓값은 뒤의 것이 앞의 것 이상이다. 따라서 [[ising-boundary-monotonicity|이징 모형의 단조성과 경계 조건]]의 (5)에 의해
$$
\begin{aligned}
&|\langle f \rangle^{+}_{\Lambda_n} - \langle f \rangle^{\eta_n}_{\Lambda_n}| \\
&\quad \le c\sum_{x \in F}\bigl(\langle \sigma_x \rangle^{+}_{\Lambda_n} - \langle \sigma_x \rangle^{\eta_n}_{\Lambda_n}\bigr)
\end{aligned}
$$
이다.

$x \in F$에서 $\langle \sigma_x \rangle^{+}_{\Lambda_n}$은 $\langle \sigma_x \rangle^{+} = m^{+}(\beta, h)$로 수렴하고([[spontaneous-magnetization|자발 자화]]의 (3)), 가정에 의해 $\langle \sigma_x \rangle^{\eta_n}_{\Lambda_n}$도 같은 수로 수렴한다. 그러므로 오른쪽은 $0$으로 수렴한다. $\langle f \rangle^{+}_{\Lambda_n}$이 $\langle f \rangle^{+}$로 수렴하므로 $\langle f \rangle^{\eta_n}_{\Lambda_n}$도 그렇다.

**2.** 격자 위의 이징 모형과 경계 조건의 (5)의 (ii)에 의해
$$
\langle \sigma_x \rangle^{\eta_n}_{\Lambda_n} \le \langle \sigma_x \rangle^{\zeta_n}_{\Lambda_n} \le \langle \sigma_x \rangle^{+}_{\Lambda_n}
$$
이다. 양 끝이 $m^{+}(\beta, h)$로 수렴하므로 [[squeeze-lemma|조임 정리]]에 의해 가운데도 그렇다. 따라서 $\zeta_n$이 1의 가정을 만족한다.

**3.** $\eta_n$을 마이너스 경계 조건으로 둔다. $|A| = 2$이면 격자 위의 이징 모형과 경계 조건의 (4)에 의해 $\langle \sigma_A \rangle^{-}_{\Lambda_n} = \langle \sigma_A \rangle^{+}_{\Lambda_n}$이고, 이것은 $\langle \sigma_A \rangle^{+}$로 수렴한다. 그러나 $\langle \sigma_0 \rangle^{-}_{\Lambda_n}$은 $m^{-}(\beta, 0) = -m^*(\beta)$로 수렴하고, $m^*(\beta) > 0$이므로 이것은 $\langle \sigma_0 \rangle^{+} = m^*(\beta)$와 다르다.
:::
