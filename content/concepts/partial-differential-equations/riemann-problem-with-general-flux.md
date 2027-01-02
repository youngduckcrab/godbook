---
title: 볼록이 아닌 유량의 리만 문제
title_en: The Riemann Problem for a General Flux
aliases: [오셔의 공식, 버클리–레버럿 방정식, 복합파, Osher's formula, Buckley-Leverett equation, nonconvex flux, compound wave]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35L67", "76S05"]
level: grad
summary: 유량함수가 볼록하지도 오목하지도 않을 때 한 점에서 뛰는 초깃값의 엔트로피 해를 구한다. 원점에서 잰 빠르기마다 유량함수에서 일차식을 뺀 것의 최소점이나 최대점이 해의 값이다. 그래프에 팽팽하게 당긴 실에서 닿은 곳은 희박파, 떨어진 곳은 충격파가 된다. 버클리–레버럿 방정식과 세제곱 유량함수를 푼다.
requires: [integrable-functions-continuous-in-time, entropy-solution, l1-contraction-for-entropy-solutions, riemann-problem-with-convex-flux, front-tracking, extreme-value-theorem, interior-extremum, derivative-and-monotonicity, monotone-implies-integrable, darboux-sums, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, leibniz-integral-rule, convex-function, slope-inequalities-for-convex-functions, rationals-are-countable, rationals-are-dense]
proof: full
sources:
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Nonconvex_scalar.ipynb 칸 2, 12–20, 23–27"
    checked: original
    note: "출처는 x/t 마다 최소나 최대를 잡는 오셔의 공식을 적고 버클리–레버럿 방정식과 사인 유량함수의 해와 볼록 껍질을 그린다. 이 항목의 두 공식은 같은 것이고, 증명과 (3)–(6)의 식은 이 사이트에서 썼다. 출처의 버클리–레버럿 예는 이 항목의 μ 가 1/2 인 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$E_\infty$와 거의 같다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이고, 국소 립시츠와 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이며, 리만 문제는 [[riemann-problem-with-convex-flux|볼록 유량의 리만 문제]]의 것이다. $F : \mathbb{R} \to \mathbb{R}$는 국소 립시츠이고 $a \ne b$는 실수이며, $J$는 $a$와 $b$를 끝점으로 하는 닫힌구간이고 $\Lambda$는 $J$에서의 $F$의 립시츠 상수이다. $x < 0$이면 $f(x) = a$, $x \ge 0$이면 $f(x) = b$이다.

**빠르기마다의 값.** 실수 $\xi$에 대하여 $a < b$이면
$$
\mathsf{m}(\xi) = \min_{k \in J} \bigl(F(k) - \xi k\bigr)
$$
로 두고 이 최솟값을 주는 $k \in J$ 가운데 가장 작은 것을 $\Upsilon(\xi)$라 한다. $a > b$이면
$$
\mathsf{m}(\xi) = \max_{k \in J} \bigl(F(k) - \xi k\bigr)
$$
로 두고 이 최댓값을 주는 $k \in J$ 가운데 가장 작은 것을 $\Upsilon(\xi)$라 한다. $F$가 연속이므로 [[extreme-value-theorem|최대·최소 정리]]에 의해 이런 $k$가 있고, 그 집합은 닫힌집합이므로 가장 작은 것과 가장 큰 것이 있다. 이 $k$들을 $\xi$의 **최적점**이라 부르기로 한다.

다음이 성립한다.

1. (값의 단조)
   - (i) $\xi_1 < \xi_2$이고 $k_1$, $k_2$가 차례로 그 최적점이면, $a < b$일 때 $k_1 \le k_2$이고 $a > b$일 때 $k_1 \ge k_2$이다. 특히 $\Upsilon$은 $a < b$이면 단조증가, $a > b$이면 단조감소이다.
   - (ii) $\xi < -\Lambda$이면 $a$가, $\xi > \Lambda$이면 $b$가 하나뿐인 최적점이다.
   - (iii) 최적점이 둘 이상인 $\xi$ 전체의 집합은 가산이고, $\Upsilon$은 그 밖의 모든 $\xi$에서 연속이다.
   - (iv) $\xi_1 < \xi_2$이면 $\mathsf{m}(\xi_2) - \mathsf{m}(\xi_1) = -\int_{\xi_1}^{\xi_2} \Upsilon$이다.
2. (**오셔의 공식**) $u(x, 0) = f(x)$이고 $t > 0$에서 $u(x, t) = \Upsilon(x/t)$인 함수 $u$는 초깃값이 $f$인 $E_\infty$ 위의 $F$의 엔트로피 해이다. 초깃값이 $f$와 거의 같은 $E_\infty$ 위의 $F$의 엔트로피 해는 모두 $u$와 거의 같다.
3. (**볼록 껍질로 읽기**) $a < b$이면 $k \in J$에서 $F_*(k) = \max_{\xi \in \mathbb{R}} (\mathsf{m}(\xi) + \xi k)$로, $a > b$이면 $F_*(k) = \min_{\xi \in \mathbb{R}} (\mathsf{m}(\xi) + \xi k)$로 둔다.
   - (i) $a < b$이면 $F_*$는 $J$에서 $F$ 이하인 [[convex-function|볼록함수]] 가운데 가장 큰 것이고, $a > b$이면 $F$ 이상인 오목함수 가운데 가장 작은 것이다.
   - (ii) (희박파) $k$가 $\xi$의 최적점이면 $F_*(k) = F(k)$이다. $k$가 $J$의 끝점이 아니고 $F$가 $k$에서 미분가능하면 $F'(k) = \xi$이기도 하다.
   - (iii) (충격파) $\xi$의 최적점이 둘 이상이고 가장 작은 것이 $p$, 가장 큰 것이 $q$이면
     $$
     \xi = \frac{F(q) - F(p)}{q - p}
     $$
     이고, $[p, q]$에서 $F_*$의 그래프는 두 점 $(p, F(p))$, $(q, F(q))$를 잇는 선분이다. $\eta$가 $\xi$의 왼쪽에서 $\xi$로 갈 때 $\Upsilon(\eta)$는 $a < b$이면 $p$로, $a > b$이면 $q$로 가고, 오른쪽에서 갈 때에는 그 반대이다.
4. (**버클리–레버럿 방정식**) $\mu > 0$이고
   $$
   F(s) = \frac{s^2}{s^2 + \mu(1 - s)^2}
   $$
   이며 $a = 1$, $b = 0$이라 하자.
   $$
   \begin{gathered}
   q^* = \sqrt{\frac{\mu}{1 + \mu}}, \\
   s^* = \frac{1}{2}\Bigl(1 + \sqrt{1 + \tfrac{1}{\mu}}\Bigr)
   \end{gathered}
   $$
   로 두면 $s^* = F'(q^*) = F(q^*)/q^*$이고, $F'$은 $[q^*, 1]$에서 순감소하여 $s^*$에서 $0$까지 간다. $\xi \le 0$이면 $\Upsilon(\xi) = 1$, $0 < \xi < s^*$이면 $\Upsilon(\xi)$는 $(q^*, 1)$에서 $F'(k) = \xi$인 하나뿐인 $k$, $\xi \ge s^*$이면 $\Upsilon(\xi) = 0$이다. 곧 희박파의 오른쪽 끝에 $q^*$에서 $0$으로 뛰는 빠르기 $s^*$의 충격파가 붙어 간다. $\mu = \frac{1}{2}$이면 $q^* = \frac{1}{\sqrt{3}} \approx 0.57735$이고 $s^* = \frac{1 + \sqrt{3}}{2} \approx 1.36603$이다.
5. (세제곱 유량함수) $F(s) = s^3$이고 $a = 1$, $b = -1$이면
   $$
   \Upsilon(\xi) = \begin{cases} 1 & (\xi < \tfrac{3}{4}) \\ -\sqrt{\xi/3} & (\tfrac{3}{4} \le \xi < 3) \\ -1 & (\xi \ge 3) \end{cases}
   $$
   이다. 곧 $1$에서 $-\frac{1}{2}$로 뛰는 빠르기 $\frac{3}{4}$의 충격파의 오른쪽에 희박파가 붙는다.
6. (원점의 자리를 지나는 양) $F(\Upsilon(0))$은 $a < b$이면 $\min_J F$, $a > b$이면 $\max_J F$이다. $t > 0$이고 $X \ge \Lambda t$이면
   $$
   \begin{aligned}
   &\int_0^X u(x, t)\,dx = Xb \\
   &\quad - t\bigl(F(b) - F(\Upsilon(0))\bigr), \\
   &\int_{-X}^0 u(x, t)\,dx = Xa \\
   &\quad - t\bigl(F(\Upsilon(0)) - F(a)\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
$E_\infty$ and the phrase "almost equal" are those of the item on bounded functions continuous in time, locally Lipschitz functions and entropy solutions are those of the item on entropy pairs and entropy solutions, and the Riemann problem is that of the item on the Riemann problem for a convex flux. $F : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz, $a \ne b$ are real, $J$ is the closed interval with endpoints $a$ and $b$, and $\Lambda$ is a Lipschitz constant of $F$ on $J$. Let $f(x) = a$ for $x < 0$ and $f(x) = b$ for $x \ge 0$.

**The value at each speed.** For real $\xi$, if $a < b$ put
$$
\mathsf{m}(\xi) = \min_{k \in J} \bigl(F(k) - \xi k\bigr)
$$
and let $\Upsilon(\xi)$ be the smallest $k \in J$ giving this minimum. If $a > b$ put
$$
\mathsf{m}(\xi) = \max_{k \in J} \bigl(F(k) - \xi k\bigr)
$$
and let $\Upsilon(\xi)$ be the smallest $k \in J$ giving this maximum. Since $F$ is continuous, such $k$ exist by the extreme value theorem, and they form a closed set, so there are a smallest and a largest one. We call these $k$ the **optimal points** of $\xi$.

The following hold.

1. (Monotonicity of the values)
   - (i) If $\xi_1 < \xi_2$ and $k_1$, $k_2$ are optimal points of $\xi_1$, $\xi_2$ respectively, then $k_1 \le k_2$ when $a < b$ and $k_1 \ge k_2$ when $a > b$. In particular $\Upsilon$ is increasing if $a < b$ and decreasing if $a > b$.
   - (ii) If $\xi < -\Lambda$ the only optimal point is $a$, and if $\xi > \Lambda$ it is $b$.
   - (iii) The set of all $\xi$ with two or more optimal points is countable, and $\Upsilon$ is continuous at every other $\xi$.
   - (iv) If $\xi_1 < \xi_2$, then $\mathsf{m}(\xi_2) - \mathsf{m}(\xi_1) = -\int_{\xi_1}^{\xi_2} \Upsilon$.
2. (**Osher's formula**) The function $u$ with $u(x, 0) = f(x)$ and $u(x, t) = \Upsilon(x/t)$ for $t > 0$ is an entropy solution of $F$ on $E_\infty$ with initial value $f$. Every entropy solution of $F$ on $E_\infty$ whose initial value is almost equal to $f$ is almost equal to $u$.
3. (**Reading by the convex hull**) For $k \in J$ put $F_*(k) = \max_{\xi \in \mathbb{R}} (\mathsf{m}(\xi) + \xi k)$ if $a < b$, and $F_*(k) = \min_{\xi \in \mathbb{R}} (\mathsf{m}(\xi) + \xi k)$ if $a > b$.
   - (i) If $a < b$, then $F_*$ is the largest convex function on $J$ that is at most $F$; if $a > b$, it is the smallest concave function on $J$ that is at least $F$.
   - (ii) (Rarefaction) If $k$ is an optimal point of $\xi$, then $F_*(k) = F(k)$. If moreover $k$ is not an endpoint of $J$ and $F$ is differentiable at $k$, then $F'(k) = \xi$.
   - (iii) (Shock) If $\xi$ has two or more optimal points, the smallest being $p$ and the largest $q$, then
     $$
     \xi = \frac{F(q) - F(p)}{q - p}
     $$
     and on $[p, q]$ the graph of $F_*$ is the segment joining the two points $(p, F(p))$, $(q, F(q))$. As $\eta$ tends to $\xi$ from the left, $\Upsilon(\eta)$ tends to $p$ if $a < b$ and to $q$ if $a > b$; from the right it is the other way round.
4. (**The Buckley–Leverett equation**) Let $\mu > 0$,
   $$
   F(s) = \frac{s^2}{s^2 + \mu(1 - s)^2},
   $$
   $a = 1$ and $b = 0$. Put
   $$
   \begin{gathered}
   q^* = \sqrt{\frac{\mu}{1 + \mu}}, \\
   s^* = \frac{1}{2}\Bigl(1 + \sqrt{1 + \tfrac{1}{\mu}}\Bigr).
   \end{gathered}
   $$
   Then $s^* = F'(q^*) = F(q^*)/q^*$, and $F'$ is strictly decreasing on $[q^*, 1]$, going from $s^*$ to $0$. We have $\Upsilon(\xi) = 1$ for $\xi \le 0$; for $0 < \xi < s^*$, $\Upsilon(\xi)$ is the only $k$ in $(q^*, 1)$ with $F'(k) = \xi$; and $\Upsilon(\xi) = 0$ for $\xi \ge s^*$. That is, a shock of speed $s^*$ that jumps from $q^*$ to $0$ is attached to the right end of a rarefaction. For $\mu = \frac{1}{2}$ we have $q^* = \frac{1}{\sqrt{3}} \approx 0.57735$ and $s^* = \frac{1 + \sqrt{3}}{2} \approx 1.36603$.
5. (Cubic flux) If $F(s) = s^3$, $a = 1$ and $b = -1$, then
   $$
   \Upsilon(\xi) = \begin{cases} 1 & (\xi < \tfrac{3}{4}) \\ -\sqrt{\xi/3} & (\tfrac{3}{4} \le \xi < 3) \\ -1 & (\xi \ge 3). \end{cases}
   $$
   That is, a rarefaction is attached to the right of a shock of speed $\frac{3}{4}$ jumping from $1$ to $-\frac{1}{2}$.
6. (The amount passing the origin) $F(\Upsilon(0))$ is $\min_J F$ if $a < b$ and $\max_J F$ if $a > b$. If $t > 0$ and $X \ge \Lambda t$, then
   $$
   \begin{aligned}
   &\int_0^X u(x, t)\,dx = Xb \\
   &\quad - t\bigl(F(b) - F(\Upsilon(0))\bigr), \\
   &\int_{-X}^0 u(x, t)\,dx = Xa \\
   &\quad - t\bigl(F(\Upsilon(0)) - F(a)\bigr).
   \end{aligned}
   $$
:::

## 직관

$J$에서 $F'' > 0$이면 계단은 통째로 충격파가 되거나 통째로 희박파가 됩니다. $F$가 도중에 굽는 방향을 바꾸면 둘이 섞입니다. 어디까지가 희박파이고 어디서 뛰는지를 그림으로 정할 수 있습니다. $a < b$이면 두 점 $(a, F(a))$와 $(b, F(b))$ 사이에서 그래프의 아래쪽에 실을 대고 팽팽하게 당깁니다. 실이 그래프에 닿아 있는 부분의 값들은 저마다의 빠르기로 퍼지고, 실이 그래프에서 떨어져 곧게 걸친 부분은 충격파 하나로 건너뜁니다. $a > b$이면 실을 위쪽에 댑니다.

공식은 같은 말을 빠르기 쪽에서 합니다. 기울기가 $\xi$인 직선을 아래에서 밀어 올려 그래프에 처음 닿는 점을 찾으면 그 점이 $F(k) - \xi k$의 최소점입니다. 그 값이 빠르기 $\xi$로 가는 관찰자가 보는 값입니다. 직선이 두 점에 함께 닿으면 그 빠르기에서 값이 한 점에서 다른 점으로 뜁니다.

:::figure{name="riemann-problem-with-general-flux" alt="위 그림은 세제곱 함수의 그래프에서 점 a = 1로부터 −1/2까지 그은 접선과, 거기서 b = −1까지 그래프를 따라가는 굵은 선이다. 아래 그림은 x/t가 0.75일 때 1에서 −1/2로 뛰고 3까지 천천히 −1로 내려가는 해이다."}
$F(s) = s^3$일 때의 실과 해입니다. ●는 $a$, ■는 $b$입니다. 처음 값은 (5)의 $a = 1$, $b = -1$입니다. 실이 곧게 걸친 부분이 아래 그림의 충격파가 되고 그 기울기가 빠르기입니다. 그래프에 붙은 굵은 부분은 희박파가 됩니다. $b$를 $-\frac{1}{2}$까지 올리면 희박파가 없어지고, $a$와 $b$를 맞바꾸면 실이 아래쪽으로 갑니다.
:::

## 증명

:::idea
(1)은 두 최소점의 부등식을 더하면 나온다. (2)에서는 $x = \xi t$로 바꾸어 엔트로피 부등식의 왼쪽을 $\xi$ 하나의 적분으로 줄인다. 피적분함수는 $\mathsf{m}(\xi) - F(k) + \xi k$와 시험함수의 곱의 도함수가 되고, 남는 것은 $u$가 $k$를 지나는 곳에서의 값 하나이다. 그 부호는 최솟값의 정의가 정한다.
:::

:::hint
$\psi(\xi, t) = \varphi(\xi t, t)$로 두고 $\partial_2\varphi$와 $\partial_1\varphi$를 $\psi$의 편도함수로 적어 보라.
:::

:::proof
$H_\xi(k) = F(k) - \xi k$로 쓴다. "엔트로피"는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 번호이고 "시각"은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 번호이다.

**$a > b$를 $a < b$로 옮기기.** $a > b$라 하자. 유량함수를 $-F$로, 왼쪽 값을 $b$로, 오른쪽 값을 $a$로 바꾼 문제의 $\mathsf{m}$, $\Upsilon$을 $\widetilde{\mathsf{m}}$, $\widetilde{\Upsilon}$이라 하자. $-F(k) - \xi k = -H_{-\xi}(k)$이므로 그 문제에서 $\xi$의 최소점은 본래 문제에서 $-\xi$의 최대점과 같다. 따라서
$$
\begin{aligned}
\widetilde{\Upsilon}(\xi) &= \Upsilon(-\xi), \\
\widetilde{\mathsf{m}}(\xi) &= -\mathsf{m}(-\xi)
\end{aligned}
$$
이다. 이것을 **뒤집기의 식**이라 하자. $F$의 $J$에서의 립시츠 상수는 $-F$의 것이기도 하다.

**(1).** 먼저 $a < b$라 하자. (i) $H_{\xi_1}(k_1) \le H_{\xi_1}(k_2)$와 $H_{\xi_2}(k_2) \le H_{\xi_2}(k_1)$을 더해 정리하면 $(\xi_2 - \xi_1)(k_1 - k_2) \le 0$이므로 $k_1 \le k_2$이다.

(ii) $\xi < -\Lambda$이고 $k < k'$이 $J$의 점이면 $H_\xi(k') - H_\xi(k) \ge (-\Lambda - \xi)(k' - k) > 0$이므로 최소점은 $a$ 하나이다. $\xi > \Lambda$이면 $H_\xi$가 순감소하므로 $b$ 하나이다.

(iii) 최적점이 둘 이상인 $\xi$마다 가장 작은 최적점과 가장 큰 최적점을 끝점으로 하는 열린구간 $I_\xi$를 둔다. (i)에 의해 서로 다른 $\xi$의 $I_\xi$는 서로소이다. [[rationals-are-dense|유리수의 조밀성]]에 의해 $I_\xi$에는 유리수가 있으므로, [[rationals-are-countable|유리수의 열거]]에서 가장 먼저 나오는 것을 $\xi$에 짝지으면 이런 $\xi$의 집합과 $\mathbb{Q}$의 부분집합 사이의 일대일 대응을 얻는다. 가산집합의 부분집합은 가산이다(같은 항목의 (3)).

$\xi$의 최적점이 $k_0$ 하나라 하자. 단조함수 $\Upsilon$은 $\xi$에서 왼쪽 극한 $k^-$를 갖는다. $\eta < \xi$이고 $k \in J$이면 $H_\eta(\Upsilon(\eta)) \le H_\eta(k)$이고, $\eta \to \xi$로 보내면 $F$의 연속에 의해 $H_\xi(k^-) \le H_\xi(k)$이다. 곧 $k^-$는 $\xi$의 최적점이므로 $k_0$이다. 오른쪽 극한도 같다. 따라서 $\Upsilon$은 $\xi$에서 연속이다.

(iv) $\eta < \eta'$이라 하자. $\mathsf{m}(\eta') \le H_{\eta'}(\Upsilon(\eta)) = \mathsf{m}(\eta) - (\eta' - \eta)\Upsilon(\eta)$이고, $\eta$와 $\eta'$을 바꾸면 $\mathsf{m}(\eta) \le \mathsf{m}(\eta') + (\eta' - \eta)\Upsilon(\eta')$이다. 그러므로
$$
\begin{aligned}
&-(\eta' - \eta)\Upsilon(\eta') \\
&\quad \le \mathsf{m}(\eta') - \mathsf{m}(\eta) \\
&\quad \le -(\eta' - \eta)\Upsilon(\eta)
\end{aligned}
$$
이다. $[\xi_1, \xi_2]$의 분할마다 작은 구간에서 이것을 더하면, $\mathsf{m}(\xi_1) - \mathsf{m}(\xi_2)$는 단조증가함수 $\Upsilon$의 [[darboux-sums|하합]] 이상이고 상합 이하이다. [[monotone-implies-integrable|단조함수는 적분가능]]하므로 그 값은 $\int_{\xi_1}^{\xi_2} \Upsilon$이다.

$a > b$이면 뒤집기의 식에 의해 네 가지가 모두 옮겨진다. (iv)는 $\mathsf{m}(\xi_2) - \mathsf{m}(\xi_1) = \widetilde{\mathsf{m}}(-\xi_1) - \widetilde{\mathsf{m}}(-\xi_2) = -\int_{-\xi_2}^{-\xi_1} \widetilde{\Upsilon} = -\int_{\xi_1}^{\xi_2} \Upsilon$이다.

**(2).** $a < b$라 하자. 값은 모두 $J = [a, b]$에 든다.

*부류.* $t_0 > 0$이라 하자. $(x, t_0)$에서의 $u$의 진동은 $\xi = x/t_0$에서의 $\Upsilon$의 오른쪽 극한과 왼쪽 극한의 차 이하이다. $(x, t)$가 가까우면 $x/t$도 가깝기 때문이다. $\Upsilon$은 단조증가이고 값이 $[a, b]$에 들므로 그 차가 $\varepsilon$ 이상인 $\xi$는 $(b - a)/\varepsilon$개 이하이다. 또 (1)의 (ii)에 의해 $|x| > \Lambda t$이면 $u(x, t) = f(x)$이므로 $\int_{\mathbb{R}} |u(x, t) - f(x)|\,dx \le 2\Lambda t(b - a) \to 0$($t \to 0$)이다. 시각 (5)의 (ii)에 의해 $u \in \mathfrak{B}_\infty$이다.

*한 변수로 줄이기.* 엔트로피 (7)에 의해 $k \in [a, b]$에서만 부등식을 보이면 된다. $0 \le \varphi \in C_c^1(G_\infty)$라 하고
$$
\begin{aligned}
A(\xi) &= |\Upsilon(\xi) - k|, \\
B(\xi) &= q_F(\Upsilon(\xi), k)
\end{aligned}
$$
로 둔다. $\psi(\xi, t) = \varphi(\xi t, t)$는 $G_\infty$에서 연속미분가능하고 $t\,\partial_1\varphi = \partial_1\psi$, $t\,\partial_2\varphi = t\,\partial_2\psi - \xi\,\partial_1\psi$이다. 여기서 왼쪽은 $(\xi t, t)$에서의 값이고 오른쪽은 $(\xi, t)$에서의 값이다. $\varphi$의 지지는 $|x| \le R$, $r \le t \le 1/r$인 상자에 드므로($r > 0$) $\psi$는 $|\xi| \le R/r$, $r \le t \le 1/r$ 밖에서 $0$이다. [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2), (3)과 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (7)에 의해, 먼저 $x$로 적분하면서 $t$마다 $x = \xi t$로 바꾸고 그다음 적분의 차례를 바꾸면
$$
\begin{aligned}
&\int_{G_\infty} \bigl(|u - k|\,\partial_2\varphi \\
&\qquad + q_F(u, k)\,\partial_1\varphi\bigr) \\
&= \int_{\mathbb{R}} \int_0^\infty \bigl(A(\xi)\,t\,\partial_2\psi \\
&\qquad + (B(\xi) - \xi A(\xi))\,\partial_1\psi\bigr)\,dt\,d\xi
\end{aligned}
$$
이다. $\Psi(\xi) = \int_0^\infty \psi(\xi, t)\,dt$로 두면 $\Psi \ge 0$이고 어떤 구간 밖에서 $0$이며, [[leibniz-integral-rule|라이프니츠 적분 규칙]]에 의해 연속미분가능하고 $\Psi'(\xi) = \int_0^\infty \partial_1\psi(\xi, t)\,dt$이다. $t$에 대한 부분적분으로 $\int_0^\infty t\,\partial_2\psi\,dt = -\Psi(\xi)$이므로 위의 값은
$$
\begin{aligned}
&\int_{\mathbb{R}} \bigl(-A\Psi \\
&\qquad + (B - \xi A)\Psi'\bigr)\,d\xi
\end{aligned}
$$
이다. 이것을 **줄인 적분**이라 하자.

*곱의 적분.* $D(\xi) = \mathsf{m}(\xi) - F(k) + \xi k$로 둔다. $k \in J$이므로 $\mathsf{m}(\xi) \le H_\xi(k)$, 곧 $D \le 0$이다. (1)의 (iv)에 의해 $D(\xi_2) - D(\xi_1) = -\int_{\xi_1}^{\xi_2} (\Upsilon - k)$이다. $\xi_1 < \xi_2$일 때
$$
\begin{aligned}
&D(\xi_2)\Psi(\xi_2) - D(\xi_1)\Psi(\xi_1) \\
&= \int_{\xi_1}^{\xi_2} \bigl(-(\Upsilon - k)\Psi + D\Psi'\bigr)
\end{aligned}
$$
이다. 이것을 **곱의 식**이라 하자. 확인하려고 $W(\xi) = D(\xi)\Psi(\xi) - \int_{\xi_1}^{\xi} (-(\Upsilon - k)\Psi + D\Psi')$으로 두자. $[\xi_1, \xi_2]$에서 $|\Upsilon - k| \le C$, $|\Psi'| \le C$라 하면 $\eta < \eta'$에서
$$
\begin{aligned}
&W(\eta') - W(\eta) \\
&= \int_\eta^{\eta'} (\Upsilon - k)(\Psi - \Psi(\eta)) \\
&\quad + \int_\eta^{\eta'} (D(\eta') - D)\Psi'
\end{aligned}
$$
이고 두 항은 모두 크기가 $C^2(\eta' - \eta)^2$ 이하이다. 따라서 $W$는 모든 점에서 미분계수가 $0$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 상수이다.

*부호.* $\Upsilon(\xi) \ge k$이면 $A = \Upsilon - k$이고
$$
\begin{aligned}
B - \xi A &= F(\Upsilon) - F(k) \\
&\quad - \xi(\Upsilon - k) = D
\end{aligned}
$$
이다. $\Upsilon(\xi) < k$이면 두 값의 부호가 바뀌어 $A = -(\Upsilon - k)$, $B - \xi A = -D$이다. 곧 줄인 적분의 피적분함수는 $\Upsilon \ge k$인 곳에서 곱의 식의 피적분함수이고 $\Upsilon < k$인 곳에서 그 $-1$배이다. $\Upsilon$은 단조증가이다. $k = a$이면 늘 $\Upsilon \ge k$이므로 줄인 적분은 곱의 식에 의해 $0$이다. $a < k \le b$이면 (1)의 (ii)에 의해 $\xi_k = \sup\{\xi : \Upsilon(\xi) < k\}$는 실수이고 $\xi < \xi_k$에서 $\Upsilon < k$, $\xi > \xi_k$에서 $\Upsilon \ge k$이다. $\Psi$가 먼 곳에서 $0$이므로 곱의 식을 $\xi_k$의 양쪽에 쓰면 줄인 적분은
$$
\begin{aligned}
&-D(\xi_k)\Psi(\xi_k) - D(\xi_k)\Psi(\xi_k) \\
&\quad = -2D(\xi_k)\Psi(\xi_k) \ge 0
\end{aligned}
$$
이다. 이것으로 $a < b$일 때 $u$는 엔트로피 해이다.

*$a > b$일 때.* 뒤집기의 식과 방금 보인 것에 의해, $t > 0$에서 $\widetilde{u}(x, t) = \widetilde{\Upsilon}(x/t) = \Upsilon(-x/t)$이고 $\widetilde{u}(x, 0)$이 $x < 0$에서 $b$, $x \ge 0$에서 $a$인 함수는 $-F$의 엔트로피 해이다. 엔트로피 (6)의 (i)에 의해 $\widetilde{u}(-x, t)$는 $F$의 엔트로피 해이다. 이것은 $u$와 점 $(0, 0)$에서만 다르다. 그 점 하나의 값을 바꾸어도 $\mathfrak{B}_\infty$의 원소이고 거의 같으므로 엔트로피 (9)에 의해 $u$도 엔트로피 해이다.

유일성은 [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (2)이다.

**(3).** $a < b$라 하자. $a > b$인 경우는 뒤집기의 식에서 $F_*$가 $-F_*$로 바뀌므로 따라온다.

먼저 $F_*$의 최댓값이 있다는 것을 본다. $\xi > \Lambda$이면 (1)의 (ii)에 의해 $\mathsf{m}(\xi) + \xi k = F(b) - \xi(b - k)$는 $\xi$에 대하여 단조감소이고, $\xi < -\Lambda$이면 $F(a) + \xi(k - a)$는 단조증가이다. $\mathsf{m}$은 (1)의 (iv)에 의해 연속이므로 최댓값은 $[-\Lambda, \Lambda]$에서의 최댓값이다.

(i) $\mathsf{m}$의 정의에서 $\mathsf{m}(\xi) + \xi k \le F(k)$이므로 $F_* \le F$이다. 일차식들의 최댓값이므로 $F_*$는 볼록하다. $c : J \to \mathbb{R}$가 볼록하고 $c \le F$라 하자. $k$가 $J$의 끝점이 아니면 [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식과 연속]]의 (3)에 의해 실수 $\xi$가 있어 모든 $y \in J$에서 $c(k) + \xi(y - k) \le c(y) \le F(y)$이다. 곧 $c(k) - \xi k \le \mathsf{m}(\xi)$이므로 $c(k) \le F_*(k)$이다. $k = a$이면 $-\Lambda$에서 $H_{-\Lambda}$가 단조증가이므로 $\mathsf{m}(-\Lambda) = F(a) + \Lambda a$이고 $F_*(a) \ge F(a) \ge c(a)$이다. $k = b$이면 $\Lambda$를 쓴다.

(ii) $k$가 $\xi$의 최적점이면 $F(k) = \mathsf{m}(\xi) + \xi k \le F_*(k) \le F(k)$이다. $k$가 $J$의 끝점이 아니고 $F$가 $k$에서 미분가능하면 $H_\xi$는 $k$에서 최솟값을 가지므로 [[interior-extremum|극값에서 미분계수는 0 이다]]의 (3)에 의해 $F'(k) - \xi = 0$이다.

(iii) $H_\xi(p) = H_\xi(q)$에서 $\xi$의 식이 나온다. 일차식 $L(k) = \mathsf{m}(\xi) + \xi k$는 $p$와 $q$에서 $F$와 같고, 정의에서 $F_* \ge L$이다. $F_*$는 볼록하고 $p$, $q$에서 $F_* \le F = L$이므로 $[p, q]$에서 $F_* \le L$이다. 따라서 $[p, q]$에서 $F_* = L$이다. $\eta < \xi$이면 (1)의 (i)에 의해 $\Upsilon(\eta) \le p$이고, (1)의 (iii)의 증명에서와 같이 왼쪽 극한은 $\xi$의 최적점이므로 $p$ 이상이다. 그러므로 왼쪽 극한은 $p$이다. 오른쪽 극한은 같은 까닭으로 $q$이다.

**(4).** $s$와 $1 - s$가 함께 $0$일 수 없으므로 분모 $d(s) = s^2 + \mu(1 - s)^2$는 늘 양수이고 $F$는 원하는 만큼 미분가능하다. 계산하면
$$
\begin{aligned}
F'(k) &= \frac{2\mu k(1 - k)}{d(k)^2}, \\
F''(k) &= \frac{2\mu\,\nu(k)}{d(k)^3}, \\
\nu(k) &= (1 + \mu)(2k^3 - 3k^2) + \mu, \\
\Bigl(\frac{F(k)}{k}\Bigr)' &= \frac{\mu - (1 + \mu)k^2}{d(k)^2}
\end{aligned}
$$
이다. 마지막은 $k > 0$에서이다. 따라서 $(0, 1]$에서 $F(k)/k$는 $q^*$까지 순증가하고 그 뒤로 순감소하며, $q^*$에서 $0 = (F/k)'$이므로 $F'(q^*) = F(q^*)/q^*$이다. $(1 + \mu)(q^*)^2 = \mu$에서 $d(q^*) = 2\mu(1 - q^*)$이고
$$
\begin{aligned}
\frac{F(q^*)}{q^*} &= \frac{q^*}{2\mu(1 - q^*)} \\
&= \frac{q^*(1 + q^*)}{2\mu(1 - (q^*)^2)} \\
&= \frac{(1 + \mu)q^* + \mu}{2\mu} = s^*
\end{aligned}
$$
이다. 둘째 줄에서 셋째 줄로 갈 때 $1 - (q^*)^2 = \frac{1}{1 + \mu}$을 썼고, 마지막은 $\frac{(1 + \mu)q^*}{\mu} = \sqrt{\frac{1 + \mu}{\mu}}$이다. $(0, 1)$에서 $\nu' = 6(1 + \mu)(k^2 - k) < 0$이고 $\nu(q^*) = \mu(2q^* - 3) + \mu = 2\mu(q^* - 1) < 0$이므로 $[q^*, 1]$에서 $F'' < 0$이다. 곧 $F'$은 $[q^*, 1]$에서 $s^*$에서 $F'(1) = 0$까지 순감소한다.

$a > b$이므로 $[0, 1]$에서 $H_\xi$의 최대점을 본다. $\xi \le 0$이면 $(0, 1)$에서 $H_\xi' = F' - \xi > 0$이므로 최대점은 $1$ 하나이다. $\xi \ge s^*$이면 $0 < k \le 1$에서 $H_\xi(k) = k\bigl(\frac{F(k)}{k} - \xi\bigr) \le 0 = H_\xi(0)$이므로 가장 작은 최대점은 $0$이다. $0 < \xi < s^*$라 하자. $H_\xi(q^*) = q^*(s^* - \xi) > 0$이므로 $0$은 최대점이 아니고, $H_\xi'(1) = -\xi < 0$이므로 $1$도 아니다. 최대점 $k_0$은 $(0, 1)$에 있고 (3)의 (ii)에 의해 $F'(k_0) = \xi$이다. $q^*$는 $s^*$의 최대점이므로 (1)의 (i)에 의해 $k_0 \ge q^*$이고, $F'(q^*) = s^* \ne \xi$이므로 $k_0 > q^*$이다. 그런 $k_0$은 하나뿐이다.

**(5).** $[-1, 1]$에서 $H_\xi(k) = k^3 - \xi k$의 최대점 가운데 가장 작은 것을 찾는다. $\xi \le 0$이면 $H_\xi$가 순증가하므로 $1$이다. $\xi \ge 3$이면 $(-1, 1)$에서 $3k^2 - \xi < 0$이어서 순감소하므로 $-1$이다. $0 < \xi < 3$이면 $r = \sqrt{\xi/3} \in (0, 1)$로 둔다. $H_\xi$는 $[-1, -r]$에서 순증가, $[-r, r]$에서 순감소, $[r, 1]$에서 순증가하므로 최대점은 $-r$이거나 $1$이다.
$$
\begin{aligned}
&H_\xi(-r) - H_\xi(1) \\
&= 2r^3 - (1 - 3r^2) \\
&= (2r - 1)(r + 1)^2
\end{aligned}
$$
이므로 $r < \frac{1}{2}$이면 $1$, $r \ge \frac{1}{2}$이면 $-r$이 답이다. $r = \frac{1}{2}$은 $\xi = \frac{3}{4}$이다.

**(6).** $H_0 = F$이므로 첫 문장은 정의이고 $\mathsf{m}(0) = F(\Upsilon(0))$이다. $X/t \ge \Lambda$이면 $b$는 $X/t$의 최적점이다. $X/t > \Lambda$이면 (1)의 (ii)이고 $X/t = \Lambda$이면 $H_\Lambda$가 $J$에서 단조감소이기 때문이다($a > b$이면 $b$가 왼쪽 끝이고 거기서 최대이다). 따라서 $\mathsf{m}(X/t) = F(b) - \frac{X}{t}b$이고 (1)의 (iv)에 의해
$$
\begin{aligned}
&\int_0^X \Upsilon(x/t)\,dx \\
&= t\int_0^{X/t} \Upsilon \\
&= t\bigl(\mathsf{m}(0) - \mathsf{m}(X/t)\bigr) \\
&= tF(\Upsilon(0)) - tF(b) + Xb
\end{aligned}
$$
이다. $\int_{-X}^0$은 $\mathsf{m}(-X/t) = F(a) + \frac{X}{t}a$로 같은 계산을 한다. $X = 0$이면 $\Lambda = 0$이어서 $F$가 $J$에서 상수이고 양쪽이 $0$이다.
:::

## 예시와 반례

:::example[기름을 물로 밀어내기]
버클리–레버럿 방정식의 $u$는 땅속의 좁은 틈을 채운 액체 가운데 물이 차지하는 비율로 읽습니다. 왼쪽은 물만($1$), 오른쪽은 기름만($0$) 있습니다. $\mu = \frac{1}{2}$이면 물의 앞머리는 빠르기 약 $1.366$으로 나아가고, 앞머리가 지나는 순간 물의 비율이 $0$에서 약 $0.577$로 뜁니다. 그 뒤로는 비율이 천천히 올라 $1$에 가까워질 뿐, 앞머리 바로 뒤에도 기름이 $42\%$쯤 남아 있습니다.

(6)으로 들어온 물의 양을 셀 수 있습니다. $\Upsilon(0) = 1$이고 $F(1) = 1$, $F(0) = 0$이므로 $X$가 앞머리보다 충분히 앞에 있으면 $\int_0^X u(x, t)\,dx = t$입니다. 단위 시간마다 물이 $1$만큼씩 들어옵니다.
:::

:::example[꺾은선 유량함수의 도약의 분해와 같다]
$F$가 꺾은선이고 $a$, $b$가 꼭짓점의 값이면 $F(k) - \xi k$의 최소점은 꼭짓점에서 나타납니다. $F(0) = 0$, $F(1) = 1$, $F(2) = 3$인 꺾은선과 $a = 0$, $b = 2$에서 세 꼭짓점의 값은 $0$, $1 - \xi$, $3 - 2\xi$입니다. $\xi \le 1$이면 가장 작은 최소점이 $0$, $1 < \xi \le 2$이면 $1$, $\xi > 2$이면 $2$입니다. 빠르기 $1$과 $2$의 두 도약은 [[front-tracking|파면 추적]]의 규칙으로 얻는 것과 같습니다.
:::

:::counterexample[두 값을 현 하나로 잇는 것이 늘 맞지는 않다]
$F(s) = s^3$이고 $a = 1$, $b = -1$일 때 빠르기 $1$인 충격파 하나는 랭킨–위고니오 조건을 만족하지만 (5)의 해와 다릅니다. $\frac{3}{4} < \xi < 1$에서 충격파 하나의 값은 $1$이고 (5)의 값은 $-\sqrt{\xi/3}$입니다. 그래프 위쪽에 실을 당기면 $1$에서 $-\frac{1}{2}$까지만 곧게 걸치고, $-\frac{1}{2}$에서 $-1$까지는 그래프에 붙습니다.
:::

## 확인 질문

:::check[$F$가 $J$에서 두 번 연속미분가능하고 $F'' > 0$이며 $a < b$이면 (2)는 희박파의 식과 같은가?]
같습니다. $F'(a) < \xi < F'(b)$이면 $H_\xi' = F' - \xi$가 한 점에서 부호를 음에서 양으로 바꾸므로 최소점은 $F'(k) = \xi$인 $k$ 하나입니다. $\xi \le F'(a)$이면 $a$, $\xi \ge F'(b)$이면 $b$입니다.
:::

:::check[$F(s) = s^3$이고 $a = -1$, $b = 1$이면 해는 무엇인가?]
$-u$는 유량함수 $-F(-s) = s^3$의 해이므로 (5)의 부호를 바꾸면 됩니다. $x/t < \frac{3}{4}$이면 $-1$이고, $\frac{3}{4} < x/t < 3$이면 $\sqrt{x/(3t)}$이며, $x/t > 3$이면 $1$입니다. $x/t = \frac{3}{4}$에서는 최소점이 $-1$과 $\frac{1}{2}$의 둘이고 공식은 작은 쪽을 고릅니다. 어느 쪽을 골라도 해는 거의 같습니다.
:::
