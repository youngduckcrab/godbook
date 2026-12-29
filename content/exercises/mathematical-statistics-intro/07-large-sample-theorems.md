---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[네 가지 색의 구슬]
상자에서 구슬을 하나 꺼내 색을 보고 다시 넣는 일을 여덟 번 한다. 빨강, 파랑, 초록, 노랑이 나올 확률은 차례로 $\tfrac12$, $\tfrac14$, $\tfrac18$, $\tfrac18$이고 여덟 번은 서로 독립이다. 도수를 $N_1, N_2, N_3, N_4$로 쓴다.

1. $P(N = (4, 2, 1, 1))$을 구하여라.
2. $N_3 + N_4$의 분산과, 초록과 노랑이 한 번도 나오지 않을 확률을 구하여라.
3. 일반의 다항분포에서 $i \ne l$이면
   $$
   \begin{aligned}
   &\operatorname{Var}(N_i - N_l) \\
   &\quad = n\bigl(p_i + p_l - (p_i - p_l)^2\bigr)
   \end{aligned}
   $$
   임을 보이고, $\operatorname{Var}(N_1 - N_2)$를 구하여라.
:::

:::solution
1. [[multinomial-distribution|다항분포]]의 (2)에 의해
   $$
   \begin{aligned}
   &\frac{8!}{4!\,2!\,1!\,1!}\Bigl(\frac12\Bigr)^4\Bigl(\frac14\Bigr)^2\Bigl(\frac18\Bigr)^2 \\
   &\quad = \frac{840}{2^{14}} = \frac{105}{2048}
   \end{aligned}
   $$
   이다.

2. 다항분포의 (3)에 의해 $N_3 + N_4$는 이항분포 $b_{8,1/4}$을 따른다. 분산은 $8 \cdot \tfrac14 \cdot \tfrac34 = \tfrac32$이고, 값이 $0$일 확률은 $\bigl(\tfrac34\bigr)^8$, 약 $0.100$이다.

3. [[variance-of-a-sum|합의 분산]]의 (1)과 다항분포의 (3), (4)에 의해
   $$
   \begin{aligned}
   &\operatorname{Var}(N_i - N_l) \\
   &\quad = np_i(1 - p_i) + np_l(1 - p_l) \\
   &\qquad + 2np_ip_l \\
   &\quad = n\bigl(p_i + p_l - (p_i - p_l)^2\bigr)
   \end{aligned}
   $$
   이다. $n = 8$, $p_1 = \tfrac12$, $p_2 = \tfrac14$이면 $8\bigl(\tfrac34 - \tfrac{1}{16}\bigr) = \tfrac{11}{2}$이다. 두 도수가 독립이라고 잘못 보면 $2 + \tfrac32 = \tfrac72$를 얻는다.
:::

:::exercise[칸을 합칠 때의 피어슨 통계량]
$k \ge 3$이고 $q_1, \dots, q_k$는 더해서 $1$인 양의 실수이다. 관측 $n$개의 도수 $N_1, \dots, N_k$에서 $Q = \sum_{i=1}^{k} \tfrac{(N_i - nq_i)^2}{nq_i}$를 셈하고, 마지막 두 칸을 합쳐 칸이 $k - 1$개인 자료로 본 통계량을 $Q'$이라 하자. 합친 칸의 도수는 $N_{k-1} + N_k$, 가설의 확률은 $q_{k-1} + q_k$이다.

1. 실수 $a$, $b$와 양수 $s$, $t$에서
   $$
   \begin{aligned}
   &\frac{a^2}{s} + \frac{b^2}{t} - \frac{(a + b)^2}{s + t} \\
   &\quad = \frac{(at - bs)^2}{st(s + t)}
   \end{aligned}
   $$
   임을 보여라.
2. $Q' \le Q$임을 보이고, 등호가 성립할 때를 $N_{k-1}/q_{k-1}$과 $N_k/q_k$로 말하여라.
3. $q = (\tfrac12, \tfrac14, \tfrac14)$이고 실제 확률이 $p = (\tfrac12, \tfrac12, 0)$이라 하자. $0 < \alpha < 1$일 때 세 칸으로 하는 적합도 검정과 뒤의 두 칸을 합쳐서 하는 적합도 검정이 가설을 기각할 확률의 극한을 각각 구하여라.
:::

:::solution
1. 왼쪽을 $st(s + t)$로 통분하면 분자는
   $$
   \begin{aligned}
   &a^2t(s + t) + b^2s(s + t) \\
   &\qquad - (a + b)^2st \\
   &\quad = a^2t^2 + b^2s^2 - 2abst \\
   &\quad = (at - bs)^2
   \end{aligned}
   $$
   이다.

2. $a = N_{k-1} - nq_{k-1}$, $b = N_k - nq_k$, $s = nq_{k-1}$, $t = nq_k$로 두면 $Q - Q'$은 1의 왼쪽과 같으므로 $0$ 이상이다. 등호는 정확히 $a/s = b/t$일 때 성립하고, $a/s = \tfrac{N_{k-1}}{nq_{k-1}} - 1$, $b/t = \tfrac{N_k}{nq_k} - 1$이므로 이것은 정확히 $N_{k-1}/q_{k-1} = N_k/q_k$일 때이다.

3. 세 칸에서는 $p \ne q$이므로 [[goodness-of-fit-test|적합도 검정]]의 (3)에 의해 기각할 확률은 $1$로 수렴한다. 관측마다 칸 $2$와 $3$을 한 칸으로 바꾼 것도 [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 서로 독립이고, 두 칸의 실제 확률은 $(\tfrac12, \tfrac12)$로 가설의 확률 $(\tfrac12, \tfrac12)$과 같다. 적합도 검정의 (2)에 의해 기각할 확률은 $\alpha$로 수렴한다. 칸을 합치면 합친 칸 안의 차이는 아무리 자료가 많아도 보이지 않는다.
:::

:::exercise[비율이 같은 두 자료의 크기]
칸이 셋이고 가설의 확률이 $q = (\tfrac14, \tfrac12, \tfrac14)$이라 하자. 유의수준은 $\alpha = \tfrac{1}{20}$이다.

1. 관측 $100$개의 도수가 $(18, 55, 27)$일 때 $Q_n$과 $1 - G_2(Q_n)$의 값을 구하고 적합도 검정의 결론을 말하여라.
2. $m$이 자연수일 때 관측 수와 모든 도수를 $m$배 하면 $Q_n$이 $m$배가 됨을 보여라.
3. 도수가 $(18m, 55m, 27m)$일 때 가설을 기각하는 가장 작은 $m$을 구하여라.
:::

:::solution
1. 기대 도수는 $(25, 50, 25)$이므로
   $$
   \begin{aligned}
   Q_n &= \frac{49}{25} + \frac{25}{50} + \frac{4}{25} \\
   &= \frac{131}{50} = 2.62
   \end{aligned}
   $$
   이다. [[central-limit-theorem-in-several-variables|여러 변수의 중심극한정리]]의 (1)에 의해 $1 - G_2(Q_n) = e^{-1.31} \approx 0.270$이고 이것은 $\tfrac{1}{20}$보다 크다. [[goodness-of-fit-test|적합도 검정]]의 (4)에 의해 기각하지 않는다.

2. $N_i$와 $n$을 $mN_i$와 $mn$으로 바꾸면 항마다
   $$
   \begin{aligned}
   &\frac{(mN_i - mnq_i)^2}{mnq_i} \\
   &\quad = m \cdot \frac{(N_i - nq_i)^2}{nq_i}
   \end{aligned}
   $$
   이므로 합도 $m$배가 된다.

3. 적합도 검정의 (1)에 의해 기준값은 $-2\ln\tfrac{1}{20} = 2\ln 20 \approx 5.99$이다. $2.62m \ge 5.99$인 가장 작은 자연수는 $m = 3$이다($2.62 \cdot 2 = 5.24$, $2.62 \cdot 3 = 7.86$). 이때 $1 - G_2(7.86) = e^{-3.93} \approx 0.020$이다. 비율은 똑같아도 관측이 많아지면 같은 어긋남을 우연으로 보기 어려워진다. 기각하지 않았다는 것이 가설이 맞다는 뜻은 아니다.
:::

:::exercise[세 방향으로 걷기]
평면의 세 벡터
$$
\begin{gathered}
v_1 = (1, 0), \\
v_2 = \Bigl(-\frac12, \frac{\sqrt3}{2}\Bigr), \\
v_3 = \Bigl(-\frac12, -\frac{\sqrt3}{2}\Bigr)
\end{gathered}
$$
을 생각한다. 원점에서 출발해 걸음마다 세 벡터 가운데 하나를 확률 $\tfrac13$씩으로, 앞의 걸음들과 독립으로 골라 그만큼 움직인다. $n$걸음 뒤의 위치를 $S_n$이라 하고 그 확률을 $P_n$으로 쓴다.

1. $r > 0$일 때 $P_n(\lVert S_n \rVert \le \sqrt{rn})$의 극한이 $1 - e^{-r}$임을 보여라.
2. $C = \{(x, y) \in \mathbb{R}^2 : 0 \le y \le \sqrt3\,x\}$일 때 $P_n(S_n \in C)$의 극한을 구하여라.
3. 세 방향이 나온 횟수로 가설의 확률이 모두 $\tfrac13$인 피어슨의 통계량 $Q_n$을 셈하면 $Q_n = \dfrac{2}{n}\lVert S_n \rVert^2$임을 보여라. 1은 [[pearson-chi-squared-theorem|피어슨의 정리]]와 맞는가?
:::

:::solution
$T = \{1, 2, 3\}$에 균등 분포를 주고 $\xi(i) = \sqrt2\,v_i$로 두자. 성분마다 합이 $0$이므로 기댓값은 $0$이다. 첫 성분의 제곱의 기댓값은 $\tfrac23(1 + \tfrac14 + \tfrac14) = 1$, 둘째 성분은 $\tfrac23(\tfrac34 + \tfrac34) = 1$이고, 두 성분의 곱의 기댓값은 $\tfrac23\bigl(-\tfrac{\sqrt3}{4} + \tfrac{\sqrt3}{4}\bigr) = 0$이다. 따라서 [[central-limit-theorem-in-several-variables|여러 변수의 중심극한정리]]의 가정이 $d = 2$로 성립하고 $Y_n = \sqrt{2/n}\,S_n$이다.

1. $\lVert S_n \rVert \le \sqrt{rn}$인 것은 정확히 $\lVert Y_n \rVert^2 \le 2r$일 때이다. 그 항목의 (5)와 (1)에 의해 극한은 $G_2(2r) = 1 - e^{-r}$이다.

2. $C$의 점에 양수를 곱해도 $C$의 점이므로 $S_n \in C$인 것은 정확히 $Y_n \in C$일 때이다. $C$는 두 반공간 $\{-y \le 0\}$과 $\{y - \sqrt3\,x \le 0\}$의 교집합이므로 (4)에 의해 극한은 $P(C)$이다. 여기서 $P$는 $\mathbb{R}^2$의 밀도 $\varphi^{(2)}$에 관한 확률이다.

   $C$는 원점을 꼭짓점으로 하고 각이 $60^\circ$인 부채꼴 모양의 영역이다. $j = 0, \dots, 5$에서 $C$를 원점을 중심으로 $60^\circ$씩 $j$번 돌린 집합을 $C_j$라 하자. 돌리는 사상은 직교행렬이 주므로 [[normal-distribution|정규분포]]의 (3)의 (i)에 의해 모든 $j$에서 $P(C_j) = P(C)$이다. 여섯 집합의 합집합은 $\mathbb{R}^2$이고, 서로 다른 둘의 교집합은 원점을 지나는 직선에 포함되므로 확률이 $0$이다([[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (4)의 (ii)와 (5)의 (iii)). 같은 항목의 (5)의 (ii)에 의해 $6P(C) = 1$이고 극한은 $\tfrac16$이다.

3. 도수를 $N_1, N_2, N_3$이라 하면 $S_n = N_1v_1 + N_2v_2 + N_3v_3$이다. $\lVert v_i \rVert = 1$이고 $i \ne l$이면 $\langle v_i, v_l \rangle = -\tfrac12$이므로
   $$
   \begin{aligned}
   &\lVert S_n \rVert^2 \\
   &\ = N_1^2 + N_2^2 + N_3^2 \\
   &\quad - N_1N_2 - N_2N_3 - N_3N_1
   \end{aligned}
   $$
   이다. $(N_1 + N_2 + N_3)^2 = n^2$에서 $N_1N_2 + N_2N_3 + N_3N_1 = \tfrac12(n^2 - \sum_i N_i^2)$이므로 $\lVert S_n \rVert^2 = \tfrac12(3\sum_i N_i^2 - n^2)$이다. 피어슨의 정리의 (1)에 의해
   $$
   \begin{aligned}
   Q_n &= \frac3n\sum_{i=1}^{3} N_i^2 - n \\
   &= \frac2n\lVert S_n \rVert^2
   \end{aligned}
   $$
   이다. 피어슨의 정리의 (2)에 의해 $P_n(Q_n \le 2r)$의 극한은 $G_2(2r) = 1 - e^{-r}$이고, $Q_n \le 2r$인 것은 정확히 $\lVert S_n \rVert \le \sqrt{rn}$일 때이므로 1과 맞는다.
:::

:::exercise[두 점에서의 경험분포함수]
$X_1, \dots, X_n$은 이산 확률공간 위의 서로 독립인 확률변수이고 누적분포함수가 모두 $F$이다. $s < t$인 두 실수를 정하자.

1. $\operatorname{Cov}\bigl(\widehat{F}_n(s), \widehat{F}_n(t)\bigr) = \dfrac{F(s)(1 - F(t))}{n}$임을 보여라.
2. $\widehat{F}_n(t) - \widehat{F}_n(s)$의 분산을 구하여라.
3. $\widehat{F}_n(s)$와 $\widehat{F}_n(t)$가 독립이면 $F(s) = 0$이거나 $F(t) = 1$임을 보여라.
:::

:::solution
$A_i = \{X_i \le s\}$, $B_i = \{X_i \le t\}$로 두면 $\widehat{F}_n(s) = \tfrac1n\sum_i \chi_{A_i}$이고 $\widehat{F}_n(t) = \tfrac1n\sum_i \chi_{B_i}$이다.

1. $s < t$이므로 $A_i \subseteq B_i$이고 $\chi_{A_i}\chi_{B_i} = \chi_{A_i}$이다. [[covariance-and-correlation|공분산과 상관계수]]의 (2)에 의해
   $$
   \begin{aligned}
   &\operatorname{Cov}(\chi_{A_i}, \chi_{B_i}) \\
   &\quad = F(s) - F(s)F(t) \\
   &\quad = F(s)(1 - F(t))
   \end{aligned}
   $$
   이다. $i \ne l$이면 $\chi_{A_i}$는 $X_i$의 함수이고 $\chi_{B_l}$은 $X_l$의 함수이므로 독립이고, 같은 항목의 (4)에 의해 공분산이 $0$이다. (3)의 쌍선형성으로 펼치면
   $$
   \begin{aligned}
   &\operatorname{Cov}\bigl(\widehat{F}_n(s), \widehat{F}_n(t)\bigr) \\
   &\quad = \frac{1}{n^2} \cdot nF(s)(1 - F(t))
   \end{aligned}
   $$
   이다.

2. $u = F(s)$, $v = F(t)$로 쓰자. [[empirical-distribution-function|경험분포함수]]의 (3)과 [[variance-of-a-sum|합의 분산]]의 (1)에 의해 분산의 $n$배는
   $$
   \begin{aligned}
   &v(1 - v) + u(1 - u) \\
   &\qquad - 2u(1 - v) \\
   &\quad = (v - u) - (v - u)^2
   \end{aligned}
   $$
   이다. 따라서 분산은
   $$
   \begin{aligned}
   &\tfrac1n\bigl(F(t) - F(s)\bigr) \\
   &\quad \cdot \bigl(1 - F(t) + F(s)\bigr)
   \end{aligned}
   $$
   이다. $\widehat{F}_n(t) - \widehat{F}_n(s)$는 $s$보다 크고 $t$ 이하인 관측의 비율이므로, 성공 확률이 $F(t) - F(s)$인 이항분포에서 바로 얻을 수도 있다.

3. 독립이면 공분산이 $0$이므로 1에 의해 $F(s) = 0$이거나 $F(t) = 1$이다. 두 점에서의 값은 이런 끝의 경우가 아니면 함께 움직인다. $s$ 이하인 관측은 모두 $t$ 이하이기 때문이다.
:::

:::exercise[한 표본으로 여러 함수의 평균 어림하기]
$M$은 자연수이고, 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$ 위에 값이 $\{0, 1, \dots, M\}$에 있는 서로 독립인 확률변수 $X_{n,1}, \dots, X_{n,n}$이 정해져 있으며 누적분포함수가 모두 $F$라 하자. $D_n$은 [[glivenko-cantelli-theorem|글리벤코–칸텔리 정리]]의 것이다. 함수 $g : \{0, \dots, M\} \to \mathbb{R}$에 대하여 $\mu_g = \mathbb{E}_n(g(X_{n,1}))$,
$$
\begin{aligned}
A_n(g) &= \frac1n\sum_{i=1}^{n} g(X_{n,i}), \\
V(g) &= \sum_{t=0}^{M-1} |g(t+1) - g(t)|
\end{aligned}
$$
로 쓴다. 분포가 같으므로 $\mu_g$는 $n$에 따르지 않는다.

1. 모든 $\omega \in \Omega_n$과 모든 $g$에서 $|A_n(g)(\omega) - \mu_g| \le V(g)\,D_n(\omega)$임을 보여라.
2. $\varepsilon > 0$이라 하자. $V(g) \le 1$이고 $|A_n(g) - \mu_g| \ge \varepsilon$인 $g$가 하나라도 있을 확률이 $\dfrac{4}{n\varepsilon^3}$ 이하임을 보여라.
3. 값의 범위를 묶지 않으면 누적분포함수가 고르게 가까워도 평균은 멀 수 있음을, $0$과 $K$만을 값으로 갖고 $K$일 확률이 $\tfrac1K$인 분포($K$는 자연수)로 보여라.
:::

:::solution
1. $j \in \{0, \dots, M\}$에서
   $$
   \begin{aligned}
   &g(j) = g(M) \\
   &\quad - \sum_{t=j}^{M-1} \bigl(g(t+1) - g(t)\bigr)
   \end{aligned}
   $$
   이고, 오른쪽의 합은 $j \le t$인 $t$에 관한 것이다. $c_t = g(t+1) - g(t)$로 쓰고 $j$에 관측값을 넣어 평균을 내면
   $$
   A_n(g) = g(M) - \sum_{t=0}^{M-1} c_t\,\widehat{F}_n(t)
   $$
   이고, 기댓값을 취하면 $\mu_g = g(M) - \sum_{t=0}^{M-1} c_t\,F(t)$이다. 두 식을 빼면
   $$
   \begin{aligned}
   &|A_n(g) - \mu_g| \\
   &\quad \le \sum_{t=0}^{M-1} |c_t|\,|\widehat{F}_n(t) - F(t)| \\
   &\quad \le V(g)\,D_n
   \end{aligned}
   $$
   이다.

2. 그런 $g$가 있는 결과 $\omega$에서는 1에 의해 $\varepsilon \le V(g)\,D_n(\omega) \le D_n(\omega)$이다. 따라서 그 확률은 $P_n(D_n \ge \varepsilon)$ 이하이고, 글리벤코–칸텔리 정리의 (3)에 의해 $\tfrac{4}{n\varepsilon^3}$ 이하이다. $g$ 하나마다 체비쇼프 부등식을 쓰면 $g$를 바꿀 때마다 나쁜 사건이 달라지지만, 여기서는 사건 하나가 모든 $g$를 한꺼번에 다룬다.

3. 이 분포의 누적분포함수는 $0 \le t < K$에서 $1 - \tfrac1K$이고 그 밖에서는 언제나 $0$인 확률변수의 누적분포함수와 같다. 따라서 둘의 차의 상한은 $\tfrac1K$이고 $K$를 키우면 얼마든지 작아진다. 그러나 평균은 $K \cdot \tfrac1K = 1$과 $0$으로 늘 $1$만큼 떨어져 있다. 1의 식에서 $g(t) = t$이면 $V(g) = M$이고, 값의 범위가 커질수록 1의 어림이 약해진다.
:::

:::exercise[두 표본의 경험분포함수 견주기]
자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $X_{n,1}, \dots, X_{n,n}$, $Z_{n,1}, \dots, Z_{n,n}$이 정해져 있다. $X_{n,1}, \dots, X_{n,n}$은 서로 독립이고 누적분포함수가 모두 $F$이며, $Z_{n,1}, \dots, Z_{n,n}$은 서로 독립이고 누적분포함수가 모두 $G$이다. 두 묶음이 서로 독립이라고는 가정하지 않는다. 두 묶음의 경험분포함수를 $\widehat{F}_n$, $\widehat{G}_n$이라 하고
$$
E_n(\omega) = \sup_{t \in \mathbb{R}} |\widehat{F}_n(t)(\omega) - \widehat{G}_n(t)(\omega)|
$$
로 두자. $\varepsilon$은 양수이다.

1. $F = G$이면 $P_n(E_n \ge 2\varepsilon) \le \dfrac{8}{n\varepsilon^3}$임을 보여라.
2. $F(t) \ne G(t)$인 $t$를 하나 정하고 $d = |F(t) - G(t)|$라 하면 $P_n\bigl(E_n < \tfrac d2\bigr) \le \dfrac{8}{nd^2}$임을 보여라.
3. $F = G$이면 $E_n$이 $0$으로 확률수렴하고, $F \ne G$이면 그렇지 않음을 보여라.
:::

:::solution
$\widehat{F}_n(t)$와 $F(t)$의 차의 상한을 $D_n$, $\widehat{G}_n(t)$와 $G(t)$의 차의 상한을 $D'_n$이라 하자.

1. $F = G$이면 모든 $t$에서
   $$
   \begin{aligned}
   &|\widehat{F}_n(t) - \widehat{G}_n(t)| \\
   &\quad \le |\widehat{F}_n(t) - F(t)| \\
   &\qquad + |G(t) - \widehat{G}_n(t)|
   \end{aligned}
   $$
   이므로 $E_n \le D_n + D'_n$이다. $E_n \ge 2\varepsilon$이면 $D_n \ge \varepsilon$이거나 $D'_n \ge \varepsilon$이다. [[glivenko-cantelli-theorem|글리벤코–칸텔리 정리]]의 (3)을 두 묶음에 쓰고 더하면 된다. 합사건의 확률이 확률의 합 이하라는 데에는 독립이 필요 없다.

2. $|\widehat{F}_n(t) - F(t)| < \tfrac d4$이고 $|\widehat{G}_n(t) - G(t)| < \tfrac d4$이면 $E_n \ge |\widehat{F}_n(t) - \widehat{G}_n(t)| > d - \tfrac d4 - \tfrac d4 = \tfrac d2$이다. 따라서 $E_n < \tfrac d2$이면 두 부등식 가운데 하나는 거짓이다. [[empirical-distribution-function|경험분포함수]]의 (4)에 의해
   $$
   \begin{aligned}
   P_n\Bigl(E_n < \frac d2\Bigr) &\le 2 \cdot \frac{1}{4n(d/4)^2} \\
   &= \frac{8}{nd^2}
   \end{aligned}
   $$
   이다.

3. $F = G$이면 1에서 $\varepsilon$을 정하고 $n$을 키우면 되므로 $0$으로 [[convergence-in-probability|확률수렴]]한다. $F \ne G$이면 2의 $t$가 있고 $P_n(E_n \ge \tfrac d2)$가 $1$로 수렴하므로 $0$으로 확률수렴하지 않는다. 분포가 무엇인지 몰라도 두 표본만으로 $F = G$인지 가려낼 수 있다는 뜻이다. 다만 2의 어림은 $d$가 작을수록 큰 $n$을 요구한다.
:::
