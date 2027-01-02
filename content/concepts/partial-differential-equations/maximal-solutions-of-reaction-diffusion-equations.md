---
title: 최대 존재 시각과 폭발의 양자택일
title_en: "Maximal Solutions of Reaction–Diffusion Equations and the Blow-up Alternative"
aliases: [반응확산 방정식의 최대 존재 시각, 반응확산 방정식의 최대 해, 반응확산 방정식의 폭발의 양자택일, blow-up alternative for reaction-diffusion equations, maximal existence time of a reaction-diffusion equation]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35K58", "35B44", "35B60"]
level: grad
summary: 반응확산 방정식의 해는 더 이을 수 없을 때까지 정확히 한 방법으로 이어지고, 그 끝이 유한한 시각이면 해의 크기의 상한은 그 시각으로 가면서 한없이 커진다. 반응의 크기를 누르는 상미분방정식의 해가 있는 동안에는 해도 있으며, 최대 존재 시각은 처음 값이 조금 바뀌어도 갑자기 짧아지지 않는다.
requires: [mild-solutions-of-reaction-diffusion-equations, regularity-and-limits-of-reaction-diffusion-solutions, reaction-diffusion-equation, comparison-for-semilinear-heat-equations, mean-value-theorem, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, second-derivative-test, interior-extremum, real-power]
proof: full
sources:
  - ref: castillo-freire-loayza-abstract-semilinear-heat
    loc: "2절 Proposition 3 과 그 증명 (pp.9–10)"
    checked: original
    note: "출처의 Proposition 3 은 일반 반군의 방정식에서 0 이상인 최대 해가 하나 있고, 그 끝이 유한하면 크기의 상한이 무한대로 간다는 것이다. 출처의 증명은 크기가 눌린 시각의 열에서 다시 출발한다. 이 항목의 (1), (2)는 ℝⁿ 의 연립방정식에 대한 같은 주장이고, 존재 시간이 크기만으로 정해진다는 것을 써서 시각 하나로 말한다. (3)–(5)의 진술과 증명은 이 사이트에서 썼다."
  - ref: meglioli-punzo-semigroup-criteria
    loc: "3절 Proposition 3.2 (p.13), Remark 3.4 (p.14)"
    checked: original
    note: "Proposition 3.2 는 열핵이 있는 공간에서 0 이상인 최대 해가 하나 있고 끝나는 시각이 유한하면 크기가 무한대로 간다는 것으로, (1), (2)와 같은 꼴이다. Remark 3.4 는 거듭제곱 반응항에서 폭발 시각을 위에서 누르는 조건을 적는다. 예시 '두 상수 사이에 놓인 처음 값'의 위쪽 한계는 이 조건에서 지수를 2 로 둔 것과 같은 수이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $m$은 자연수이고 $f : \mathbb{R}^m \to \mathbb{R}^m$은 국소 립시츠, $d_1, \dots, d_m > 0$이며 $u_0 : \mathbb{R}^n \to \mathbb{R}^m$은 유계인 연속함수이다. $|y| = \max_i |y_i|$, 국소 립시츠, 수 $T(M)$, $[0, T]$에서의 적분방정식의 해는 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 것이고, 방정식은 [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u) \quad (1 \le i \le m)
$$
이다. 시각 $t$마다 $\lVert u(t) \rVert_\infty = \sup_{x \in \mathbb{R}^n} |u(x, t)|$로 쓴다. 처음 값이 $u_0$인 적분방정식의 해가 $[0, T]$에서 있는 $T > 0$ 전체의 상한을 $T^* = T^*(u_0) \in (0, \infty]$라 하고 $u_0$의 **최대 존재 시각**(maximal existence time)이라 한다.

1. (**최대 해**) 함수 $u : \mathbb{R}^n \times [0, T^*) \to \mathbb{R}^m$이 정확히 하나 있어, $0 < T < T^*$인 모든 $T$에서 $u$를 $\mathbb{R}^n \times [0, T]$로 제한한 것이 처음 값이 $u_0$인 적분방정식의 해이다. 이 $u$를 **최대 해**(maximal solution)라 한다. $u$는 $\mathbb{R}^n \times (0, T^*)$에서 [[regularity-and-limits-of-reaction-diffusion-solutions|고전적 해]]이다. $0 < \tau < T^*$이면 $T^*(u(\cdot, \tau)) = T^*(u_0) - \tau$이다($T^* = \infty$이면 둘 다 $\infty$).
2. (**폭발의 양자택일**) $T^* < \infty$이면 $t \to T^*$일 때 $\lVert u(t) \rVert_\infty \to \infty$이다. 더 자세히, $M > 0$이고 $0 \le t < T^*$인 시각 $t$에서 $\lVert u(t) \rVert_\infty \le M$이면 $T^* > t + T(M)$이다. 따라서 $[0, T^*)$에서 $|u|$가 유계이면 $T^* = \infty$이다. $T^* < \infty$일 때 해가 유한한 시각에 **폭발한다**(blow up)고 한다.
3. (**상미분방정식의 장벽**) $g : [0, \infty) \to [0, \infty)$가 국소 립시츠이고 모든 $y \in \mathbb{R}^m$에서 $|f(y)| \le g(|y|)$라 하자. $M \ge 0$이고 $|u_0| \le M$이며, $y : [0, S) \to \mathbb{R}$가 $y' = g(y)$, $y(0) = M$의 해라 하자($0 < S \le \infty$). 그러면 $S \le T^*$이고 $\mathbb{R}^n \times [0, S)$에서
   $$
   |u(x, t)| \le y(t)
   $$
   이다.
4. (**최대 존재 시각은 갑자기 짧아지지 않는다**) $0 < T < T^*(u_0)$이라 하자. 실수 $\eta > 0$과 $C$가 있어, 유계인 연속함수 $v_0 : \mathbb{R}^n \to \mathbb{R}^m$이 $\lVert v_0 - u_0 \rVert_\infty \le \eta$를 만족하면 $T^*(v_0) > T$이고, 그 최대 해 $v$는 $\mathbb{R}^n \times [0, T]$에서
   $$
   |v - u| \le C\,\lVert v_0 - u_0 \rVert_\infty
   $$
   를 만족한다.
5. (**거듭제곱 꼴의 반응항**) $p > 1$이고 모든 $y$에서 $|f(y)| \le |y|^p$이라 하자($0^p = 0$으로 둔다). $T^* < \infty$이면 $0 \le t < T^*$에서
   $$
   \begin{aligned}
   &\lVert u(t) \rVert_\infty \\
   &\quad \ge \bigl((p - 1)(T^* - t)\bigr)^{-1/(p - 1)}
   \end{aligned}
   $$
   이다. 특히 $|u_0| \le M$, $M > 0$이면 $T^* \ge \dfrac{1}{(p - 1)M^{p - 1}}$이다.
:::

:::english
Let $n, m$ be natural numbers, $f : \mathbb{R}^m \to \mathbb{R}^m$ locally Lipschitz, $d_1, \dots, d_m > 0$, and $u_0 : \mathbb{R}^n \to \mathbb{R}^m$ bounded and continuous. The size $|y| = \max_i |y_i|$, the number $T(M)$ and mild solutions on $[0, T]$ are those of the item on mild solutions; the equation is $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$. Write $\lVert u(t) \rVert_\infty = \sup_x |u(x, t)|$. The supremum $T^* = T^*(u_0) \in (0, \infty]$ of all $T > 0$ for which there is a mild solution on $[0, T]$ with initial value $u_0$ is the **maximal existence time** of $u_0$.

1. (**Maximal solution**) There is exactly one $u : \mathbb{R}^n \times [0, T^*) \to \mathbb{R}^m$ whose restriction to $\mathbb{R}^n \times [0, T]$ is the mild solution with initial value $u_0$ for every $0 < T < T^*$; it is called the **maximal solution**, and it is a classical solution on $\mathbb{R}^n \times (0, T^*)$. If $0 < \tau < T^*$, then $T^*(u(\cdot, \tau)) = T^*(u_0) - \tau$ (both are $\infty$ if $T^* = \infty$).
2. (**Blow-up alternative**) If $T^* < \infty$, then $\lVert u(t) \rVert_\infty \to \infty$ as $t \to T^*$. More precisely, if $M > 0$ and $\lVert u(t) \rVert_\infty \le M$ at some $0 \le t < T^*$, then $T^* > t + T(M)$. Hence $T^* = \infty$ if $|u|$ is bounded on $[0, T^*)$. If $T^* < \infty$ the solution is said to **blow up** in finite time.
3. (**Barriers from ordinary differential equations**) Let $g : [0, \infty) \to [0, \infty)$ be locally Lipschitz with $|f(y)| \le g(|y|)$ for all $y \in \mathbb{R}^m$, let $M \ge 0$, $|u_0| \le M$, and let $y : [0, S) \to \mathbb{R}$ solve $y' = g(y)$, $y(0) = M$ ($0 < S \le \infty$). Then $S \le T^*$ and $|u(x, t)| \le y(t)$ on $\mathbb{R}^n \times [0, S)$.
4. (**The maximal time does not drop suddenly**) Let $0 < T < T^*(u_0)$. There are reals $\eta > 0$ and $C$ such that for bounded continuous $v_0$ with $\lVert v_0 - u_0 \rVert_\infty \le \eta$ we have $T^*(v_0) > T$, and its maximal solution $v$ satisfies $|v(x, t) - u(x, t)| \le C\lVert v_0 - u_0 \rVert_\infty$ on $\mathbb{R}^n \times [0, T]$.
5. (**Power-type reaction terms**) Let $p > 1$ and $|f(y)| \le |y|^p$ for all $y$ (with $0^p = 0$). If $T^* < \infty$, then $\lVert u(t) \rVert_\infty \ge ((p - 1)(T^* - t))^{-1/(p - 1)}$ for $0 \le t < T^*$. In particular $T^* \ge \frac{1}{(p - 1)M^{p - 1}}$ if $|u_0| \le M$, $M > 0$.
:::

## 직관

짧은 시간의 해가 있다는 정리를 되풀이하면 해를 조금씩 더 이어 갈 수 있습니다. 한 번에 이을 수 있는 시간은 지금 해의 크기만으로 정해집니다. 그러니 해의 크기가 어떤 $M$ 아래에 머무는 동안에는 늘 같은 길이만큼 더 나아갈 수 있고, 유한한 시각에서 멈출 수가 없습니다.

해가 정말로 어떤 시각을 넘지 못한다면 크기가 눌려 있지 않은 것입니다. 이것은 "가끔 커진다"보다 강한 말입니다. 끝나는 시각에 가까운 때에 크기가 한 번이라도 $M$ 이하이면 그 자리에서 다시 출발해 끝을 넘을 수 있으므로, 끝에 가까워지면 크기는 언제나 $M$보다 커야 합니다.

크기를 누르는 가장 쉬운 방법은 확산을 잊는 것입니다. 확산은 가장 큰 값을 더 키우지 않습니다. 그래서 가장 큰 값은 반응만으로 자라는 상미분방정식의 해를 앞지르지 못합니다.

## 증명

:::idea
(1)과 (2)는 존재 시간 $T(M)$이 처음 값의 크기만으로 정해진다는 것과 잇기에서 나온다. (3)은 $|u_i| - y$에 시간의 무게 $e^{-\lambda t}$를 곱하고 멀리서 커지는 함수를 조금 뺀 것이 최대가 되는 점에서 방정식을 견주어 보인다.
:::

:::hint
(2)에서 $T^*$에 가까운 시각 $t$에 $\lVert u(t) \rVert_\infty \le M$이라고 하자. 그 시각에서 다시 출발하면 얼마나 갈 수 있는가?
:::

:::hint
전체 공간에서는 최댓값이 없을 수 있다. $q(x) = \sqrt{1 + \lVert x \rVert^2}$은 멀리서 한없이 커지지만 라플라시안은 $0$과 $n$ 사이이다.
:::

:::proof
**1의 증명.** 적분방정식의 해의 (1)에 의해 $T^* > 0$이다. $0 < T < T^*$이면 $T < T'$이고 $[0, T']$에서 해가 있는 $T'$이 있다. 이것을 $[0, T]$로 제한하면 $[0, T]$에서의 해이고, 그 (2)에 의해 서로 다른 $T$의 해들은 겹치는 곳에서 같다. 그래서 한 함수 $u$가 정해지고, 유일성도 그 (2)이다. 고전적 해라는 것은 [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 (1)이다.

$0 < \tau < T^*$라 하자. $\tau < T < T^*$이면 적분방정식의 해의 (4)의 (i)에 의해 $u(\cdot, \tau)$에서 출발하는 해가 $[0, T - \tau]$에서 있다. 거꾸로 $u(\cdot, \tau)$에서 출발하는 해가 $[0, T_1]$에서 있으면 그 (4)의 (ii)에 의해 $u_0$에서 출발하는 해가 $[0, \tau + T_1]$에서 있다. 상한을 견주면 마지막 주장이 나온다.

**2의 증명.** $0 \le t < T^*$이고 $\lVert u(t) \rVert_\infty \le M$이라 하자. 적분방정식의 해의 (1)에 의해 $u(\cdot, t)$에서 출발하는 해 $v$가 $[0, T(M)]$에서 있고 $|v| \le M + 1$이다. 잇기에 의해 $u_0$에서 출발하는 해가 $[0, t + T(M)]$에서 있으므로 $t + T(M) \le T^*$이다. 등호이면 이어 얻은 해는 $[0, T^*]$에서의 해이고, 그 마지막 시각의 값에서 다시 짧은 시간을 이을 수 있으므로 $T^*$의 뜻에 어긋난다. 따라서 $t + T(M) < T^*$이다.

$T^* < \infty$이고 $M > 0$이라 하자. $t > T^* - T(M)$인 모든 $t \in [0, T^*)$에서는 방금 보인 것에 의해 $\lVert u(t) \rVert_\infty > M$이다. $M$은 임의이므로 $\lVert u(t) \rVert_\infty \to \infty$이다.

**3의 증명.** 먼저 $0 < T < \min(S, T^*)$라 하고 $[0, T]$에서 부등식을 보인다. $g \ge 0$이므로 $y$는 감소하지 않고 $0 \le M \le y(t) \le y(T)$이다. $[0, T]$에서 $|u| \le B$이고 $y(T) \le B$인 $B > 0$을 잡고, $g$의 $[0, B]$ 위의 립시츠 상수를 $L$이라 하자. $q(x) = \sqrt{1 + \lVert x \rVert^2}$이라 하면
$$
\partial_iq = \frac{x_i}{q}, \qquad \operatorname{lap} q = \frac{n}{q} - \frac{\lVert x \rVert^2}{q^3}
$$
이고, $q \ge 1$과 $nq^2 \ge \lVert x \rVert^2$에서 $0 \le \operatorname{lap} q \le n$이다. $d = \max_i d_i$, $\lambda > L + nd$로 두고 $\varepsilon > 0$이라 하자. $i \in \{1, \dots, m\}$과 부호 $\sigma \in \{1, -1\}$마다
$$
\begin{aligned}
\Theta_{i,\sigma}(x, t) &= e^{-\lambda t}\bigl(\sigma u_i(x, t) - y(t)\bigr) \\
&\quad - \varepsilon q(x)
\end{aligned}
$$
라 하자. 모든 $i$, $\sigma$, $(x, t)$에서 $\Theta_{i,\sigma} \le 0$임을 보이면 된다. 그러면 $\varepsilon \to 0$으로 보내어 $|u_i| \le y$를 얻는다.

어떤 값이 양수라고 하자. $\Theta_{i,\sigma} \le B - \varepsilon q$이므로 양수인 값은 어떤 [[heine-borel-in-rn|콤팩트 집합]] $C(0, a) \times [0, T]$ 안에서만 나온다. 그래서 유한 개의 연속함수 $\Theta_{i,\sigma}$의 값 가운데 가장 큰 값 $\mu > 0$이 어떤 $i$, $\sigma$와 점 $(x_1, t_1)$에서 [[extreme-value-theorem-for-compact-spaces|나온다]]. $v = \sigma u_i$로 쓰자. $t = 0$에서는 $\Theta_{i,\sigma} \le M - y(0) - \varepsilon q < 0$이므로 $t_1 > 0$이다.
$$
\psi(x, t) = y(t) + e^{\lambda t}\bigl(\mu + \varepsilon q(x)\bigr)
$$
로 두면 $\mathbb{R}^n \times [0, T]$에서 $\sigma'u_k \le \psi$가 모든 $k$와 부호 $\sigma'$에서 성립하고, $(x_1, t_1)$에서 $v = \psi$이다. 따라서 이 점에서 $|u(x_1, t_1)| = v(x_1, t_1) = \psi(x_1, t_1)$이다. 이 값을 $s$라 하자. $y(t_1) < s \le B$이다.

$\psi - v$는 시각 $t_1$에 $x = x_1$에서 극소이므로 좌표축마다 [[interior-extremum|극값에서 미분계수는 0 이라는 정리]]와 [[second-derivative-test|이계도함수 판정법]]의 (3)을 쓰면 $\operatorname{lap}(\psi - v) \ge 0$이고, 따라서 $\operatorname{lap} v \le \operatorname{lap}\psi \le ne^{\lambda t_1}\varepsilon$이다. 둘째 부등식에는 $\operatorname{lap} q \le n$을 썼다. 또 $t \le t_1$에서 $(\psi - v)(x_1, t) \ge 0 = (\psi - v)(x_1, t_1)$이므로 $\partial_t\psi \le \partial_tv$이다. 그러므로 $(x_1, t_1)$에서
$$
\begin{aligned}
&g(y(t_1)) + \lambda e^{\lambda t_1}(\mu + \varepsilon q) \\
&\quad = \partial_t\psi \le \partial_tv \\
&\quad = d_i\operatorname{lap} v + \sigma f_i(u) \\
&\quad \le nd\,e^{\lambda t_1}\varepsilon + g(s) \\
&\quad \le nd\,e^{\lambda t_1}\varepsilon + g(y(t_1)) \\
&\qquad + Le^{\lambda t_1}(\mu + \varepsilon q)
\end{aligned}
$$
이다. $\varepsilon \le \mu + \varepsilon q$이므로 $\lambda(\mu + \varepsilon q) \le (nd + L)(\mu + \varepsilon q)$이고, 이것은 $\lambda$를 잡은 데 어긋난다.

이제 $S \le T^*$를 보인다. $T^* < S$라 하자. 방금 보인 것에 의해 $[0, T^*)$에서 $|u| \le y(T^*)$이므로 (2)에 어긋난다.

**4의 증명.** $[0, T]$에서 $|u| \le B$라 하고 $\mathcal{L} = \mathcal{L}_{B + 1}$, $|y| \le B + 1$에서 $|f(y)|$의 최댓값을 $A$, $C = 2e^{2\mathcal{L}T}$, $\eta = \frac{1}{2C}$이라 하자. $\lVert v_0 - u_0 \rVert_\infty \le \eta$이고 $v$가 $v_0$의 최대 해라 하자.
$$
\begin{aligned}
I &= \{t \in [0, T] : t < T^*(v_0), \\
&\qquad \mathbb{R}^n \times [0, t]\text{에서 } |v - u| \le 1\}
\end{aligned}
$$
이라 하고 $\sigma = \sup I$라 하자. $C \ge 2$이므로 $\eta \le \frac{1}{4}$이고 $0 \in I$이다. $t \in I$, $t > 0$이면 $[0, t]$에서 $|u|, |v| \le B + 1$이므로 적분방정식의 해의 (3)에 의해 그곳에서
$$
|v - u| \le C\,\lVert v_0 - u_0 \rVert_\infty \le \frac{1}{2} \quad (\ast)
$$
이다. 따라서 $(\ast)$는 $0 \le t < \sigma$에서 성립한다($\sigma = 0$이면 조건이 없다).

$T^*(v_0) \le \sigma$이면 $I$의 뜻에서 $T^*(v_0) = \sigma \le T$이고, $[0, T^*(v_0))$에서 $|v| \le B + 1$이 되어 (2)에 어긋난다. 그러므로 $\sigma < T^*(v_0)$이고, 연속이므로 $(\ast)$는 $t = \sigma$에서도 성립한다($\sigma = 0$이면 $\eta \le \frac{1}{4}$이다).

$\sigma < T$라고 하자. $\sigma < \sigma_1 < \min(T, T^*(v_0))$인 $\sigma_1$을 잡으면 $[0, \sigma_1]$에서 $|u|$와 $|v|$는 유계이므로, $|f(u)|, |f(v)| \le A_1$인 $A_1$이 있다. 시각 $\sigma$에서 다시 시작한 두 적분방정식을 빼면 $0 \le t \le \sigma_1 - \sigma$에서
$$
|(v - u)(x, \sigma + t)| \le \frac{1}{2} + 2A_1t
$$
이다. $t$가 작으면 오른쪽은 $1$ 이하이므로 $\sigma$보다 큰 수가 $I$에 들어 모순이다. 따라서 $\sigma = T < T^*(v_0)$이고 $(\ast)$가 $[0, T]$에서 성립한다.

**5의 증명.** $g(s) = s^p$은 $[0, \infty)$에서 연속미분가능하므로([[real-power|양수의 실수 거듭제곱]], $0$에서의 미분계수는 $p > 1$이므로 $0$이다) [[mean-value-theorem|평균값 정리]]에 의해 국소 립시츠이다. $0 \le t < T^*$이고 $M = \lVert u(t) \rVert_\infty$라 하자. $M > 0$이면
$$
y(s) = \bigl(M^{1 - p} - (p - 1)s\bigr)^{-1/(p - 1)}
$$
은 $0 \le s < \frac{M^{1 - p}}{p - 1}$에서 $y' = y^p$, $y(0) = M$의 해이다. $u(\cdot, t)$에서 출발하는 해에 (3)을 쓰고 (1)의 마지막 문장을 쓰면
$$
T^* - t \ge \frac{M^{1 - p}}{p - 1}
$$
이고, 정리하면 주장이다. $M = 0$이면 $y = 0$이 모든 시각의 해이므로 (3)에 의해 $T^* = \infty$이고 가정에 어긋난다. 마지막 문장은 $\lVert u_0 \rVert_\infty > 0$일 때 $t = 0$으로 둔 것에서 나온다. $u_0 = 0$이면 방금 본 것처럼 $T^* = \infty$이다.
:::

## 예시와 반례

:::example[두 상수 사이에 놓인 처음 값]
$f(s) = s^2$이고 모든 $x$에서 $0 < a \le u_0(x) \le b$라 합시다. (5)에서 $p = 2$로 두면 $T^* \ge \frac{1}{b}$입니다. 한편 [[comparison-for-semilinear-heat-equations|반응항이 있는 방정식의 비교 원리]]의 (4)에 의해 $[0, T]$에서 해가 있으면 $aT < 1$이므로 $T^* \le \frac{1}{a}$입니다. 합치면
$$
\frac{1}{b} \le T^* \le \frac{1}{a}
$$
입니다. $u_0$이 상수 $b$이면 $u = \frac{b}{1 - bt}$이고 $T^* = \frac{1}{b}$이며, 모든 $t$에서 $\lVert u(t) \rVert_\infty = \frac{1}{T^* - t}$입니다. (5)의 부등식이 등식이 되는 경우입니다.
:::

:::example[상미분방정식의 장벽이 주는 시간]
$m = 2$이고 $f(y) = (y_2^2, y_1)$이라 하자. $|f(y)| \le \max(|y|^2, |y|)$이므로 $g(s) = s^2 + s$로 둘 수 있습니다. $y' = y^2 + y$, $y(0) = 1$의 해는
$$
y(t) = \frac{e^t}{2 - e^t}
$$
이고 $t = \ln 2 \approx 0.693$에서 한없이 커집니다. (3)에 의해 $|u_0| \le 1$인 모든 처음 값에서 $T^* \ge \ln 2$입니다. 두 확산계수가 무엇이든 그렇습니다.
:::

:::counterexample[크기가 한없이 커진다고 모두 폭발은 아니다]
$f(s) = s$이고 $u_0 = 1$이면 $u(x, t) = e^t$이고 $T^* = \infty$입니다. $t \to \infty$일 때 $\lVert u(t) \rVert_\infty \to \infty$이지만 유한한 시각에 폭발하지 않습니다. (2)는 $T^* < \infty$이면 크기가 한없이 커진다는 말이고, 거꾸로 크기가 한없이 커지면 $T^* < \infty$라는 말이 아닙니다.
:::

:::counterexample[장벽이 폭발해도 해는 폭발하지 않을 수 있다]
$f(s) = -s^3$이면 $|f(s)| \le |s|^3$이므로 (5)는 $|u_0| \le M$일 때 $T^* \ge \frac{1}{2M^2}$만을 줍니다. 그러나 비교 원리의 (3)을 $\alpha = -M$, $\beta = M$으로 쓰면 해가 있는 동안 $|u| \le M$이고, (2)에 의해 $T^* = \infty$입니다. (3)과 (5)는 $f$의 크기만 보고 부호를 보지 않기 때문에 이 차이를 놓칩니다.
:::

## 확인 질문

:::check[$|f(y)| \le a + b|y|$인 실수 $a \ge 0$, $b > 0$이 있으면 $T^*$에 대해 무엇을 알 수 있습니까?]
$g(s) = a + bs$로 두면 $y' = a + by$, $y(0) = M$의 해는 $y(t) = \bigl(M + \frac{a}{b}\bigr)e^{bt} - \frac{a}{b}$이고 모든 시각에서 있습니다. (3)에서 $S = \infty$이므로 모든 처음 값에서 $T^* = \infty$이고 $|u(x, t)| \le y(t)$입니다.
:::

:::check[(4)에 의해 처음 값이 조금 바뀌어도 $T^*$는 갑자기 짧아지지 않습니다. 그렇다면 $T^*(u_0) < \infty$일 때 $u_0$에 가까운 $v_0$의 최대 존재 시각이 $T^*(u_0)$보다 훨씬 길 수는 없다는 것도 (4)에서 나옵니까?]
나오지 않습니다. (4)는 아래쪽의 말뿐입니다. $T < T^*(u_0)$인 $T$마다 가까운 $v_0$에서 $T^*(v_0) > T$라고 할 뿐이고, $T^*(v_0)$의 위쪽의 한계는 말하지 않습니다. 그런 한계를 얻으려면 해가 커진다는 것을 보이는 다른 논증이 있어야 합니다.
:::
