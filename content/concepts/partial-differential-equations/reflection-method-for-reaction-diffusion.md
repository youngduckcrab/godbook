---
title: "반사법: 구간과 상자의 경계조건"
title_en: "The Reflection Method: Boundary Conditions on Intervals and Boxes"
aliases: [반응확산 방정식의 반사법, 구간의 반응확산 방정식, 상자의 반응확산 방정식, 반응확산 방정식의 노이만 문제, reflection method for reaction-diffusion equations, Neumann problem for a reaction-diffusion equation, even and odd extension]
kind: method
field: partial-differential-equations
msc: ["35K57", "35K58", "35K20", "35B65"]
level: grad
summary: "구간이나 상자의 반응확산 문제를, 벽마다 거울에 비추어 전체 공간으로 넓혀 푸는 방법이다. 노이만 벽에서는 그대로, 디리클레 벽에서는 부호를 바꾸어 비춘다. 이렇게 하면 해의 존재와 유일성뿐 아니라 경계까지의 매끄러움과 도함수의 추정도 전체 공간의 정리에서 나온다. 노이만 조건에서의 물질의 장부와 비교 원리도 보인다."
requires: [mild-solutions-of-reaction-diffusion-equations, regularity-and-limits-of-reaction-diffusion-solutions, maximal-solutions-of-reaction-diffusion-equations, comparison-on-space-time-regions, reaction-diffusion-on-bounded-domains, reaction-diffusion-equation, heat-conduction-model, boundary-continuity-by-barriers, closed-box-in-rn, space-of-bounded-functions-is-banach, closed-subset-of-complete-space, banach-fixed-point-theorem, mean-value-theorem, fundamental-theorem-of-calculus-second-form, fundamental-theorem-of-calculus-first-form, continuous-on-compact-is-uniformly-continuous, extreme-value-theorem-for-compact-spaces, parameter-integrals-over-open-sets, iterated-integrals-on-open-sets, smooth-map-on-a-subset]
sources:
  - ref: dilao-reaction-diffusion-morphogenesis
    loc: "II장 A절 The mass action law and the Turing hypothesis, 식 (7), (8) (p.5), 식 (9) (p.6)"
    checked: original
    note: "출처는 한 변이 S 인 입방체의 두 성분 방정식 (7)을 상수해 둘레에서 선형화한 (8)을 노이만 조건 아래에서 코사인의 곱의 급수 (9)로 푼다. (1)의 노이만 문제에서 물질이 둘이고 상자가 정육면체인 경우의 선형화이고, 출처의 코사인은 진동수가 2πn/S 꼴인 것뿐이다. 이 항목의 짝함수 연장은 주기가 변의 길이의 두 배이므로 πn/S 꼴도 모두 나온다. 넓히는 방법과 (1)–(6)의 진술과 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.6절 Generalization: reflecting boundaries 의 머리말 (p.149), 2.6.1절, 2.6.2절 (pp.150–151)"
    checked: original
    note: "출처는 파동방정식에서 값이 0 인 경계는 부호를 바꾸어 비추고 기울기가 0 인 경계는 부호를 지켜 거울처럼 비춘다고 설명하며, 노이만 경계의 바깥 격자점에 안쪽의 거울점의 값을 쓴다. 이 항목이 디리클레 벽에서 부호를 바꾸고 노이만 벽에서 그대로 두는 것과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $m$은 자연수, $\ell_1, \dots, \ell_n > 0$이고
$$
\begin{aligned}
\mathsf{B} = \{x \in \mathbb{R}^n &: 0 < x_j < \ell_j \\
&\quad (1 \le j \le n)\}
\end{aligned}
$$
는 열린 상자, $\overline{\mathsf{B}}$는 [[closed-box-in-rn|닫힌 상자]]이다. $n = 1$이면 구간이다. $\overline{\mathsf{B}}$에서 $x_j = 0$인 부분과 $x_j = \ell_j$인 부분을 각각 **면**이라 하고, 모서리의 점은 그것이 놓인 모든 면에 든다고 한다. $f : \mathbb{R}^m \to \mathbb{R}^m$은 국소 립시츠이고 $d_1, \dots, d_m > 0$이며, $|y|$, $\mathcal{L}_R$, $T(M)$은 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 것이다.

**상자의 문제.** 면마다 디리클레 면인지 노이만 면인지 정해져 있고, **디리클레 면이 하나라도 있으면 $f(0) = 0$이라고 가정한다**. $v \in C^{2,1}(\overline{\mathsf{B}} \times (0, T])$라는 것은 $v$가 $\overline{\mathsf{B}} \times (0, T]$에서 연속이고 $v \in C^{2,1}(\mathsf{B} \times (0, T])$([[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 것)이며 모든 $\partial_jv$, $\partial_i\partial_jv$, $\partial_tv$가 $\overline{\mathsf{B}} \times (0, T]$의 연속함수로 늘어난다는 뜻이다. 늘어난 함수도 같은 기호로 쓴다. 이때 면에서 [[heat-conduction-model|바깥쪽 법선 도함수]] $\partial_\nu v$는 $\partial_jv$나 $-\partial_jv$이다. $u_0 : \overline{\mathsf{B}} \to \mathbb{R}^m$이 연속이고 디리클레 면에서 $0$일 때, 연속함수 $u : \overline{\mathsf{B}} \times [0, T] \to \mathbb{R}^m$이 $[0, T]$에서 처음 값이 $u_0$인 **상자의 문제의 해**라는 것은 성분이 모두 $C^{2,1}(\overline{\mathsf{B}} \times (0, T])$에 들고 $u(\cdot, 0) = u_0$이며
$$
\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u) \quad (1 \le i \le m)
$$
가 $\mathsf{B} \times (0, T]$에서, $u = 0$이 디리클레 면에서, $\partial_\nu u_i = 0$이 $0 < t \le T$일 때 노이만 면에서 성립한다는 뜻이다.

**접기와 부호.** $\varpi : \mathbb{R}^n \to \overline{\mathsf{B}}$는 $j$째 좌표를 $2\ell_j$의 정수배까지의 거리 가운데 가장 작은 것으로 바꾸는 함수이다. $x_j = k\ell_j$($k$는 정수)인 점 전체를 **벽**이라 하고, $k$가 짝수이면 면 $x_j = 0$과, 홀수이면 면 $x_j = \ell_j$와 같은 종류의 벽이라 한다. $\sigma(x) \in \{1, 0, -1\}$은 $\mathsf{B}$에서 $1$이고, 디리클레 벽을 지날 때마다 부호가 바뀌며 노이만 벽을 지날 때는 바뀌지 않는다. 디리클레 벽 위에서는 $0$이다. $\varphi : \overline{\mathsf{B}} \to \mathbb{R}^k$에 대하여
$$
\varphi^\sharp(x) = \sigma(x)\,\varphi(\varpi(x)) \quad (x \in \mathbb{R}^n)
$$
로 둔다. 모두 노이만 면이면 좌표마다 짝함수이고 주기가 $2\ell_j$인 연장이고, 모두 디리클레 면이면 홀함수인 연장이다.

**반사법**은 다음 절차이다.

- **쓸 수 있는 때.** 영역이 구간이나 상자이고, 면마다 디리클레 조건이나 노이만 조건이 있으며, 방정식의 계수가 상수이고, 디리클레 면이 있으면 $f(0) = 0$일 때. 경계값이 상수 $\beta \in \mathbb{R}^m$이고 $f(\beta) = 0$이면 $u - \beta$에 쓴다.
- **첫째 단계.** $u_0$을 $u_0^\sharp$으로 넓힌다.
- **둘째 단계.** $\mathbb{R}^n$에서 반응항이 $\sigma f(\sigma V)$인 적분방정식을 푼다. 디리클레 면이 없거나 $f$가 홀함수이면 이것은 $f(V)$이고 본래의 방정식이다.
- **셋째 단계.** $\overline{\mathsf{B}}$로 제한한다. 경계조건은 대칭에서 저절로 나온다.
- **안 되는 때.** 디리클레 면이 있는데 $f(0) \ne 0$일 때, 계수가 $x$에 따르고 반사로 바뀔 때, 상자가 아닌 영역, 로뱅 조건.

다음이 성립한다. $C$는 $n$과 $d_1, \dots, d_m$((3)의 (ii)에서는 $n$과 $d$)만으로 정해지는 실수이고 상자의 크기에 따르지 않는다.

1. (**노이만 문제**) 모든 면이 노이만 면이라 하자. [[reaction-diffusion-equation|반응확산 방정식]]에서 정한 노이만 조건이다. $u_0 \in C(\overline{\mathsf{B}}; \mathbb{R}^m)$이면, $[0, T]$에서 처음 값이 $u_0$인 상자의 문제의 해가 있는 것은 정확히 $T < T^*(u_0^\sharp)$일 때이다. 해는 하나뿐이고 $\mathbb{R}^n$에서 처음 값이 $u_0^\sharp$인 [[maximal-solutions-of-reaction-diffusion-equations|최대 해]]의 제한이다. 그래서 최대 존재 시각과 폭발의 양자택일의 (1)–(5)를 그대로 쓸 수 있다. $f$가 매끄러우면 $0 < t < T$에서 $u$는 [[smooth-map-on-a-subset|매끄러운 함수]]의 제한이다.
2. (**디리클레 문제**) 모든 면이 디리클레 면이고 $f(0) = 0$이라 하자. $u_0 \in C(\overline{\mathsf{B}}; \mathbb{R}^m)$이 $\partial\mathsf{B}$에서 $0$이면, $[0, T]$에서의 상자의 문제의 해는 정확히 $\Omega = \mathsf{B}$일 때의 [[reaction-diffusion-on-bounded-domains|디리클레 문제의 적분방정식의 해]]이다. $u_0$이 $\mathsf{B}$에서 유계이고 연속이기만 해도, 그 항목의 해는 $C^{2,1}(\overline{\mathsf{B}} \times (0, T])$에 든다. $f$가 홀함수이면 해는 $\mathbb{R}^n$에서 처음 값이 $u_0^\sharp$인 적분방정식의 해의 제한이다.
3. (**경계까지의 추정**)
   - (i) $u$가 $[0, T]$에서 상자의 문제의 해이고 $|u| \le M$, $M > 0$이며, $|y| \le M$에서 $|f(y)|$의 최댓값을 $A$, $\mathcal{L} = \mathcal{L}_M$이라 하자. $R > 0$이고 $4R^2 \le t \le T$이면 모든 $x \in \overline{\mathsf{B}}$에서
     $$
     \begin{aligned}
     &|\partial_ju_k| \le C\Bigl(\frac{M}{R} + RA\Bigr), \\
     &|\partial_i\partial_ju_k| \\
     &\ \le C(1 + \mathcal{L}R^2)\Bigl(\frac{M}{R^2} + A\Bigr)
     \end{aligned}
     $$
     이다. $|\partial_tu_k|$도 둘째 줄의 오른쪽 이하이다.
   - (ii) $d > 0$이고 $g : \overline{\mathsf{B}} \times (0, T] \to \mathbb{R}$가 연속이며 $|g| \le A$이고 디리클레 면에서 $g = 0$이라 하자. 연속함수 $v : \overline{\mathsf{B}} \times [0, T] \to \mathbb{R}$가 $C^{2,1}(\mathsf{B} \times (0, T])$에 들고 그곳에서 $\partial_tv = d\operatorname{lap} v + g$이며 디리클레 면에서 $0$이고 $|v| \le M$이라 하자. 노이만 면이 있으면 $\partial_jv$들이 $\overline{\mathsf{B}} \times (0, T]$의 연속함수로 늘어나고 노이만 면에서 $\partial_\nu v = 0$이라고도 하자. $R > 0$이고 $4R^2 \le t \le T$이면 모든 $x \in \overline{\mathsf{B}}$에서 $|\partial_jv| \le C\bigl(\frac{M}{R} + RA\bigr)$이다. $c$가 $\overline{\mathsf{B}} \times (0, T]$에서 연속이고 $|c| \le \Lambda$이면 선형방정식 $\partial_tv = d\operatorname{lap} v + cv$의 해에 $A = \Lambda M$으로 쓸 수 있다.
4. (**물질의 장부**) (1)의 해 $u$에 대하여 $\int_{\mathsf{B}} u_i(x, t)\,dx$는 $[0, T]$에서 연속이고 $0 < t \le T$에서 미분가능하며($t = T$에서는 왼쪽 미분계수)
   $$
   \begin{aligned}
   &\frac{d}{dt}\int_{\mathsf{B}} u_i(x, t)\,dx \\
   &\quad = \int_{\mathsf{B}} f_i(u(x, t))\,dx
   \end{aligned}
   $$
   이다.
5. (**경계조건이 있는 비교**) $m = 1$이고 $(\ast)$, $b$, $g$는 $G = \mathsf{B} \times (0, T]$일 때의 [[comparison-on-space-time-regions|시공간 영역 위의 비교 원리]]의 것이며 $b$는 유계라 하자.
   - (i) $v, w : \overline{\mathsf{B}} \times [0, T] \to \mathbb{R}$가 연속이고 $G$에서 $v$는 아랫해, $w$는 윗해이며 둘 가운데 하나는 고전적이라 하자. $t = 0$과 디리클레 면에서 $v \le w$이고, $0 < t \le T$일 때 노이만 면의 모든 점에서 $\partial_\nu v$, $\partial_\nu w$가 있고
     $$
     \partial_\nu v \le 0 \le \partial_\nu w
     $$
     이면, 모든 점에서 $v \le w$이다.
   - (ii) $u$, $v$가 (1)의 해이고 $u_0 \le v_0$, $u_0 \ne v_0$이면 $\overline{\mathsf{B}} \times (0, T]$의 모든 점에서 $u < v$이다.
6. (**섞인 조건**) 면의 종류가 섞여 있어도 된다. $|u_0| \le M$이면 $[0, T(M)]$에서 상자의 문제의 해 $u$가 있고 $|u| \le M + 1$이며, 어떤 $T$에서도 해는 많아야 하나이다. 해가 있는 $T$ 전체의 상한 $T^*$가 유한하면 $t \to T^*$일 때 $\max_{\overline{\mathsf{B}}} |u(\cdot, t)| \to \infty$이다.
:::

:::english
Let $n, m$ be natural numbers, $\ell_1, \dots, \ell_n > 0$, $\mathsf{B} = \{x : 0 < x_j < \ell_j\}$ and $\overline{\mathsf{B}}$ the closed box (an interval if $n = 1$). The parts of $\overline{\mathsf{B}}$ with $x_j = 0$ and with $x_j = \ell_j$ are the **faces**; a point of an edge belongs to every face containing it. Let $f : \mathbb{R}^m \to \mathbb{R}^m$ be locally Lipschitz, $d_1, \dots, d_m > 0$; $|y|$, $\mathcal{L}_R$, $T(M)$ are those of the item on mild solutions.

**The box problem.** Each face is declared a Dirichlet face or a Neumann face, and **if there is a Dirichlet face we assume $f(0) = 0$**. We write $v \in C^{2,1}(\overline{\mathsf{B}} \times (0, T])$ if $v$ is continuous on $\overline{\mathsf{B}} \times (0, T]$, belongs to $C^{2,1}(\mathsf{B} \times (0, T])$, and all $\partial_jv$, $\partial_i\partial_jv$, $\partial_tv$ extend to continuous functions on $\overline{\mathsf{B}} \times (0, T]$, denoted by the same symbols; then the outer normal derivative $\partial_\nu v$ on a face is $\partial_jv$ or $-\partial_jv$. Let $u_0 : \overline{\mathsf{B}} \to \mathbb{R}^m$ be continuous and $0$ on the Dirichlet faces. A continuous $u : \overline{\mathsf{B}} \times [0, T] \to \mathbb{R}^m$ is a **solution of the box problem** on $[0, T]$ with initial value $u_0$ if its components are in $C^{2,1}(\overline{\mathsf{B}} \times (0, T])$, $u(\cdot, 0) = u_0$, $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$ on $\mathsf{B} \times (0, T]$, $u = 0$ on Dirichlet faces, and $\partial_\nu u_i = 0$ on Neumann faces for $0 < t \le T$.

**Folding and signs.** Let $\varpi : \mathbb{R}^n \to \overline{\mathsf{B}}$ replace the $j$-th coordinate by its distance to the nearest integer multiple of $2\ell_j$. The set $x_j = k\ell_j$ ($k$ an integer) is a **wall**, of the same type as the face $x_j = 0$ if $k$ is even and as the face $x_j = \ell_j$ if $k$ is odd. Let $\sigma(x) \in \{1, 0, -1\}$ be $1$ on $\mathsf{B}$, change sign across each Dirichlet wall, not change across Neumann walls, and vanish on Dirichlet walls. For $\varphi : \overline{\mathsf{B}} \to \mathbb{R}^k$ put $\varphi^\sharp(x) = \sigma(x)\varphi(\varpi(x))$.

**The reflection method** is the following procedure.

- **When it applies.** The domain is an interval or a box, each face carries a Dirichlet or a Neumann condition, the coefficients are constant, and $f(0) = 0$ if there is a Dirichlet face. If the boundary value is a constant $\beta$ with $f(\beta) = 0$, apply it to $u - \beta$.
- **Step 1.** Extend $u_0$ to $u_0^\sharp$.
- **Step 2.** Solve on $\mathbb{R}^n$ the integral equation with reaction $\sigma f(\sigma V)$. If there is no Dirichlet face, or $f$ is odd, this is $f(V)$ and the equation is the original one.
- **Step 3.** Restrict to $\overline{\mathsf{B}}$. The boundary conditions follow from the symmetry.
- **When it fails.** $f(0) \ne 0$ with a Dirichlet face; coefficients that depend on $x$ and change under the reflections; domains that are not boxes; Robin conditions.

The following hold. $C$ is a real number depending only on $n$ and $d_1, \dots, d_m$ (on $n$ and $d$ in (3)(ii)), not on the size of the box.

1. (**Neumann problem**) Let all faces be Neumann faces and $u_0 \in C(\overline{\mathsf{B}}; \mathbb{R}^m)$. There is a solution of the box problem on $[0, T]$ with initial value $u_0$ if and only if $T < T^*(u_0^\sharp)$. It is unique and is the restriction of the maximal solution on $\mathbb{R}^n$ with initial value $u_0^\sharp$, so parts (1)–(5) of the item on maximal solutions apply. If $f$ is smooth, $u$ is for $0 < t < T$ the restriction of a smooth function.
2. (**Dirichlet problem**) Let all faces be Dirichlet faces and $f(0) = 0$. If $u_0 \in C(\overline{\mathsf{B}}; \mathbb{R}^m)$ vanishes on $\partial\mathsf{B}$, the solution of the box problem on $[0, T]$ is exactly the mild solution of the Dirichlet problem for $\Omega = \mathsf{B}$. Even if $u_0$ is only bounded and continuous on $\mathsf{B}$, that mild solution belongs to $C^{2,1}(\overline{\mathsf{B}} \times (0, T])$. If $f$ is odd, the solution is the restriction of the mild solution on $\mathbb{R}^n$ with initial value $u_0^\sharp$.
3. (**Estimates up to the boundary**) (i) Let $u$ be a solution of the box problem on $[0, T]$ with $|u| \le M$, $M > 0$, $A$ the maximum of $|f(y)|$ over $|y| \le M$, $\mathcal{L} = \mathcal{L}_M$. If $R > 0$ and $4R^2 \le t \le T$, then for all $x \in \overline{\mathsf{B}}$, $|\partial_ju_k| \le C(\frac{M}{R} + RA)$ and $|\partial_i\partial_ju_k|, |\partial_tu_k| \le C(1 + \mathcal{L}R^2)(\frac{M}{R^2} + A)$. (ii) Let $d > 0$, $g : \overline{\mathsf{B}} \times (0, T] \to \mathbb{R}$ continuous, $|g| \le A$, $g = 0$ on Dirichlet faces. Let the continuous $v : \overline{\mathsf{B}} \times [0, T] \to \mathbb{R}$ be in $C^{2,1}(\mathsf{B} \times (0, T])$ with $\partial_tv = d\operatorname{lap} v + g$ there, $v = 0$ on Dirichlet faces, $|v| \le M$; if there are Neumann faces, assume also that the $\partial_jv$ extend continuously to $\overline{\mathsf{B}} \times (0, T]$ and $\partial_\nu v = 0$ on them. If $R > 0$ and $4R^2 \le t \le T$, then $|\partial_jv| \le C(\frac{M}{R} + RA)$ for all $x \in \overline{\mathsf{B}}$. If $c$ is continuous on $\overline{\mathsf{B}} \times (0, T]$ with $|c| \le \Lambda$, this applies to solutions of $\partial_tv = d\operatorname{lap} v + cv$ with $A = \Lambda M$.
4. (**Balance of mass**) For the solution $u$ of (1), $\int_{\mathsf{B}} u_i(x, t)\,dx$ is continuous on $[0, T]$ and differentiable for $0 < t \le T$ (from the left at $t = T$), with derivative $\int_{\mathsf{B}} f_i(u(x, t))\,dx$.
5. (**Comparison with boundary conditions**) Let $m = 1$ and let $(\ast)$, $b$, $g$ be those of the item on comparison on space–time regions with $G = \mathsf{B} \times (0, T]$, $b$ bounded. (i) Let $v, w : \overline{\mathsf{B}} \times [0, T] \to \mathbb{R}$ be continuous, $v$ a subsolution and $w$ a supersolution on $G$, one of them classical. If $v \le w$ at $t = 0$ and on Dirichlet faces, and at every point of the Neumann faces with $0 < t \le T$ the derivatives $\partial_\nu v$, $\partial_\nu w$ exist and $\partial_\nu v \le 0 \le \partial_\nu w$, then $v \le w$ everywhere. (ii) If $u, v$ are solutions as in (1) with $u_0 \le v_0$ and $u_0 \ne v_0$, then $u < v$ at every point of $\overline{\mathsf{B}} \times (0, T]$.
6. (**Mixed conditions**) The types of the faces may be mixed. If $|u_0| \le M$, there is a solution $u$ of the box problem on $[0, T(M)]$ with $|u| \le M + 1$, and for every $T$ there is at most one solution. If the supremum $T^*$ of all $T$ admitting a solution is finite, then $\max_{\overline{\mathsf{B}}} |u(\cdot, t)| \to \infty$ as $t \to T^*$.
:::

## 직관

단열된 벽 앞에 거울을 세워 봅시다. 거울 속의 방에서도 똑같은 일이 좌우만 바뀐 채 벌어집니다. 이제 벽을 치워도 아무것도 달라지지 않습니다. 이쪽에서 저쪽으로 가려는 열과 저쪽에서 이쪽으로 오려는 열이 벽의 자리에서 꼭 맞비기기 때문입니다. 그래서 단열된 방의 문제는 거울로 끝없이 이어 붙인 공간의 문제와 같습니다.

온도를 $0$으로 묶어 둔 벽에서는 거울 속의 온도를 부호를 바꾸어 놓습니다. 두 쪽의 온도가 벽에서 서로 지우므로 벽은 늘 $0$입니다. 다만 이번에는 반응도 부호를 바꾸어 일어나야 합니다. 거울 속의 반응은 $f(V)$가 아니라 $-f(-V)$입니다. 벽에서 이 둘이 이어지려면 $f(0) = -f(0)$, 곧 $f(0) = 0$이어야 합니다. 이것이 이 방법의 한계가 어디에 있는지를 말해 줍니다.

이렇게 하면 얻는 것이 많습니다. 벽이 사라지므로 벽의 점도 안쪽의 점이 됩니다. 안쪽에서만 통하던 도함수의 추정이 벽까지 통하고, 상수는 방의 크기에 따르지 않습니다.

## 왜 올바른가

:::idea
반사로 넓힌 함수의 적분방정식을 고정점으로 푼다. 대칭은 열흐름이 지켜 주고, 매끄러움은 열원이 주어진 방정식의 추정에서 나온다. 거꾸로 상자의 문제의 해를 넓히면 벽을 건너서도 두 번 미분할 수 있으므로 같은 적분방정식을 만족한다.
:::

:::hint
벽 $x_j = k\ell_j$에 대한 반사를 $r$이라 하면 $\varpi \circ r = \varpi$이고, $\sigma \circ r$은 노이만 벽이면 $\sigma$, 디리클레 벽이면 $-\sigma$이다.
:::

:::hint
디리클레 면에서 $\partial_j\partial_ju_i = 0$임은 방정식에서 읽는다. 면을 따라가는 도함수와 $\partial_t$는 모두 $0$이고 $f(0) = 0$이다.
:::

:::hint
(5)에서는 $q(x) = \sum_j \frac{1}{\ell_j}(x_j - \frac{\ell_j}{2})^2$이 모든 면에서 $\partial_\nu q = 1$이라는 것을 쓴다.
:::

:::proof
**준비.** 벽 $x_j = k\ell_j$에 대한 반사 $r$은 $x_j$를 $2k\ell_j - x_j$로 바꾼다. $\varpi \circ r = \varpi$이다. $r$은 벽의 종류를 지킨다. $k + a$와 $k - a$는 홀짝이 같기 때문이다. 그래서 노이만 벽이면 $\sigma \circ r = \sigma$, 디리클레 벽이면 $\sigma \circ r = -\sigma$이다. 모든 벽에 대하여
$$
\begin{aligned}
V \circ r &= V \quad (\text{노이만 벽}), \\
V \circ r &= -V \quad (\text{디리클레 벽})
\end{aligned} \quad (\mathrm{A})
$$
인 함수 $V$를 **맞는** 함수라 하자. 맞는 함수는 정확히 디리클레 면에서 $0$인 $\varphi$의 $\varphi^\sharp$들이고, 디리클레 벽에서 $0$이다. $\varphi$가 연속이고 디리클레 면에서 $0$이면 $\varphi^\sharp$은 연속이며 $|\varphi^\sharp| \le \max|\varphi|$이다. 벽들이 나누는 열린 상자 하나하나를 **칸**이라 한다. 칸에서 $\sigma$는 $1$이거나 $-1$인 상수이다.

맞는 연속함수 $V : \mathbb{R}^n \times [0, T] \to \mathbb{R}^m$에 대하여
$$
\mathcal{N}(V)(x, t) = \sigma(x)\,f\bigl(\sigma(x)V(x, t)\bigr)
$$
로 둔다. 이것은 $f(V|_{\overline{\mathsf{B}}})^\sharp$이고, 디리클레 면에서 $f(V) = f(0) = 0$이므로 연속이고 맞는 함수이다. $|V|, |V'| \le R$이면 $|\mathcal{N}(V) - \mathcal{N}(V')| \le \mathcal{L}_R|V - V'|$이다. 적분방정식
$$
V_i = \mathsf{H}_{d_it}u^\sharp_{0,i} + \mathsf{W}^{d_i}[\mathcal{N}_i(V)] \quad (\mathrm{B})
$$
를 생각한다. 디리클레 면이 없으면 $\sigma = 1$이므로 $(\mathrm{B})$는 처음 값이 $u_0^\sharp$인 본래의 적분방정식이고, $f$가 홀함수여도 그렇다.

**걸음 1. $(\mathrm{B})$의 해의 추정.** $V$가 $[0, T]$에서 유계이고 연속이며 맞는 $(\mathrm{B})$의 해이고 $|V| \le M$이라 하자. $A$, $\mathcal{L}$은 (3)의 것이다. $|\mathcal{N}(V)| \le A$이다. $R > 0$, $4R^2 \le T$라 하자. 해의 매끄러움, 안쪽 추정, 해의 극한의 (7)의 (ii)에 의해 $s \ge R^2$이면 $|\partial_jV_k(x, s)| \le C(\frac{M}{R} + RA)$이다. 그래서 $s \ge 2R^2$이면 [[mean-value-theorem|평균값 정리]]에 의해 닫힌 칸마다 $\mathcal{N}_k(V)(\cdot, s)$는 상수
$$
L = C\mathcal{L}\Bigl(\frac{M}{R} + RA\Bigr)
$$
로 립시츠이고, 선분은 벽에서 끊어 유한 개의 닫힌 칸의 선분으로 나뉘며 $\mathcal{N}_k(V)$는 연속이므로 $\mathbb{R}^n$ 전체에서 같은 $L$로 립시츠이다. 그 (iii)을 $\tau = 2R^2$으로 쓰면 $V_k \in C^{2,1}(\mathbb{R}^n \times (2R^2, T])$이고 거기서 $\partial_tV_k = d_k\operatorname{lap} V_k + \mathcal{N}_k(V)$이며, $t \ge 3R^2$이면
$$
\begin{aligned}
&|\partial_i\partial_jV_k|,\ |\partial_tV_k| \\
&\quad \le C\Bigl(\frac{M}{R^2} + A + LR\Bigr) \\
&\quad \le C(1 + \mathcal{L}R^2)\Bigl(\frac{M}{R^2} + A\Bigr)
\end{aligned}
$$
이다. $R$는 얼마든지 작게 잡을 수 있으므로 $V_k \in C^{2,1}(\mathbb{R}^n \times (0, T])$이다. 따라서 $u = V|_{\overline{\mathsf{B}} \times [0, T]}$는 상자의 문제의 해이다. 방정식은 $\mathsf{B}$에서 $\sigma = 1$이라는 것에서, 디리클레 면의 값은 맞는 함수라는 것에서 나오고, 노이만 면에서는 $V_k$가 그 면의 반사로 변하지 않으므로 $\partial_jV_k = 0$이다.

**걸음 2. 상자의 문제의 해는 $(\mathrm{B})$의 해를 준다.** $u$가 $[0, T]$에서 상자의 문제의 해라 하고 $V = u^\sharp$이라 하자. $V$는 유계이고 연속이며 맞는 함수이다. 먼저 면에서의 도함수를 본다. $h$가 $\overline{\mathsf{B}} \times (0, T]$에서 연속이고 $x_i = 0$(또는 $x_i = \ell_i$)인 면에서 $0$이며 $j \ne i$이고 $\partial_jh$가 연속으로 늘어난다고 하자. 안쪽의 $x$에서 $h(x + se_j, t) - h(x, t) = \int_0^s \partial_jh(x + re_j, t)\,dr$이고 $x$를 면의 점으로 보내면 오른쪽의 적분은 모든 작은 $s$에서 $0$이므로, 그 면에서 $\partial_jh = 0$이다. 시각에 대해서도 그렇다. 이것을 $u_k$와 $\partial_iu_k$에 쓰면 다음을 얻는다.

- 노이만 면 $x_i = 0$, $\ell_i$에서 $\partial_iu_k = 0$이고 $j \ne i$이면 $\partial_j\partial_iu_k = 0$이다.
- 디리클레 면 $x_i = 0$, $\ell_i$에서 $\partial_tu_k = 0$이고, $j, l \ne i$이면 $\partial_ju_k = \partial_j\partial_lu_k = 0$이다. 방정식은 연속으로 면까지 성립하고 $f(0) = 0$이므로 $\partial_i\partial_iu_k = 0$이다.

벽 밖의 $x$에서 $V_k$의 편도함수는 $\varsigma_j(x) = \pm1$을 $\varpi$의 $j$째 좌표의 $x_j$에 대한 미분계수라 할 때
$$
\begin{aligned}
\partial_tV_k &= \sigma\,(\partial_tu_k)(\varpi(x), t), \\
\partial_jV_k &= \sigma\varsigma_j\,(\partial_ju_k)(\varpi(x), t), \\
\partial_i\partial_jV_k &= \sigma\varsigma_i\varsigma_j\,(\partial_i\partial_ju_k)(\varpi(x), t)
\end{aligned}
$$
이다. $x_i$ 방향의 벽을 지날 때 $\varsigma_i$의 부호만 바뀌거나(노이만), $\varsigma_i$와 $\sigma$의 부호가 함께 바뀐다(디리클레). 부호가 바뀌는 식마다 위의 두 줄에 의해 그 벽에서의 값이 $0$이므로, 세 오른쪽은 모두 $\mathbb{R}^n \times (0, T]$의 연속함수로 늘어난다. 이것을 $D_t$, $D_j$, $D_{ij}$라 하자. 다른 좌표가 벽에 있지 않은 $x$에서는 $V_k$가 $x_j$ 방향의 직선 위에서 연속이고 유한 개의 점 밖에서 미분계수가 $D_j$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]의 (3)에 의해
$$
\begin{aligned}
&V_k(x + se_j, t) - V_k(x, t) \\
&\quad = \int_0^s D_j(x + re_j, t)\,dr
\end{aligned}
$$
이다. 양변은 $x$에 대하여 연속이므로([[continuous-on-compact-is-uniformly-continuous|고른 연속]]) 모든 $x$에서 성립하고, [[fundamental-theorem-of-calculus-second-form|기본정리의 둘째 꼴]]의 (3)에 의해 모든 점에서 $\partial_jV_k = D_j$이다. 같은 논증을 $D_j$와 $D_{ij}$에, 그리고 $V_k$와 $D_t$에 $t$ 방향으로 쓰면 $V_k \in C^{2,1}(\mathbb{R}^n \times (0, T])$이다. 벽 밖에서 $\partial_tV_k = d_k\operatorname{lap} V_k + \mathcal{N}_k(V)$이고 양변이 연속이므로 모든 점에서 그렇다.

$z_k = V_k - \mathsf{H}_{d_kt}u^\sharp_{0,k} - \mathsf{W}^{d_k}[\mathcal{N}_k(V)]$는 유계이고 연속이며 $t = 0$에서 $0$이다. 해의 매끄러움, 안쪽 추정, 해의 극한의 (7)의 (i)과, $V_k$가 열원이 $\mathcal{N}_k(V)$인 해이므로 만족하는 같은 식(부분적분)의 차를 보면 $z_k$는 그 (6)의 식을 $f = 0$으로 만족한다. 그래서 고전적 해이고, 그 (1)의 (ii)에 의해 처음 값이 $0$이고 반응항이 $0$인 적분방정식의 해, 곧 $0$이다. 따라서 $V$는 $(\mathrm{B})$의 해이다.

**걸음 3. 존재와 유일성(6의 증명).** $S = T(M)$이라 하고 $X$를 $\mathbb{R}^n \times [0, S]$에서 연속이고 맞으며 $|V| \le M + 1$인 $V$ 전체의 집합이라 하자. $X$는 고른 거리로 [[closed-subset-of-complete-space|완비]]이고([[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (4)) 영함수를 품는다. $(\mathrm{B})$의 오른쪽을 $\Phi(V)$라 하자. 적분방정식의 해의 (5)의 (i)을 $f = 0$으로 쓰면 $\mathsf{H}_t(\varphi \circ r) = (\mathsf{H}_t\varphi) \circ r$이므로 $\Phi(V)$는 맞는 함수이다. $|\mathcal{N}(V)| \le A$($A$는 $|y| \le M + 1$에서의 최댓값)이므로 $|\Phi(V)| \le M + SA \le M + 1$이고, $|\Phi(V) - \Phi(V')| \le S\mathcal{L}_{M + 1}\sup|V - V'| \le \frac{1}{2}\sup|V - V'|$이다. [[banach-fixed-point-theorem|바나흐 고정점 정리]]에 의해 $\Phi$의 고정점이 있고, 걸음 1에 의해 그 제한이 상자의 문제의 해이다.

$u$, $u'$이 $[0, T]$에서 처음 값이 같은 두 해이면 걸음 2에 의해 $V = u^\sharp$과 $V' = u'^\sharp$은 모두 $(\mathrm{B})$의 해이다. $|V|, |V'| \le R$이고 $\mathcal{L} = \max(\mathcal{L}_R, 1)$, $N = \sup e^{-2\mathcal{L}t}|V - V'|$이면
$$
\begin{aligned}
|V - V'|(x, t) &\le \int_0^t \mathcal{L}Ne^{2\mathcal{L}s}\,ds \\
&\le \frac{N}{2}e^{2\mathcal{L}t}
\end{aligned}
$$
이므로 $N \le \frac{N}{2}$, $N = 0$이다.

$T^* < \infty$인데 $t \to T^*$일 때 최댓값이 $\infty$로 가지 않는다고 하자. 그러면 $M > 0$과 $T^* - T(M) < t_1 < T^*$인 시각 $t_1$이 있어 $|u(\cdot, t_1)| \le M$이다. 처음 값이 $u(\cdot, t_1)$인 해가 $[0, T(M)]$에서 있고, 시각을 $t_1$만큼 옮기면 유일성에 의해 $[t_1, T^*)$에서 $u$와 같다. 둘을 이으면 $[0, t_1 + T(M)]$에서의 해이므로 $T^*$의 뜻에 어긋난다.

**1의 증명.** 디리클레 면이 없으므로 걸음 1과 2에 의해, $u$가 $[0, T]$에서 상자의 문제의 해인 것은 정확히 $u^\sharp$이 처음 값이 $u_0^\sharp$인 적분방정식의 해일 때이다. 적분방정식의 해는 그 (5)의 (i)에 의해 맞는 함수이다. 적분방정식의 해가 $[0, T]$에서 있는 것은 정확히 $T < T^*(u_0^\sharp)$일 때이다. $T = T^* < \infty$이면 유계인 해가 $[0, T^*]$에서 있게 되어 최대 존재 시각과 폭발의 양자택일의 (2)에 어긋나기 때문이다. $f$가 매끄러우면 해의 매끄러움, 안쪽 추정, 해의 극한의 (5)에 의해 $u^\sharp$은 $0 < t < T$에서 매끄럽다.

**2의 증명.** $\mathsf{B}$는 모든 경계점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족한다. 면 $x_j = 0$의 점 $p$에서는 중심 $p - e_j$, 반지름 $1$인 공의 점의 $j$째 좌표가 음수이고, 면 $x_j = \ell_j$에서는 $p + e_j$를 쓴다. 상자의 문제의 해는 유계이고 연속이며 경계에서 $0$이고 안에서 고전적 해이므로, [[reaction-diffusion-on-bounded-domains|반응확산 방정식의 디리클레 문제]]의 (2)의 (ii)에 의해 그 항목의 적분방정식의 해이다.

거꾸로 $u$가 처음 값이 $u_0$이고 $[0, T]$에서 정해진 그 항목의 해라 하자. $u_0$은 유계이고 연속이기만 하면 된다. $0 < \tau < T$라 하자. $u(\cdot, \tau)$는 $\overline{\mathsf{B}}$에서 연속이고 경계에서 $0$이다. 처음 값이 $u(\cdot, \tau)$인 상자의 문제의 해가 있는 시각 전체의 상한을 $T_1$이라 하자. 방금 보인 것과 그 (2)의 유일성에 의해 그 해는 $u(x, \tau + t)$이다. $T_1 \le T - \tau$라면 해는 $[0, T_1)$에서 유계이므로 걸음 3의 양자택일에 어긋난다. 따라서 $T_1 > T - \tau$이다. 그래서 $u \in C^{2,1}(\overline{\mathsf{B}} \times (\tau, T])$이고 $\tau$는 임의이다. $u_0$이 $\overline{\mathsf{B}}$에서 연속이고 경계에서 $0$이면 그 (2)의 (iii)에 의해 $u$는 $\overline{\mathsf{B}} \times [0, T]$에서 연속이므로 상자의 문제의 해이다. $f$가 홀함수이면 $\mathcal{N}(V) = f(V)$이므로 걸음 2가 마지막 문장을 준다.

**5의 증명.** (i) $w$가 고전적이라 하자. $v$가 고전적이면 비교 원리의 (4)의 증명에서처럼 $-w$, $-v$로 바꾼다. 법선 도함수의 조건도 함께 바뀐다. $q$를 셋째 힌트의 함수라 하면 모든 면에서 $\partial_\nu q = 1$이고, $|\partial_jq| \le 1$, $q \ge 0$, $\operatorname{lap} q = N$인 상수 $N = \sum_j \frac{2}{\ell_j}$이 있다. $|v|, |w| \le R'$, $\lVert b \rVert \le \beta$이고 $\lambda > \mathcal{L}_{R'}$라 하자. $v - w$가 어느 점에서 양수라 하고
$$
\Theta_\varepsilon = e^{-\lambda t}(v - w) - \varepsilon q \quad (\varepsilon > 0)
$$
의 [[extreme-value-theorem-for-compact-spaces|최댓값]]을 $\mu_\varepsilon$이라 하자. $\mu_0$을 $e^{-\lambda t}(v - w)$의 최댓값이라 하면 $\mu_0 > 0$이고 $\mu_\varepsilon \ge \mu_0 - \varepsilon\max q$이므로, $\varepsilon$이 작으면 $\mu_\varepsilon \ge \frac{\mu_0}{2} > 0$이다. 최댓값을 갖는 점 $P = (p, t_0)$은 $t_0 = 0$일 수 없고 디리클레 면에 있을 수도 없다. 노이만 면에 있다면 작은 $s > 0$에서 $\Theta_\varepsilon(p, t_0) \ge \Theta_\varepsilon(p - s\nu, t_0)$이므로
$$
e^{-\lambda t_0}(\partial_\nu v - \partial_\nu w)(P) - \varepsilon \ge 0
$$
인데, 왼쪽은 $-\varepsilon$ 이하이다. 그래서 $P \in G$이고 $\psi = w + e^{\lambda t}(\mu_\varepsilon + \varepsilon q)$는 $P$에서 과거 쪽으로 $v$에 위에서 닿는다. $\mu' = \mu_\varepsilon + \varepsilon q(p)$로 쓰고 비교 원리의 (4)와 (5)의 증명에서처럼 두 부등식을 견주면
$$
(\lambda - \mathcal{L}_{R'})\mu' \le \varepsilon(\kappa N + \sqrt{n}\,\beta)
$$
이다. 왼쪽은 $(\lambda - \mathcal{L}_{R'})\frac{\mu_0}{2}$ 이상이므로 $\varepsilon \to 0$이면 모순이다.

(ii) (i)에 의해 $u \le v$이다. $u^\sharp \le v^\sharp$은 $\mathbb{R}^n$에서 고전적 해이고 $t = 0$까지 연속이며 어느 점에서 $u_0^\sharp < v_0^\sharp$이다. $\mathbb{R}^n$은 연결이므로 비교 원리의 (6)에 의해 $t > 0$에서 $u^\sharp < v^\sharp$이다.

**3의 증명.** (i)은 걸음 2와 걸음 1에서 나온다.

(ii) $4R^2 \le t_1 \le T$라 하고 $s_1 = t_1 - 2R^2 > 0$으로 둔다. $v^\sharp$과 $g^\sharp$은 $\mathbb{R}^n \times [s_1, T]$에서 연속이고 유계이며 맞는 함수이다. $0 \le t \le T - s_1$에서
$$
\begin{aligned}
Y(x, t) &= (\mathsf{H}_{dt}v^\sharp(\cdot, s_1))(x) \\
&\quad + \mathsf{W}^d[g^\sharp(\cdot, s_1 + \cdot)](x, t)
\end{aligned}
$$
로 두면 $Y$는 연속이고 유계이며 맞는 함수이고, 해의 매끄러움, 안쪽 추정, 해의 극한의 (7)의 (ii)에 의해 $t > 0$에서 $\partial_jY$가 연속이다. $z(x, t) = v(x, s_1 + t) - Y(x, t)$는 $\overline{\mathsf{B}} \times [0, T - s_1]$에서 연속이고 $t = 0$과 디리클레 면에서 $0$이며 노이만 면에서 $\partial_\nu z = 0$이다. 열원이 같은 두 식의 차이므로 그 (6)에 의해 $\mathsf{B} \times (0, T - s_1]$에서 $\partial_tz = d\operatorname{lap} z$의 고전적 해이다. (5)의 (i)을 $z$와 $0$에, $0$과 $z$에 쓰면 $z = 0$이다. 따라서 $v(x, t_1) = Y(x, 2R^2)$이고 $|Y| \le M$이므로 그 (7)의 (ii)가 구하는 부등식을 준다. $v = 0$인 면에서 $cv = 0$이므로 마지막 문장도 나온다.

**4의 증명.** $u$는 $\overline{\mathsf{B}} \times [0, T]$에서, $\partial_tu_i$는 $\overline{\mathsf{B}} \times (0, T]$에서 연속이므로 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)과 (4)에 의해 적분은 $[0, T]$에서 연속이고 $(0, T]$에서 적분 안에서 미분할 수 있다. [[iterated-integrals-on-open-sets|반복적분]]으로 $x_j$를 먼저 적분하면
$$
\begin{aligned}
&\int_0^{\ell_j} \partial_j\partial_ju_i\,dx_j \\
&\quad = \partial_ju_i\big|_{x_j = \ell_j} - \partial_ju_i\big|_{x_j = 0} = 0
\end{aligned}
$$
이므로 $\int_{\mathsf{B}} \operatorname{lap} u_i = 0$이고, 방정식을 적분하면 (4)이다.
:::

## 예시와 반례

:::example[단열된 막대와 얼음에 댄 막대]
$n = 1$, $\mathsf{B} = (0, \pi)$, $f(s) = as$이고 확산계수가 $1$이라 합시다.

양 끝이 단열이고 $u_0(x) = 1 + \cos x$이면 넓힌 처음 값도 $1 + \cos x$이고 해는
$$
u(x, t) = e^{at}(1 + e^{-t}\cos x)
$$
입니다. $\int_0^\pi u\,dx = \pi e^{at}$의 도함수는 $a\pi e^{at} = \int_0^\pi au\,dx$로 (4)와 맞습니다.

왼쪽 끝은 온도 $0$, 오른쪽 끝은 단열이고 길이가 $\frac{\pi}{2}$인 막대를 봅시다. $u_0(x) = \sin x$이면 벽 $x = 0$에서는 부호를 바꾸고 벽 $x = \frac{\pi}{2}$에서는 그대로 비추므로 넓힌 것은 주기가 $2\pi = 4\ell$인 $\sin x$입니다. 해는 $e^{(a - 1)t}\sin x$이고 $x = \frac{\pi}{2}$에서 기울기가 $0$입니다.
:::

:::example[넷째 도함수는 벽에서 뛴다]
$n = 1$, $\mathsf{B} = (0, \pi)$, $f(s) = s^2$이고 양 끝이 디리클레 조건이며 $u$가 $0 < t \le T$에서 양수인 해라 합시다. $f(0) = 0$이므로 반사법을 쓸 수 있고 $V = u^\sharp$은 $C^{2,1}$입니다. 그러나 $x < 0$에서 반응항은 $-V^2$입니다. 벽의 오른쪽과 왼쪽에서 반응항의 $x$에 대한 이계도함수는 차례로 $2(\partial_1V)^2 + 2V\partial_1\partial_1V$와 그 부호를 바꾼 것입니다. 벽에서 $V = 0$이므로 그 값은 $2(\partial_1V)^2$과 $-2(\partial_1V)^2$이고, $\partial_1V \ne 0$이면 서로 다릅니다.

시각에 따르지 않는 해에서는 $V'' = -\mathcal{N}(V)$이므로 이 뛰는 양이 곧 넷째 도함수가 뛰는 양입니다. 그래서 디리클레 조건에서는 경계까지 몇 번이고 미분할 수 있다는 말을 $V$에 대하여 할 수 없습니다. $f$가 홀함수이면 이런 일이 없습니다.
:::

:::counterexample[f(0) 이 0 이 아닐 때의 디리클레 조건]
$n = 1$, $\mathsf{B} = (0, \pi)$, $f(s) = 1$이면 $W(x) = \frac{x(\pi - x)}{2}$는 경계에서 $0$인 정상해입니다. 홀함수로 넓히면 $-\pi < x < 0$에서 $\frac{x(\pi + x)}{2}$이고, 이계도함수는 $x > 0$에서 $-1$, $x < 0$에서 $1$입니다. 넓힌 함수는 $0$에서 두 번 미분가능하지 않습니다. 반응항 $\sigma f(\sigma V) = \sigma$가 벽에서 끊어지기 때문입니다. 이때는 반사법이 아니라 [[reaction-diffusion-on-bounded-domains|반응확산 방정식의 디리클레 문제]]를 씁니다.
:::

## 확인 질문

:::check[노이만 조건에서는 왜 $f(0) = 0$이 필요 없습니까?]
노이만 벽에서는 $\sigma$의 부호가 바뀌지 않으므로 거울 속의 반응항도 $f(V)$ 그대로입니다. 벽의 양쪽에서 반응항이 같으므로 이어지지 않을 까닭이 없습니다. $f(0) = 0$은 $f(0)$과 $-f(0)$을 잇는 데만 쓰였습니다.
:::

:::check[(5)의 (i)에서 노이만 면의 조건 $\partial_\nu v \le 0$을 $\partial_\nu v \ge 0$으로 바꾸면 무엇이 깨집니까? $(0, 1)$에서 $v(x, t) = x^2 + 2t$를 보십시오.]
$v$는 열방정식의 해입니다. $x = 0$에서 $\partial_\nu v = 0$이고 $x = 1$에서 $\partial_\nu v = 2 > 0$입니다. $w = 1$은 해이고 $t = 0$에서 $v \le w$이지만 $t > \frac{1}{2}$이면 모든 점에서 $v > w$입니다. 경계에서 열이 들어오고 있으므로 처음의 순서만으로는 견줄 수 없습니다.
:::
