---
title: 점성해의 비교 원리
title_en: Comparison Principle for Viscosity Solutions
aliases: [해밀턴–야코비 방정식의 비교 원리, 점성해의 유일성, 점성해의 변수 겹치기, comparison principle, uniqueness of viscosity solutions, doubling of variables for viscosity solutions]
kind: theorem
field: partial-differential-equations
msc: ["35D40", "35F21", "49L25"]
level: grad
summary: 해밀턴–야코비 방정식의 초깃값 문제에서 점성 부분해가 처음 시각에 점성 초해보다 크지 않으면 끝까지 그렇다. 차가 위로 유계이고 둘 가운데 하나가 공간변수에 대해 립시츠라는 가정만 둔다. 따라서 그런 점성해는 초깃값으로 하나로 정해지고, 두 해의 차는 처음 차보다 커지지 않는다.
requires: [viscosity-solution, smooth-solutions-of-the-hamilton-jacobi-equation, semiconcavity-of-the-hopf-lax-formula, rn-identifications-and-concatenation, euclidean-metric-on-rn, norm-in-inner-product-space, cauchy-schwarz-inequality, lipschitz-map, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, continuous-on-compact-is-uniformly-continuous, mean-value-inequality, continuously-differentiable-rules, first-order-optimality-and-normal-cone]
proof: full
sources:
  - ref: liu-zhou-hamilton-jacobi-metric-spaces
    loc: "3.3절, Theorem 3.3 과 증명 (p.12–13), Theorem 3.4 (p.14)"
    checked: original
    note: "출처는 유계 영역 위의 정상 방정식에서 변수를 겹쳐 비교 원리를 보인다. 가정 (H1)은 Theorem 3.3 의 (ii)에서 연속의 정도를 일차식으로 둔 꼴이다. 이 항목은 공간 전체 위의 초깃값 문제이므로 먼 곳을 누르는 항과 끝 시각을 누르는 항을 더했고, 점열의 극한 대신 상수를 차례로 정하는 증명을 이 사이트에서 썼다."
  - ref: crandall-ishii-lions-users-guide
    loc: "3절 Theorem 3.3 (p.18), 5절 5.B (p.30–31), 5.D 의 Theorem 5.1 과 비교 원리의 증명 (p.31–33), 8절 Theorem 8.2 와 증명, 그 뒤의 글 (p.50–52)"
    checked: original
    note: "출처의 Theorem 8.2 는 유계 영역 위의 이계 포물형 방정식의 비교 원리이다. 시각의 끝을 누르는 항을 쓰는 것은 같다. 공간 전체에서 먼 곳을 누르는 항을 더하는 방법은 정상 방정식을 다룬 5.D 에 있다. (2)와 (3)처럼 경계나 처음의 차로 해의 차를 누르는 것은 5.B 와 p.52 의 글에 있고, p.52 의 부등식은 예 '바깥 힘의 크기로 해를 누르기'의 어림을 일반 방정식에서 적은 것이다. 이 항목은 일계 방정식의 초깃값 문제를 공간 전체에서 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $0 < T \le \infty$이다. $E_T$, $G_T$, $\partial_t$, $\operatorname{grad}_x$는 [[smooth-solutions-of-the-hamilton-jacobi-equation|해밀턴–야코비 방정식의 매끄러운 해]]의 것이고, $E_T$ 위의 점성 부분해, 점성 초해, 점성해는 [[viscosity-solution|점성해]]의 초깃값 문제의 것이다.

**해밀토니안의 가정.** $H : \mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$는 다음 두 조건을 만족한다. 이때 $H$는 연속이다.

- (H1) $0$ 이상인 실수 $C_0$이 있어 모든 $x$, $y$, $p$에서
  $$
  \begin{aligned}
  &|H(x, p) - H(y, p)| \\
  &\quad \le C_0(1 + \lVert p \rVert)\lVert x - y \rVert
  \end{aligned}
  $$
  이다.
- (H2) 모든 양수 $R$, $\eta$에 대하여 양수 $\delta$가 있어, $\lVert p \rVert \le R$, $\lVert q \rVert \le R$, $\lVert p - q \rVert \le \delta$이면 모든 $x$에서 $|H(x, p) - H(x, q)| \le \eta$이다.

$H$가 $p$에만 기대는 연속함수이면 두 조건이 모두 성립한다($C_0 = 0$).

**두 함수의 가정.** $u$는 $E_T$ 위의 방정식
$$
\partial_t w + H(x, \operatorname{grad}_x w) = 0
$$
의 점성 부분해이고 $v$는 점성 초해이다. $0 < T' < T$인 모든 $T'$에 대하여 실수 $M$과 $0$ 이상인 실수 $K$가 있어 다음이 성립한다.

- (가) $x \in \mathbb{R}^n$, $0 \le t \le T'$이면 $u(x, t) - v(x, t) \le M$이다.
- (나) $f = u$이거나 $f = v$이고, 모든 $x$, $y$와 $0 \le t \le T'$에서 $|f(x, t) - f(y, t)| \le K\lVert x - y \rVert$이다.

다음이 성립한다.

1. (비교 원리) 모든 $x$에서 $u(x, 0) \le v(x, 0)$이면 $E_T$의 모든 점에서 $u \le v$이다.
2. (상수만큼의 차) $c$가 실수이고 모든 $x$에서 $u(x, 0) \le v(x, 0) + c$이면 $E_T$의 모든 점에서 $u \le v + c$이다.
3. (유일성과 비확대) $u$와 $v$가 모두 점성해이고, (나)를 만족하며, (가)를 $|u - v| \le M$으로 바꾼 것을 만족한다고 하자. 모든 $x$에서 $u(x, 0) = v(x, 0)$이면 $u = v$이다. 또 $u(x, 0) - v(x, 0)$이 유계이면 $E_T$의 모든 점에서
   $$
   \begin{aligned}
   &|u(x, t) - v(x, t)| \\
   &\quad \le \sup_{y \in \mathbb{R}^n} |u(y, 0) - v(y, 0)|
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number and $0 < T \le \infty$. Let $H : \mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$ satisfy the following two conditions; then $H$ is continuous. (H1) There is $C_0 \ge 0$ with $|H(x, p) - H(y, p)| \le C_0(1 + \lVert p \rVert)\lVert x - y \rVert$ for all $x, y, p$. (H2) For all positive $R, \eta$ there is $\delta > 0$ such that $|H(x, p) - H(x, q)| \le \eta$ for all $x$ whenever $\lVert p \rVert \le R$, $\lVert q \rVert \le R$ and $\lVert p - q \rVert \le \delta$. Both hold, with $C_0 = 0$, if $H$ is a continuous function of $p$ alone.

Let $u$ be a viscosity subsolution and $v$ a viscosity supersolution of $\partial_t w + H(x, \operatorname{grad}_x w) = 0$ on $E_T$. Suppose that for every $T'$ with $0 < T' < T$ there are a real $M$ and a real $K \ge 0$ such that: (a) $u(x, t) - v(x, t) \le M$ for $x \in \mathbb{R}^n$, $0 \le t \le T'$; (b) for $f = u$ or for $f = v$, $|f(x, t) - f(y, t)| \le K\lVert x - y \rVert$ for all $x, y$ and $0 \le t \le T'$. The following hold.

1. (Comparison principle) If $u(x, 0) \le v(x, 0)$ for all $x$, then $u \le v$ on $E_T$.
2. (Difference by a constant) If $c$ is real and $u(x, 0) \le v(x, 0) + c$ for all $x$, then $u \le v + c$ on $E_T$.
3. (Uniqueness and nonexpansiveness) Let $u$ and $v$ both be viscosity solutions satisfying (b) and (a) with $|u - v| \le M$ in place of $u - v \le M$. If $u(x, 0) = v(x, 0)$ for all $x$, then $u = v$. If $u(x, 0) - v(x, 0)$ is bounded, then $|u(x, t) - v(x, t)| \le \sup_{y \in \mathbb{R}^n} |u(y, 0) - v(y, 0)|$ on $E_T$.
:::

## 직관

두 함수가 매끄럽다면 이야기가 간단합니다. $u - v$가 처음으로 양의 최대를 이루는 점에서는 두 그래디언트가 같으므로 $H$의 값도 같고, 시각으로 미분한 것을 비교하면 $u - v$가 커질 까닭이 없습니다. 점성해에서는 이 점에서 $u$도 $v$도 미분가능하지 않을 수 있습니다. $u$의 시험함수로 $v$를 쓰고 싶지만 $v$가 매끄럽지 않습니다.

해결책은 변수를 겹쳐 쓰는 것입니다. $u(x, t) - v(y, s)$처럼 두 함수에 서로 다른 변수를 주고, $x$와 $y$가 멀어지면 벌금 $\lVert x - y \rVert^2/2\varepsilon$을 물립니다. 최대점에서 $y$를 고정하면 $u$의 시험함수는 벌금 항이고, $x$를 고정하면 $v$의 시험함수도 같은 벌금 항입니다. 두 시험함수의 기울기가 모두 $(x - y)/\varepsilon$이므로 매끄러운 경우처럼 $H$의 값이 지워집니다. 엔트로피 해의 유일성에서 쓰는 변수 겹치기와 같은 발상이지만, 거기서는 적분을 하고 여기서는 최대점을 봅니다.

공간 전체를 다루므로 최댓값이 정말 있도록 먼 곳에서 작아지는 항 $\beta\chi(x)$와 시각 $T'$ 가까이에서 작아지는 항 $\gamma/(T' - t)$을 더 뺍니다. 뒤의 것은 마지막에 모순을 만드는 몫 $\gamma/(T' - t)^2 > 0$도 줍니다. 가정 (나)는 벌금의 기울기 $(x - y)/\varepsilon$이 $\varepsilon$과 상관없이 유계이게 합니다.

## 증명

:::idea
$u - v$가 어디선가 양수라고 하고 벌금을 뺀 함수의 최대점을 잡는다. 먼저 같은 시각에서 공간변수만 겹쳐 최대점을 찾고, 그 점의 둘레에서 시각도 겹친다. 상수는 $\gamma$, $\beta$, $\varepsilon$, $\rho$, $\alpha$의 차례로 정한다.
:::

:::hint
$K$-립시츠인 함수 하나만 있어도 $u(x, t) - v(y, t) \le M + K\lVert x - y \rVert$입니다. 최대점에서의 값을 $x = y$인 점의 값과 비교하면 $\lVert x - y \rVert$이 $\varepsilon$의 상수배 이하입니다.
:::

:::hint
공간 전체에서는 $v(y, t)$와 $v(y, s)$의 차가 고르게 작다는 보장이 없습니다. 최대점을 먼저 찾은 뒤 그 둘레의 콤팩트 집합에서 시각을 겹치면 이 문제가 없습니다.
:::

:::proof
**1의 증명.** 결론이 거짓이라 하고 $(x_0, t_0) \in E_T$에서 $\sigma = u(x_0, t_0) - v(x_0, t_0) > 0$이라 하자. 가정에 의해 $t_0 > 0$이다. $t_0 < T' < T$인 $T'$을 잡고, (가)와 (나)의 $M$, $K$를 잡는다. $\chi(x) = \sqrt{1 + \lVert x \rVert^2}$으로 둔다. $\chi$는 연속미분가능하고 $\chi(x) \ge \lVert x \rVert$이며 $\lVert \operatorname{grad}\chi(x) \rVert \le 1$이므로 $1$-립시츠이다([[mean-value-inequality|평균값 부등식]]의 (1)).

**상수.** 차례로 다음과 같이 잡는다. 모두 양수이다.

- $\gamma$는 $\gamma/(T' - t_0) \le \sigma/4$가 되게 잡고 $\lambda = \gamma/(T')^2$, $R = 2K + 6$으로 둔다.
- $\delta$는 $R$과 $\eta = \lambda/5$에 대한 (H2)의 것이다.
- $\beta$는 $\beta \le 1$, $\beta\chi(x_0) \le \sigma/4$, $2\beta \le \delta$가 되게 잡는다.
- $\varepsilon$은 $2K(K + 1)\varepsilon < \sigma/2$와 $C_0(1 + R)(2K + 2)\varepsilon \le \lambda/5$가 되게 잡는다.

**공간변수를 겹치기.** $x$, $y \in \mathbb{R}^n$과 $0 \le t < T'$에서
$$
\begin{aligned}
&\Psi(x, y, t) = u(x, t) - v(y, t) \\
&\quad - \frac{\lVert x - y \rVert^2}{2\varepsilon} - \beta\chi(x) - \frac{\gamma}{T' - t}
\end{aligned}
$$
로 둔다. 상수를 잡은 방법에 의해 $\Psi(x_0, x_0, t_0) \ge \sigma/2$이다. (나)의 $f$가 $u$이든 $v$이든 (가)에 의해 $u(x, t) - v(y, t) \le M + K\lVert x - y \rVert$이고, $K r \le K^2\varepsilon + r^2/(4\varepsilon)$이므로
$$
\begin{aligned}
&\Psi(x, y, t) \le M + K^2\varepsilon \\
&\quad - \frac{\lVert x - y \rVert^2}{4\varepsilon} - \beta\lVert x \rVert - \frac{\gamma}{T' - t}
\end{aligned}
$$
이다. 따라서 $\Psi \ge \sigma/2$인 점에서 $M + K^2\varepsilon > 0$이고, $\lVert x \rVert$과 $\lVert x - y \rVert$은 유계이며 $T' - t \ge \gamma/(M + K^2\varepsilon)$이다. 그러므로 $\{(x, y, t) : \Psi(x, y, t) \ge \sigma/2\}$는 유계인 닫힌집합, 곧 [[heine-borel-in-rn|콤팩트]] 집합이고, 공집합이 아니다. 연속함수 $\Psi$는 그 위에서 최댓값을 가지며 이것은 전체의 최댓값이다. 최대점 하나를 $(\bar x, \bar y, \bar t)$라 하자. $\Psi(\bar x, \bar y, \bar t) \ge \sigma/2$이다.

먼저
$$
\lVert \bar x - \bar y \rVert \le 2(K + 1)\varepsilon
$$
이다. (나)의 $f$가 $v$이면 $\Psi(\bar x, \bar x, \bar t) \le \Psi(\bar x, \bar y, \bar t)$에서
$$
\begin{aligned}
&\frac{\lVert \bar x - \bar y \rVert^2}{2\varepsilon} \le v(\bar x, \bar t) - v(\bar y, \bar t) \\
&\quad \le K\lVert \bar x - \bar y \rVert
\end{aligned}
$$
이다. $f$가 $u$이면 $\Psi(\bar y, \bar y, \bar t) \le \Psi(\bar x, \bar y, \bar t)$에서
$$
\begin{aligned}
&\frac{\lVert \bar x - \bar y \rVert^2}{2\varepsilon} \\
&\ \le u(\bar x, \bar t) - u(\bar y, \bar t) \\
&\qquad + \beta\chi(\bar y) - \beta\chi(\bar x) \\
&\ \le (K + \beta)\lVert \bar x - \bar y \rVert
\end{aligned}
$$
이고 $\beta \le 1$이다.

다음으로 $\bar t > 0$이다. $\bar t = 0$이면 $u(\cdot, 0) \le v(\cdot, 0)$이고 (나)의 $f$가 시각 $0$에서 $K$-립시츠이므로
$$
\begin{aligned}
&\tfrac{\sigma}{2} \le u(\bar x, 0) - v(\bar y, 0) \\
&\quad \le K\lVert \bar x - \bar y \rVert \\
&\quad \le 2K(K + 1)\varepsilon < \tfrac{\sigma}{2}
\end{aligned}
$$
가 되어 모순이다.

**시각을 겹치기.** 양수 $\rho$를 $\rho \le \varepsilon$, $\rho \le 1$, $\rho \le \bar t/2$, $\rho \le (T' - \bar t)/2$, $4\rho \le \delta$, $\rho \le \lambda/5$, $2C_0(1 + R)\rho \le \lambda/5$가 되게 잡는다. $D$를
$$
\begin{gathered}
\lVert x - \bar x \rVert \le \rho, \quad \lVert y - \bar y \rVert \le \rho, \\
|t - \bar t| \le \rho, \quad |s - \bar t| \le \rho
\end{gathered}
$$
인 $(x, y, t, s)$ 전체의 콤팩트 집합이라 하고, $\alpha > 0$에 대하여 $D$에서
$$
\begin{aligned}
&\Theta(x, y, t, s) = \Psi(x, y, t) \\
&\ + v(y, t) - v(y, s) - \frac{(t - s)^2}{2\alpha} \\
&\ - \tfrac12\lVert x - \bar x \rVert^2 - \tfrac12\lVert y - \bar y \rVert^2 \\
&\ - \tfrac12(t - \bar t)^2
\end{aligned}
$$
로 둔다. $v(y, t)$가 지워지므로 $\Theta$에서 $v$는 $-v(y, s)$로만 나온다. $D$에서의 최대점을 $(x_1, y_1, t_1, s_1)$이라 하자. $\Theta(\bar x, \bar y, \bar t, \bar t) = \Psi(\bar x, \bar y, \bar t) \ge \Psi(x_1, y_1, t_1)$이므로
$$
\begin{aligned}
&\frac{(t_1 - s_1)^2}{2\alpha} + \tfrac12\lVert x_1 - \bar x \rVert^2 \\
&\quad + \tfrac12\lVert y_1 - \bar y \rVert^2 + \tfrac12(t_1 - \bar t)^2 \\
&\ \le v(y_1, t_1) - v(y_1, s_1)
\end{aligned}
$$
이다. 콤팩트 집합 $\{(y, s) : \lVert y - \bar y \rVert \le \rho,\ |s - \bar t| \le \rho\}$에서 $v$는 유계이고 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이다. 그 위에서 $|v| \le B$이면 $(t_1 - s_1)^2 \le 4\alpha B$이므로, $\alpha$를 충분히 작게 잡으면 $|t_1 - s_1| < \rho/2$이고 위 식의 오른쪽은 $\rho^2/8$보다 작다. 그러면 $\lVert x_1 - \bar x \rVert$, $\lVert y_1 - \bar y \rVert$, $|t_1 - \bar t|$는 모두 $\rho/2$보다 작고 $|s_1 - \bar t| < \rho$이다. 곧 최대점은 네 부등식이 모두 엄격하게 성립하는 점이다.

**두 부등식.** $a = (t_1 - s_1)/\alpha$, $q = (x_1 - y_1)/\varepsilon$으로 둔다. $y = y_1$, $s = s_1$을 고정하면 $(x, t)$의 함수로서 $\Theta$가 $(x_1, t_1)$에서 극대이므로, $u$는 $(x_1, t_1) \in G_T$에서 시험함수
$$
\begin{aligned}
&\frac{\lVert x - y_1 \rVert^2}{2\varepsilon} + \beta\chi(x) + \frac{\gamma}{T' - t} \\
&\ + \frac{(t - s_1)^2}{2\alpha} + \tfrac12\lVert x - \bar x \rVert^2 \\
&\ + \tfrac12(t - \bar t)^2
\end{aligned}
$$
과의 차가 극대이다. $p_1 = q + \beta\operatorname{grad}\chi(x_1) + (x_1 - \bar x)$라 하면 부분해의 조건에 의해
$$
\begin{aligned}
&\frac{\gamma}{(T' - t_1)^2} + a + (t_1 - \bar t) \\
&\quad + H(x_1, p_1) \le 0
\end{aligned}
$$
이다. $x = x_1$, $t = t_1$을 고정하면 $v$는 $(y_1, s_1) \in G_T$에서 시험함수
$$
\begin{aligned}
&-\frac{\lVert x_1 - y \rVert^2}{2\varepsilon} - \frac{(t_1 - s)^2}{2\alpha} \\
&\quad - \tfrac12\lVert y - \bar y \rVert^2
\end{aligned}
$$
과의 차가 극소이다. $p_2 = q - (y_1 - \bar y)$라 하면 초해의 조건에 의해
$$
a + H(y_1, p_2) \ge 0
$$
이다. 두 식을 빼면
$$
\begin{aligned}
&\frac{\gamma}{(T' - t_1)^2} \le |t_1 - \bar t| \\
&\quad + H(y_1, p_2) - H(x_1, p_1)
\end{aligned}
$$
이다.

**모순.** $\lVert x_1 - y_1 \rVert \le 2(K + 1)\varepsilon + 2\rho$이고 $\rho \le \varepsilon$이므로 $\lVert q \rVert \le 2K + 4$이다. $\beta \le 1$, $\rho \le 1$이므로 $\lVert p_1 \rVert \le R$, $\lVert p_2 \rVert \le R$이고, $\lVert p_1 - p_2 \rVert \le \beta + 2\rho \le \delta$이다. (H2)와 (H1)에 의해
$$
\begin{aligned}
&H(y_1, p_2) - H(x_1, p_1) \\
&\ = H(y_1, p_2) - H(y_1, p_1) \\
&\qquad + H(y_1, p_1) - H(x_1, p_1) \\
&\ \le \tfrac{\lambda}{5} + C_0(1 + R)\lVert x_1 - y_1 \rVert \\
&\ \le \tfrac{\lambda}{5} + \tfrac{\lambda}{5} + \tfrac{\lambda}{5}
\end{aligned}
$$
이다. $|t_1 - \bar t| \le \rho \le \lambda/5$이므로 $\gamma/(T' - t_1)^2 \le 4\lambda/5$이다. 그런데 $0 < T' - t_1 \le T'$이므로 왼쪽은 $\lambda$ 이상이고 $\lambda > 0$이다. 모순이다.

**2의 증명.** 방정식의 식에는 $w$의 값이 나오지 않으므로 $v + c$도 점성 초해이고, (가)와 (나)는 $u$와 $v + c$에서도 성립한다. (1)을 $u$와 $v + c$에 쓴다.

**3의 증명.** $c = \sup_y |u(y, 0) - v(y, 0)|$로 두고 (2)를 $u$, $v$의 차례와 $v$, $u$의 차례로 쓴다. 처음 값이 같으면 $c = 0$이다.
:::

## 예시와 반례

:::example[최대 원리]
모든 $x$에서 $H(x, 0) = 0$이라 합시다. 상수함수는 연속미분가능하고 방정식을 만족하므로 점성해입니다. $u$가 $0 < T' < T$마다 $\mathbb{R}^n \times [0, T']$에서 위로 유계인 점성 부분해이고 $u(x, 0) \le m$이면, 상수함수 $v = m$이 $0$-립시츠이므로 (1)에 의해 $E_T$에서 $u \le m$입니다. $u$가 립시츠일 필요는 없습니다.
:::

:::example[바깥 힘의 크기로 해를 누르기]
$|H(x, 0)| \le A$라 하고 $u$가 $u(x, 0) = 0$인 점성해이며 $0 < T' < T$마다 $\mathbb{R}^n \times [0, T']$에서 유계라 합시다. 함수 $At$는 $A + H(x, 0) \ge 0$이므로 초해이고, $-At$는 $-A + H(x, 0) \le 0$이므로 부분해입니다. 둘 다 $x$에 대해 상수이므로 (1)에서 $|u(x, t)| \le At$입니다.
:::

:::counterexample[꺾인 점만 빼고 방정식을 만족하는 함수]
"점성 초해"를 "유한 개의 직선을 뺀 모든 점에서 방정식을 만족하는 립시츠 함수"로 바꾸면 (1)은 거짓입니다. $n = 1$, $H(p) = \tfrac12p^2$에서 [[semiconcavity-of-the-hopf-lax-formula|호프–랙스 공식의 반오목성]]의 (5)의 $v(x, t) = \min\{0, |x| - \tfrac{t}{2}\}$를 봅시다. $u = 0$은 점성해이고 $u(x, 0) = v(x, 0)$이며 두 함수는 립시츠이고 차는 $0 \le t \le T'$에서 유계입니다. 그러나 $u(0, t) = 0 > -\tfrac{t}{2} = v(0, t)$입니다. 함수 $-\tfrac{t}{2}$는 $(0, t)$에서 $v$에 아래에서 닿고 $-\tfrac12 + 0 < 0$이므로 $v$는 초해가 아닙니다.
:::

## 확인 질문

:::check[증명에서 (나)의 립시츠 가정은 어디에 쓰였는가?]
두 곳입니다. 하나는 $\lVert \bar x - \bar y \rVert \le 2(K + 1)\varepsilon$입니다. 이것이 벌금의 기울기 $q$를 $\varepsilon$과 상관없이 유계로 만들어, (H2)의 $\delta$를 $\varepsilon$보다 먼저 정할 수 있었습니다. 다른 하나는 $\bar t = 0$인 경우를 없앨 때 $u(\bar x, 0) - v(\bar y, 0)$을 $K\lVert \bar x - \bar y \rVert$으로 누른 것입니다. 둘 가운데 한 함수만 립시츠이면 되고, 어느 쪽인지는 상관이 없습니다.
:::

:::check[T가 유한할 때 시각 T에서의 값에 대해 아무 가정도 하지 않아도 되는 까닭은?]
$E_T$는 시각 $T$를 포함하지 않고, 증명은 $T' < T$에서만 이루어집니다. $\gamma/(T' - t)$가 $T'$ 가까이에서 한없이 커지므로 최대점은 저절로 $\bar t < T'$인 점입니다. 정보는 처음 시각에서만 들어오고 끝 시각에서는 나가기만 합니다.
:::
