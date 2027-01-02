---
title: 반선형 파동의 폭발
title_en: Blow-up of Semilinear Waves
aliases: [파동방정식의 폭발, 유한한 시각의 폭발, 음의 에너지와 폭발, blow-up of semilinear waves, finite-time blow-up, negative energy blow-up, ODE blow-up]
kind: theorem
field: partial-differential-equations
msc: ["35B44", "35L71", "35L05"]
level: grad
summary: "힘이 변위의 세제곱이면 매끄럽고 어떤 공 밖에서 0 인 자료에서도 해가 유한한 시각에 한없이 커질 수 있다. 상미분방정식의 폭발하는 해를 잘라 만든 자료와, 양 끝을 붙잡은 구간에서 에너지가 음수인 모든 자료에서 이것을 증명한다. 에너지가 음수라는 것은 충분조건일 뿐이다."
requires: [semilinear-wave-equation-on-the-line, semilinear-wave-equation-in-space, global-solutions-of-a-defocusing-wave-equation, energy-of-the-wave-equation, parameter-integrals-over-open-sets, square-integrable-functions-on-an-open-set, integral-on-an-open-set, integration-by-parts, derivative-and-monotonicity, smooth-bump-functions, open-ball, interval]
proof: full
sources:
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "식 (2.9) 아래의 설명 (p.12), 2.5절의 식 (2.30)–(2.32) (p.17–18), Proposition 4.4 (p.34), 7.3절 Proof of finite-time blowup (pp.54–55)"
    checked: original
    note: "출처는 상미분방정식 u_tt = |u|^{p−1}u 의 폭발하는 해 u_T(t, x) = c_p(T − t)^{−2/(p−1)}, c_p = (2(p+1)/(p−1)²)^{1/(p−1)} 과 유한한 전파 속도로 콤팩트 받침을 갖는 매끄러운 자료의 폭발을 만든다고 설명한다. p = 3 이면 c_p = √2 이고 (1)이 이것이다. Proposition 4.4 는 3차원 전체 공간의 힘이 세제곱인 방정식에서 에너지가 0 이하인 해는 0 이거나 앞뒤로 모두 유한한 시각에 폭발한다는 것이고 그 자리에 증명이 없다. p.12 는 임계 거듭제곱의 방정식에서 에너지가 음수이고 처음 모양이 L² 에 들면 유한한 시각에 해가 깨진다는 Levine 의 결과를 인용한다. 7.3절은 y(t) = ∫|u|² 의 이계도함수의 아래 한계와 코시–슈바르츠 부등식에서 y 의 음의 거듭제곱이 유한한 시각에 0 이 되어야 한다는 모순을 얻으며, (2)의 증명이 J = ∫u² 에 쓰는 논법과 같은 종류이다. (2)는 유계인 구간에서 에너지가 음수일 때의 것이며, (1)–(4)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이고 $n$은 자연수이다. 힘이 $F(s) = s^3$인 반선형 파동방정식
$$
\partial_t\partial_tu = c^2\operatorname{lap} u + u^3 \quad (\ast)
$$
를 생각한다. 해와 초깃값은 [[semilinear-wave-equation-in-space|3차원 반선형 파동방정식의 국소 존재]]의 것이고, $n = 1$일 때 최대 존재 시각 $T^*$는 [[semilinear-wave-equation-on-the-line|1차원 반선형 파동방정식의 국소 존재]]의 것이다. $C(0, R)$는 [[open-ball|닫힌 공]]이다. 다음이 성립한다.

1. (**잘라 만든 자료**) $T > 0$이고 $R > cT$라 하자. $\chi : \mathbb{R}^n \to \mathbb{R}$는 매끄럽고 어떤 공 밖에서 $0$이며 $C(0, R)$에서 $1$이라 하고
   $$
   f = \frac{\sqrt{2}}{T}\chi, \qquad g = \frac{\sqrt{2}}{T^2}\chi
   $$
   로 둔다.
   - (i) $I \subseteq [0, \infty)$가 $0$을 원소로 갖고 점을 둘 이상 갖는 [[interval|구간]]이고 $u$가 $\mathbb{R}^n \times I$에서 초깃값이 $f$, $g$인 $(\ast)$의 해라 하자. 그러면 모든 $t \in I$에서 $t < T$이고, $\lVert x \rVert \le R - ct$인 모든 $x$에서
     $$
     u(x, t) = \frac{\sqrt{2}}{T - t}
     $$
     이다. 특히 $\mathbb{R}^n \times [0, T]$에서 초깃값이 $f$, $g$인 해는 없다.
   - (ii) $n \le 3$이면 어떤 $\tau > 0$에 대하여 $\mathbb{R}^n \times [0, \tau]$에서 초깃값이 $f$, $g$인 해가 있다. $n = 1$이면 $T^* \le T$이다.
2. (**음의 에너지**) $n = 1$, $\ell > 0$이고 $S$는 양의 실수이거나 $\infty$라 하자. $u : [0, \ell] \times [0, S) \to \mathbb{R}$는 연속이고 $(0, \ell) \times (0, S)$에서 두 번 연속미분가능하며, 일계 편도함수는 $[0, \ell] \times [0, S)$의, 이계 편도함수는 $[0, \ell] \times (0, S)$의 연속함수로 넓혀진다고 하자(넓힌 것도 같은 기호로 쓴다). $u$가 $(0, \ell) \times (0, S)$에서 $(\ast)$를 만족하고 $0 \le t < S$에서 $u(0, t) = u(\ell, t) = 0$이라 하자. $f = u(\cdot, 0)$, $g = \partial_tu(\cdot, 0)$이고
   $$
   \begin{aligned}
   E_0 &= \frac{1}{2}\int_0^\ell g^2 + \frac{c^2}{2}\int_0^\ell f'^2 \\
   &\quad - \frac{1}{4}\int_0^\ell f^4 < 0
   \end{aligned}
   $$
   이라 하자.
   - (i) $S < \infty$이다. 곧 이런 $u$는 모든 시각에서 있을 수 없다.
   - (ii) $\int_0^\ell fg > 0$이면
     $$
     S \le \frac{\int_0^\ell f^2}{\int_0^\ell fg}
     $$
     이다.
   - (iii) $f_0 : [0, \ell] \to \mathbb{R}$가 두 번, $g_0 : [0, \ell] \to \mathbb{R}$가 한 번 연속미분가능하고 $x = 0$과 $x = \ell$에서 $f_0$, $f_0''$, $g_0$의 값이 모두 $0$이며, $f = f_0$, $g = g_0$으로 둔 $E_0$이 음수라 하자. $f_0$, $g_0$의 홀인 $2\ell$-주기 연장을 초깃값으로 하는 $T^*$는 유한하고, 그 해는 $[0, \ell] \times [0, T^*)$에서 유계가 아니다.
3. (**사인 모양의 자료**) $\ell = c = 1$, $A > 0$, $f_0(x) = A\sin(\pi x)$, $g_0 = 0$이면
   $$
   E_0 = \frac{\pi^2A^2}{4} - \frac{3A^4}{32}
   $$
   이고, $E_0 < 0$인 것은 정확히 $A > \pi\sqrt{8/3}$일 때이다($\pi\sqrt{8/3} \approx 5.13$).
4. (**충분조건일 뿐이다**) $\ell > 0$, $T > 0$이고 $cT < R < \frac{\ell}{2}$라 하자. $\chi : \mathbb{R} \to \mathbb{R}$는 매끄럽고 $(0, \ell)$에 포함되는 어떤 닫힌구간 밖에서 $0$이며, 모든 $x$에서 $0 \le \chi(x) \le 1$이고 $|x - \frac{\ell}{2}| \le R$에서 $1$이라 하자. $[0, \ell]$에서 $f_0 = \frac{\sqrt{2}}{T}\chi$, $g_0 = \frac{\sqrt{2}}{T^2}\chi$로 두면 (2)의 (iii)의 $E_0$과 $T^*$에 대하여
   $$
   E_0 > 0, \qquad T^* \le T
   $$
   이다.
:::

:::english
Let $c$ be a positive real number and $n$ a natural number. Consider the semilinear wave equation with force $F(s) = s^3$,
$$
\partial_t\partial_tu = c^2\operatorname{lap} u + u^3. \quad (\ast)
$$
Solutions and initial data are those of the theorem on local existence in three dimensions, and for $n = 1$ the maximal existence time $T^*$ is that of the theorem on local existence on the line. $C(0, R)$ is a closed ball. Then the following hold.

1. (**Data made by cutting off**) Let $T > 0$ and $R > cT$. Let $\chi : \mathbb{R}^n \to \mathbb{R}$ be smooth, $0$ outside some ball and $1$ on $C(0, R)$, and put
   $$
   f = \frac{\sqrt{2}}{T}\chi, \qquad g = \frac{\sqrt{2}}{T^2}\chi.
   $$
   - (i) Let $I \subseteq [0, \infty)$ be an interval with at least two points that contains $0$, and let $u$ be a solution of $(\ast)$ on $\mathbb{R}^n \times I$ with initial data $f$, $g$. Then $t < T$ for every $t \in I$, and for every $x$ with $\lVert x \rVert \le R - ct$
     $$
     u(x, t) = \frac{\sqrt{2}}{T - t}.
     $$
     In particular there is no solution on $\mathbb{R}^n \times [0, T]$ with initial data $f$, $g$.
   - (ii) If $n \le 3$, then for some $\tau > 0$ there is a solution on $\mathbb{R}^n \times [0, \tau]$ with initial data $f$, $g$. If $n = 1$, then $T^* \le T$.
2. (**Negative energy**) Let $n = 1$, $\ell > 0$, and let $S$ be a positive real number or $\infty$. Let $u : [0, \ell] \times [0, S) \to \mathbb{R}$ be continuous and twice continuously differentiable on $(0, \ell) \times (0, S)$, and suppose that its first partial derivatives extend to continuous functions on $[0, \ell] \times [0, S)$ and its second partial derivatives to continuous functions on $[0, \ell] \times (0, S)$ (the extensions are denoted by the same symbols). Suppose that $u$ satisfies $(\ast)$ on $(0, \ell) \times (0, S)$ and that $u(0, t) = u(\ell, t) = 0$ for $0 \le t < S$. Let $f = u(\cdot, 0)$, $g = \partial_tu(\cdot, 0)$ and
   $$
   \begin{aligned}
   E_0 &= \frac{1}{2}\int_0^\ell g^2 + \frac{c^2}{2}\int_0^\ell f'^2 \\
   &\quad - \frac{1}{4}\int_0^\ell f^4 < 0.
   \end{aligned}
   $$
   - (i) Then $S < \infty$. That is, such a $u$ cannot exist for all times.
   - (ii) If $\int_0^\ell fg > 0$, then
     $$
     S \le \frac{\int_0^\ell f^2}{\int_0^\ell fg}.
     $$
   - (iii) Let $f_0 : [0, \ell] \to \mathbb{R}$ be twice and $g_0 : [0, \ell] \to \mathbb{R}$ once continuously differentiable, let $f_0$, $f_0''$, $g_0$ all vanish at $x = 0$ and $x = \ell$, and let $E_0$ with $f = f_0$, $g = g_0$ be negative. Then the $T^*$ whose initial data are the odd $2\ell$-periodic extensions of $f_0$, $g_0$ is finite, and the solution is unbounded on $[0, \ell] \times [0, T^*)$.
3. (**Sine-shaped data**) If $\ell = c = 1$, $A > 0$, $f_0(x) = A\sin(\pi x)$ and $g_0 = 0$, then
   $$
   E_0 = \frac{\pi^2A^2}{4} - \frac{3A^4}{32},
   $$
   and $E_0 < 0$ exactly when $A > \pi\sqrt{8/3}$ ($\pi\sqrt{8/3} \approx 5.13$).
4. (**Only a sufficient condition**) Let $\ell > 0$, $T > 0$ and $cT < R < \frac{\ell}{2}$. Let $\chi : \mathbb{R} \to \mathbb{R}$ be smooth and $0$ outside some closed interval contained in $(0, \ell)$, with $0 \le \chi(x) \le 1$ for all $x$ and $\chi = 1$ on $|x - \frac{\ell}{2}| \le R$. Put $f_0 = \frac{\sqrt{2}}{T}\chi$, $g_0 = \frac{\sqrt{2}}{T^2}\chi$ on $[0, \ell]$. Then the $E_0$ and $T^*$ of (2)(iii) satisfy
   $$
   E_0 > 0, \qquad T^* \le T.
   $$
:::

## 직관

앞 항목에서 힘 $-u^3$은 줄을 평형 위치로 되밀었습니다. 부호를 바꾸어 $u^3$으로 하면 힘은 줄을 더 멀리 밀어냅니다. 멀어질수록 더 세게 밀기 때문에, 줄의 장력이 버티지 못하면 유한한 시간 안에 한없이 멀어집니다.

공간에 따르지 않는 해를 먼저 봅니다. 그러면 방정식은 $y'' = y^3$이고 $\sqrt{2}/(T - t)$가 해입니다. 이 해는 공간 전체에서 똑같이 커지므로 억지스러워 보입니다. 그런데 파동은 속력 $c$로만 퍼집니다. 충분히 넓은 공 안에서만 이 해처럼 출발하면, 한가운데에서는 바깥이 다르다는 소식이 닿기 전에 이미 폭발합니다.

두 번째 방법은 해의 생김새를 몰라도 됩니다. $J(t) = \int u^2$을 생각합니다. 에너지가 음수이면 밀어내는 힘의 몫이 장력의 몫보다 크다는 뜻이고, 이 부호가 보존되므로 $J'$은 계속 늘어납니다. 처음에 $J$가 줄고 있었더라도 언젠가부터는 점점 가파르게 커집니다. 얼마나 가파른지를 보면 $J^{-1/2}$이 오목함수입니다. 오목함수의 그래프는 접선 위로 올라가지 못하므로, 한번 내려가기 시작하면 유한한 시간 안에 $0$에 닿아야 하고, 그것은 해가 그 시각보다 오래 있을 수 없다는 뜻입니다.

:::figure{name="blow-up-of-semilinear-waves" alt="같은 처음 모양에서 시작한 두 해의 그래프. 왼쪽은 힘이 세제곱이고 가운데가 처음보다 몇 배 높이 솟았다. 오른쪽은 힘의 부호가 반대이고 값이 0에 가깝다."}
(3)의 자료 $f_0(x) = A\sin(\pi x)$, $g_0 = 0$($\ell = c = 1$)에서 시작한 해를 차분법으로 어림한 것입니다. 회색 파선은 처음 모양입니다. 시각을 늘리면 힘이 $u^3$인 왼쪽은 가운데가 한없이 솟고, 힘이 $-u^3$인 오른쪽은 유계입니다. $A = 4$처럼 $E_0 > 0$이어도 계산에서는 값이 $10^4$을 넘는데, 이것은 (2)가 말해 주지 않는 경우입니다.
:::

## 증명

:::idea
(1)은 공간에 따르지 않는 해와 유한한 전파 속도를 합친다. (2)는 $J(t) = \int_0^\ell u^2dx$의 이계도함수를 에너지로 적어 $J^{-1/2}$이 오목함수임을 보인다. (4)는 (1)의 자료의 에너지를 계산하면 양수라는 데서 나온다.
:::

:::hint
$J''$에는 $\int u^4$이 나온다. 에너지의 식으로 $\int u^4$을 지우면 남는 항의 부호가 모두 정해진다.
:::

:::hint
$J'^2 \le 4J\int (\partial_tu)^2$이다. 이것으로 $JJ'' - \frac{3}{2}J'^2$의 부호를 정하고 $(J^{-1/2})''$을 계산한다.
:::

:::proof
**1의 증명.** $y(t) = \sqrt{2}/(T - t)$는 $0 \le t < T$에서 $y'' = 2\sqrt{2}/(T - t)^3 = y^3$이고 $y(0) = \sqrt{2}/T$, $y'(0) = \sqrt{2}/T^2$이다. 따라서 $v(x, t) = y(t)$는 $\mathbb{R}^n \times [0, T)$에서 $(\ast)$의 해이다.

(i) $t_0 \in I$, $0 < t_0 < T$이고 $\lVert x_0 \rVert \le R - ct_0$이라 하자. $\lVert x - x_0 \rVert < ct_0$이면 $\lVert x \rVert < R$이므로 $u$와 $v$의 초깃값은 이런 $x$에서 같다. [[semilinear-wave-equation-in-space|3차원 반선형 파동방정식의 국소 존재]]의 (2)의 (i)을 $p = x_0$과 구간 $[0, t_0]$에 쓰면 $u(x_0, t_0) = y(t_0)$이다. $t_0 = 0$이면 $f$의 뜻이다. $I$가 $T$ 이상인 원소를 가지면 $[0, T] \subseteq I$이고, $R - cT > 0$이므로 $0 \le t < T$에서 $u(0, t) = y(t)$이다. $t \to T$이면 이 값은 한없이 커지는데 $u$는 $(0, T)$에서 연속이므로 모순이다.

(ii) $f$, $g$는 매끄럽고 어떤 공 밖에서 $0$이므로 편도함수가 모두 유계이다($\chi$로 [[smooth-bump-functions|범프 함수]]를 쓸 수 있으므로 이런 자료는 실제로 있다). $n = 1$이면 1차원의 국소 존재의 (1)을, $n = 2$와 $n = 3$이면 3차원의 것의 (3)과 (1)을 쓴다. $n = 1$이고 $T^* > T$라면 $\mathbb{R} \times [0, T]$에서 해가 있어 (i)에 어긋난다.

**2의 증명.** $0 \le t < S$에서
$$
J(t) = \int_0^\ell u(x, t)^2dx
$$
로 두자. 아래에서 $u$와 그 편도함수는 $(x, t)$에서의 값이고 적분은 $x$에 대하여 $[0, \ell]$에서 한다.

**보존되는 양.** $u$는 외력이 연속함수 $u^3$인 [[energy-of-the-wave-equation|닫힌 띠의 해]]이고 양 끝에서 $\partial_tu = 0$이므로, 그 항목의 (2)에 의해 $\frac{1}{2}\int ((\partial_tu)^2 + c^2(\partial_xu)^2)$의 도함수는 $\int u^3\,\partial_tu$이다. 이것은 $\frac{1}{4}\int u^4$의 도함수이므로([[parameter-integrals-over-open-sets|매개변수가 있는 적분]]의 (4)) 모든 $t$에서
$$
\begin{aligned}
&\frac{1}{2}\int (\partial_tu)^2 + \frac{c^2}{2}\int (\partial_xu)^2 \\
&\quad - \frac{1}{4}\int u^4 = E_0
\end{aligned} \qquad (\mathrm{a})
$$
이다. 어떤 $t$에서 $J(t) = 0$이면 $u(\cdot, t) = 0$이고 $\partial_xu(\cdot, t) = 0$이므로 (a)의 왼쪽이 $0$ 이상이 되어 $E_0 < 0$에 어긋난다. 그러므로 $J > 0$이다.

**$J$의 미분.** 매개변수가 있는 적분의 같은 번호에 의해 $J$는 $[0, S)$에서 연속미분가능하고 $J' = 2\int u\,\partial_tu$이며, $(0, S)$에서 $J'$도 미분가능하고
$$
\begin{aligned}
J'' &= 2\int (\partial_tu)^2 + 2\int u\,\partial_t\partial_tu \\
&= 2\int (\partial_tu)^2 - 2c^2\int (\partial_xu)^2 \\
&\quad + 2\int u^4
\end{aligned}
$$
이다. $\partial_t\partial_tu = c^2\,\partial_x\partial_xu + u^3$을 넣고, 양 끝에서 $u = 0$임을 써서 [[integration-by-parts|부분적분]]했다. (a)에서
$$
\begin{aligned}
2\int u^4 &= 4\int (\partial_tu)^2 \\
&\quad + 4c^2\int (\partial_xu)^2 - 8E_0
\end{aligned}
$$
이므로
$$
\begin{aligned}
J'' &= 6\int (\partial_tu)^2 \\
&\quad + 2c^2\int (\partial_xu)^2 - 8E_0
\end{aligned} \qquad (\mathrm{b})
$$
이다. 특히 $J'' \ge -8E_0 > 0$이다.

**오목함수.** [[square-integrable-functions-on-an-open-set|코시–슈바르츠 부등식]]((1)의 내적의 성질)에 의해 $J'^2 \le 4J\int (\partial_tu)^2$이다. (b)와 합치면
$$
\begin{aligned}
&JJ'' - \tfrac{3}{2}J'^2 \\
&\quad \ge 6J\int (\partial_tu)^2 - \tfrac{3}{2}J'^2 \ge 0
\end{aligned}
$$
이다. $Y = J^{-1/2}$로 두면 $(0, S)$에서
$$
\begin{aligned}
Y'' &= \tfrac{3}{4}J^{-5/2}J'^2 - \tfrac{1}{2}J^{-3/2}J'' \\
&= -\tfrac{1}{2}J^{-5/2}\bigl(JJ'' - \tfrac{3}{2}J'^2\bigr) \le 0
\end{aligned}
$$
이다. $Y'$은 $[0, S)$에서 연속이므로 [[derivative-and-monotonicity|단조감소]]이다. 따라서 $t_1, t \in [0, S)$이고 $t_1 \le t$이면
$$
Y(t) \le Y(t_1) + Y'(t_1)(t - t_1) \quad (\mathrm{c})
$$
이다.

$J'(t_1) > 0$이라 하자. $Y'(t_1) = -\frac{1}{2}J(t_1)^{-3/2}J'(t_1) < 0$이므로 (c)의 오른쪽은 $t = t_1 + 2J(t_1)/J'(t_1)$에서 $0$이다. $[0, S)$에서 $Y > 0$이므로 이 시각은 $[0, S)$에 들지 않는다. 곧
$$
S \le t_1 + \frac{2J(t_1)}{J'(t_1)} \quad (\mathrm{d})
$$
이다.

(i) $S = \infty$라 하자. $J'' \ge -8E_0$이므로 $J'(t) \ge J'(0) - 8E_0t$이고, $t_1$이 충분히 크면 $J'(t_1) > 0$이다. (d)에 의해 $S < \infty$이므로 모순이다.

(ii) $J'(0) = 2\int_0^\ell fg > 0$이므로 $t_1 = 0$으로 (d)를 쓴다.

(iii) 1차원의 국소 존재의 (5)의 (ii)의 해 $u$는 $\mathbb{R} \times (0, T^*)$에서 두 번 연속미분가능하고 일계 편도함수는 $\mathbb{R} \times [0, T^*)$에서 연속이다. 그래서 $[0, \ell] \times [0, T^*)$로 제한한 것은 $S = T^*$로 (2)의 가정을 만족한다. (i)에 의해 $T^* < \infty$이고, 같은 (5)의 (ii)의 마지막 주장에 의해 $u$는 유계가 아니다.

**3의 증명.** $\int_0^1 \cos^2(\pi x)\,dx = \frac{1}{2}$이고 $\int_0^1 \sin^4(\pi x)\,dx = \frac{3}{8}$이므로
$$
\begin{aligned}
E_0 &= \frac{1}{2}\cdot\pi^2A^2\cdot\frac{1}{2} - \frac{1}{4}\cdot A^4\cdot\frac{3}{8} \\
&= \frac{A^2}{32}(8\pi^2 - 3A^2)
\end{aligned}
$$
이다.

**4의 증명.** $f_0$, $g_0$은 매끄럽고 양 끝의 둘레에서 $0$이므로 (2)의 (iii)의 매끄러움과 끝점의 조건을 만족한다. $\frac{1}{2}g_0^2 = \chi^2/T^4$이고 $\frac{1}{4}f_0^4 = \chi^4/T^4$이므로
$$
\begin{aligned}
E_0 &= \frac{1}{T^4}\int_0^\ell \chi^2(1 - \chi^2) \\
&\quad + \frac{c^2}{T^2}\int_0^\ell \chi'^2
\end{aligned}
$$
이다. 첫 적분은 $0$ 이상이다. $\chi$는 $[0, \ell]$에서 $0$과 $1$을 모두 값으로 가지므로 $\chi'$은 영함수가 아니고, 둘째 적분은 양수이다([[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)). 그러므로 $E_0 > 0$이다.

$T^* > T$라 하자. $0 < t_0 < T$이면 $|x - \frac{\ell}{2}| < ct_0$에서 초깃값은 상수 $\sqrt{2}/T$, $\sqrt{2}/T^2$이므로, 1차원의 국소 존재의 (2)의 (i)을 $p = \frac{\ell}{2}$에 써서 $u(\frac{\ell}{2}, t_0) = \sqrt{2}/(T - t_0)$을 얻는다. $t_0 \to T$이면 한없이 커지므로 $(\frac{\ell}{2}, T)$에서의 연속에 어긋난다. 따라서 $T^* \le T$이다.
:::

## 예시와 반례

:::example[폭발하는 시각의 상한을 적을 수 있는 자료]
$\ell = c = 1$이고 $f_0(x) = g_0(x) = 6\sin(\pi x)$라 하자. $\frac{1}{2}\int_0^1 g_0^2 = 9$이므로 (3)의 식에 $9$를 더하면
$$
\begin{aligned}
E_0 &= 9 + 9\pi^2 - \frac{3 \cdot 6^4}{32} \\
&= 9 + 9\pi^2 - 121.5 \approx -23.7
\end{aligned}
$$
이다. $\int_0^1 f_0^2 = \int_0^1 f_0g_0 = 18$이므로 (2)의 (ii)에 의해 $T^* \le 1$이다. 이 상한이 정확한 시각이라는 뜻은 아니다. 간격 $1/1600$의 차분법으로 계산하면 $|u|$가 $10^4$을 넘는 시각은 약 $0.31$이다. 이 수는 근사 계산의 결과이고 증명된 것이 아니다.
:::

:::example[처음에 가만히 있던 줄]
(3)에서 $A = 6$이면 $E_0 = 9\pi^2 - 121.5 \approx -32.7$이므로 $T^* < \infty$이다. $g_0 = 0$이어서 (2)의 (ii)는 쓸 수 없고, 정리는 $T^*$의 값을 주지 않는다.

$A = 4$이면 $E_0 = 4\pi^2 - 24 \approx 15.5$로 양수이므로 (2)는 아무 말도 하지 않는다. 같은 차분법으로 $|u|$가 $10^4$을 넘는 시각을 구하면 $A = 4$에서 약 $0.71$, $A = 6$에서 약 $0.35$이다. $A = 4$에서도 해가 폭발하는 것으로 보이지만 계산만으로는 증명이 되지 않는다. 에너지가 양수여도 폭발하는 자료가 있다는 것의 증명은 (4)이다.
:::

:::counterexample[힘의 부호를 바꾸면 폭발하지 않는다]
$\ell = c = 1$이고 $f_0(x) = 6\sin(\pi x)$, $g_0 = 0$이라 하자. 힘이 $u^3$이면 위에서 본 대로 유한한 시각에 폭발한다. 힘이 $-u^3$이면 [[global-solutions-of-a-defocusing-wave-equation|에너지가 막아 주는 경우]]의 (4)에 의해 같은 자료의 해가 모든 시각에 있고 유계이다. 국소 존재 정리는 이 둘을 가르지 못한다.
:::

:::counterexample[에너지가 $0$인 경우까지 (2)를 넓힐 수는 없다]
영함수는 (2)의 조건 가운데 $E_0 < 0$만 빼고 모두 만족하며, $E_0 = 0$이고 $S = \infty$이다. 증명에서 $J > 0$을 얻을 때 $E_0 < 0$을 썼다.
:::

## 확인 질문

:::check[(1)에서 왜 $R > cT$가 필요한가요?]
원점에서 시각 $T$ 바로 앞까지 $u = \sqrt{2}/(T - t)$라고 말하려면, 그때까지 원점에 닿을 수 있는 소식이 모두 $\chi = 1$인 곳에서 와야 합니다. 시각 $t$에 원점에 영향을 주는 처음 자리는 반지름이 $ct$인 공 안입니다. $R < cT$이면 $t > R/c$일 때 $\chi = 1$이 아닌 곳의 자료도 영향을 줄 수 있어 이 증명이 통하지 않습니다.
:::

:::check[(1)의 (ii)는 왜 $T^* = T$가 아니라 $T^* \le T$라고만 하나요?]
증명은 원점 둘레의 원뿔 안에서만 해를 압니다. 그 바깥, 곧 $\chi$가 $1$에서 $0$으로 내려가는 자리에서 해가 어떻게 되는지는 말하지 않습니다. 가정은 $\chi$가 거기서 $1$보다 훨씬 큰 값을 갖는 것도 막지 않으므로 바깥에서 먼저 폭발할 수도 있습니다.
:::
