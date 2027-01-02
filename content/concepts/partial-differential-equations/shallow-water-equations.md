---
title: 얕은 물 방정식
title_en: Shallow Water Equations
aliases: [천수 방정식, 생브낭 방정식, 얕은 물의 리만 불변량, 허용되는 약한 해, 마른 바닥, shallow water equations, Saint-Venant equations, Riemann invariants, admissible weak solution, dry bed]
kind: definition
field: partial-differential-equations
msc: ["35L65", "76B15", "35L60"]
level: grad
summary: 물의 깊이와 유량을 미지함수로 하는 보존법칙 두 개를 정하고, 두 개의 특성 속도와 그것을 따라 일정한 리만 불변량, 역학적 에너지를 계산한다. 물이 없는 상태에서 유량의 값을 정하고, 에너지가 생겨나지 않는다는 부등식으로 허용되는 약한 해를 정의하며, 도약 곡선마다 확인하는 판정법을 준다.
requires: [conservation-law, integrable-functions-continuous-in-time, weak-solution-of-a-conservation-law, open-set-in-metric-space, convex-function, continuously-differentiable-map, compact-space, rankine-hugoniot-condition, chain-rule-along-a-curve, derivative-and-monotonicity, convexity-by-hessian, heine-borel-in-rn, change-of-variables-on-open-sets]
sources:
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Shallow_water 노트북, 첫머리와 Hyperbolic structure 절 (칸 1–2), Integral curves 절 (칸 21–22), Dry states 절 (칸 42–45)"
    checked: original
    note: "방정식과 고윳값, 고유벡터, 리만 불변량의 식이 이 노트북에 있다. 출처는 깊이가 0 이면 속도를 정하는 것이 뜻이 없다고 적고 마른 곳의 해의 값을 0 으로 둔다. 이 항목은 거기서 유량함수의 값을 (0, 0) 으로 정하고, 속도가 유계인 함수에서 그 정함이 문제가 없다는 것을 (5)로 보인다."
  - ref: dionne-partial-differential-equations
    loc: "Entropy Pairs 소절, shock_waves.tex:2835–2937, 리만 불변량의 정의와 p-연립의 예 (shock_waves.tex:2344–2385)"
    checked: original
    note: "출처는 보존법칙의 연립에서 엔트로피 짝 (E, F) 와 그것에 딸린 적분 부등식, 도약에서의 부등식을 정한다. 이 항목의 허용 조건은 짝을 얕은 물의 역학적 에너지와 그 유량 하나로 고정한 것이다. (6)의 (ii)의 둘째 부등식은 출처의 도약 부등식과 부호까지 같은 꼴이다. 출처는 리만 불변량을 기울기가 오른쪽 고유벡터와 수직인 함수로 정하고 p-연립에서 계산한다. (2)의 두 함수는 얕은 물에서 이 정의를 만족한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$g$는 양의 실수이고 **중력 가속도**라 부른다. $\mathbb{R}^2$의 점 $(x, t)$의 $x$는 위치, $t$는 시각이다. 물의 상태를 $\mathbb{R}^2$의 벡터 $(h, m)$으로 적고, $h$를 **깊이**, $m$을 **유량**이라 한다.
$$
\begin{aligned}
O_+ &= \{(h, m) \in \mathbb{R}^2 : h > 0\}, \\
O_0 &= O_+ \cup \{(0, 0)\}
\end{aligned}
$$
으로 둔다. $(h, m) \in O_+$의 **속도**를 $v = m/h$, **파의 빠르기**를 $c = \sqrt{gh}$라 한다. $(0, 0)$을 **마른 상태**라 하고, 마른 상태의 속도는 정하지 않는다.

**얕은 물 방정식.** $O_+$에서는 [[conservation-law|보존법칙]]의 (2)의 (iii)의 것이고 마른 상태에서는 $(0, 0)$인 함수 $F : O_0 \to \mathbb{R}^2$, 곧
$$
\begin{aligned}
F(h, m) &= \Bigl(m,\ \frac{m^2}{h} + \frac{gh^2}{2}\Bigr) \\
&\qquad (h > 0), \\
F(0, 0) &= (0, 0)
\end{aligned}
$$
을 유량함수로 하는 보존법칙 $\partial_2u + \partial_1(F(u)) = 0$을 **얕은 물 방정식**(shallow water equations)이라 한다. 미지함수는 $u = (h, m)$이다.

**역학적 에너지.** $\eta_E, q_E : O_0 \to \mathbb{R}$를 $O_+$에서
$$
\begin{aligned}
\eta_E &= \frac{m^2}{2h} + \frac{gh^2}{2} \\
&= \frac{hv^2}{2} + \frac{gh^2}{2}, \\
q_E &= \frac{m^3}{2h^2} + ghm \\
&= \frac{hv^3}{2} + gh^2v
\end{aligned}
$$
로, 마른 상태에서 $0$으로 정한다. $\eta_E$를 **에너지**, $q_E$를 **에너지의 유량**이라 한다.

**허용되는 약한 해.** $0 < T \le \infty$이고 $E_T$, $G_T$, $\mathfrak{B}_T$는 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. $u : E_T \to O_0$이 얕은 물 방정식의 [[weak-solution-of-a-conservation-law|약한 해]]이고 $\eta_E(u), q_E(u) \in \mathfrak{B}_T$이며, $\varphi \ge 0$인 모든 $\varphi \in C_c^1(G_T)$에서
$$
\int_{G_T} \bigl(\eta_E(u)\,\partial_2\varphi + q_E(u)\,\partial_1\varphi\bigr) \ge 0
$$
이면 $u$를 **허용되는 약한 해**(admissible weak solution)라 한다. 이것은 에너지가 어디에서도 생겨나지 않는다는 조건이다. 함수 $u = (h, m) : E_T \to O_0$에 대하여 실수 $V$가 있어 $E_T$의 모든 점에서 $|m| \le Vh$이면 $u$의 **속도가 유계**라 한다.

다음이 성립한다.

1. (특성 속도) $F$는 $O_+$에서 매끄럽고, $(h, m) \in O_+$에서의 야코비 행렬은
   $$
   F'(h, m) = \begin{pmatrix} 0 & 1 \\ gh - v^2 & 2v \end{pmatrix}
   $$
   이다. 그 고윳값은 서로 다른 두 실수 $\lambda_- = v - c$, $\lambda_+ = v + c$이고, $(1, \lambda_-)$와 $(1, \lambda_+)$가 그 고유벡터이다.
2. (리만 불변량) $G \subseteq \mathbb{R}^2$가 [[open-set-in-metric-space|열린집합]]이고 $u : G \to O_+$가 $G$에서 고전적 해이면 $G$에서
   $$
   \begin{aligned}
   &\partial_2(v + 2c) \\
   &\quad + (v + c)\,\partial_1(v + 2c) = 0, \\
   &\partial_2(v - 2c) \\
   &\quad + (v - c)\,\partial_1(v - 2c) = 0
   \end{aligned}
   $$
   이다. 따라서 $I$가 구간이고 $\xi : I \to \mathbb{R}$가 미분가능하며 $(\xi(t), t) \in G$이고 $\xi'(t)$가 그 점에서의 $v + c$이면 $v + 2c$는 이 곡선 위에서 일정하고, $v - c$이면 $v - 2c$가 일정하다.
3. (에너지)
   - (i) $\eta_E$는 $O_+$에서 [[convex-function|순볼록]]이다.
   - (ii) $G$와 $u$가 (2)와 같으면 $G$에서 $\partial_2(\eta_E(u)) + \partial_1(q_E(u)) = 0$이다.
4. (깊이와 속도의 식) $G$가 열린집합이고 $h, v : G \to \mathbb{R}$가 [[continuously-differentiable-map|연속미분가능]]하며 $h > 0$이라 하자. $(h, hv)$가 얕은 물 방정식의 고전적 해인 것은 정확히 $G$에서
   $$
   \begin{aligned}
   \partial_2h + v\,\partial_1h + h\,\partial_1v &= 0, \\
   \partial_2v + v\,\partial_1v + g\,\partial_1h &= 0
   \end{aligned}
   $$
   일 때이다.
5. (마른 상태의 둘레)
   - (i) $H$, $V$가 $0$ 이상인 실수이면 $K_{H,V} = \{(h, m) : 0 \le h \le H,\ |m| \le Vh\}$는 $O_0$에 포함되는 [[compact-space|콤팩트 집합]]이고, $F$, $\eta_E$, $q_E$를 $K_{H,V}$로 제한한 것은 연속이다.
   - (ii) $u : E_T \to O_0$의 두 성분이 $\mathfrak{B}_T$의 원소이고 속도가 유계이면 $F(u)$의 두 성분과 $\eta_E(u)$, $q_E(u)$도 $\mathfrak{B}_T$의 원소이다.
   - (iii) $F$는 $O_0$의 함수로서 $(0, 0)$에서 연속이 아니다. $(s^2, s) \to (0, 0)$이지만 $F(s^2, s)$의 둘째 성분은 $1$로 간다($s \to 0$, $s \ne 0$).
6. (허용되는 해의 판정) $u : E_T \to O_0$이 $E_T$의 닫힌집합 $Z$ 밖에서 [[rankine-hugoniot-condition|조각마다 매끄럽고]], 속도가 유계이며, $G_T - Z$의 모든 점은 $h > 0$이기만 하거나 $u = (0, 0)$이기만 한 근방을 가진다고 하자. $u$가 초깃값이 $u(\cdot, 0)$인 허용되는 약한 해인 것은 정확히 다음 둘이 성립할 때이다.
   - (i) $G_T - Z$에서 $\partial_2u + \partial_1(F(u)) = 0$이다.
   - (ii) 모든 곡선점에서, 곡선의 빠르기를 $s$, 왼쪽과 오른쪽의 값을 $u^-$, $u^+$라 하면 $u^\pm \in O_0$이고
     $$
     \begin{aligned}
     &s(u^+ - u^-) \\
     &\quad = F(u^+) - F(u^-), \\
     &s\bigl(\eta_E(u^+) - \eta_E(u^-)\bigr) \\
     &\quad - \bigl(q_E(u^+) - q_E(u^-)\bigr) \\
     &\quad \ge 0
     \end{aligned}
     $$
     이다.

   둘째 부등식의 왼쪽을 그 도약의 **에너지 손실률**이라 한다. $u^+ = u^-$이면 두 식은 저절로 성립한다.
7. (뒤집기) $u = (h, m)$이 초깃값이 $f = (f_1, f_2)$인 $E_T$ 위의 약한 해이면, $(x, t)$에서의 값이 $(h(-x, t), -m(-x, t))$인 함수는 초깃값이 $(f_1(-x), -f_2(-x))$인 약한 해이다. $u$가 허용되면 이 함수도 허용된다.
:::

:::english
Let $g$ be a positive real number, called the **gravitational acceleration**. For a point $(x, t)$ of $\mathbb{R}^2$, $x$ is position and $t$ is time. A state of the water is written as a vector $(h, m)$ of $\mathbb{R}^2$; $h$ is the **depth** and $m$ the **discharge**. Put
$$
\begin{aligned}
O_+ &= \{(h, m) \in \mathbb{R}^2 : h > 0\}, \\
O_0 &= O_+ \cup \{(0, 0)\}.
\end{aligned}
$$
For $(h, m) \in O_+$ the **velocity** is $v = m/h$ and the **wave speed** is $c = \sqrt{gh}$. The state $(0, 0)$ is called the **dry state**, and no velocity is assigned to it.

**Shallow water equations.** Let $F : O_0 \to \mathbb{R}^2$ be the function of (2)(iii) of the entry on conservation laws on $O_+$ and $(0, 0)$ at the dry state, that is,
$$
\begin{aligned}
F(h, m) &= \Bigl(m,\ \frac{m^2}{h} + \frac{gh^2}{2}\Bigr) \\
&\qquad (h > 0), \\
F(0, 0) &= (0, 0).
\end{aligned}
$$
The conservation law $\partial_2u + \partial_1(F(u)) = 0$ with this flux function is called the **shallow water equations**. The unknown function is $u = (h, m)$.

**Mechanical energy.** Define $\eta_E, q_E : O_0 \to \mathbb{R}$ on $O_+$ by
$$
\begin{aligned}
\eta_E &= \frac{m^2}{2h} + \frac{gh^2}{2} \\
&= \frac{hv^2}{2} + \frac{gh^2}{2}, \\
q_E &= \frac{m^3}{2h^2} + ghm \\
&= \frac{hv^3}{2} + gh^2v
\end{aligned}
$$
and by $0$ at the dry state. We call $\eta_E$ the **energy** and $q_E$ the **energy flux**.

**Admissible weak solutions.** Let $0 < T \le \infty$, and let $E_T$, $G_T$, $\mathfrak{B}_T$ be as in the entry on bounded functions continuous in time. If $u : E_T \to O_0$ is a weak solution of the shallow water equations, $\eta_E(u), q_E(u) \in \mathfrak{B}_T$, and
$$
\int_{G_T} \bigl(\eta_E(u)\,\partial_2\varphi + q_E(u)\,\partial_1\varphi\bigr) \ge 0
$$
for every $\varphi \in C_c^1(G_T)$ with $\varphi \ge 0$, then $u$ is called an **admissible weak solution**. This is the condition that energy is created nowhere. For a function $u = (h, m) : E_T \to O_0$ we say that the **velocity is bounded** if there is a real $V$ with $|m| \le Vh$ at every point of $E_T$.

The following hold.

1. (Characteristic speeds) $F$ is smooth on $O_+$, and its Jacobian matrix at $(h, m) \in O_+$ is
   $$
   F'(h, m) = \begin{pmatrix} 0 & 1 \\ gh - v^2 & 2v \end{pmatrix}.
   $$
   Its eigenvalues are the two distinct reals $\lambda_- = v - c$ and $\lambda_+ = v + c$, with eigenvectors $(1, \lambda_-)$ and $(1, \lambda_+)$.
2. (Riemann invariants) If $G \subseteq \mathbb{R}^2$ is open and $u : G \to O_+$ is a classical solution in $G$, then in $G$
   $$
   \begin{aligned}
   &\partial_2(v + 2c) \\
   &\quad + (v + c)\,\partial_1(v + 2c) = 0, \\
   &\partial_2(v - 2c) \\
   &\quad + (v - c)\,\partial_1(v - 2c) = 0.
   \end{aligned}
   $$
   Hence if $I$ is an interval, $\xi : I \to \mathbb{R}$ is differentiable, $(\xi(t), t) \in G$ and $\xi'(t)$ equals $v + c$ at that point, then $v + 2c$ is constant on this curve; if it equals $v - c$, then $v - 2c$ is constant.
3. (Energy)
   - (i) $\eta_E$ is strictly convex on $O_+$.
   - (ii) For $G$ and $u$ as in (2), $\partial_2(\eta_E(u)) + \partial_1(q_E(u)) = 0$ in $G$.
4. (Equations for depth and velocity) Let $G$ be open, $h, v : G \to \mathbb{R}$ continuously differentiable and $h > 0$. Then $(h, hv)$ is a classical solution of the shallow water equations exactly when in $G$
   $$
   \begin{aligned}
   \partial_2h + v\,\partial_1h + h\,\partial_1v &= 0, \\
   \partial_2v + v\,\partial_1v + g\,\partial_1h &= 0.
   \end{aligned}
   $$
5. (Near the dry state)
   - (i) If $H$, $V$ are nonnegative reals, $K_{H,V} = \{(h, m) : 0 \le h \le H,\ |m| \le Vh\}$ is a compact set contained in $O_0$, and the restrictions of $F$, $\eta_E$, $q_E$ to $K_{H,V}$ are continuous.
   - (ii) If both components of $u : E_T \to O_0$ belong to $\mathfrak{B}_T$ and its velocity is bounded, then the two components of $F(u)$ and $\eta_E(u)$, $q_E(u)$ belong to $\mathfrak{B}_T$.
   - (iii) As a function on $O_0$, $F$ is not continuous at $(0, 0)$: $(s^2, s) \to (0, 0)$ but the second component of $F(s^2, s)$ tends to $1$ ($s \to 0$, $s \ne 0$).
6. (Test for admissible solutions) Let $u : E_T \to O_0$ be piecewise smooth off a closed subset $Z$ of $E_T$, let its velocity be bounded, and let every point of $G_T - Z$ have a neighbourhood in which $h > 0$ throughout or $u = (0, 0)$ throughout. Then $u$ is an admissible weak solution with initial value $u(\cdot, 0)$ exactly when the following two hold.
   - (i) $\partial_2u + \partial_1(F(u)) = 0$ in $G_T - Z$.
   - (ii) At every curve point, with $s$ the speed of the curve and $u^-$, $u^+$ the left and right values, $u^\pm \in O_0$ and
     $$
     \begin{aligned}
     &s(u^+ - u^-) \\
     &\quad = F(u^+) - F(u^-), \\
     &s\bigl(\eta_E(u^+) - \eta_E(u^-)\bigr) \\
     &\quad - \bigl(q_E(u^+) - q_E(u^-)\bigr) \\
     &\quad \ge 0.
     \end{aligned}
     $$

   The left side of the last inequality is called the **energy loss rate** of the jump. If $u^+ = u^-$ both relations hold automatically.
7. (Reflection) If $u = (h, m)$ is a weak solution on $E_T$ with initial value $f = (f_1, f_2)$, then the function with value $(h(-x, t), -m(-x, t))$ at $(x, t)$ is a weak solution with initial value $(f_1(-x), -f_2(-x))$. If $u$ is admissible, so is this function.
:::

## 직관

바닥이 평평한 수로에 물이 얕게 고여 있다고 합시다. 모형은 두 가지를 가정합니다. 물은 깊이와 관계없이 한 단면에서 같은 속도 $v$로 옆으로 움직이고, 물속의 압력은 멈춘 물과 같이 위에 얹힌 물의 무게로 정해집니다. 밀도를 $1$로 두면 너비가 $1$인 단면을 미는 힘은 깊이를 따라 압력을 더한 $gh^2/2$입니다. 첫째 식은 물의 양을 센 것입니다. 구간 안의 물은 양 끝으로 드나든 만큼만 변하고, 단면을 지나는 양은 $hv$입니다. 둘째 식은 운동량을 센 것입니다. 드나드는 물이 싣고 가는 운동량 $hv \cdot v$에 단면을 미는 힘을 더했습니다. 이 가정이 맞는지는 수학이 아니라 실험이 답할 일이고, 여기서는 얻은 방정식만 다룹니다.

작은 물결은 물에 대하여 빠르기 $c = \sqrt{gh}$로 양쪽으로 퍼집니다. 물이 $v$로 흐르고 있으니 땅에서 보면 $v - c$와 $v + c$입니다. 깊은 곳의 물결이 더 빠르기 때문에 뒤의 깊은 물이 앞의 얕은 물을 따라잡아 벽처럼 서는 일이 생깁니다.

벽이 서면 물이 소용돌이치며 에너지를 잃습니다. 잃은 에너지는 열이 되고 이 모형에는 남지 않습니다. 물과 운동량은 그대로 보존되지만 에너지는 줄기만 해야 한다는 것이 허용 조건입니다. 거꾸로 에너지가 저절로 생기는 벽은 방정식의 약한 해이더라도 버립니다.

물이 없는 곳에서는 $m^2/h$가 뜻을 잃습니다. 속도가 유계이면 $m^2/h = v^2h$는 깊이와 함께 $0$으로 가므로 마른 상태의 유량을 $0$으로 정하는 것이 자연스럽습니다.

## 증명

:::idea
(4)를 먼저 보이고, 그 두 식을 더하고 빼서 (2)를, 곱하고 더해서 (3)의 (ii)를 얻는다. (6)은 랭킨–위고니오 조건의 항목에서 등식의 판정과 부등식의 판정을 각각 $u$와 에너지에 쓴 것이다.
:::

:::hint
$c^2 = gh$를 미분하면 $2c\,\partial_jc = g\,\partial_jh$이다.
:::

:::proof
"이어짐 (1)"은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 번호, "도약 (2)"는 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]의 번호이다.

**(1).** 편미분하면 $\partial_1F_2 = -m^2/h^2 + gh = gh - v^2$이고 $\partial_2F_2 = 2m/h = 2v$이다. $\lambda$가 실수일 때 이 행렬을 $(1, \lambda)$에 곱하면 $(\lambda,\ gh - v^2 + 2v\lambda)$이다. 이것이 $\lambda(1, \lambda)$인 것은 정확히 $(\lambda - v)^2 = gh$, 곧 $\lambda = v \pm c$일 때이다. $c > 0$이므로 두 값은 다르고, $2 \times 2$ 행렬의 고윳값은 많아야 둘이므로 이것이 전부이다.

**(4).** 첫째 식 $\partial_2h + \partial_1(hv) = 0$은 진술의 첫째 식을 펼친 것이다. 둘째 식의 왼쪽은
$$
\begin{aligned}
&\partial_2(hv) + \partial_1\Bigl(hv^2 + \frac{gh^2}{2}\Bigr) \\
&\quad = v\bigl(\partial_2h + \partial_1(hv)\bigr) \\
&\qquad + h\bigl(\partial_2v + v\,\partial_1v + g\,\partial_1h\bigr)
\end{aligned}
$$
이다. 첫째 식이 성립하고 $h > 0$이면 이것이 $0$인 것은 괄호 안의 둘째 것이 $0$인 것과 같다.

**(2).** $h > 0$이고 $u$가 연속미분가능하므로 $v = m/h$와 $c$도 그렇다. $c^2 = gh$에서 $2c\,\partial_jc = g\,\partial_jh$이다. (4)의 첫째 식에 $g/c$를 곱하고 $gh/c = c$를 쓰면
$$
\partial_2(2c) + v\,\partial_1(2c) + c\,\partial_1v = 0
$$
이고, 둘째 식은 $\partial_2v + v\,\partial_1v + c\,\partial_1(2c) = 0$이다. 두 식을 더하면 $\partial_2(v + 2c) + (v + c)\,\partial_1(v + 2c) = 0$이고, 둘째에서 첫째를 빼면 $\partial_2(v - 2c) + (v - c)\,\partial_1(v - 2c) = 0$이다. 곡선 $(\xi(t), t)$ 위에서의 값을 $t$로 미분하면 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 이 식의 왼쪽이므로 $0$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 일정하다.

**(3).** (i) $\eta_E$의 이계 편도함수는 $\partial_1\partial_1\eta_E = m^2/h^3 + g$, $\partial_2\partial_1\eta_E = -m/h^2$, $\partial_2\partial_2\eta_E = 1/h$이다. 그래서 $(a, b) \in \mathbb{R}^2$에 대한 헤세 행렬의 이차형식은
$$
\begin{aligned}
&\Bigl(\frac{m^2}{h^3} + g\Bigr)a^2 - \frac{2m}{h^2}ab + \frac{b^2}{h} \\
&\quad = ga^2 + \frac{1}{h}\Bigl(b - \frac{m}{h}a\Bigr)^2
\end{aligned}
$$
이고, $(a, b) \ne (0, 0)$이면 양수이다. $O_+$는 열린 볼록집합이므로 [[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (3)에 의해 $\eta_E$는 순볼록이다.

(ii) $\eta_E = hv^2/2 + gh^2/2$와 $q_E = hv \cdot (v^2/2 + gh)$를 미분하고 정리하면
$$
\begin{aligned}
&\partial_2\eta_E + \partial_1q_E \\
&\quad = \Bigl(\frac{v^2}{2} + gh\Bigr)\bigl(\partial_2h + \partial_1(hv)\bigr) \\
&\qquad + hv\bigl(\partial_2v + v\,\partial_1v + g\,\partial_1h\bigr)
\end{aligned}
$$
이고, (4)에 의해 두 괄호가 모두 $0$이다.

**(5).** (i) $K_{H,V}$는 유계인 닫힌집합이므로 [[heine-borel-in-rn|하이네–보렐 정리]]에 의해 콤팩트이고, $h = 0$이면 $m = 0$이므로 $O_0$에 포함된다. $h > 0$인 점에서 세 함수는 연속이다. $(h, m) \in K_{H,V}$이고 $h > 0$이면 $|m| \le Vh$, $m^2/h \le V^2h$, $|m|^3/h^2 \le V^3h$이므로 $F$의 성분과 $\eta_E$, $q_E$의 절댓값은 $h$의 상수배 이하이고($h^2 \le Hh$), $(0, 0)$에서도 연속이다.

(ii) $h$는 유계이므로 $h \le H$라 하면 $u$의 값은 $K_{H,V}$에 든다. 이어짐 (1)을 콤팩트 집합 $K_{H,V}$와 (i)의 연속함수들에 쓴다.

(iii) $s \ne 0$이면 $F(s^2, s)$의 둘째 성분은 $1 + gs^4/2$이다.

**(6).** $u$는 유계이므로 $u$의 값은 어떤 $K_{H,V}$에 들고, $K_{H,V}$가 닫혀 있으므로 $u^\pm \in K_{H,V} \subseteq O_0$이다. (5)의 (i)에 의해 $F(u)$, $\eta_E(u)$, $q_E(u)$도 곡선의 양쪽에서 곡선까지 연속으로 늘어나고 그 값은 $F(u^\pm)$, $\eta_E(u^\pm)$, $q_E(u^\pm)$이다. 도약 (2)에 의해 $u$가 약한 해인 것은 정확히 (i)과 (ii)의 첫째 식이 성립할 때이다. 그렇다고 하자. $\eta_E(u)$와 $q_E(u)$는 유계이고 $E_T - Z$에서 연속이며, 가정과 (3)의 (ii)에 의해 $G_T - Z$에서 연속미분가능하고 $\partial_2(\eta_E(u)) + \partial_1(q_E(u)) = 0$이다. $u = (0, 0)$인 근방에서는 둘 다 $0$이다. 도약 (1)의 (i)과 (5)의 (ii)에 의해 $\eta_E(u), q_E(u) \in \mathfrak{B}_T$이므로, 도약 (5)의 (ii)를 $v = \eta_E(u)$, $w = q_E(u)$로 쓰면 적분 부등식은 모든 곡선점에서의 (ii)의 둘째 식과 같은 말이다.

**(7).** 새 함수를 $\tilde{u} = (\tilde{h}, \tilde{m})$으로 쓴다. $F_1(h, -m) = -F_1(h, m)$이고 $F_2(h, -m) = F_2(h, m)$이므로, 이어짐 (3)의 (i)과 (1)에 의해 $\tilde{u}$와 $F(\tilde{u})$의 성분은 $\mathfrak{B}_T$의 원소이다. $\varphi \in C_c^1(G_T)$에 대하여 $\hat{\varphi}(x, t) = \varphi(-x, t)$로 두면 $\partial_1\hat{\varphi}(x, t) = -\partial_1\varphi(-x, t)$이다. $x$를 $-x$로 바꾸면([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3)과 (5))
$$
\begin{aligned}
&\int_{G_T} \bigl(\tilde{h}\,\partial_2\varphi \\
&\qquad + F_1(\tilde{u})\,\partial_1\varphi\bigr) \\
&\quad = \int_{G_T} \bigl(h\,\partial_2\hat{\varphi} \\
&\qquad + F_1(u)\,\partial_1\hat{\varphi}\bigr) = 0, \\
&\int_{G_T} \bigl(\tilde{m}\,\partial_2\varphi \\
&\qquad + F_2(\tilde{u})\,\partial_1\varphi\bigr) \\
&\quad = -\int_{G_T} \bigl(m\,\partial_2\hat{\varphi} \\
&\qquad + F_2(u)\,\partial_1\hat{\varphi}\bigr) = 0
\end{aligned}
$$
이다. $\eta_E(h, -m) = \eta_E(h, m)$이고 $q_E(h, -m) = -q_E(h, m)$이므로 에너지의 적분도 첫째 식과 같은 꼴로 $\hat{\varphi}$의 것이 되고, $\varphi \ge 0$이면 $\hat{\varphi} \ge 0$이다.
:::

## 예시와 반례

:::example[멈춘 물과 고르게 흐르는 물]
$h$와 $v$가 상수이면 해입니다. $g = 10$, $h = 2.5$이면 $c = 5$입니다. 멈춘 물에서 물결은 양쪽으로 빠르기 $5$로 퍼집니다. 물이 $v = 3$으로 흐르면 특성 속도는 $-2$와 $8$이어서 물결이 상류로도 올라갑니다. $v = 6$이면 $1$과 $11$이어서 상류로 가는 물결이 없습니다.
:::

:::example[도약에서 잃는 에너지]
$g = 1$이고 왼쪽이 $(h, v) = (1, 3)$, 오른쪽이 $(2, 3 - \frac{\sqrt{3}}{2})$이라 합시다. $s = 3 - \sqrt{3}$이면 왼쪽에서 본 물의 속도는 $v - s = \sqrt{3}$, 오른쪽에서는 $\frac{\sqrt{3}}{2}$이고, 깊이를 곱하면 둘 다 $\sqrt{3}$입니다. 첫째 식이 맞습니다. 둘째 식은 $h(v - s)^2 + h^2/2$가 양쪽에서 같다는 것인데, $3 + \frac{1}{2}$과 $\frac{3}{2} + 2$로 같습니다. 에너지 손실률은 도약과 함께 움직이며 재면 $\sqrt{3}\bigl((\frac{3}{2} + 1) - (\frac{3}{8} + 2)\bigr) = \frac{\sqrt{3}}{8}$입니다. 양수이므로 허용됩니다.
:::

:::counterexample[속도가 한없이 커지며 마르는 상태]
$(s^2, s)$는 깊이가 $s^2$이고 속도가 $1/s$인 상태입니다. $s \to 0$이면 상태는 $(0, 0)$으로 가지만 운동량의 유량은 $1$로 갑니다. 그래서 마른 상태의 유량을 $0$으로 정한 것은 속도가 유계인 함수에서만 자연스럽습니다. (5)와 (6)이 속도가 유계라고 가정하는 까닭입니다.
:::

## 확인 질문

:::check[$h$와 $v$의 식 (4)를 보존법칙으로 보고 도약 조건을 쓰면 같은 충격파가 나오는가?]
아닙니다. 둘째 식은 $\partial_2v + \partial_1(v^2/2 + gh) = 0$으로 적을 수 있지만, 이것은 운동량이 아니라 속도를 보존하는 식입니다. 위의 예에서 $s$와 함께 움직이며 재면 $\frac{(v - s)^2}{2} + gh$가 왼쪽은 $\frac{5}{2}$, 오른쪽은 $\frac{19}{8}$로 다르므로 그 도약 조건이 깨집니다. 매끄러운 해에서 같은 방정식도 도약에서는 갈라집니다.
:::

:::check[허용되는 약한 해를 시각 $0$부터 $t_1$까지 거꾸로 돌려 $(h(x, t_1 - t), -m(x, t_1 - t))$로 바꾸면 허용되는가?]
손실률이 양수인 도약이 있으면 허용되지 않습니다. 방정식은 그대로 만족하지만 에너지 부등식의 방향이 뒤집힙니다. 물과 운동량의 식만으로는 시간의 방향을 알 수 없고, 허용 조건이 방향을 정합니다.
:::
