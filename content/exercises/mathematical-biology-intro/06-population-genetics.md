---
written_by: Claude
status: reviewed
sources:
  - ref: holsinger-population-genetics
    loc: "The algebraic development 절 (genetic-structure.tex:105–150) — 문제 '두 집단을 한데 모으면'과 같은 계산(무작위 교배를 하는 집단들을 모은 것의 유전자형 빈도). 출처는 대립유전자가 둘이고 집단 여럿의 몫이 같은 경우이고, 문제는 대립유전자가 여럿이고 집단 둘의 몫이 다른 경우이다"
added: 2027-01-01
---
:::exercise[두 집단을 한데 모으면]
대립유전자가 $n$가지인 이배체 집단 둘이 저마다 [[hardy-weinberg-law|하디–바인베르크 비율]]을 이루고, 대립유전자 빈도가 차례로 $p$, $p' \in \operatorname{Mix}_n$이라 하자. 두 집단을 $\lambda : (1 - \lambda)$의 비로 모은 것의 유전자형 빈도를 $X$라 하자. 곧 $0 \le \lambda \le 1$이고

$$
x_{i,j} = \lambda p_ip_j + (1 - \lambda)p'_ip'_j
$$

이다. $d = p - p'$으로 쓴다.

1. $X$의 대립유전자 빈도를 구하고, $X - R(X)$의 $(i, j)$ 성분이 $\lambda(1 - \lambda)d_id_j$임을 보여라.
2. $X$가 하디–바인베르크 비율을 이루는 것은 정확히 $\lambda = 0$이거나 $\lambda = 1$이거나 $p = p'$일 때임을 보여라.
3. $X$에서 이형접합인 개체의 비율이 $R(X)$에서의 비율보다 크지 않음을 보여라. 차를 $\lambda$와 $d$로 적어라.
:::

:::solution
**1.** $p$와 $p'$의 성분의 합이 $1$이므로 $X$의 대립유전자 빈도의 $i$번째 성분은

$$
\sum_{j=1}^{n} x_{i,j} = \lambda p_i + (1 - \lambda)p'_i
$$

이다. 이것을 $m_i$라 하자. $p_i = p'_i + d_i$를 넣으면 $m_i = p'_i + \lambda d_i$이고

$$
\begin{aligned}
x_{i,j} &= p'_ip'_j + \lambda(p'_id_j + d_ip'_j) \\
&\quad + \lambda d_id_j, \\
m_im_j &= p'_ip'_j + \lambda(p'_id_j + d_ip'_j) \\
&\quad + \lambda^2d_id_j
\end{aligned}
$$

이다. 빼면 $x_{i,j} - m_im_j = \lambda(1 - \lambda)d_id_j$이다.

**2.** [[hardy-weinberg-law|하디–바인베르크 법칙]]의 (3)에 의해 $X$가 하디–바인베르크 비율을 이루는 것은 정확히 $R(X) = X$, 곧 모든 $i$, $j$에서 $\lambda(1 - \lambda)d_id_j = 0$일 때이다. $\lambda$가 $0$이거나 $1$이거나 $d = 0$이면 그렇다. 거꾸로 $0 < \lambda < 1$이고 $d \ne 0$이면 $d_i \ne 0$인 $i$가 있고 $(i, i)$ 성분의 차 $\lambda(1 - \lambda)d_i^2$이 양수이므로 $R(X) \ne X$이다.

**3.** 이형접합인 개체의 비율은 $1$에서 대각성분의 합을 뺀 것이다. 그러므로 $R(X)$에서의 비율에서 $X$에서의 비율을 빼면 1에 의해

$$
\sum_{i=1}^{n} (x_{i,i} - m_i^2) = \lambda(1 - \lambda)\sum_{i=1}^{n} d_i^2 \ge 0
$$

이다. 집단마다 무작위 교배를 하더라도, 나뉜 것을 모르고 한 집단으로 세면 이형접합이 적어 보인다. $n = 1$이면 $d = 0$이고 차는 $0$이다.
:::

:::exercise[자손을 남기지 못하는 동형접합]
대립유전자가 둘이고 적합도 행렬이

$$
W = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}
$$

인 [[selection-equation|선택 방정식]]을 생각하자. 대립유전자 $2$의 빈도를 $q$로 쓴다.

1. $\mathcal{D}_W$를 구하고, $(1 - q, q) \in \mathcal{D}_W$이면 한 세대 뒤의 대립유전자 $2$의 빈도가 $\frac{q}{1 + q}$임을 보여라.
2. 처음 빈도가 $q_0 < 1$일 때 $t$세대 뒤의 빈도 $q_t$를 $q_0$과 $t$로 적어라. 극한은 무엇인가?
3. 만든 수로 $q_0 = \frac{1}{100}$이라 하자. 빈도가 $\frac{1}{200}$이 되는 것은 몇 세대 뒤인가?
:::

:::solution
**1.** $p = 1 - q$라 하면 주변 적합도는 차례로 $p + q = 1$과 $p$이다. 평균 적합도는 $p + qp = p(1 + q)$이고, 이것은 $q < 1$이면 양수, $q = 1$이면 $0$이다. 따라서 $\mathcal{D}_W$는 $\operatorname{Mix}_2$에서 $(0, 1)$을 뺀 것이다. $q < 1$이면 한 세대 뒤의 대립유전자 $2$의 빈도는

$$
\frac{q \cdot p}{p(1 + q)} = \frac{q}{1 + q}
$$

이다.

**2.** $\frac{q}{1 + q} < 1$이므로 몇 번이든 되풀이할 수 있다. $q_0 = 0$이면 모든 $t$에서 $q_t = 0$이다. $q_0 > 0$이면 $q_t$도 모두 양수이고

$$
\frac{1}{q_{t+1}} = \frac{1 + q_t}{q_t} = \frac{1}{q_t} + 1
$$

이므로 $\frac{1}{q_t} = \frac{1}{q_0} + t$이다. 두 경우를 함께 적으면

$$
q_t = \frac{q_0}{1 + q_0t}
$$

이고, $t \to \infty$일 때 $q_t \to 0$이다.

**3.** $\frac{1}{q_t} = 100 + t$가 $200$이 되는 것은 $t = 100$일 때이다. 빈도가 낮으면 대립유전자 $2$는 거의 다 이형접합인 개체 안에 있고, 거기서는 적합도가 낮아지지 않는다. 그래서 동형접합이 자손을 하나도 남기지 못해도 빈도는 천천히 준다.
:::

:::exercise[두 벌의 몫을 더한 적합도]
$g \in \mathbb{R}^n$의 성분이 모두 양수이고, 모든 $i$, $j$에서 $w_{i,j} = g_i + g_j$인 적합도 행렬 $W$를 생각하자. $F_W$와 $H_g$는 [[selection-equation|선택 방정식]]의 것이다.

1. 모든 $p \in \operatorname{Mix}_n$에서
   $$
   F_W(p) = \frac12\bigl(p + H_g(p)\bigr)
   $$
   임을 보여라. $F_W$와 $H_g$의 고정점이 같음을 보여라.
2. 한 세대 동안 $\langle g, p \rangle$가 늘어나는 양이 $F_W$에서는 $H_g$에서의 절반임을 보여라.
3. $n = 2$이고 $g_1 > g_2$라 하자. 대립유전자 $1$의 처음 빈도가 양수이면 $F_W$를 되풀이할 때 그 빈도가 $1$로 수렴함을 보여라.
:::

:::solution
**1.** $\bar g = \langle g, p \rangle$라 하자. $\bar g > 0$이다. 주변 적합도는

$$
(Wp)_i = \sum_{j=1}^{n} (g_i + g_j)p_j = g_i + \bar g
$$

이고 평균 적합도는 $\sum_i p_i(g_i + \bar g) = 2\bar g$이다. 따라서

$$
\begin{aligned}
F_W(p)_i &= \frac{p_i(g_i + \bar g)}{2\bar g} \\
&= \frac12\Bigl(\frac{g_ip_i}{\bar g} + p_i\Bigr)
\end{aligned}
$$

이고 괄호 안은 $H_g(p)_i + p_i$이다. $F_W(p) - p = \frac12\bigl(H_g(p) - p\bigr)$이므로 $F_W(p) = p$인 것은 정확히 $H_g(p) = p$일 때이다.

**2.** 1에 의해

$$
\begin{aligned}
&\langle g, F_W(p) \rangle - \langle g, p \rangle \\
&\quad = \frac12\bigl(\langle g, H_g(p) \rangle - \langle g, p \rangle\bigr)
\end{aligned}
$$

이다. [[mean-fitness-increases|평균 적합도의 증가]]의 (5)에 의해 이 값은 $0$ 이상이고, $0$인 것은 정확히 $p$가 고정점일 때이다.

**3.** [[two-allele-selection|두 대립유전자의 선택]]의 기호로 $a = 2g_1$, $b = g_1 + g_2$, $c = 2g_2$이고 $a > b > c > 0$이다. 그 항목의 (3)에 의해 처음 빈도가 $0 < p \le 1$이면 대립유전자 $1$의 빈도는 $1$로 수렴한다.
:::

:::exercise[대칭이 아닌 두 유형의 선택]
$a$, $b$, $c$, $d$가 양수이고

$$
W = \begin{pmatrix} a & b \\ c & d \end{pmatrix}
$$

라 하자. $b = c$는 가정하지 않는다. $F_W : \operatorname{Mix}_2 \to \operatorname{Mix}_2$는 [[selection-equation|선택 방정식]]의 함수이다.

1. $p \in \operatorname{Mix}_2$의 두 성분이 모두 양수이고 $x = p_1/p_2$라 하자. $F_W(p)$의 첫째 성분을 둘째 성분으로 나눈 값을 $\phi(x)$라 할 때, $\phi(x)$를 구하고 $\phi$가 양의 실수에서 순증가임을 보여라.
2. $F_W$의 [[periodic-point-of-a-map|주기점]]은 모두 고정점임을 보여라.
3. $a = 3$, $b = 1$, $c = 4$, $d = 2$이고 $p = \bigl(\frac12, \frac12\bigr)$일 때 평균 적합도 $\bar w(p)$와 $\bar w(F_W(p))$를 구하여라. 이 결과를 [[mean-fitness-increases|평균 적합도의 증가]]와 견주어라.
:::

:::solution
**1.** $F_W(p)$의 두 성분은 $p_1(ap_1 + bp_2)$와 $p_2(cp_1 + dp_2)$를 같은 양수 $\bar w(p)$로 나눈 것이다. 그러므로

$$
\phi(x) = \frac{p_1(ap_1 + bp_2)}{p_2(cp_1 + dp_2)} = \frac{x(ax + b)}{cx + d}
$$

이다. 미분하면

$$
\begin{aligned}
&(cx + d)^2\phi'(x) \\
&\quad = (2ax + b)(cx + d) \\
&\qquad - c(ax^2 + bx) \\
&\quad = acx^2 + 2adx + bd > 0
\end{aligned}
$$

이고 $cx + d > 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $\phi$는 순증가이다.

**2.** $e_1$과 $e_2$에서는 선택 방정식의 (3)에 의해 없는 유형이 생기지 않으므로 둘은 고정점이다.

두 성분이 모두 양수인 $p$가 주기점이고 $m$이 그 주기라 하자. $x = p_1/p_2$라 하면 $\phi$를 $m$번 되풀이한 값 $\phi^m(x)$가 $x$이다. $\phi(x) > x$라 하면 $\phi$가 순증가이므로 $\phi^2(x) > \phi(x)$이고, 이어 가면

$$
x < \phi(x) < \phi^2(x) < \cdots < \phi^m(x)
$$

가 되어 모순이다. $\phi(x) < x$이면 부등호의 방향만 바뀌고 역시 모순이다. 따라서 $\phi(x) = x$이다. $p \in \operatorname{Mix}_2$는 두 성분의 비로 정해지므로 $F_W(p) = p$이다.

**3.** $x = 1$이므로 $\phi(1) = \frac{4}{6} = \frac23$이고 $F_W(p) = \bigl(\frac25, \frac35\bigr)$이다. 평균 적합도는

$$
\begin{aligned}
\bar w(p) &= \frac{3 + 1 + 4 + 2}{4} = \frac52, \\
\bar w(F_W(p)) &= \frac{12 + 5 \cdot 6 + 18}{25} = \frac{12}{5}
\end{aligned}
$$

이다. 한 세대 만에 평균 적합도가 줄었다. 평균 적합도의 증가의 (1)은 $W$가 대칭이라는 가정을 쓰고, 이 가정을 빼면 성립하지 않는다. 그래도 유형이 둘이면 그 항목의 (3)의 결론, 곧 주기점이 고정점뿐이라는 것은 2에 의해 남는다.
:::

:::exercise[동형접합일 때에만 손해를 보면]
$s_1, \dots, s_n$이 양수이고, $W$가 대각성분이 차례로 $-s_1, \dots, -s_n$이고 나머지 성분이 $0$인 $n \times n$ 행렬이라 하자. $W$가 정하는 [[continuous-selection-equation|연속시간 선택 방정식]]을 생각하자. $\sigma = \frac{1}{s_1} + \cdots + \frac{1}{s_n}$이라 한다.

1. $\operatorname{Mix}_n$에 드는 평형점이 유한 개임을 보여라. 안쪽 점인 평형점 $q$를 구하여라.
2. $p$가 $\operatorname{Mix}_n$의 안쪽 점이면 $t$가 $\infty$로 갈 때 $\varphi_p(t)$가 $q$로 수렴함을 보여라.
3. $\operatorname{Mix}_n$에서 평균 적합도 $\bar w$의 최댓값이 $-\frac{1}{\sigma}$이고, 최댓값을 갖는 점이 $q$임을 보여라.
:::

:::solution
**1.** $(Wp)_i = -s_ip_i$이다. [[replicator-equation|복제자 방정식]]의 (3)의 (i)에 의해, 지지집합이 $J$인 $p \in \operatorname{Mix}_n$이 평형점인 것은 정확히 $i \in J$인 $s_ip_i$가 모두 같을 때이다. 그 수를 $m$이라 하면 $p_i = \frac{m}{s_i}$이고 합이 $1$이므로 $m$이 정해지고 $p$도 정해진다. 그러므로 공집합이 아닌 $J$마다 평형점은 하나이고, 평형점은 모두 $2^n - 1$개이다. $J = \{1, \dots, n\}$이면 $m = \frac1\sigma$이고

$$
q_i = \frac{1}{\sigma s_i}
$$

이다.

**2.** 1과 연속시간 선택 방정식의 (3)에 의해 $\varphi_p(t)$는 어떤 평형점 $\hat{x}$로 수렴한다. $p$가 안쪽 점이므로 [[folk-theorem-of-evolutionary-game-theory|복제자 방정식의 평형점과 내시 균형]]의 (3)에 의해 모든 $k$에서 $(W\hat{x})_k \le \bar w(\hat{x})$이다. $\hat{x}_k = 0$인 $k$가 있다면 왼쪽은 $0$인데 오른쪽은

$$
\bar w(\hat{x}) = -\sum_{i=1}^{n} s_i\hat{x}_i^2 < 0
$$

이므로 모순이다. 따라서 $\hat{x}$는 안쪽 점이고 1에 의해 $\hat{x} = q$이다.

**3.** $x \in \operatorname{Mix}_n$이라 하자. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)에 의해

$$
\begin{aligned}
1 &= \Bigl(\sum_{i=1}^{n} \sqrt{s_i}\,x_i \cdot \frac{1}{\sqrt{s_i}}\Bigr)^2 \\
&\le \Bigl(\sum_{i=1}^{n} s_ix_i^2\Bigr)\sigma = -\sigma\bar w(x)
\end{aligned}
$$

이므로 $\bar w(x) \le -\frac1\sigma$이다. $q$에서는 $\bar w(q) = -\sum_i s_i\frac{1}{\sigma^2s_i^2} = -\frac1\sigma$이다. 거꾸로 $\bar w(x) = -\frac{1}{\sigma}$이면 $x$는 최댓값을 갖는 점이므로 연속시간 선택 방정식의 (4)의 (ii)에 의해 평형점이다. 1에서 지지집합이 $J$인 평형점의 평균 적합도는 $-m$, 곧 $-\bigl(\sum_{j \in J} \frac{1}{s_j}\bigr)^{-1}$이고, $J$가 전체가 아니면 이 값은 $-\frac1\sigma$보다 작다. 따라서 $x = q$이다.
:::

:::exercise[부모가 무엇이든 같은 비율로 바뀌는 돌연변이]
$0 < m \le 1$이고 $r \in \operatorname{Mix}_n$이라 하자. 자손이 확률 $1 - m$으로 부모의 대립유전자를 그대로 받고, 확률 $m$으로는 부모와 상관없이 $r$에 따라 대립유전자를 새로 받는다고 하자. 곧 $i \ne j$이면 $u_{i,j} = mr_j$이고, $u_{i,i} = 1 - m + mr_i$이다.

1. $U = (u_{i,j})$가 전이행렬임을 보이고, $0$ 이상인 모든 정수 $t$와 $p \in \operatorname{Mix}_n$에서
   $$
   M_U^t(p) - r = (1 - m)^t(p - r)
   $$
   임을 보여라. $M_U$는 [[mutation-equation|돌연변이 방정식]]의 함수이고 $t = 0$일 때 $(1 - m)^0 = 1$이다.
2. $n = 2$일 때 1의 식을 돌연변이 방정식의 (2)와 견주어라. $\mu$와 $\nu$는 무엇인가?
3. $n \ge 2$이고 $r_j = 0$인 $j$가 있다고 하자. $U$가 정칙 연쇄가 아니지만, 모든 $p \in \operatorname{Mix}_n$에서 $M_U^t(p)$가 같은 점으로 수렴함을 보여라.
:::

:::solution
**1.** $0 < m \le 1$이므로 $u_{i,j}$는 모두 $0$ 이상이고, $i$번째 행의 합은 $(1 - m) + m(r_1 + \cdots + r_n) = 1$이다. 또

$$
\begin{aligned}
M_U(p)_j &= \sum_{i=1}^{n} p_iu_{i,j} \\
&= (1 - m)p_j + mr_j
\end{aligned}
$$

이므로 $M_U(p) - r = (1 - m)(p - r)$이다. $t$에 대한 귀납법으로 식이 나온다.

**2.** $\mu = u_{1,2} = mr_2$이고 $\nu = u_{2,1} = mr_1$이다. 그러므로 $\mu + \nu = m$이고 $\frac{\nu}{\mu + \nu} = r_1$이며, 돌연변이 방정식의 (2)의 식은 1의 식의 첫째 성분이다.

**3.** $0 \le 1 - m < 1$이므로 $(1 - m)^t \to 0$이고, 1에 의해 $M_U^t(p)$는 $p$와 상관없이 $r$로 수렴한다.

$r_j = 0$이라 하고 $i \ne j$인 $i$를 잡자. 자연수 $t$에서 $U^t$의 $(i, j)$ 성분은 돌연변이 방정식의 (1)에 의해 $M_U^t(e_i)$의 $j$번째 성분이고, 1에 의해

$$
r_j + (1 - m)^t(0 - r_j) = 0
$$

이다. 따라서 모든 성분이 양수인 $U^t$은 없고 $U$는 정칙 연쇄가 아니다. 돌연변이 방정식의 (4)의 가정은 한 점으로 수렴하기 위한 충분조건이지만 필요조건은 아니다. 이때 극한 $r$에는 (4)의 결론과 달리 $0$인 성분이 있다.
:::

:::exercise[돌연변이와 선택의 균형에 이르는 시간과 자리의 수]
[[mutation-selection-balance|돌연변이와 선택의 균형]]의 기호를 쓴다. 수는 모두 만든 것이다.

1. $s = \frac15$, $\mu = \frac{1}{25}$, $q_0 = 0$일 때 $q_t$를 $t$의 식으로 적고 극한을 구하여라. $q_t \ge \frac{1}{10}$인 가장 작은 $t$는 얼마인가?
2. 야생형이 $L$개의 자리로 이루어지고, 자손에게 전할 때 자리마다 서로 독립으로 확률 $u$로 잘못 베껴진다고 하자. $0 < u < 1$이고 $L$은 자연수이다. 모든 자리가 바르게 베껴질 때에만 자손이 야생형이고, 그렇지 않으면 적합도가 $1 - s$인 변이형이며 변이형은 야생형으로 돌아가지 않는다. 처음 변이형의 빈도가 $1$보다 작을 때, 야생형의 빈도가 양수인 극한으로 가는 것은 정확히 $(1 - u)^L > 1 - s$일 때임을 보여라.
3. 2에서 $u = \frac{1}{10}$, $s = \frac12$이면 그런 $L$은 어떤 것인가?
:::

:::solution
**1.** $y_0 = 0$이고

$$
\begin{aligned}
\hat y &= \frac{1/25}{1/5 - 1/25} = \frac14, \\
\frac{1 - s}{1 - \mu} &= \frac{4/5}{24/25} = \frac56
\end{aligned}
$$

이다. $z = \bigl(\frac56\bigr)^t$이라 하면 그 항목의 (3)에 의해 $y_t = \frac14(1 - z)$이고

$$
q_t = \frac{y_t}{1 + y_t} = \frac{1 - z}{5 - z}
$$

이다. $z \to 0$이므로 극한은 $\frac15$이고, 이것은 (4)의 (i)의 $\frac{\mu}{s}$와 같다.

$5 - z > 0$이므로 $q_t \ge \frac{1}{10}$은 $10 - 10z \ge 5 - z$, 곧 $z \le \frac59$와 같다. $\bigl(\frac56\bigr)^3 = \frac{125}{216}$이고 $125 \cdot 9 = 1125 > 1080 = 5 \cdot 216$이므로 $t = 3$에서는 아직 아니다. $\bigl(\frac56\bigr)^4 = \frac{625}{1296}$이고 $625 \cdot 9 = 5625 < 6480 = 5 \cdot 1296$이므로 $t = 4$에서는 성립한다. $z$는 $t$가 커질수록 작아지므로 가장 작은 $t$는 $4$이다.

**2.** 야생형의 자손이 변이형이 될 확률은 $\mu = 1 - (1 - u)^L$이고 $0 < \mu < 1$이다. 돌연변이와 선택의 균형의 (4)에 의해 야생형의 빈도 $1 - q_t$는 $\mu < s$이면 $1 - \frac{\mu}{s} > 0$으로, $\mu \ge s$이면 $0$으로 수렴한다. $\mu < s$는 $(1 - u)^L > 1 - s$와 같다.

**3.** 조건은 $\bigl(\frac{9}{10}\bigr)^L > \frac12$이다. $\bigl(\frac{9}{10}\bigr)^6 = 0.531441$이고 $\bigl(\frac{9}{10}\bigr)^7 = 0.4782969$이며 왼쪽은 $L$이 커질수록 작아지므로, 그런 $L$은 정확히 $1 \le L \le 6$이다. 자리가 하나 더 늘어 일곱이 되면, 야생형의 적합도가 변이형의 두 배인데도 야생형의 빈도는 $0$으로 간다.
:::

:::exercise[준종의 평균 적합도와 한 유형의 적합도]
[[quasispecies-equation|준종 방정식]]의 기호를 쓴다.

1. $n = 2$이고 적합도는 $g = (8, 3)$이며, 두 유형 모두 자손이 확률 $\frac13$로 다른 유형이 된다고 하자. 준종 $v$와 그 평균 적합도를 구하여라. 수는 만든 것이다.
2. 돌연변이 행렬 $U$가 기약이고 $g$, $g' \in \mathbb{R}^n$의 성분이 모두 양수라 하자. 모든 $i$에서 $g_i \le g'_i$이고 $g \ne g'$이면, $g$와 $g'$에서 준종 방정식의 고정점의 평균 적합도를 차례로 $r$, $r'$이라 할 때 $r < r'$임을 보여라.
3. $U$가 단위행렬이면 2와 같은 결론이 성립하지 않을 수 있음을, $n = 2$이고 두 유형이 모두 있는 빈도에서 출발한 해의 평균 적합도의 극한으로 보여라.
:::

:::solution
**1.** $U$의 대각성분은 $\frac23$, 나머지는 $\frac13$이므로 $b_{j,i} = g_iu_{i,j}$에서

$$
B = \begin{pmatrix} \frac{16}{3} & 1 \\[2pt] \frac83 & 2 \end{pmatrix}
$$

이다. $v = \bigl(\frac35, \frac25\bigr)$라 하면

$$
\begin{aligned}
(Bv)_1 &= \frac{16}{5} + \frac25 = \frac{18}{5} = 6v_1, \\
(Bv)_2 &= \frac85 + \frac45 = \frac{12}{5} = 6v_2
\end{aligned}
$$

이고 $\langle g, v \rangle = \frac{24}{5} + \frac65 = 6$이다. 그러므로 $G(v) = \frac16Bv = v$이다. $U$의 성분이 모두 양수이므로 $U$는 기약이고 원시이다. 준종 방정식의 (3)에 의해 고정점은 하나뿐이므로 $v$가 준종이고 평균 적합도는 $6$이다. ($B$의 고윳값은 특성다항식 $\lambda^2 - \frac{22}{3}\lambda + 8$의 근 $6$과 $\frac43$이다.)

**2.** $g'$으로 만든 행렬을 $B'$이라 하자. 준종 방정식의 (3)에 의해 $B$와 $B'$은 기약이고 $r$, $r'$은 그 페론 근이다. 모든 $i$, $j$에서 $b_{j,i} = g_iu_{i,j} \le g'_iu_{i,j} = b'_{j,i}$이므로 $B \le B'$이다. $g_i < g'_i$인 $i$를 잡으면 $U$의 $i$번째 행의 합이 $1$이므로 $u_{i,j} > 0$인 $j$가 있고, 이 $j$에서 $b_{j,i} < b'_{j,i}$이다. 따라서 $B \ne B'$이고 [[comparison-of-perron-roots|페론 근의 비교]]의 (2)의 (iii)에 의해 $r < r'$이다.

**3.** $g = (8, 3)$, $g' = (8, 4)$라 하자. $U$가 단위행렬이면 준종 방정식의 (2)에 의해 $G$는 반수체 선택의 함수이다. [[selection-equation|선택 방정식]]의 (5)의 (iii)에 의해 두 경우 모두 해는 $e_1$로 수렴하고 평균 적합도는 $8$로 수렴한다. $g \ne g'$인데 극한이 같다. 돌연변이가 둘을 잇지 않으면 사라질 유형의 적합도는 극한에 흔적을 남기지 않는다.
:::
