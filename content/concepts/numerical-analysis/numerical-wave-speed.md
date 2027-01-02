---
title: 차분법의 퍼짐 빠르기
title_en: The Spreading Speed of a Difference Scheme
aliases: [수치 퍼짐 빠르기, 격자에서의 퍼짐의 빠르기, 차분법의 진행파 빠르기, numerical wave speed, numerical spreading speed, speed of a discrete front]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M15", "35K57"]
level: grad
summary: "KPP형처럼 반응이 0 에서의 접선 아래에 있을 때, 차분법으로 계산한 값이 얼마나 빨리 퍼질 수 있는지를 지수함수 꼴의 해로 위에서 막는다. 그 빠르기의 식은 자리와 시각의 간격으로 정해지고, 간격이 0 으로 가면 2√r 로 간다. 첫 오차를 정확히 구하여, 반응을 양함수로 풀어도 확산을 음함수로 풀면 시각의 간격에 비례하는 오차가 없음을 보인다."
requires: [implicit-explicit-scheme-for-reaction-diffusion, types-of-scalar-reaction-terms, propagation-failure-on-a-lattice, hyperbolic-cosine-and-sine, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, taylor-theorem, derivative-and-monotonicity, chain-rule, componentwise-order-on-rn, infimum-exists, square-root-exists, mathematical-induction]
proof: full
sources:
  - ref: berestycki-nadin-spreading-speeds
    loc: "1절, p.2 의 식 (3)과 그 앞뒤"
    checked: original
    note: "연속인 방정식에서 반응이 (0, 1)에서 양수이고 f(s) ≤ f′(0)s 를 만족하면 퍼짐의 빠르기가 2√f′(0) 이라는 것을 적은 곳이다. 이 항목의 극한값 2√r 이 그 값이다. 출처는 차분법을 다루지 않는다. (1)–(3)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J$, $\ell$, $h$, $k$, $\theta$, $x_j$, $t_m$, 두 끝의 조건, 행렬 $A$, 음함수–양함수 차분법의 값 $U^m$과 순서 조건은 [[implicit-explicit-scheme-for-reaction-diffusion|확산은 음함수로, 반응은 양함수로 푸는 차분법]]의 것이다. $r > 0$이고 $f : \mathbb{R} \to \mathbb{R}$는
$$
\begin{aligned}
&f(0) = f(1) = 0, \\
&f(s) \le rs \quad (0 \le s \le 1)
\end{aligned}
$$
을 만족하며 $[0, 1]$에서 순서 조건이 성립한다고 하자. $f$가 [[types-of-scalar-reaction-terms|KPP형]]이면 $r = f'(0)$으로 둘 수 있다. 순서 조건에서 $s = 0$과 $s = 1$을 견주면
$$
\frac{2(1 - \theta)k}{h^2} \le 1
$$
이다.

**차분법의 빠르기.** 실수 $\lambda$에 대하여
$$
s_h(\lambda) = \frac{2\cosh(\lambda h) - 2}{h^2}
$$
로 둔다. $\theta ks_h(\lambda) < 1$인 $\lambda > 0$을 **쓸 수 있는** $\lambda$라 하고, 그런 $\lambda$에 대하여
$$
\begin{aligned}
&c_{h,k}(\lambda) = \\
&\ \frac{1}{\lambda k}\ln\frac{1 + kr + (1 - \theta)ks_h(\lambda)}{1 - \theta ks_h(\lambda)}
\end{aligned}
$$
로 둔다. 로그의 인자가 $1$보다 크므로 $c_{h,k}(\lambda) > 0$이다. 쓸 수 있는 $\lambda$ 전체에 걸친 $c_{h,k}(\lambda)$의 하한을 $c_{h,k}$로 쓴다.

다음이 성립한다.

1. (**지수함수 꼴의 해**) $\lambda$가 쓸 수 있는 수이면, 모든 정수 $j$와 $m \ge 0$에서 $V^m_j = \exp\bigl( -\lambda(x_j - c_{h,k}(\lambda)t_m) \bigr)$로 둔 값은 반응을 $rs$로 바꾼 식
   $$
   \begin{aligned}
   &V^{m+1}_j - \frac{\theta k}{h^2}(\delta V^{m+1})_j \\
   &\ = (1 + kr)V^m_j \\
   &\quad + \frac{(1 - \theta)k}{h^2}(\delta V^m)_j
   \end{aligned}
   $$
   을 만족한다. 여기서 $x_j = jh$이고 $(\delta V)_j = V_{j-1} - 2V_j + V_{j+1}$이다.
2. (**이보다 빨리 퍼지지 않는다**) $U^0$의 모든 성분이 $0$ 이상 $1$ 이하라 하자. 끝값이 $0$이면 $M = 1$, 거울 끝이면 $M = 2$로 둔다.
   - (i) $\lambda$가 쓸 수 있는 수이고 $K > 0$이며 모든 $j$에서 $U^0_j \le K\exp(-\lambda x_j)$이면, 모든 $m \ge 0$과 $j$에서
     $$
     \begin{aligned}
     &0 \le U^m_j \\
     &\ \le MKe^{-\lambda(x_j - c_{h,k}(\lambda)t_m)}
     \end{aligned}
     $$
     이다. 따라서 $0 < a \le 1$이고 $U^m_j \ge a$이면
     $$
     x_j \le c_{h,k}(\lambda)t_m + \frac{1}{\lambda}\ln\frac{MK}{a}
     $$
     이다.
   - (ii) $R \ge 0$이고 $x_j > R$인 모든 $j$에서 $U^0_j = 0$이라 하자. $c > c_{h,k}$이면 $c_{h,k}(\lambda) < c$인 쓸 수 있는 $\lambda$가 있고, 그런 $\lambda$마다 $x_j \ge ct_m$인 모든 $j$와 $m$에서
     $$
     \begin{aligned}
     &U^m_j \le Me^{\lambda R} \\
     &\quad \cdot \exp\bigl( -\lambda(c - c_{h,k}(\lambda))t_m \bigr)
     \end{aligned}
     $$
     이다. 오른쪽은 $J$와 $\ell$에 따르지 않는다.
3. (**간격이 작을 때**) $r$만으로 정해지는 양수 $\varepsilon_0$과 $C$가 있어, $0 \le \theta \le 1$, $h > 0$, $k > 0$이 $\frac{2(1 - \theta)k}{h^2} \le 1$과 $k + h^2 \le \varepsilon_0$을 만족하면
   $$
   \begin{aligned}
   &\Bigl| c_{h,k} - 2\sqrt{r} \\
   &\quad - r\sqrt{r}\Bigl( \frac{h^2}{12} - 2(1 - \theta)k \Bigr) \Bigr| \\
   &\ \le C(k + h^2)^2
   \end{aligned}
   $$
   이다. 특히 이 조건을 지키며 $h, k \to 0$이면 $c_{h,k} \to 2\sqrt{r}$이다.
:::

:::english
The quantities $J$, $\ell$, $h$, $k$, $\theta$, $x_j$, $t_m$, the two end conditions, the matrix $A$, the values $U^m$ of the implicit-explicit scheme and the monotonicity condition are those of the entry on that scheme. Let $r > 0$ and let $f : \mathbb{R} \to \mathbb{R}$ satisfy $f(0) = f(1) = 0$ and $f(s) \le rs$ for $0 \le s \le 1$, and let the monotonicity condition hold on $[0, 1]$. If $f$ is of KPP type, we may take $r = f'(0)$. Comparing $s = 0$ and $s = 1$ in the monotonicity condition gives $2(1 - \theta)k/h^2 \le 1$.

**The speed of the scheme.** For real $\lambda$ put $s_h(\lambda) = (2\cosh(\lambda h) - 2)/h^2$. Call $\lambda > 0$ **admissible** if $\theta ks_h(\lambda) < 1$, and for such $\lambda$ put
$$
\begin{aligned}
&c_{h,k}(\lambda) = \\
&\ \frac{1}{\lambda k}\ln\frac{1 + kr + (1 - \theta)ks_h(\lambda)}{1 - \theta ks_h(\lambda)}.
\end{aligned}
$$
The argument of the logarithm is greater than $1$, so $c_{h,k}(\lambda) > 0$. Let $c_{h,k}$ be the infimum of $c_{h,k}(\lambda)$ over all admissible $\lambda$. The following hold.

1. (**Exponential solutions**) If $\lambda$ is admissible, the values $V^m_j = \exp(-\lambda(x_j - c_{h,k}(\lambda)t_m))$, for all integers $j$ and $m \ge 0$, satisfy the equation with the reaction replaced by $rs$,
   $$
   \begin{aligned}
   &V^{m+1}_j - \frac{\theta k}{h^2}(\delta V^{m+1})_j \\
   &\ = (1 + kr)V^m_j \\
   &\quad + \frac{(1 - \theta)k}{h^2}(\delta V^m)_j,
   \end{aligned}
   $$
   where $x_j = jh$ and $(\delta V)_j = V_{j-1} - 2V_j + V_{j+1}$.
2. (**No faster spreading**) Let all components of $U^0$ be at least $0$ and at most $1$. Put $M = 1$ for zero ends and $M = 2$ for mirror ends.
   - (i) If $\lambda$ is admissible, $K > 0$ and $U^0_j \le K\exp(-\lambda x_j)$ for all $j$, then for all $m \ge 0$ and $j$
     $$
     \begin{aligned}
     &0 \le U^m_j \\
     &\ \le MKe^{-\lambda(x_j - c_{h,k}(\lambda)t_m)}.
     \end{aligned}
     $$
     Hence if $0 < a \le 1$ and $U^m_j \ge a$, then $x_j \le c_{h,k}(\lambda)t_m + \frac{1}{\lambda}\ln\frac{MK}{a}$.
   - (ii) Let $R \ge 0$ and $U^0_j = 0$ for all $j$ with $x_j > R$. If $c > c_{h,k}$, there is an admissible $\lambda$ with $c_{h,k}(\lambda) < c$, and for every such $\lambda$ we have, for all $j$ and $m$ with $x_j \ge ct_m$,
     $$
     \begin{aligned}
     &U^m_j \le Me^{\lambda R} \\
     &\quad \cdot \exp\bigl( -\lambda(c - c_{h,k}(\lambda))t_m \bigr).
     \end{aligned}
     $$
     The right side does not depend on $J$ or $\ell$.
3. (**Small spacings**) There are positive numbers $\varepsilon_0$ and $C$, determined by $r$ alone, such that whenever $0 \le \theta \le 1$, $h > 0$ and $k > 0$ satisfy $\frac{2(1 - \theta)k}{h^2} \le 1$ and $k + h^2 \le \varepsilon_0$,
   $$
   \begin{aligned}
   &\Bigl| c_{h,k} - 2\sqrt{r} \\
   &\quad - r\sqrt{r}\Bigl( \frac{h^2}{12} - 2(1 - \theta)k \Bigr) \Bigr| \\
   &\ \le C(k + h^2)^2.
   \end{aligned}
   $$
   In particular $c_{h,k} \to 2\sqrt{r}$ as $h, k \to 0$ under this condition.
:::

## 직관

값이 작은 맨 앞쪽에서는 $f(s)$가 $rs$와 거의 같습니다. KPP형에서 퍼지는 빠르기를 정하는 것은 이 앞쪽입니다. 그러니 차분법이 얼마나 빨리 퍼지는지도 반응이 $rs$인 일차 식에서 읽을 수 있습니다.

일차 식의 앞쪽은 $\exp(-\lambda x)$ 꼴로 줄어듭니다. 원래 방정식에서 이 모양은 $\exp(-\lambda x + (\lambda^2 + r)t)$로 자라므로 빠르기는 $\lambda + \frac{r}{\lambda}$이고, $\lambda = \sqrt{r}$에서 가장 작은 값 $2\sqrt{r}$을 가집니다. 격자에서는 두 가지가 바뀝니다. 이계도함수가 주는 $\lambda^2$은 조금 더 큰 $s_h(\lambda)$가 되고, $\exp$로 자라던 것은 걸음마다 곱하는 수가 됩니다. $c_{h,k}(\lambda)$는 그 두 가지를 그대로 적은 식입니다.

(3)은 두 바뀜의 몫을 나누어 보여 줍니다. 격자의 간격은 퍼짐을 조금 빠르게 합니다. 양함수로 푼 몫은 퍼짐을 느리게 합니다. 복리에 견주면, 이자를 드문드문 붙일수록 덜 불어나는 것과 같습니다.

$\theta = 1$이면 $k$에 비례하는 오차가 사라지는 것이 뜻밖입니다. 반응을 양함수로 풀면 느려지고, 확산을 음함수로 풀면 빨라집니다. $\lambda = \sqrt{r}$에서는 확산의 몫 $\lambda^2$과 반응의 몫 $r$이 같으므로 두 오차가 서로 지워집니다. 반응을 대충 풀어도 된다는 뜻이 아니라, 퍼짐의 빠르기 하나에서 생기는 지워짐입니다.

:::figure{name="numerical-wave-speed" alt="위 그림은 λ에 따른 차분법의 빠르기와 원래 방정식의 빠르기이다. 차분법의 곡선이 더 낮고 가장 작은 값은 약 1.84이다. 아래 그림은 시각의 간격에 따른 가장 작은 빠르기로, θ가 0이면 2보다 빠르게 낮아지고 1이면 2 근처에 머문다."}
$r = 1$, $f(s) = s(1 - s)$입니다. 위의 점은 $c_{h,k}(\lambda)$가 가장 작은 곳이고 그 값이 $c_{h,k}$입니다. 아래에는 지금의 $h$에서 $c_{h,k}$가 $k$에 따라 변하는 모습을 세 $\theta$마다 순서 조건이 허락하는 $k$까지 그렸습니다. $\theta = 0$에서 $k$를 키우면 퍼짐이 뚜렷이 느려지고, $\theta = 1$이면 거의 변하지 않습니다. $h$를 키우면 세 곡선의 왼쪽 끝이 $2$보다 높아집니다. 가장 작은 값은 수치로 찾은 것입니다.
:::

## 증명

:::idea
(1)의 해를 차분법의 값 위에 얹고 비교한다. $f(s) \le rs$이므로 비교는 일차 식에서 이루어지고, 얹은 값이 $1$을 넘어도 괜찮다. (3)에서는 로그를 전개하여 $\lambda = \sqrt{r}$ 가까이를 정확히 보고, 먼 곳은 거칠게 막는다.
:::

:::hint
거울 끝에서는 $x = \ell$에서 비친 지수함수를 하나 더한다.
:::

:::hint
(3)의 큰 $\lambda$에서는 $\lambda c_{h,k}(\lambda)$의 이계도함수의 부호를 보라.
:::

:::proof
$q = \frac{k}{h^2}$, $c(\lambda) = c_{h,k}(\lambda)$로 쓴다. 로그의 인자를 $\rho(\lambda)$라 하면 $\exp(\lambda c(\lambda)k) = \rho(\lambda)$이다.

**(1).** $V_j = \exp(-\lambda jh)$이면
$$
\begin{aligned}
(\delta V)_j &= \bigl( e^{\lambda h} - 2 + e^{-\lambda h} \bigr)V_j \\
&= h^2s_h(\lambda)V_j
\end{aligned}
$$
이다. $V^m = \rho(\lambda)^mV$이므로 증명할 식의 양쪽을 $V^m_j$로 나누면 $\rho(\lambda)(1 - \theta ks_h(\lambda)) = 1 + kr + (1 - \theta)ks_h(\lambda)$이고, 이것은 $\rho(\lambda)$의 정의이다. $\exp(\lambda x_j)$ 꼴에서도 $\delta$가 같은 수를 곱하므로 같은 계산이 된다.

**(2).** (i) 순서 조건과 $f(0) = f(1) = 0$에서 차분법 항목의 (3)에 의해 모든 $U^m$의 성분은 $0$ 이상 $1$ 이하이다. 따라서 $f(U^m_j) \le rU^m_j$이고
$$
\begin{aligned}
&(I + \theta qA)U^{m+1} \le BU^m, \\
&B = (1 + kr)I - (1 - \theta)qA
\end{aligned}
$$
이다. $2(1 - \theta)q \le 1$이므로 $B$의 모든 성분은 $0$ 이상이다.

벡터 $W^0, W^1, \dots$가 $U^0 \le W^0$이고 모든 $m$에서 $(I + \theta qA)W^{m+1} \ge BW^m$이라 하자. $U^m \le W^m$이면 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 (3)의 (i)에 의해 $(I + \theta qA)U^{m+1} \le BU^m \le BW^m \le (I + \theta qA)W^{m+1}$이고, 차분법 항목의 (1)에 의해 $(I + \theta qA)^{-1}$의 성분은 모두 $0$ 이상이므로 $U^{m+1} \le W^{m+1}$이다. 귀납으로 모든 $m$에서 $U^m \le W^m$이다. 이제 이런 $W^m$을 만든다.

**끝값이 $0$.** $W^m_j = K\rho(\lambda)^m\exp(-\lambda x_j)$로 둔다. 모든 정수 $j$에서 이 식으로 정한 값은 (1)의 식을 만족한다. 행렬 $A$는 $W_0$과 $W_J$의 자리에 $0$을 넣어 셈하므로, 이 값들이 양수인 만큼 $AW^m$의 성분은 $-\delta W^m$의 성분 이상이다. 따라서 $(I + \theta qA)W^{m+1}$은 (1)의 왼쪽 이상, $BW^m$은 (1)의 오른쪽 이하이고 부등식이 성립한다.

**거울 끝.** $W^m_j = K\rho(\lambda)^mE_j$, $E_j = \exp(-\lambda x_j) + \exp(-\lambda(2\ell - x_j))$로 둔다. 모든 정수 $j$에서 (1)의 식을 만족한다. $E_{J+1} = E_{J-1}$이므로 $j = J$에서는 $A$의 거울 약속과 맞는다. $j = 0$에서 $A$는 $E_{-1}$ 대신 $E_1$을 쓰는데
$$
\begin{aligned}
&E_{-1} - E_1 \\
&\ = 2\sinh(\lambda h)\bigl( 1 - e^{-2\lambda\ell} \bigr) \ge 0
\end{aligned}
$$
이므로 역시 $AW^m$의 성분은 $-\delta W^m$의 성분 이상이고, 앞의 경우처럼 부등식이 성립한다. $0 \le x_j \le \ell$이면 $2\ell - x_j \ge x_j$이므로 $E_j \le 2\exp(-\lambda x_j)$이다.

어느 경우든 $U^0 \le W^0$이므로 첫 주장이 나온다. $U^m_j \ge a$이면 $a \le MK\exp(-\lambda(x_j - c(\lambda)t_m))$이고, 로그를 잡으면 둘째 주장이다.

(ii) $c_{h,k}$는 하한이므로 $c(\lambda) < c$인 쓸 수 있는 $\lambda$가 있다. $K = e^{\lambda R}$로 두면 $x_j \le R$일 때 $U^0_j \le 1 \le Ke^{-\lambda x_j}$이고 $x_j > R$일 때 $U^0_j = 0$이므로 (i)을 쓸 수 있다. $x_j \ge ct_m$을 넣으면 된다.

**(3).** $\varepsilon = k + h^2$이라 하고
$$
G(\lambda) = \frac{1}{k}\ln\rho(\lambda) = \lambda c(\lambda)
$$
로 둔다. $G$는 $\lambda = 0$에서도 같은 식으로 정하여 $G(0) = \frac{1}{k}\ln(1 + kr) > 0$이다. 아래에서 $C_1, C_2, \dots$는 $r$만으로 정해지는 양수이고, $\varepsilon$은 그때그때 $r$만으로 정해지는 수보다 작다고 한다.

**가까운 곳의 전개.** $0 \le \lambda \le 3\sqrt{r}$이라 하자. [[taylor-theorem|테일러 정리]]를 $\cosh$에 쓰면
$$
\Bigl| s_h(\lambda) - \lambda^2 - \frac{h^2\lambda^4}{12} \Bigr| \le C_1h^4
$$
이다. 특히 $s_h(\lambda)$는 유계이고 $|s_h(\lambda) - \lambda^2| \le C_2h^2$이며, $\varepsilon$이 작으면 이 $\lambda$들은 모두 쓸 수 있다. $X = k(r + (1 - \theta)s_h(\lambda))$, $Y = \theta ks_h(\lambda)$는 $C_3k$ 이하이다. 테일러 정리에 의해 $0 \le X, Y \le \frac{1}{2}$이면 $\ln(1 + X) - X + \frac{X^2}{2}$과 $-\ln(1 - Y) - Y - \frac{Y^2}{2}$의 절댓값은 각각 $X^3$과 $3Y^3$ 이하이다. 두 식을 더하여 $k$로 나누고 $s_h(\lambda)$를 바꾸면
$$
\begin{aligned}
&|G(\lambda) - \lambda^2 - r - P(\lambda)| \le C_4\varepsilon^2, \\
&P(\lambda) = \frac{h^2\lambda^4}{12} \\
&\ + \frac{k}{2}\bigl( \theta^2\lambda^4 - ((1 - \theta)\lambda^2 + r)^2 \bigr)
\end{aligned}
$$
이다. $k \cdot h^2$, $k^2$, $h^4$이 모두 $\varepsilon^2$ 이하라는 것을 썼다. $P$는 $\lambda$의 다항식이고 계수의 절댓값이 $C_5\varepsilon$ 이하이다. $\lambda = \sqrt{r}$이면 괄호는 $r^2(\theta^2 - (2 - \theta)^2) = -4(1 - \theta)r^2$이므로
$$
\begin{aligned}
\eta &= \frac{P(\sqrt{r})}{\sqrt{r}} \\
&= r\sqrt{r}\Bigl( \frac{h^2}{12} - 2(1 - \theta)k \Bigr)
\end{aligned}
$$
이다. 증명할 것은 $|c_{h,k} - 2\sqrt{r} - \eta| \le C\varepsilon^2$이다. $|\eta| \le C_6\varepsilon$이다.

**위에서.** $c_{h,k} \le c(\sqrt{r}) \le 2\sqrt{r} + \eta + \frac{C_4}{\sqrt{r}}\varepsilon^2$이다.

**아래에서, $\frac{\sqrt{r}}{2} \le \lambda \le 3\sqrt{r}$.** $y = \lambda - \sqrt{r}$로 쓰면 $\frac{\lambda^2 + r}{\lambda} = 2\sqrt{r} + \frac{y^2}{\lambda} \ge 2\sqrt{r} + \frac{y^2}{3\sqrt{r}}$이다. 이 구간에서 $\frac{P(\lambda)}{\lambda}$의 도함수의 절댓값은 $C_7\varepsilon$ 이하이므로 $\frac{P(\lambda)}{\lambda} \ge \eta - C_7\varepsilon|y|$이다. 따라서
$$
\begin{aligned}
c(\lambda) &\ge 2\sqrt{r} + \eta + \frac{y^2}{3\sqrt{r}} \\
&\quad - C_7\varepsilon|y| - C_8\varepsilon^2 \\
&\ge 2\sqrt{r} + \eta \\
&\quad - \Bigl( \frac{3\sqrt{r}\,C_7^2}{4} + C_8 \Bigr)\varepsilon^2
\end{aligned}
$$
이다. 마지막은 $|y|$에 대한 이차식의 최솟값이다.

**아래에서, $0 < \lambda < \frac{\sqrt{r}}{2}$.** $\varepsilon$이 작으면 $G(\lambda) \ge \lambda^2 + \frac{7r}{8}$이다. $\lambda + \frac{7r}{8\lambda}$는 $0 < \lambda < \sqrt{7r/8}$에서 감소하므로 $c(\lambda) \ge \frac{\sqrt{r}}{2} + \frac{7\sqrt{r}}{4} = \frac{9}{4}\sqrt{r}$이다.

**아래에서, $\lambda > 3\sqrt{r}$이고 쓸 수 있는 $\lambda$.** $s_h$는 $\lambda > 0$에서 순증가하므로 $0$부터 $\lambda$까지의 수는 모두 $\theta ks_h < 1$을 만족한다. 거기서 $G'' \ge 0$임을 보이자. $\kappa = \cosh(\lambda h)$, $\beta = 2(1 - \theta)q$, $\beta' = 2\theta q$, $p = 1 + kr - \beta$로 쓰면
$$
\begin{aligned}
kG(\lambda) &= \ln(p + \beta\kappa) \\
&\quad - \ln(1 + \beta' - \beta'\kappa)
\end{aligned}
$$
이고, $(\sinh)^2 = (\cosh)^2 - 1$을 쓰면 두 항의 이계도함수는 각각
$$
\begin{aligned}
&\frac{h^2\beta(p\kappa + \beta)}{(p + \beta\kappa)^2}, \\
&\frac{h^2\beta'\bigl( (1 + \beta')\kappa - \beta' \bigr)}{(1 + \beta' - \beta'\kappa)^2}
\end{aligned}
$$
이다. $\beta \le 1$이므로 $p > 0$이고 $\kappa \ge 1$이므로 둘 다 $0$ 이상이다. $\lambda G'(\lambda) - G(\lambda) + G(0)$은 $\lambda = 0$에서 $0$이고 도함수가 $\lambda G''(\lambda) \ge 0$이므로 $0$ 이상이다. 이것은 $\frac{G(\lambda) - G(0)}{\lambda}$의 도함수에 $\lambda^2$을 곱한 것이다. 따라서 이 몫은 단조증가이고, $\lambda > 3\sqrt{r}$이면 전개에서
$$
\begin{aligned}
c(\lambda) &\ge \frac{G(\lambda) - G(0)}{\lambda} \\
&\ge \frac{G(3\sqrt{r}) - G(0)}{3\sqrt{r}} \\
&\ge \frac{9r - C_9\varepsilon}{3\sqrt{r}}
\end{aligned}
$$
이다. $\varepsilon$이 작으면 이것은 $\frac{9}{4}\sqrt{r}$ 이상이다.

**모으기.** $\varepsilon$이 작으면 $2\sqrt{r} + \eta \le \frac{9}{4}\sqrt{r}$이므로 세 범위 모두에서 $c(\lambda) \ge 2\sqrt{r} + \eta - C\varepsilon^2$이고, 하한도 그러하다. 위의 부등식과 합치면 끝난다. $|\eta| \le C_6\varepsilon$이므로 $\varepsilon \to 0$이면 $c_{h,k} \to 2\sqrt{r}$이다.
:::

## 예시와 반례

:::example[손으로 구하는 빠르기]
$r = 1$, $\theta = 1$, $h = 1$, $k = \frac{1}{2}$이라 합시다. $ks_h(\lambda) = \cosh\lambda - 1$이므로
$$
c_{h,k}(\lambda) = \frac{2}{\lambda}\ln\frac{3/2}{2 - \cosh\lambda}
$$
입니다. $\lambda = \ln 2$이면 $\cosh\lambda = \frac{1}{2}(2 + \frac{1}{2}) = \frac{5}{4}$이므로 로그의 인자는 $2$이고 $c_{h,k}(\ln 2) = 2$입니다.

이것이 가장 작은 값입니다. $G(\lambda) = \lambda c_{h,k}(\lambda)$의 $\ln 2$에서의 미분계수는 $\frac{2\sinh\lambda}{2 - \cosh\lambda} = \frac{2 \cdot 3/4}{3/4} = 2$이고, 증명에서 본 대로 $G'' \ge 0$이므로 $G(\lambda) \ge G(\ln 2) + 2(\lambda - \ln 2) = 2\lambda$입니다. 따라서 $c_{h,k} = 2$입니다.

간격이 이렇게 큰데도 원래 방정식의 $2\sqrt{r} = 2$와 같은 것은 우연입니다. $h = 1$, $\theta = 1$ 그대로 $k = 0.1$로 줄이면 $c_{h,k} = 2.0602$입니다.
:::

:::example[식과 계산을 견주기]
$f(s) = s(1 - s)$, $r = 1$, $h = 0.5$, $k = 0.1$이라 합시다. $\ell = 300$, 거울 끝이고 처음 값은 $x \le 2$에서 $1$, 나머지에서 $0$입니다. 값이 $\frac{1}{2}$인 자리가 시각 $50$과 $100$ 사이에 간 거리를 $50$으로 나눈 것이 "잰 빠르기"입니다. "첫 오차까지"는 $2 + \frac{h^2}{12} - 2(1 - \theta)k$입니다.

| $\theta$ | 첫 오차까지 | $c_{h,k}$ | 잰 빠르기 |
|---|---|---|---|
| $0$ | $1.8208$ | $1.8373$ | $1.8188$ |
| $\frac{1}{2}$ | $1.9208$ | $1.9295$ | $1.9090$ |
| $1$ | $2.0208$ | $2.0142$ | $1.9920$ |

세 방법의 차이는 식이 말하는 대로입니다. 확산과 반응을 모두 양함수로 풀면 시각의 간격이 $0.1$일 뿐인데 퍼짐이 $8$퍼센트쯤 느립니다.
:::

:::remark[계산에서 빠르기를 잴 때]
위의 표에서 잰 빠르기는 모두 $c_{h,k}$보다 $0.02$쯤 작습니다. 아직 마지막 빠르기에 이르지 못했기 때문으로 보입니다. 원래 방정식에서 $f(s) = s(1 - s)$이고 처음 값이 어떤 자리부터 $0$이면 값이 $\frac{1}{2}$인 자리가 $2t$보다 $\frac{3}{2}\ln t$ 정도 뒤처진다는 것이 알려져 있습니다. 이 사이트에서는 증명하지 않습니다. 뒤처짐이 $\beta\ln t$ 꼴이면 시각 $T$와 $2T$ 사이에서 잰 빠르기는 $\frac{\beta\ln 2}{T}$만큼 작습니다. $\beta = \frac{3}{2}$, $T = 50$이면 $0.0208$이고, 표의 잰 빠르기에 이것을 더하면 차례로 $1.8396$, $1.9298$, $2.0128$입니다. $c_{h,k}$와 $0.003$ 안에서 맞습니다.

그러니 잰 빠르기를 $2\sqrt{r}$과 견줄 때에는 $h$와 $k$에서 오는 차이와 재는 시각에서 오는 차이를 나누어 보아야 합니다.
:::

:::counterexample[위에서 막는 것이지 퍼진다는 말은 아니다]
$f(s) = s(1 - s)(s - 0.4)$라 합시다. $0 \le s \le 1$에서 $(1 - s)(s - 0.4) \le 0.3^2$이므로 $r = 0.09$로 둘 수 있고, 간격이 작으면 (2)와 (3)은 빠르기가 $2\sqrt{0.09} = 0.6$ 정도를 넘지 않는다고 말합니다. 그러나 [[propagation-failure-on-a-lattice|격자가 너무 성기면 진행파가 멈춘다]]의 (4)의 진행파는 빠르기가 $0.14$ 정도입니다. 격자가 성기면 차이가 더 뚜렷합니다. $c_{h,k}(\lambda)$는 늘 양수이지만, $h \ge 5$이고 $k$가 그 항목의 (3)의 조건을 만족하면 $0.2$ 이하이던 이웃 칸들의 값은 $0.2$를 넘지 못합니다.

KPP형이면 값이 실제로 $c_{h,k}$에 가까운 빠르기로 퍼지는 것이 계산에서 보이지만, 이 사이트에서는 증명하지 않습니다.
:::

## 확인 질문

:::check[$\theta = 0$일 때 $c_{h,k}$의 첫 오차가 사라지게 $k$를 고르면 얼마입니까? 그 $k$는 $\frac{2k}{h^2} \le 1$을 만족합니까?]
$\frac{h^2}{12} = 2k$이므로 $k = \frac{h^2}{24}$이고, $\frac{2k}{h^2} = \frac{1}{12}$이므로 만족합니다. $r = 1$, $h = 0.5$이면 이때 $c_{h,k} = 1.9996$입니다.
:::

:::check[처음 값이 $x$가 클 때 $\exp(-\lambda x)$처럼 줄어들고 $\lambda$가 아주 작으면, (2)의 (i)이 허락하는 빠르기는 $2\sqrt{r}$에 가깝습니까?]
아닙니다. $\lambda$가 작으면 $c_{h,k}(\lambda) \ge \frac{\ln(1 + kr)}{\lambda k}$이므로 (2)의 (i)이 주는 빠르기는 아주 큽니다. $c_{h,k}$에 가까운 빠르기를 얻으려면 처음 값이 충분히 빨리 줄어들어야 하고, 어떤 자리부터 $0$이면 (ii)를 쓸 수 있습니다.
:::
