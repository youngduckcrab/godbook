---
title: 디리클레 문제의 약한 해
title_en: Weak Solutions of the Dirichlet Problem
aliases: [약해, 약한 꼴의 방정식, 약한 꼴의 디리클레 문제, 타원형 방정식의 약한 해, weak solution, weak formulation, variational formulation]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35D30", "35J20"]
level: undergrad
summary: "유계 열린집합에서 계수가 변하는 타원형 방정식을 시험함수와의 내적으로 고쳐 쓰고, 경계에서 0 인 약한 해가 정확히 하나 있으며 주어진 자료에 연속으로 의존한다는 것을 증명한다. 경계가 얼마나 거친지, 계수가 연속인지는 묻지 않는다."
requires: [open-set-in-metric-space, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, integral-on-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, weak-derivative, weak-derivatives-of-classical-functions, sobolev-space-h1, sobolev-space-h1-zero, vanishing-boundary-values-criterion, poincare-friedrichs-inequality, lax-milgram-theorem, hilbert-space, bounded-linear-operator, smooth-bump-functions, compact-space, transpose, self-adjoint-operator]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "2.2 Weak solution of elliptic PDEs, 식 (2.2)–(2.5) (pp.18–19), Theorem 2.7 (p.20), Theorem 2.8 과 증명 (pp.22–23)"
    checked: original
    note: "출처의 방정식에는 일차항 b_j ∂_j u 가 더 있고, 오른쪽은 f 하나이다. Theorem 2.8 의 a)가 이 항목의 (2)의 존재와 유일성에 해당하며, 랙스–밀그램 정리와 푸앵카레 부등식을 쓰는 길이 같다. 이 항목은 일차항을 빼고 F 의 항을 더하며, 상수를 영역의 너비로 적는다. 출처는 르베그 적분의 공간에서 일하고 미지의 u 를 첫째 자리에 둔다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절, Definition 1.9 (p.11), Theorem 1.10 과 증명 (pp.12–13)"
    checked: original
    note: "출처는 라플라스 방정식의 디리클레 문제에서 약한 해를 정의하고, 에너지를 작게 하는 수열에서 수렴하는 부분수열을 골라 존재를 증명한다. Definition 1.9 의 둘째 문단은 경계값을 정하지 않은 방정식의 약한 해를 정하며, 이 항목의 '약한 꼴로 만족한다'에 해당한다. 출처는 H¹₀ 의 모든 원소로 시험하고, 이 항목은 시험함수로 시험한 뒤 (1)에서 둘이 같다는 것을 보인다. 증명은 출처와 다르게 랙스–밀그램 정리로 한다."
  - ref: dionne-partial-differential-equations
    loc: "Existence and Uniqueness of Solutions 절, 해의 존재 정리와 증명 (elliptic.tex:1836–1892), Dirichlet Problem 절의 약한 해의 정의 (elliptic.tex:640–648)"
    checked: original
    note: "출처는 더 높은 차수의 방정식을 다루고, 형식이 강압적이라는 것을 가정으로 둔 채 f 를 해로 보내는 단사인 유계 선형사상을 만든다. 이 항목의 (4)의 작용소가 그것이다. 형식을 시험하는 쪽을 첫째 자리에 쓰는 것은 출처와 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 공집합이어도 된다. 스칼라는 실수이다. $\mathbf{L}^2(\Omega)$, $J_\Omega$, $\mathbf{L}^2(\Omega)^n$은 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $C_c^1(\Omega)$와 $C_c^\infty(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], 상자마다 적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이다. 무시할 수 있는 집합과 작용소 $\mathsf{M}_A$, $\mathsf{M}_{c_0}$은 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]], $\mathsf{D}u$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이다.

**계수의 조건.** $A(x) = (a_{jk}(x))$는 $x \in \Omega$에 $n \times n$ 행렬을 대응시키고, $c_0 : \Omega \to \mathbb{R}$이며, 모든 $a_{jk}$와 $c_0$은 유계이고 상자마다 적분가능하다고 하자. $c > 0$과 $C \ge 0$은 실수이다. 무시할 수 있는 집합 $E \subseteq \Omega$가 있어 모든 $x \in \Omega - E$와 $\xi \in \mathbb{R}^n$에서
$$
\begin{gathered}
\lVert A(x)\xi \rVert \le C\lVert \xi \rVert, \\
\langle A(x)\xi, \xi \rangle \ge c\lVert \xi \rVert^2, \\
c_0(x) \ge 0
\end{gathered}
$$
일 때, $(A, c_0)$이 $\Omega$에서 상수 $c$, $C$로 **계수의 조건**을 만족한다고 하자. $A(x)$가 대칭행렬이라고 가정하지 않는다. 이때 $v, u \in \mathbf{H}^1(\Omega)$에 대하여
$$
a(v, u) = \langle \mathsf{D}v, \mathsf{M}_A\mathsf{D}u \rangle + \langle v, \mathsf{M}_{c_0}u \rangle
$$
로 둔다. 상자마다 적분가능한 $\gamma : \Omega \to \mathbb{R}$가 $c \le \gamma \le C$를 만족하면, $A(x)$가 단위행렬의 $\gamma(x)$배이고 $c_0 = 0$일 때 계수의 조건이 성립하고 $a(v, u) = \langle \mathsf{D}v, \mathsf{M}_\gamma\mathsf{D}u \rangle$이다.

**약한 꼴의 방정식.** $f \in \mathbf{L}^2(\Omega)$, $F \in \mathbf{L}^2(\Omega)^n$이라 하자. $u \in \mathbf{H}^1(\Omega)$가 $v = J_\Omega\varphi$($\varphi \in C_c^1(\Omega)$) 꼴의 모든 $v$에서
$$
a(v, u) = \langle v, f \rangle + \langle \mathsf{D}v, F \rangle
$$
를 만족할 때, $u$가 $\Omega$에서 방정식
$$
-\operatorname{div}(A\operatorname{grad} u) + c_0u = f - \operatorname{div} F
$$
를 **약한 꼴로 만족한다**고 한다. 뒤의 식은 앞의 식을 줄여 적은 것이고, $\operatorname{div}$와 $\operatorname{grad}$를 $u$나 $F$에 실제로 쓰지는 않는다. $A$가 단위행렬이고 $c_0 = 0$, $F = 0$이면 $-\operatorname{lap} u = f$로 쓴다.

**약한 해.** $\Omega$가 유계일 때, 이 방정식을 약한 꼴로 만족하는 $u \in \mathbf{H}^1_0(\Omega)$를 이 방정식의 (경계에서 $0$인) **디리클레 문제의 약한 해**(weak solution)라 한다.

다음이 성립한다. $(A, c_0)$은 상수 $c$, $C$로 계수의 조건을 만족하고 $f \in \mathbf{L}^2(\Omega)$, $F \in \mathbf{L}^2(\Omega)^n$이다. (1)과 (5)에서는 $\Omega$가 유계가 아니어도 된다. (2)–(4)에서는 $\Omega$가 유계이고, $j \in \{1, \dots, n\}$과 실수 $\alpha$, $d > 0$이 있어 $\Omega$의 모든 점에서 $\alpha < x_j < \alpha + d$라 하자. 유계이면 그런 $j$, $\alpha$, $d$가 있다.

1. (시험함수) $u \in \mathbf{H}^1(\Omega)$라 하자. 다음 셋은 서로 같다. (가) $u$는 방정식을 약한 꼴로 만족한다. (나) 모든 $\varphi \in C_c^\infty(\Omega)$에서 $v = J_\Omega\varphi$가 위의 등식을 만족한다. (다) 모든 $v \in \mathbf{H}^1_0(\Omega)$가 위의 등식을 만족한다.
2. (존재와 유일성) 디리클레 문제의 약한 해 $u$는 정확히 하나 있고
   $$
   \lVert \mathsf{D}u \rVert \le \frac{1}{c}\Bigl(\frac{d}{\pi}\lVert f \rVert + \lVert F \rVert\Bigr)
   $$
   이다.
3. (자료에 대한 의존)
   - (i) $(f, F)$를 약한 해로 보내는 사상은 $\mathbf{L}^2(\Omega) \times \mathbf{L}^2(\Omega)^n$에서 $\mathbf{H}^1_0(\Omega)$로의 연속인 선형사상이다.
   - (ii) $(A', c_0')$도 계수의 조건을 (다른 상수로) 만족하고, 무시할 수 있는 집합 밖의 모든 $x$와 모든 $\xi \in \mathbb{R}^n$에서 $\lVert (A(x) - A'(x))\xi \rVert \le \kappa\lVert \xi \rVert$, $|c_0(x) - c_0'(x)| \le \kappa_0$이라 하자. 같은 $f$, $F$에 대한 $(A, c_0)$의 약한 해를 $u$, $(A', c_0')$의 약한 해를 $u'$이라 하면
     $$
     \begin{aligned}
     &\lVert \mathsf{D}(u - u') \rVert \\
     &\ \le \frac{1}{c}\Bigl(\kappa\lVert \mathsf{D}u' \rVert + \frac{d\kappa_0}{\pi}\lVert u' \rVert\Bigr)
     \end{aligned}
     $$
     이다.
4. (해를 주는 작용소) $F = 0$일 때 $f$를 약한 해로 보내는 사상을 $S : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$라 하자. $S$는 단사인 [[bounded-linear-operator|유계 작용소]]이고 $\lVert Sf \rVert \le \frac{d^2}{c\pi^2}\lVert f \rVert$이다. 모든 $f$에서 $\langle Sf, f \rangle \ge c\lVert \mathsf{D}(Sf) \rVert^2 \ge 0$이다. 무시할 수 있는 집합 밖의 모든 $x$에서 $A(x)$가 대칭행렬이면, 곧 [[transpose|전치행렬]] $A(x)^T$가 $A(x)$와 같으면, 모든 $f, g \in \mathbf{L}^2(\Omega)$에서 $\langle Sf, g \rangle = \langle f, Sg \rangle$이다. 곧 $S$는 [[self-adjoint-operator|자기수반작용소]]이다.
5. (국소성) $u \in \mathbf{H}^1(\Omega)$라 하자.
   - (i) $u$가 $\Omega$에서 방정식을 약한 꼴로 만족하고 $V \subseteq \Omega$가 열린집합이면, $\operatorname{res}_Vu$는 $V$에서 계수를 $V$로 제한하고 $f$, $F$를 $\operatorname{res}_Vf$와 $F$의 성분마다의 제한으로 바꾼 방정식을 약한 꼴로 만족한다.
   - (ii) 거꾸로 $(V_i)_{i \in I}$가 $\Omega$의 열린 부분집합의 족이고 그 합집합이 $\Omega$이며, 모든 $i \in I$에서 $\operatorname{res}_{V_i}u$가 $V_i$에서 (i)의 방정식을 약한 꼴로 만족하면 $u$는 $\Omega$에서 방정식을 약한 꼴로 만족한다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$, possibly empty. The scalars are real. The spaces $\mathbf{L}^2(\Omega)$, $\mathbf{L}^2(\Omega)^n$ and the map $J_\Omega$ are as in the entry on the 𝐋² space of an open set, $C_c^1(\Omega)$ and $C_c^\infty(\Omega)$ as in the entry on square-integrable functions, integrability on every box as in the entry on the integral on an open set, and $\operatorname{res}_V$ as in the entry on restriction and zero extension. Negligible sets and the operators $\mathsf{M}_A$, $\mathsf{M}_{c_0}$ are as in the entry on multiplication operators, $\mathsf{D}u$ is the weak gradient, and $\mathbf{H}^1(\Omega)$, $\mathbf{H}^1_0(\Omega)$ are the Sobolev spaces of their entries.

**Condition on the coefficients.** Let $A(x) = (a_{jk}(x))$ assign an $n \times n$ matrix to $x \in \Omega$ and let $c_0 : \Omega \to \mathbb{R}$, where all $a_{jk}$ and $c_0$ are bounded and integrable on every box. Let $c > 0$ and $C \ge 0$ be real. We say that $(A, c_0)$ satisfies the **condition on the coefficients** in $\Omega$ with constants $c$, $C$ if there is a negligible set $E \subseteq \Omega$ such that for all $x \in \Omega - E$ and $\xi \in \mathbb{R}^n$
$$
\begin{gathered}
\lVert A(x)\xi \rVert \le C\lVert \xi \rVert, \\
\langle A(x)\xi, \xi \rangle \ge c\lVert \xi \rVert^2, \\
c_0(x) \ge 0.
\end{gathered}
$$
We do not assume that $A(x)$ is symmetric. For $v, u \in \mathbf{H}^1(\Omega)$ put
$$
a(v, u) = \langle \mathsf{D}v, \mathsf{M}_A\mathsf{D}u \rangle + \langle v, \mathsf{M}_{c_0}u \rangle .
$$
If $\gamma : \Omega \to \mathbb{R}$ is integrable on every box and $c \le \gamma \le C$, then the condition holds when $A(x)$ is $\gamma(x)$ times the identity matrix and $c_0 = 0$, and $a(v, u) = \langle \mathsf{D}v, \mathsf{M}_\gamma\mathsf{D}u \rangle$.

**Equation in the weak form.** Let $f \in \mathbf{L}^2(\Omega)$ and $F \in \mathbf{L}^2(\Omega)^n$. If $u \in \mathbf{H}^1(\Omega)$ satisfies
$$
a(v, u) = \langle v, f \rangle + \langle \mathsf{D}v, F \rangle
$$
for every $v$ of the form $v = J_\Omega\varphi$ with $\varphi \in C_c^1(\Omega)$, we say that $u$ **satisfies** the equation
$$
-\operatorname{div}(A\operatorname{grad} u) + c_0u = f - \operatorname{div} F
$$
**in the weak form** in $\Omega$. The second formula is an abbreviation of the first; $\operatorname{div}$ and $\operatorname{grad}$ are not actually applied to $u$ or $F$. If $A$ is the identity matrix, $c_0 = 0$ and $F = 0$, we write $-\operatorname{lap} u = f$.

**Weak solution.** Let $\Omega$ be bounded. An element $u \in \mathbf{H}^1_0(\Omega)$ that satisfies the equation in the weak form is called a **weak solution of the Dirichlet problem** for this equation (with boundary value $0$).

The following hold. Here $(A, c_0)$ satisfies the condition on the coefficients with constants $c$, $C$, and $f \in \mathbf{L}^2(\Omega)$, $F \in \mathbf{L}^2(\Omega)^n$. In (1) and (5) $\Omega$ need not be bounded. In (2)–(4) $\Omega$ is bounded and $j \in \{1, \dots, n\}$, $\alpha \in \mathbb{R}$, $d > 0$ are such that $\alpha < x_j < \alpha + d$ at every point of $\Omega$; such numbers exist when $\Omega$ is bounded.

1. (Test functions) Let $u \in \mathbf{H}^1(\Omega)$. The following are equivalent. (a) $u$ satisfies the equation in the weak form. (b) $v = J_\Omega\varphi$ satisfies the identity above for every $\varphi \in C_c^\infty(\Omega)$. (c) Every $v \in \mathbf{H}^1_0(\Omega)$ satisfies the identity above.
2. (Existence and uniqueness) There is exactly one weak solution $u$ of the Dirichlet problem, and
   $$
   \lVert \mathsf{D}u \rVert \le \frac{1}{c}\Bigl(\frac{d}{\pi}\lVert f \rVert + \lVert F \rVert\Bigr).
   $$
3. (Dependence on the data)
   - (i) The map sending $(f, F)$ to the weak solution is a continuous linear map from $\mathbf{L}^2(\Omega) \times \mathbf{L}^2(\Omega)^n$ to $\mathbf{H}^1_0(\Omega)$.
   - (ii) Suppose that $(A', c_0')$ also satisfies the condition on the coefficients (with other constants), and that outside a negligible set $\lVert (A(x) - A'(x))\xi \rVert \le \kappa\lVert \xi \rVert$ for all $\xi \in \mathbb{R}^n$ and $|c_0(x) - c_0'(x)| \le \kappa_0$. If $u$ and $u'$ are the weak solutions for $(A, c_0)$ and $(A', c_0')$ with the same $f$, $F$, then
     $$
     \begin{aligned}
     &\lVert \mathsf{D}(u - u') \rVert \\
     &\ \le \frac{1}{c}\Bigl(\kappa\lVert \mathsf{D}u' \rVert + \frac{d\kappa_0}{\pi}\lVert u' \rVert\Bigr).
     \end{aligned}
     $$
4. (Solution operator) For $F = 0$ let $S : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$ be the map sending $f$ to the weak solution. Then $S$ is an injective bounded operator and $\lVert Sf \rVert \le \frac{d^2}{c\pi^2}\lVert f \rVert$. For all $f$ we have $\langle Sf, f \rangle \ge c\lVert \mathsf{D}(Sf) \rVert^2 \ge 0$. If $A(x)$ is a symmetric matrix for all $x$ outside a negligible set, then $\langle Sf, g \rangle = \langle f, Sg \rangle$ for all $f, g \in \mathbf{L}^2(\Omega)$, that is, $S$ is a self-adjoint operator.
5. (Locality) Let $u \in \mathbf{H}^1(\Omega)$.
   - (i) If $u$ satisfies the equation in the weak form in $\Omega$ and $V \subseteq \Omega$ is open, then $\operatorname{res}_Vu$ satisfies in the weak form in $V$ the equation whose coefficients are restricted to $V$ and in which $f$, $F$ are replaced by $\operatorname{res}_Vf$ and the componentwise restriction of $F$.
   - (ii) Conversely, if $(V_i)_{i \in I}$ is a family of open subsets of $\Omega$ with union $\Omega$ and for every $i \in I$ the element $\operatorname{res}_{V_i}u$ satisfies the equation of (i) in the weak form in $V_i$, then $u$ satisfies the equation in the weak form in $\Omega$.
:::

## 직관

$-\operatorname{lap} u = f$를 그대로 읽으려면 $u$를 두 번 미분해야 합니다. 양쪽에 시험함수 $\varphi$를 곱해 적분하고 미분 하나를 $\varphi$로 넘기면, 기울기끼리의 내적 $\langle \mathsf{D}\varphi, \mathsf{D}u \rangle$가 $\langle \varphi, f \rangle$와 같다는 식이 남습니다. 이 식에는 $u$의 약한 기울기만 나오므로 $\mathbf{H}^1(\Omega)$의 원소에도 뜻이 있습니다. 미분할 수 없는 계수도 괜찮습니다. $A$를 미분할 일이 없기 때문입니다.

이렇게 고쳐 쓰면 방정식은 힐베르트 공간의 문제가 됩니다. 왼쪽은 형식 $a$이고 오른쪽은 유계 범함수입니다. 계수의 조건은 $a(v, v) \ge c\lVert \mathsf{D}v \rVert^2$을 주고, 푸앵카레–프리드릭스 부등식은 $\lVert \mathsf{D}v \rVert$가 $\mathbf{H}^1_0(\Omega)$의 완비인 노름이라고 말합니다. 남은 일은 랙스–밀그램 정리가 합니다.

오른쪽의 $F$는 미분할 수 없는 힘을 받아들이는 자리입니다. $F$가 뛰는 함수에서 온 것이면 $-\operatorname{div} F$는 함수로 적을 수 없지만, 시험함수와의 내적 $\langle \mathsf{D}v, F \rangle$는 늘 뜻이 있습니다.

## 증명

:::idea
$\mathbf{H}^1_0(\Omega)$에 내적 $\langle \mathsf{D}u, \mathsf{D}v \rangle$를 준 힐베르트 공간에서 랙스–밀그램 정리를 쓴다. 시험함수에서 성립하는 등식은 두 변이 $v$에 대하여 연속이므로 폐포인 $\mathbf{H}^1_0(\Omega)$ 전체로 퍼진다. 국소성은 시험함수를 단위분할로 나누어 얻는다.
:::

:::hint
$v$를 등식의 왼쪽에서 오른쪽을 뺀 값으로 보내는 사상은 $\mathbf{H}^1(\Omega)$에서 연속인가?
:::

:::hint
(2)에서 $\lVert v \rVert \le \frac{d}{\pi}\lVert \mathsf{D}v \rVert$를 써서 $a(v, u)$와 오른쪽을 $\lVert \mathsf{D}v \rVert$로 눌러라. (3)의 (ii)에서는 두 등식을 빼고 $v = u - u'$을 넣어라.
:::

:::proof
$|c_0| \le \beta$인 실수 $\beta$를 잡고 $\ell(v) = \langle v, f \rangle + \langle \mathsf{D}v, F \rangle$로 쓴다. [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (5)의 (ii)와 (1)에 의해 모든 $v, u \in \mathbf{H}^1(\Omega)$에서
$$
\begin{aligned}
|a(v, u)| &\le C\lVert \mathsf{D}v \rVert\lVert \mathsf{D}u \rVert \\
&\quad + \beta\lVert v \rVert\lVert u \rVert, \\
|\ell(v)| &\le \lVert v \rVert\lVert f \rVert + \lVert \mathsf{D}v \rVert\lVert F \rVert
\end{aligned}
$$
이다. $a$는 두 자리에서 각각 선형이고 $\ell$은 선형이다.

**(1).** $u$를 고정하면 $v$를 $a(v, u) - \ell(v)$로 보내는 사상은 위의 어림에 의해 $\mathbf{H}^1(\Omega)$ 위의 연속인 선형범함수이다. 따라서 그 값이 $0$인 $v$ 전체의 집합은 닫혀 있다. (나)이면 이 집합이 모든 $\varphi \in C_c^\infty(\Omega)$의 $J_\Omega\varphi$를 포함하므로 그 폐포 $\mathbf{H}^1_0(\Omega)$를 포함하고, (다)가 성립한다. [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (1)의 (i)에 의해 $\varphi \in C_c^1(\Omega)$이면 $J_\Omega\varphi \in \mathbf{H}^1_0(\Omega)$이므로 (다)에서 (가)가 나온다. $C_c^\infty(\Omega) \subseteq C_c^1(\Omega)$이므로 (가)에서 (나)가 나온다.

**(2).** [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $\mathbf{H}^1_0(\Omega)$는 내적 $\langle \mathsf{D}u, \mathsf{D}v \rangle$로 [[hilbert-space|힐베르트 공간]]이다. 이 공간을 $H$라 하자. $H$의 노름은 $\lVert \mathsf{D}v \rVert$이다. 그 부등식의 (1)에 의해 모든 $v \in H$에서 $\lVert v \rVert \le \frac{d}{\pi}\lVert \mathsf{D}v \rVert$이므로
$$
\begin{aligned}
|a(v, u)| &\le \Bigl(C + \frac{\beta d^2}{\pi^2}\Bigr)\lVert \mathsf{D}v \rVert\lVert \mathsf{D}u \rVert, \\
|\ell(v)| &\le \Bigl(\frac{d}{\pi}\lVert f \rVert + \lVert F \rVert\Bigr)\lVert \mathsf{D}v \rVert
\end{aligned}
$$
이다. 곧 $a$는 $H$ 위의 유계인 쌍선형 형식이고 $\ell$은 $H$ 위의 유계 범함수이다. 유계 함수를 곱하는 작용소의 (5)의 (iii)과 (3)에 의해
$$
\begin{aligned}
a(v, v) &= \langle \mathsf{M}_A\mathsf{D}v, \mathsf{D}v \rangle + \langle \mathsf{M}_{c_0}v, v \rangle \\
&\ge c\lVert \mathsf{D}v \rVert^2
\end{aligned}
$$
이므로 $a$는 상수 $c$로 강압적이다. [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 모든 $v \in H$에서 $a(v, u) = \ell(v)$인 $u \in H$가 정확히 하나 있고, $\lVert \mathsf{D}u \rVert$는 $\ell$의 노름의 $c^{-1}$배 이하이다. (1)에 의해 이 조건은 $u$가 약한 해라는 것과 같다.

**(3).** (i) $u_1$, $u_2$가 $(f_1, F_1)$, $(f_2, F_2)$의 약한 해이고 $\lambda$가 실수이면, $\lambda u_1 + u_2 \in \mathbf{H}^1_0(\Omega)$는 $(\lambda f_1 + f_2, \lambda F_1 + F_2)$에 대한 등식을 만족하므로 유일성에 의해 그 약한 해이다. 그러므로 사상은 선형이고, (2)의 어림과 푸앵카레–프리드릭스 부등식의 (3)의 노름의 비교에 의해 연속이다.

(ii) $(A', c_0')$의 형식을 $a'$으로 쓰자. 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $a(v, u) = \ell(v) = a'(v, u')$이므로
$$
\begin{aligned}
&a(v, u - u') \\
&\quad = a'(v, u') - a(v, u') \\
&\quad = \langle \mathsf{D}v, \mathsf{M}_{A' - A}\mathsf{D}u' \rangle \\
&\qquad + \langle v, \mathsf{M}_{c_0' - c_0}u' \rangle
\end{aligned}
$$
이다. $v = u - u'$을 넣으면 유계 함수를 곱하는 작용소의 (5)의 (ii)와 (3)에 의해
$$
\begin{aligned}
&c\lVert \mathsf{D}v \rVert^2 \le a(v, v) \\
&\ \le \kappa\lVert \mathsf{D}v \rVert\lVert \mathsf{D}u' \rVert + \kappa_0\lVert v \rVert\lVert u' \rVert \\
&\ \le \Bigl(\kappa\lVert \mathsf{D}u' \rVert + \frac{d\kappa_0}{\pi}\lVert u' \rVert\Bigr)\lVert \mathsf{D}v \rVert
\end{aligned}
$$
이다. $\mathsf{D}v = 0$이면 보일 것이 없고, 아니면 $c\lVert \mathsf{D}v \rVert$로 나눈다.

**(4).** (3)의 (i)에 의해 $S$는 선형이고, $\lVert Sf \rVert \le \frac{d}{\pi}\lVert \mathsf{D}(Sf) \rVert \le \frac{d^2}{c\pi^2}\lVert f \rVert$이다. 약한 해의 등식에 $v = Sf$를 넣으면 $\langle Sf, f \rangle = a(Sf, Sf) \ge c\lVert \mathsf{D}(Sf) \rVert^2$이다. $Sf = 0$이면 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $\langle v, f \rangle = a(v, 0) = 0$이고, 공간 𝐇¹₀(Ω)의 (2)에 의해 $\mathbf{H}^1_0(\Omega)$가 $\mathbf{L}^2(\Omega)$에서 조밀하므로 $f = 0$이다. 곧 $S$는 단사이다.

$A(x)$가 무시할 수 있는 집합 밖에서 대칭이면 유계 함수를 곱하는 작용소의 (2)의 (i)을 성분마다 써서 $\mathsf{M}_{A^T} = \mathsf{M}_A$이고, 그 항목의 (5)의 (i)과 (1)에 의해 $a(v, u) = a(u, v)$이다. 따라서
$$
\begin{aligned}
\langle Sf, g \rangle &= a(Sf, Sg) = a(Sg, Sf) \\
&= \langle Sg, f \rangle = \langle f, Sg \rangle
\end{aligned}
$$
이다.

**(5).** $V \subseteq \Omega$가 열린집합이고 $\psi \in C_c^1(V)$라 하자. $\psi$를 $0$으로 늘인 함수를 $\widetilde{\psi}$라 하면 $\widetilde{\psi} \in C_c^1(\Omega)$이고 $\partial_j\widetilde{\psi}$는 $\partial_j\psi$를 $0$으로 늘인 함수이다([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (5)). [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)과 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (2)의 (i)에 의해
$$
\begin{gathered}
J_\Omega\widetilde{\psi} = \operatorname{ext}_\Omega(J_V\psi), \\
\mathsf{D}_j(J_\Omega\widetilde{\psi}) = \operatorname{ext}_\Omega(\mathsf{D}_j(J_V\psi))
\end{gathered}
$$
이다. $V$에서의 형식을 $a_V$, 제한한 자료의 범함수를 $\ell_V$로 쓰자. 모든 $w \in \mathbf{L}^2(V)$, $z \in \mathbf{L}^2(\Omega)$에서 $\langle \operatorname{ext}_\Omega w, z \rangle = \langle w, \operatorname{res}_Vz \rangle$이고, 제한은 약한 도함수를 잡는 것과([[weak-derivative|약한 도함수]]의 (5)의 (i)) 유계 함수를 곱하는 것과(유계 함수를 곱하는 작용소의 (4)의 (i)) 순서를 바꿀 수 있으므로
$$
\begin{aligned}
a(J_\Omega\widetilde{\psi}, u) &= a_V(J_V\psi, \operatorname{res}_Vu), \\
\ell(J_\Omega\widetilde{\psi}) &= \ell_V(J_V\psi)
\end{aligned}
$$
이다. $E$가 $\Omega$에서 무시할 수 있으면 $E \cap V$는 $V$에서 무시할 수 있으므로 $V$에서도 계수의 조건이 성립한다.

(i) $u$가 방정식을 약한 꼴로 만족하면 두 식의 왼쪽이 같으므로 오른쪽도 같다.

(ii) $\varphi \in C_c^1(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. $K = \emptyset$이면 $\varphi = 0$이므로 보일 것이 없다. $K \ne \emptyset$이라 하자. $K$는 [[compact-space|콤팩트]]이므로 첨수 $i_1, \dots, i_q$가 있어 $K \subseteq V_{i_1} \cup \dots \cup V_{i_q}$이다. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)에 의해 매끄러운 함수 $\chi_1, \dots, \chi_q$와 콤팩트 집합 $C_s \subseteq V_{i_s}$가 있어 $\chi_s$는 $C_s$ 밖에서 $0$이고 $K$에서 $\chi_1 + \dots + \chi_q = 1$이다. 그러면 $\varphi = \sum_{s=1}^{q} \chi_s\varphi$이고, $\chi_s\varphi$는 $V_{i_s}$에 포함되는 콤팩트 집합 $C_s \cap K$ 밖에서 $0$이므로 $C_c^1(V_{i_s})$의 원소를 $0$으로 늘인 함수이다. 위의 두 식을 $V = V_{i_s}$에 쓰면 가정에 의해 $a(J_\Omega(\chi_s\varphi), u) = \ell(J_\Omega(\chi_s\varphi))$이다. $s$에 대하여 더하면 $a(J_\Omega\varphi, u) = \ell(J_\Omega\varphi)$이다.
:::

## 예시와 반례

:::example[꺾인 해를 주는 힘]
$\Omega = (0, 1)$이고 $A$가 단위행렬, $c_0 = 0$, $f = 0$이며 $F$가 $(0, \frac{1}{2})$의 지시함수 $\chi$가 주는 원소라 합시다. $w$를 $0 \le x \le \frac{1}{2}$에서 $w(x) = \frac{x}{2}$, $\frac{1}{2} \le x \le 1$에서 $w(x) = \frac{1 - x}{2}$인 함수라 하면 $u = J_\Omega w$가 약한 해입니다.

$w$는 연속이고 두 끝에서 $0$이며 $x = \frac{1}{2}$ 밖에서 도함수가 유계이므로, [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)에 의해 $u \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}u = F - \frac{1}{2}J_\Omega1$입니다. $v \in \mathbf{H}^1_0(\Omega)$이면 공간 𝐇¹₀(Ω)의 (5)에 의해 $\langle \mathsf{D}v, J_\Omega1 \rangle = 0$이므로 $\langle \mathsf{D}v, \mathsf{D}u \rangle = \langle \mathsf{D}v, F \rangle$입니다. $w$는 가운데에서 미분할 수 없고, $F$의 약한 도함수도 없습니다(이미 아는 함수의 약한 도함수의 (4)의 (ii)).
:::

:::example[보이지 않는 계수]
$n = 2$이고 $k$가 실수라 합시다. 성분이 상수인 행렬
$$
A = \begin{pmatrix} 1 & k \\ -k & 1 \end{pmatrix}
$$
는 $\langle A\xi, \xi \rangle = \lVert \xi \rVert^2$, $\lVert A\xi \rVert = \sqrt{1 + k^2}\,\lVert \xi \rVert$이므로 $c = 1$, $C = \sqrt{1 + k^2}$으로 계수의 조건을 만족합니다. $k \ne 0$이면 대칭이 아닙니다. $\varphi \in C_c^\infty(\Omega)$이고 $v = J_\Omega\varphi$이면
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{M}_A\mathsf{D}u \rangle - \langle \mathsf{D}v, \mathsf{D}u \rangle \\
&\ = k\bigl(\langle \mathsf{D}_1v, \mathsf{D}_2u \rangle - \langle \mathsf{D}_2v, \mathsf{D}_1u \rangle\bigr)
\end{aligned}
$$
입니다. $\partial_1\varphi$, $\partial_2\varphi$도 시험함수이므로 괄호 안은 $-\langle J_\Omega(\partial_2\partial_1\varphi), u \rangle + \langle J_\Omega(\partial_1\partial_2\varphi), u \rangle = 0$입니다. 그래서 약한 해는 모든 $k$에서 같습니다. 다른 $A$가 같은 방정식을 줄 수 있습니다.
:::

:::counterexample[유계가 아닌 영역]
$\Omega = \mathbb{R}$이고 $f = J_\Omega f_0$, $f_0 \in C_c(\mathbb{R})$가 $0$ 이상이며 적분이 $1$이라 합시다. $-\operatorname{lap} u = f$를 약한 꼴로 만족하는 $u \in \mathbf{H}^1_0(\mathbb{R})$는 없습니다.

있다고 합시다. 자연수 $m$마다 $w_m$을 $|x| \le m$에서 $1$, $|x| \ge 2m$에서 $0$이고 그 사이에서 일차식인 연속함수라 합시다. 이미 아는 함수의 약한 도함수의 (2)의 (i)과 공간 𝐇¹₀(Ω)의 (1)의 (ii)에 의해 $v_m = J_{\mathbb{R}}w_m$은 $\mathbf{H}^1_0(\mathbb{R})$의 원소이고, $\lVert \mathsf{D}v_m \rVert^2 = 2m \cdot m^{-2} = \frac{2}{m}$입니다. $m$이 크면 $\langle v_m, f \rangle = 1$인데 $|\langle \mathsf{D}v_m, \mathsf{D}u \rangle| \le (2/m)^{1/2}\lVert \mathsf{D}u \rVert$는 $0$으로 가므로 모순입니다. (2)의 유계라는 가정은 이런 $\Omega$를 막습니다.
:::

:::counterexample[계수가 0 이 되는 경우]
$\Omega$가 공집합이 아닌 유계 열린집합이고 $A = 0$, $c_0 = 0$이라 합시다. 모든 $c > 0$에서 계수의 조건이 깨집니다. 이때 $a(v, u)$는 늘 $0$이므로 $F = 0$일 때 $f = 0$이면 $\mathbf{H}^1_0(\Omega)$의 모든 원소가 등식을 만족하고, $f \ne 0$이면 등식을 만족하는 원소가 없습니다. 존재도 유일성도 잃습니다.
:::

## 확인 질문

:::check[$\Omega = \emptyset$이면 (2)는 무엇을 말하는가?]
$\mathbf{L}^2(\emptyset) = \{0\}$이므로 $\mathbf{H}^1_0(\emptyset) = \{0\}$이고, $f = 0$, $F = 0$, 약한 해는 $u = 0$ 하나입니다. 정리는 참이지만 말하는 것이 없습니다.
:::

:::check[$f$가 연속함수가 주는 원소가 아니어도 약한 해가 있는가?]
있습니다. (2)는 $\mathbf{L}^2(\Omega)$의 모든 $f$에서 성립합니다. $f$가 어떤 함수도 주지 않는 원소여도 됩니다.
:::

:::check[$\mathbf{H}^1(\Omega)$의 원소로 약한 꼴의 방정식만 만족하는 것은 하나뿐인가?]
$\Omega$가 공집합이 아닌 유계 열린집합이면 그렇지 않습니다. $c_0 = 0$, $f = 0$, $F = 0$이면 상수함수가 주는 모든 원소가 방정식을 약한 꼴로 만족합니다. 하나로 정해지는 것은 $\mathbf{H}^1_0(\Omega)$에서 찾을 때입니다.
:::
