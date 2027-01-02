---
title: 아랫해에서 출발한 해는 단조롭게 정상해로 간다
title_en: Monotone Flow to Steady States
aliases: [단조 흐름, 아랫해와 윗해의 방법, 상하해 방법, method of sub- and supersolutions, monotone flow]
kind: method
field: partial-differential-equations
msc: ["35K57", "35B40", "35B51", "35J61"]
level: grad
summary: "정상 아랫해에서 출발한 해는 시각에 따라 늘어나고, 정상 윗해가 위에 있으면 정상해로 고르게 수렴한다는 것을 증명한다. 그렇게 얻은 가장 작은 정상해와 가장 큰 정상해로 그 사이의 모든 처음 값의 끝을 가두고, 아랫해와 윗해를 만드는 세 방법을 준다."
requires: [reaction-diffusion-equation, comparison-on-space-time-regions, reaction-diffusion-on-bounded-domains, reflection-method-for-reaction-diffusion, regularity-and-limits-of-reaction-diffusion-solutions, maximal-solutions-of-reaction-diffusion-equations, spatially-homogeneous-solutions, boundary-continuity-by-barriers, dirichlet-eigenvalues-of-a-bounded-open-set, smoothness-of-eigenfunctions, bounds-for-dirichlet-eigenfunctions, positive-part-in-h1, lipschitz-functions-of-l2-elements, maximum-principle-for-elliptic-operators, classical-solvability-of-the-poisson-problem, integration-by-parts, heine-borel-in-rn, interior-and-closure, boundary, open-set-in-metric-space]
sources:
  - ref: muratov-zhong-threshold-phenomena
    loc: "Section 2, Proof of Proposition 2.1 (p.4), Section 3, Lemma 3.3 의 증명 (p.12)"
    checked: original
    note: "출처는 실수 전체 위의 문제에서 max{1, sup|φ|} 인 상수가 언제나 윗해라는 것을 해의 존재에 쓴다. 진술 (4)의 (i)과 같은 생각이다. Lemma 3.3 의 증명은 구간에서 아랫해인 상수 θ* 로부터 출발하고 양 끝의 값이 θ* 인 해가 정상해로 고르게 간다는 것을 다른 문헌을 가리키며 쓴다. 진술 (1)의 (i)과 같은 발상이다. 유계 영역과 상자의 진술 (1)–(4)와 그 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$f : \mathbb{R} \to \mathbb{R}$는 국소 립시츠이고, [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \operatorname{lap} u + f(u)$를 다음 두 문제 가운데 하나로 푼다.

- **(D)** $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이고 [[boundary|경계]] $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족하며, 경계값은 $0$이다. 해는 [[reaction-diffusion-on-bounded-domains|반응확산 방정식의 디리클레 문제]]의 최대 해이고, 처음 값은 $\Omega$에서 유계인 연속함수이다.
- **(N)** $\Omega$는 열린 상자이고 모든 면이 노이만 면이다. 해는 [[reflection-method-for-reaction-diffusion|반사법]]의 (1)의 최대 해이고, 처음 값은 $\overline{\Omega}$에서 연속인 함수이다.

처음 값이 $\varphi$인 최대 해를 $u(x, t; \varphi)$, 그 최대 존재 시각을 $T^*(\varphi)$로 쓴다. $\overline{\Omega}$는 [[interior-and-closure|폐포]]이다.

**정상해.** $U \in C(\overline{\Omega})$가 $\Omega$에서 두 번 연속미분가능하고 $\operatorname{lap} U + f(U) = 0$이며, (D)이면 $\partial\Omega$에서 $U = 0$이고, (N)이면 일계와 이계 편도함수가 $\overline{\Omega}$의 연속함수로 늘어나고 모든 면에서 $\partial_\nu U = 0$일 때 $U$를 그 문제의 **정상해**라 한다.

**경계조건에 맞는 아랫해와 윗해.** $\underline{V} \in C(\overline{\Omega})$가 $\Omega$에서 [[comparison-on-space-time-regions|정상 아랫해]]이고, (D)이면 $\partial\Omega$에서 $\underline{V} \le 0$, (N)이면 모든 면의 모든 점에서 $\partial_\nu\underline{V}$가 있고 $\partial_\nu\underline{V} \le 0$일 때, $\underline{V}$가 **경계조건에 맞는 정상 아랫해**라 한다. 부등호를 모두 뒤집어 **경계조건에 맞는 정상 윗해** $\overline{V}$를 정한다.

- **쓸 수 있는 때.** 방정식이 하나이고, $\underline{V} \le \overline{V}$인 두 함수를 찾을 수 있을 때.
- **첫째 단계.** $\underline{V}$와 $\overline{V}$를 만든다. 상수, 첫째 고유함수의 작은 배수, $-\operatorname{lap} w = 1$의 해의 배수를 먼저 시험한다((4)).
- **둘째 단계.** 안쪽의 부등식, 경계의 부호, 순서 $\underline{V} \le \overline{V}$를 확인한다. 셋 가운데 하나라도 빠지면 결론이 없다.
- **셋째 단계.** (1)에 의해 그 사이에 정상해가 있다. 가장 작은 것과 가장 큰 것을 $\underline{V}$와 $\overline{V}$에서 출발한 해의 극한으로 얻는다.
- **넷째 단계.** 둘이 같다는 것을 따로 보인다. 그러면 $\underline{V}$와 $\overline{V}$ 사이의 모든 처음 값에서 해가 그 정상해로 간다((3)).
- **안 되는 때.** 순서가 거꾸로일 때, 비교 원리가 없는 연립방정식일 때. 가장 작은 것과 가장 큰 것 사이에 있는 다른 정상해는 이 방법이 알려 주지 않는다.

다음이 성립한다.

1. (**단조로운 수렴**) $\underline{V}$가 경계조건에 맞는 정상 아랫해이고 $u = u(\,\cdot\,; \underline{V})$라 하자.
   - (i) $u \ge \underline{V}$이고, 모든 $x$에서 $u(x, t)$는 $t$에 대하여 단조증가이다. $u$가 $0 \le t < T^*(\underline{V})$에서 위로 유계이면 $T^*(\underline{V}) = \infty$이고, $t \to \infty$일 때 $u(\cdot, t)$는 $\overline{\Omega}$에서 고르게 정상해 $U$로 수렴한다. $U$는 $\underline{V}$ 이상인 정상해 가운데 가장 작다. 윗해 $\overline{V}$에서 출발한 해는 단조감소이고, 아래로 유계이면 $\overline{V}$ 이하인 정상해 가운데 가장 큰 것으로 고르게 수렴한다.
   - (ii) $\overline{V}$가 경계조건에 맞는 정상 윗해이고 $\underline{V} \le \overline{V}$이면 두 해가 모두 유계이다. 그 극한을 $U_{\min}$, $U_{\max}$라 하면 $\underline{V} \le U_{\min} \le U_{\max} \le \overline{V}$이다.

   (2)와 (3)에서는 (1)의 (ii)의 가정과 기호를 쓴다.
2. (**사이의 정상해**) $\underline{V} \le U \le \overline{V}$인 모든 정상해 $U$는 $U_{\min} \le U \le U_{\max}$이다.
3. (**사이의 처음 값**) $\underline{V} \le u_0 \le \overline{V}$이면 $T^*(u_0) = \infty$이고, 모든 $\varepsilon > 0$에 대하여 $t_0$이 있어 $t \ge t_0$인 모든 $t$와 모든 $x$에서
   $$
   \begin{aligned}
   U_{\min}(x) - \varepsilon &\le u(x, t; u_0) \\
   &\le U_{\max}(x) + \varepsilon
   \end{aligned}
   $$
   이다. $U_{\min} = U_{\max}$이면 $u(\cdot, t; u_0)$은 그 정상해로 고르게 수렴한다.
4. (**만드는 법**)
   - (i) 상수 $c$는 (N)에서 $f(c) \ge 0$이면 경계조건에 맞는 정상 아랫해, $f(c) \le 0$이면 정상 윗해이다. (D)에서는 앞의 것에 $c \le 0$, 뒤의 것에 $c \ge 0$을 더하면 그렇다.
   - (ii) (D)에서 $f(0) = 0$이고 $f$가 $0$에서 미분가능하다고 하자. $\Omega' \subseteq \Omega$는 공집합이 아닌 열린집합이고 $\partial\Omega'$의 모든 점에서 바깥 공 조건을 만족하며 $f'(0) > \lambda_1(\Omega')$이라 하자. $\lambda_1(\Omega')$은 [[dirichlet-eigenvalues-of-a-bounded-open-set|첫째 디리클레 고윳값]]이다. 그러면 $\lambda_1(\Omega')$의 [[smoothness-of-eigenfunctions|고유함수]] $E$로서 $E \ge 0$인 것이 있고, 그런 $E$마다 $\varepsilon_0 > 0$이 있어 $0 < \varepsilon \le \varepsilon_0$이면 $\Omega'$에서 $\varepsilon E$, 밖에서 $0$인 함수는 경계조건에 맞는 정상 아랫해이다.
   - (iii) (D)에서 $w \in C(\overline{\Omega})$가 $\Omega$에서 두 번 연속미분가능하고 $-\operatorname{lap} w = 1$이며 $\partial\Omega$에서 $0$이면 $w \ge 0$이다. $A > 0$이고 $0 \le s \le A\max w$에서 $f(s) \le A$이면 $Aw$는 경계조건에 맞는 정상 윗해이다.
:::

:::english
Let $f : \mathbb{R} \to \mathbb{R}$ be locally Lipschitz. We solve $\partial_tu = \operatorname{lap} u + f(u)$ as one of two problems. **(D)**: $\Omega \subseteq \mathbb{R}^n$ is a nonempty bounded open set satisfying the exterior ball condition at every boundary point, the boundary values are $0$, solutions are the maximal solutions of the Dirichlet problem on a bounded domain, and initial data are bounded continuous functions on $\Omega$. **(N)**: $\Omega$ is an open box all of whose faces are Neumann faces, solutions are the maximal solutions given by the reflection method, and initial data are continuous on $\overline{\Omega}$. Write $u(x, t; \varphi)$ for the maximal solution with initial data $\varphi$ and $T^*(\varphi)$ for its maximal existence time.

A **steady state** of the problem is a function $U \in C(\overline{\Omega})$, twice continuously differentiable in $\Omega$, with $\operatorname{lap} U + f(U) = 0$, such that in case (D) $U = 0$ on $\partial\Omega$, and in case (N) its first and second partial derivatives extend continuously to $\overline{\Omega}$ and $\partial_\nu U = 0$ on every face. A function $\underline{V} \in C(\overline{\Omega})$ is a **steady subsolution compatible with the boundary condition** if it is a steady subsolution in $\Omega$ and, in case (D), $\underline{V} \le 0$ on $\partial\Omega$, in case (N), $\partial_\nu\underline{V}$ exists and is $\le 0$ at every point of every face. Reversing all inequalities defines a compatible steady supersolution $\overline{V}$.

- **When it applies.** There is a single equation and one can find two such functions with $\underline{V} \le \overline{V}$.
- **First step.** Construct $\underline{V}$ and $\overline{V}$; try constants, small multiples of a first eigenfunction, and multiples of the solution of $-\operatorname{lap} w = 1$ ((4)).
- **Second step.** Check the inequality inside, the sign at the boundary and the order $\underline{V} \le \overline{V}$. If one of the three is missing there is no conclusion.
- **Third step.** By (1) there is a steady state in between; the smallest and the largest are the limits of the solutions starting from $\underline{V}$ and $\overline{V}$.
- **Fourth step.** Show separately that the two coincide. Then the solution tends to that steady state for all initial data between $\underline{V}$ and $\overline{V}$ ((3)).
- **When it fails.** The order is reversed, or the problem is a system without a comparison principle. The method does not reveal other steady states between the smallest and the largest.

The following hold.

1. (**Monotone convergence**) Let $\underline{V}$ be a compatible steady subsolution and $u = u(\,\cdot\,; \underline{V})$.
   - (i) $u \ge \underline{V}$, and $u(x, t)$ is nondecreasing in $t$ for every $x$. If $u$ is bounded above for $0 \le t < T^*(\underline{V})$, then $T^*(\underline{V}) = \infty$ and $u(\cdot, t)$ converges uniformly on $\overline{\Omega}$ to a steady state $U$ as $t \to \infty$; $U$ is the smallest steady state that is $\ge \underline{V}$. The solution starting from a compatible steady supersolution $\overline{V}$ is nonincreasing and, if bounded below, converges uniformly to the largest steady state $\le \overline{V}$.
   - (ii) If $\overline{V}$ is a compatible steady supersolution with $\underline{V} \le \overline{V}$, both solutions are bounded, and their limits $U_{\min}$, $U_{\max}$ satisfy $\underline{V} \le U_{\min} \le U_{\max} \le \overline{V}$.

   Parts (2) and (3) use the assumptions and notation of (1)(ii).
2. (**Steady states in between**) Every steady state $U$ with $\underline{V} \le U \le \overline{V}$ satisfies $U_{\min} \le U \le U_{\max}$.
3. (**Initial data in between**) If $\underline{V} \le u_0 \le \overline{V}$, then $T^*(u_0) = \infty$, and for every $\varepsilon > 0$ there is $t_0$ such that $U_{\min}(x) - \varepsilon \le u(x, t; u_0) \le U_{\max}(x) + \varepsilon$ for all $t \ge t_0$ and all $x$. If $U_{\min} = U_{\max}$, then $u(\cdot, t; u_0)$ converges uniformly to that steady state.
4. (**Constructions**)
   - (i) In case (N) a constant $c$ is a compatible steady subsolution if $f(c) \ge 0$ and a compatible steady supersolution if $f(c) \le 0$. In case (D) the same holds if in addition $c \le 0$ in the first case and $c \ge 0$ in the second.
   - (ii) In case (D) let $f(0) = 0$ and let $f$ be differentiable at $0$. Let $\Omega' \subseteq \Omega$ be a nonempty open set satisfying the exterior ball condition at every boundary point, with $f'(0) > \lambda_1(\Omega')$, the first Dirichlet eigenvalue. Then $\lambda_1(\Omega')$ has an eigenfunction $E \ge 0$, and for every such $E$ there is $\varepsilon_0 > 0$ such that for $0 < \varepsilon \le \varepsilon_0$ the function equal to $\varepsilon E$ in $\Omega'$ and $0$ outside is a compatible steady subsolution.
   - (iii) In case (D) let $w \in C(\overline{\Omega})$ be twice continuously differentiable in $\Omega$ with $-\operatorname{lap} w = 1$ and $w = 0$ on $\partial\Omega$. Then $w \ge 0$. If $A > 0$ and $f(s) \le A$ for $0 \le s \le A\max w$, then $Aw$ is a compatible steady supersolution.
:::

## 직관

아랫해는 "지금 이 모양이면 줄어들려는 자리가 없다"는 함수입니다. 그 모양에서 출발한 해는 처음 모양 아래로 내려가지 않습니다. 그 뒤로도 되돌아가지 않습니다. 잠깐 뒤의 해는 처음 모양보다 위에 있고, 비교 원리에 의해 위에서 출발한 해는 늘 위에 있으므로, 더 기다린 해가 언제나 덜 기다린 해 이상이기 때문입니다.

위에 윗해가 덮고 있으면 해는 한없이 올라갈 수 없습니다. 올라가되 막혀 있으므로 어딘가에 멈추고, 멈춘 자리는 더 변하지 않는 모양, 곧 정상해입니다. 정상해의 방정식을 풀지 않고도 해가 있다는 것을 아는 셈입니다.

가장 작은 정상해와 가장 큰 정상해는 그 사이의 모든 해를 양쪽에서 끼웁니다. 둘이 같으면 끼인 해는 갈 곳이 하나뿐입니다. 그래서 이 방법은 정상해의 존재와 긴 시간의 행동을 한꺼번에 줍니다. [[monotone-iteration-for-steady-states|단조 반복법]]은 시각 대신 되풀이한 횟수로 같은 일을 하는 계산법입니다.

아랫해와 윗해는 해가 아니어도 되고 꺾여 있어도 됩니다. 이 느슨함이 방법의 힘입니다. 영역의 한구석에만 작은 언덕을 놓고 나머지를 $0$으로 두어도 아랫해가 될 수 있습니다. 대신 얻는 것도 느슨합니다. 둘 사이에 무엇이 더 있는지는 따로 물어야 합니다.

## 왜 올바른가

**두 해의 순서.** (D)에서는 반응확산 방정식의 디리클레 문제의 (4), (N)에서는 반사법의 (5)의 (i)에 의해, 처음 값이 $\varphi \le \psi$이면 두 해가 모두 있는 시각에서 $u(\cdot, t; \varphi) \le u(\cdot, t; \psi)$입니다. 또 두 항목이 가져다 쓰는 [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]의 (1)과 (2)에 의해, 시각 $s$의 값에서 다시 출발한 해는 원래의 해를 $s$만큼 민 것이고, 유계인 해는 모든 시각에서 있습니다. 정상해 $U$에서 출발한 해는 $U$ 자신입니다.

**(1)의 (i).** $u \ge \underline{V}$라는 것은 (D)에서는 반응확산 방정식의 디리클레 문제의 (5)이고, (N)에서는 반사법의 (5)의 (i)에 아랫해 $\underline{V}$와 고전적 해 $u$를 넣은 것입니다. $0 < s < T^*(\underline{V})$라 합시다. $u(\cdot, s) \ge \underline{V}$이므로 두 해의 순서에 의해
$$
\begin{aligned}
u(x, t + s) &= u(x, t; u(\cdot, s)) \\
&\ge u(x, t)
\end{aligned}
$$
입니다. 곧 $u$는 $t$에 대하여 단조증가입니다.

$u$가 위로 유계라 합시다. 아래로는 $\min\underline{V}$ 이상이므로 $|u| \le M$인 $M > 0$이 있고 $T^*(\underline{V}) = \infty$입니다. 모든 $x$에서 $u(x, t)$는 단조증가이고 위로 유계이므로 $t \to \infty$일 때 그 상한 $U(x)$로 갑니다.

(D)에서는 [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 (4)에 의해 $U$가 $\Omega$에서 두 번 연속미분가능하고 $\operatorname{lap} U + f(U) = 0$이며, $\Omega$의 콤팩트 집합마다 고르게 수렴합니다. 경계 가까이는 따로 봅니다. $|s| \le M$에서 $|f(s)|$의 최댓값을 $A$라 하고 $t \ge 1$이라 합시다. 시각 $t - 1$에서 다시 출발한 적분방정식에서
$$
\begin{aligned}
&|u(x, t)| \le \beta(x), \\
&\beta(x) = M(\mathsf{H}^\Omega_11)(x) + A\,\mathsf{W}_\Omega[1](x, 1)
\end{aligned}
$$
입니다. 반응확산 방정식의 디리클레 문제의 (1)에 의해 $\beta$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$입니다. $|U| \le \beta$이므로 $\partial\Omega$에서 $0$으로 둔 $U$는 $\overline{\Omega}$에서 연속이고, 정상해입니다. $\varepsilon > 0$이면 $\{x \in \overline{\Omega} : \beta(x) \ge \varepsilon/2\}$는 $\Omega$에 포함되는 유계 닫힌집합이라 [[heine-borel-in-rn|콤팩트]]하고, 그 밖에서는 $|u - U| \le 2\beta < \varepsilon$입니다. 그래서 수렴은 $\overline{\Omega}$에서 고릅니다.

(N)에서는 반사법의 (1)에 의해 $u$는 $\mathbb{R}^n$에서 처음 값이 $\underline{V}^\sharp$인 해의 제한이고, 그 해는 상자의 면마다 대칭입니다. 이 해에 같은 극한의 정리를 쓰면 극한 $U^\sharp$은 $\mathbb{R}^n$에서 두 번 연속미분가능하고 $\overline{\Omega}$에서 고르게 수렴합니다. $U^\sharp$도 면마다 대칭이므로 면에서 $\partial_\nu U = 0$이고, $U$는 정상해입니다.

마지막으로 $U'$이 $U' \ge \underline{V}$인 정상해이면 두 해의 순서에 의해 $u(\cdot, t) \le U'$이고, 극한에서 $U \le U'$입니다. 윗해의 경우는 $-u$가 반응항이 $-f(-s)$인 방정식을 만족한다는 것에서 나옵니다.

**(1)의 (ii), (2), (3).** $\underline{V} \le \overline{V}$이면 $u(\cdot; \underline{V}) \le u(\cdot; \overline{V})$인데, 왼쪽은 $\underline{V}$ 이상으로 늘어나고 오른쪽은 $\overline{V}$ 이하로 줄어들므로 두 해가 함께 있는 동안 둘 다 $\min\underline{V}$와 $\max\overline{V}$ 사이에 있습니다. 둘 가운데 먼저 끝나는 것이 있다면 그것은 유계인 채로 끝나는 것이라 모순이므로, 둘 다 모든 시각에서 있습니다. 극한을 취하면 (ii)입니다.

(2)는 (1)의 (i)에서 $U_{\min}$이 가장 작고 $U_{\max}$가 가장 크다는 말입니다. (3)에서는 두 해의 순서에 의해
$$
u(\cdot, t; \underline{V}) \le u(\cdot, t; u_0) \le u(\cdot, t; \overline{V})
$$
이므로 가운데 해가 유계이고 모든 시각에서 있으며, 양쪽이 고르게 수렴하므로 진술이 나옵니다.

**(4).** (i) 상수 $c$는 $\operatorname{lap} c + f(c) = f(c)$이므로 아랫해와 윗해, 시공간 영역 위의 비교 원리의 (1)에서 안쪽의 부등식이 나옵니다. 경계의 조건은 (N)에서 $\partial_\nu c = 0$, (D)에서 $c$의 부호입니다.

(ii) $\lambda_1 = \lambda_1(\Omega')$이라 하고 그 고유벡터 $e \in \mathbf{H}^1_0(\Omega')$을 하나 잡습니다. [[positive-part-in-h1|양의 부분과 절댓값]]의 (1)에 의해 $|e| \in \mathbf{H}^1_0(\Omega')$이고 $\lVert \mathsf{D}|e| \rVert \le \lVert \mathsf{D}e \rVert$이며, [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (3)에 의해 $\lVert |e| \rVert = \lVert e \rVert$입니다. 그러므로 $|e|$도 레일리 몫의 최솟값 $\lambda_1$을 주고, 유계 열린집합의 디리클레 고윳값의 (1)의 (ii)에 의해 $\lambda_1$의 고유벡터입니다. 그 고유함수 $E$는 연속이고 $0$ 이상인 원소를 주므로, 립시츠 함수와의 합성과 부호의 (4)의 (iii)에 의해 $E \ge 0$입니다.

$E \ge 0$이 $\lambda_1$의 고유함수라 합시다. [[bounds-for-dirichlet-eigenfunctions|디리클레 고유함수의 크기와 경계]]의 (2)에 의해 $E$는 $\partial\Omega'$에서 $0$인 $\overline{\Omega'}$의 연속함수로 늘어납니다. $f(0) = 0$이고 $f'(0) > \lambda_1$이므로 $0 \le s \le s_0$에서 $f(s) \ge \lambda_1s$인 $s_0 > 0$이 있습니다. $\varepsilon_0\max E \le s_0$이게 잡으면 $0 < \varepsilon \le \varepsilon_0$일 때 $\Omega'$에서
$$
\begin{aligned}
&\operatorname{lap}(\varepsilon E) + f(\varepsilon E) \\
&\quad = f(\varepsilon E) - \lambda_1\varepsilon E \ge 0
\end{aligned}
$$
입니다. 밖의 값은 상수 $0$이고 $f(0) = 0$이므로, [[comparison-on-space-time-regions|아랫해와 윗해, 시공간 영역 위의 비교 원리]]의 (3)을 $c = 0$으로 써서 이은 함수가 $\Omega$의 아랫해입니다. 이은 함수는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$입니다.

(iii) 이런 $w$는 [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (2)에 의해 정확히 하나 있습니다. $\operatorname{lap} w = -1 \le 0$이고 경계에서 $w = 0$이므로 [[maximum-principle-for-elliptic-operators|타원형 연산자의 최대 원리]]의 (2)에 의해 $w \ge 0$입니다. $0 \le Aw \le A\max w$이므로 $\operatorname{lap}(Aw) + f(Aw) = -A + f(Aw) \le 0$입니다.

## 예시와 반례

:::example[길이 5 인 구간의 로지스틱 반응항]
$\Omega = (0, 5)$에서 (D)를 생각하고 $f(s) = s(1 - s)$라 합시다.

**아랫해.** $\underline{V} = \varepsilon\sin(\pi x/5)$이면 $-\underline{V}'' = \frac{\pi^2}{25}\underline{V}$입니다. $\underline{V}$가 아랫해라는 부등식은 $\frac{\pi^2}{25} \le 1 - \underline{V}$이므로 $\varepsilon \le 1 - \frac{\pi^2}{25} \approx 0.6052$이면 됩니다. $\varepsilon = 0.6$으로 둡니다.

**윗해.** $f \le \frac{1}{4}$이므로 (4)의 (iii)에서 $A = \frac{1}{4}$입니다. $w = \frac{1}{2}x(5 - x)$이므로 $\overline{V} = \frac{1}{8}x(5 - x)$이고 최댓값은 $\frac{25}{32} = 0.78125$입니다.

**순서.** $-(\overline{V} - \underline{V})'' = \frac{1}{4} - \frac{\pi^2}{25}\underline{V} \ge 0.25 - 0.237 > 0$이고 양 끝에서 차가 $0$이므로 $\overline{V} \ge \underline{V}$입니다.

그래서 정상해가 있고, 가운데의 값은 $0.6$과 $0.782$ 사이입니다. 가장 작은 것 $U = U_{\min}$과 가장 큰 것 $V = U_{\max}$는 같습니다. $-U'' = U(1 - U)$에 $V$를, $-V'' = V(1 - V)$에 $U$를 곱하여 적분하고 빼면 [[integration-by-parts|부분적분]]으로 왼쪽이 지워져
$$
\int_0^5 UV(V - U)\,dx = 0
$$
이고, $0 < U \le V$이므로 $U = V$입니다. 따라서 두 함수 사이의 모든 처음 값에서 해가 이 정상해로 갑니다. 상미분방정식을 수치로 풀면 가운데의 높이는 약 $0.699$입니다. 종이 위의 계산 몇 줄이 참값을 위아래로 $0.1$ 안에 가둡니다.
:::

:::example[원판에서 모든 처음 값이 한 곳으로 간다]
$\Omega$가 평면의 단위 원판이고 $f(s) = e^{-s}$라 합시다. 온도가 높을수록 열이 덜 나는 판을 가장자리에서 식히는 모형으로 읽을 수 있습니다. $w = \frac{1}{4}(1 - \lVert x \rVert^2)$은 $-\operatorname{lap} w = 1$이고 경계에서 $0$입니다.

$s \ge 0$에서 $f(s) \le 1$이므로 $w$는 윗해입니다. $cw$($c > 0$)가 아랫해라는 것은 $c \le e^{-cw}$라는 것이고, $\max w = \frac{1}{4}$이므로 $c\,e^{c/4} \le 1$이면 됩니다. $c = 0.8155$가 이것을 만족합니다. 그래서 가운데의 온도는 $0.2038$과 $0.25$ 사이입니다. 방정식을 반지름에 대한 상미분방정식으로 풀어 보면 약 $0.2130$입니다.

정상해는 하나뿐입니다. 두 정상해 $U$, $U'$에 대하여 $K \ge |U|, |U'|$인 수 $K$를 잡으면 $-K$는 아랫해이고 $K + w$는 윗해입니다. $f(-K) > 0$이고 $-\operatorname{lap}(K + w) = 1 \ge e^{-(K + w)}$이기 때문입니다. 그러므로 둘은 이 짝의 $U_{\min}$과 $U_{\max}$ 사이에 있습니다. 그런데 $f$가 감소하므로 $-\operatorname{lap}(U_{\max} - U_{\min}) = f(U_{\max}) - f(U_{\min}) \le 0$이고, 최대 원리에 의해 $U_{\max} \le U_{\min}$입니다.

$K$는 얼마든지 크게 잡을 수 있으므로, 유계인 연속함수이기만 하면 어떤 처음 값에서 출발해도 해는 이 정상해로 고르게 갑니다.
:::

:::counterexample[순서가 거꾸로이면 정상해가 없을 수 있다]
$\Omega = (0, 1)$에서 (D)를 생각하고 $f(s) = 9\pi^2s + 1$이라 합시다. $\underline{V} = 0$은 $f(0) = 1 \ge 0$이므로 경계조건에 맞는 정상 아랫해입니다.
$$
\overline{V}(x) = -\tfrac{1}{2}\sin\pi x + \tfrac{1}{2}x(1 - x)
$$
는 경계에서 $0$이고, $-\overline{V}'' \ge f(\overline{V})$를 정리하면 $\sin\pi x \ge \frac{9}{8}x(1 - x)$입니다. $\sin$의 오목성에서 $\sin\pi x \ge 2\min(x, 1 - x) \ge 2x(1 - x)$이므로 이것은 참이고, $\overline{V} \le 0$인 것도 여기서 나옵니다. 아랫해와 윗해가 다 있지만 $\overline{V} \le \underline{V}$로 순서가 거꾸로입니다.

이 문제에는 정상해가 없습니다. $-U'' = 9\pi^2U + 1$, $U(0) = U(1) = 0$이라 하고 $\sin 3\pi x$를 곱하여 적분하면 $U$의 항이 양쪽에서 지워지고 $0 = \int_0^1 \sin 3\pi x\,dx = \frac{2}{3\pi}$가 됩니다.
:::

:::counterexample[사이에 있는 정상해를 놓친다]
(N)에서 $f(s) = s(1 - s)(s - \frac{1}{4})$이라 합시다. 상수 $0$과 $1$은 아랫해이자 윗해이고, $U_{\min} = 0$, $U_{\max} = 1$입니다. 상수 $\frac{1}{4}$도 정상해이지만 이 짝은 그것이 있다는 것을 알려 주지 않습니다. 또 처음 값이 $0$과 $1$ 사이라는 것만으로는 해의 끝을 알 수 없습니다. 상수 $0.2$에서 출발하면 $0$으로, 상수 $0.3$에서 출발하면 $1$로 갑니다.
:::

## 확인 질문

:::check[(N)에서 f(s) = 2 − s − s³ 입니다. 처음 값이 무엇이든 해는 어디로 갑니까?]
모두 상수 $1$로 고르게 갑니다. $K \ge 1$이면 $f(-K) > 0$이고 $f(K) \le 0$이므로 상수 $-K$와 $K$가 아랫해와 윗해입니다. 처음 값이 상수이면 해는 자리에 관계없는 $y' = f(y)$의 해이므로([[spatially-homogeneous-solutions|자리에 관계없는 해와 그것이 만드는 장벽]]의 (1)), $U_{\min}$과 $U_{\max}$는 상수이고 $f$의 영점입니다. $f$는 순감소하여 영점이 $1$뿐이므로 둘 다 $1$입니다. $K$를 처음 값의 크기보다 크게 잡으면 (3)이 결론을 줍니다.
:::

:::check[(D)에서 f(0) = 0 이라 아랫해로 0 을, 윗해로 어떤 양의 함수를 잡았습니다. 양의 정상해가 있다는 결론이 나옵니까?]
나오지 않습니다. $0$에서 출발한 해는 $0$에 머무르므로 $U_{\min} = 0$이고, $U_{\max}$가 $0$일 수도 있습니다. 양의 정상해를 얻으려면 어딘가에서 양수인 아랫해를 찾아야 합니다. (4)의 (ii)가 그것을 만드는 표준적인 방법이고, $f'(0)$이 첫째 고윳값보다 크다는 조건이 필요합니다.
:::
