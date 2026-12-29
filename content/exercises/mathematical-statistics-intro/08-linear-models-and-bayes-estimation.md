---
written_by: Claude
status: reviewed
sources:
  - ref: guney-theory-of-statistics
    loc: "부록의 켤레 사전분포 표 (p.219) — 문제 '지수밀도와 감마 사전밀도'의 1의 답(사후밀도)이 증명 없이 한 줄로 적혀 있다. 이 문제는 적분 조건을 확인하고, 다음 관측이 오래 걸릴 확률까지 셈한다"
added: 2026-12-29
---

:::exercise[원점을 지나는 직선]
$t = (t_1, \dots, t_n)$은 성분이 모두 양수인 $\mathbb{R}^n$의 벡터이고, $(Y, A, \beta, \sigma)$는 설계행렬 $A$의 열이 $t$ 하나인 선형모형이다. $\beta(\Theta) = \mathbb{R}$이라 하자.

1. $\beta$의 최소제곱추정량과 그 분산을 구하여라.
2. $\dfrac{Y_1 + \cdots + Y_n}{t_1 + \cdots + t_n}$과 $\dfrac1n\displaystyle\sum_{i=1}^{n} \dfrac{Y_i}{t_i}$가 모두 $\beta$의 불편추정량임을 보이고 분산을 구하여라.
3. $t = (1, 2, 3)$일 때 세 분산을 견주고, $Y = (2, 3, 7)$에서 최소제곱추정값과 $s^2$을 구하여라.
:::

:::solution
1. $A^TA = \sum_i t_i^2 > 0$이므로 $r = d = 1$이고 [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 (4)에 의해
   $$
   \begin{gathered}
   \hat\beta = \frac{\sum_{i=1}^{n} t_iY_i}{\sum_{i=1}^{n} t_i^2}, \\
   \operatorname{Var}_\theta(\hat\beta) = \frac{\sigma(\theta)^2}{\sum_{i=1}^{n} t_i^2}
   \end{gathered}
   $$
   이다.

2. 두 추정량의 무게는 $b_i = 1/\sum_j t_j$와 $b_i = 1/(nt_i)$이다. 두 경우 모두 $A^Tb = \sum_i t_ib_i = 1$이므로 [[gauss-markov-theorem|가우스–마르코프 정리]]의 (1)에 의해 불편추정량이다. 분산은 $\sigma(\theta)^2\lVert b \rVert^2$, 곧 차례로
   $$
   \frac{n\,\sigma(\theta)^2}{\bigl(\sum_i t_i\bigr)^2}, \qquad \frac{\sigma(\theta)^2}{n^2}\sum_{i=1}^{n} \frac{1}{t_i^2}
   $$
   이다.

3. $\sigma(\theta)^2$에 곱해지는 수는 차례로 $\tfrac{1}{14}$, $\tfrac{3}{36} = \tfrac{1}{12}$, $\tfrac19\bigl(1 + \tfrac14 + \tfrac19\bigr) = \tfrac{49}{324}$이다. 가우스–마르코프 정리의 (3)의 (i)이 말하는 대로 첫째가 가장 작다. $Y = (2, 3, 7)$이면 $\hat\beta = \tfrac{2 + 6 + 21}{14} = \tfrac{29}{14}$이다. 잔차와 적합값이 직교하므로
   $$
   \begin{aligned}
   \mathrm{RSS} &= \lVert Y \rVert^2 - 14\hat\beta^2 \\
   &= 62 - \frac{841}{14} = \frac{27}{14}
   \end{aligned}
   $$
   이고 $s^2 = \tfrac12\,\mathrm{RSS} = \tfrac{27}{28}$이다.
:::

:::exercise[행과 열의 효과를 더한 두 줄 두 칸의 표]
두 품종과 두 비료를 짝지어 네 밭에서 한 번씩 수확량을 재고, 품종 $i$와 비료 $j$의 평균이 $\mu + a_i + b_j$라고 하자. 모수벡터를 $(\mu, a_1, a_2, b_1, b_2)$로 적고 관측을 $Y_{11}$, $Y_{12}$, $Y_{21}$, $Y_{22}$의 순서로 적는다. 선형모형이라 하고 오차의 분산을 $\sigma(\theta)^2$으로 쓴다.

1. 설계행렬과 그 계수를 구하고, $a_1$을 뽑는 $c = (0, 1, 0, 0, 0)$이 추정가능하지 않음을 보여라.
2. $a_1 - a_2$를 뽑는 $c$가 추정가능함을 보이고, $\langle w_c, Y \rangle$와 그 분산을 구하여라.
3. $Y_{22}$를 잃어버려 관측이 셋이면 2의 답이 어떻게 바뀌는가? $Y_{12}$와 $Y_{21}$을 잃어버리면 어떤가?
:::

:::solution
1. 설계행렬은
   $$
   A = \begin{pmatrix} 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 1 \\ 1 & 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 & 1 \end{pmatrix}
   $$
   이다. 넷째 행은 둘째 행과 셋째 행의 합에서 첫 행을 뺀 것이고, 앞의 세 행은 일차독립이다. 둘째 행에만 다섯째 성분이, 셋째 행에만 셋째 성분이 있기 때문이다. 계수는 $3$이다. $b = (1, -1, -1, 0, 0)$이면 $Ab = 0$인데 $\langle c, b \rangle = -1 \ne 0$이므로, [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 (6)의 (나)가 성립하지 않고 $c$는 추정가능하지 않다.

2. $c = (0, 1, -1, 0, 0)$이다. $w = \tfrac12(1, 1, -1, -1)$로 두면 $A^Tw = c$이고 $w = A(0, \tfrac12, -\tfrac12, 0, 0) \in \operatorname{Col} A$이므로 같은 항목의 (6)에 의해 $c$는 추정가능하고 $w_c = w$이다. 추정량은
   $$
   \tfrac12(Y_{11} + Y_{12}) - \tfrac12(Y_{21} + Y_{22})
   $$
   이고 분산은 $\sigma(\theta)^2\lVert w \rVert^2 = \sigma(\theta)^2$이다.

3. 앞의 세 행만 남으면 계수는 $3$이고 열공간은 $\mathbb{R}^3$ 전체이다. $w = (1, 0, -1)$이 $A^Tw = c$를 만족하므로 추정가능하고, 추정량은 $Y_{11} - Y_{21}$, 분산은 $2\sigma(\theta)^2$이다. $Y_{12}$에는 견줄 짝이 없어 쓰이지 않는다. 계수가 관측의 수와 같으므로 $s^2$도 정하지 않는다.

   첫째 행과 넷째 행만 남으면 $b = (0, 1, 0, -1, 0)$에서 $Ab = 0$이고 $\langle c, b \rangle = 1$이다. $c$는 추정가능하지 않다. 두 밭은 품종도 비료도 달라서 차이가 어느 쪽 때문인지 가릴 수 없다.
:::

:::exercise[천칭으로 여러 물건 달기]
$d \le n$인 자연수 $d$, $n$에 대하여 물건 $d$개의 무게 $\beta_1, \dots, \beta_d$를 천칭으로 $n$번 단다. $i$번째에 물건 $j$를 왼쪽 접시에 놓으면 $a_{ij} = 1$, 오른쪽에 놓으면 $-1$, 놓지 않으면 $0$이다. $A = (a_{ij})$를 설계행렬로 하는 선형모형 $(Y, A, \beta, \sigma)$에서 $\operatorname{rank} A = d$라 하자.

1. $A$의 $j$번째 열을 $a_j$라 하면 모든 $\theta$에서
   $$
   \operatorname{Var}_\theta(\hat\beta_j) \ge \frac{\sigma(\theta)^2}{\lVert a_j \rVert^2} \ge \frac{\sigma(\theta)^2}{n}
   $$
   임을 보여라.
2. $\sigma(\theta) > 0$이라 하자. $\operatorname{Var}_\theta(\hat\beta_j) = \sigma(\theta)^2/n$인 것은 정확히 $a_j$의 성분이 모두 $1$이거나 $-1$이고 $a_j$가 다른 모든 열과 직교할 때임을 보여라.
3. 물건 셋을 네 번 달아 세 무게의 분산을 모두 $\sigma(\theta)^2/4$으로 만드는 $A$를 하나 찾아라. 물건을 하나씩만 올려 네 번 달면 어떤가?
:::

:::solution
$e_j$가 $\mathbb{R}^d$의 $j$번째 표준기저벡터이고 $w = w_{e_j}$라 하자. [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 (6)에 의해 $A^Tw = e_j$이고 $\operatorname{Var}_\theta(\hat\beta_j) = \sigma(\theta)^2\lVert w \rVert^2$이다.

1. $A^Tw = e_j$의 $j$번째 성분은 $\langle a_j, w \rangle = 1$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $1 \le \lVert a_j \rVert\,\lVert w \rVert$이므로 $\lVert w \rVert^2 \ge 1/\lVert a_j \rVert^2$이다. $a_j$의 성분은 절댓값이 $1$ 이하이므로 $\lVert a_j \rVert^2 \le n$이다.

2. 분산이 $\sigma(\theta)^2/n$이면 1의 두 부등식이 모두 등호이다. $\lVert a_j \rVert^2 = n$이므로 성분은 모두 $1$이거나 $-1$이다. 또 $\langle a_j, w \rangle = 1$, $\lVert w \rVert^2 = \tfrac1n$이므로
   $$
   \Bigl\lVert w - \frac1n a_j \Bigr\rVert^2 = \frac1n - \frac2n + \frac1n = 0
   $$
   이고 $w = \tfrac1n a_j$이다. $l \ne j$이면 $A^Tw = e_j$의 $l$번째 성분에서 $\langle a_l, a_j \rangle = 0$이다.

   거꾸로 $a_j$가 그 조건을 만족하면 $w' = \tfrac1n a_j \in \operatorname{Col} A$이고 $A^Tw' = e_j$이다. 그런 벡터는 하나뿐이므로 $w = w'$이고 $\lVert w \rVert^2 = \tfrac1n$이다.

3. 세 열이 서로 직교하고 성분이 모두 $\pm1$이면 된다. 예를 들어
   $$
   A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & -1 & 1 \\ 1 & 1 & -1 \\ 1 & -1 & -1 \end{pmatrix}
   $$
   이다. 하나씩만 올리면 $A$의 행마다 $0$이 아닌 성분이 하나 이하이므로 열들이 서로 직교하고, $\lVert a_1 \rVert^2 + \lVert a_2 \rVert^2 + \lVert a_3 \rVert^2 \le 4$이며 계수가 $3$이어서 셋 다 $1$ 이상이다. 적어도 두 물건은 한 번만 달게 되고 그 무게의 분산은 $\sigma(\theta)^2$이다. 세 물건을 함께 올리면 같은 횟수로 달고도 그 분산이 4분의 1이 된다.
:::

:::exercise[네 점에 맞춘 직선의 신뢰구간]
정규 선형모형에서 설계행렬의 두 열이 $\mathbf{1}$과 $t = (-3, -1, 1, 3)$이고 $Y = (1, 2, 6, 7)$을 관측했다.

1. $\hat\beta_1$, $\hat\beta_2$, $\mathrm{RSS}$, $s^2$의 값을 구하여라.
2. $t_{2,1/10} = \tfrac{4\sqrt2}{3}$임을 보여라.
3. 이 자료에서 $\beta_1$과 $\beta_2$에 대한 신뢰수준 $\tfrac45$의 구간을 각각 구하여라.
:::

:::solution
1. $\bar{t} = 0$, $S_t = 20$, $\overline{Y} = 4$이고 $\sum_i t_iY_i = -3 - 2 + 6 + 21 = 22$이다. [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 (7)의 (ii)에 의해 $\hat\beta_1 = 4$, $\hat\beta_2 = \tfrac{22}{20} = \tfrac{11}{10}$이다. 적합값은 $(0.7, 2.9, 5.1, 7.3)$, 잔차는 $(0.3, -0.9, 0.9, -0.3)$이므로 $\mathrm{RSS} = 1.8$이고 $s^2 = \tfrac{1.8}{4 - 2} = 0.9$이다.

2. [[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]의 (3)에 $\alpha = \tfrac{1}{10}$을 넣으면
   $$
   \begin{aligned}
   t_{2,1/10} &= \frac{4/5}{\sqrt{9/50}} \\
   &= \frac45 \cdot \frac{5\sqrt2}{3} = \frac{4\sqrt2}{3}
   \end{aligned}
   $$
   이다.

3. $c = (1, 0)$이면 $\lVert w_c \rVert^2 = \tfrac14$이고 $c = (0, 1)$이면 $\lVert w_c \rVert^2 = \tfrac{1}{20}$이다. [[normal-linear-model|정규 선형모형]]의 (4)에 의해 $\mathrm{RSS} \ne 0$인 곳에서 $T_{c,\theta}$는 $t_2$를 따르고, 분위수와 정확한 신뢰구간의 (2)의 (i)에 의해 $|T_{c,\theta}| \le t_{2,1/10}$일 확률은 $\tfrac45$이다. 이 부등식을 $\langle c, \beta(\theta) \rangle$에 관해 풀면 구간의 양 끝은 $\langle c, \hat\beta \rangle \pm t_{2,1/10}\,s\,\lVert w_c \rVert$이다.
   - $\beta_2$에서 $s\,\lVert w_c \rVert = \sqrt{0.9/20} = \tfrac{3\sqrt2}{20}$이므로 폭의 절반은 $\tfrac{4\sqrt2}{3} \cdot \tfrac{3\sqrt2}{20} = \tfrac25$이고 구간은 $[0.7, 1.5]$이다.
   - $\beta_1$에서 $s\,\lVert w_c \rVert = \sqrt{0.9/4} = \tfrac{3}{2\sqrt{10}}$이므로 폭의 절반은 $\tfrac{4\sqrt2}{3} \cdot \tfrac{3}{2\sqrt{10}} = \tfrac{2}{\sqrt5}$이고 구간은 약 $[3.11, 4.89]$이다.
:::

:::exercise[절편과 기울기에 관한 한꺼번의 가설]
앞 문제의 모형과 자료를 그대로 쓴다. $h = (h_1, h_2) \in \mathbb{R}^2$에 대하여 $\beta(\theta) = h$라는 가설을 생각한다.

1. 이 가설에 대한 [[f-test-for-linear-hypotheses|선형가설의 F통계량]]의 (3)의 $F_{C,h}$를 $h_1$, $h_2$의 식으로 적어라.
2. $F_{2,2}$를 따르는 통계량이 양수 $f$ 이상일 확률이 $\tfrac{1}{1 + f}$임을 보이고, $h = (3, 1)$일 때 $F_{C,h}$ 이상일 확률을 구하여라.
3. $\beta(\theta)$에 대한 신뢰수준 $\tfrac45$인 정확한 신뢰집합의 이 자료에서의 값을 하나 구하고, 점 $(5, 1.1)$이 여기에 드는지 말하여라.
:::

:::solution
1. $q = 2$, $C = I_2$이고 $K = (A^TA)^{-1}$이므로 $K^{-1} = A^TA$는 대각성분이 $4$, $20$인 대각행렬이다. $s^2 = 0.9$이므로
   $$
   \begin{aligned}
   &F_{C,h} \\
   &\ = \frac{4(4 - h_1)^2 + 20(1.1 - h_2)^2}{1.8}
   \end{aligned}
   $$
   이다.

2. [[student-t-and-f-distributions|t분포와 F분포]]의 정의에서 $a = b = 2$로 두면 $\operatorname{Beta}(1, 1) = 1$이므로 $f_{2,2}(x) = (1 + x)^{-2}$이다. $-(1 + x)^{-1}$이 그 원시함수이므로 $f$ 이상일 확률은 $\tfrac{1}{1 + f}$이다. $h = (3, 1)$이면 $F_{C,h} = \tfrac{4 + 0.2}{1.8} = \tfrac73$이고 확률은 $\tfrac{3}{10}$이다.

3. $h$마다 $\mathrm{RSS} \ne 0$이고 $F_{C,h} > 4$일 때 기각하는 검정을 두자. 선형가설의 F통계량의 (3)에 의해 $\beta(\theta) = h$인 모든 $\theta$에서 $F_{C,h}$는 뺄 수 있는 집합 밖에서 $F_{2,2}$를 따르므로, 기각할 확률은 2에 의해 $\tfrac{1}{1 + 4} = \tfrac15$이다. [[tests-and-confidence-sets|검정과 신뢰집합]]의 (3)에 의해 기각되지 않는 $h$ 전체의 집합은 신뢰수준 $\tfrac45$인 정확한 신뢰집합이다. 이 자료에서 그 값은 $\beta(\Theta)$의 원소 가운데
   $$
   \begin{aligned}
   &4(h_1 - 4)^2 \\
   &\quad + 20(h_2 - 1.1)^2 \le 7.2
   \end{aligned}
   $$
   인 $h$ 전체, 곧 중심이 $\hat\beta = (4, 1.1)$인 타원의 안쪽과 둘레이다. $(5, 1.1)$에서 왼쪽은 $4$이므로, $(5, 1.1)$이 $\beta(\Theta)$의 원소이면 이 집합에 든다. 앞 문제의 $\beta_1$의 구간에는 $5$가 들지 않는다. 두 모수를 한꺼번에 포함해야 하는 집합은 한 모수만 보는 구간보다 그 방향으로 넓다.
:::

:::exercise[지수밀도와 감마 사전밀도]
$\Theta = (0, \infty)$이고 비율이 $\theta$인 지수밀도 $\gamma_{1,\theta}$의 크기 $n$인 표본의 모형을 생각한다. $a$, $\lambda$는 양의 실수이고 사전밀도는 $\rho = \gamma_{a,\lambda}$이다. $x \in (0, \infty)^n$에서 $s = x_1 + \cdots + x_n$으로 쓴다.

1. $\rho$가 적분 조건을 만족함을 보이고, $m(x)$와 사후밀도를 구하여라.
2. $c \ge 0$일 때 $\displaystyle\int_\Theta e^{-\theta c}\rho_x(\theta)\,d\theta$를 구하여라. 이것은 $x$를 본 뒤 다음 관측이 $c$보다 클 확률로 읽을 수 있다.
3. $a = \lambda = 2$이고 $x = (1, 2, 3)$일 때 사후평균 $\bar\theta$와 $c = 8$에서의 2의 값을 구하고, $e^{-8\bar\theta}$와 견주어라.
:::

:::solution
1. 표본의 밀도는 $\theta^ne^{-\theta s}$이고 $x \frown \theta$의 연속함수이다. $q \in (0, \infty)^n$이면 $q$를 내부에 갖고 $(0, \infty)^n$에 포함되는 비퇴화 닫힌 상자 $B$가 있고, $B$의 모든 점에서 $s \ge s_0$인 양수 $s_0$이 있다. $x \in B$이고 $\theta > 0$이면
   $$
   \theta^ne^{-\theta s} \le \theta^ne^{-\theta s_0} \le \Bigl(\frac{n}{s_0}\Bigr)^ne^{-n}
   $$
   이다. 마지막은 $\theta = n/s_0$에서의 가장 큰 값이다. [[conjugate-priors|사후분포와 켤레 사전밀도]]의 (3)의 (ii)에 의해 적분 조건이 성립한다. [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (3)에 의해
   $$
   \begin{aligned}
   &m(x) \\
   &= \frac{\lambda^a}{\Gamma(a)}\int_{(0,\infty)} \theta^{a+n-1}e^{-(\lambda+s)\theta}d\theta \\
   &= \frac{\lambda^a\,\Gamma(a + n)}{\Gamma(a)\,(\lambda + s)^{a+n}}
   \end{aligned}
   $$
   이고, 피적분함수를 $m(x)$로 나누면 $\rho_x = \gamma_{a+n,\,\lambda+s}$이다. 감마밀도 전체는 이 모형에 대한 켤레족이다.

2. 감마밀도와 베타밀도의 (3)을 다시 쓰면
   $$
   \begin{aligned}
   &\frac{(\lambda+s)^{a+n}}{\Gamma(a+n)} \\
   &\quad \cdot \int_{(0,\infty)} \theta^{a+n-1}e^{-(\lambda+s+c)\theta}\,d\theta \\
   &\quad = \Bigl(\frac{\lambda + s}{\lambda + s + c}\Bigr)^{a+n}
   \end{aligned}
   $$
   이다.

3. $s = 6$이므로 사후밀도는 $\gamma_{5,8}$이고 $\bar\theta = \tfrac58$이다. 2의 값은 $\bigl(\tfrac{8}{16}\bigr)^5 = \tfrac{1}{32}$이다. $e^{-8\bar\theta} = e^{-5} \approx 0.0067$은 이보다 훨씬 작다. 비율을 $\tfrac58$ 하나로 못 박으면, 비율이 그보다 작아서 오래 걸릴 가능성을 빠뜨린다.
:::

:::exercise[성공 확률의 제곱의 베이즈 추정량]
$n$은 자연수, $\Theta = (0, 1)$, $p_\theta = b_{n,\theta}$이고 $u(\theta) = \theta^2$이다. 사전밀도는 $(0, 1)$에서 값이 $1$인 $\beta_{1,1}$이다.

1. $u$의 베이즈 추정량을 구하여라.
2. $\theta$의 베이즈 추정량을 제곱한 것은 $u$의 베이즈 추정량이 아님을 보이고, 두 추정량의 차를 사후밀도로 설명하여라.
3. $n = 1$일 때 1의 추정량의 베이즈 위험을 구하고, 자료를 보지 않고 상수를 쓸 때의 가장 작은 베이즈 위험과 견주어라.
:::

:::solution
[[conjugate-priors|사후분포와 켤레 사전밀도]]의 (3)의 (i)과 (6)에 의해 적분 조건이 성립하고 $m$의 값은 모두 양수이며 $\rho_x = \beta_{x+1,\,n-x+1}$이다. $u$는 유계이고 연속이므로 이산형의 위험 조건이 성립한다.

1. [[bayes-and-minimax-estimators|베이즈 추정량과 최소최대 추정량]]의 (2)에 의해 베이즈 추정량은 사후밀도에 관한 $\theta^2$의 기댓값 하나뿐이다. [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (6)에서 평균은 $\tfrac{x+1}{n+2}$, 분산은 $\tfrac{(x+1)(n-x+1)}{(n+2)^2(n+3)}$이므로
   $$
   \begin{aligned}
   &W(x) = \frac{(x+1)^2}{(n+2)^2} \\
   &\quad + \frac{(x+1)(n-x+1)}{(n+2)^2(n+3)} \\
   &\ = \frac{(x+1)(x+2)}{(n+2)(n+3)}
   \end{aligned}
   $$
   이다. 둘째 등호는 $(x+1)(n+3) + (n-x+1) = (n+2)(x+2)$에서 나온다.

2. $\theta$의 베이즈 추정량은 사후평균 $\tfrac{x+1}{n+2}$이다. $W(x)$에서 그 제곱을 뺀 것은 사후밀도의 분산이고, $0 \le x \le n$이므로 양수이다. $m$의 값이 모두 양수여서 베이즈 추정량은 하나뿐이므로 제곱한 것은 베이즈 추정량이 아니다. 최대우도추정값은 모수의 함수를 따라 그대로 옮겨 가지만([[maximum-likelihood-estimator|최대우도추정량]]의 (2)의 (ii)), 사후평균은 그렇지 않다.

3. $n = 1$이면 $m(0) = m(1) = \tfrac12$이다. 사후밀도는 $x = 1$에서 $\beta_{2,1}$, 곧 $2\theta$이고 $x = 0$에서 $\beta_{1,2}$, 곧 $2(1 - \theta)$이다. $\theta^2$의 분산은
   $$
   \begin{aligned}
   x = 1 &: \ \frac13 - \Bigl(\frac12\Bigr)^2 = \frac{1}{12}, \\
   x = 0 &: \ \frac{1}{15} - \Bigl(\frac16\Bigr)^2 = \frac{7}{180}
   \end{aligned}
   $$
   이다. 베이즈 추정량과 최소최대 추정량의 (2)에 의해 베이즈 위험은 $\tfrac12\bigl(\tfrac{1}{12} + \tfrac{7}{180}\bigr) = \tfrac{11}{180}$이다. 상수 $w$의 베이즈 위험은 사전밀도에 관한 $(w - \theta^2)^2$의 기댓값이고, $w = \tfrac13$일 때 가장 작아 $\tfrac15 - \tfrac19 = \tfrac{4}{45} = \tfrac{16}{180}$이다. 동전을 한 번만 던져 보아도 베이즈 위험이 $\tfrac{5}{180}$만큼 준다.
:::

:::exercise[평균의 범위를 알 때의 표본평균]
$\sigma$가 양의 실수이고 $\varphi_{\theta,\sigma^2}$에서 크기 $n$인 표본을 뽑아 $u(\theta) = \theta$를 추정한다. $v = \sigma^2/n$으로 쓴다. 실수 $a$, $b$에 대하여 $W_{a,b} = a\overline{X}_n + b$로 두자.

1. $\operatorname{MSE}_\theta(W_{a,b})$를 구하여라.
2. $\Theta = \mathbb{R}$일 때 $W_{a,b}$가 최소최대 추정량인 $(a, b)$를 모두 구하여라.
3. $B$가 양의 실수이고 $\Theta = (-B, B)$라 하자. $W_{a,0}$의 최대 위험이 가장 작은 $a$와 그 값을 구하고, $\overline{X}_n$이 최소최대 추정량이 아님을 보여라.
:::

:::solution
1. $\overline{X}_n$의 기댓값은 $\theta$이고 분산은 $v$이므로 $W_{a,b}$의 분산은 $a^2v$, 편향은 $(a - 1)\theta + b$이다. [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (1)에 의해
   $$
   \begin{aligned}
   &\operatorname{MSE}_\theta(W_{a,b}) \\
   &\quad = a^2v + \bigl((a - 1)\theta + b\bigr)^2
   \end{aligned}
   $$
   이다.

2. [[bayes-and-minimax-estimators|베이즈 추정량과 최소최대 추정량]]의 (5)에 의해 $\overline{X}_n$은 최소최대 추정량이고 최대 위험은 $v$이다. 따라서 $W_{a,b}$가 최소최대 추정량인 것은 정확히 최대 위험이 $v$일 때이다. $a \ne 1$이면 $|\theta|$를 키울 때 평균제곱오차가 한없이 커지므로 최대 위험이 $\infty$이다. $a = 1$이면 최대 위험은 $v + b^2$이고 이것이 $v$인 것은 정확히 $b = 0$일 때이다. 답은 $(1, 0)$ 하나뿐이다.

3. $W_{a,0}$의 평균제곱오차는 $a^2v + (a - 1)^2\theta^2$이고 $|\theta| < B$에서의 상한은 $a^2v + (a - 1)^2B^2$이다. $\theta = B$는 모수가 아니지만 $\theta$를 얼마든지 $B$에 가깝게 잡을 수 있으므로 상한은 이 값이다. $a$의 이차식을
   $$
   \begin{aligned}
   &(v + B^2)\Bigl(a - \frac{B^2}{v + B^2}\Bigr)^2 \\
   &\quad + \frac{vB^2}{v + B^2}
   \end{aligned}
   $$
   으로 고쳐 쓰면, $a = \tfrac{B^2}{v + B^2}$일 때 가장 작고 그 값은 $\tfrac{vB^2}{v + B^2}$이다. $\overline{X}_n$은 $a = 1$인 경우이고 최대 위험은 $v$이다. $\tfrac{vB^2}{v + B^2} < v$이므로 $\overline{X}_n$은 최소최대 추정량이 아니다. 최소최대인지는 추정량만이 아니라 모수 집합에도 달려 있다. 여기서 찾은 추정량이 $(-B, B)$에서 최소최대라는 뜻은 아니다. 상수배만 견주었기 때문이다.
:::
