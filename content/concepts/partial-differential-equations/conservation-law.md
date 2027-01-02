---
title: 보존법칙과 유량함수
title_en: Conservation Law and Flux Function
aliases: [보존법칙, 유량함수, 보존꼴, conservation law, flux function, conservation form]
kind: definition
field: partial-differential-equations
msc: ["35L65", "35F25", "76A30"]
level: grad
summary: 구간 안의 양이 양 끝을 드나든 만큼만 변한다는 말을 적은 일계 편미분방정식이 보존법칙이다. 유량함수와 고전적 해를 정하고, 미분의 식이 모든 직사각형에서의 양의 계산과 같다는 것을 보인다. 교통 흐름, 버거스 방정식, 얕은 물 방정식을 이 꼴로 적는다.
requires: [open-set-in-metric-space, partial-derivative, continuously-differentiable-map, continuously-differentiable-rules, chain-rule-for-total-derivative, jacobian-matrix, riemann-integral, iterated-integrals-on-a-box, fundamental-theorem-of-calculus-first-form, partial-differential-equation, transport-equation, burgers-equation]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "장 첫머리, shock_waves.tex:3–58; Rankine-Hugoniot 절의 예 eggNonEquiv, shock_waves.tex:504–535"
    checked: original
    note: "출처는 물을 채운 관 속의 물질의 농도와 유량으로 구간 안의 양의 변화를 적고 거기서 방정식을 이끌어 낸다. (1)은 이 유도를 두 방향의 진술로 적은 것이다. 반례 '해가 같다고 보존법칙이 같은 것은 아니다'는 출처의 eggNonEquiv 와 같은 발상이다. 출처는 버거스 방정식에 u 를 곱하고 v = u²/2 로 둔다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Traffic_flow 노트북, The LWR model 절, 칸 5–9; Shallow_water 노트북, 장 첫머리와 Hyperbolic structure 절, 칸 1–2"
    checked: original
    note: "(2)의 교통 흐름과 얕은 물의 식과 가정을 확인한 곳이다. 출처의 교통 흐름은 가장 큰 밀도와 가장 큰 속도를 1 로 둔 것이고, 여기서는 두 상수를 글자로 남겼다."
  - ref: bressan-conservation-laws-past-and-future
    loc: "2.1 Hyperbolic systems, 식 (2.3) (p.2)"
    checked: original
    note: "미분을 풀어 쓴 꼴, 곧 유량함수의 야코비 행렬을 계수로 갖는 방정식을 확인한 곳이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{R}^2$의 점을 $(x, t)$로 쓰고, $x$를 위치, $t$를 시각이라 부른다. 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. 값이 $\mathbb{R}^N$에 있는 함수의 편도함수와 적분은 성분마다 잡는다. $N$은 자연수이고 $O \subseteq \mathbb{R}^N$은 공집합이 아닌 집합이다.

**보존법칙과 유량함수.** 함수 $F = (F_1, \dots, F_N) : O \to \mathbb{R}^N$에 대하여
$$
\partial_2 u + \partial_1\bigl(F(u)\bigr) = 0
$$
을 **보존법칙**(conservation law)이라 하고, $F$를 그 **유량함수**(flux function)라 한다. 여기서 $F(u)$는 점 $(x, t)$에서의 값이 $F(u(x, t))$인 함수이다. $N = 1$이면 **스칼라 보존법칙**, $N \ge 2$이면 **보존법칙의 연립**이라 한다. $F(u(x, t))$를 시각 $t$에 위치 $x$를 지나는 **유량**이라 부른다. 이것은 벡터장이 곡면을 지나는 유량이나 그래프 위의 흐름과는 다른 말이다.

**고전적 해.** $G \subseteq \mathbb{R}^2$가 [[open-set-in-metric-space|열린집합]]이라 하자. 함수 $u : G \to O$가 $G$에서 보존법칙의 **고전적 해**인 것은 정확히, $u$와 $F(u)$가 $G$에서 연속미분가능하고 $G$의 모든 점에서 위의 식이 성립할 때이다. $O$가 열린집합이고 $F$가 연속미분가능하면 $u$가 연속미분가능할 때 $F(u)$도 그렇고, 위의 식은
$$
\partial_2 u + F'(u)\,\partial_1 u = 0
$$
과 같다. $F'(s)$는 $s \in O$에서의 $F$의 [[jacobian-matrix|야코비 행렬]]이고, $N = 1$이면 실수 $F'(s)$이다.

다음이 성립한다.

1. (구간에서의 양의 계산)
   - (i) $G \subseteq \mathbb{R}^2$가 열린집합이고 $u : G \to O$와 $F(u)$가 연속미분가능하다고 하자. $u$가 $G$에서 고전적 해인 것은 정확히, $a < b$, $t_0 < t_1$이고 $[a, b] \times [t_0, t_1] \subseteq G$인 모든 실수에서
     $$
     \begin{aligned}
     &\int_a^b u(x, t_1)\,dx \\
     &\qquad - \int_a^b u(x, t_0)\,dx \\
     &\quad = \int_{t_0}^{t_1} F(u(a, t))\,dt \\
     &\qquad - \int_{t_0}^{t_1} F(u(b, t))\,dt
     \end{aligned}
     $$
     일 때이다.
   - (ii) $0 < T \le \infty$라 하자. $u$와 $F(u)$가 $\{(x, t) : 0 \le t < T\}$에서 연속이고 $\{(x, t) : 0 < t < T\}$에서 $u$가 고전적 해이면, (i)의 식은 $0 = t_0 < t_1 < T$일 때도 성립한다.
2. (세 가지 모형) 다음 함수를 유량함수로 하는 보존법칙을 각각의 이름으로 부른다.
   - (i) (교통 흐름) $v_m$, $\rho_m$이 양의 실수이고 $N = 1$, $O = \mathbb{R}$이며 $F(\rho) = v_m\rho\,(1 - \rho/\rho_m)$이다. $F'(\rho) = v_m(1 - 2\rho/\rho_m)$이고, $F$의 가장 큰 값은 $\rho = \rho_m/2$에서의 $v_m\rho_m/4$이다.
   - (ii) (버거스 방정식) $N = 1$, $O = \mathbb{R}$이고 $F(s) = \frac{1}{2}s^2$이다.
   - (iii) (얕은 물 방정식) $g$가 양의 실수이고 $N = 2$, $O = \{(h, m) \in \mathbb{R}^2 : 0 < h\}$이며
     $$
     F(h, m) = \Bigl(m, \frac{m^2}{h} + \frac{g h^2}{2}\Bigr)
     $$
     이다.
3. (앞에서 배운 방정식) $N = 1$, $O = \mathbb{R}$이고 $G \subseteq \mathbb{R}^2$가 열린집합이라 하자.
   - (i) $c$가 실수이고 $F(s) = cs$이면, $G$에서의 고전적 해는 정확히 [[transport-equation|수송방정식]] $\partial_2 u + c\,\partial_1 u = 0$의 해이다.
   - (ii) $F(s) = \frac{1}{2}s^2$이면, $G$에서의 고전적 해는 정확히 [[burgers-equation|버거스 방정식]] $\partial_2 u + u\,\partial_1 u = 0$의 해이다.
4. (연립) $N$이 무엇이든 (1)은 성분 $i$마다의 식 $N$개이다. 곧 $u$가 고전적 해인 것은 정확히 $u$와 $F(u)$가 연속미분가능하고 모든 $i$에서 $\partial_2 u_i + \partial_1(F_i(u)) = 0$일 때이다. $F$에 상수벡터를 더해도 고전적 해는 바뀌지 않는다.
:::

:::english
Write points of $\mathbb{R}^2$ as $(x, t)$ and call $x$ the position and $t$ the time. Partial derivatives and continuous differentiability are as in the earlier entries. Partial derivatives and integrals of functions with values in $\mathbb{R}^N$ are taken componentwise. Let $N$ be a natural number and $O \subseteq \mathbb{R}^N$ a nonempty set.

**Conservation law and flux function.** For a function $F = (F_1, \dots, F_N) : O \to \mathbb{R}^N$,
$$
\partial_2 u + \partial_1\bigl(F(u)\bigr) = 0
$$
is called a **conservation law** and $F$ its **flux function**. Here $F(u)$ is the function with value $F(u(x, t))$ at the point $(x, t)$. For $N = 1$ it is called a **scalar conservation law**, for $N \ge 2$ a **system of conservation laws**. We call $F(u(x, t))$ the **flux** through the position $x$ at time $t$. This differs from the flux of a vector field through a surface and from flows on graphs.

**Classical solution.** Let $G \subseteq \mathbb{R}^2$ be open. A function $u : G \to O$ is a **classical solution** of the conservation law on $G$ exactly when $u$ and $F(u)$ are continuously differentiable on $G$ and the equation above holds at all points of $G$. If $O$ is open and $F$ is continuously differentiable, then $F(u)$ is continuously differentiable whenever $u$ is, and the equation is the same as
$$
\partial_2 u + F'(u)\,\partial_1 u = 0,
$$
where $F'(s)$ is the Jacobian matrix of $F$ at $s \in O$, and the real number $F'(s)$ if $N = 1$.

The following hold.

1. (Balance on intervals)
   - (i) Let $G \subseteq \mathbb{R}^2$ be open and let $u : G \to O$ and $F(u)$ be continuously differentiable. Then $u$ is a classical solution on $G$ exactly when for all real numbers with $a < b$, $t_0 < t_1$ and $[a, b] \times [t_0, t_1] \subseteq G$
     $$
     \begin{aligned}
     &\int_a^b u(x, t_1)\,dx \\
     &\qquad - \int_a^b u(x, t_0)\,dx \\
     &\quad = \int_{t_0}^{t_1} F(u(a, t))\,dt \\
     &\qquad - \int_{t_0}^{t_1} F(u(b, t))\,dt.
     \end{aligned}
     $$
   - (ii) Let $0 < T \le \infty$. If $u$ and $F(u)$ are continuous on $\{(x, t) : 0 \le t < T\}$ and $u$ is a classical solution on $\{(x, t) : 0 < t < T\}$, then the equation in (i) also holds for $0 = t_0 < t_1 < T$.
2. (Three models) The conservation laws with the following flux functions are called by the names given.
   - (i) (Traffic flow) $v_m$, $\rho_m$ are positive real numbers, $N = 1$, $O = \mathbb{R}$ and $F(\rho) = v_m\rho\,(1 - \rho/\rho_m)$. Then $F'(\rho) = v_m(1 - 2\rho/\rho_m)$, and the largest value of $F$ is $v_m\rho_m/4$, taken at $\rho = \rho_m/2$.
   - (ii) (Burgers' equation) $N = 1$, $O = \mathbb{R}$ and $F(s) = \frac{1}{2}s^2$.
   - (iii) (Shallow water equations) $g$ is a positive real number, $N = 2$, $O = \{(h, m) \in \mathbb{R}^2 : 0 < h\}$ and
     $$
     F(h, m) = \Bigl(m, \frac{m^2}{h} + \frac{g h^2}{2}\Bigr).
     $$
3. (Equations met before) Let $N = 1$, $O = \mathbb{R}$ and let $G \subseteq \mathbb{R}^2$ be open.
   - (i) If $c$ is a real number and $F(s) = cs$, the classical solutions on $G$ are exactly the solutions of the transport equation $\partial_2 u + c\,\partial_1 u = 0$.
   - (ii) If $F(s) = \frac{1}{2}s^2$, the classical solutions on $G$ are exactly the solutions of Burgers' equation $\partial_2 u + u\,\partial_1 u = 0$.
4. (Systems) For every $N$, (1) consists of $N$ equations, one for each component $i$. Thus $u$ is a classical solution exactly when $u$ and $F(u)$ are continuously differentiable and $\partial_2 u_i + \partial_1(F_i(u)) = 0$ for all $i$. Adding a constant vector to $F$ does not change the classical solutions.
:::

## 직관

곧은 길을 따라 무엇인가가 퍼져 있다고 합시다. $u(x, t)$는 시각 $t$에 위치 $x$에서의 밀도이고, 구간 $[a, b]$ 안의 양은 $\int_a^b u(x, t)\,dx$입니다. 도중에 생기거나 사라지는 것이 없으면 이 양은 양 끝을 지나 드나드는 것으로만 변합니다. $a$를 지나 단위시간에 오른쪽으로 가는 양에서 $b$를 지나 오른쪽으로 가는 양을 뺀 것이 늘어나는 빠르기입니다. 이것이 (1)의 식입니다.

여기까지는 셈이고, 보존법칙에는 가정이 하나 더 들어갑니다. 지나는 양이 그 자리의 밀도만으로 정해진다는 것입니다. 교통 흐름이라면 자동차의 속도가 그 자리의 밀도 $\rho$만의 함수 $V(\rho)$라고 보는 것이고, 지나는 양은 $\rho V(\rho)$입니다. 길이 비어 있으면 $v_m$으로 달리고 꽉 차면 멈춘다고 하여 $V(\rho) = v_m(1 - \rho/\rho_m)$으로 두면 (2)의 (i)이 나옵니다. 실제의 운전자는 앞을 내다보고 늦게 반응하므로 이것은 물리 법칙이 아니라 모형입니다. 얕은 물의 식에서 $h$는 물의 깊이, $m$은 깊이에 속도를 곱한 것입니다. 첫 식은 물의 양, 둘째 식은 운동량의 계산이고, 물의 속도가 깊이 방향으로 일정하며 바닥이 평평하고 마찰이 없다고 가정한 것입니다.

미분을 풀어 쓴 꼴 $\partial_2 u + F'(u)\,\partial_1 u = 0$은 값 $s$가 빠르기 $F'(s)$로 움직인다고 읽을 수 있습니다. 교통 흐름에서 $F'(\rho) = v_m(1 - 2\rho/\rho_m)$은 자동차의 속도 $V(\rho)$보다 작습니다($\rho > 0$일 때). 밀도가 $\rho_m/2$보다 크면 음수여서, 자동차는 앞으로 가는데 막힌 상태는 뒤로 번집니다.

## 증명

:::idea
직사각형에서 $\partial_2 u + \partial_1(F(u))$를 적분하면, 미적분의 기본정리에 의해 (1)의 식의 왼쪽에서 오른쪽을 뺀 것이 된다. 연속함수의 적분이 모든 직사각형에서 $0$이면 그 함수는 $0$이다.
:::

:::hint
연속함수 $q$가 점 $p$에서 양수이면, $p$를 안에 둔 작은 직사각형에서 $q$의 적분은 양수이다.
:::

:::proof
성분마다 보면 되므로 $u_i$를 $u$, $F_i(u)$를 $w$로 쓴다. 이 두 함수가 연속미분가능하다는 것만 쓴다.

**고전적 해의 둘째 꼴.** $O$가 열린집합이고 $F$와 $u$가 연속미분가능하면 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]과 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]에 의해 $F(u)$도 연속미분가능하고 $\partial_1(F(u)) = F'(u)\,\partial_1 u$이다.

**(1).** (i) $q = \partial_2 u + \partial_1 w$라 하자. $q$는 $G$에서 연속이다. $B = [a, b] \times [t_0, t_1] \subseteq G$이면 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (2)에 의해 $\partial_2 u$는 $t$로 먼저, $\partial_1 w$는 $x$로 먼저 적분해도 되므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]에 의해
$$
\begin{aligned}
&\int_B q = \int_a^b \bigl(u(x, t_1) - u(x, t_0)\bigr)\,dx \\
&\quad + \int_{t_0}^{t_1} \bigl(w(b, t) - w(a, t)\bigr)\,dt
\end{aligned}
$$
이다. 곧 (i)의 식은 $\int_B q = 0$과 같은 말이다. $q = 0$이면 모든 $B$에서 성립한다. 거꾸로 어떤 $p \in G$에서 $q(p) \ne 0$이면, $p$를 안에 두고 $G$에 포함되는 직사각형 $B$ 가운데 그 위에서 $q$가 $q(p)$와 같은 부호이고 $|q| \ge \frac{1}{2}|q(p)|$인 것이 있다. 그러면 $\int_B q \ne 0$이므로 식이 깨진다.

(ii) $0 < t_0' < t_1$이면 (i)의 식이 $t_0'$에서 성립한다. $u$와 $w$는 콤팩트 집합 $[a, b] \times [0, t_1]$에서 연속이므로 고르게 연속이고 유계이다. 그래서 $t_0' \to 0$일 때 $\int_a^b u(x, t_0')\,dx \to \int_a^b u(x, 0)\,dx$이고, 시각에 대한 적분은 $[0, t_1]$ 위의 적분으로 간다.

**(2).** (i) $F(\rho) = \frac{v_m\rho_m}{4} - \frac{v_m}{\rho_m}\bigl(\rho - \frac{\rho_m}{2}\bigr)^2$이다. (ii)와 (iii)에는 증명할 것이 없다.

**(3).** 두 경우 모두 $F$가 연속미분가능하므로, 고전적 해는 정확히 연속미분가능하고 $\partial_2 u + F'(u)\,\partial_1 u = 0$을 만족하는 함수이다. $F'(s)$는 각각 $c$와 $s$이고, 두 방정식의 해의 정의는 [[partial-differential-equation|편미분방정식과 고전적 해]]에 따라 연속미분가능하고 식을 만족하는 것이다.

**(4).** 첫 문장은 정의를 성분으로 적은 것이다. 상수를 더해도 $\partial_1(F(u))$와 $F(u)$의 연속미분가능성은 바뀌지 않는다.
:::

## 예시와 반례

:::example[교통 흐름의 일정한 해와 움직이는 상태]
$\rho$가 상수 $\rho_0$이면 (2)의 (i)의 고전적 해입니다. $v_m = \rho_m = 1$이고 밀도가 $\rho_0$에서 조금 벗어난 상태를 $\rho = \rho_0 + \varepsilon w$로 적어 $\varepsilon^2$의 항을 버리면 $\partial_2 w + (1 - 2\rho_0)\,\partial_1 w = 0$이 남습니다. $\rho_0 = \frac{3}{4}$이면 자동차의 속도는 $V(\rho_0) = \frac{1}{4}$이지만 작은 변화는 빠르기 $-\frac{1}{2}$로, 곧 뒤로 움직입니다. 항을 버렸으므로 이것은 증명이 아니라 짐작입니다.
:::

:::example[양의 계산을 직접 해 보기]
$F(s) = \frac{1}{2}s^2$이고 $t > 0$에서 $u(x, t) = x/t$라 합시다. $\partial_2 u + u\,\partial_1 u = -x/t^2 + (x/t)(1/t) = 0$이므로 고전적 해입니다. $[0, 1] \times [1, 2]$에서 (1)의 왼쪽은 $\frac{1}{4} - \frac{1}{2} = -\frac{1}{4}$이고, 오른쪽은 $0 - \int_1^2 \frac{1}{2t^2}\,dt = -\frac{1}{4}$입니다.
:::

:::counterexample[보존법칙이 아닌 일계 방정식]
$\partial_2 u + \partial_1 u = -u$에서는 곳마다 그 자리의 밀도에 비례하여 양이 사라집니다. $u(x, t) = e^{-t}$가 해인데, $[a, b]$의 양 끝을 지나는 유량은 같지만 $\int_a^b u(x, t)\,dx = (b - a)e^{-t}$은 줄어듭니다. (1)의 식이 성립하지 않습니다.
:::

:::counterexample[해가 같다고 보존법칙이 같은 것은 아니다]
$u > 0$이고 연속미분가능하면 $\partial_2 u + u\,\partial_1 u = 0$인 것과 $\partial_2(u^2) + \partial_1\bigl(\frac{2}{3}u^3\bigr) = 0$인 것은 같은 말입니다. 뒤의 식은 앞의 식에 $2u$를 곱한 것이기 때문입니다. 그러나 앞의 식이 보존한다고 말하는 양은 $u$이고 뒤의 식에서는 $u^2$입니다. 해가 연속미분가능할 때는 두 양이 모두 보존되지만, 뛰는 곳이 생기면 둘 가운데 어느 것을 보존할지에 따라 해가 달라집니다.
:::

## 확인 질문

:::check[$F$가 상수함수이면 $G = \mathbb{R}^2$에서 고전적 해는 무엇인가?]
$\partial_1(F(u)) = 0$이므로 $\partial_2 u = 0$입니다. 곧 $u(x, t) = f(x)$이고 $f$는 연속미분가능한 함수입니다. 아무것도 흐르지 않으므로 밀도가 시각에 따라 변하지 않습니다.
:::

:::check[교통 흐름에서 밀도가 $0$이거나 $\rho_m$이면 유량은 얼마이고, 그 까닭은 무엇인가?]
둘 다 $0$입니다. 밀도가 $0$이면 지나갈 자동차가 없고, $\rho_m$이면 자동차의 속도 $v_m(1 - \rho/\rho_m)$이 $0$입니다. 유량은 그 사이의 $\rho_m/2$에서 가장 큽니다.
:::
