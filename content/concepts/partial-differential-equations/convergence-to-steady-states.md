---
title: 유계인 해는 정상해로 다가간다
title_en: Bounded Solutions Approach Steady States
aliases: [정상해로의 수렴, 긴 시간의 행동과 정상해, 반응확산 방정식의 극한 집합, 궤도의 콤팩트성, convergence to equilibrium, long-time behaviour, omega-limit set of a reaction-diffusion equation]
kind: theorem
field: partial-differential-equations
msc: ["35B40", "35K57", "35K58"]
level: grad
summary: 구간에서 디리클레 조건이나 노이만 조건을 준 방정식 하나의 유계인 해는 시간이 가면 정상해의 집합으로 다가간다. 정상해가 유한 개뿐이면 그 가운데 꼭 하나로 기울기까지 고르게 수렴한다. 줄어드는 에너지와 아르첼라–아스콜리 정리로 증명하며, 부분수열은 식으로 정해진다.
requires: [energy-functional-for-reaction-diffusion, reaction-diffusion-equation, reflection-method-for-reaction-diffusion, comparison-for-reaction-diffusion-systems, mild-solutions-of-reaction-diffusion-equations, arzela-ascoli-on-an-interval, uniform-convergence-and-derivative, distance-to-a-set, intermediate-value-theorem, mean-value-theorem, continuous-on-compact-is-uniformly-continuous, reaction-diffusion-on-bounded-domains, time-map-for-steady-states, global-existence-for-reaction-diffusion-systems, dirichlet-wirtinger-inequality]
proof: full
sources:
  - ref: muratov-zhong-threshold-phenomena
    loc: "2절 식 (2.4) (p.5), Proposition 2.8과 그 앞의 문단 (p.7), 그 증명의 식 (2.11) (p.8), 3절 Theorem 1 (p.10)"
    checked: original
    note: "출처의 공간은 직선 전체이다. 출처의 (2.11)은 길이 1 인 구간에서 시각 T 뒤의 두 시각의 해의 차의 적분을 T 뒤에 잃는 에너지와 두 시각의 간격의 곱의 제곱근으로 누르는 식이고, 이 항목의 증명의 걸음 2가 같은 생각을 쓴다. Theorem 1 은 쌍안정형과 대칭 감소하는 처음 값에서 해가 1, 혹 모양의 정상해, 0 의 셋 가운데 하나로 간다는 것으로, (2)와 같은 꼴의 결론이다. 구간에서의 진술 (1)–(3)과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\ell > 0$이고 $f : \mathbb{R} \to \mathbb{R}$는 국소 립시츠이다. 구간 $(0, \ell)$의 양 끝에 모두 노이만 조건을 주거나, $f(0) = 0$이라 하고 양 끝에 모두 디리클레 조건을 준다. $u$는 모든 $T > 0$에서 $[0, T]$에서의 $\partial_tu = \partial_x\partial_xu + f(u)$의 [[reflection-method-for-reaction-diffusion|상자의 문제의 해]]이고, 실수 $\alpha \le \beta$가 있어 모든 점에서 $\alpha \le u \le \beta$라 하자. $K = [\alpha, \beta]$로 쓴다.

$K$에서 값을 갖는 [[reaction-diffusion-equation|정상해]] 전체의 집합, 곧 $[0, \ell]$에서 두 번 연속미분가능하고 값이 $K$에 들며
$$
U'' + f(U) = 0
$$
과 같은 경계조건($U'(0) = U'(\ell) = 0$ 또는 $U(0) = U(\ell) = 0$)을 만족하는 $U$ 전체의 집합을 $\mathcal{S}_K$라 하자. $[0, \ell]$에서 연속미분가능한 $v$의 크기를
$$
|v|_1 = \max_{[0, \ell]}|v| + \max_{[0, \ell]}|v'|
$$
으로 재고, $u(t) = u(\cdot, t)$로 쓴다. 다음이 성립한다.

1. (**정상해의 집합으로 다가간다**) $\mathcal{S}_K \ne \emptyset$이고, $t \to \infty$일 때
   $$
   \inf_{U \in \mathcal{S}_K} |u(t) - U|_1 \to 0
   $$
   이다.
2. (**정상해가 유한 개이면 하나로 간다**) $\mathcal{S}_K$가 유한집합이면 $U \in \mathcal{S}_K$가 정확히 하나 있어 $t \to \infty$일 때 $|u(t) - U|_1 \to 0$이다. 곧 $u$와 $\partial_xu$가 $[0, \ell]$에서 고르게 $U$와 $U'$으로 수렴한다.
3. (**시각의 열의 극한**) $t_k \to \infty$이면 첨자열 $r$와 $W \in \mathcal{S}_K$가 있어 $j \to \infty$일 때 $|u(t_{r(j)}) - W|_1 \to 0$이다. $r$는 $u$와 $(t_k)$만으로 정해지는 식으로 잡을 수 있다. 이렇게 얻는 모든 $W$의 [[energy-functional-for-reaction-diffusion|에너지]]는 $E(W) = \lim_{t \to \infty} E(u(t))$로 같다.
:::

:::english
Let $\ell > 0$ and let $f : \mathbb{R} \to \mathbb{R}$ be locally Lipschitz. Impose Neumann conditions at both ends of $(0, \ell)$, or assume $f(0) = 0$ and impose Dirichlet conditions at both ends. Let $u$ be, for every $T > 0$, a solution on $[0, T]$ of the box problem for $\partial_tu = \partial_x\partial_xu + f(u)$, and let $\alpha \le u \le \beta$ everywhere with real $\alpha \le \beta$. Put $K = [\alpha, \beta]$.

Let $\mathcal{S}_K$ be the set of steady states with values in $K$, that is, of all $U$, twice continuously differentiable on $[0, \ell]$ with values in $K$, satisfying $U'' + f(U) = 0$ and the same boundary conditions ($U'(0) = U'(\ell) = 0$, or $U(0) = U(\ell) = 0$). For $v$ continuously differentiable on $[0, \ell]$ put $|v|_1 = \max|v| + \max|v'|$, and write $u(t) = u(\cdot, t)$. Then:

1. (**Approach to the set of steady states**) $\mathcal{S}_K \ne \emptyset$, and $\inf_{U \in \mathcal{S}_K} |u(t) - U|_1 \to 0$ as $t \to \infty$.
2. (**If there are finitely many steady states, one of them is the limit**) If $\mathcal{S}_K$ is finite, there is exactly one $U \in \mathcal{S}_K$ with $|u(t) - U|_1 \to 0$ as $t \to \infty$. That is, $u$ and $\partial_xu$ converge to $U$ and $U'$ uniformly on $[0, \ell]$.
3. (**Limits along sequences of times**) If $t_k \to \infty$, there are an index sequence $r$ and $W \in \mathcal{S}_K$ with $|u(t_{r(j)}) - W|_1 \to 0$ as $j \to \infty$. The sequence $r$ can be given by a formula determined by $u$ and $(t_k)$ alone. All $W$ obtained in this way have the same energy $E(W) = \lim_{t \to \infty} E(u(t))$.
:::

## 직관

에너지는 줄기만 하고 바닥이 있으므로, 늦은 시각에는 앞으로 더 쓸 수 있는 에너지가 거의 없습니다. 움직이는 데는 에너지가 드니 해는 거의 움직이지 못합니다. 거의 움직이지 않는 상태는 거의 정상해입니다.

이 말을 증명으로 바꾸려면 "거의 정상해"에서 "정상해에 가깝다"로 넘어가야 합니다. 여기에 확산이 필요합니다. 확산은 해의 기울기와 그 변화를 한결같이 눌러 줍니다. 그래서 아무리 늦은 시각들을 골라도 그때의 모양들 가운데 끝없이 많은 것이 어느 한 모양으로 모이고, 모인 곳이 바로 정상해입니다.

정상해가 여럿이면 해가 그 사이를 서성일 수는 없을까요? 정상해가 유한 개이면 서로 떨어져 있습니다. 하나의 곁에서 다른 하나의 곁으로 가려면 중간을 지나야 하는데, 늦은 시각에는 중간에 있을 수 없습니다. 정상해가 이어진 띠를 이룰 때는 이 논증을 쓸 수 없습니다.

## 증명

:::idea
늦은 시각의 모양들에서 고르게 수렴하는 부분수열을 꺼낸다. 극한 $W$에서 출발한 해를 생각하면, 그것은 늦은 시각의 $u$를 짧은 동안 따라간 것의 극한인데, 늦은 시각의 $u$는 짧은 동안 거의 움직이지 않는다. 그래서 $W$에서 출발한 해는 움직이지 않는다.
:::

:::hint
$\theta > 0$이면 $|z| \le \frac{\theta}{2} + \frac{z^2}{2\theta}$이다. 이것으로 $|\partial_tu|$의 적분을 $(\partial_tu)^2$의 적분으로 누른다.
:::

:::hint
(1)에서는 거리가 $\varepsilon$ 이상인 시각 가운데 $k$ 이후의 첫 시각을 $t_k$로 잡는다. 고르는 일이 없다.
:::

:::hint
(2)에서는 한 정상해까지의 거리에 사잇값 정리를 쓴다.
:::

:::proof
$M > 0$을 $K \subseteq [-M, M]$이 되게 잡는다.

**걸음 1. 고른 어림.** 반사법의 (3)의 (i)을 $R = \frac{1}{2}$로 쓰면 $t \ge 1$인 모든 시각과 모든 $x \in [0, \ell]$에서
$$
|\partial_xu|,\ |\partial_x\partial_xu|,\ |\partial_tu| \le N \quad (\mathrm{A})
$$
인 실수 $N$이 있다. $N$은 $t$에 따르지 않는다.

**걸음 2. 3의 증명.** $t_k \to \infty$라 하자. 앞의 유한 개를 버리고 $t_k \ge 1$이라 해도 된다. $(\mathrm{A})$와 [[mean-value-theorem|평균값 정리]]에 의해 함수 $u(t_k)$와 $\partial_xu(t_k)$는 모두 $N$-립시츠이고 고르게 유계이다. [[arzela-ascoli-on-an-interval|아르첼라–아스콜리 정리]]의 (3)과 (4)에 의해, 식으로 정해지는 첨자열 $r$가 있어 $u(t_{r(j)})$와 $\partial_xu(t_{r(j)})$가 $[0, \ell]$에서 고르게 수렴한다. 첫째 극한을 $W$라 하면 [[uniform-convergence-and-derivative|고른 수렴과 미분]]에 의해 $W$는 연속미분가능하고 둘째 극한은 $W'$이다. 그래서 $|u(t_{r(j)}) - W|_1 \to 0$이고, $W$의 값은 $K$에 들며 $W$는 경계조건을 만족한다. $\tau_j = t_{r(j)}$로 쓴다.

$S = T(M)$이라 하고 $w$를 처음 값이 $W$인 $[0, S]$에서의 상자의 문제의 해라 하자. 반사법의 (6)에 의해 그런 $w$가 있고 $|w| \le M + 1$이다($T(M)$은 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 것이다). $0 \le s \le S$에서 $u(\cdot, \tau_j + s)$는 처음 값이 $u(\tau_j)$인 상자의 문제의 해이다. 두 해의 경계조건은 같으므로 [[comparison-for-reaction-diffusion-systems|연립방정식의 비교]]의 (4)에 의해
$$
\begin{aligned}
&\max_x |u(x, \tau_j + s) - w(x, s)| \\
&\quad \le e^{\mathcal{L}_{M + 1}S}\max_x |u(x, \tau_j) - W(x)|
\end{aligned}
$$
이고, $j \to \infty$일 때 오른쪽은 $0$으로 간다.

한편 $0 \le s \le S$이고 $\theta > 0$이면 첫 힌트에 의해
$$
\begin{aligned}
&\int_0^\ell |u(x, \tau_j + s) - u(x, \tau_j)|\,dx \\
&\ \le \int_{\tau_j}^{\tau_j + S} \int_0^\ell |\partial_tu|\,dx\,dt \\
&\ \le \frac{\theta\ell S}{2} + \frac{1}{2\theta}\int_{\tau_j}^\infty \int_0^\ell (\partial_tu)^2\,dx\,dt
\end{aligned}
$$
이다. [[energy-functional-for-reaction-diffusion|반응확산 방정식의 에너지]]의 (4)에 의해 마지막 적분은 유한하므로 $j \to \infty$일 때 $0$으로 간다. 왼쪽은 $\int_0^\ell |w(x, s) - W(x)|\,dx$로 가므로 이 값은 $\frac{\theta\ell S}{2}$ 이하이고, $\theta$는 임의이므로 $0$이다. 피적분함수가 연속이므로 $0 \le s \le S$에서 $w(\cdot, s) = W$이다.

$w$는 $C^{2,1}([0, \ell] \times (0, S])$에 들고 시각에 따르지 않으므로 $W$는 $[0, \ell]$에서 두 번 연속미분가능하고 $W'' + f(W) = 0$이다. 따라서 $W \in \mathcal{S}_K$이다. 같은 항목의 (4)에 의해 $E(u(t))$는 $t \to \infty$일 때 수렴하고, $|u(\tau_j) - W|_1 \to 0$이므로 그 극한은 $E(W)$이다.

**걸음 3. 1의 증명.** $t_k = k$에 걸음 2를 쓰면 $\mathcal{S}_K \ne \emptyset$이다. $\delta(t) = \inf_{U \in \mathcal{S}_K} |u(t) - U|_1$로 둔다. $u$와 $\partial_xu$는 $[0, \ell] \times [1, T]$마다 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로, $t$가 $t'$으로 가면 $|u(t) - u(t')|_1 \to 0$이다. [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)에 의해 $|\delta(t) - \delta(t')| \le |u(t) - u(t')|_1$이므로 $\delta$는 $[1, \infty)$에서 연속이다.

$\delta(t) \to 0$이 아니라고 하자. 그러면 $\varepsilon > 0$이 있어 모든 자연수 $k$에서 집합 $\{t \ge k : \delta(t) \ge \varepsilon\}$이 공집합이 아니다. $\delta$가 연속이므로 이 집합은 닫힌집합이고 가장 작은 원소 $t_k$를 가진다. $t_k \ge k$이므로 걸음 2에 의해 첨자열 $r$와 $W \in \mathcal{S}_K$가 있어 $\delta(t_{r(j)}) \le |u(t_{r(j)}) - W|_1 \to 0$이다. 이것은 $\delta(t_{r(j)}) \ge \varepsilon$에 어긋난다.

**걸음 4. 2의 증명.** 극한은 많아야 하나이므로 있다는 것만 보이면 된다. $\mathcal{S}_K$의 원소가 하나이면 (1)이 곧 결론이다. 둘 이상이면 서로 다른 두 원소의 $|U - V|_1$의 최솟값을 $\rho > 0$이라 하자. (1)에 의해 $T_0 \ge 1$이 있어 $t \ge T_0$이면 $\delta(t) < \frac{\rho}{3}$이다. $|u(T_0) - U|_1 < \frac{\rho}{3}$인 $U \in \mathcal{S}_K$를 잡는다. 삼각부등식에 의해 이런 $U$는 하나뿐이다. $a(t) = |u(t) - U|_1$은 연속이다.

어느 $t > T_0$에서 $a(t) \ge \frac{\rho}{3}$이라면 [[intermediate-value-theorem|사잇값 정리]]에 의해 $a(t') = \frac{\rho}{3}$인 $t' > T_0$이 있다. $\delta(t') < \frac{\rho}{3}$이므로 $|u(t') - V|_1 < \frac{\rho}{3}$인 $V \in \mathcal{S}_K$가 있고, $V \ne U$이다. 그러면 $|U - V|_1 < \frac{2\rho}{3}$이 되어 $\rho$의 뜻에 어긋난다. 따라서 $t \ge T_0$인 모든 $t$에서 $a(t) < \frac{\rho}{3}$이다. 이때 다른 원소 $V$까지의 거리는 $\frac{2\rho}{3}$보다 크므로 $\delta(t) = a(t)$이고, (1)에 의해 $a(t) \to 0$이다.
:::

## 예시와 반례

:::example[서식지의 길이가 운명을 정한다]
$f(s) = s(1 - s)$이고 $(0, L)$의 양 끝이 디리클레 조건이며, 처음 값 $u_0 \ge 0$은 연속이고 양 끝에서 $0$이며 영함수가 아니라 합시다. $M = \max(1, \max u_0)$이면 상수 $0$과 $M$이 정상 아랫해와 정상 윗해이므로 [[reaction-diffusion-on-bounded-domains|반응확산 방정식의 디리클레 문제]]의 (5)와 (3)에 의해 해는 모든 시각에 있고 $0 \le u \le M$입니다. $K = [0, M]$으로 둡니다.

$\mathcal{S}_K$의 원소 $U$가 안쪽의 점에서 $0$이면 그곳은 최솟점이어서 $U' = 0$이고, 상미분방정식의 유일성에 의해 $U = 0$입니다. 그래서 $0$이 아닌 원소는 안에서 양수입니다. $s > 0$에서 $\frac{f(s)}{s} = 1 - s$는 순감소이므로 [[time-map-for-steady-states|길이 함수]]의 (1)과 (4)에 의해 그런 것은 많아야 하나입니다. 따라서 $\mathcal{S}_K$는 유한하고 (2)를 쓸 수 있습니다. $\sigma(x) = \sin\frac{\pi x}{L}$라 합시다.

- $L \le \pi$일 때. $\sigma$를 $U'' + U - U^2 = 0$에 곱해 적분하면
  $$
  \begin{aligned}
  &\int_0^L U^2\sigma\,dx \\
  &\quad = \Bigl(1 - \frac{\pi^2}{L^2}\Bigr)\int_0^L U\sigma\,dx \le 0
  \end{aligned}
  $$
  이므로 $U = 0$뿐입니다. 모든 해가 $0$으로 갑니다.
- $L > \pi$일 때. $\mu = 1 - \frac{\pi^2}{L^2} > 0$이고 $y(t) = \int_0^L u\sigma\,dx$라 하면 $y(0) > 0$이며 $t > 0$에서
  $$
  \begin{aligned}
  y' &= \mu y - \int_0^L u^2\sigma\,dx \\
  &\ge (\mu - \max_x u(x, t))\,y
  \end{aligned}
  $$
  입니다. 그래서 $y$는 늘 양수이고, $u$가 $0$으로 간다면 늦은 시각에 $y' \ge \frac{\mu}{2}y$가 되어 $y$가 한없이 커지는 모순이 생깁니다. 따라서 해는 $0$이 아닌 원소로 갑니다. 양의 정상해가 있다는 것도 이렇게 함께 나옵니다.
:::

:::example[짧은 구간의 쌍안정 방정식]
$f(s) = s - s^3$이고 $(0, \ell)$의 양 끝이 노이만 조건이며 $\ell \le \pi$라 합시다. $|s| \ge 1$이면 $sf(s) \le 0$이므로 [[global-existence-for-reaction-diffusion-systems|모든 시간의 존재를 얻는 네 가지 방법]]의 (3)에 의해 모든 해가 모든 시각에 있고 유계입니다.

정상해 $U$에 대하여 $v = U'$은 $v'' + (1 - 3U^2)v = 0$과 $v(0) = v(\ell) = 0$을 만족합니다. $v$를 곱해 적분하고 [[dirichlet-wirtinger-inequality|끝값이 0인 함수의 비르팅거 부등식]]의 (1)을 쓰면
$$
\begin{aligned}
&\int_0^\ell (1 - 3U^2)v^2\,dx = \int_0^\ell (v')^2\,dx \\
&\quad \ge \frac{\pi^2}{\ell^2}\int_0^\ell v^2\,dx \ge \int_0^\ell v^2\,dx
\end{aligned}
$$
이므로 $\int_0^\ell U^2(U')^2\,dx = 0$입니다. $(U^2)' = 2UU' = 0$이어서 $U^2$이 상수이고, $U$는 연속이므로 상수입니다. 정상해는 $-1$, $0$, $1$뿐이고, 모든 해는 이 셋 가운데 하나로 고르게 수렴합니다. 처음에 얼마나 복잡한 모양이었든 결국 평평해집니다.
:::

:::counterexample[유한하다는 가정이 빠질 때]
$f = 0$이고 노이만 조건이면 모든 상수가 정상해이므로 $\alpha < \beta$일 때 $\mathcal{S}_K$는 무한집합입니다. (2)는 아무 말도 하지 않습니다. 이 방정식의 해는 그래도 처음 값의 평균으로 수렴하지만, 그것은 평균이 보존된다는 다른 까닭에서 나옵니다. $f(s) = s$이고 $(0, \pi)$의 양 끝이 디리클레 조건일 때도 $c\sin x$가 모두 정상해입니다.
:::

:::counterexample[방정식이 둘이면 거짓이다]
$f_1 = -u_2$, $f_2 = u_1$인 연립방정식을 노이만 조건의 구간에서 보면 $u = (\cos t, \sin t)$는 유계인 해입니다. 정상해는 $0$ 하나뿐입니다. 정상해 $U$에서 $d_1U_1'' = U_2$, $d_2U_2'' = -U_1$이고 첫 식에 $U_2$, 둘째 식에 $U_1$을 곱해 적분하면
$$
\begin{aligned}
\int_0^\ell U_2^2\,dx &= -d_1\int_0^\ell U_1'U_2'\,dx, \\
\int_0^\ell U_1^2\,dx &= d_2\int_0^\ell U_1'U_2'\,dx
\end{aligned}
$$
이어서 두 적분이 모두 $0$이기 때문입니다. 정상해가 하나뿐인데도 이 해는 그것에 다가가지 않습니다. 줄어드는 에너지가 없기 때문입니다.
:::

## 확인 질문

:::check[증명에서 시각 $t_k$를 "거리가 $\varepsilon$ 이상인 아무 시각"으로 잡지 않고 첫 시각으로 잡은 까닭은 무엇입니까?]
아무 시각이나 잡으면 자연수마다 하나씩, 곧 끝없이 많은 번을 골라야 합니다. 이 증명은 그런 고르기를 쓰지 않습니다. 거리가 시각의 연속함수이므로 조건을 만족하는 시각의 집합은 닫혀 있고 첫 시각이 있습니다. 첫 시각은 고르는 것이 아니라 정해지는 것입니다.
:::

:::check[첫 예시에서 $K = [0, M]$ 대신 $K = [-M, M]$으로 두면 무엇이 불편해집니까?]
해는 $0$ 이상이므로 음수인 값을 갖는 정상해는 극한이 될 수 없습니다. 그런데 $K$를 크게 잡으면 그런 정상해까지 모두 세어 유한한지 확인해야 (2)를 쓸 수 있습니다. 해가 머무는 범위를 좁게 알수록 (2)의 가정을 확인하기 쉽습니다.
:::
