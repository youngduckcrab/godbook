---
title: "리 분할: 확산과 반응을 번갈아 풀기"
title_en: Lie Splitting for Reaction-Diffusion Equations
aliases: [리 분할, 반응확산 방정식의 연산자 분할, 차례로 나누어 풀기, 분할이 옮기는 정상해, 리–트로터 분할, Lie splitting, Lie–Trotter splitting, operator splitting, fractional step method]
kind: theorem
field: numerical-analysis
msc: ["65M12", "65M15", "35K57"]
level: grad
summary: "반응확산 방정식을 한 걸음마다 확산만 풀고 이어서 반응만 푸는 방법을 정한다. 걸음의 크기가 얼마이든 값의 범위가 지켜지고, 오차가 걸음에 비례한다는 것을 상수까지 적어 증명한다. 반응항이 오목하면 계산한 값이 언제나 참해 이상이고, 그래서 오래 계산해 멈춘 모양이 참된 정상해에서 어긋난다는 것도 증명한다."
requires: [reaction-diffusion-equation, reflection-method-for-reaction-diffusion, mild-solutions-of-reaction-diffusion-equations, reaction-diffusion-on-bounded-domains, maximal-solutions-of-reaction-diffusion-equations, regularity-and-limits-of-reaction-diffusion-solutions, convex-function, spatially-homogeneous-solutions, equilibrium-and-stability, flow-of-an-autonomous-system, differentiable-dependence-on-initial-values, first-order-linear-equation, leibniz-integral-rule, chain-rule-for-total-derivative, comparison-on-space-time-regions, smooth-bump-functions, mathematical-induction, initial-value-problem-on-rn, dini-theorem]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "5.6절 p.462; 5.6.1절 식 (5.71)–(5.73), pp.462–463; 5.6.3절 pp.464–467; 5.6.4절 pp.467–468; 5.6.5절 p.471, p.474, p.476"
    checked: original
    note: "p.463 은 상미분방정식을 둘로 나누어 차례로 푸는 방법을 적고, 두 방정식이 선형이면 정확하고 아니면 오차가 시각의 간격에 비례한다고 적는다. 그 계산은 두 항이 au 와 bu 인 경우이다. 5.6.4절은 반응확산 방정식에서 확산과 반응을 차례로 푼다. 5.6.5절은 반응이 −bu 인 문제에서 일차의 수렴을 계산으로 재는데, 이 항목과 달리 반응을 먼저 푼다(p.474). 확인 질문 '순서를 바꾸어 반응을 먼저 풀고 확산을 나중에 풀면, $f'' \\le 0$일 때 오차는 어느 쪽으로 치우치는가? 온 공간에서 $f(s) = s(1 - s)$인 경우 한 걸음만 생각해 보라.'가 그 순서이다. 5.6.3절은 로지스틱 상미분방정식의 반응을 두 항으로 나누어 풀고 오래 지난 뒤의 값이 어긋난다고 적는다(pp.466–467). (6)과 예시 '오래 계산해 얻은 정상해'와 같은 발상이다. (1)–(7)의 진술과 증명은 이 사이트에서 썼다."
  - ref: hansen-henningsson-peaceman-rachford
    loc: "5절 식 (5.1), Theorem 4, pp.6–7"
    checked: original
    note: "확산과 반응을 차례로 음함수로 한 번씩 푸는 분할을 리 분할이라 부르고 일차의 수렴을 증명한다. 이 항목의 방법은 두 부분을 각각 정확히 푸는 것이라 식이 다르다. 증명을 옮기지 않았다."
  - ref: li-quan-xu-strang-splitting-allen-cahn
    loc: "2.1절 식 (2.1)–(2.4), pp.6–7"
    checked: original
    note: "반응만 푸는 방정식 (2.1)의 해의 식 (2.2), (2.3)이 (4)의 (ii)와 같다. 출처는 이 식에서 절댓값이 1 이하인 값이 그대로 지켜진다는 것을 끌어내며, (2)를 f(s) = s − s³ 에 쓴 것에 해당한다. 출처의 방법은 스트랭 분할이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f : \mathbb{R} \to \mathbb{R}$는 두 번 연속미분가능하다. [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu = \operatorname{lap} u + f(u)
$$
를 다음 셋 가운데 하나에서 생각한다. $\mathsf{B}$는 열린 상자이고 $\varphi^\sharp$은 [[reflection-method-for-reaction-diffusion|반사법]]의 연장이며, $\mathsf{H}_t$와 $\mathsf{H}^{\mathsf{B}}_t$는 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]와 [[reaction-diffusion-on-bounded-domains|디리클레 문제]]의 열흐름이다.

- **온 공간.** $X = \mathbb{R}^n$, $\mathsf{P}_t\varphi = \mathsf{H}_t\varphi$.
- **노이만 상자.** $X = \overline{\mathsf{B}}$이고 $\mathsf{P}_t\varphi$는 $\mathsf{H}_t\varphi^\sharp$을 $X$로 제한한 것이다.
- **디리클레 상자.** $f(0) = 0$이라 하자. $X = \overline{\mathsf{B}}$이고 함수는 모두 $\partial\mathsf{B}$에서 $0$이며 $\mathsf{P}_t\varphi = \mathsf{H}^{\mathsf{B}}_t\varphi$이다.

함수 $\varphi : X \to \mathbb{R}$는 유계이고 연속인 것만 생각한다. 해와 그 최대 존재 시각은 온 공간에서는 [[maximal-solutions-of-reaction-diffusion-equations|최대 해]], 상자에서는 반사법의 (1)과 (2)의 것이다.

**반응만 푸는 흐름.** $q \in \mathbb{R}$에 대하여 $y' = f(y)$, $y(0) = q$의 해의 시각 $t$에서의 값을 $\mathsf{N}_t(q)$로 쓴다. 그 시각까지 해가 있을 때만 정한다. 함수 $\varphi$에는 점마다 $(\mathsf{N}_t\varphi)(x) = \mathsf{N}_t(\varphi(x))$로 쓴다.

**리 분할.** $k > 0$일 때
$$
\mathsf{S}_k\varphi = \mathsf{N}_k(\mathsf{P}_k\varphi)
$$
로 두고, $\mathsf{S}_k^ju_0$을 시각 $t_j = jk$에서의 근삿값으로 삼는 방법을 **리 분할**(Lie splitting)이라 한다. 확산만 $k$만큼 풀고, 그 결과에서 반응만 $k$만큼 푼다.

$\alpha \le \beta$이고 $f(\alpha) \ge 0 \ge f(\beta)$이며, 디리클레 상자이면 $\alpha \le 0 \le \beta$라 하자. $[\alpha, \beta]$에서 $|f'|$와 $|f''|$의 최댓값을 $\mathcal{L}$, $K$라 한다. $u_0$의 값은 모두 $[\alpha, \beta]$에 든다. 다음이 성립한다. 범위가 주어지지 않은 $f$는 (1)의 (ii)에서 다룬다.

1. (**오차는 걸음에 비례한다**) $B \ge 0$이고 모든 $x, y \in X$에서 $|u_0(x) - u_0(y)| \le B\lVert x - y \rVert$라 하자.
   - (i) 처음 값이 $u_0$인 해 $u$는 모든 시각에서 있고, 모든 $k > 0$과 $j \ge 0$에서
     $$
     \begin{aligned}
     &\sup_X |\mathsf{S}_k^ju_0 - u(\cdot, t_j)| \\
     &\quad \le \frac{1}{2}KB^2\,t_j\,e^{2\mathcal{L}t_j}\,k
     \end{aligned}
     $$
     이다.
   - (ii) $\alpha$, $\beta$에 대한 가정 없이, 처음 값이 $u_0$인 해가 $[0, T]$에서 있다고 하자. 실수 $C$와 $k_0 > 0$이 있어, $0 < k \le k_0$이고 $t_j \le T$이면 $\mathsf{S}_k^ju_0$이 정해지고 $|\mathsf{S}_k^ju_0 - u(\cdot, t_j)| \le Ck$이다.
2. (**모든 걸음에서 지켜지는 것**) $k > 0$이 무엇이든 $\mathsf{S}_k$는 값이 $[\alpha, \beta]$에 드는 함수를 그런 함수로 옮기고, 그런 $\varphi \le \psi$에 대하여 $\mathsf{S}_k\varphi \le \mathsf{S}_k\psi$이다.
3. (**정확한 경우**) $f$가 일차함수 $f(s) = as + b$이면 모든 유계인 연속함수 $u_0$에서 $\mathsf{S}_k^ju_0 = u(\cdot, t_j)$이다. 온 공간과 노이만 상자에서 $u_0$이 상수일 때도 해가 있는 시각까지 그렇다. 여기서는 $\alpha$, $\beta$에 대한 가정이 필요하지 않다.
4. (**반응의 흐름의 식**)
   - (i) $f(s) = s(1 - s)$, $q \ge 0$이면 $\mathsf{N}_k(q) = \dfrac{qe^k}{1 - q + qe^k}$이다.
   - (ii) $f(s) = s - s^3$이면 $\mathsf{N}_k(q) = \dfrac{qe^k}{\sqrt{1 + q^2(e^{2k} - 1)}}$이다.
   - (iii) $p > 1$이고 $f(s) = |s|^{p-1}s$이면 $q > 0$이고 $(p - 1)q^{p-1}k < 1$일 때 $\mathsf{N}_k(q) = \bigl( q^{1-p} - (p - 1)k \bigr)^{-\frac{1}{p-1}}$이다.
5. (**한쪽으로 치우친 오차**) $[\alpha, \beta]$에서 $f'' \le 0$이면 모든 $j$와 $k$에서 $\mathsf{S}_k^ju_0 \ge u(\cdot, t_j)$이다. $f'' \ge 0$이면 $\mathsf{S}_k^ju_0 \le u(\cdot, t_j)$이다.
6. (**멈춘 모양이 어긋난다**) 상자에서 $[\alpha, \beta]$에 값을 갖는 정상해 $U$를 생각하고, $[\alpha, \beta]$에서 $f'' < 0$이라 하자. $k > 0$마다 $\mathsf{S}_k^jU$는 $j$에 대하여 점마다 단조증가하고, $j \to \infty$일 때 $\mathsf{S}_kV_k = V_k$인 연속함수 $V_k \ge U$로 고르게 수렴한다. $U$가 상수가 아니면 $V_k \ne U$이다. 곧 $U$는 $\mathsf{S}_k$로 바뀌지 않는 모양이 아니다.
7. (**한 걸음을 어림하는 두 도구**)
   - (i) $q \in [\alpha, \beta]$이면 모든 $s \ge 0$에서 $\mathsf{N}_s(q)$가 정해지고 $[\alpha, \beta]$에 든다. $r \ge 2$이고 $f$가 $r$번 연속미분가능하면, $(s, q)$에서의 값이 $\mathsf{N}_s(q)$인 함수는 $[0, \infty) \times [\alpha, \beta]$를 품는 어떤 열린집합에서 $r$번 연속미분가능하다. $q$에 대한 도함수를 $\mathsf{N}_s'$, $\mathsf{N}_s''$으로 쓰면 $0 < \mathsf{N}_s'(q) \le e^{\mathcal{L}s}$이고
     $$
     \begin{aligned}
     &\mathsf{N}_s''(q) = \mathsf{N}_s'(q) \\
     &\quad \cdot \int_0^s f''(\mathsf{N}_r(q))\,\mathsf{N}_r'(q)\,dr
     \end{aligned}
     $$
     이다.
   - (ii) 온 공간이나 디리클레 상자에서 $k > 0$이고 $v : X \times [0, k] \to [\alpha, \beta]$가 연속이며, $0 < s \le k$일 때 $X$의 안쪽에서 $C^{2,1}$이고 디리클레 상자이면 경계에서 $0$이라 하자. $C^{2,1}$은 [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 것이다. $\rho : [0, k] \to [0, \infty)$가 연속이고 그곳에서 $|\partial_sv - \operatorname{lap} v - f(v)| \le \rho(s)$라 하자. $w$가 처음 값이 $[\alpha, \beta]$에 드는 해이고 $s = 0$에서 $|v - w| \le z_0$이면 $0 \le s \le k$에서
     $$
     \begin{aligned}
     &|v - w| \le e^{\mathcal{L}s}z_0 \\
     &\ + \int_0^s e^{\mathcal{L}(s - r)}\rho(r)\,dr
     \end{aligned}
     $$
     이다.
:::

:::english
Let $n$ be a natural number and $f : \mathbb{R} \to \mathbb{R}$ twice continuously differentiable. Consider the reaction-diffusion equation $\partial_tu = \operatorname{lap} u + f(u)$ in one of the following settings, where $\mathsf{B}$ is an open box, $\varphi^\sharp$ is the extension of the entry on the reflection method, and $\mathsf{H}_t$, $\mathsf{H}^{\mathsf{B}}_t$ are the heat flows of the entries on mild solutions and on the Dirichlet problem.

- **Whole space.** $X = \mathbb{R}^n$, $\mathsf{P}_t\varphi = \mathsf{H}_t\varphi$.
- **Neumann box.** $X = \overline{\mathsf{B}}$, and $\mathsf{P}_t\varphi$ is the restriction of $\mathsf{H}_t\varphi^\sharp$ to $X$.
- **Dirichlet box.** Let $f(0) = 0$. Here $X = \overline{\mathsf{B}}$, all functions vanish on $\partial\mathsf{B}$, and $\mathsf{P}_t\varphi = \mathsf{H}^{\mathsf{B}}_t\varphi$.

Only bounded continuous functions $\varphi : X \to \mathbb{R}$ are considered. Solutions and their maximal existence times are those of the entry on maximal solutions for the whole space, and of parts (1) and (2) of the entry on the reflection method for boxes.

**The flow of the reaction alone.** For $q \in \mathbb{R}$ let $\mathsf{N}_t(q)$ be the value at time $t$ of the solution of $y' = f(y)$, $y(0) = q$; it is defined only if the solution exists up to that time. For functions, $(\mathsf{N}_t\varphi)(x) = \mathsf{N}_t(\varphi(x))$.

**Lie splitting.** For $k > 0$ put $\mathsf{S}_k\varphi = \mathsf{N}_k(\mathsf{P}_k\varphi)$. The method that takes $\mathsf{S}_k^ju_0$ as the approximation at time $t_j = jk$ is called **Lie splitting**: solve diffusion alone for time $k$, then reaction alone for time $k$.

Let $\alpha \le \beta$ and $f(\alpha) \ge 0 \ge f(\beta)$, and for the Dirichlet box $\alpha \le 0 \le \beta$. Let $\mathcal{L}$ and $K$ be the maxima of $|f'|$ and $|f''|$ on $[\alpha, \beta]$. All values of $u_0$ lie in $[\alpha, \beta]$. The following hold; for $f$ without such a range see (1)(ii).

1. (**The error is proportional to the step**) Let $B \ge 0$ and $|u_0(x) - u_0(y)| \le B\lVert x - y \rVert$ for all $x, y \in X$.
   - (i) The solution $u$ with initial value $u_0$ exists for all times, and for all $k > 0$ and $j \ge 0$
     $$
     \begin{aligned}
     &\sup_X |\mathsf{S}_k^ju_0 - u(\cdot, t_j)| \\
     &\quad \le \frac{1}{2}KB^2\,t_j\,e^{2\mathcal{L}t_j}\,k.
     \end{aligned}
     $$
   - (ii) Without the assumptions on $\alpha$, $\beta$, let the solution with initial value $u_0$ exist on $[0, T]$. There are a real number $C$ and $k_0 > 0$ such that for $0 < k \le k_0$ and $t_j \le T$ the function $\mathsf{S}_k^ju_0$ is defined and $|\mathsf{S}_k^ju_0 - u(\cdot, t_j)| \le Ck$.
2. (**Kept for every step size**) For every $k > 0$, $\mathsf{S}_k$ maps functions with values in $[\alpha, \beta]$ to such functions, and $\mathsf{S}_k\varphi \le \mathsf{S}_k\psi$ for such $\varphi \le \psi$.
3. (**Exact cases**) If $f(s) = as + b$, then $\mathsf{S}_k^ju_0 = u(\cdot, t_j)$ for every bounded continuous $u_0$. The same holds on the whole space and on the Neumann box if $u_0$ is constant, as long as the solution exists. The assumptions on $\alpha$, $\beta$ are not needed here.
4. (**Formulas for the reaction flow**)
   - (i) If $f(s) = s(1 - s)$ and $q \ge 0$, then $\mathsf{N}_k(q) = \dfrac{qe^k}{1 - q + qe^k}$.
   - (ii) If $f(s) = s - s^3$, then $\mathsf{N}_k(q) = \dfrac{qe^k}{\sqrt{1 + q^2(e^{2k} - 1)}}$.
   - (iii) If $p > 1$ and $f(s) = |s|^{p-1}s$, then $\mathsf{N}_k(q) = \bigl( q^{1-p} - (p - 1)k \bigr)^{-\frac{1}{p-1}}$ for $q > 0$ with $(p - 1)q^{p-1}k < 1$.
5. (**One-sided error**) If $f'' \le 0$ on $[\alpha, \beta]$, then $\mathsf{S}_k^ju_0 \ge u(\cdot, t_j)$ for all $j$ and $k$. If $f'' \ge 0$, then $\mathsf{S}_k^ju_0 \le u(\cdot, t_j)$.
6. (**The final shape is shifted**) On a box let $U$ be a steady state with values in $[\alpha, \beta]$, and let $f'' < 0$ on $[\alpha, \beta]$. For every $k > 0$ the functions $\mathsf{S}_k^jU$ increase pointwise in $j$ and converge uniformly, as $j \to \infty$, to a continuous function $V_k \ge U$ with $\mathsf{S}_kV_k = V_k$. If $U$ is not constant, then $V_k \ne U$; that is, $U$ is not left unchanged by $\mathsf{S}_k$.
7. (**Two tools for estimating one step**)
   - (i) If $q \in [\alpha, \beta]$, then $\mathsf{N}_s(q)$ is defined for all $s \ge 0$ and lies in $[\alpha, \beta]$. If $r \ge 2$ and $f$ is $r$ times continuously differentiable, the function with value $\mathsf{N}_s(q)$ at $(s, q)$ is $r$ times continuously differentiable on some open set containing $[0, \infty) \times [\alpha, \beta]$. Writing $\mathsf{N}_s'$, $\mathsf{N}_s''$ for the derivatives in $q$, we have $0 < \mathsf{N}_s'(q) \le e^{\mathcal{L}s}$ and
     $$
     \begin{aligned}
     &\mathsf{N}_s''(q) = \mathsf{N}_s'(q) \\
     &\quad \cdot \int_0^s f''(\mathsf{N}_r(q))\,\mathsf{N}_r'(q)\,dr.
     \end{aligned}
     $$
   - (ii) On the whole space or the Dirichlet box let $k > 0$ and let $v : X \times [0, k] \to [\alpha, \beta]$ be continuous, $C^{2,1}$ in the interior of $X$ for $0 < s \le k$, and zero on the boundary in the case of the Dirichlet box. Let $\rho : [0, k] \to [0, \infty)$ be continuous with $|\partial_sv - \operatorname{lap} v - f(v)| \le \rho(s)$ there. If $w$ is a solution whose initial value lies in $[\alpha, \beta]$ and $|v - w| \le z_0$ at $s = 0$, then for $0 \le s \le k$
     $$
     \begin{aligned}
     &|v - w| \le e^{\mathcal{L}s}z_0 \\
     &\ + \int_0^s e^{\mathcal{L}(s - r)}\rho(r)\,dr.
     \end{aligned}
     $$
:::

## 직관

확산만 있는 방정식은 열핵이나 푸리에 급수로 정확히 풀 수 있고, 반응만 있는 방정식은 자리마다 따로 푸는 상미분방정식입니다. 어려운 것은 둘이 함께 있을 때입니다. 리 분할은 짧은 시간 $k$ 동안 둘이 함께 하는 일을, 먼저 하나가 하고 이어서 다른 하나가 하는 일로 바꿉니다. 일차가 아닌 연립방정식을 풀 일이 없습니다.

어긋남은 순서를 바꾸면 결과가 달라지는 데서 옵니다. 값이 $0$인 곳과 $1$인 곳이 나란히 있다고 합시다. 먼저 섞고 반응시키면 $f(\frac{1}{2})$만큼 늘고, 먼저 반응시키고 섞으면 $\frac{1}{2}(f(0) + f(1))$만큼 늡니다. 둘이 다른 까닭은 $f$가 휘어 있고 값이 고르지 않기 때문입니다. 그래서 (1)의 상수에는 휜 정도 $K$와 기울기의 제곱 $B^2$이 함께 들어 있고, 둘 가운데 하나가 $0$이면 오차도 $0$입니다.

$f$가 [[convex-function|오목]]하면 섞고 나서 반응시키는 쪽이 더 많이 늡니다. 이 방법은 언제나 먼저 섞으므로 늘 넉넉하게 셈합니다. 그 한쪽 치우침이 걸음마다 쌓이면 멈추는 모양까지 옮겨 갑니다. 오래 계산한다고 사라지지 않고, $k$를 줄여야 사라집니다.

## 증명

:::idea
$v(x, s) = \mathsf{N}_s(\mathsf{P}_s\varphi)$가 만족하는 방정식을 구하면, 원래의 방정식에 $-\mathsf{N}_s''\lVert \operatorname{grad}\mathsf{P}_s\varphi \rVert^2$이 붙은 것이다. 이 항은 $s$에 비례해 작으므로 비교 원리로 한 걸음의 오차가 $k^2$에 비례한다는 것을 얻고, 걸음마다의 오차를 더한다.
:::

:::hint
$\mathsf{N}_s'(q)$는 지수함수로 적힌다. 그 식을 $q$로 한 번 더 미분하면 $s = 0$에서 $\mathsf{N}_s''$은 얼마인가?
:::

:::hint
여러 걸음의 오차는 $\mathsf{S}_k^{j+1}u_0 - u(\cdot, t_{j+1})$의 가운데에, $\mathsf{S}_k^ju_0$에서 출발한 참해의 시각 $k$의 값을 넣어 나누어 보라.
:::

:::proof
**기호.** 상자에서 $\varphi$의 범위와 립시츠 상수를 말할 때, 노이만 상자이면 $\varphi^\sharp$은 같은 범위와 같은 립시츠 상수를 갖는다. 접는 함수가 거리를 늘리지 않기 때문이다. 반응의 흐름은 연장과 순서를 바꿀 수 있으므로 $(\mathsf{S}_k\varphi)^\sharp = \mathsf{N}_k(\mathsf{H}_k\varphi^\sharp)$이고, 해도 $\mathbb{R}^n$의 해의 제한이다. 따라서 **노이만 상자의 주장은 온 공간의 주장에서 나온다**. (6)만 따로 본다. 아래에서는 온 공간과 디리클레 상자를 다룬다. $G$는 온 공간이면 $\mathbb{R}^n \times (0, k]$, 디리클레 상자이면 $\mathsf{B} \times (0, k]$이다.

$\alpha = \beta$이면 $f(\alpha) = 0$이고 $u_0$과 해와 $\mathsf{S}_k^ju_0$이 모두 상수 $\alpha$이므로 (1)의 (i), (2), (5), (6)과 (7)의 (ii)는 분명하다. (7)의 (i)의 증명은 그대로 쓸 수 있다. 아래에서는 $\alpha < \beta$로 둔다.

**반응의 흐름, (7)의 (i).** $f(\alpha) \ge 0 \ge f(\beta)$이므로 $[\alpha, \beta]$에서 출발한 $y' = f(y)$의 해는 모든 $t \ge 0$에서 있고 $[\alpha, \beta]$에 머문다. 실제로 [[spatially-homogeneous-solutions|자리에 관계없는 해]]의 (6)에서처럼 $[\alpha, \beta]$ 밖에서 $f$를 끝값으로 바꾼 방정식의 해는 $[\alpha, \beta]$에 들고, 그곳에서는 본래의 해이다. [[equilibrium-and-stability|상미분방정식의 해는 하나뿐]]이므로 $\mathsf{N}_s$는 단조증가하고 $\mathsf{N}_s\mathsf{N}_t = \mathsf{N}_{s+t}$이다([[flow-of-an-autonomous-system|자율계의 흐름]]). [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 (2)와 (5)에 의해 $(s, q)$에서의 값이 $\mathsf{N}_s(q)$인 함수는 $[0, \infty) \times [\alpha, \beta]$를 품는 어떤 열린집합에서 $f$와 같은 횟수만큼 연속미분가능하다. 같은 항목의 (4)에 의해 $\mathsf{N}_s'$은 $s$에 대한 일차방정식 $z' = f'(\mathsf{N}_s(q))z$, $z(0) = 1$의 해이므로
$$
\begin{aligned}
&\mathsf{N}_s'(q) \\
&\quad = \exp\Bigl( \int_0^s f'(\mathsf{N}_r(q))\,dr \Bigr)
\end{aligned}
$$
이다([[first-order-linear-equation|일계 선형 미분방정식]]). [[leibniz-integral-rule|라이프니츠 적분 규칙]]으로 한 번 더 미분하면
$$
\begin{aligned}
&\mathsf{N}_s''(q) = \mathsf{N}_s'(q) \\
&\quad \cdot \int_0^s f''(\mathsf{N}_r(q))\,\mathsf{N}_r'(q)\,dr
\end{aligned} \quad (\mathrm{a})
$$
이다. 따라서 $q \in [\alpha, \beta]$, $s \ge 0$에서
$$
\begin{gathered}
0 < \mathsf{N}_s'(q) \le e^{\mathcal{L}s}, \\
|\mathsf{N}_s''(q)| \le Kse^{2\mathcal{L}s}
\end{gathered} \quad (\mathrm{b})
$$
이다.

**확산의 흐름.** $\mathsf{P}_t$는 순서와 $[\alpha, \beta]$를 지킨다. 디리클레 상자에서는 $\alpha \le 0 \le \beta$를 쓴다($\mathsf{P}_t\beta \le \beta$, $\mathsf{P}_t\alpha \ge \alpha$). $\varphi$가 $B$-립시츠이면 $\mathsf{P}_t\varphi$도 그렇다. 온 공간이면 $\mathsf{H}_t$가 평행이동과 순서를 바꾸고 $|\varphi(x + a) - \varphi(x)| \le B\lVert a \rVert$이기 때문이다. 디리클레 상자이면 반사법의 (2)를 $f = 0$으로 쓸 때 $\mathsf{P}_t\varphi$는 $\mathsf{H}_t\varphi^\sharp$의 제한이고, $\varphi^\sharp$도 $B$-립시츠이다. 두 점을 잇는 선분을 벽에서 나누면 조각마다 $B$-립시츠이기 때문이다.

**(2).** $\mathsf{P}_k$와 $\mathsf{N}_k$가 모두 순서와 $[\alpha, \beta]$를 지키므로 합성도 그렇다. 디리클레 상자에서는 $f(0) = 0$이므로 $\mathsf{N}_k(0) = 0$이고 경계값도 $0$으로 남는다.

**한 걸음의 방정식.** $\varphi$의 값이 $[\alpha, \beta]$에 들고
$$
\begin{aligned}
q(x, s) &= (\mathsf{P}_s\varphi)(x), \\
v(x, s) &= \mathsf{N}_s(q(x, s))
\end{aligned}
$$
라 하자. $v$는 $X \times [0, k]$에서 연속이고, $s > 0$에서 $\partial_sq = \operatorname{lap} q$이며 $q$는 안쪽에서 매끄럽다. $\partial_s\mathsf{N}_s(q) = f(\mathsf{N}_s(q))$이므로 [[chain-rule-for-total-derivative|연쇄 법칙]]에 의해 $G$에서
$$
\begin{aligned}
\partial_sv &= f(v) + \mathsf{N}_s'(q)\operatorname{lap} q, \\
\operatorname{lap} v &= \mathsf{N}_s'(q)\operatorname{lap} q \\
&\quad + \mathsf{N}_s''(q)\lVert \operatorname{grad} q \rVert^2
\end{aligned}
$$
이다. 빼면
$$
\begin{aligned}
&\partial_sv - \operatorname{lap} v - f(v) \\
&\quad = -\mathsf{N}_s''(q)\lVert \operatorname{grad} q \rVert^2
\end{aligned} \quad (\mathrm{c})
$$
이다.

**비교, (7)의 (ii).** $\pi : \mathbb{R} \to [\alpha, \beta]$를 $[\alpha, \beta]$ 밖의 수를 가까운 끝으로 옮기는 함수라 하고 $\widehat{f} = f \circ \pi$라 하자. $\widehat{f}$는 $\mathcal{L}$-립시츠이다. 처음 값 $\varphi$의 값이 $[\alpha, \beta]$에 드는 해를 $w$라 하면 $w$의 값은 $[\alpha, \beta]$에 든다. 상수 $\alpha$와 $\beta$가 $\widehat{f}$의 방정식의 아랫해와 윗해이므로, $\widehat{f}$의 방정식의 해는 [[comparison-on-space-time-regions|시공간 영역 위의 비교 원리]]의 (4), (5)에 의해 그 사이에 있고, 그러면 본래의 방정식의 해이기도 하다. 값이 유계이므로 최대 해의 (2)에 의해 모든 시각에서 있다. 상자의 해에서도 디리클레 문제의 (3)에 의해 그렇다.

$v$, $w$, $\rho$, $z_0$이 (7)의 (ii)의 것이고 $z$가 $z' = \mathcal{L}z + \rho$, $z(0) = z_0$의 해라 하자. 일계 선형 미분방정식의 풀이에 의해 $z(s)$는 (7)의 (ii)의 오른쪽이고 $0$ 이상이다. 따라서
$$
|v - w| \le z(s) \quad (0 \le s \le k) \quad (\mathrm{d})
$$
를 보이면 된다. 실제로 $\widehat{f}$의 립시츠 조건에 의해 $w + z$는 $G$에서
$$
\begin{aligned}
&\partial_s(w + z) - \operatorname{lap}(w + z) \\
&\ = \widehat{f}(w) + \mathcal{L}z + \rho \\
&\ \ge \widehat{f}(w + z) + \rho
\end{aligned}
$$
를 만족하므로 반응항이 $\widehat{f}(\cdot) + \rho(s)$인 방정식의 윗해이고, $v$는 그 아랫해이다. 처음과 $\partial\mathsf{B}$에서 $v \le w + z$이므로 비교 원리의 (4), (5)에 의해 $v \le w + z$이다. $w - z \le v$도 같다.

이제 $\mathsf{E}_k\varphi = w(\cdot, k)$로 쓴다. (d)를 두 해에 $\rho = 0$으로 쓰면, 값이 $[\alpha, \beta]$에 드는 $\varphi$, $\psi$에 대하여
$$
\begin{aligned}
&\sup|\mathsf{E}_k\varphi - \mathsf{E}_k\psi| \\
&\quad \le e^{\mathcal{L}k}\sup|\varphi - \psi|
\end{aligned} \quad (\mathrm{e})
$$
이다.

**(1)의 (i).** $\varphi$가 $B'$-립시츠이면 $\lVert \operatorname{grad} q \rVert \le B'$이므로 (b)와 (c)에 의해 $\rho(s) = KB'^2se^{2\mathcal{L}s}$으로 둘 수 있다. $z_0 = 0$일 때
$$
\begin{aligned}
z(s) &= e^{\mathcal{L}s}\int_0^s KB'^2re^{\mathcal{L}r}\,dr \\
&\le \frac{1}{2}KB'^2s^2e^{2\mathcal{L}s}
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\sup|\mathsf{S}_k\varphi - \mathsf{E}_k\varphi| \\
&\quad \le \frac{1}{2}KB'^2k^2e^{2\mathcal{L}k}
\end{aligned}
$$
이다. $\mathsf{P}_k$가 립시츠 상수를 키우지 않고 $\mathsf{N}_k' \le e^{\mathcal{L}k}$이므로 $\mathsf{S}_k\varphi$는 $e^{\mathcal{L}k}B'$-립시츠이고, 귀납으로 $\varphi_i = \mathsf{S}_k^iu_0$은 $e^{\mathcal{L}t_i}B$-립시츠이다. $E_i = \sup|\varphi_i - u(\cdot, t_i)|$로 쓰면 $u(\cdot, t_{i+1}) = \mathsf{E}_ku(\cdot, t_i)$이므로 (e)에 의해
$$
\begin{aligned}
E_{i+1} &\le e^{\mathcal{L}k}E_i \\
&\quad + \frac{1}{2}KB^2k^2e^{2\mathcal{L}(t_i + k)}
\end{aligned}
$$
이다. $E_0 = 0$에서 시작해 풀면
$$
\begin{aligned}
E_j &\le \frac{1}{2}KB^2k^2 \\
&\quad \cdot \sum_{i=0}^{j-1}e^{\mathcal{L}k(j-1-i) + 2\mathcal{L}k(i+1)}
\end{aligned}
$$
이고, 지수는 $\mathcal{L}k(j + 1 + i) \le 2\mathcal{L}kj$이므로 합은 $je^{2\mathcal{L}t_j}$ 이하이다. $k^2j = kt_j$이므로 주장이 나온다.

**(1)의 (ii).** $[0, T]$에서 $|u| \le M$이라 하자. [[smooth-bump-functions|이음 함수]]로 $[-(M + 1), M + 1]$에서 $1$이고 $|s| \ge M + 2$에서 $0$이며 $0 \le \chi \le 1$인 매끄러운 $\chi : \mathbb{R} \to \mathbb{R}$를 만들고 $\widetilde{f} = \chi f$라 하자. $\alpha = -(M + 2)$, $\beta = M + 2$에서 $\widetilde{f}$는 $0$이고, $f(0) = 0$이면 $\widetilde{f}(0) = 0$이다. $|u| \le M$이므로 $u$는 $\widetilde{f}$의 방정식의 해이기도 하다. $\widetilde{f}$에 대한 반응의 흐름과 리 분할을 $\widetilde{\mathsf{N}}$, $\widetilde{\mathsf{S}}$라 하면 (i)에 의해 $C$가 있어 $t_j \le T$일 때 $|\widetilde{\mathsf{S}}_k^ju_0 - u(\cdot, t_j)| \le Ck$이다. $A_0 = \max|\widetilde{f}|$라 하고 $k_0(C + A_0) \le 1$인 $k_0 > 0$을 잡자. $0 < k \le k_0$이면 $|\widetilde{\mathsf{S}}_k^ju_0| \le M + Ck$이고, 여기에 $\mathsf{P}_k$를 써도 그 크기를 넘지 않으며, 이어서 $0 \le s \le k$ 동안 $\widetilde{\mathsf{N}}_s$로 움직이는 거리는 $A_0k$ 이하이다. 그래서 값은 줄곧 $[-(M + 1), M + 1]$에 머물고, 거기서 $\widetilde{f} = f$이므로 $\widetilde{\mathsf{N}}_k$의 값은 $\mathsf{N}_k$의 값이다. 귀납으로 $\mathsf{S}_k^ju_0 = \widetilde{\mathsf{S}}_k^ju_0$이다.

**(3).** $f(s) = as + b$이면 $\mathsf{N}_s$는 $q$의 일차함수이고 모든 $s \ge 0$에서 정해지므로 $\mathsf{N}_s'' = 0$이다. $u_0$이 온 공간에서 상수이면 $q$도 상수이고 $\operatorname{grad} q = 0$이다. 이때는 $u_0$에서 출발한 상미분방정식의 해가 있는 시각까지만 생각한다. 어느 경우든 (c)의 오른쪽이 $0$이므로 $v$는 유계이고 연속인 고전적 해이고, 해는 하나뿐이므로([[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 (1)의 (ii), 디리클레 문제의 (2)) $\mathsf{S}_ku_0 = u(\cdot, k)$이다. 되풀이한다. 상수의 경우 $\mathsf{S}_ku_0$도 상수이다.

**(4).** 자리에 관계없는 해의 (2)이다.

**(5).** $f'' \le 0$이면 (a)에 의해 $\mathsf{N}_s'' \le 0$이므로 (c)의 오른쪽은 $0$ 이상이고, $v$는 $\widehat{f}$의 방정식의 윗해이다. 비교 원리에 의해 $v \ge w$, 곧 $\mathsf{S}_k\varphi \ge \mathsf{E}_k\varphi$이다. 같은 비교에 의해 $\varphi \ge \psi$이면 $\mathsf{E}_k\varphi \ge \mathsf{E}_k\psi$이다. $\varphi_j \ge u(\cdot, t_j)$이면
$$
\varphi_{j+1} \ge \mathsf{E}_k\varphi_j \ge \mathsf{E}_ku(\cdot, t_j) = u(\cdot, t_{j+1})
$$
이므로 [[mathematical-induction|귀납]]으로 끝난다. $f'' \ge 0$이면 부등호가 모두 뒤집힌다.

**(6).** $U$는 시각에 따르지 않는 해이므로 (5)에 의해 $\mathsf{S}_kU \ge U$이다. (2)에 의해 $\mathsf{S}_k^{j+1}U \ge \mathsf{S}_k^jU$이고 값은 $\beta$ 이하이므로 $\varphi_j = \mathsf{S}_k^jU$는 점마다 어떤 $V_k$로 수렴하며 $U \le V_k \le \beta$이다. $M_0 = \max(|\alpha|, |\beta|)$라 하면 $|\varphi_j| \le M_0$이고, [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 (6)에 의해 $\mathsf{H}_k\varphi_j^\sharp$의 기울기는 $\frac{M_0}{\sqrt{\pi k}}$ 이하이다. 그래서 $j \ge 1$인 $\varphi_j$는 모두 같은 상수로 립시츠이고, 극한 $V_k$도 그러하므로 연속이다. $X$는 콤팩트이므로 [[dini-theorem|디니 정리]]에 의해 수렴은 고르다. $|\mathsf{P}_k\varphi_j - \mathsf{P}_kV_k| \le \sup|\varphi_j - V_k|$이고 $\mathsf{N}_k$는 $[\alpha, \beta]$에서 립시츠이므로 $\mathsf{S}_k\varphi_j \to \mathsf{S}_kV_k$이다. 왼쪽은 $\varphi_{j+1}$이므로 $\mathsf{S}_kV_k = V_k$이다.

$V_k = U$라 하자. $U \le \mathsf{S}_kU \le V_k$이므로 $\mathsf{S}_kU = U$이다. $\varphi = U$로 만든 $v$는 $\widehat{f}$의 방정식의 고전적인 윗해이고 $v \ge U$이며 $v(\cdot, k) = U$이다. 어떤 $0 < s < k$와 안쪽의 점 $x$에서 $v(x, s) > U(x)$이면, 비교 원리의 (6)을 시각 $s$부터 쓸 때 시각 $k$에 안쪽의 모든 점에서 $v > U$가 되어 어긋난다. 노이만 상자에서도 안쪽 $\mathsf{B}$에서 같은 말을 쓴다. 따라서 $0 \le s \le k$에서 $v = U$이고, (c)의 왼쪽은 $0$이다. $f'' < 0$이므로 (a)에 의해 $s > 0$이면 $\mathsf{N}_s'' < 0$이고, 그래서 안쪽에서 $\operatorname{grad} q(\cdot, s) = 0$이다. $q(\cdot, s) = \mathsf{P}_sU$는 상수이고, $s \to 0$으로 보내면 $U$도 상수이다.
:::

## 예시와 반례

:::example[로지스틱 방정식의 오차]
$f(s) = s(1 - s)$, 구간 $(0, \pi)$의 노이만 문제, $u_0 = 0.5 + 0.4\cos x$입니다. $[\alpha, \beta] = [0, 1]$에서 $\mathcal{L} = 1$, $K = 2$이고 $B = 0.4$입니다. 한 걸음은 푸리에 계수마다 $e^{-\nu^2k}$을 곱하고, 점마다 (4)의 (i)을 쓰는 것입니다. $t = 1$에서 가장 큰 오차는 다음과 같습니다.

| $k$ | 잰 오차 | (1)의 상한 |
|---|---|---|
| $\frac{1}{10}$ | $0.00320$ | $0.118$ |
| $\frac{1}{20}$ | $0.00162$ | $0.0591$ |
| $\frac{1}{40}$ | $0.00082$ | $0.0296$ |
| $\frac{1}{80}$ | $0.00041$ | $0.0148$ |

둘 다 $k$에 비례합니다. $f'' = -2$이므로 (5)에 의해 계산한 값은 모든 점에서 참해 이상이고, 잰 값에서도 그렇습니다.
:::

:::example[오래 계산해 얻은 정상해]
$f(s) = s(1 - s)$, 구간 $(0, 5)$의 디리클레 문제의 양의 정상해 $U$는 최댓값이 약 $0.6990$입니다. 리 분할을 멈출 때까지 되풀이한 $V_k$의 최댓값은 다음과 같습니다.

| $k$ | $0.4$ | $0.2$ | $0.1$ |
|---|---|---|---|
| $\max V_k$ | $0.7390$ | $0.7195$ | $0.7094$ |

(6)대로 모두 $U$보다 큽니다. 차이는 약 $0.040$, $0.021$, $0.010$으로 $k$에 비례하는 듯 줄어듭니다. 확산을 음함수로, 반응을 양함수로 푸는 차분법의 멈춘 값은 $k$에 따르지 않았습니다. 정상해를 구하려고 오래 계산한다면 이 차이가 중요합니다.
:::

:::counterexample[선형이라도 자리에 따르는 반응]
반응이 일차이면 정확하다는 (3)은 계수가 상수일 때의 말입니다. $\mathbb{R}$에서 $\partial_tu = \partial_x^2u + c(x)u$, $c(x) = \cos x$이고 처음 값이 상수 $1$이라 합시다. 확산은 $1$을 바꾸지 않고, 반응만 풀면 자리마다 $e^{kc(x)}$이 곱해지므로 한 걸음의 결과는 $e^{kc(x)}$입니다. 이것이 모든 작은 $k$에서 참해라면 $u(x, t) = e^{tc(x)}$가 방정식을 만족해야 합니다. 그런데
$$
\begin{aligned}
&\partial_tu - \partial_x^2u - cu \\
&\quad = -\bigl( tc'' + t^2(c')^2 \bigr)e^{tc}
\end{aligned}
$$
이고 $x = 0$에서 이 값은 $te^t$으로 $0$이 아닙니다. 두 부분이 모두 선형이어도 순서를 바꿀 수 없으면 분할은 정확하지 않습니다.
:::

:::counterexample[범위는 지켜지지만 에너지는 늘 수 있다]
$f(s) = s - s^3$이면 (2)에 의해 $|u_0| \le 1$일 때 $k$가 아무리 커도 계산한 값의 절댓값은 $1$ 이하입니다. 그래도 에너지 $\int \bigl( \frac{1}{2}(\partial_xu)^2 - F(u) \bigr)dx$가 줄어든다는 보장은 없습니다. 구간 $(0, 10)$의 노이만 문제에는 $-1$과 $1$ 가까이를 잇는 정상해가 있고 그 에너지는 약 $-1.5572$입니다. 이 정상해에서 출발해 $k = 0.5$로 한 걸음 가면 에너지는 약 $-1.5481$로 늘고, 되풀이하면 약 $-1.5291$에서 멈춥니다. $k = 0.1$이면 멈추는 값은 약 $-1.5563$입니다. 참해는 그 자리에 머뭅니다. 늘어난 까닭은 (6)에서와 같이 멈춘 모양이 어긋나기 때문입니다.
:::

## 확인 질문

:::check[$f(s) = s^2$이고 $u_0$이 상수 $1$이다. $k = 0.5$로 두 걸음 가려고 하면 어떤 일이 생기는가?]
$u_0$이 상수이므로 (3)에 의해 분할은 정확합니다. 한 걸음 뒤의 값은 $\frac{1}{1 - 0.5} = 2$입니다. 둘째 걸음에서는 (4)의 (iii)에서 $p = 2$이고 $(p - 1)q^{p-1}k = 2 \cdot 0.5 = 1$이므로 $\mathsf{N}_k(2)$가 정해지지 않습니다. 참해가 $t = 1$에서 폭발하기 때문입니다. 차분법과 달리 이 방법은 폭발을 지나쳐 계속되지 않습니다. 값이 $[\alpha, \beta]$에 갇히지 않는 반응에서는 (1)의 (ii)처럼 걸음의 크기에 조건이 필요합니다.
:::

:::check[순서를 바꾸어 반응을 먼저 풀고 확산을 나중에 풀면, $f'' \le 0$일 때 오차는 어느 쪽으로 치우치는가? 온 공간에서 $f(s) = s(1 - s)$인 경우 한 걸음만 생각해 보라.]
아래쪽입니다. $v = \mathsf{H}_s(\mathsf{N}_s\varphi)$로 두면 $\partial_sv = \operatorname{lap} v + \mathsf{H}_sf(\mathsf{N}_s\varphi)$입니다. $\mathsf{H}_s$는 전체 무게가 $1$인 평균이고 $f$가 오목하므로 $\mathsf{H}_sf(p) \le f(\mathsf{H}_sp)$이고, 따라서 $\partial_sv \le \operatorname{lap} v + f(v)$입니다. $v$는 아랫해이므로 참해 이하입니다. 두 순서의 오차가 반대쪽으로 치우친다는 것은, 반씩 나누어 앞뒤로 놓으면 서로 지울 수 있으리라는 짐작을 줍니다.
:::
