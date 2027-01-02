---
title: 슈뢰딩거 방정식과 확률흐름
title_en: The Schrödinger Equation and the Probability Current
aliases: [슈뢰딩거 방정식, 확률흐름, 확률밀도, 정상상태, 퍼텐셜, 연속방정식, Schrödinger equation, probability current, probability density, stationary state, potential, continuity equation]
kind: definition
field: partial-differential-equations
msc: ["35Q41", "81Q05"]
level: grad
summary: 퍼텐셜이 있는 슈뢰딩거 방정식과 그 해, 확률밀도와 확률흐름을 정한다. 물리 상수가 든 방정식을 1/2 만 남는 꼴로 바꾸고, 확률의 보존을 국소적인 등식과 전체 적분으로 증명하며, 정상상태와 두 상태의 겹침과 평면파의 분산 관계를 계산한다.
requires: [partial-differential-equation, linear-change-of-variables-in-pde, complex-valued-integrals-over-open-sets, complex-exponential-function, vector-fields-and-forms, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, interval, interior-and-closure, rapidly-decreasing-functions-on-rn, parameter-integrals-over-open-sets, divergence-theorem-on-balls-in-rn, divergence-theorem-on-smooth-domains, bounded-domain-with-smooth-boundary, dispersion-relation, derivative-of-complex-exponential, fundamental-theorem-of-calculus-second-form]
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[10.4] 절, 식 (10.24)–(10.29), p. 54"
    checked: original
    note: "출처는 벡터 퍼텐셜이 있는 해밀토니언에서 확률밀도와 흐름을 적고, 기댓값의 변화율 공식을 쓰면 연속방정식을 얻는다고 적는다. 미분 계산은 적지 않는다. 이 항목은 벡터 퍼텐셜이 없고 질량과 플랑크 상수를 1 로 둔 경우이다."
  - ref: komech-lectures-on-quantum-mechanics
    loc: "정리 3.18 과 연습문제 3.19–3.21, pp. 32–33; 정의 6.3 과 식 (6.4)–(6.9), p. 50; 6.3 절의 전하 보존, 식 (6.14), p. 51; 7.2 절, 식 (7.6)–(7.9), p. 55"
    checked: original
    note: "출처의 정상상태는 에너지가 유한한 해이고, 이 항목은 제곱적분가능하다는 것을 요구하지 않는다. 연습문제 3.19–3.21 은 슈뢰딩거 방정식의 전하와 흐름, 연속방정식을 구하게 한다. 출처의 정리 3.18 은 해가 멀리서 빨리 줄어든다는 가정에서 전체 전하의 보존을 말한다. 이 항목의 (3)은 적분을 미분해도 되는 조건을 따로 밝힌다. 반례 '전체 확률을 말할 수 없는 해'의 평면파는 출처가 7.2 절에서 전자의 흐름으로 읽는 해와 같은 대상이다. 증명은 이 사이트에서 썼다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "1장 9항 Stationary states (pp. 15–16), 10항 The nonrelativistic probability current density (pp. 16–18); 2장, 식 (18)과 (19) (p. 27)"
    checked: original
    note: "정상상태에서 확률이 시각에 따라 변하지 않는다는 것을 적고, 부피 하나에 있을 확률을 미분해 발산정리로 흐름을 얻은 뒤 연속방정식을 적는다. 실수값 함수의 상수배이면 흐름이 0 이라는 것도 있다. 예시 '되돌아오는 파가 섞인 흐름'은 출처가 p. 27 에서 들어오는 파와 되돌아오는 파의 흐름의 비로 반사율을 정하는 것과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. $x \in \mathbb{R}^n$은 **자리**, 마지막 좌표 $t$는 **시각**이다. $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $\langle \cdot, \cdot \rangle$는 [[standard-inner-product|표준내적]], $\lVert \cdot \rVert$는 그 [[norm-in-inner-product-space|노름]]이다. 복소수값 함수의 편도함수와 적분은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 것이다. $G$가 $\mathbb{R}^{n+1}$의 [[open-set-in-metric-space|열린집합]]이고 $u : G \to \mathbb{C}$일 때, 마지막 변수에 대한 편도함수를 $\partial_tu$로 쓰고
$$
\begin{aligned}
\operatorname{grad} u &= (\partial_1u, \dots, \partial_nu), \\
\operatorname{lap} u &= \sum_{j=1}^{n}\partial_j\partial_ju
\end{aligned}
$$
로 쓴다. $\operatorname{grad} u$는 $\mathbb{C}^n$의 값을 갖고, $z \in \mathbb{C}^n$에 대하여 $\lVert z \rVert^2 = \sum_{j=1}^{n}|z_j|^2$이다.

**슈뢰딩거 방정식.** $V : G \to \mathbb{C}$가 함수라 하자. $u : G \to \mathbb{C}$가 $G$에서
$$
i\partial_tu = -\frac12\operatorname{lap} u + Vu
$$
의 **해**라는 것은 정확히, $u$가 연속이고 $1 \le j, k \le n$인 모든 $j$, $k$에서 $\partial_ju$, $\partial_k\partial_ju$와 $\partial_tu$가 $G$에서 있고 연속이며 이 등식이 $G$의 모든 점에서 성립할 때이다. 이 방정식을 **슈뢰딩거 방정식**(Schrödinger equation), $V$를 **퍼텐셜**(potential)이라 한다. 이 강의에서 $V$는 따로 말하지 않으면 실수값이고, $V = 0$일 때 **자유 슈뢰딩거 방정식**이라 한다. $V$가 $x$만의 함수 $V : \Omega \to \mathbb{C}$로 주어지면 $(x, t)$에서의 값을 $V(x)$로 본다.

**끝 시각이 있을 때.** $\Omega \subseteq \mathbb{R}^n$이 열린집합, $I$가 점을 둘 이상 갖는 [[interval|구간]], $I^\circ$가 $I$에서 끝점을 뺀 열린구간일 때, $u : \Omega \times I \to \mathbb{C}$가 $\Omega \times I$에서 해라는 것은 $u$가 $\Omega \times I$에서 연속이고 $\Omega \times I^\circ$에서 위의 뜻으로 해라는 것이다.

**확률밀도와 확률흐름.** $u$가 $\partial_ju$를 연속으로 가질 때 $|u|^2$을 $u$의 **확률밀도**(probability density)라 하고
$$
\begin{aligned}
\mathfrak{j}_u &= \operatorname{Im}(\overline{u}\operatorname{grad} u) \\
&= \bigl(\operatorname{Im}(\overline{u}\,\partial_1u), \dots, \operatorname{Im}(\overline{u}\,\partial_nu)\bigr)
\end{aligned}
$$
를 $u$의 **확률흐름**(probability current)이라 한다. $\mathfrak{j}_u$는 $\mathbb{R}^n$의 값을 갖는다. $n = 1$이면 실수로 본다.

**정상상태.** $\Omega \subseteq \mathbb{R}^n$이 열린집합이고 $V : \Omega \to \mathbb{C}$라 하자. $E \in \mathbb{R}$이고, $0$이 아닌 두 번 연속미분가능한 $\varphi : \Omega \to \mathbb{C}$가 $\Omega$에서
$$
-\frac12\operatorname{lap}\varphi + V\varphi = E\varphi
$$
를 만족할 때 $e^{-iEt}\varphi(x)$를 에너지가 $E$인 **정상상태**(stationary state)라 한다. $\varphi$가 제곱적분가능하다고는 가정하지 않는다.

다음이 성립한다.

1. (**물리 상수가 있는 꼴**) $\hbar, m, \ell > 0$이고 $W : \mathbb{R}^{n+1} \to \mathbb{C}$라 하자. $\mathbb{R}^{n+1}$의 복소수값 함수 $\psi$에 대하여
   $$
   u(x, t) = \psi\Bigl(\ell x, \frac{m\ell^2}{\hbar}t\Bigr)
   $$
   로 두면, $\psi$가 같은 미분 조건에서
   $$
   i\hbar\,\partial_t\psi = -\frac{\hbar^2}{2m}\operatorname{lap}\psi + W\psi
   $$
   를 $\mathbb{R}^{n+1}$에서 만족하는 것은 정확히 $u$가 퍼텐셜이
   $$
   V(x, t) = \frac{m\ell^2}{\hbar^2}\,W\Bigl(\ell x, \frac{m\ell^2}{\hbar}t\Bigr)
   $$
   인 슈뢰딩거 방정식의 해일 때이다.
2. (**연속방정식**) $u$가 $G$에서 퍼텐셜이 $V$인 슈뢰딩거 방정식의 해이면 $G$에서
   $$
   \partial_t|u|^2 + \operatorname{div}\mathfrak{j}_u = 2(\operatorname{Im} V)\,|u|^2
   $$
   이다. $\operatorname{div}$는 $x$에 대한 [[vector-fields-and-forms|발산]]이다. $V$가 실수값이면 오른쪽은 $0$이다.
3. (**확률의 보존과 유일성**) $V$가 실수값이고 $u$가 $\Omega \times I$에서 해라 하자. 다음 가운데 하나가 성립하면 $\int_\Omega |u(x, t)|^2\,dx$는 유한하고 $t \in I$에 따라 변하지 않는다.
   - (i) $\Omega = \mathbb{R}^n$이고, $I$에 포함되는 모든 닫힌 유계 구간 $J$에 대하여 실수 $C$가 있어 모든 $x \in \mathbb{R}^n$에서 $t \in J$이면 $|u(x, t)| \le C(1 + \lVert x \rVert)^{-n}$이고, $t \in J \cap I^\circ$이면 $\lVert \operatorname{grad} u(x, t) \rVert \le C(1 + \lVert x \rVert)^{-n}$이다.
   - (ii) $\Omega$는 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고, $u$는 $\overline{\Omega} \times I$의 연속함수로, $\partial_1u, \dots, \partial_nu, \partial_tu$는 $\overline{\Omega} \times I^\circ$의 연속함수로 늘어나며, $x \in \partial\Omega$이면 $u(x, t) = 0$이다.

   따라서 $V$가 같고 처음 시각의 값이 같은 두 해의 차가 (i)이나 (ii)를 만족하면 두 해는 같다.
4. (**정상상태와 겹침**) $V : \Omega \to \mathbb{C}$가 $x$만의 함수라 하자.
   - (i) $E \in \mathbb{R}$이고 $\varphi : \Omega \to \mathbb{C}$가 두 번 연속미분가능할 때, $e^{-iEt}\varphi(x)$가 $\Omega \times \mathbb{R}$에서 해인 것은 정확히 $-\frac12\operatorname{lap}\varphi + V\varphi = E\varphi$일 때이다. 이때 확률밀도와 확률흐름은 $t$에 따라 변하지 않는다.
   - (ii) $e^{-iE_1t}\varphi_1$, $e^{-iE_2t}\varphi_2$가 (i)의 해이고 $c_1, c_2 \in \mathbb{C}$이면, 앞의 것에 $c_1$을, 뒤의 것에 $c_2$를 곱해 더한 $u$도 해이고
     $$
     \begin{aligned}
     &|u|^2 = |c_1\varphi_1|^2 + |c_2\varphi_2|^2 \\
     &\ + 2\operatorname{Re}\bigl(c_1\overline{c_2}\,\varphi_1\overline{\varphi_2} \\
     &\qquad \cdot e^{-i(E_1 - E_2)t}\bigr)
     \end{aligned}
     $$
     이다.
5. (**평면파와 분산 관계**) $\xi \in \mathbb{R}^n$, $\omega \in \mathbb{R}$일 때 $e^{2\pi i\langle x, \xi \rangle - i\omega t}$이 $V = 0$인 방정식의 해인 것은 정확히 $\omega = 2\pi^2\lVert \xi \rVert^2$일 때이다. 이 함수의 확률밀도는 $1$이고 확률흐름은 $2\pi\xi$이다. $\omega(\xi) = 2\pi^2\lVert \xi \rVert^2$으로 쓰고 [[dispersion-relation|분산 관계와 위상속도와 군속도]]에서와 같은 식으로 계산하면
   $$
   \begin{gathered}
   \frac{\omega(\xi)}{2\pi\lVert \xi \rVert} = \pi\lVert \xi \rVert \quad (\xi \ne 0), \\
   \frac{1}{2\pi}\operatorname{grad}\omega(\xi) = 2\pi\xi
   \end{gathered}
   $$
   이다. 앞의 것이 위상속도, 뒤의 것이 군속도이다.
:::

:::english
Let $n$ be a natural number and write points of $\mathbb{R}^{n+1}$ as $(x, t)$, where $x \in \mathbb{R}^n$ is the **position** and the last coordinate $t$ is the **time**. Both $\mathbb{R}^n$ and $\mathbb{R}^{n+1}$ carry the Euclidean metric, $\langle \cdot, \cdot \rangle$ is the standard inner product and $\lVert \cdot \rVert$ its norm. Partial derivatives and integrals of complex-valued functions are those of their entry. If $G \subseteq \mathbb{R}^{n+1}$ is open and $u : G \to \mathbb{C}$, we write $\partial_tu$ for the partial derivative in the last variable, $\operatorname{grad} u = (\partial_1u, \dots, \partial_nu)$ and $\operatorname{lap} u = \sum_{j=1}^{n}\partial_j\partial_ju$. The values of $\operatorname{grad} u$ lie in $\mathbb{C}^n$, and $\lVert z \rVert^2 = \sum_{j=1}^{n}|z_j|^2$ for $z \in \mathbb{C}^n$.

**The Schrödinger equation.** Let $V : G \to \mathbb{C}$ be a function. A function $u : G \to \mathbb{C}$ is a **solution** on $G$ of
$$
i\partial_tu = -\frac12\operatorname{lap} u + Vu
$$
exactly when $u$ is continuous, the derivatives $\partial_ju$, $\partial_k\partial_ju$ for $1 \le j, k \le n$ and $\partial_tu$ exist and are continuous on $G$, and the equation holds at every point of $G$. This equation is called the **Schrödinger equation** and $V$ the **potential**. In this course $V$ is real-valued unless stated otherwise, and for $V = 0$ we speak of the **free Schrödinger equation**. If $V$ is given as a function $V : \Omega \to \mathbb{C}$ of $x$ only, its value at $(x, t)$ is taken to be $V(x)$.

**Intervals with end times.** If $\Omega \subseteq \mathbb{R}^n$ is open, $I$ is an interval with at least two points and $I^\circ$ is the open interval obtained by removing its end points, then $u : \Omega \times I \to \mathbb{C}$ is a solution on $\Omega \times I$ if $u$ is continuous on $\Omega \times I$ and a solution in the above sense on $\Omega \times I^\circ$.

**Probability density and probability current.** If $u$ has continuous derivatives $\partial_ju$, we call $|u|^2$ the **probability density** of $u$ and
$$
\begin{aligned}
\mathfrak{j}_u &= \operatorname{Im}(\overline{u}\operatorname{grad} u) \\
&= \bigl(\operatorname{Im}(\overline{u}\,\partial_1u), \dots, \operatorname{Im}(\overline{u}\,\partial_nu)\bigr)
\end{aligned}
$$
the **probability current** of $u$. The values of $\mathfrak{j}_u$ lie in $\mathbb{R}^n$. For $n = 1$ they are regarded as real numbers.

**Stationary states.** Let $\Omega \subseteq \mathbb{R}^n$ be open and $V : \Omega \to \mathbb{C}$. If $E \in \mathbb{R}$ and a nonzero twice continuously differentiable $\varphi : \Omega \to \mathbb{C}$ satisfies $-\frac12\operatorname{lap}\varphi + V\varphi = E\varphi$ on $\Omega$, then $e^{-iEt}\varphi(x)$ is called a **stationary state** of energy $E$. It is not assumed that $\varphi$ is square integrable.

The following hold.

1. (The form with physical constants) Let $\hbar, m, \ell > 0$ and $W : \mathbb{R}^{n+1} \to \mathbb{C}$. For a complex-valued function $\psi$ on $\mathbb{R}^{n+1}$ put $u(x, t) = \psi\bigl(\ell x, \frac{m\ell^2}{\hbar}t\bigr)$. Then $\psi$ satisfies, with the same differentiability conditions,
   $$
   i\hbar\,\partial_t\psi = -\frac{\hbar^2}{2m}\operatorname{lap}\psi + W\psi
   $$
   on $\mathbb{R}^{n+1}$ exactly when $u$ is a solution of the Schrödinger equation with potential $V(x, t) = \frac{m\ell^2}{\hbar^2}\,W\bigl(\ell x, \frac{m\ell^2}{\hbar}t\bigr)$.
2. (The continuity equation) If $u$ is a solution on $G$ of the Schrödinger equation with potential $V$, then on $G$
   $$
   \partial_t|u|^2 + \operatorname{div}\mathfrak{j}_u = 2(\operatorname{Im} V)\,|u|^2 .
   $$
   Here $\operatorname{div}$ is the divergence in $x$. If $V$ is real-valued the right-hand side is $0$.
3. (Conservation of probability, and uniqueness) Let $V$ be real-valued and let $u$ be a solution on $\Omega \times I$. If one of the following holds, then $\int_\Omega |u(x, t)|^2\,dx$ is finite and does not depend on $t \in I$.
   - (i) $\Omega = \mathbb{R}^n$, and for every closed bounded interval $J$ contained in $I$ there is a real number $C$ such that for all $x \in \mathbb{R}^n$ we have $|u(x, t)| \le C(1 + \lVert x \rVert)^{-n}$ if $t \in J$ and $\lVert \operatorname{grad} u(x, t) \rVert \le C(1 + \lVert x \rVert)^{-n}$ if $t \in J \cap I^\circ$.
   - (ii) $\Omega$ is a bounded open set with smooth boundary, $u$ extends to a continuous function on $\overline{\Omega} \times I$, the functions $\partial_1u, \dots, \partial_nu, \partial_tu$ extend to continuous functions on $\overline{\Omega} \times I^\circ$, and $u(x, t) = 0$ for $x \in \partial\Omega$.

   Hence, if two solutions with the same $V$ and the same values at the initial time have a difference satisfying (i) or (ii), they are equal.
4. (Stationary states and superposition) Let $V : \Omega \to \mathbb{C}$ be a function of $x$ only.
   - (i) For $E \in \mathbb{R}$ and a twice continuously differentiable $\varphi : \Omega \to \mathbb{C}$, the function $e^{-iEt}\varphi(x)$ is a solution on $\Omega \times \mathbb{R}$ exactly when $-\frac12\operatorname{lap}\varphi + V\varphi = E\varphi$. In that case its probability density and probability current do not depend on $t$.
   - (ii) If $e^{-iE_1t}\varphi_1$ and $e^{-iE_2t}\varphi_2$ are solutions as in (i) and $c_1, c_2 \in \mathbb{C}$, then $u = c_1e^{-iE_1t}\varphi_1 + c_2e^{-iE_2t}\varphi_2$ is a solution and
     $$
     \begin{aligned}
     &|u|^2 = |c_1\varphi_1|^2 + |c_2\varphi_2|^2 \\
     &\ + 2\operatorname{Re}\bigl(c_1\overline{c_2}\,\varphi_1\overline{\varphi_2} \\
     &\qquad \cdot e^{-i(E_1 - E_2)t}\bigr) .
     \end{aligned}
     $$
5. (Plane waves and the dispersion relation) For $\xi \in \mathbb{R}^n$ and $\omega \in \mathbb{R}$, the function $e^{2\pi i\langle x, \xi \rangle - i\omega t}$ is a solution of the equation with $V = 0$ exactly when $\omega = 2\pi^2\lVert \xi \rVert^2$. Its probability density is $1$ and its probability current is $2\pi\xi$. Computing the phase velocity $\omega(\xi)/(2\pi\lVert \xi \rVert)$ and the group velocity $\frac{1}{2\pi}\operatorname{grad}\omega(\xi)$ of $\omega(\xi) = 2\pi^2\lVert \xi \rVert^2$ by the formulas of the entry on dispersion relations gives $\pi\lVert \xi \rVert$ (for $\xi \ne 0$) and $2\pi\xi$, respectively.
:::

## 직관

질량이 $1$인 고전 입자의 에너지는 운동에너지 $\frac12\lVert p \rVert^2$과 퍼텐셜에너지 $V(x)$의 합입니다. 운동량이 $p$이고 에너지가 $E$인 입자에 평면파 $e^{i\langle p, x \rangle - iEt}$를 짝지으면, $-i\partial_j$를 적용할 때 $p_j$가, $i\partial_t$를 적용할 때 $E$가 앞으로 나옵니다. 에너지의 식 $E = \frac12\lVert p \rVert^2 + V$에서 수를 이 연산으로 바꾸어 적은 것이 슈뢰딩거 방정식입니다. 이것은 방정식을 떠올리는 길이고 증명이 아닙니다.

열방정식과는 $i$ 하나가 다릅니다. 열방정식에서는 봉우리가 깎여 사라지지만, 여기서는 $i$가 변화의 방향을 복소평면에서 직각으로 돌려놓아 크기 대신 위상이 바뀝니다. 그래서 $\int|u|^2$이 줄지 않습니다. 값 $u(x, t)$ 자체는 재는 양이 아니고, $\int|u|^2 = 1$로 맞추었을 때 $\int_B|u|^2$이 집합 $B$에서 입자를 발견할 확률이라고 읽습니다.

확률흐름은 위상이 자리에 따라 얼마나 빨리 도는지를 나타냅니다. $u = \rho e^{i\theta}$이고 $\rho$, $\theta$가 실수값이면 $\mathfrak{j}_u = \rho^2\operatorname{grad}\theta$입니다. 곧 밀도에 속도 $\operatorname{grad}\theta$를 곱한 것입니다. 실수값인 $u$는 순간적으로 아무 데로도 흐르지 않습니다.

분산 관계 $\omega = 2\pi^2\lVert \xi \rVert^2$에서는 빨리 진동하는 평면파일수록 빨리 갑니다. 파동방정식은 모든 진동수가 같은 속도로 갔지만, 여기서는 여러 진동수가 섞인 파가 가면서 풀어집니다.

## 증명

:::idea
모두 곱의 미분이다. 보존은 $|u|^2$의 시간 도함수가 어떤 벡터장의 발산이라는 (2)를 공 위에서 적분하고, 공의 경계를 지나는 흐름이 반지름이 커질 때 없어짐을 보이는 것이다.
:::

:::hint
$\overline{u}\operatorname{lap} u$의 허수부를 어떤 벡터장의 발산으로 쓸 수 있는가?
:::

:::proof
**1의 증명.** [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (2)를 실수부와 허수부에 쓰면 미분 조건은 서로 옮겨지고, 점 $(\ell x, \frac{m\ell^2}{\hbar}t)$에서의 $\psi$의 값으로
$$
\begin{aligned}
i\partial_tu &= \frac{m\ell^2}{\hbar^2}\,(i\hbar\,\partial_t\psi), \\
-\frac12\operatorname{lap} u &= \frac{m\ell^2}{\hbar^2}\Bigl(-\frac{\hbar^2}{2m}\operatorname{lap}\psi\Bigr), \\
Vu &= \frac{m\ell^2}{\hbar^2}\,W\psi
\end{aligned}
$$
이다. 이 사상은 $\mathbb{R}^{n+1}$의 전단사이므로 두 방정식은 서로 같은 말이다.

**2의 증명.** 방정식에서 $\partial_tu = \frac{i}{2}\operatorname{lap} u - iVu$이다. $|u|^2 = u\overline{u}$이므로
$$
\begin{aligned}
\partial_t|u|^2 &= 2\operatorname{Re}(\overline{u}\,\partial_tu) \\
&= -\operatorname{Im}(\overline{u}\operatorname{lap} u) \\
&\quad + 2(\operatorname{Im} V)|u|^2
\end{aligned}
$$
이다. 여기서 $\operatorname{Re}(iz) = -\operatorname{Im} z$를 썼다. 한편 $\overline{u}\,\partial_ju$는 $x$에 대하여 연속미분가능하고
$$
\begin{aligned}
\operatorname{div}\mathfrak{j}_u &= \operatorname{Im}\sum_{j=1}^{n}\bigl(|\partial_ju|^2 + \overline{u}\,\partial_j\partial_ju\bigr) \\
&= \operatorname{Im}(\overline{u}\operatorname{lap} u)
\end{aligned}
$$
이다. 둘을 더한다.

**3의 증명.** (i) $B_R$가 중심이 원점이고 반지름이 $R$인 열린 공이라 하고, $s < t$가 $I^\circ$의 두 시각, $C$가 $J = [s, t]$의 상수라 하자. $\overline{B_R} \times [s, t]$에서 $\partial_t|u|^2$은 연속이므로 유계이다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (4)에 의해 $\int_{B_R}|u|^2$을 시각으로 미분할 수 있고, 도함수는 (2)와 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (1)에 의해
$$
\begin{aligned}
&-\int_{B_R}\operatorname{div}\mathfrak{j}_u \\
&\ = -n\kappa_nR^{n-1}\,\mathsf{m}\bigl(\langle \mathfrak{j}_u(R\omega, \cdot), \omega \rangle\bigr)
\end{aligned}
$$
이다. 여기서 $\kappa_n$과 구면 평균 $\mathsf{m}$은 그 항목의 것이다. $\lVert \mathfrak{j}_u \rVert \le |u|\,\lVert \operatorname{grad} u \rVert$이므로 이 수의 절댓값은 $n\kappa_nR^{n-1}C^2(1 + R)^{-2n}$ 이하이고, [[fundamental-theorem-of-calculus-second-form|미적분학의 기본정리]]에 의해
$$
\begin{aligned}
&\Bigl|\int_{B_R}|u(x, t)|^2dx - \int_{B_R}|u(x, s)|^2dx\Bigr| \\
&\quad \le (t - s)\,n\kappa_nC^2(1 + R)^{-n-1}
\end{aligned}
$$
이다. $|u|^2 \le C^2(1 + \lVert x \rVert)^{-2n}$이고 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 (1)에 의해 오른쪽은 적분이 유한하므로, $R$을 키우면 두 시각의 적분이 같다. $I$의 끝점까지는, 같은 지배함수로 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)을 쓰면 $\int_{\mathbb{R}^n}|u(x, t)|^2dx$가 $t \in I$에 대하여 연속이므로 나온다.

(ii) $I^\circ$의 시각에서 (2)에 의해 $\operatorname{div}\mathfrak{j}_u = -\partial_t|u|^2$이고, 오른쪽은 $\overline{\Omega}$의 연속함수로 늘어나므로 유계이다. $\mathfrak{j}_u$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이다. [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (1)에 의해
$$
\begin{aligned}
\frac{d}{dt}\int_\Omega|u|^2 &= \int_\Omega\partial_t|u|^2 \\
&= -\int_\Omega\operatorname{div}\mathfrak{j}_u = 0
\end{aligned}
$$
이다. 첫 등식은 $I^\circ$의 닫힌 유계 부분구간에서 $\partial_t|u|^2$이 유계이므로 (i)에서처럼 나온다. 끝점까지는 $|u|^2$이 $\overline{\Omega} \times J$에서 유계이므로 역시 연속성에서 나온다.

두 해의 차 $w$는 $V$가 같은 방정식의 해이고 처음 시각에 $0$이다. $\int_\Omega|w|^2$이 모든 시각에 $0$이고 $|w|^2$은 연속이며 $0$ 이상이므로 $w = 0$이다.

**4의 증명.** (i) $e^{-iEt}$의 도함수는 $-iEe^{-iEt}$이므로([[derivative-of-complex-exponential|복소 지수함수의 도함수]]) $u = e^{-iEt}\varphi$에서 $i\partial_tu = Ee^{-iEt}\varphi$이고 $-\frac12\operatorname{lap} u + Vu = e^{-iEt}(-\frac12\operatorname{lap}\varphi + V\varphi)$이다. $e^{-iEt} \ne 0$으로 나눈다. $|e^{-iEt}| = 1$이므로 $|u|^2 = |\varphi|^2$이고 $\mathfrak{j}_u = \mathfrak{j}_\varphi$이다.

(ii) 방정식이 선형이므로 해이고, $|a + b|^2 = |a|^2 + |b|^2 + 2\operatorname{Re}(a\overline{b})$를 $a = c_1e^{-iE_1t}\varphi_1$, $b = c_2e^{-iE_2t}\varphi_2$에 쓴다.

**5의 증명.** $u = e^{2\pi i\langle x, \xi \rangle - i\omega t}$이면 $\partial_ju = 2\pi i\xi_ju$이므로 $-\frac12\operatorname{lap} u = 2\pi^2\lVert \xi \rVert^2u$이고 $i\partial_tu = \omega u$이다. $u$의 값은 $0$이 아니므로 첫 주장을 얻는다. $\overline{u}\,\partial_ju = 2\pi i\xi_j$의 허수부는 $2\pi\xi_j$이다. $\operatorname{grad}\lVert \xi \rVert^2 = 2\xi$이므로 군속도는 $\frac{1}{2\pi}\cdot 4\pi^2\xi = 2\pi\xi$이다.
:::

## 예시와 반례

:::example[전자에게 알맞은 길이와 시간의 단위]
전자에서는 $m = 9.109 \times 10^{-31}$ kg, $\hbar = 1.0546 \times 10^{-34}$ J·s입니다. 길이의 단위를 $\ell = 5.29 \times 10^{-11}$ m로 잡으면 (1)의 시간의 단위와 에너지의 단위는
$$
\begin{aligned}
\frac{m\ell^2}{\hbar} &\approx 2.42 \times 10^{-17}\ \text{s}, \\
\frac{\hbar^2}{m\ell^2} &\approx 4.36 \times 10^{-18}\ \text{J}
\end{aligned}
$$
입니다. 뒤의 것은 약 $27.2$ eV입니다. 이 강의의 식에서 나온 시각 $1$은 $2.42 \times 10^{-17}$초이고, 에너지 $1$은 $27.2$ eV입니다. 길이의 단위를 열 배로 하면 시간의 단위는 백 배, 에너지의 단위는 백분의 일이 됩니다.
:::

:::example[되돌아오는 파가 섞인 흐름]
$n = 1$이고 $p > 0$, $r \in \mathbb{C}$일 때 $u = (e^{ipx} + re^{-ipx})e^{-ip^2t/2}$은 자유 슈뢰딩거 방정식의 해입니다.
$$
\begin{aligned}
&\overline{u}\,\partial_1u \\
&\ = ip\,(e^{-ipx} + \overline{r}e^{ipx})(e^{ipx} - re^{-ipx}) \\
&\ = ip\,\bigl(1 - |r|^2 + 2i\operatorname{Im}(\overline{r}e^{2ipx})\bigr)
\end{aligned}
$$
이므로 $\mathfrak{j}_u = p(1 - |r|^2)$입니다. 오른쪽으로 가는 파의 흐름 $p$에서 왼쪽으로 가는 파의 흐름 $p|r|^2$을 뺀 것이고, 자리에 따라 변하지 않습니다. 확률밀도는 $1 + |r|^2 + 2\operatorname{Re}(\overline{r}e^{2ipx})$이어서 자리에 따라 출렁입니다.
:::

:::example[상자 안에서 좌우로 오가는 확률]
$\Omega = (0, \pi)$, $V = 0$이고 $\varphi_k(x) = \sqrt{2/\pi}\sin kx$라 합시다. $\varphi_k$는 에너지가 $k^2/2$인 정상상태를 주고 경계에서 $0$입니다. 처음에 $u = 2^{-1/2}(\varphi_1 + \varphi_2)$이면 (4)의 (ii)에서
$$
|u|^2 = \frac{\varphi_1^2 + \varphi_2^2}{2} + \varphi_1\varphi_2\cos\frac{3t}{2}
$$
입니다. 왼쪽 절반에 있을 확률은 $\frac{2}{\pi}\int_0^{\pi/2}\sin x\sin 2x\,dx = \frac{4}{3\pi}$를 써서
$$
\int_0^{\pi/2}|u|^2\,dx = \frac12 + \frac{4}{3\pi}\cos\frac{3t}{2}
$$
입니다. 처음에는 약 $0.924$, 시각 $2\pi/3$에는 약 $0.076$이고, 주기는 $4\pi/3$입니다. 정상상태 하나는 움직이지 않지만 둘을 더하면 에너지의 차가 정하는 빠르기로 오갑니다. 전체 확률은 (3)의 (ii)대로 언제나 $1$입니다.
:::

:::counterexample[허수부가 있는 퍼텐셜은 확률을 없앤다]
$\gamma > 0$이고 $V = -i\gamma$라 합시다. $w$가 자유 슈뢰딩거 방정식의 해이면 $u = e^{-\gamma t}w$는 $i\partial_tu = -\frac12\operatorname{lap} u - i\gamma u$의 해이고 $|u|^2 = e^{-2\gamma t}|w|^2$입니다. $w$의 확률이 보존되면 $u$의 확률은 시간에 따라 줄어듭니다. (3)에서 $V$가 실수값이라는 가정을 뺄 수 없습니다. 흡수되거나 붕괴하는 입자를 간단히 나타낼 때 이런 퍼텐셜을 씁니다.
:::

:::counterexample[전체 확률을 말할 수 없는 해]
평면파는 모든 곳에서 확률밀도가 $1$이므로 $\mathbb{R}^n$ 전체의 적분이 유한하지 않습니다. 방정식의 해이지만 (3)의 (i)의 가정을 만족하지 않고, 그 자체로는 한 입자의 상태를 나타내지 않습니다. 여러 $\xi$의 평면파를 적분으로 겹쳐야 제곱적분가능한 해가 됩니다.
:::

## 확인 질문

:::check[$n = 1$인 해 $u$의 확률흐름이 한 시각에 $x = a$에서 2, $x = b$에서 5이면($a < b$) 구간 $(a, b)$에 있을 확률은 그 순간 늘고 있는가?]
줄고 있습니다. $V$가 실수값이면 (2)에서 $\frac{d}{dt}\int_a^b|u|^2 = \mathfrak{j}_u(a) - \mathfrak{j}_u(b) = -3$입니다. 왼쪽에서 들어오는 것보다 오른쪽으로 나가는 것이 많습니다.
:::

:::check[해 $u$에 절댓값이 1인 상수를 곱하면 확률밀도와 확률흐름은 어떻게 되는가? 정상상태 두 개를 더한 뒤 한쪽에만 그런 상수를 곱하면?]
전체에 곱하면 둘 다 그대로입니다. $|c|^2 = 1$이고 $\overline{cu}\,\partial_j(cu) = |c|^2\,\overline{u}\,\partial_ju$이기 때문입니다. 한쪽에만 곱하면 (4)의 (ii)의 $c_1\overline{c_2}$가 바뀌므로 확률밀도가 달라집니다. 전체의 위상은 보이지 않지만 상대 위상은 보입니다.
:::
