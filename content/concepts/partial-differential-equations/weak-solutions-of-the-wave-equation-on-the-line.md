---
title: 연속함수의 약한 해와 평행사변형 등식
title_en: Continuous Weak Solutions of the Wave Equation on the Line and the Parallelogram Identity
aliases: [1차원 파동방정식의 약한 해, 꺾인 파동, 평행사변형 등식, weak solution of the wave equation, continuous weak solution, parallelogram identity]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35D30"]
level: grad
summary: "변수가 하나인 파동방정식의 연속인 약한 해는 평행사변형 등식을 만족하는 연속함수, 곧 서로 반대로 가는 연속인 두 파동의 합과 같고, 고전적 해의 고른 극한과도 같다. 꺾인 모양으로 당긴 줄의 해가 여기에 들고, 초깃값으로 하나만 정해진다."
requires: [euclidean-metric-on-rn, general-solution-of-the-wave-equation, square-integrable-functions-on-an-open-set, integral-on-an-open-set, uniform-convergence, linear-change-of-variables-in-pde, oriented-integral, dalembert-formula, wave-equation-examples, vibrating-string, mollification-in-l2, smooth-bump-functions, heine-borel-in-rn, classical-and-weak-solutions, fundamental-theorem-of-calculus-second-form]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, D'Alembert Method 절, Over the Real Line 소절, wave_equ.tex:62–133; Over a Finite Interval 소절의 평행사변형의 등식, 326–338; Strong Solution of the Wave equation 절, 601–771"
    checked: original
    note: "출처는 고전적 해의 일반해 F(x − ct) + G(x + ct) 를 얻고, 그것에서 특성선으로 된 평행사변형의 네 꼭짓점의 등식을 얻는다. (1)의 (나)가 이 등식이다. Strong Solution 절은 시험함수에 수반 작용소를 쓴 적분이 0 이라는 것으로 해의 뜻을 넓히는데, 이 항목의 약한 해의 정의와 같은 꼴이다. 이 항목은 F 와 G 가 연속이기만 한 경우를 다루고, (가)가 (나), (다), (라)와 저마다 같은 말이라는 (1)–(3)의 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.3.6절 Running a case, 식 (2.33) (p.134)"
    checked: original
    note: "기타 줄을 뜯을 때처럼 처음 모양이 꺾인 삼각형인 줄을 수치로 푸는 예이다. 예시 '가운데를 당겼다 놓은 줄'의 처음 모양은 이 식에서 꺾이는 점을 가운데에 둔 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이다. $\mathbb{R}^2$의 점을 $(x, t)$로 쓰고 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $\partial_x = \partial_1$, $\partial_t = \partial_2$로 쓴다. 파동방정식 $\partial_t\partial_tu = c^2\,\partial_x\partial_xu$의 해는 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 것, 곧 두 번 연속미분가능하고 모든 점에서 방정식을 만족하는 함수이다. $C_c^\infty(\mathbb{R}^2)$은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이고, $\int_{\mathbb{R}^2}$는 [[integral-on-an-open-set|열린집합 위의 적분]], 고른 수렴은 [[uniform-convergence|고른 수렴]]의 것이다. $\varphi \in C_c^\infty(\mathbb{R}^2)$에 대하여
$$
L\varphi = \partial_t\partial_t\varphi - c^2\,\partial_x\partial_x\varphi
$$
로 쓴다. $\chi(\xi, \eta) = \bigl(\frac{\xi + \eta}{2}, \frac{\xi - \eta}{2c}\bigr)$는 [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (5)의 사상이다.

**연속인 약한 해.** 연속함수 $u : \mathbb{R}^2 \to \mathbb{R}$가 모든 $\varphi \in C_c^\infty(\mathbb{R}^2)$에서 $\int_{\mathbb{R}^2} u\,L\varphi = 0$을 만족할 때, $u$를 파동방정식의 **연속인 약한 해**라 한다.

다음이 성립한다. (1)–(4)에서 $u : \mathbb{R}^2 \to \mathbb{R}$는 연속함수이고, (가)는 "$u$가 연속인 약한 해이다"라는 조건이다.

1. (**평행사변형 등식**) (가)는 다음 (나)와 같은 말이다. (나) 모든 실수 $\xi_1$, $\xi_2$, $\eta_1$, $\eta_2$에서
   $$
   \begin{aligned}
   &u(\chi(\xi_1, \eta_1)) + u(\chi(\xi_2, \eta_2)) \\
   &\quad = u(\chi(\xi_1, \eta_2)) + u(\chi(\xi_2, \eta_1))
   \end{aligned}
   $$
   이다.
2. (**두 파동의 합**) (가)는 다음 (다)와 같은 말이다. (다) 연속함수 $F, H : \mathbb{R} \to \mathbb{R}$가 있어 모든 $(x, t)$에서
   $$
   u(x, t) = F(x + ct) + H(x - ct)
   $$
   이다.
3. (**고전적 해의 극한**) (가)는 다음 (라)와 같은 말이다. (라) 파동방정식의 해의 열 $(u_m)$이 있어, $\mathbb{R}^2$의 모든 콤팩트 부분집합 위에서 $(u_m)$이 $u$로 고르게 수렴한다.
4. (고전적 해와의 일치) $u$가 두 번 연속미분가능하면, (가)는 $u$가 파동방정식의 해라는 것과 같은 말이다.
5. (**꺾인 자료**) $f : \mathbb{R} \to \mathbb{R}$가 연속이고 $g : \mathbb{R} \to \mathbb{R}$가 모든 닫힌구간에서 적분가능하면,
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \frac{f(x + ct) + f(x - ct)}{2} \\
   &\quad + \frac{1}{2c}\int_{x - ct}^{x + ct} g(y)\,dy
   \end{aligned}
   $$
   로 정한 $u$는 연속인 약한 해이고 모든 $x$에서 $u(x, 0) = f(x)$이다. 적분은 [[oriented-integral|방향 있는 적분]]이다. 이 $u$도 $f$, $g$의 [[dalembert-formula|달랑베르 식]]이라 부른다.
6. (**초깃값과 유일성**)
   - (i) $u$가 연속인 약한 해이고 $a < b$이면, $t$에서의 값이 $\int_a^b u(x, t)\,dx$인 함수 $M_{a,b} : \mathbb{R} \to \mathbb{R}$는 연속미분가능하다.
   - (ii) $f, \Gamma : \mathbb{R} \to \mathbb{R}$가 연속이라 하자. 모든 $x$에서 $u(x, 0) = f(x)$이고 $a < b$인 모든 $a$, $b$에서 $M_{a,b}'(0) = \Gamma(b) - \Gamma(a)$인 연속인 약한 해 $u$가 정확히 하나 있고, 그것은
     $$
     \begin{aligned}
     &u(x, t) \\
     &= \frac{f(x + ct) + f(x - ct)}{2} \\
     &\quad + \frac{\Gamma(x + ct) - \Gamma(x - ct)}{2c}
     \end{aligned}
     $$
     이다. (5)의 $u$는 $\Gamma(x) = \int_0^x g$인 경우이다.
7. (급수가 준 함수) [[wave-equation-examples|파동방정식의 예]]의 (3)의 함수 $W$는 연속인 약한 해이지만 파동방정식의 해가 아니다.
:::

:::english
Let $c$ be a positive real number. Points of $\mathbb{R}^2$ are written $(x, t)$, with $\partial_x = \partial_1$ and $\partial_t = \partial_2$. A solution of the wave equation $\partial_t\partial_tu = c^2\,\partial_x\partial_xu$ is a twice continuously differentiable function satisfying the equation at every point. For $\varphi \in C_c^\infty(\mathbb{R}^2)$ put
$$
L\varphi = \partial_t\partial_t\varphi - c^2\,\partial_x\partial_x\varphi,
$$
and let $\chi(\xi, \eta) = \bigl(\frac{\xi + \eta}{2}, \frac{\xi - \eta}{2c}\bigr)$.

**Continuous weak solutions.** A continuous $u : \mathbb{R}^2 \to \mathbb{R}$ with $\int_{\mathbb{R}^2} u\,L\varphi = 0$ for every $\varphi \in C_c^\infty(\mathbb{R}^2)$ is called a **continuous weak solution** of the wave equation.

In (1)–(4), $u : \mathbb{R}^2 \to \mathbb{R}$ is continuous and (A) is the condition "$u$ is a continuous weak solution".

1. (**Parallelogram identity**) (A) is equivalent to (B): for all real $\xi_1$, $\xi_2$, $\eta_1$, $\eta_2$,
   $$
   \begin{aligned}
   &u(\chi(\xi_1, \eta_1)) + u(\chi(\xi_2, \eta_2)) \\
   &\quad = u(\chi(\xi_1, \eta_2)) + u(\chi(\xi_2, \eta_1)).
   \end{aligned}
   $$
2. (**Sum of two waves**) (A) is equivalent to (C): there are continuous $F, H : \mathbb{R} \to \mathbb{R}$ with
   $$
   u(x, t) = F(x + ct) + H(x - ct)
   $$
   for all $(x, t)$.
3. (**Limits of classical solutions**) (A) is equivalent to (D): there is a sequence $(u_m)$ of solutions of the wave equation that converges to $u$ uniformly on every compact subset of $\mathbb{R}^2$.
4. (Agreement with classical solutions) If $u$ is twice continuously differentiable, (A) is equivalent to $u$ being a solution of the wave equation.
5. (**Data with corners**) If $f : \mathbb{R} \to \mathbb{R}$ is continuous and $g : \mathbb{R} \to \mathbb{R}$ is integrable on every closed interval, then
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \frac{f(x + ct) + f(x - ct)}{2} \\
   &\quad + \frac{1}{2c}\int_{x - ct}^{x + ct} g(y)\,dy
   \end{aligned}
   $$
   is a continuous weak solution with $u(x, 0) = f(x)$ for every $x$. The integral is oriented. We again call $u$ the d'Alembert formula of $f$ and $g$.
6. (**Initial values and uniqueness**)
   - (i) If $u$ is a continuous weak solution and $a < b$, the function $M_{a,b} : \mathbb{R} \to \mathbb{R}$ with value $\int_a^b u(x, t)\,dx$ at $t$ is continuously differentiable.
   - (ii) Let $f, \Gamma : \mathbb{R} \to \mathbb{R}$ be continuous. There is exactly one continuous weak solution $u$ with $u(x, 0) = f(x)$ for every $x$ and $M_{a,b}'(0) = \Gamma(b) - \Gamma(a)$ for all $a < b$, namely
     $$
     \begin{aligned}
     &u(x, t) \\
     &= \frac{f(x + ct) + f(x - ct)}{2} \\
     &\quad + \frac{\Gamma(x + ct) - \Gamma(x - ct)}{2c}.
     \end{aligned}
     $$
     The $u$ of (5) is the case $\Gamma(x) = \int_0^x g$.
7. (The function given by a series) The function $W$ of (3) of the examples of the wave equation is a continuous weak solution but not a solution of the wave equation.
:::

## 직관

기타 줄을 손가락으로 당겼다 놓으면 처음 모양은 꺾인선입니다. 꺾인 점에서는 이계도함수가 없으므로 파동방정식을 그 점에서 쓸 수조차 없습니다. 그런데 달랑베르 식은 도함수를 쓰지 않는 식이어서, 꺾인 모양을 넣어도 값이 나옵니다. 이 값을 해라고 불러도 되는지가 문제입니다.

미분을 쓰지 않고 파동방정식을 말하는 방법은 여럿 있습니다. 하나는 미분을 시험함수로 넘기는 것이고, 하나는 네 점의 값만 견주는 평행사변형 등식입니다. 진짜 해로 얼마든지 가깝게 어림할 수 있다는 조건도 있습니다. 이 정리는 연속함수에서는 이 셋이 모두 "왼쪽으로 가는 모양과 오른쪽으로 가는 모양의 합"이라는 한 가지를 말한다고 합니다.

처음 속도는 조심해야 합니다. 꺾인 해에서는 한 점의 속도가 없을 수 있습니다. 대신 구간 $[a, b]$ 위에서 줄의 높이를 모두 더한 양은 언제나 시각으로 미분할 수 있습니다. 그래서 처음 속도를 점마다가 아니라 구간마다의 합으로 줍니다.

## 증명

:::idea
매끄럽게 하는 핵의 이계 편도함수를 시험함수로 쓰면 $u$를 매끄럽게 한 함수가 고전적 해가 됩니다. 고전적 해의 평행사변형 등식은 네 점의 값만 쓰므로 극한으로 옮겨 가고, 그 등식에서 한 꼭짓점을 고정하면 $F$와 $H$가 나옵니다. 거꾸로 $F$와 $H$를 매끄럽게 하면 고전적 해로 $u$를 어림합니다.
:::

:::hint
(나)에서 $\xi_2 = \eta_2 = 0$으로 두십시오. $u(\chi(\xi, \eta))$가 $\xi$만의 함수와 $\eta$만의 함수의 합이 됩니다.
:::

:::hint
$\varphi(q) = \varrho_\varepsilon(p - q)$로 두면 $L\varphi(q)$는 $L\varrho_\varepsilon$의 $p - q$에서의 값입니다. 두 번 미분하므로 부호가 바뀌지 않습니다.
:::

:::proof
$\varrho_\varepsilon$과 $u^{[\varepsilon]}$은 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 것이다. $\mathbb{R}^2$과 $\mathbb{R}$에서는 모든 점에서 $u^{[\varepsilon]}$이 정해진다.

**1, 2, 3의 증명.** (가)에서 (라), (라)에서 (나), (나)에서 (다), (다)에서 (라), (라)에서 (가)를 차례로 끌어낸다.

*(가)에서 (라).* $m$이 자연수일 때 $\varepsilon = \frac{1}{m}$이라 하고 $u_m = u^{[1/m]}$으로 둔다. 매끄럽게 하기의 (4)에 의해 $u_m$은 매끄럽고, 그 (i)에 의해 모든 콤팩트 집합 위에서 $u$로 고르게 수렴한다. $u_m$이 해임을 보인다. $p \in \mathbb{R}^2$이라 하고 $R = \lVert p \rVert + 1$로 두자. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2)에 의해 $C(0, R + 1)$에서 $1$인 $\beta \in C_c^\infty(\mathbb{R}^2)$이 있다. $q \in B(0, R)$이면 $\varrho_\varepsilon(q - \cdot)$은 $C(q, 1)$ 밖에서 $0$이고 $C(q, 1) \subseteq C(0, R + 1)$이므로, $u_m(q)$는 $J_{\mathbb{R}^2}(\beta u)$를 매끄럽게 한 함수의 $q$에서의 값과 같다. 매끄럽게 하기의 (1)의 편도함수의 식을 이 원소에 쓰면 $p \in B(0, R)$에서
$$
\begin{aligned}
&\partial_t\partial_tu_m(p) - c^2\,\partial_x\partial_xu_m(p) \\
&\quad = \int_{\mathbb{R}^2} u(q)\,(L\varrho_\varepsilon)(p - q)\,dq
\end{aligned}
$$
이다. 적분 안에서 $\beta$를 뺀 것은 $(L\varrho_\varepsilon)(p - \cdot)$도 $C(p, 1)$ 밖에서 $0$이기 때문이다. $\varphi(q) = \varrho_\varepsilon(p - q)$로 둔 $\varphi$는 $C_c^\infty(\mathbb{R}^2)$의 원소이고 $L\varphi(q) = (L\varrho_\varepsilon)(p - q)$이므로, (가)에 의해 오른쪽은 $0$이다.

*(라)에서 (나).* 일반해의 (5)를 $G = \mathbb{R}^2$에서 쓰면 모든 $u_m$이 (나)의 등식을 만족한다. 네 점으로 된 집합은 콤팩트이므로 네 점에서 $u_m$의 값은 $u$의 값으로 수렴하고, 극한에서 등식이 남는다.

*(나)에서 (다).* $v(\xi, \eta) = u(\chi(\xi, \eta))$로 둔다. $\chi$가 연속이므로 $v$는 연속이다. (나)에 $\xi_1 = \xi$, $\eta_1 = \eta$, $\xi_2 = \eta_2 = 0$을 넣으면
$$
v(\xi, \eta) + v(0, 0) = v(\xi, 0) + v(0, \eta)
$$
이다. $F(\xi) = v(\xi, 0) - v(0, 0)$, $H(\eta) = v(0, \eta)$로 두면 둘 다 연속이고 $v(\xi, \eta) = F(\xi) + H(\eta)$이다. $\chi(x + ct, x - ct) = (x, t)$이므로 $u(x, t) = F(x + ct) + H(x - ct)$이다.

*(다)에서 (라).* $n = 1$에서 $F_m = F^{[1/m]}$, $H_m = H^{[1/m]}$으로 둔다. 매끄럽게 하기의 (4)에 의해 이들은 매끄럽고, 모든 $R > 0$에서 $[-R, R]$ 위에서 각각 $F$와 $H$로 고르게 수렴한다. $u_m(x, t) = F_m(x + ct) + H_m(x - ct)$는 일반해의 (1)에 의해 파동방정식의 해이다. $K \subseteq \mathbb{R}^2$이 콤팩트이면 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]에 의해 $K \subseteq C(0, r)$인 $r > 0$이 있고, $K$의 점에서 $|x \pm ct| \le (1 + c)r$이다. $R = (1 + c)r$로 두면 $K$ 위에서
$$
\begin{aligned}
&|u_m - u| \\
&\quad \le \sup_{[-R, R]}|F_m - F| \\
&\qquad + \sup_{[-R, R]}|H_m - H|
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다.

*(라)에서 (가).* $\varphi \in C_c^\infty(\mathbb{R}^2)$이 콤팩트 집합 $K$ 밖에서 $0$이라 하자. 하이네–보렐 정리에 의해 $K \subseteq B(0, r)$인 $r > 0$이 있고, $C(0, r)$에서 $1$인 $\psi \in C_c^\infty(\mathbb{R}^2)$을 범프 함수의 (2)로 잡는다. $u_m$은 두 번 연속미분가능하므로
$$
\begin{aligned}
G_m = \bigl(&-c^2(u_m\,\partial_x\varphi - \varphi\,\partial_xu_m), \\
&u_m\,\partial_t\varphi - \varphi\,\partial_tu_m\bigr)
\end{aligned}
$$
은 연속미분가능한 사상 $\mathbb{R}^2 \to \mathbb{R}^2$이고, $u_m$이 해이므로
$$
\begin{aligned}
\operatorname{div} G_m &= u_m\,L\varphi - \varphi\,L u_m \\
&= u_m\,L\varphi
\end{aligned}
$$
이다($Lu_m$은 $L\varphi$와 같은 식으로 쓴 것이다). [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)를 $\psi$와 $G_m$에 쓰자. $G_m$과 $\operatorname{div} G_m$은 열린집합 $\mathbb{R}^2 - K$에서 $0$이고 $K \subseteq B(0, r)$에서는 $\psi = 1$, $\operatorname{grad}\psi = 0$이므로
$$
\begin{aligned}
&\int_{\mathbb{R}^2} u_m\,L\varphi = \int_{\mathbb{R}^2} \psi\operatorname{div} G_m \\
&\quad = -\int_{\mathbb{R}^2} \langle \operatorname{grad}\psi, G_m \rangle = 0
\end{aligned}
$$
이다. $L\varphi$는 $K$ 밖에서 $0$이므로
$$
\begin{aligned}
&\Bigl|\int_{\mathbb{R}^2} u\,L\varphi\Bigr| \\
&\quad = \Bigl|\int_{\mathbb{R}^2} (u - u_m)\,L\varphi\Bigr| \\
&\quad \le \sup_K|u - u_m|\int_{\mathbb{R}^2} |L\varphi|
\end{aligned}
$$
이고, $m$이 커지면 오른쪽이 $0$으로 수렴한다. 따라서 (가)이다.

**4의 증명.** $u$가 해이면 모든 $m$에서 $u_m = u$로 두어 (라)가 성립하므로 (가)이다. 거꾸로 $u$가 두 번 연속미분가능하고 (가)를 만족한다고 하자. 위의 (가)에서 (라)를 끌어낸 증명에 의해 $u^{[1/m]}$은 해이다. 매끄럽게 하기의 (4)의 (ii)에 의해 $\partial_t\partial_t(u^{[1/m]})$과 $\partial_x\partial_x(u^{[1/m]})$은 모든 점에서 각각 $\partial_t\partial_tu$와 $\partial_x\partial_xu$로 수렴한다. 따라서 $\partial_t\partial_tu = c^2\,\partial_x\partial_xu$이다.

**5의 증명.** $\Gamma(x) = \int_0^x g$로 두면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]에 의해 $\Gamma$는 연속이고 $\int_{x - ct}^{x + ct} g = \Gamma(x + ct) - \Gamma(x - ct)$이다. 따라서 $u$는
$$
\begin{aligned}
F &= \frac{1}{2}f + \frac{1}{2c}\Gamma, \\
H &= \frac{1}{2}f - \frac{1}{2c}\Gamma
\end{aligned}
\qquad (\ast)
$$
로 둔 $F(x + ct) + H(x - ct)$이고, (2)에 의해 연속인 약한 해이다. $t = 0$이면 $u(x, 0) = F(x) + H(x) = f(x)$이다.

**6의 증명.** (i) (2)에 의해 $u(x, t) = F(x + ct) + H(x - ct)$인 연속인 $F$, $H$가 있다. $\int_a^b F(x + ct)\,dx = \int_{a + ct}^{b + ct} F$이고 $\int_a^b H(x - ct)\,dx = \int_{a - ct}^{b - ct} H$이므로, 기본정리 (둘째 꼴)에 의해 $M_{a,b}$는 미분가능하고
$$
\begin{aligned}
&M_{a,b}'(t) \\
&= c\bigl(F(b + ct) - F(a + ct)\bigr) \\
&\quad - c\bigl(H(b - ct) - H(a - ct)\bigr)
\end{aligned}
$$
이다. 오른쪽은 $t$에 대하여 연속이다.

(ii) $u$가 조건을 만족하는 연속인 약한 해이고 $F$, $H$가 (i)과 같다고 하자. $t = 0$에서 $F + H = f$이다. 또 $D = c(F - H)$로 두면 $a < b$인 모든 $a$, $b$에서 $D(b) - D(a) = M_{a,b}'(0) = \Gamma(b) - \Gamma(a)$이므로 $D - \Gamma$는 상수함수이다. 그 값을 $k$라 하면
$$
\begin{aligned}
F &= \frac{1}{2}f + \frac{1}{2c}(\Gamma + k), \\
H &= \frac{1}{2}f - \frac{1}{2c}(\Gamma + k)
\end{aligned}
$$
이고, $F(x + ct) + H(x - ct)$에서 $k$가 지워져 $u$는 진술의 식이 된다. 그러므로 그런 $u$는 많아야 하나이다. 거꾸로 진술의 식으로 $u$를 정하면 $(\ast)$의 $F$, $H$로 $u(x, t) = F(x + ct) + H(x - ct)$이므로 (2)에 의해 연속인 약한 해이고, $u(x, 0) = f(x)$이며, (i)의 식에서 $M_{a,b}'(0)$은 $c(F - H) = \Gamma$의 $b$와 $a$에서의 값의 차이다. 마지막 문장은 (5)의 증명에서 보았다.

**7의 증명.** 파동방정식의 예의 (3)의 (i)에 의해 $W(x, t) = \frac{1}{2}(\widetilde{f}(x + ct) + \widetilde{f}(x - ct))$이고, $f(x) = x(\pi - x)$는 연속이며 양 끝에서 $0$이므로 [[vibrating-string|양 끝을 붙잡은 줄]]의 (2)의 (i)에 의해 $\widetilde{f}$는 연속이다. $F = H = \frac{1}{2}\widetilde{f}$로 (다)가 성립한다. 같은 항목 (3)의 (iii)에 의해 $\partial_1\partial_1W$가 없는 점이 있으므로 $W$는 두 번 연속미분가능하지 않고, 따라서 해가 아니다.
:::

## 예시와 반례

:::example[가운데를 당겼다 놓은 줄]
길이가 $2$인 줄의 처음 모양을 $f(x) = \min\{x, 2 - x\}$로, 처음 속도를 $0$으로 두고 $c = 1$이라 합시다. $f$의 홀인 $4$-주기 연장 $\widetilde{f}$는 연속이므로 (5)에 의해
$$
u(x, t) = \tfrac{1}{2}\bigl(\widetilde{f}(x + t) + \widetilde{f}(x - t)\bigr)
$$
는 연속인 약한 해입니다. $0 \le x \le 2$, $t = \frac{1}{2}$에서 계산하면
$$
u\bigl(x, \tfrac{1}{2}\bigr) = \min\bigl\{x,\ 2 - x,\ \tfrac{1}{2}\bigr\}
$$
입니다. 예를 들어 $x = 1$에서는 $\frac{1}{2}(\frac{1}{2} + \frac{1}{2}) = \frac{1}{2}$이고, $x = \frac{1}{4}$에서는 $\frac{1}{2}(\frac{3}{4} - \frac{1}{4}) = \frac{1}{4}$입니다. 꼭대기의 꺾인 점이 둘로 나뉘어 양쪽으로 가고, 그 사이는 평평합니다. 그림으로 그리면 삼각형의 윗부분을 수평으로 잘라 낸 모양입니다.
:::

:::example[속도가 뛰는 자료]
$f = 0$이고 $g$가 $|y| \le 1$에서 $1$, 그 밖에서 $0$이라 합시다. $g$는 연속이 아니지만 모든 닫힌구간에서 적분가능하므로 (5)를 쓸 수 있습니다. 달랑베르 식은 구간 $[x - ct, x + ct]$와 $[-1, 1]$이 겹치는 길이를 $2c$로 나눈 것이고($t \ge 0$일 때), 연속인 약한 해입니다. $x = 0$에서는 $0 \le ct \le 1$일 때 $t$이고 $ct \ge 1$일 때 $\frac{1}{c}$입니다.
:::

:::counterexample[조각마다 방정식을 만족해도]
$u(x, t) = |x|$는 연속이고, $x \ne 0$인 곳에서는 두 번 연속미분가능하며 $\partial_t\partial_tu = 0 = c^2\,\partial_x\partial_xu$입니다. 그러나 연속인 약한 해가 아닙니다. $s > 0$일 때 $\xi_1 = cs$, $\eta_1 = -cs$, $\xi_2 = -cs$, $\eta_2 = cs$로 두면 네 점은 $(0, s)$, $(0, -s)$와 $(cs, 0)$, $(-cs, 0)$이고
$$
\begin{aligned}
&u(0, s) + u(0, -s) = 0, \\
&u(cs, 0) + u(-cs, 0) = 2cs
\end{aligned}
$$
이므로 평행사변형 등식이 깨집니다. 꺾인 곳이 특성직선을 따라 움직이지 않고 $x = 0$에 멈추어 있기 때문입니다. 처음 모양이 $|x|$이고 처음 속도가 $0$인 연속인 약한 해는 $\frac{1}{2}(|x + ct| + |x - ct|)$입니다.
:::

## 확인 질문

:::check[F와 H는 $u$에서 하나로 정해집니까?]
상수를 빼고 하나로 정해집니다. $F$에 $k$를 더하고 $H$에서 $k$를 빼도 $u$는 같습니다. 거꾸로 두 쌍이 같은 $u$를 주면 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (3)에 의해 이런 꼴로만 다릅니다. 그 (3)은 함수의 연속이나 미분을 가정하지 않습니다.
:::

:::check[(6)에서 처음 속도를 점마다 주지 않은 까닭은 무엇입니까?]
연속인 약한 해는 $t = 0$에서 $t$로 미분할 수 없을 수도 있기 때문입니다. $u(x, t) = \frac{1}{2}(|x + ct| + |x - ct|)$의 $x = 0$에서의 값은 $c|t|$이고 $t = 0$에서 미분할 수 없습니다. 그래도 $\int_a^b u(x, t)\,dx$는 $t$로 미분할 수 있고, 이 $u$에서는 $t = 0$에서의 도함수가 $0$입니다.
:::
