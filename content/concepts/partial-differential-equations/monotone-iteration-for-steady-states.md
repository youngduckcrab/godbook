---
title: 단조 반복법
title_en: Monotone Iteration for Steady States
aliases: [단조 반복법으로 정상해 구하기, 브라투 문제, 겔판트 문제, monotone iteration method, method of sub- and supersolutions, Bratu problem]
kind: method
field: partial-differential-equations
msc: ["34B15", "34B27", "35K57", "65L10"]
level: grad
summary: "구간 위의 비선형 경계값 문제를, 아랫해와 윗해 사이에서 선형 문제를 되풀이해 풀어 구한다. 위에서 시작하면 가장 큰 해로, 아래에서 시작하면 가장 작은 해로 고르게 수렴한다. 오차가 줄어드는 비율을 적고, 지수 반응항의 문제에서 이 방법이 찾는 해와 찾지 못하는 해를 가른다."
requires: [reaction-diffusion-equation, green-function-of-a-dirichlet-problem, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, dini-theorem, limits-of-monotone-functions, monotone-convergence-theorem, recursion-theorem, second-derivative-test, integration-by-parts, mean-value-theorem, uniform-convergence-and-integral, time-map-for-steady-states]
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "5.4.2절 Picard iteration 문단 (p.454). 시간 방정식의 것은 5.1.6절 (p.425)"
    checked: original
    note: "출처는 차분한 비선형 경계값 문제에서 계수와 오른쪽에 앞 단계의 값을 넣고 삼중대각 연립방정식을 되풀이해 푸는 것을 Picard iteration 이라 한다. 여기서는 차분하기 전의 미분방정식에서, 양변에 κ₀u 를 더해 순서가 지켜지게 한 꼴을 다룬다. (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\ell > 0$이고 $J \subseteq \mathbb{R}$는 구간이며 $f : [0, \ell] \times J \to \mathbb{R}$는 연속이다. 경계값 문제
$$
\begin{gathered}
-u'' = f(x, u) \quad (0 < x < \ell), \\
u(0) = u(\ell) = 0
\end{gathered}
\qquad (\mathrm{P})
$$
의 **해**는 $[0, \ell]$에서 연속이고 $J$에서 값을 가지며 $(0, \ell)$에서 두 번 미분가능하고 (P)를 만족하는 함수이다. $[0, \ell]$에서 연속이고 $J$에서 값을 가지며 $(0, \ell)$에서 두 번 미분가능한 함수 $V$가
$$
\begin{gathered}
-V'' \le f(x, V) \quad (0 < x < \ell), \\
V(0) \le 0, \quad V(\ell) \le 0
\end{gathered}
$$
을 만족하면 (P)의 **아랫해**(subsolution), 세 부등호를 모두 뒤집은 것을 만족하면 **윗해**(supersolution)라 한다.

$\underline{V} \le \overline{V}$인 아랫해 $\underline{V}$와 윗해 $\overline{V}$가 있고, $I_* = [\min\underline{V}, \max\overline{V}] \subseteq J$이며, $\kappa_0 \ge 0$이 있어 모든 $x \in [0, \ell]$에서
$$
g(x, s) = f(x, s) + \kappa_0s
$$
가 $s \in I_*$의 단조증가함수라 하자.

- **쓸 수 있는 때.** 순서가 맞는 아랫해와 윗해를 찾았고, $f$가 $u$에 대해 너무 가파르게 줄어들지 않아 위의 $\kappa_0$이 있을 때. $\partial f/\partial s$가 $[0, \ell] \times I_*$에서 연속이면 $\kappa_0$은 언제나 있다.
- **첫째 단계.** 아랫해와 윗해를 찾는다. 상수, $x(\ell - x)$의 상수배, $\sin(\pi x/\ell)$의 작은 배를 먼저 넣어 본다.
- **둘째 단계.** $g$가 단조증가가 되는 $\kappa_0$ 가운데 되도록 작은 것을 잡는다((3)).
- **셋째 단계.** $V_0 = \overline{V}$나 $V_0 = \underline{V}$에서 시작하여 선형 문제
  $$
  \begin{gathered}
  -V_{j+1}'' + \kappa_0V_{j+1} = g(x, V_j), \\
  V_{j+1}(0) = V_{j+1}(\ell) = 0
  \end{gathered}
  $$
  을 되풀이해 푼다.
- **넷째 단계.** 위에서 내려온 열과 아래에서 올라온 열의 차를 본다. 그 사이에 있는 해는 모두 두 열 사이에 끼인다((2)).
- **안 되는 때.** 아랫해가 윗해보다 위에 있을 때, 순서가 지켜지지 않는 연립방정식일 때, 아랫해와 윗해 사이의 가장 큰 해도 가장 작은 해도 아닌 해를 찾을 때((4)). $\kappa_0$을 너무 작게 잡으면 순서가 깨지고 발산할 수 있다.

다음이 성립한다.

1. (**선형 문제**) $\kappa_0 > 0$이면 $\mu = \sqrt{\kappa_0}$으로, $0 \le x \le y \le \ell$에서
   $$
   \begin{aligned}
   &G(x, y) \\
   &\ = \frac{\sinh(\mu x)\sinh(\mu(\ell - y))}{\mu\sinh(\mu\ell)}
   \end{aligned}
   $$
   로 두고, $\kappa_0 = 0$이면 $G(x, y) = x(\ell - y)/\ell$로 두며, 두 경우 모두 $G(y, x) = G(x, y)$로 넓힌다. $G \ge 0$이고, 연속인 $r : [0, \ell] \to \mathbb{R}$에 대하여 $-w'' + \kappa_0w = r$, $w(0) = w(\ell) = 0$의 해는
   $$
   w(x) = \int_0^\ell G(x, y)r(y)\,dy
   $$
   하나뿐이고 $|w'| \le \ell\max|r|$이다. 또 $[0, \ell]$에서 연속이고 $(0, \ell)$에서 두 번 미분가능한 $w$가 $-w'' + \kappa_0w \ge 0$, $w(0) \ge 0$, $w(\ell) \ge 0$을 만족하면 $w \ge 0$이다.
2. (**수렴**) $V_0 = \overline{V}$에서 시작한 열은 $\overline{V} = V_0 \ge V_1 \ge V_2 \ge \cdots \ge \underline{V}$이고 (P)의 해 $U_{\max}$로 고르게 수렴한다. $V_0 = \underline{V}$에서 시작한 열은 단조증가하며 해 $U_{\min}$으로 고르게 수렴한다. $\underline{V} \le U \le \overline{V}$인 모든 해 $U$에서 $U_{\min} \le U \le U_{\max}$이다.
3. (**빠르기와 유일성**) 여기에 더해 $q_0 \ge 0$이 있어 모든 $x$와 $s, s' \in I_*$에서 $|g(x, s) - g(x, s')| \le q_0|s - s'|$이고
   $$
   \theta = \frac{q_0}{\kappa_0 + (\pi/\ell)^2} < 1
   $$
   이라 하자. 그러면 $\underline{V}$와 $\overline{V}$ 사이의 해 $U$는 하나뿐이다. $[0, \ell]$에서 연속인 $w$에 대하여 $\mathcal{N}(w) = \sup_{0 < x < \ell}|w(x)|/\sin(\pi x/\ell)$로 두면, (2)의 어느 열에서나 $j \ge 1$일 때 $\mathcal{N}(V_j - U)$는 유한하고
   $$
   \begin{aligned}
   &\mathcal{N}(V_{j+1} - U) \le \theta\,\mathcal{N}(V_j - U), \\
   &\mathcal{N}(V_{j+1} - U) \\
   &\quad \le \frac{\theta}{1 - \theta}\,\mathcal{N}(V_{j+1} - V_j)
   \end{aligned}
   $$
   이다.
4. (**지수 반응항**) $\lambda > 0$이고 (P)가 $-u'' = \lambda e^u$, $\ell = 1$이라 하자. $z_* > 0$을 $z\tanh z = 1$의 하나뿐인 양의 근, $\lambda_* = 8(z_*^2 - 1)$이라 하면 $z_* \approx 1.19968$, $\lambda_* \approx 3.51383$이다.
   - (i) (해) $z > 0$이고 $z/\cosh z = \sqrt{\lambda/8}$일 때
     $$
     \frac{u_z(x)}{2} = \ln\frac{\cosh z}{\cosh(z(1 - 2x))}
     $$
     는 해이고, 모든 해가 이 꼴이다. $0 < \lambda < \lambda_*$이면 해는 둘이고 $(0, 1)$에서 $U_1 < U_2$이며, $\lambda = \lambda_*$이면 하나, $\lambda > \lambda_*$이면 없다.
   - (ii) (포물선 윗해) $K > 0$일 때 $Kx(1 - x)/2$가 윗해인 것은 정확히 $K \ge \lambda e^{K/8}$일 때이다. 이런 $K$가 있는 것은 정확히 $\lambda \le 8/e \approx 2.943$일 때이다.
   - (iii) (작은 해) $0 < \lambda < \lambda_*$이면 $V_0 = 0$, $\kappa_0 = 0$에서 시작한 열은 $U_1$로 고르게 수렴한다. $\lambda = \lambda_*$이면 하나뿐인 해로 수렴한다.
   - (iv) (큰 해는 나오지 않는다) $0 < \lambda < \lambda_*$이고 $\overline{V}$가 $[0, 1]$에서 두 번 연속미분가능한 윗해이며 $\overline{V} \ge U_2$이면 $\overline{V} = U_2$이다. 따라서 $[0, 1]$에서 두 번 연속미분가능하고 $U_2$가 아닌 윗해를 쓰면, (2)의 두 열 가운데 어느 것도 $U_2$로 수렴하지 않는다.
:::

:::english
Let $\ell > 0$, let $J \subseteq \mathbb{R}$ be an interval and let $f : [0, \ell] \times J \to \mathbb{R}$ be continuous. A **solution** of the boundary value problem (P): $-u'' = f(x, u)$ $(0 < x < \ell)$, $u(0) = u(\ell) = 0$ is a function with values in $J$ that is continuous on $[0, \ell]$, twice differentiable in $(0, \ell)$ and satisfies (P). A function $V$ with values in $J$, continuous on $[0, \ell]$ and twice differentiable in $(0, \ell)$, is a **subsolution** of (P) if $-V'' \le f(x, V)$, $V(0) \le 0$, $V(\ell) \le 0$, and a **supersolution** if all three inequalities are reversed.

Suppose there are a subsolution $\underline{V}$ and a supersolution $\overline{V}$ with $\underline{V} \le \overline{V}$, that $I_* = [\min\underline{V}, \max\overline{V}] \subseteq J$, and that for some $\kappa_0 \ge 0$ the function $g(x, s) = f(x, s) + \kappa_0s$ is nondecreasing in $s \in I_*$ for every $x \in [0, \ell]$.

- **When it applies.** A correctly ordered pair of a subsolution and a supersolution has been found, and $f$ does not decrease too steeply in $u$, so that $\kappa_0$ exists. If $\partial f/\partial s$ is continuous on $[0, \ell] \times I_*$, such a $\kappa_0$ always exists.
- **First step.** Find a subsolution and a supersolution. Try constants, multiples of $x(\ell - x)$, and small multiples of $\sin(\pi x/\ell)$ first.
- **Second step.** Among the $\kappa_0$ for which $g$ is nondecreasing, take one as small as possible ((3)).
- **Third step.** Starting from $V_0 = \overline{V}$ or $V_0 = \underline{V}$, solve repeatedly the linear problem $-V_{j+1}'' + \kappa_0V_{j+1} = g(x, V_j)$, $V_{j+1}(0) = V_{j+1}(\ell) = 0$.
- **Fourth step.** Look at the difference between the sequence coming down and the one going up. Every solution in between is squeezed between the two ((2)).
- **When it fails.** The subsolution lies above the supersolution; the problem is a system in which order is not preserved; the solution sought is neither the largest nor the smallest one between the pair ((4)). If $\kappa_0$ is taken too small, the order breaks down and the iteration can diverge.

The following hold.

1. (**The linear problem**) For $\kappa_0 > 0$ put $\mu = \sqrt{\kappa_0}$ and $G(x, y) = \sinh(\mu x)\sinh(\mu(\ell - y))/(\mu\sinh(\mu\ell))$ for $0 \le x \le y \le \ell$; for $\kappa_0 = 0$ put $G(x, y) = x(\ell - y)/\ell$; in both cases extend by $G(y, x) = G(x, y)$. Then $G \ge 0$, and for continuous $r : [0, \ell] \to \mathbb{R}$ the only solution of $-w'' + \kappa_0w = r$, $w(0) = w(\ell) = 0$ is $w(x) = \int_0^\ell G(x, y)r(y)\,dy$; it satisfies $|w'| \le \ell\max|r|$. Moreover, if $w$ is continuous on $[0, \ell]$, twice differentiable in $(0, \ell)$, and $-w'' + \kappa_0w \ge 0$, $w(0) \ge 0$, $w(\ell) \ge 0$, then $w \ge 0$.
2. (**Convergence**) The sequence started at $V_0 = \overline{V}$ satisfies $\overline{V} = V_0 \ge V_1 \ge V_2 \ge \cdots \ge \underline{V}$ and converges uniformly to a solution $U_{\max}$ of (P). The sequence started at $V_0 = \underline{V}$ is nondecreasing and converges uniformly to a solution $U_{\min}$. Every solution $U$ with $\underline{V} \le U \le \overline{V}$ satisfies $U_{\min} \le U \le U_{\max}$.
3. (**Rate and uniqueness**) Suppose in addition that for some $q_0 \ge 0$ one has $|g(x, s) - g(x, s')| \le q_0|s - s'|$ for all $x$ and all $s, s' \in I_*$, and that $\theta = q_0/(\kappa_0 + (\pi/\ell)^2) < 1$. Then there is only one solution $U$ between $\underline{V}$ and $\overline{V}$. For $w$ continuous on $[0, \ell]$ put $\mathcal{N}(w) = \sup_{0 < x < \ell}|w(x)|/\sin(\pi x/\ell)$. For either sequence in (2) and $j \ge 1$, the number $\mathcal{N}(V_j - U)$ is finite, $\mathcal{N}(V_{j+1} - U) \le \theta\,\mathcal{N}(V_j - U)$ and $\mathcal{N}(V_{j+1} - U) \le \frac{\theta}{1 - \theta}\,\mathcal{N}(V_{j+1} - V_j)$.
4. (**Exponential reaction**) Let $\lambda > 0$ and let (P) be $-u'' = \lambda e^u$ with $\ell = 1$. Let $z_* > 0$ be the only positive root of $z\tanh z = 1$ and put $\lambda_* = 8(z_*^2 - 1)$; then $z_* \approx 1.19968$ and $\lambda_* \approx 3.51383$.
   - (i) (Solutions) If $z > 0$ and $z/\cosh z = \sqrt{\lambda/8}$, then $u_z(x) = 2\ln\frac{\cosh z}{\cosh(z(1 - 2x))}$ is a solution, and every solution has this form. There are two solutions, with $U_1 < U_2$ in $(0, 1)$, if $0 < \lambda < \lambda_*$; one if $\lambda = \lambda_*$; none if $\lambda > \lambda_*$.
   - (ii) (Parabolic supersolutions) For $K > 0$, the function $Kx(1 - x)/2$ is a supersolution exactly when $K \ge \lambda e^{K/8}$. Such a $K$ exists exactly when $\lambda \le 8/e \approx 2.943$.
   - (iii) (The small solution) If $0 < \lambda < \lambda_*$, the sequence started at $V_0 = 0$ with $\kappa_0 = 0$ converges uniformly to $U_1$. If $\lambda = \lambda_*$, it converges to the only solution.
   - (iv) (The large solution does not appear) If $0 < \lambda < \lambda_*$ and $\overline{V}$ is a supersolution that is twice continuously differentiable on $[0, 1]$ with $\overline{V} \ge U_2$, then $\overline{V} = U_2$. Hence, if the supersolution used is twice continuously differentiable on $[0, 1]$ and is not $U_2$, neither of the two sequences in (2) converges to $U_2$.
:::

## 직관

$f$가 $x$에 따르지 않으면 (P)의 해는 [[reaction-diffusion-equation|반응확산 방정식]]의 정상해입니다. 비선형 방정식 $-u'' = f(x, u)$의 오른쪽에 아는 함수를 넣으면 선형 문제가 됩니다. 답을 다시 오른쪽에 넣고 되풀이하면 어디론가 수렴하기를 바랄 수 있습니다. 그런데 아무 데서나 시작하면 수렴하지 않을 수 있습니다. 단조 반복법은 시작점을 잘 고르고 식을 조금 고쳐 수렴을 보장합니다.

윗해는 천장, 아랫해는 바닥입니다. 윗해는 반응이 만드는 것보다 확산으로 더 많이 내보내는 모양이라, 한 번 풀면 내려옵니다. $g$가 단조증가이면 오른쪽에 더 작은 함수를 넣을 때 답도 더 작아지므로 계속 내려옵니다. 바닥은 뚫지 못합니다. 내려오되 바닥이 있는 열은 멈추는 곳이 있고, 멈춘 곳이 해입니다.

$\kappa_0$은 내려오는 걸음을 짧게 하는 장치입니다. $f$가 $u$에 대해 줄어들면 오른쪽에 작은 함수를 넣을 때 답이 도리어 커져서 천장과 바닥을 번갈아 넘습니다. 양변에 $\kappa_0u$를 더하면 줄어드는 몫이 메워집니다. 대신 걸음이 짧아집니다. (3)에서 $q_0 = \kappa_0 + b$이고 $b < (\pi/\ell)^2$이면 비율 $\theta = (\kappa_0 + b)/(\kappa_0 + (\pi/\ell)^2)$은 $\kappa_0$이 커질수록 $1$에 가까워집니다. 그래서 순서가 지켜지는 한 작은 $\kappa_0$이 좋습니다.

컴퓨터로 할 때에는 단계마다 선형 문제를 차분으로 풉니다. 그러면 삼중대각 연립방정식을 되풀이해 푸는 일이 되고, 왼쪽의 행렬은 단계마다 같습니다.

## 왜 올바른가

**(1) 선형 문제.** 부등식부터 봅시다. $w$가 마지막 문장의 가정을 만족하고 $w(x_1) < 0$인 점이 있다고 합시다. $\varepsilon > 0$을 작게 잡아 $w_\varepsilon = w + \varepsilon x(\ell - x)$가 여전히 음수인 값을 갖게 합니다. $w_\varepsilon$은 양 끝에서 $0$ 이상이므로 안쪽의 점 $x_2$에서 음의 최솟값을 가지고, 거기서 $w(x_2) < 0$이며 $w_\varepsilon''(x_2) \ge 0$입니다([[second-derivative-test|이계도함수 판정법]]). 그런데
$$
\begin{aligned}
w_\varepsilon''(x_2) &= w''(x_2) - 2\varepsilon \\
&\le \kappa_0w(x_2) - 2\varepsilon < 0
\end{aligned}
$$
이므로 모순입니다. 두 해의 차에 이것을 부호를 바꾸어 두 번 쓰면 선형 문제의 해가 많아야 하나임을 얻습니다.

$\kappa_0 > 0$일 때 진술의 $w$는
$$
\begin{aligned}
&\mu\sinh(\mu\ell)\,w(x) \\
&\ = \sinh(\mu(\ell - x))\int_0^x \sinh(\mu y)r(y)\,dy \\
&\quad + \sinh(\mu x)\int_x^\ell \sinh(\mu(\ell - y))r(y)\,dy
\end{aligned}
$$
입니다. 한 번 미분하면 적분의 끝에서 나오는 두 항이 지워지고, 한 번 더 미분하면 오른쪽은 $\mu^2$배가 되면서 끝에서
$$
\begin{aligned}
&-\mu r(x)\bigl(\cosh(\mu(\ell - x))\sinh(\mu x) \\
&\qquad + \cosh(\mu x)\sinh(\mu(\ell - x))\bigr) \\
&\ = -\mu\sinh(\mu\ell)r(x)
\end{aligned}
$$
가 더해집니다([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 덧셈 공식). 곧 $w'' = \kappa_0w - r$입니다. $x < y$이면
$$
\begin{aligned}
0 &\le \partial_xG(x, y) \\
&= \frac{\cosh(\mu x)\sinh(\mu(\ell - y))}{\sinh(\mu\ell)} \\
&\le \frac{\cosh(\mu x)\sinh(\mu(\ell - x))}{\sinh(\mu\ell)} \le 1
\end{aligned}
$$
이고 $x > y$일 때는 $G(x, y) = G(\ell - x, \ell - y)$에서 $-1 \le \partial_xG \le 0$입니다. 그래서 $|w'| \le \ell\max|r|$입니다. $\kappa_0 = 0$이면 $\ell w(x) = (\ell - x)\int_0^x yr + x\int_x^\ell(\ell - y)r$로 같은 셈을 합니다. 일반의 계수에 대한 것은 [[green-function-of-a-dirichlet-problem|디리클레 경계값 문제의 그린 함수]]에 있습니다.

**(2) 수렴.** $w = \overline{V} - V_1$은 양 끝에서 $0$ 이상이고
$$
-w'' + \kappa_0w \ge g(x, \overline{V}) - g(x, \overline{V}) = 0
$$
이므로 (1)에 의해 $V_1 \le \overline{V}$입니다. 마찬가지로 $V_0 \ge \underline{V}$이면 $-(V_1 - \underline{V})'' + \kappa_0(V_1 - \underline{V}) \ge g(x, V_0) - g(x, \underline{V}) \ge 0$이므로 $V_1 \ge \underline{V}$입니다. $\underline{V} \le V_j \le V_{j-1} \le \overline{V}$이면 $g(x, V_j) \le g(x, V_{j-1})$이고 $G \ge 0$이므로 $V_{j+1} \le V_j$이고, 방금과 같이 $V_{j+1} \ge \underline{V}$입니다. 귀납법으로 열이 단조감소하고 $\underline{V}$보다 작아지지 않습니다.

점마다의 극한을 $U$라 합시다. $B$를 $[0, \ell] \times I_*$에서 $|g|$의 최댓값이라 하면 $j \ge 1$에서 $|V_j'| \le \ell B$이므로 [[mean-value-theorem|평균값 정리]]에 의해 $|V_j(x) - V_j(x')| \le \ell B|x - x'|$이고, 극한에서 $U$도 그렇습니다. 그래서 $U$는 연속이고 [[dini-theorem|디니 정리]]에 의해 수렴이 고릅니다. $g$는 $[0, \ell] \times I_*$에서 고르게 연속이므로 $g(x, V_j) \to g(x, U)$도 고르고,
$$
U(x) = \int_0^\ell G(x, y)g(y, U(y))\,dy
$$
입니다. (1)에 의해 $U$는 해입니다. 아래에서 시작한 열도 부등호만 바꾸어 같습니다.

$\underline{V} \le U \le \overline{V}$인 해 $U$는 윗해이면서 아랫해이므로, 위의 논증에서 $\underline{V}$ 대신 $U$를 쓰면 위에서 내려온 열이 모두 $U$ 이상이고, $\overline{V}$ 대신 $U$를 쓰면 아래에서 올라온 열이 모두 $U$ 이하입니다.

**(3) 빠르기와 유일성.** $S(x) = \sin(\pi x/\ell)$은 $-S'' + \kappa_0S = (\kappa_0 + (\pi/\ell)^2)S$이므로 (1)에 의해
$$
\int_0^\ell G(x, y)S(y)\,dy = \frac{S(x)}{\kappa_0 + (\pi/\ell)^2}
$$
입니다. $w$가 연속이고 $\mathcal{N}(w) < \infty$이면 $|w| \le \mathcal{N}(w)S$입니다. $j \ge 1$이면 $V_j - U$는 양 끝에서 $0$이고 도함수가 유계이므로 $x$와 $\ell - x$의 상수배 이하이고, $S(x) \ge 2\min\{x, \ell - x\}/\ell$이므로 $\mathcal{N}(V_j - U)$는 유한합니다.
$$
\begin{aligned}
&|V_{j+1}(x) - U(x)| \\
&\ \le \int_0^\ell G(x, y)\,q_0|V_j(y) - U(y)|\,dy \\
&\ \le \theta\,\mathcal{N}(V_j - U)S(x)
\end{aligned}
$$
에서 첫째 부등식이 나옵니다. 사이의 다른 해 $\tilde{U}$가 있으면 같은 셈으로 $\mathcal{N}(\tilde{U} - U) \le \theta\,\mathcal{N}(\tilde{U} - U)$이므로 $\tilde{U} = U$입니다. 또 $\mathcal{N}(V_j - U) \le \mathcal{N}(V_j - V_{j+1}) + \mathcal{N}(V_{j+1} - U)$를 첫째 부등식에 넣고 정리하면 둘째 부등식입니다.

**(4)의 (i).** $f(s) = \lambda e^s$이면 해는 $-u'' > 0$, $u(0) = u(1) = 0$이므로 (1)에 의해 $u \ge 0$이고, $u$는 오목하며 상수가 아니므로 안쪽에서 양수입니다. 그래서 모든 해가 [[time-map-for-steady-states|길이 함수로 정상해 세기]]의 양의 해입니다. $f > 0$이므로 모든 $m > 0$이 허용되고 그 항목의 (1)에 의해 최댓값이 $m$인 해는 많아야 하나입니다.

$u_z$를 미분하면 $-u_z'' = 8z^2(\cosh(z(1 - 2x)))^{-2}$이고, 오른쪽은 $8z^2(\cosh z)^{-2}e^{u_z}$입니다. $u_z(0) = u_z(1) = 0$이므로 $u_z$는 $\lambda = 8z^2/(\cosh z)^2$의 해이고 최댓값은 $2\ln\cosh z$입니다. $z$가 $(0, \infty)$를 움직이면 이 최댓값은 모든 양수를 한 번씩 가집니다. 그 항목의 (1)에 의해 높이 $m$마다 구간의 길이는 하나로 정해지므로 길이 $1$인 구간에서 높이 $m$인 해를 갖는 $\lambda$도 하나입니다((6)의 (i)). 따라서 모든 해가 $u_z$의 꼴입니다.

$z/\cosh z$의 도함수는 $(1 - z\tanh z)/\cosh z$입니다. $z\tanh z$는 순증가이고 $0$에서 $\infty$까지 가므로 $z_*$가 하나 있고, $z/\cosh z$는 $z_*$까지 순증가하고 그 뒤로 순감소하며 양 끝에서 $0$으로 갑니다. 그래서 $z/\cosh z = \sqrt{\lambda/8}$의 근의 수가 $2$, $1$, $0$입니다. 최댓값의 제곱은 $z_*^2(1 - (\tanh z_*)^2) = z_*^2 - 1$이므로 $\lambda_* = 8(z_*^2 - 1)$입니다.

최댓값이 작은 해를 $U_1$, 큰 해를 $U_2$라 합시다. $0$은 아랫해이므로 $\underline{V} = 0$, $\overline{V} = U_2$, $\kappa_0 = 0$으로 (2)를 쓰면 $0$에서 시작한 열의 극한 $U_{\min}$이 해이고 $U_{\min} \le U_2$입니다. $\overline{V} = U_1$로 써도 같은 열이므로 $U_{\min} \le U_1$입니다. 해는 둘뿐이고 $U_2 \le U_1$일 수는 없으므로 $U_{\min} = U_1$, $U_1 \le U_2$입니다. $Z = U_2 - U_1$은 $-Z'' = \lambda(e^{U_2} - e^{U_1}) \ge 0$이라 오목하고 $0$ 이상이며 영함수가 아니므로 $(0, 1)$에서 양수입니다.

**(4)의 (ii).** $\overline{V} = Kx(1 - x)/2$이면 $-\overline{V}'' = K$이고 $\overline{V}$의 최댓값은 $K/8$입니다. 그래서 윗해의 조건은 $K \ge \lambda e^{K/8}$입니다. $Ke^{-K/8}$은 $K = 8$에서 최댓값 $8/e$를 가집니다.

**(4)의 (iii).** 방금 (i)에서 보았습니다. $\lambda = \lambda_*$이면 하나뿐인 해를 $\overline{V}$로 씁니다.

**(4)의 (iv).** $W = \overline{V} - U_2 \ge 0$이라 하고 위의 $Z$를 씁시다. $Z(0) = Z(1) = 0$이고 $Z \ge 0$이므로 $Z'(0) \ge 0 \ge Z'(1)$입니다. 두 번 부분적분하면
$$
\begin{aligned}
&\int_0^1 \bigl((-W'')Z - W(-Z'')\bigr)\,dx \\
&\ = W(1)Z'(1) - W(0)Z'(0) \le 0
\end{aligned}
$$
입니다. 한편 $e^{\overline{V}} - e^{U_2} \ge e^{U_2}W$이므로 $-W'' \ge \lambda e^{U_2}W$이고, $(0, 1)$에서
$$
\begin{aligned}
-Z'' &= \lambda e^{U_2}(1 - e^{-Z}) \\
&< \lambda e^{U_2}Z
\end{aligned}
$$
입니다. 따라서 왼쪽의 피적분함수는 $W(\lambda e^{U_2}Z + Z'') \ge 0$ 이상이고, $W > 0$인 점이 $(0, 1)$에 있으면 적분이 양수가 되어 모순입니다. 그러므로 $W = 0$입니다.

(2)의 두 열의 극한은 모두 $\overline{V}$ 이하입니다. 극한이 $U_2$이면 $\overline{V} \ge U_2$이므로 $\overline{V} = U_2$입니다.

## 예시와 반례

:::example[λ = 2 인 지수 반응항을 위와 아래에서]
$-u'' = 2e^u$, $u(0) = u(1) = 0$입니다. $K = 2e^{K/8}$의 작은 근은 $K \approx 2.8592$이므로 $\overline{V} = Kx(1 - x)/2$는 윗해이고 최댓값은 약 $0.3574$입니다. $\underline{V} = 0$은 아랫해입니다. $f$가 $u$에 대해 증가하므로 $\kappa_0 = 0$으로 충분합니다.

단계마다 가운데 점 $x = \frac{1}{2}$의 값은 다음과 같습니다(간격 $1/2000$의 차분으로 계산했습니다).

| $j$ | 아래에서 | 위에서 |
|---|---|---|
| $1$ | $0.25000$ | $0.33754$ |
| $2$ | $0.30827$ | $0.33130$ |
| $3$ | $0.32342$ | $0.32959$ |
| $4$ | $0.32746$ | $0.32912$ |
| $6$ | $0.32884$ | $0.32897$ |
| $10$ | $0.32895$ | $0.32895$ |

$I_* = [0, K/8]$에서 $q_0 = 2e^{K/8} = K$이므로 (3)의 비율은 $\theta = K/\pi^2 \approx 0.290$이고, 표에서도 한 단계마다 오차가 $0.27$배쯤 됩니다. $\theta < 1$이므로 $0$과 $\overline{V}$ 사이의 해는 하나입니다.

답은 (4)의 (i)과 맞습니다. $z/\cosh z = \frac{1}{2}$의 작은 근은 $z \approx 0.5894$이고 $2\ln\cosh z \approx 0.32895$입니다. 큰 근 $z \approx 2.1268$은 최댓값이 약 $2.8955$인 다른 해를 주는데, 이 반복은 그 해가 있다는 것조차 알려 주지 않습니다.
:::

:::example[포물선으로 안 되는 λ = 3]
$8/e < 3 < \lambda_*$입니다. 포물선 $Kx(1 - x)/2$ 가운데에는 윗해가 없습니다. 그래도 해는 둘 있고, $0$에서 시작한 열은 작은 해로 수렴합니다. 그 최댓값은 약 $0.64015$입니다. 윗해를 못 찾았다고 해가 없는 것은 아닙니다. 식을 모르는 문제에서는 $0$에서 올라가는 열을 계산해 보고, 머무르는 것 같으면 그 모양을 조금 키워 윗해인지 확인하는 방법이 있습니다.
:::

:::counterexample[κ₀ 을 빠뜨려 발산하는 반복]
$-u'' = 1 - 20u$, $u(0) = u(1) = 0$의 해는 하나이고 최댓값은 약 $0.0394$입니다. $f$가 $u$에 대해 감소하는데 $\kappa_0 = 0$으로 반복해 봅시다.

$V_j$에 $\sin \pi x$를 곱해 적분한 값을 $a_j$라 하면, 부분적분하여
$$
a_{j+1} = \frac{1}{\pi^2}\Bigl(\frac{2}{\pi} - 20a_j\Bigr)
$$
입니다. 오차는 한 번에 $-20/\pi^2 \approx -2.03$배가 되어 부호를 바꾸며 커집니다. $V_0 = 0$에서 시작하면 가운데의 값이 $0.125$, $-0.135$, $0.394$, $-0.679$, …로 흔들립니다. $\kappa_0 = 20$으로 잡으면 $g = 1$이 상수라서 한 번에 해가 나옵니다.
:::

:::counterexample[아랫해가 윗해보다 위에 있는 쌍]
$-u'' = 4\pi^2u + \sin 2\pi x$, $u(0) = u(1) = 0$을 봅시다. $A = \frac{2}{3\pi^2}$로 두면 $A\sin \pi x$는 아랫해입니다. 조건 $\pi^2A\sin \pi x \le 4\pi^2A\sin \pi x + \sin 2\pi x$가 $-3\pi^2A \le 2\cos \pi x$와 같기 때문입니다. 같은 셈으로 $-A\sin \pi x$는 윗해입니다. $f$는 $u$에 대해 증가하므로 $\kappa_0 = 0$으로 충분합니다.

그러나 아랫해가 윗해보다 위에 있습니다. 그리고 이 문제에는 해가 없습니다. 해 $u$가 있으면 양변에 $\sin 2\pi x$를 곱해 적분할 때 왼쪽이 $4\pi^2\int_0^1 u\sin 2\pi x\,dx$이고 오른쪽은 그보다 $\frac{1}{2}$만큼 크기 때문입니다. 아랫해와 윗해는 $\underline{V} \le \overline{V}$의 순서로 있을 때에만 해를 보장합니다.
:::

## 확인 질문

:::check[−u″ = 1 + sin u 의 길이 2 인 구간에서, 0 과 x(2 − x) 로 끼울 수 있습니까?]
$\underline{V} = 0$은 $0 \le 1$이므로 아랫해입니다. $\overline{V} = x(2 - x)$는 $-\overline{V}'' = 2 \ge 1 + \sin\overline{V}$이고 양 끝에서 $0$이므로 윗해입니다. $I_* = [0, 1]$에서 $\sin$은 순증가하므로 $\kappa_0 = 0$으로 쓸 수 있습니다. $q_0 = 1$이고 $(\pi/2)^2 \approx 2.47$이므로 $\theta \approx 0.405 < 1$이고, 그 사이의 해는 하나뿐이며 한 단계마다 오차가 $0.41$배 이하로 줄어듭니다.
:::

:::check[λ = 2 에서 U₂ 에 아주 가깝지만 U₂ 보다 조금 작은 윗해에서 시작하면 어디로 갑니까?]
시작한 윗해가 $[0, 1]$에서 두 번 연속미분가능하다고 합시다. $0$과 그 윗해 사이의 가장 큰 해로 내려갑니다. (4)의 (iv)에 의해 극한은 $U_2$가 아니고, 해는 둘뿐이므로 $U_1$입니다. $U_2$는 이 반복에서 도착할 수 없는 해입니다.
:::
