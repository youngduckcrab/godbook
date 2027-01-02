---
title: 특이점이 있는 퍼텐셜의 슈뢰딩거 방정식
title_en: Schrödinger Operators with Singular Potentials
aliases: [쿨롱 퍼텐셜의 자기수반성, 가토의 정리, 원자의 해밀토니언, 특이 퍼텐셜, 슈뢰딩거 작용소, self-adjointness of atomic Hamiltonians, Kato's theorem, Coulomb potential, Schroedinger operator]
kind: theorem
field: partial-differential-equations
msc: ["35J10", "35Q41", "47B25", "81Q10"]
level: grad
summary: 쿨롱 퍼텐셜처럼 한 점에서 끝없이 커지는 퍼텐셜이 있어도 슈뢰딩거 작용소는 라플라스 작용소와 같은 정의역에서 자기수반이다. 그래서 모든 처음 상태에서 해가 하나뿐이고 확률과 에너지가 보존된다. 삼차원 이하의 제곱적분가능한 특이점과, 입자가 여럿인 원자의 쿨롱 퍼텐셜에서 증명한다.
requires: [extension-from-a-dense-subspace, kato-rellich-theorem, unitary-group-of-a-self-adjoint-operator, unbounded-self-adjoint-operators, operators-from-semibounded-forms, hardy-and-coulomb-inequalities, hydrogen-atom-energy-levels, multiplication-by-unbounded-functions-in-l2, complex-l2-and-sobolev-spaces, sobolev-spaces-on-rn-by-fourier, polar-coordinates-in-rn, iterated-integrals-on-open-sets, integral-on-an-open-set, change-of-variables-in-l2, orthonormal-basis-of-a-hilbert-space, interval]
proof: full
sources:
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "§7, 정리 7.1–7.3 과 증명, pp. 60–65, 명제 7.7, p. 68"
    checked: original
    note: "출처는 쿨롱 퍼텐셜이 있는 여러 입자의 작용소가 라플라시안의 정의역에서 자기수반이고 매끄러운 콤팩트 받침 함수에서 본질적으로 자기수반이라는 가토의 정리를 적고, 소볼레프형 어림 (7.12)–(7.15)와 한 입자의 변수만 보는 단계로 증명한다. 제곱적분가능한 함수와 유계 함수의 합을 다루는 정리 7.1 은 (1)의 (ii)에 해당한다. 하디 부등식으로 어림하는 다른 방법도 pp.64–65 에 있고, 이 항목은 여러 입자의 경우를 하디 부등식으로 증명했다. 명제 7.7 의 역제곱 퍼텐셜은 반례 '더 센 특이점'과 관련된다. 방정식의 해에 관한 (3)은 이 사이트에서 썼다."
  - ref: laugesen-spectral-theory-pde
    loc: "18장, 정리 18.5 와 그 뒤의 설명, p. 111; 8장, pp. 48–50"
    checked: original
    note: "정리 18.5 뒤에서, 제곱적분가능한 부분과 얼마든지 작은 유계 부분으로 나뉘는 퍼텐셜이면 H² 에서 자기수반이라고 적고 증명은 다른 책으로 미룬다. 쿨롱 퍼텐셜이 그 예이다. 8장은 무한히 커지는 퍼텐셜에서 (6)과 같은 꼴의 형식의 정의역을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J = J_{\mathbb{R}^n}$과 $\mathbf{L}^2 = \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$, $\mathbf{H}^1$은 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것, $\mathbf{H}^2$은 [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 것이다. $A_0u = -\frac{1}{2}\operatorname{lap}u$는 정의역이 $\mathbf{H}^2$인 [[unbounded-self-adjoint-operators|자기수반작용소]]이다.

**퍼텐셜.** $V$는 $\mathbb{R}^n$에서 [[integral-on-an-open-set|뺄 수 있는 집합]] $N$ 밖에서 정해진 실수값 함수이고 $\mathbb{R}^n - N$에서 상자마다 적분가능하다. $Vu$는 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 것이다. 모든 $\varepsilon > 0$에 대하여 실수 $\beta_\varepsilon \ge 0$이 있어, 모든 $u \in \mathbf{H}^2$에서 $Vu$가 $\mathbf{L}^2$에 있고
$$
\lVert Vu \rVert \le \varepsilon\lVert A_0u \rVert + \beta_\varepsilon\lVert u \rVert
$$
이면 $V$가 $-\frac{1}{2}\operatorname{lap}$에 대하여 **무한소로 유계**(infinitesimally bounded)라 한다.

다음이 성립한다.

1. (**자기수반성**)
   - (i) $V$가 무한소로 유계이면, $\mathbf{H}^2$에서 $Au = A_0u + Vu$로 정한 $A$는 자기수반이고 아래로 유계이며, $J\varphi$($\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$) 전체는 $A$의 심이다. $A$를 **슈뢰딩거 작용소**라 하고 $-\frac{1}{2}\operatorname{lap} + V$로 쓴다.
   - (ii) $n \le 3$이고 $V = V_1 + V_2$이며, $V_1$과 $V_2$가 $\mathbb{R}^n - N$에서 상자마다 적분가능하고 $\int_{\mathbb{R}^n - N}|V_1|^2 < \infty$, $V_2$가 유계이면 $V$는 무한소로 유계이다.
2. (**예**) $a_1, \dots, a_q$가 $\mathbb{R}^n$의 서로 다른 점이고 $c_1, \dots, c_q$가 실수라 하자. $n \le 3$이고 $0 < s < \frac{n}{2}$이면 $V(x) = \sum_{l=1}^{q}c_l\lVert x - a_l \rVert^{-s}$은 (1)의 (ii)의 가정을 만족한다. 특히 $n = 3$이면 쿨롱 퍼텐셜 $-\sum_lZ_l\lVert x - a_l \rVert^{-1}$이 그렇다.
3. (**방정식의 해**) $V$가 무한소로 유계이고 $A$가 (1)의 작용소라 하자.
   - (i) $u_0 \in \mathbf{H}^2$이면 $u(t) = e^{-itA}u_0$은 $\mathbf{H}^2$의 노름으로 연속이고 $\mathbf{L}^2$의 노름으로 C¹이며 $iu'(t) = -\frac{1}{2}\operatorname{lap}u(t) + Vu(t)$이다.
   - (ii) $u \in \mathbf{H}^1$이면 $|V|^{1/2}u$가 $\mathbf{L}^2$에 있다. $V^+ = \max\{V, 0\}$, $V^- = \max\{-V, 0\}$이라 하고 $u, v \in \mathbf{H}^1$에서
     $$
     \begin{aligned}
     &a(v, u) = \tfrac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle \\
     &\quad + \bigl\langle \sqrt{V^+}\,v, \sqrt{V^+}\,u \bigr\rangle \\
     &\quad - \bigl\langle \sqrt{V^-}\,v, \sqrt{V^-}\,u \bigr\rangle
     \end{aligned}
     $$
     로 두면 $a$는 [[operators-from-semibounded-forms|아래로 유계인 형식이 정하는 작용소]]의 가정을 $X = \mathbf{H}^1$에서 만족하고 그 작용소는 $A$이다. $u_0 \in \mathbf{H}^1$이면 $u(t) = e^{-itA}u_0$은 $\mathbf{H}^1$의 노름으로 연속이고 에너지 $a(u(t), u(t))$는 $t$에 따라 변하지 않는다.
   - (iii) $I$가 $0$을 원소로 갖고 점을 둘 이상 갖는 [[interval|구간]]이고 $u_0 \in \mathbf{L}^2$라 하자. 연속이고 $u(0) = u_0$이며, 모든 $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$에서
     $$
     \begin{aligned}
     &i\frac{d}{dt}\langle u(t), J\varphi \rangle \\
     &\quad = \langle u(t), AJ\varphi \rangle
     \end{aligned}
     $$
     인 $u : I \to \mathbf{L}^2$는 $e^{-itA}u_0$ 하나뿐이다.
4. (**여러 입자**) $N_0$이 자연수이고 $n = 3N_0$이라 하자. $x \in \mathbb{R}^n$을 $x_1, \dots, x_{N_0} \in \mathbb{R}^3$을 이어 붙인 것으로 쓴다. $a_1, \dots, a_q \in \mathbb{R}^3$이고 $c_{jl}$, $w_{ij}$가 실수이면
   $$
   \begin{aligned}
   V(x) &= \sum_{j=1}^{N_0}\sum_{l=1}^{q}\frac{c_{jl}}{\lVert x_j - a_l \rVert} \\
   &\quad + \sum_{1 \le i < j \le N_0}\frac{w_{ij}}{\lVert x_i - x_j \rVert}
   \end{aligned}
   $$
   은 무한소로 유계이다. 계수의 절댓값의 합을 $\Lambda$라 하면 $\beta_\varepsilon = 2\Lambda^2/\varepsilon$으로 둘 수 있다.
5. (**수소 원자의 고유벡터는 모자란다**) $n = 3$이고 $Z > 0$이면 $-\frac{1}{2}\operatorname{lap} - Z\lVert x \rVert^{-1}$의 고유벡터의 일차결합 전체는 $\mathbf{L}^2$에서 조밀하지 않다.
6. (**커지는 퍼텐셜**) $V : \mathbb{R}^n \to [0, \infty)$가 상자마다 적분가능하면, $\sqrt{V}u$가 $\mathbf{L}^2$에 있는 $u \in \mathbf{H}^1$ 전체를 형식의 정의역으로 하는 $\frac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle + \langle \sqrt{V}v, \sqrt{V}u \rangle$가 $0$ 이상인 자기수반작용소를 정한다. 그 정의역은 $J\varphi$($\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$)를 모두 품고, 거기서 값은 $J(-\frac{1}{2}\operatorname{lap}\varphi + V\varphi)$이다.
:::

:::english
$J = J_{\mathbb{R}^n}$, $\mathbf{L}^2 = \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ and $\mathbf{H}^1$ are as in the entry on complex-valued spaces, $\mathbf{H}^2$ as in the entry on Sobolev spaces by the Fourier transform. $A_0u = -\frac{1}{2}\operatorname{lap}u$ is the self-adjoint operator with domain $\mathbf{H}^2$.

**Potentials.** $V$ is a real-valued function defined outside a negligible relatively closed subset $N$ of $\mathbb{R}^n$ and integrable on every box in $\mathbb{R}^n - N$. $Vu$ is as in the entry on multiplication by unbounded functions. If for every $\varepsilon > 0$ there is a real $\beta_\varepsilon \ge 0$ such that for all $u \in \mathbf{H}^2$ the product $Vu$ is in $\mathbf{L}^2$ and
$$
\lVert Vu \rVert \le \varepsilon\lVert A_0u \rVert + \beta_\varepsilon\lVert u \rVert ,
$$
then $V$ is called **infinitesimally bounded** with respect to $-\frac{1}{2}\operatorname{lap}$.

The following hold.

1. (**Self-adjointness**)
   - (i) If $V$ is infinitesimally bounded, then $A$ defined on $\mathbf{H}^2$ by $Au = A_0u + Vu$ is self-adjoint and bounded below, and the elements $J\varphi$ ($\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$) form a core of $A$. $A$ is called a **Schrödinger operator** and written $-\frac{1}{2}\operatorname{lap} + V$.
   - (ii) If $n \le 3$ and $V = V_1 + V_2$, where $V_1$ and $V_2$ are integrable on every box in $\mathbb{R}^n - N$, $\int_{\mathbb{R}^n - N}|V_1|^2 < \infty$ and $V_2$ is bounded, then $V$ is infinitesimally bounded.
2. (**Examples**) Let $a_1, \dots, a_q$ be distinct points of $\mathbb{R}^n$ and $c_1, \dots, c_q$ real. If $n \le 3$ and $0 < s < \frac{n}{2}$, then $V(x) = \sum_{l=1}^{q}c_l\lVert x - a_l \rVert^{-s}$ satisfies the hypothesis of (1)(ii). In particular, for $n = 3$ this holds for the Coulomb potential $-\sum_lZ_l\lVert x - a_l \rVert^{-1}$.
3. (**Solutions of the equation**) Let $V$ be infinitesimally bounded and $A$ the operator of (1).
   - (i) If $u_0 \in \mathbf{H}^2$, then $u(t) = e^{-itA}u_0$ is continuous in the norm of $\mathbf{H}^2$, C¹ in the norm of $\mathbf{L}^2$, and $iu'(t) = -\frac{1}{2}\operatorname{lap}u(t) + Vu(t)$.
   - (ii) If $u \in \mathbf{H}^1$, then $|V|^{1/2}u$ is in $\mathbf{L}^2$. Let $V^+ = \max\{V, 0\}$, $V^- = \max\{-V, 0\}$, and for $u, v \in \mathbf{H}^1$ put
     $$
     \begin{aligned}
     &a(v, u) = \tfrac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle \\
     &\quad + \bigl\langle \sqrt{V^+}\,v, \sqrt{V^+}\,u \bigr\rangle \\
     &\quad - \bigl\langle \sqrt{V^-}\,v, \sqrt{V^-}\,u \bigr\rangle .
     \end{aligned}
     $$
     Then $a$ satisfies the hypothesis of the entry on operators from semibounded forms with $X = \mathbf{H}^1$, and its operator is $A$. If $u_0 \in \mathbf{H}^1$, then $u(t) = e^{-itA}u_0$ is continuous in the norm of $\mathbf{H}^1$ and the energy $a(u(t), u(t))$ does not change with $t$.
   - (iii) Let $I$ be an interval containing $0$ with at least two points and $u_0 \in \mathbf{L}^2$. The only continuous $u : I \to \mathbf{L}^2$ with $u(0) = u_0$ and
     $$
     \begin{aligned}
     &i\frac{d}{dt}\langle u(t), J\varphi \rangle \\
     &\quad = \langle u(t), AJ\varphi \rangle
     \end{aligned}
     $$
     for all $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$ is $e^{-itA}u_0$.
4. (**Several particles**) Let $N_0$ be a positive integer and $n = 3N_0$. Write $x \in \mathbb{R}^n$ as the concatenation of $x_1, \dots, x_{N_0} \in \mathbb{R}^3$. If $a_1, \dots, a_q \in \mathbb{R}^3$ and $c_{jl}$, $w_{ij}$ are real, then
   $$
   \begin{aligned}
   V(x) &= \sum_{j=1}^{N_0}\sum_{l=1}^{q}\frac{c_{jl}}{\lVert x_j - a_l \rVert} \\
   &\quad + \sum_{1 \le i < j \le N_0}\frac{w_{ij}}{\lVert x_i - x_j \rVert}
   \end{aligned}
   $$
   is infinitesimally bounded. If $\Lambda$ is the sum of the absolute values of the coefficients, one may take $\beta_\varepsilon = 2\Lambda^2/\varepsilon$.
5. (**The eigenvectors of hydrogen are not enough**) If $n = 3$ and $Z > 0$, the linear combinations of eigenvectors of $-\frac{1}{2}\operatorname{lap} - Z\lVert x \rVert^{-1}$ are not dense in $\mathbf{L}^2$.
6. (**Growing potentials**) If $V : \mathbb{R}^n \to [0, \infty)$ is integrable on every box, then $\frac{1}{2}\langle \mathsf{D}v, \mathsf{D}u \rangle + \langle \sqrt{V}v, \sqrt{V}u \rangle$, with form domain the set of all $u \in \mathbf{H}^1$ for which $\sqrt{V}u$ is in $\mathbf{L}^2$, determines a self-adjoint operator $\ge 0$. Its domain contains all $J\varphi$ ($\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$), where its value is $J(-\frac{1}{2}\operatorname{lap}\varphi + V\varphi)$.
:::

## 직관

수소 원자에서 전자가 핵에 다가가면 퍼텐셜 $-\frac{Z}{\lVert x \rVert}$은 $-\infty$로 갑니다. 고전역학에서는 각운동량이 $0$인 전자가 유한한 시간에 핵에 떨어집니다. 이 항목은 슈뢰딩거 방정식에서는 그런 일이 없다고 말합니다. 전자를 핵 가까이에 가두려면 파동함수가 가파르게 변해야 하고, 그러면 운동에너지가 퍼텐셜이 주는 것보다 빨리 커집니다.

계산에서 이것을 나타내는 것이 무한소로 유계라는 조건입니다. $u$의 라플라시안이 유한하면 삼차원까지는 $u$가 연속함수이고 최댓값이 눌립니다. 그래서 제곱적분가능한 퍼텐셜과 곱해도 $\mathbf{L}^2$에 남고, 그 크기가 $\lVert A_0u \rVert$의 아주 작은 배수로 눌립니다. 입자가 여럿이면 차원이 $3N_0$이어서 $u$가 연속이라는 말을 할 수 없습니다. 그러나 퍼텐셜의 항마다 세 변수만 나오므로 다른 변수를 고정하고 삼차원의 부등식을 쓰면 됩니다.

자기수반성에서 얻는 것은 셋입니다. 모든 처음 상태에서 해가 있고, 확률이 보존되며, 시험함수만으로 확인하는 약한 뜻에서도 해가 하나뿐입니다. 마지막 것은 시험함수가 심이라는 사실의 다른 표현입니다. 특이점에서 무슨 일이 일어나는지를 따로 정해 줄 필요가 없습니다.

## 증명

:::idea
어림 $\lVert Vu \rVert \le \varepsilon\lVert A_0u \rVert + \beta_\varepsilon\lVert u \rVert$만 있으면 가토–렐리히 정리와 유니터리 군의 정리가 나머지를 준다. 낮은 차원에서는 $\sup|u|$의 보간 부등식으로, 여러 입자에서는 세 변수의 하디 부등식으로 어림을 얻는다.
:::

:::hint
$0 \le \theta < 1$, $p, q \ge 0$, $\delta > 0$이면 $p^\theta q^{1-\theta} \le \delta p + \delta^{-\theta/(1-\theta)}q$이다.
:::

:::hint
(3)의 (ii)에서는 $V$ 대신 $-\tau|V|$를 더한 작용소도 아래로 유계라는 것을 써라.
:::

:::proof
**(1).** (i) $Vu$는 실수값 함수를 곱한 것이므로 유계가 아닌 함수를 곱하기의 (3)의 (iii)에 의해 $V$는 $\mathbf{H}^2$에서 대칭이다. $\varepsilon = \frac{1}{2}$로 [[kato-rellich-theorem|가토–렐리히 정리]]의 (1)–(3)을 쓴다. $A_0 \ge 0$이고 $J\varphi$ 전체가 $A_0$의 심이라는 것은 유계가 아닌 자기수반작용소의 (6)의 (ii)이다.

(ii) $u \in \mathbf{H}^2$의 연속함수를 $f$라 하자. 소볼레프 공간 항목의 (5)를 $s_0 = 0$, $s_1 = 2$, $\theta = \frac{n}{4}$에 쓰면 $n$만으로 정해지는 상수 $C$가 있어
$$
\sup|f| \le C\lVert u \rVert^{1-\theta}\lVert \operatorname{lap}u \rVert^{\theta}
$$
이다. $V_1f$는 $\mathbb{R}^n - N$에서 상자마다 적분가능하고 $\int|V_1f|^2 \le \sup|f|^2\int|V_1|^2$이므로, 곱하기 항목의 (2)의 (ii)에 의해 $V_1u = J(V_1f)$가 $\mathbf{L}^2$에 있다. $\theta < 1$이므로 모든 $\delta > 0$에서
$$
\begin{aligned}
&\lVert u \rVert^{1-\theta}\lVert \operatorname{lap}u \rVert^{\theta} \\
&\quad \le \delta\lVert \operatorname{lap}u \rVert + \delta^{-\theta/(1-\theta)}\lVert u \rVert
\end{aligned}
$$
이다. 왼쪽이 $\delta\lVert \operatorname{lap}u \rVert$보다 크면 $\lVert \operatorname{lap}u \rVert < \delta^{-1/(1-\theta)}\lVert u \rVert$이고 이것을 왼쪽에 넣으면 되기 때문이다. $\lVert \operatorname{lap}u \rVert = 2\lVert A_0u \rVert$이고 $\lVert V_2u \rVert \le \sup|V_2|\,\lVert u \rVert$이므로 $\delta$를 작게 잡으면 된다.

**(2).** $c_l\lVert x - a_l \rVert^{-s}$을 $\lVert x - a_l \rVert < 1$인 곳에서만 남긴 것의 합을 $V_1$, 나머지를 $V_2$라 하자. $|V_2| \le \sum_l|c_l|$이고, $2s < n$이므로 [[polar-coordinates-in-rn|극좌표 적분]]의 (3)의 (i)에 의해 $\int|V_1|^2 < \infty$이다. 상자마다 적분가능한 것은 같은 항목의 (2)에서 나온다. $n = 3$, $s = 1$이면 $1 < \frac{3}{2}$이다.

**(3).** (i) 미분과 방정식은 [[unitary-group-of-a-self-adjoint-operator|자기수반작용소의 유니터리 군]]의 (5)의 (iii)이다. $v \in \mathbf{H}^2$이면 $\lVert A_0v \rVert \le \lVert Av \rVert + \frac{1}{2}\lVert A_0v \rVert + \beta_{1/2}\lVert v \rVert$이므로
$$
\lVert A_0v \rVert \le 2\lVert Av \rVert + 2\beta_{1/2}\lVert v \rVert
$$
이다. $v = u(t) - u(t_0)$에 쓰면 $Au(t) = e^{-itA}Au_0$이 연속이므로 $u$는 $\mathbf{H}^2$의 노름으로 연속이다.

(ii) $\tau > 0$이면 $-\tau|V|$도 무한소로 유계이므로 가토–렐리히 정리의 (3)에 의해 실수 $k_\tau$가 있어 $A_0 - \tau|V| \ge -k_\tau$이다. $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$이면 $\langle |V|J\varphi, J\varphi \rangle = \lVert |V|^{1/2}J\varphi \rVert^2$이므로
$$
\begin{aligned}
&\lVert |V|^{1/2}J\varphi \rVert^2 \\
&\quad \le \frac{1}{2\tau}\lVert \mathsf{D}J\varphi \rVert^2 + \frac{k_\tau}{\tau}\lVert J\varphi \rVert^2
\end{aligned}
$$
이다. 곧 $J\varphi$를 $|V|^{1/2}J\varphi$로 보내는 선형사상은 $\mathbf{H}^1$의 조밀한 부분공간에서 $\mathbf{H}^1$의 노름에 대하여 유계이므로, [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 유계 작용소 $R : \mathbf{H}^1 \to \mathbf{L}^2$로 이어진다. $\eta \in C_c(\mathbb{R}^n - N; \mathbb{C})$를 고정하자. $|V|^{1/2}$은 $\eta$가 $0$이 아닌 점들의 폐포에서 유계이므로 $|V|^{1/2}\eta$가 주는 $\mathbf{L}^2$의 원소가 있고, 모든 $u = J\varphi$에서
$$
\langle Ru, J\eta \rangle = \langle u, J(|V|^{1/2}\eta) \rangle
$$
이다. 양쪽은 $u \in \mathbf{H}^1$의 연속함수이므로 이 등식은 모든 $u \in \mathbf{H}^1$에서 성립한다. 이것은 곱 $|V|^{1/2}u$의 정의이므로 $|V|^{1/2}u$는 $\mathbf{L}^2$에 있고 $Ru$와 같다. 앞의 부등식도 양쪽이 $\mathbf{H}^1$의 연속함수이므로 모든 $u \in \mathbf{H}^1$에서 성립한다. $\sqrt{V^+}$와 $\sqrt{V^-}$은 $|V|^{1/2}$ 이하이므로 곱하기 항목의 (2)의 (iii)에 의해 $a$는 $\mathbf{H}^1$에서 유계이고, $\tau = 2$로 두면
$$
\begin{aligned}
a(u, u) &\ge \tfrac{1}{2}\lVert \mathsf{D}u \rVert^2 - \tfrac{1}{4}\lVert \mathsf{D}u \rVert^2 \\
&\quad - \tfrac{k_2}{2}\lVert u \rVert^2
\end{aligned}
$$
이므로 형식의 가정을 만족한다. $u \in \mathbf{H}^2$이고 $v \in \mathbf{H}^1$이면 복소수값 공간 항목의 (6)의 (ii)와 곱하기 항목의 (2)의 (v), (3)의 (iii)에 의해 $a(v, u) = \langle v, A_0u \rangle + \langle v, Vu \rangle = \langle v, Au \rangle$이다. 곧 형식의 작용소는 $A$의 자기수반인 확장이고, 유계가 아닌 자기수반작용소의 (3)의 (iv)에 의해 $A$와 같다. 나머지는 유니터리 군 항목의 (4)이다.

(iii) $v \in \mathbf{H}^2$와 $t \in I$를 고정하고, $0$과 $t$ 사이에서 $\lVert u(s) \rVert$의 최댓값을 $M$이라 하자. $\varepsilon > 0$이라 하자. $J\varphi$ 전체가 심이므로 $\lVert v - J\varphi \rVert < \varepsilon$이고 $\lVert Av - AJ\varphi \rVert < \varepsilon$인 $\varphi$가 있다. 가정을 적분하면
$$
\begin{aligned}
&\langle u(t), J\varphi \rangle - \langle u_0, J\varphi \rangle \\
&\quad = -i\int_0^t\langle u(s), AJ\varphi \rangle\,ds
\end{aligned}
$$
이다. $J\varphi$를 $v$로, $AJ\varphi$를 $Av$로 바꾸면 왼쪽은 많아야 $2M\varepsilon$, 오른쪽은 많아야 $|t|M\varepsilon$만큼 달라지므로
$$
\begin{aligned}
&\Bigl|\langle u(t), v \rangle - \langle u_0, v \rangle \\
&\qquad + i\int_0^t\langle u(s), Av \rangle\,ds\Bigr| \\
&\quad \le (2 + |t|)M\varepsilon
\end{aligned}
$$
이다. 왼쪽은 $\varepsilon$에 상관없으므로 $0$이다. 피적분함수가 연속이므로 미분하면 유니터리 군 항목의 (5)의 (i)의 가정이 되고 $u(t) = e^{-itA}u_0$이다. 거꾸로 $e^{-itA}u_0$은 그 항목에 의해 이런 함수이다.

**(4).** 퍼텐셜의 항마다 분모가 $0$인 점의 집합은 어떤 두 좌표의 관계 $x_{j,1} = a_{l,1}$ 또는 $x_{i,1} = x_{j,1}$이 정하는 초평면에 포함되는 닫힌집합이므로 뺄 수 있는 집합이고, 그 유한 합집합 $N$도 그렇다. $\rho(x)$를 분모 가운데 하나라 하고
$$
\lVert \rho^{-1}J\varphi \rVert \le 2\lVert \mathsf{D}J\varphi \rVert
\quad (\ast)
$$
를 모든 $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$에서 보인다. $\rho = \lVert x_j - a_l \rVert$이면 $z = x_j - a_l$, $\rho = \lVert x_i - x_j \rVert$이면 $z = x_i - x_j$로 두고, $z$를 마지막 세 좌표로, $x_j$나 $x_i$를 뺀 나머지 $x$의 좌표를 그 앞의 좌표로 갖는 점을 $(y, z)$라 하자. $x$와 $(y, z)$는 행렬식의 절댓값이 $1$인 아핀 사상으로 옮겨지고, 이런 변환은 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (1)에 의해 제곱의 적분을 바꾸지 않는다. $\varphi$를 $(y, z)$로 적은 것을 $\psi$라 하면 $\psi$를 $z$의 좌표로 편미분한 것은 $\varphi$를 $x_j$나 $x_i$의 좌표로 편미분한 것이다. $y$를 고정하고 $z$의 함수로서 [[hardy-and-coulomb-inequalities|하디 부등식]]의 (1)을 $n = 3$에서 쓰면
$$
\begin{aligned}
&\int_{\mathbb{R}^3 - \{0\}}\frac{|\psi(y, z)|^2}{\lVert z \rVert^2}\,dz \\
&\quad \le 4\int_{\mathbb{R}^3}\sum_{k=1}^{3}|\partial_{z_k}\psi(y, z)|^2\,dz
\end{aligned}
$$
이다. 왼쪽의 피적분함수는 $y$에 상관없는 적분가능한 함수 $K\lVert z \rVert^{-2}\chi_{\{\lVert z \rVert < R\}}$로 눌리므로 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)과 (2)를 쓸 수 있고, $y$에 대하여 적분하면 $(\ast)$가 나온다. $N_0 = 1$이면 $y$가 없으므로 하디 부등식 자체이다.

$(\ast)$에 의해 $J\varphi$를 $\rho^{-1}J\varphi$로 보내는 선형사상은 (3)의 (ii)에서처럼 유계 작용소 $R_\rho : \mathbf{H}^1 \to \mathbf{L}^2$로 이어진다. 시험함수 $\eta \in C_c(\mathbb{R}^n - N; \mathbb{C})$마다 $\langle R_\rho u, J\eta \rangle = \langle u, J(\rho^{-1}\eta) \rangle$가 $u = J\varphi$에서, 그래서 연속성에 의해 모든 $u \in \mathbf{H}^1$에서 성립한다. 그러므로 $u \in \mathbf{H}^1$이면 $\rho^{-1}u = R_\rho u$가 $\mathbf{L}^2$에 있고, $(\ast)$의 양쪽이 연속이므로 $\lVert \rho^{-1}u \rVert \le 2\lVert \mathsf{D}u \rVert$이다. $u \in \mathbf{H}^2$이면 $\lVert \mathsf{D}u \rVert^2 = 2\langle A_0u, u \rangle \le 2\lVert A_0u \rVert\lVert u \rVert$이므로
$$
\begin{aligned}
\lVert Vu \rVert &\le 2\sqrt{2}\,\Lambda\lVert A_0u \rVert^{1/2}\lVert u \rVert^{1/2} \\
&\le \varepsilon\lVert A_0u \rVert + \frac{2\Lambda^2}{\varepsilon}\lVert u \rVert
\end{aligned}
$$
이다.

**(5).** $A = -\frac{1}{2}\operatorname{lap} - Z\lVert x \rVert^{-1}$라 하자. (3)의 (ii)에 의해 $A$의 고유벡터는 [[hydrogen-atom-energy-levels|수소 원자의 에너지 준위]]의 고유벡터이다. 그 항목의 (3)과 (6)에 의해 고윳값은 모두 음수인 $E_1, E_2, \dots$이고, $E_k$의 고유공간은 그 항목의 (2)에 적힌 유한 개의 벡터가 생성한다. 일차결합 전체가 조밀하다고 하자. $k$마다 적힌 벡터들을 적힌 순서로 그람–슈미트 방법으로 바꾸어 모으면 $A$의 고유벡터로 이루어진 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]가 되므로, 유계가 아닌 자기수반작용소의 (10)에 의해 $\operatorname{Sp}(A)$는 $\{E_1, E_2, \dots\}$의 폐포이고 $(-\infty, 0]$에 포함된다. 같은 항목의 (5)의 (vi)을 $-A$에 쓰면 모든 $u \in \mathbf{H}^2$에서 $\langle Au, u \rangle \le 0$이다. 그러나 $0$이 아닌 $\varphi \in C_c^\infty(\mathbb{R}^3; \mathbb{C})$와 $\mu > 0$에 대하여 $\varphi_\mu(x) = \mu^{3/2}\varphi(\mu x)$로 두면
$$
\begin{aligned}
&\langle AJ\varphi_\mu, J\varphi_\mu \rangle \\
&\quad = \frac{\mu^2}{2}\int\lVert \partial\varphi \rVert^2 - Z\mu\int\frac{|\varphi|^2}{\lVert x \rVert}
\end{aligned}
$$
이고 $\mu$가 크면 양수이다. 모순이다.

**(6).** 아래로 유계인 형식의 (5)의 (ii)를 $\Omega = \mathbb{R}^n$에 쓴 것이다. $\mathbf{H}^1_0(\mathbb{R}^n; \mathbb{C}) = \mathbf{H}^1$이다.
:::

## 예시와 반례

:::example[수소 원자의 상수]
$n = 3$이고 $V = -\frac{Z}{\lVert x \rVert}$이면 (4)를 $N_0 = 1$, $\Lambda = Z$에 써서
$$
\lVert Vu \rVert \le \tfrac{1}{2}\lVert A_0u \rVert + 4Z^2\lVert u \rVert
$$
를 얻습니다. 가토–렐리히 정리의 (3)은 $A \ge -8Z^2$을 줍니다. 수소 원자의 가장 작은 에너지는 $-\frac{Z^2}{2}$이므로 이 한계는 좋지 않습니다. 자기수반성을 얻는 데에는 충분하지만 에너지를 어림하는 데에는 다른 부등식을 써야 합니다.
:::

:::example[헬륨 원자]
핵이 원점에 고정된 헬륨 원자의 두 전자는 $\mathbb{R}^6$에서
$$
\begin{aligned}
V(x_1, x_2) &= -\frac{2}{\lVert x_1 \rVert} - \frac{2}{\lVert x_2 \rVert} \\
&\quad + \frac{1}{\lVert x_1 - x_2 \rVert}
\end{aligned}
$$
로 나타냅니다. $\Lambda = 5$이므로 $\beta_\varepsilon = \frac{50}{\varepsilon}$으로 둘 수 있고, 슈뢰딩거 작용소는 $\mathbf{H}^2(\mathbb{R}^6; \mathbb{C})$에서 자기수반입니다. 고윳값을 식으로 적지 못해도 방정식이 잘 풀린다는 것은 압니다.
:::

:::example[정의역이 작아지는 경우]
$n = 1$이고 $V(x) = \frac{x^2}{2}$이면 (6)의 작용소의 정의역은 $\mathbf{H}^2$보다 작습니다. $u(x) = \frac{1}{1 + x^2}$은 $\mathbf{H}^2$에 들고 $xu$도 제곱적분가능하지만, $-\frac{1}{2}u'' + \frac{x^2}{2}u$는 멀리에서 $\frac{1}{2}$로 가므로 제곱적분가능하지 않습니다. 이 $u$에서 출발한 해의 에너지는 유한하고 보존되지만, $iu' = Au$를 $\mathbf{L}^2$의 등식으로 쓸 수는 없습니다.
:::

:::counterexample[더 센 특이점]
$n = 3$에서 $V = -\frac{c}{\lVert x \rVert^2}$은 $s = 2 > \frac{3}{2}$이므로 (2)에 들지 않습니다. 크기를 바꾸면 $\lVert \operatorname{lap}u \rVert$와 $\lVert Vu \rVert$가 같은 배수로 커지므로 $c \ne 0$일 때 무한소로 유계일 수 없습니다. 하디 부등식의 (5)에 의해 $c > \frac{1}{8}$이면 에너지가 아래로 유계가 아닙니다. 그때는 형식으로 작용소를 정하는 방법도 쓸 수 없습니다. $0 < c < \frac{1}{8}$이면 하디 부등식으로 $a(u, u) \ge \frac{1 - 8c}{2}\lVert \mathsf{D}u \rVert^2$을 얻어 형식으로 작용소를 정할 수 있습니다.
:::

## 확인 질문

:::check[$n = 2$에서 $V = -\frac{1}{\lVert x \rVert}$은 (1)의 (ii)의 가정을 만족하는가?]
만족하지 않습니다. 원점 가까이에서 $|V|^2 = \lVert x \rVert^{-2}$의 적분이 $n = 2$에서 유한하지 않기 때문입니다. (2)의 조건 $s < \frac{n}{2}$에서 $s = 1$이 바로 경계입니다. 유계인 함수를 빼도 원점 가까이의 적분은 그대로 무한하므로 다르게 나누어도 안 됩니다.
:::

:::check[퍼텐셜을 $+\infty$로 보내는 $w_{ij} > 0$인 항도 (4)의 어림에 넣어야 하는가?]
그렇습니다. 에너지의 아래쪽 한계에는 해롭지 않지만, 정의역이 $\mathbf{H}^2$으로 남는다는 결론에는 $Vu$가 $\mathbf{L}^2$에 있어야 하므로 부호와 상관없이 $\lVert x_i - x_j \rVert^{-1}u$를 눌러야 합니다.
:::
