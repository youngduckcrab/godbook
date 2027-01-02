---
written_by: Claude
status: reviewed
sources:
  - ref: slivkins-multi-armed-bandits
    loc: "1장의 연습문제, Exercise 1.4 (pure exploration) p.16 — 문제 '가장 많이 당긴 팔 고르기'와 관련된 주제(경기를 마친 뒤 가장 좋은 팔을 하나 고르는 문제. Exercise 1.4 는 후회의 한계 f(T) 에서 f(T)/T 를 얻는 방법을 묻고, 이 문제는 가장 많이 당긴 팔을 고를 때의 한계를 다룬다)"
added: 2027-01-02
---

:::exercise[표본 하나로 하는 세 가지 예측]
$X = \{0, 1\}$, $Y = \{0, 1\}$이고 $\mu(x, y)$는 $x = y$이면 $\frac38$, $x \ne y$이면 $\frac18$이라 하자. $n = 1$이고 표본은 $s = (x_1, y_1)$이다. $0 \le \tau \le 1$인 실수 $\tau$에 대하여, 표본에서 본 점에서는 $\mathcal{A}_s(x_1) = \frac12 + \tau\bigl(y_1 - \frac12\bigr)$, 보지 못한 점 $x$에서는 $\mathcal{A}_s(x) = \frac12$이라 하자.

1. 회귀함수 $\eta$와 줄일 수 없는 오차를 구하라.
2. 편향의 제곱과 분산을 $\tau$로 나타내어라.
3. 오차의 기댓값을 가장 작게 하는 $\tau$를 구하고, $\tau = 0$, $\tau = 1$일 때와 견주어라.
:::

:::solution
1. $m(0) = m(1) = \frac12$이므로 $\eta(0) = \frac{1/8}{1/2} = \frac14$이고 $\eta(1) = \frac{3/8}{1/2} = \frac34$이다. $x$를 정하면 $y$는 확률 $\eta(x)$로 $1$, $1 - \eta(x)$로 $0$이므로 $(\eta(x) - y)^2$의 평균은 $\eta(x)(1 - \eta(x)) = \frac{3}{16}$이다. 줄일 수 없는 오차는 $\frac{3}{16}$이다.

2. $x \in X$를 정하자. $x_1 = x$일 확률은 $\frac12$이고, 그때 $y_1$의 평균은 $\eta(x)$이다. 따라서
   $$
   a(x) = \frac12 + \frac\tau2\Bigl(\eta(x) - \frac12\Bigr)
   $$
   이다. $\bigl(\eta(x) - \frac12\bigr)^2 = \frac1{16}$이므로 $(a(x) - \eta(x))^2 = \bigl(1 - \frac\tau2\bigr)^2\frac1{16}$이고, 이것은 $x$와 관계없다. 편향의 제곱은
   $$
   \frac1{16}\Bigl(1 - \frac\tau2\Bigr)^2
   $$
   이다. 또 $\mathcal{A}_s(x) - \frac12$은 $x_1 = x$이면 크기가 $\frac\tau2$이고 아니면 $0$이므로 그 제곱의 평균은 $\frac{\tau^2}{8}$이다. 여기서 $\bigl(a(x) - \frac12\bigr)^2 = \frac{\tau^2}{64}$을 빼면
   $$
   V(x) = \frac{\tau^2}{8} - \frac{\tau^2}{64} = \frac{7\tau^2}{64}
   $$
   이고, 분산도 이 값이다.

3. [[bias-variance-decomposition|편향–분산 분해]]의 (2)에 의해 오차의 기댓값은
   $$
   \begin{aligned}
   &\frac3{16} + \frac1{16}\Bigl(1 - \tau + \frac{\tau^2}{4}\Bigr) + \frac{7\tau^2}{64} \\
   &\quad = \frac14 - \frac{\tau}{16} + \frac{\tau^2}{8} \\
   &\quad = \frac{31}{128} + \frac18\Bigl(\tau - \frac14\Bigr)^2
   \end{aligned}
   $$
   이다. $\tau = \frac14$에서 가장 작고 그 값은 $\frac{31}{128}$이다. $\tau = 0$이면 $\frac14$, $\tau = 1$이면 $\frac5{16}$이다. 본 라벨을 그대로 믿는 것은 표본을 보지 않는 것보다도 나쁘고, 조금만 믿는 것이 가장 낫다.
:::

:::exercise[정칙화한 최소점의 위험을 확률로 말하기]
[[stability-of-regularized-risk-minimization|정칙화한 경험위험 최소화의 안정성]]의 가정과 기호를 쓴다. 실수 $L_0 \ge 0$이 있어 모든 $z \in Z$에서 $\ell(0, z) \le L_0$이라 하자.

1. 모든 $s \in Z^n$에서 $\lVert w_s \rVert \le \dfrac{2C}{\lambda}$임을 보여라.
2. $0 < \delta < 1$이면 모든 자료분포 $\mu$에서, 확률 $1 - \delta$ 이상으로
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu^\ell(w_s) \\
   &\quad \le \operatorname{risk}_s^\ell(w_s) + \frac{2C^2}{\lambda n} \\
   &\qquad + \Bigl(L_0 + \frac{6C^2}{\lambda}\Bigr)\sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
   임을 보여라.
3. $R > 0$, $X = \{x \in \mathbb{R}^d : \lVert x \rVert \le R\}$, $Y = \{1, -1\}$이고 $\ell(w, (x, y)) = \max\{1 - y\langle w, x \rangle, 0\}$일 때 2에 쓸 $C$와 $L_0$을 구하라.
:::

:::solution
1. $J_s(w_s) \le J_s(0) = \operatorname{risk}_s^\ell(0)$이므로
   $$
   \begin{aligned}
   \frac\lambda2\lVert w_s \rVert^2 &\le \operatorname{risk}_s^\ell(0) - \operatorname{risk}_s^\ell(w_s) \\
   &\le C\lVert w_s \rVert
   \end{aligned}
   $$
   이다. 둘째 부등식은 손실마다의 립시츠 조건을 평균한 것이다. $w_s \ne 0$이면 $\lVert w_s \rVert$로 나누고, $w_s = 0$이면 결론은 바로 성립한다.

2. $W_0 = \bigl\{w \in \mathbb{R}^d : \lVert w \rVert \le \frac{2C}{\lambda}\bigr\}$라 하자. 1에 의해 $s$에 $w_s$를 대응시키는 것은 함수 $Z^n \to W_0$이다. $w \in W_0$이면 모든 $z \in Z$에서
   $$
   \begin{aligned}
   \ell(w, z) &\le \ell(0, z) + C\lVert w \rVert \\
   &\le L_0 + \frac{2C^2}{\lambda}
   \end{aligned}
   $$
   이다. 오른쪽을 $M$이라 하면 $M > 0$이다. 정칙화한 경험위험 최소화의 안정성의 (2)에 의해 이 함수는 $\beta = \frac{2C^2}{\lambda n}$으로 $\beta$-균등 안정하다. [[uniform-stability|균등 안정성과 일반화]]의 (3)을 $W_0$으로 제한한 손실함수에 쓰면
   $$
   2n\beta + M = \frac{4C^2}{\lambda} + L_0 + \frac{2C^2}{\lambda}
   $$
   이므로 바라던 부등식이 나온다.

3. 실수 $a$, $b$에서 $|\max\{a, 0\} - \max\{b, 0\}| \le |a - b|$이므로 코시–슈바르츠 부등식에 의해
   $$
   \begin{aligned}
   &|\ell(w, z) - \ell(w', z)| \\
   &\quad \le |\langle w - w', x \rangle| \\
   &\quad \le R\lVert w - w' \rVert
   \end{aligned}
   $$
   이다. $w$에서의 값 $\max\{1 - y\langle w, x \rangle, 0\}$은 두 아핀 함수의 최댓값이므로 볼록이다. $\ell(0, z) = 1$이다. 따라서 $C = R$, $L_0 = 1$로 둘 수 있다.

안정성 항목의 (3)은 위험의 기댓값만 말한다. 최소점이 정해진 공 안에 머문다는 것을 쓰면 손실이 유계가 되어, 확률로 말하는 한계를 얻는다.
:::

:::exercise[열의 길이가 같고 서로 직교할 때의 리지]
[[ridge-risk-with-fixed-design|고정 설계에서 리지의 위험]]의 기호를 쓴다. 양수 $c$가 있어 $A^TA = cI_d$이고, 모수 $\theta$에서 $\beta \ne 0$, $\sigma > 0$이라 하자. 리지 추정량 $b_g$의 위험 $\mathbb{E}_\theta(\lVert Ab_g - A\beta \rVert^2)$을 $\mathcal{R}(g)$로 쓰고 $B = \lVert \beta \rVert^2$, $S = \sigma^2d$라 하자.

1. $\mathcal{R}(g) = \dfrac{cg^2B + Sc^2}{(c + g)^2}$임을 보여라.
2. $\mathcal{R}$은 $g = \dfrac{\sigma^2d}{\lVert \beta \rVert^2}$에서만 최솟값을 갖고, 그 최솟값은 $\dfrac{cBS}{cB + S}$임을 보여라.
3. 모든 $g > 0$에서 $\mathcal{R}(g)$가 최소제곱의 위험보다 작은 것은 정확히 $c\lVert \beta \rVert^2 \le \sigma^2d$일 때임을 보여라.
:::

:::solution
1. [[singular-value-decomposition|특잇값 분해]]의 (4)의 (iii)에 의해 $k \le r$이면 $A^TA\mathbf{v}_k = s_k^2\mathbf{v}_k$이고, $r < k \le d$이면 $A^TA\mathbf{v}_k = 0$이다. 그런데 모든 $k$에서 $A^TA\mathbf{v}_k = c\mathbf{v}_k \ne 0$이므로 $r = d$이고 $s_k^2 = c$이다. $\mathbf{v}_1, \dots, \mathbf{v}_d$는 직교행렬의 열이므로 $\mathbb{R}^d$의 정규직교 기저이고, [[orthonormal-basis|정규직교 기저]]의 (3)에 의해 $\sum_{k=1}^{d}\langle \beta, \mathbf{v}_k \rangle^2 = B$이다. 고정 설계에서 리지의 위험의 (1)에 넣으면
   $$
   \begin{aligned}
   \mathcal{R}(g) &= \Bigl(\frac{g}{c + g}\Bigr)^2cB \\
   &\quad + S\Bigl(\frac{c}{c + g}\Bigr)^2
   \end{aligned}
   $$
   이다.

2. 다음 등식을 보이자.
   $$
   \begin{aligned}
   &\mathcal{R}(g) - \frac{cBS}{cB + S} \\
   &\quad = \frac{c^2(Bg - S)^2}{(cB + S)(c + g)^2}
   \end{aligned}
   $$
   양쪽에 $(cB + S)(c + g)^2$을 곱하면 왼쪽은
   $$
   \begin{aligned}
   &(cg^2B + Sc^2)(cB + S) \\
   &\qquad - cBS(c + g)^2 \\
   &\quad = c^2B^2g^2 + cBSg^2 \\
   &\qquad + c^3BS + c^2S^2 - c^3BS \\
   &\qquad - 2c^2BSg - cBSg^2 \\
   &\quad = c^2(B^2g^2 - 2BSg + S^2)
   \end{aligned}
   $$
   이고 이것은 $c^2(Bg - S)^2$이다. 따라서 $\mathcal{R}(g)$는 $\frac{cBS}{cB + S}$ 이상이고, 같은 것은 정확히 $g = \frac SB$일 때이다. $B > 0$, $S > 0$이므로 이 $g$는 양수이다.

3. 고정 설계에서 리지의 위험의 (2)에 의해 최소제곱의 위험은 $r\sigma^2 = S$이다. $(c + g)^2 > 0$이므로 $\mathcal{R}(g) < S$인 것은 정확히 $cg^2B + Sc^2 < S(c^2 + 2cg + g^2)$일 때이고, 양쪽에서 $Sc^2$을 빼고 $g > 0$으로 나누면
   $$
   g(cB - S) < 2cS
   $$
   와 같다. $cB \le S$이면 왼쪽은 $0$ 이하이고 오른쪽은 양수이므로 모든 $g > 0$에서 성립한다. $cB > S$이면 $g = \frac{2cS}{cB - S}$에서 성립하지 않는다.

가장 좋은 $g$는 $c$와 관계없지만 모르는 수 $\sigma$와 $\beta$에 달려 있다.
:::

:::exercise[이기면 머물고 지면 옮기기]
팔이 둘이고 보상은 $0$이나 $1$이며, 팔 $1$과 팔 $2$의 보상이 $1$일 확률이 $p$와 $q$라 하자. $0 \le q < p \le 1$이다. 정책 $\pi$는 처음에 팔 $1$을 당기고, 그 뒤로는 방금 본 보상이 $1$이면 같은 팔을, $1$이 아니면 다른 팔을 당긴다. 시간 지평을 $T$라 하자.

1. $1 \le t < T$인 모든 $t$에서 다음을 보여라.
   $$
   \begin{aligned}
   &P(A_{t+1} = 2) \\
   &\quad = (1 - p)P(A_t = 1) \\
   &\qquad + q\,P(A_t = 2)
   \end{aligned}
   $$
2. $p = \frac34$, $q = \frac12$, $T = 3$일 때 $\operatorname{Reg}(\pi, \nu)$를 구하라.
3. 모든 $T$에서 $\operatorname{Reg}(\pi, \nu) \ge (p - q)\min\{1 - p, q\}(T - 1)$임을 보여라. $p = \frac34$, $q = \frac12$일 때 이 정책을 상한 신뢰한계 정책과 견주어라.
:::

:::solution
1. $a \in \{1, 2\}$, $v \in \{0, 1\}$이라 하자. [[stochastic-bandit-and-regret|확률적 밴딧과 후회]]의 (3)의 식을 $y_T, y_{T-1}, \dots, y_{t+1}$의 차례로 더하면, 각 자리에서 인수 하나의 합이 $1$이므로
   $$
   \begin{aligned}
   &P(Y_1 = y_1, \dots, Y_t = y_t) \\
   &\quad = \prod_{u=1}^{t}\nu_{a_u(y)}(y_u)
   \end{aligned}
   $$
   이다. $A_t$는 $Y_1, \dots, Y_{t-1}$로 정해지므로, $A_t = a$가 되는 $(y_1, \dots, y_{t-1})$ 전체에 걸쳐 더하면
   $$
   \begin{aligned}
   &P(A_t = a,\ Y_t = v) \\
   &\quad = P(A_t = a)\,\nu_a(v)
   \end{aligned}
   $$
   이다. $A_{t+1} = 2$인 것은 팔 $1$을 당겨 $0$을 보았거나 팔 $2$를 당겨 $1$을 보았을 때이고, 두 경우의 확률은 $(1 - p)P(A_t = 1)$과 $q\,P(A_t = 2)$이다.

2. $P(A_1 = 2) = 0$, $P(A_2 = 2) = \frac14$이고
   $$
   \begin{aligned}
   P(A_3 = 2) &= \frac14 \cdot \frac34 + \frac12 \cdot \frac14 \\
   &= \frac5{16}
   \end{aligned}
   $$
   이다. $N_2$는 $A_t = 2$인 $t$의 개수이므로 $\mathbb{E}(N_2) = 0 + \frac14 + \frac5{16} = \frac9{16}$이고, $\operatorname{Reg}(\pi, \nu) = \frac14 \cdot \frac9{16} = \frac9{64}$이다.

3. $P(A_t = 1) + P(A_t = 2) = 1$이므로 1에 의해 $2 \le t \le T$인 모든 $t$에서 $P(A_t = 2) \ge \min\{1 - p, q\}$이다. 따라서 $\mathbb{E}(N_2) \ge \min\{1 - p, q\}(T - 1)$이고, 팔 $2$의 $\Delta_2 = p - q$를 곱하면 된다.

   $p = \frac34$, $q = \frac12$이면 후회는 $\frac{T - 1}{16}$ 이상으로 $T$에 비례해 커진다. $T \ge 2$일 때 상한 신뢰한계 정책의 후회는 [[ucb-regret-bound|상한 신뢰한계 알고리즘의 후회]]의 (2)에 의해 $32\ln T + \frac14 + \frac2T$ 이하이므로, $T$가 크면 훨씬 작다. 이 예에서는 좋은 팔도 확률 $\frac14$로 $0$을 주는데, 정책이 방금 본 보상 하나만 기억하므로 아무리 오래 당겨도 그때마다 나쁜 팔로 옮긴다.
:::

:::exercise[거의 당기지 않은 팔]
[[lower-bound-for-bandit-regret|밴딧의 후회의 하한]]의 기호 $\nu^{(0)}$, $\nu^{(j)}$, $\mathbb{E}_i$, $p_i$를 쓴다. $2 \le K \le T$이고 $\pi$는 팔이 $K$개, 시간 지평이 $T$인 정책이다.

1. $0 < \varepsilon < \frac12$이고 $\mathbb{E}_0(N_j) = 0$이면 $\operatorname{Reg}(\pi, \nu^{(j)}) = \varepsilon T$임을 보여라.
2. $\varepsilon = \frac14$이고 $\mathbb{E}_0(N_j) \le 1$이면 $\operatorname{Reg}(\pi, \nu^{(j)}) \ge \dfrac T6 - \dfrac14$임을 보여라.
:::

:::solution
$\nu^{(j)}$에서는 팔 $j$만 가장 좋고 나머지 팔의 $\Delta_a$는 모두 $\varepsilon$이다. [[stochastic-bandit-and-regret|확률적 밴딧과 후회]]의 (1)에 의해 당긴 횟수의 기댓값의 합은 $T$이므로
$$
\operatorname{Reg}(\pi, \nu^{(j)}) = \varepsilon\bigl(T - \mathbb{E}_j(N_j)\bigr)
$$
이다. 또 그 항목의 (3)에 의해 $N_j$는 본 보상 $y \in \{0, 1\}^T$의 함수 $N_j(y)$이고, $i \in \{0, j\}$에서 $\mathbb{E}_i(N_j) = \sum_y N_j(y)p_i(y)$이다.

1. 밴딧의 후회의 하한의 (1)에 의해 $\operatorname{D}(p_0 \,\|\, p_j) = 0$이고, [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)에 의해 $p_0 = p_j$이다. 따라서 $\mathbb{E}_j(N_j) = \mathbb{E}_0(N_j) = 0$이고 후회는 $\varepsilon T$이다.

2. $1 - 4\varepsilon^2 = \frac34$이므로, 밴딧의 후회의 하한의 (1)과 $\ln(1 + x) \le x$에 의해
   $$
   \begin{aligned}
   \operatorname{D}(p_0 \,\|\, p_j) &= \tfrac12\ln\tfrac43\;\mathbb{E}_0(N_j) \\
   &\le \tfrac12 \cdot \tfrac13 = \tfrac16
   \end{aligned}
   $$
   이다. $p_j(y) \ge p_0(y)$인 $y$ 전체의 집합을 $G$라 하자. $0 \le N_j(y) \le T$이므로
   $$
   \begin{aligned}
   &\mathbb{E}_j(N_j) - \mathbb{E}_0(N_j) \\
   &\quad \le T\sum_{y \in G}\bigl(p_j(y) - p_0(y)\bigr)
   \end{aligned}
   $$
   이다. $p_j$의 값은 모두 양수이므로 $p_0$은 $p_j$로 지배되고, [[pinsker-inequality|핀스커 부등식]]의 (3)에 의해 오른쪽의 합은
   $$
   \sqrt{\tfrac12\operatorname{D}(p_0 \,\|\, p_j)} \le \sqrt{\tfrac1{12}} < \tfrac13
   $$
   이다. 따라서 $\mathbb{E}_j(N_j) \le 1 + \frac T3$이고
   $$
   \begin{aligned}
   \operatorname{Reg}(\pi, \nu^{(j)}) &\ge \tfrac14\Bigl(T - 1 - \tfrac T3\Bigr) \\
   &= \tfrac T6 - \tfrac14
   \end{aligned}
   $$
   이다.

모든 팔이 같은 밴딧에서는 어느 팔을 당겨도 후회가 $0$이다. 그런데도 거기서 어떤 팔을 거의 당기지 않는 정책은, 그 팔만 조금 좋은 다른 밴딧에서 $T$에 비례하는 후회를 치른다.
:::

:::exercise[가장 많이 당긴 팔 고르기]
$\pi$가 팔이 $K$개, 시간 지평이 $T$인 정책이고 $\nu$가 팔이 $K$개인 확률적 밴딧이라 하자. 경기를 마친 뒤 $N_a$가 가장 큰 팔을 고르고, 그런 팔이 여럿이면 번호가 가장 작은 것을 고른다. 고른 팔을 $\hat{a}$로 쓴다.

1. $a \in \{1, \dots, K\}$이면 $P(\hat{a} = a) \le \dfrac KT\mathbb{E}(N_a)$임을 보여라.
2. $\mathbb{E}(\Delta_{\hat{a}}) \le \dfrac KT\operatorname{Reg}(\pi, \nu)$임을 보여라.
3. $K \le T$이고 $\pi$가 상한 신뢰한계 정책이며 $\Delta > 0$이 $\Delta_a > 0$인 모든 팔에서 $\Delta_a \ge \Delta$를 만족하면
   $$
   \begin{aligned}
   &P(\Delta_{\hat{a}} > 0) \\
   &\quad \le \frac{K(K - 1)}{T} \\
   &\qquad \cdot \Bigl(\frac{8\ln T}{\Delta^2} + 1 + \frac2T\Bigr)
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
1. $N_1 + \dots + N_K = T$이므로 가장 큰 $N_a$는 $\frac TK$ 이상이다. 따라서 $\hat{a} = a$이면 $N_a \ge \frac TK$이고, [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (1)에 의해
   $$
   \begin{aligned}
   P(\hat{a} = a) &\le P\Bigl(N_a \ge \frac TK\Bigr) \\
   &\le \frac KT\mathbb{E}(N_a)
   \end{aligned}
   $$
   이다.

2. $\Delta_{\hat{a}}$는 $\hat{a} = a$일 때 $\Delta_a$이므로 1에 의해
   $$
   \begin{aligned}
   \mathbb{E}(\Delta_{\hat{a}}) &= \sum_{a=1}^{K}\Delta_aP(\hat{a} = a) \\
   &\le \frac KT\sum_{a=1}^{K}\Delta_a\mathbb{E}(N_a)
   \end{aligned}
   $$
   이고, 마지막 합은 $\operatorname{Reg}(\pi, \nu)$이다.

3. $\Delta_a = 0$인 팔이 적어도 하나 있으므로 $\Delta_a > 0$인 팔은 많아야 $K - 1$개이다. 그런 팔마다 [[ucb-regret-bound|상한 신뢰한계 알고리즘의 후회]]의 (1)에 의해 $\mathbb{E}(N_a) \le \frac{8\ln T}{\Delta^2} + 1 + \frac2T$이다. $\{\Delta_{\hat{a}} > 0\}$은 그런 팔 $a$에 대한 사건 $\{\hat{a} = a\}$의 합집합이므로, 1의 부등식을 더하면 된다.

2는 어떤 정책에서나 성립한다. 후회가 $T$보다 느리게 커지는 정책이면, 가장 많이 당긴 팔은 $T$가 클 때 평균적으로 가장 좋은 팔에 가깝다.
:::

:::exercise[기댓값의 하한을 확률의 하한으로]
1. $R$이 이산 확률공간 위의 확률변수이고 모든 값이 $[0, 1]$에 들며 $\mathbb{E}(R) \ge 2\eta$, $\eta \ge 0$이면 $P(R \ge \eta) \ge \eta$임을 보여라.
2. $\mathcal{H}$가 공집합이 아닌 이진 가설류이고 $\mathcal{A}$가 학습 규칙이며, $d$와 $n$이 $d \le \operatorname{VCdim} \mathcal{H}$, $d \le n$인 자연수라 하자. $\rho = \frac1{20}\sqrt{\frac dn}$이라 할 때
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\operatorname{risk}_\mu(\mathcal{A}(s)) \\
   &\qquad \ge \operatorname{risk}_\mu(\mathcal{H}) + \rho\bigr) \ge \rho
   \end{aligned}
   $$
   인 자료분포 $\mu$가 있음을 보여라.
3. $\operatorname{VCdim} \mathcal{H} = \infty$라 하자. 모든 학습 규칙과 모든 자연수 $n$에 대하여, 확률 $\frac1{20}$ 이상으로 초과위험이 $\frac1{20}$ 이상인 자료분포가 있음을 보여라. 불가지론적 PAC 학습의 정의에서 어떤 $\varepsilon$과 $\delta$에 대하여 $N$이 없는지 하나씩 말하라.
:::

:::solution
1. $R \ge \eta$이면 $R \le 1$이고 $R < \eta$이면 $R \le \eta$이므로, 모든 결과에서 $R \le \eta + \chi_{\{R \ge \eta\}}$이다. 기댓값을 취하면 $2\eta \le \mathbb{E}(R) \le \eta + P(R \ge \eta)$이다.

2. [[vc-lower-bound-for-excess-risk|VC 차원과 초과위험의 하한]]의 (1)의 $\mu$를 잡고 $R(s) = \operatorname{risk}_\mu(\mathcal{A}(s)) - \operatorname{risk}_\mu(\mathcal{H})$라 하자. 그 항목에 의해 모든 표본에서 $R(s) \ge 0$이고, 위험은 $0$ 이상 $1$ 이하이므로 $R(s) \le 1$이다. 또 $\mathbb{E}_{\mu^n}(R) \ge \frac1{10}\sqrt{\frac dn} = 2\rho$이다. 1을 $\eta = \rho$로 쓰면 된다.

3. 모든 자연수 $n$에서 $n \le \operatorname{VCdim} \mathcal{H}$이므로 2를 $d = n$으로 쓸 수 있고 $\rho = \frac1{20}$이다. 이것이 첫 주장이다. $\varepsilon = \delta = \frac1{25}$로 두자. 첫 주장의 $\mu$에서는 확률 $\frac1{20}$ 이상으로 $\mathcal{A}(s)$의 가설의 위험의 상한이 $\operatorname{risk}_\mu(\mathcal{H}) + \frac1{20}$ 이상이다. $\frac1{20} > \frac1{25}$이므로 그런 $s$마다 위험이 $\operatorname{risk}_\mu(\mathcal{H}) + \varepsilon$보다 큰 $h \in \mathcal{A}(s)$가 있다. 이 확률은 $\delta$보다 크다. 이런 $\mu$가 모든 $n$마다 있으므로 $\varepsilon = \delta = \frac1{25}$에 대한 $N$은 없다.

표본이 아무리 길어도, 그 길이에 맞추어 고른 자료분포에서는 무시할 수 없는 확률로 크게 진다.
:::
