---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 Central Limit Theorem for Bernoulli Trials, 연습문제 1 (p.338) — 문제 '시행 $50$번에서 두 정규 근사값'과 같은 발상(이항확률의 합을 표준정규 밀도함수 아래의 넓이로 어림한다). 출처는 동전 $100$번에서 몇 범위의 확률을 어림하라고 하고, 이 문제는 $n = 50$, $p = 2/5$에서 보정하지 않은 값과 반 칸 보정한 값을 실제 값과 견준다"
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 Central Limit Theorem for Bernoulli Trials, 연습문제 4 (p.338)와 연습문제 14 의 (a) (p.339) — 문제 '꼬리가 $1/20$ 이하가 되는 배수'와 같은 발상(성공 횟수가 평균에서 벗어날 확률을 체비쇼프 부등식과 정규 근사로 견주고, 확률 $0.95$를 보장하는 범위를 구한다). 이 문제는 꼬리의 극한이 $1/20$ 이하가 되는 $A = 5/2$를 꼬리 어림으로 증명하고, 체비쇼프 부등식이 같은 것을 주려면 $A^2 \\ge 20$이어야 함을 보인다"
added: 2026-12-17
---

:::exercise[시행 $50$번에서 두 정규 근사값]
[[normal-approximation-examples|정규 근사의 계산 예]]의 기호 $h$, $T_{i,j}$, $G^0_{i,j}$, $G^1_{i,j}$를 $n = 50$, $p = 2/5$에 쓴다.

1. $s$, $h$, $x_{18}$, $x_{20}$, $x_{22}$를 구하라.
2. $T_{18,22}$, $G^0_{18,22}$, $G^1_{18,22}$를 계산하고, 두 근사값 가운데 실제 값에 가까운 쪽을 말하라.
3. $T_{20,20}$, $G^1_{20,20}$과 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 어림 $\varphi(x_{20})/s$를 계산해 견주어라.
:::

:::solution
**1.** $np = 20$, $npq = 50 \cdot \frac25 \cdot \frac35 = 12$이므로 $s = \sqrt{12} = 2\sqrt3 = 3.46410\ldots$이고 $h = 1/(2s) = 1/(4\sqrt3) = 0.14433\ldots$이다. $x_k = (k - 20)/s$이므로 $x_{18} = -1/\sqrt3 = -0.57735\ldots$, $x_{20} = 0$, $x_{22} = 1/\sqrt3$이다.

**2.** 계산하면
$$
\begin{aligned}
T_{18,22} &= 0.529141\ldots, \\
G^0_{18,22} &= \Phi(1/\sqrt3) - \Phi(-1/\sqrt3) \\
&= 0.436297\ldots, \\
G^1_{18,22} &= \Phi(1/\sqrt3 + h) \\
&\quad - \Phi(-1/\sqrt3 - h) \\
&= 0.529513\ldots
\end{aligned}
$$
이다. 보정하지 않은 값의 오차는 $0.092844\ldots$이고 반 칸 보정한 값의 오차는 $-0.000372\ldots$이어서, 이 경우에는 반 칸 보정한 값이 훨씬 가깝다. 두 근사값의 차 $G^1_{18,22} - G^0_{18,22} = 0.093216\ldots$은 실제 값 $T_{18,22}$의 약 $18\%$로, 무시할 수 없는 크기이다.

**3.** 계산하면 $T_{20,20} = b_{50,2/5}(20) = 0.114558\ldots$, $G^1_{20,20} = \Phi(h) - \Phi(-h) = 0.114766\ldots$이고 $\varphi(0)/s = 0.115164\ldots$이다. $G^0_{20,20} = 0$이므로 보정하지 않은 값은 이 한 점의 확률에 대해 쓸모가 없다. 보정한 값은 폭 $1/s$인 구간의 넓이이고, 높이 $\varphi(0)$에 폭 $1/s$를 곱한 국소 극한 정리의 어림과 거의 같다. 세 값 가운데 실제 값에 가장 가까운 것은 $G^1_{20,20}$이다.
:::

:::exercise[두 근사값의 차의 위 끝]
[[normal-approximation-examples|정규 근사의 계산 예]]의 기호를 쓰자. $0 < p < 1$, $n$이 자연수이고 $0 \le i \le j \le n$인 정수 $i$, $j$에서

1. $G^1_{i,j} - G^0_{i,j} \le \dfrac{1}{s\sqrt{2\pi}}$임을 보여라.
2. $p$를 고정하자. 모든 양의 실수 $\varepsilon$에 대하여 자연수 $N$이 있어, $n \ge N$이고 $0 \le i \le j \le n$이면 $0 < G^1_{i,j} - G^0_{i,j} < \varepsilon$임을 보여라. 그 항목의 (2)가 말하는 "두 근사값 가운데 적어도 하나가 틀리는 크기"는 이것과 어떻게 이어지는가?
3. 1의 위 끝을 앞 문제의 $n = 50$, $p = 2/5$, $i = 18$, $j = 22$에서 견주어라.
:::

:::solution
**1.** $h = 1/(2s)$이고
$$
\begin{aligned}
G^1_{i,j} - G^0_{i,j} &= \bigl(\Phi(x_j + h) - \Phi(x_j)\bigr) \\
&\quad + \bigl(\Phi(x_i) - \Phi(x_i - h)\bigr)
\end{aligned}
$$
이다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (4)에 의해 실수 $x$, $y$에서 $|\Phi(x) - \Phi(y)| \le |x - y|/\sqrt{2\pi}$이므로 두 괄호는 각각 $h/\sqrt{2\pi}$ 이하이다([[absolute-value|절댓값]]의 (6)). 따라서 $G^1_{i,j} - G^0_{i,j} \le 2h/\sqrt{2\pi} = 1/(s\sqrt{2\pi})$이다.

**2.** 1의 위 끝은 $i$, $j$에 상관없다. 그 항목의 (2)에 의해
$$
\begin{aligned}
0 &< G^1_{i,j} - G^0_{i,j} \\
&\le |T_{i,j} - G^0_{i,j}| + |T_{i,j} - G^1_{i,j}|
\end{aligned}
$$
이고, 1에 의해 $G^1_{i,j} - G^0_{i,j} \le 1/(s\sqrt{2\pi})$이다. 곧 두 오차의 합은 두 근사값의 차 이상이고, 그 차는 $i$, $j$에 상관없이 $1/(s\sqrt{2\pi})$ 이하이다. $p$를 고정하면 $s = \sqrt{npq}$이므로, 양의 실수 $\varepsilon$에 대하여 $N = \lfloor 1/(2\pi\varepsilon^2 pq) \rfloor + 1$로 두면([[floor-function|바닥 함수]]의 (1)) $n \ge N$에서 $2\pi\varepsilon^2 npq > 1$, 곧 $1/(s\sqrt{2\pi}) < \varepsilon$이다([[square-root-exists|제곱근의 존재]]의 (2)). 따라서 $n \ge N$이면 모든 $0 \le i \le j \le n$에서 $0 < G^1_{i,j} - G^0_{i,j} < \varepsilon$이다. 그 항목의 (2)가 말하는 "어느 한쪽은 $(G^1_{i,j} - G^0_{i,j})/2$ 이상 틀린다"의 크기도 함께 $0$으로 간다.

**3.** $s = 2\sqrt3$이므로 위 끝은 $1/(2\sqrt3\sqrt{2\pi}) = 0.115164\ldots$이고, 앞 문제의 실제 차 $0.093216\ldots$은 그 이하이다. 이 위 끝은 높이가 가장 큰 $\varphi(0)$에서 폭 $2h = 1/s$의 넓이이므로, 두 끝 $x_i$, $x_j$가 $0$에 가까울수록 실제 차가 위 끝에 가깝다. 실제로 $i = j = 20$에서는 $G^1_{20,20} - G^0_{20,20} = 0.114766\ldots$이다.
:::

:::exercise[$\lambda = 4$에서 $k = 0$의 두 극한]
$\lambda = 4$, $k = 0$이라 하고, [[normal-and-poisson-approximation|포아송 근사와 정규 밀도 어림의 비교]]의 $t_n$, $y_n$을 쓴다($n > 4$).

1. $n$번째 항이 $\varphi(y_n)/t_n$인 수열의 극한 $c$를 구하고, $c > \psi_4(0)$임을 보여라.
2. 따라서 $p = 4/n$일 때 $k = 0$의 정규 밀도 어림은 큰 $n$에서 실제 확률 $b_{n,4/n}(0)$보다 큼을 보여라. 이것은 그 항목의 (2)의 $\lambda = 1$과 반대 방향이다.
:::

:::solution
**1.** 그 항목의 (1)에 의해 극한은
$$
\begin{aligned}
c &= \frac{1}{\sqrt4}\,\varphi\Bigl(\frac{0 - 4}{\sqrt4}\Bigr) \\
&= \frac12\,\varphi(-2) = \frac{\exp(-2)}{2\sqrt{2\pi}}
\end{aligned}
$$
이다. [[poisson-distribution|포아송분포와 이항분포의 극한]]의 정의에 의해 $\psi_4(0) = \exp(-4)\,4^0/0! = \exp(-4)$이다.

$c > \exp(-4)$인 것은, 양변에 양수 $2\sqrt{2\pi}\exp(4)$를 곱하고 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)로 $\exp(4)\exp(-2) = \exp(2)$를 쓰면, 정확히 $\exp(2) > 2\sqrt{2\pi}$일 때이다. 같은 항목의 (3)과 (4)에 의해
$$
\begin{aligned}
\exp(2) &= \exp\bigl(\tfrac14\bigr)^8 \\
&\ge \Bigl(\frac54\Bigr)^8 = \frac{390625}{65536}
\end{aligned}
$$
이다(마지막 부등식은 $0 \le 5/4 \le \exp(1/4)$에 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii)를 쓴 것). 한편 [[normal-cumulative-function-values|표준정규 누적함수의 값의 어림]]의 (1)에 의해 $1/\sqrt{2\pi} > 39/100$이므로 $2\sqrt{2\pi} < 200/39$이다. $390625 \cdot 39 = 15234375 > 13107200 = 200 \cdot 65536$이므로 $390625/65536 > 200/39$이고, 따라서 $\exp(2) > 2\sqrt{2\pi}$, 곧 $c > \psi_4(0)$이다. 수로는 $c = 0.026995\ldots$, $\psi_4(0) = 0.018315\ldots$이다.

**2.** $a_n = b_{n,4/n}(0)$($n \ge 4$), $c_n = \varphi(y_n)/t_n$($n > 4$)로 두고 나머지 $n$에서는 아무 값으로 두자. 포아송분포와 이항분포의 극한의 (2)에 의해 $(a_n)$은 $\psi_4(0)$로, 1에 의해 $(c_n)$은 $c$로 수렴하므로 [[limit-of-sum-and-product|극한의 사칙연산]]의 (2)에 의해 $(c_n - a_n)$은 양수 $c - \psi_4(0)$로 수렴한다. 수열의 극한의 정의를 $\varepsilon = c - \psi_4(0)$에 쓰면 자연수 $N$이 있어 $n \ge N$이면 $c_n - a_n > 0$, 곧 $\varphi(y_n)/t_n > b_{n,4/n}(0)$이다.

$n = 200$($p = 1/50$)에서 계산하면 $b_{200,1/50}(0) = 0.017587\ldots$, $\psi_4(0) = 0.018315\ldots$, $\varphi(y_{200})/t_{200} = 0.026178\ldots$이다. $\lambda = 1$에서는 그 항목의 (2)에 의해 정규 밀도 쪽 극한이 포아송 값보다 작았다. 두 극한의 비 $c/\psi_\lambda(0) = \exp(\lambda/2)/\sqrt{2\pi\lambda}$가 $\lambda$에 따라 $1$의 양쪽에 놓이므로, $np$를 고정한 경우의 정규 밀도 어림은 늘 같은 방향으로 틀리는 것도 아니다.
:::

:::exercise[꼬리가 $1/20$ 이하가 되는 배수]
$p$를 $0 < p < 1$인 실수, $q = 1 - p$라 하고, 자연수 $n$마다 성공 확률이 $p$인 $n$번의 베르누이 시행에서 성공 횟수를 $k$라 하자. [[chebyshev-and-normal-bounds|체비쇼프 부등식과 정규 근사의 비교]]의 기호를 쓴다.

1. $A = 5/2$이면 $n$번째 항이 $P\bigl(|k - np| \ge A\sqrt{npq}\bigr)$인 수열의 극한이 $1/24$보다 작음을 보여라.
2. 체비쇼프 부등식이 주는 위 끝 $1/A^2$이 $1/20$ 이하인 것은 정확히 $A \ge 2\sqrt5$일 때임을 보여라.
3. $n = 10000$, $p = 1/2$에서 $A = 5/2$와 $A = 2\sqrt5$가 가리키는 범위를 정수로 쓰고, 그 꼬리의 실제 확률을 계산하라.
:::

:::solution
**1.** 그 항목의 (1)에 의해 극한은 $2\bigl(1 - \Phi(5/2)\bigr)$이다. [[gaussian-tail-bounds|정규분포의 꼬리 어림]]의 (2)에 의해
$$
\begin{aligned}
2\Bigl(1 - \Phi\bigl(\tfrac52\bigr)\Bigr) &\le \frac{2\varphi(5/2)}{5/2} \\
&= \frac45 \cdot \frac{1}{\sqrt{2\pi}}\exp\Bigl(-\frac{25}{8}\Bigr)
\end{aligned}
$$
이다. [[normal-cumulative-function-values|표준정규 누적함수의 값의 어림]]의 (1)에 의해 $1/\sqrt{2\pi} < 5/12$이다. $-25/8 < -3$이므로 [[exponential-function|지수함수]]의 (2)에 의해 $\exp(-25/8) < \exp(-3)$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)와 (3)에 의해 $\exp(-3) = (\exp(1)^3)^{-1}$이다. [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $e = \exp(1) > 2$이므로 실수의 거듭제곱의 (6)의 (ii)에 의해 $\exp(1)^3 > 8$이고 $\exp(-3) < 1/8$이다. 따라서
$$
2\Bigl(1 - \Phi\bigl(\tfrac52\bigr)\Bigr) < \frac45 \cdot \frac{5}{12} \cdot \frac18 = \frac{1}{24}
$$
이다. 이 위 끝은 $p$에 상관없다.

**2.** $A > 0$이므로 $1/A^2 \le 1/20$인 것은 정확히 $20 \le A^2$일 때이고, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 이것은 정확히 $\sqrt{20} \le A$일 때이다. $\sqrt{20} = \sqrt4\sqrt5 = 2\sqrt5$이다. 특히 $A = 5/2$에서 체비쇼프의 위 끝은 $4/25 = 0.16$이어서 $1/20$보다 크다.

**3.** $np = 5000$, $\sqrt{npq} = 50$이다. $A = 5/2$이면 사건은 $|k - 5000| \ge 125$이고, 계산하면 그 확률은 $0.012770\ldots$이며 극한 $2\bigl(1 - \Phi(5/2)\bigr) = 0.012419\ldots$에 가깝다. $A = 2\sqrt5 = 4.4721\ldots$이면 $50A = 223.60\ldots$이므로 사건은 정수로 $|k - 5000| \ge 224$이고, 그 확률은 $0.0000077\ldots$이다. 체비쇼프 부등식은 모든 $n$에서 성립하는 대신, 같은 확률 $1/20$을 보장하려고 정규 근사보다 두 배 가까이 넓은 범위를 요구한다. 1의 극한은 고정된 $n$에서의 위 끝이 아니라는 것도 기억해야 한다(그 항목의 반례 '동전 $100$번에서 $|k - 50| \ge 10$일 확률').
:::

:::exercise[$p$를 고정하면 포아송 근사가 맞지 않는 예]
자연수 $m$마다 시행 횟수 $n = 2m$, 성공 확률 $p = 1/2$인 이항분포를 생각하면 $np = m$이다. 이 $\lambda = m$으로 포아송분포의 값 $\psi_m(m)$을 가운데 이항확률 $b_{2m,1/2}(m)$의 근사로 쓰면 어떻게 되는가?

1. 모든 자연수 $m$에서 $\psi_m(m) = \exp(-\theta_m)/\sqrt{2\pi m}$임을 보여라. 여기서 $\theta_m$은 [[stirling-formula|스털링 공식]]의 것이다.
2. $m$번째 항이 $\psi_m(m)/b_{2m,1/2}(m)$인 수열이 $1/\sqrt2$로 수렴함을 보여라. 곧 비는 $1$로 가지 않는다.
:::

:::solution
**1.** [[poisson-distribution|포아송분포와 이항분포의 극한]]의 정의에 의해 $\psi_m(m) = \exp(-m)\,m^m/m!$이다. [[stirling-formula|스털링 공식]]의 (1)과 [[stirling-sequence|스털링 수열]]의 (1)에 의해 $m! = \sqrt{2\pi m}\,m^m\exp(-m)\exp(\theta_m)$이므로
$$
\begin{aligned}
\psi_m(m) &= \frac{1}{\sqrt{2\pi m}\,\exp(\theta_m)} \\
&= \frac{\exp(-\theta_m)}{\sqrt{2\pi m}}
\end{aligned}
$$
이다. 마지막 등호는 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)이다.

**2.** [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{2\pi m} = \sqrt2\sqrt{m\pi}$이므로 1에서
$$
\sqrt{m\pi}\;\psi_m(m) = \frac{\exp(-\theta_m)}{\sqrt2}
$$
이다. 스털링 공식의 (1)에 의해 $0 < \theta_m < 1/(12m)$이다. [[exponential-function|지수함수]]의 (2)와 (1)에 의해 $\exp(-\theta_m) < \exp(0) = 1$이고, 지수함수의 덧셈 법칙의 (4)에 의해 $\exp(-\theta_m) \ge 1 - \theta_m > 1 - 1/(12m)$이다. [[basic-limits|기본적인 극한]]의 (2)와 [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)에 의해 $n$번째 항이 $1 - 1/(12n)$인 수열은 $1$로 수렴하고 상수 수열 $1$도 $1$로 수렴하므로(기본적인 극한의 (1)), [[squeeze-lemma|조임 정리]]의 (1)에 의해 $(\exp(-\theta_m))$은 $1$로 수렴한다. 따라서 극한의 사칙연산의 (5)에 의해 $(\sqrt{m\pi}\,\psi_m(m))$은 $1/\sqrt2$로 수렴한다.

[[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (4)에 의해 $b_{2m,1/2}(m) = C(2m, m)/4^m$이고, 그 (3)에 의해 $(\sqrt{m\pi}\,C(2m, m)/4^m)$은 $1$로 수렴한다. 이 항들은 [[mode-of-binomial-distribution|이항분포의 최빈값]]의 (2)에 의해 양수이다. 극한의 사칙연산의 (4)에 의해
$$
\frac{\psi_m(m)}{b_{2m,1/2}(m)} = \frac{\sqrt{m\pi}\;\psi_m(m)}{\sqrt{m\pi}\;b_{2m,1/2}(m)}
$$
인 수열은 $(1/\sqrt2)/1 = 1/\sqrt2$로 수렴한다.

계산하면 $m = 10$, $50$, $1000$에서 비는 $0.71005\ldots$, $0.70769\ldots$, $0.70713\ldots$이고 $1/\sqrt2 = 0.70710\ldots$이다. 포아송분포 $\psi_m$의 분산은 $m$이고 이항분포 $b_{2m,1/2}$의 분산은 $m/2$여서, 같은 평균에서 포아송분포가 더 넓게 퍼져 가운데 값이 작다. [[poisson-distribution|포아송분포와 이항분포의 극한]]의 (2)는 $np$를 고정하고 $p$를 $0$으로 보낼 때의 정리이고, $p$를 고정하면 그 정리가 다루는 경우가 아니다.
:::
