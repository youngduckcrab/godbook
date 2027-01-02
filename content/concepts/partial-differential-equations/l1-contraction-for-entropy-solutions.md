---
title: 엔트로피 해의 L¹ 축소와 유일성
title_en: L¹ Contraction and Uniqueness for Entropy Solutions
aliases: [엔트로피 해의 유일성, 크루시코프 정리, L1 contraction, Kruzkov's theorem, 유한한 전파 속도]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35A02", "35B51"]
level: grad
summary: 두 엔트로피 해의 차의 적분이 시각이 지나면서 늘어나지 않음을 특성곡선의 빠르기만큼 넓힌 구간에서 증명한다. 초깃값이 같으면 해가 같다는 것, 초깃값의 순서가 해의 순서로 남는다는 것, 멀리 있는 초깃값이 늦게 영향을 준다는 것이 모두 여기서 나온다.
requires: [entropy-solution, kruzkov-doubling-of-variables, integrable-functions-continuous-in-time, weak-solution-of-a-conservation-law, entropy-condition-for-shocks, nonuniqueness-of-weak-solutions, mollification-in-l2, smooth-bump-functions, integral-on-an-open-set]
proof: full
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Proposition 29.3, Remark 29.4 (인쇄 p.189–190)"
    checked: original
    note: "출처는 시각으로도 적분한 부등식을 적고, 시각마다의 부등식은 시각에 대하여 연속인 대표를 잡아 Remark 29.4 에 적는다. 이 항목의 해는 처음부터 시각마다 단면이 있으므로 (1)을 시각마다 바로 적었다."
  - ref: hashash-l1-contraction
    loc: "Theorem 5.3 (p.19), Corollary 5.4, Corollary 5.5 (p.22)"
    checked: original
    note: "줄어드는 공 위의 적분이 늘지 않는다는 꼴이다. (1), (6)과 같은 어림이고 출처에는 시각의 예외 집합이 있다. Corollary 5.4 는 공간 전체의 적분이 늘지 않는다는 것으로 (4)의 첫 부등식에, Corollary 5.5 는 초깃값이 같은 두 해가 같다는 것으로 (2)에 해당한다. (7)로 묶은 진술과 그 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$T$는 양의 실수이거나 $\infty$이고 $E_T$, $G_T$, $\mathfrak{B}_T$, 단면, 거의 같다는 말과 거의 $u \le v$라는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. $F$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 뜻으로 국소 립시츠이고, 엔트로피 해도 그 항목의 것이다. $u$와 $v$는 $E_T$ 위의 $F$의 엔트로피 해이고 초깃값은 차례로 $f$, $g$이다. $u$와 $v$의 값은 모두 닫힌구간 $[\alpha, \beta]$에 들고, $\Lambda$는 $[\alpha, \beta]$에서의 $F$의 립시츠 상수이다. $a \le b$는 실수이고 $0 \le t < T$이다. 다음이 성립한다.

1. (**L¹ 축소**) 다음 부등식이 성립한다.
   $$
   \begin{aligned}
   &\int_a^b |u(x, t) - v(x, t)|\,dx \\
   &\quad \le \int_{a - \Lambda t}^{b + \Lambda t} |f(x) - g(x)|\,dx
   \end{aligned}
   $$
2. (**유일성**) $f$와 $g$가 거의 같으면 $u$와 $v$는 거의 같다.
3. (비교) (1)에서 두 절댓값을 $(u - v)^+$와 $(f - g)^+$로 바꾼 부등식이 성립한다. 따라서 거의 $f \le g$이면 거의 $u \le v$이다.
4. (직선 전체) $f - g$가 $\mathbb{R}$에서 절대적분가능하면 $u(\cdot, t) - v(\cdot, t)$도 그렇고
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u(x, t) - v(x, t)|\,dx \\
   &\quad \le \int_{\mathbb{R}} |f - g|, \\
   &\int_{\mathbb{R}} \bigl(u(x, t) - v(x, t)\bigr)\,dx \\
   &\quad = \int_{\mathbb{R}} (f - g)
   \end{aligned}
   $$
   이다.
5. (**유한한 전파 속도**)
   - (i) $\int_{a - \Lambda t}^{b + \Lambda t} |f - g| = 0$이면 $\int_a^b |u(x, t) - v(x, t)|\,dx = 0$이다. $\int_{a - \Lambda t}^{b + \Lambda t} (f - g)^+ = 0$이면 $\int_a^b (u - v)^+(x, t)\,dx = 0$이다.
   - (ii) $k$가 실수이고 $\rho > 0$이며 $|x| > \rho$인 모든 $x$에서 $f(x) = k$라 하자. $[a, b]$가 열린구간 $(-\rho - \Lambda t, \rho + \Lambda t)$와 만나지 않으면 $\int_a^b |u(x, t) - k|\,dx = 0$이다.
6. (두 시각 사이) $0 \le t_0 \le t_1 < T$이고 $\tau = t_1 - t_0$이면
   $$
   \begin{aligned}
   &\int_a^b |u - v|(x, t_1)\,dx \\
   &\quad \le \int_{a - \Lambda\tau}^{b + \Lambda\tau} |u - v|(x, t_0)\,dx
   \end{aligned}
   $$
   이고, $|u - v|$를 $(u - v)^+$로 바꾼 것도 성립한다. $f - g$가 절대적분가능하면 $t$에서의 값이 $\int_{\mathbb{R}} |u - v|(x, t)\,dx$인 함수는 단조감소이다.
7. (원뿔에서의 어림) $w, z \in \mathfrak{B}_T$이고 $w \ge 0$이며, 실수 $\Lambda_0 \ge 0$에 대하여 $|z| \le \Lambda_0 w$라 하자. 실수 $C \ge 0$이 있어 $0 \le \psi$인 모든 $\psi \in C_c^1(G_T)$에서
   $$
   \begin{aligned}
   &\int_{G_T} (w\,\partial_2\psi + z\,\partial_1\psi) \\
   &\quad \ge -C\int_0^T \sup_{x \in \mathbb{R}} \psi(x, t)\,dt
   \end{aligned}
   $$
   이면, $0 \le t_0 \le t_1 < T$이고 $\tau = t_1 - t_0$일 때
   $$
   \begin{aligned}
   &\int_a^b w(x, t_1)\,dx \\
   &\quad \le \int_{a - \Lambda_0\tau}^{b + \Lambda_0\tau} w(x, t_0)\,dx + C\tau
   \end{aligned}
   $$
   이다.
:::

:::english
$T$ is a positive real number or $\infty$; $E_T$, $G_T$, $\mathfrak{B}_T$, sections, and the phrases "almost equal" and "almost $u \le v$" are those of the item on bounded functions continuous in time. $F$ is locally Lipschitz in the sense of the item on entropy pairs and entropy solutions, and entropy solutions are also those of that item. $u$ and $v$ are entropy solutions for $F$ on $E_T$ with initial values $f$ and $g$, respectively. All values of $u$ and $v$ lie in a closed interval $[\alpha, \beta]$, and $\Lambda$ is a Lipschitz constant of $F$ on $[\alpha, \beta]$. $a \le b$ are real numbers and $0 \le t < T$. The following hold.

1. (**L¹ contraction**) The following inequality holds.
   $$
   \begin{aligned}
   &\int_a^b |u(x, t) - v(x, t)|\,dx \\
   &\quad \le \int_{a - \Lambda t}^{b + \Lambda t} |f(x) - g(x)|\,dx
   \end{aligned}
   $$
2. (**Uniqueness**) If $f$ and $g$ are almost equal, then $u$ and $v$ are almost equal.
3. (Comparison) The inequality obtained from (1) by replacing the two absolute values by $(u - v)^+$ and $(f - g)^+$ holds. Hence if almost $f \le g$, then almost $u \le v$.
4. (The whole line) If $f - g$ is absolutely integrable on $\mathbb{R}$, so is $u(\cdot, t) - v(\cdot, t)$, and
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u(x, t) - v(x, t)|\,dx \\
   &\quad \le \int_{\mathbb{R}} |f - g|, \\
   &\int_{\mathbb{R}} \bigl(u(x, t) - v(x, t)\bigr)\,dx \\
   &\quad = \int_{\mathbb{R}} (f - g).
   \end{aligned}
   $$
5. (**Finite speed of propagation**)
   - (i) If $\int_{a - \Lambda t}^{b + \Lambda t} |f - g| = 0$, then $\int_a^b |u(x, t) - v(x, t)|\,dx = 0$. If $\int_{a - \Lambda t}^{b + \Lambda t} (f - g)^+ = 0$, then $\int_a^b (u - v)^+(x, t)\,dx = 0$.
   - (ii) Let $k$ be real, $\rho > 0$, and $f(x) = k$ for all $x$ with $|x| > \rho$. If $[a, b]$ does not meet the open interval $(-\rho - \Lambda t, \rho + \Lambda t)$, then $\int_a^b |u(x, t) - k|\,dx = 0$.
6. (Between two times) If $0 \le t_0 \le t_1 < T$ and $\tau = t_1 - t_0$, then
   $$
   \begin{aligned}
   &\int_a^b |u - v|(x, t_1)\,dx \\
   &\quad \le \int_{a - \Lambda\tau}^{b + \Lambda\tau} |u - v|(x, t_0)\,dx,
   \end{aligned}
   $$
   and the same holds with $|u - v|$ replaced by $(u - v)^+$. If $f - g$ is absolutely integrable, the function whose value at $t$ is $\int_{\mathbb{R}} |u - v|(x, t)\,dx$ is decreasing.
7. (Estimate on a cone) Let $w, z \in \mathfrak{B}_T$ with $w \ge 0$, and let $|z| \le \Lambda_0 w$ for a real $\Lambda_0 \ge 0$. Suppose there is a real $C \ge 0$ such that, for every $\psi \in C_c^1(G_T)$ with $0 \le \psi$,
   $$
   \begin{aligned}
   &\int_{G_T} (w\,\partial_2\psi + z\,\partial_1\psi) \\
   &\quad \ge -C\int_0^T \sup_{x \in \mathbb{R}} \psi(x, t)\,dt.
   \end{aligned}
   $$
   Then, for $0 \le t_0 \le t_1 < T$ and $\tau = t_1 - t_0$,
   $$
   \begin{aligned}
   &\int_a^b w(x, t_1)\,dx \\
   &\quad \le \int_{a - \Lambda_0\tau}^{b + \Lambda_0\tau} w(x, t_0)\,dx + C\tau.
   \end{aligned}
   $$
:::

## 직관

두 해가 얼마나 다른지를 차의 절댓값의 적분으로 재면, 시간이 지나도 이 거리는 늘지 않습니다. 시작할 때 조금 다르면 끝까지 조금 다릅니다. 두 해가 시작할 때 같으면 끝까지 같으므로 유일성은 따름일 뿐입니다.

구간 $[a, b]$의 시각 $t$의 모습은 어디까지의 초깃값이 정할까요? 신호는 많아야 빠르기 $\Lambda$로 움직입니다. 그래서 $[a, b]$를 양쪽으로 $\Lambda t$만큼 넓힌 구간의 초깃값만 알면 충분합니다. 시공간에서 보면 위가 좁고 아래가 넓은 사다리꼴입니다. 증명은 이 사다리꼴 안에서 1이고 밖에서 0인 함수를 시험함수로 쓰는 것입니다. 옆면으로 빠져나가거나 들어오는 양은 $|F(u) - F(v)| \le \Lambda|u - v|$이므로, 옆면이 빠르기 $\Lambda$로 움직이면 들어오는 쪽이 빠져나가는 쪽을 넘지 못합니다.

차를 최댓값으로 재면 사정이 다릅니다. 충격파의 자리가 $\delta$만큼 어긋난 두 해의 차는 $\delta$가 아무리 작아도 최댓값이 충격파의 높이입니다. 적분으로 재면 높이와 $\delta$의 곱이어서, 자리가 조금 어긋난 것을 조금 다르다고 말해 줍니다.

## 증명

:::idea
크루시코프의 변수 겹치기로 얻은 부등식은 (7)의 가정과 같은 꼴이다. (7)은 빠르기 $\Lambda_0$으로 좁아지는 사다리꼴의 지시함수를 매끄럽게 한 것을 시험함수로 넣어 증명한다.
:::

:::hint
$\lambda$가 사다리꼴 안에서 $1$, 밖에서 $0$으로 줄어드는 함수이면 $w\,\partial_2\lambda + z\,\partial_1\lambda$의 부호는 무엇인가? $|z| \le \Lambda_0 w$를 쓴다.
:::

:::hint
(4)의 둘째 식은 약한 해의 시각 구간 꼴에서 $[-R, R]$에서 $1$인 시험함수를 쓰고 $R \to \infty$로 보낸다. 오차는 $|x| \ge R$인 곳의 $|u - v|$의 적분이다.
:::

:::proof
**(7).** $t_0 = t_1$이거나 $a = b$이면 분명하므로 $t_0 < t_1$, $a < b$라 하자. 먼저 $t_0 > 0$이라 한다. $\delta > 0$에 대하여
$$
\theta(s) = \int_s^\infty \varrho_{\delta/2}\Bigl(r - \frac{\delta}{2}\Bigr)\,dr
$$
로 둔다. $\varrho_{\delta/2}$는 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 $n = 1$의 핵이다. $\theta$는 매끄럽고 단조감소이며 $s \le 0$에서 $1$, $s \ge \delta$에서 $0$이다. $\mathbb{R}^2$에서
$$
\begin{aligned}
\theta_1(x, t) &= \theta\bigl(x - b - \Lambda_0(t_1 - t)\bigr), \\
\theta_2(x, t) &= \theta\bigl(a - \Lambda_0(t_1 - t) - x\bigr)
\end{aligned}
$$
로 두고 $\lambda = \theta_1\theta_2$라 한다. $\theta_1' \le 0$, $\theta_2' \le 0$을 각각 $\theta'$의 그 자리의 값이라 하면
$$
\begin{aligned}
\partial_2\lambda &= \Lambda_0(\theta_1'\theta_2 + \theta_1\theta_2'), \\
\partial_1\lambda &= \theta_1'\theta_2 - \theta_1\theta_2'
\end{aligned}
$$
이므로
$$
\begin{aligned}
w\,\partial_2\lambda + z\,\partial_1\lambda &= \theta_1'\theta_2(\Lambda_0 w + z) \\
&\quad + \theta_1\theta_2'(\Lambda_0 w - z) \\
&\le 0
\end{aligned}
$$
이다.

$\varepsilon > 0$이 작을 때
$$
\begin{aligned}
&\chi_\varepsilon(t) = \int_{-\infty}^t \bigl(\varrho_\varepsilon(r - t_0) \\
&\qquad - \varrho_\varepsilon(r - t_1)\bigr)\,dr
\end{aligned}
$$
는 $0$ 이상 $1$ 이하이고 $[t_0 - \varepsilon, t_1 + \varepsilon] \subseteq (0, T)$ 밖에서 $0$이다. 이 시각들에서 $\lambda(\cdot, t)$는 하나의 유계인 구간 밖에서 $0$이므로 $\psi(x, t) = \chi_\varepsilon(t)\lambda(x, t)$는 $0$ 이상인 $C_c^1(G_T)$의 원소이고, $\sup_x \psi(x, t) \le \chi_\varepsilon(t)$이다. $g_0(t) = \int_{\mathbb{R}} w(x, t)\lambda(x, t)\,dx$로 두면 가정과 위의 부호에서
$$
\int_0^T \chi_\varepsilon'(t)g_0(t)\,dt \ge -C\int_0^T \chi_\varepsilon(t)\,dt
$$
이다. 이어짐 (2), 곧 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 (2)와 (1)에 의해 $g_0$은 $t_0$과 $t_1$의 둘레에서 연속이므로, $\varepsilon \to 0$으로 보내면 $g_0(t_0) - g_0(t_1) \ge -C\tau$이다. $\lambda(\cdot, t_1)$은 $[a, b]$에서 $1$이고, $\lambda(\cdot, t_0)$은 $1$ 이하이며 $[a - \Lambda_0\tau - \delta, b + \Lambda_0\tau + \delta]$ 밖에서 $0$이므로
$$
\begin{aligned}
&\int_a^b w(x, t_1)\,dx \\
&\quad \le \int_{a - \Lambda_0\tau - \delta}^{b + \Lambda_0\tau + \delta} w(x, t_0)\,dx + C\tau
\end{aligned}
$$
이다. $w(\cdot, t_0)$이 유계이므로 $\delta \to 0$으로 보내면 된다. $t_0 = 0$일 때는 $0 < s < t_1$인 $s$에서의 부등식에서 오른쪽의 적분 구간을 $[a - \Lambda_0 t_1, b + \Lambda_0 t_1]$로 넓히고 $s \to 0$으로 보낸다. 이어짐 (2)의 (ii)에 의해 오른쪽이 수렴한다.

**(1), (3), (6).** $w = |u - v|$, $z = q_F(u, v)$라 하자. 이어짐 (1)에 의해 둘 다 $\mathfrak{B}_T$의 원소이고 $|z| \le \Lambda w$이며, [[kruzkov-doubling-of-variables|크루시코프의 변수 겹치기]]의 (1)에 의해 $C = 0$으로 (7)의 가정이 성립한다. $w = (u - v)^+$, $z = q_F^+(u, v)$도 그 항목의 (2)에 의해 그렇다. 그러므로 (6)의 두 부등식이 나오고, $t_0 = 0$인 경우가 (1)과 (3)의 부등식이다. 거의 $f \le g$이면 (3)의 오른쪽이 모든 $a$, $b$에서 $0$이므로 모든 $t$에서 거의 $u(\cdot, t) \le v(\cdot, t)$이다. (6)의 마지막 문장은 아래 (4)의 첫 부분을 $u(\cdot, t_0)$, $v(\cdot, t_0)$에서 시작하여 쓴 것이다.

**(2).** (1)의 오른쪽이 모든 $a$, $b$에서 $0$이다.

**(4).** (1)에서 $a = -R$, $b = R$로 두면 왼쪽은 $\int_{\mathbb{R}} |f - g|$ 이하이고, $R \to \infty$로 보내면 [[integral-on-an-open-set|열린집합 위의 적분]]의 (3)의 (i)에 의해 첫 부등식을 얻는다. 둘째 식을 보이자. $u$와 $v$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 (1)에 의해 약한 해이다. [[smooth-bump-functions|범프 함수]]의 (3)의 $0$에서 $1$까지의 이음 함수 $\sigma$로 $\varphi_R(x) = \sigma(R + 1 - x)\,\sigma(R + 1 + x)$를 만들면, $R \ge 1$일 때 $\varphi_R$은 $[-R, R]$에서 $1$, $[-R - 1, R + 1]$ 밖에서 $0$이고, $|\varphi_R'| \le c$인 수 $c$를 $R$에 관계없이 잡을 수 있다. [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]의 (3)을 $u$와 $v$에 쓰고 빼면
$$
\begin{aligned}
&\Bigl|\int_{\mathbb{R}} (u - v)(x, t)\varphi_R(x)\,dx \\
&\qquad - \int_{\mathbb{R}} (f - g)\varphi_R\Bigr| \\
&\le c\Lambda\int_0^t \int_{R \le |x| \le R + 1} \\
&\qquad |u - v|(x, s)\,dx\,ds \\
&\le c\Lambda t\int_{|x| \ge R - \Lambda t} |f - g|
\end{aligned}
$$
이다. 마지막 부등식은 (1)을 $[R, R + 1]$과 $[-R - 1, -R]$에 쓴 것이다($R > \Lambda t$). $f - g$가 절대적분가능하므로 $R \to \infty$일 때 오른쪽은 $0$으로 가고, 왼쪽의 두 적분은 각각 $\int_{\mathbb{R}} (u - v)(x, t)\,dx$와 $\int_{\mathbb{R}} (f - g)$로 간다.

**(5).** (i)은 (1)과 (3)이다. (ii)에서 $k$는 $f$의 값이므로 $[\alpha, \beta]$에 들고, 상수함수 $k$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 (4)에 의해 엔트로피 해이다. $[a, b]$가 그 열린구간과 만나지 않으면 $a - \Lambda t \ge \rho$이거나 $b + \Lambda t \le -\rho$이므로 $[a - \Lambda t, b + \Lambda t]$에서 $f$와 $k$는 많아야 한 점을 빼고 같고, (i)을 쓴다.
:::

## 예시와 반례

:::example[자리가 어긋난 두 충격파]
버거스 방정식에서 $x < t/2$이면 $1$, 아니면 $0$인 해와 그것을 오른쪽으로 $\delta$만큼 옮긴 해의 $L^1$ 거리는 모든 시각에서 $\delta$입니다. (4)의 첫 부등식이 등식으로 성립합니다.
:::

:::example[거리가 실제로 줄어드는 경우]
버거스 방정식에서 $f$가 $(-1, 0)$에서 $1$, $(0, 1)$에서 $-1$이고 나머지에서 $0$이라 합시다. $x = 0$에는 움직이지 않는 충격파가 있고, $x = -1$에서는 희박파 $\frac{x + 1}{t}$가, $x = 1$에서는 희박파 $\frac{x - 1}{t}$가 나옵니다. $0 < t \le 1$일 때 왼쪽 반은 $-1 < x < t - 1$에서 $\frac{x + 1}{t}$, $t - 1 \le x < 0$에서 $1$이므로 적분이 $1 - \frac{t}{2}$이고, $t \ge 1$이면 $\int_{-1}^0 \frac{x + 1}{t}\,dx = \frac{1}{2t}$입니다. 해 $0$과의 거리는
$$
\int_{\mathbb{R}} |u(x, t)|\,dx = \begin{cases} 2 - t & (t \le 1) \\ \dfrac{1}{t} & (t \ge 1) \end{cases}
$$
로 줄어듭니다. 부호를 살린 적분 $\int_{\mathbb{R}} u(x, t)\,dx$는 계속 $0$입니다. [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]에 의해 충격파의 왼쪽 값이 더 크므로 이 함수는 엔트로피 해입니다.
:::

:::counterexample[약한 해만으로는 축소가 아니다]
[[nonuniqueness-of-weak-solutions|약한 해가 유일하지 않은 예]]의 두 약한 해 $w_1$, $w_2$는 초깃값이 같지만 시각 $t$에서 $\int_{\mathbb{R}} |w_1 - w_2|\,dx = 2\int_0^{t/2} \frac{x}{t}\,dx = \frac{t}{4}$입니다. (2)에서 엔트로피 해라는 조건을 뺄 수 없습니다.
:::

:::example[넓힌 구간을 줄일 수 없다]
$F(s) = cs$이고 $c > 0$이면 $u(x, t) = f(x - ct)$이고 $\Lambda = c$입니다. $[a, b]$의 시각 $t$의 값은 $[a - ct, b - ct]$의 초깃값이 정합니다. 왼쪽으로 $\Lambda t$만큼 넓히는 것을 줄이면 (5)는 거짓이 됩니다. $c < 0$이면 오른쪽이 그렇습니다.
:::

## 확인 질문

:::check[$F$가 상수함수이면 (1)은 무엇을 말하는가?]
$\Lambda = 0$으로 둘 수 있으므로 모든 구간에서 $\int_a^b |u - v|(x, t)\,dx \le \int_a^b |f - g|$입니다. $v$로 시각에 따라 변하지 않는 해 $f(x)$를 잡으면 $u(\cdot, t)$는 $f$와 거의 같습니다.
:::

:::check[$f$가 유계인 구간 밖에서 $0$이면 $\int_{\mathbb{R}} u(x, t)\,dx$는 시각에 따라 어떻게 되는가?]
변하지 않습니다. $v = 0$으로 (4)의 둘째 식을 씁니다. 충격파가 생겨도 전체의 양은 보존됩니다. $\int_{\mathbb{R}} |u|$는 늘지 않고, 위의 예처럼 줄어들 수 있습니다.
:::
