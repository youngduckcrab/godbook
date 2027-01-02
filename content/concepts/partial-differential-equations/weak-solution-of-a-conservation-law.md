---
title: 보존법칙의 약한 해
title_en: Weak Solution of a Conservation Law
aliases: [보존법칙의 약한 해, 시각 구간 꼴, weak solution of a conservation law, distributional solution]
kind: definition
field: partial-differential-equations
msc: ["35D30", "35L65", "35L67"]
level: grad
summary: 보존법칙에 시험함수를 곱해 적분한 식으로, 뛰는 곳이 있는 유계함수에도 통하는 약한 해를 정한다. 두 시각 사이의 적분식과 같은 말이라는 것, 미분가능한 곳에서는 보통의 해와 같다는 것, 시각을 이어 붙이거나 극한을 취해도 약한 해로 남는다는 것을 증명한다.
requires: [conservation-law, integrable-functions-continuous-in-time, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, square-integrable-functions-on-an-open-set, continuously-differentiable-map, mollification-in-l2, mollification-of-integrable-functions, fundamental-theorem-of-calculus-second-form, smooth-bump-functions, compact-space, iterated-integrals-on-a-box, fundamental-theorem-of-calculus-first-form, null-set-in-rn, open-set-in-metric-space]
proof: full
sources:
  - ref: bressan-conservation-laws-past-and-future
    loc: "2.2 Weak solutions, Definition 2.1 (p.3), Definition 2.2 (p.3–4)"
    checked: original
    note: "정의는 Definition 2.2 의 꼴이다. 출처도 시험함수를 시각이 0 보다 크고 T 보다 작은 영역에서 잡고, 초깃값은 L¹ 에 값을 갖는 연속사상의 시각 0 에서의 값으로 준다. 이 항목은 L¹ 대신 시각에 이어지는 유계함수를 쓴다. (1)–(8)의 진술의 꼴과 증명은 이 사이트에서 썼다."
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Definition 19.2, Remark 19.2 (인쇄 p.125)"
    checked: original
    note: "출처는 시각 0 까지 0 이 아닌 시험함수를 쓰고 초깃값을 경계의 적분으로 넣는다. (1)의 마지막 식이 그 꼴이다. Remark 19.2 의 1은 C¹ 이고 유계인 함수에서 약한 해와 고전적 해가 같다는 것으로 (2)에 해당한다."
  - ref: dionne-partial-differential-equations
    loc: "Strong Solutions 절, shock_waves.tex:160–284 (정의는 168–180)"
    checked: original
    note: "출처는 같은 적분식을 만족하는 가측함수를 strong solution 이라 부르고, 매끄러운 함수에서 방정식과 같은 말임을 부분적분으로 보인다. (2)의 부분적분이 그 계산이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N$은 자연수, $O \subseteq \mathbb{R}^N$은 공집합이 아닌 집합이고 $F = (F_1, \dots, F_N) : O \to \mathbb{R}^N$은 [[conservation-law|보존법칙]]
$$
\partial_2 u + \partial_1\bigl(F(u)\bigr) = 0
$$
의 유량함수이다. $T$는 양의 실수이거나 $\infty$이고, $E_T$, $G_T$, 시각에 이어지는 유계함수의 집합 $\mathfrak{B}_T$, 단면 $u(\cdot, t)$, 거의 같다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. 값이 $O$에 있는 함수 $u$에 대하여 $F_i \circ u$를 $F_i(u)$로도 쓴다. 시험함수의 집합 $C_c^1(G)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이고, $G_T$의 시험함수는 필요하면 $0$으로 늘여 $\mathbb{R}^2$의 함수로 본다. $f = (f_1, \dots, f_N) : \mathbb{R} \to O$는 모든 성분이 유계이고 상자마다 적분가능한 함수이다.

**약한 해.** 함수 $u = (u_1, \dots, u_N) : E_T \to O$가 다음 넷을 만족하면 $u$를 초깃값이 $f$인 $E_T$ 위의 **약한 해**(weak solution)라 한다.

- (가) 모든 $i$에서 $u_i \in \mathfrak{B}_T$이다. 곧 $u$는 시각에 이어지는 유계함수이다.
- (나) 모든 $i$에서 $F_i(u) \in \mathfrak{B}_T$이다.
- (다) 모든 실수 $x$에서 $u(x, 0) = f(x)$이다.
- (라) 모든 $\varphi \in C_c^1(G_T)$와 모든 $i$에서
  $$
  \int_{G_T} \bigl(u_i\,\partial_2\varphi + F_i(u)\,\partial_1\varphi\bigr) = 0
  $$
  이다.

(라)의 피적분함수는 콤팩트 집합 밖에서 $0$이므로 적분이 정해진다. $F$가 연속이고 $u$의 값이 모두 $O$에 포함되는 [[compact-space|콤팩트 집합]] 하나에 들면 (나)는 (가)에서 나온다. 특히 $N = 1$, $O = \mathbb{R}$이고 $F$가 연속이면 (나)를 따로 확인할 필요가 없다. 여기서 약한 해는 $E_T$의 점마다 값이 있는 함수이고, 소볼레프 공간의 원소로 정하는 타원형 방정식의 약한 해와는 다른 말이다.

다음이 성립한다. $f$, $u$의 뜻은 위와 같고 $i$는 $1$부터 $N$까지의 자연수이다.

1. (**시각 구간 꼴**) $u : E_T \to O$가 (가), (나), (다)를 만족한다고 하자. (라)가 성립하는 것은 정확히, $0 \le t_0 < t_1 < T$인 모든 $t_0$, $t_1$과 모든 $\varphi \in C_c^1(\mathbb{R}^2)$와 모든 $i$에서
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} u_i(x, t_1)\varphi(x, t_1)\,dx \\
   &\qquad - \int_{\mathbb{R}} u_i(x, t_0)\varphi(x, t_0)\,dx \\
   &\quad = \int_{t_0}^{t_1}\!\int_{\mathbb{R}} \bigl(u_i\,\partial_2\varphi \\
   &\qquad\qquad + F_i(u)\,\partial_1\varphi\bigr)\,dx\,dt
   \end{aligned}
   $$
   일 때이다. 특히 $u$가 약한 해이고 $\varphi \in C_c^1(\mathbb{R}^2)$가 어떤 $t_1 < T$에 대하여 $t \ge t_1$인 모든 점에서 $0$이면
   $$
   \begin{aligned}
   &\int_{G_T} \bigl(u_i\,\partial_2\varphi + F_i(u)\,\partial_1\varphi\bigr) \\
   &\quad + \int_{\mathbb{R}} f_i(x)\varphi(x, 0)\,dx = 0
   \end{aligned}
   $$
   이다.
2. (미분가능한 곳에서는 보통의 해)
   - (i) $G \subseteq G_T$가 [[open-set-in-metric-space|열린집합]]이고 $v, w : G \to \mathbb{R}$가 [[continuously-differentiable-map|연속미분가능]]하면 모든 $\varphi \in C_c^1(G)$에서
     $$
     \begin{aligned}
     &\int_G (v\,\partial_2\varphi + w\,\partial_1\varphi) \\
     &\quad = -\int_G (\partial_2 v + \partial_1 w)\varphi
     \end{aligned}
     $$
     이다. 모든 $\varphi \in C_c^1(G)$에서 왼쪽이 $0$인 것은 정확히 $G$의 모든 점에서 $\partial_2 v + \partial_1 w = 0$일 때이다.
   - (ii) $u$가 약한 해이고 $u_i$와 $F_i(u)$가 열린집합 $G \subseteq G_T$에서 연속미분가능하면 $G$에서 $\partial_2 u_i + \partial_1(F_i(u)) = 0$이다.
   - (iii) $u : E_T \to O$와 $F(u)$가 $E_T$에서 유계이고 연속이며 $G_T$에서 연속미분가능하고, $G_T$에서 $\partial_2 u + \partial_1(F(u)) = 0$이면, $u$는 초깃값이 $u(\cdot, 0)$인 약한 해이다.
3. (시각에 대한 립시츠 어림) $u$가 약한 해이고 $\varphi \in C_c^1(\mathbb{R})$이며 $0 \le t_0 \le t_1 < T$이면
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} \bigl(u_i(x, t_1) - u_i(x, t_0)\bigr)\varphi(x)\,dx \\
   &= \int_{t_0}^{t_1}\!\int_{\mathbb{R}} F_i(u(x, t))\varphi'(x)\,dx\,dt
   \end{aligned}
   $$
   이고, 이 값의 절댓값은 $\sup|F_i(u)| \cdot \int_{\mathbb{R}} |\varphi'| \cdot (t_1 - t_0)$ 이하이다.
4. (시각을 자르고 이어 붙이기)
   - (i) $u$가 약한 해이고 $x_0 \in \mathbb{R}$, $s \in [0, T)$이면, $(x, t)$에서의 값이 $u(x + x_0, t + s)$인 함수는 초깃값이 $u(\cdot + x_0, s)$인 $E_{T - s}$ 위의 약한 해이다($\infty - s = \infty$).
   - (ii) $u$가 초깃값이 $f$인 $E_T$ 위의 약한 해이고 $0 < s < T$라 하자. $w$가 $E_{T''}$ 위의 약한 해이고 $w(\cdot, 0)$이 $u(\cdot, s)$와 거의 같으면, $t < s$일 때 $u(x, t)$, $s \le t < s + T''$일 때 $w(x, t - s)$로 정한 함수는 초깃값이 $f$인 $E_{s + T''}$ 위의 약한 해이다.
5. (연립과 스칼라) $N = 1$이면 위의 정의는 식 하나이다. $N \ge 2$일 때의 (라)는 성분마다의 식 $N$개를 함께 요구하는 것이고, (1)–(4)와 (6)–(8)은 모든 $N$에서 성립한다.
6. (거의 같은 함수) $u$가 초깃값이 $f$인 약한 해이고, $v : E_T \to O$의 모든 성분과 모든 $F_i(v)$가 $\mathfrak{B}_T$의 원소이며 $v$가 $u$와 거의 같으면, $v$는 초깃값이 $v(\cdot, 0)$인 약한 해이고 $v(\cdot, 0)$은 $f$와 거의 같다.
7. (극한) $u : E_T \to O$가 (가), (나), (다)를 만족한다고 하자. $(u^{(m)})$이 $E_T$ 위의 약한 해의 열이고(초깃값은 달라도 된다), $G_T$에 포함되는 모든 비퇴화 닫힌 상자 $B$와 모든 $i$에서 $m \to \infty$일 때 $\int_B |u^{(m)}_i - u_i| \to 0$이고 $\int_B |F_i(u^{(m)}) - F_i(u)| \to 0$이면, $u$는 초깃값이 $f$인 약한 해이다.
8. (위치로만 매끄럽게 한 해) $u$가 약한 해이고 $\varepsilon > 0$이라 하자. $h \in \mathfrak{B}_T$의 단면을 [[mollification-of-integrable-functions|상자마다 적분가능한 함수의 평행이동과 매끄럽게 하기]]의 (5)에 따라 매끄럽게 한 함수를 $h^\varepsilon$으로 쓴다. 모든 $i$에서 $u_i^\varepsilon$은 $E_T$에서 연속이고 $G_T$에서 연속미분가능하며, $G_T$의 모든 점에서
   $$
   \partial_2\bigl(u_i^\varepsilon\bigr) + \partial_1\bigl(F_i(u)^\varepsilon\bigr) = 0
   $$
   이다.
:::

:::english
Let $N$ be a natural number, $O \subseteq \mathbb{R}^N$ a nonempty set, and let $F = (F_1, \dots, F_N) : O \to \mathbb{R}^N$ be the flux function of the conservation law
$$
\partial_2 u + \partial_1\bigl(F(u)\bigr) = 0.
$$
Let $T$ be a positive real number or $\infty$. The sets $E_T$, $G_T$, the set $\mathfrak{B}_T$ of bounded functions continuous in time, slices $u(\cdot, t)$ and the term almost equal are as in the entry on bounded functions continuous in time. For a function $u$ with values in $O$ we also write $F_i(u)$ for $F_i \circ u$. The set $C_c^1(G)$ of test functions is as in the entry on square-integrable functions on an open set, and test functions on $G_T$ are extended by $0$ to $\mathbb{R}^2$ when needed. Let $f = (f_1, \dots, f_N) : \mathbb{R} \to O$ be a function all of whose components are bounded and integrable on every box.

**Weak solution.** A function $u = (u_1, \dots, u_N) : E_T \to O$ is called a **weak solution** on $E_T$ with initial value $f$ if it satisfies the following four conditions.

- (a) $u_i \in \mathfrak{B}_T$ for all $i$; that is, $u$ is a bounded function continuous in time.
- (b) $F_i(u) \in \mathfrak{B}_T$ for all $i$.
- (c) $u(x, 0) = f(x)$ for all real $x$.
- (d) For all $\varphi \in C_c^1(G_T)$ and all $i$,
  $$
  \int_{G_T} \bigl(u_i\,\partial_2\varphi + F_i(u)\,\partial_1\varphi\bigr) = 0.
  $$

The integrand in (d) vanishes outside a compact set, so the integral is defined. If $F$ is continuous and all values of $u$ lie in one compact set contained in $O$, then (b) follows from (a). In particular, if $N = 1$, $O = \mathbb{R}$ and $F$ is continuous, (b) need not be checked separately. A weak solution here is a function with a value at each point of $E_T$; the term differs from weak solutions of elliptic equations, which are elements of a Sobolev space.

The following hold. Here $f$, $u$ are as above and $i$ runs over the natural numbers from $1$ to $N$.

1. (**Time-interval form**) Let $u : E_T \to O$ satisfy (a), (b), (c). Then (d) holds exactly when for all $t_0$, $t_1$ with $0 \le t_0 < t_1 < T$, all $\varphi \in C_c^1(\mathbb{R}^2)$ and all $i$
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} u_i(x, t_1)\varphi(x, t_1)\,dx \\
   &\qquad - \int_{\mathbb{R}} u_i(x, t_0)\varphi(x, t_0)\,dx \\
   &\quad = \int_{t_0}^{t_1}\!\int_{\mathbb{R}} \bigl(u_i\,\partial_2\varphi \\
   &\qquad\qquad + F_i(u)\,\partial_1\varphi\bigr)\,dx\,dt.
   \end{aligned}
   $$
   In particular, if $u$ is a weak solution and $\varphi \in C_c^1(\mathbb{R}^2)$ vanishes at all points with $t \ge t_1$ for some $t_1 < T$, then
   $$
   \begin{aligned}
   &\int_{G_T} \bigl(u_i\,\partial_2\varphi + F_i(u)\,\partial_1\varphi\bigr) \\
   &\quad + \int_{\mathbb{R}} f_i(x)\varphi(x, 0)\,dx = 0.
   \end{aligned}
   $$
2. (Ordinary solutions where differentiable)
   - (i) If $G \subseteq G_T$ is open and $v, w : G \to \mathbb{R}$ are continuously differentiable, then for all $\varphi \in C_c^1(G)$
     $$
     \begin{aligned}
     &\int_G (v\,\partial_2\varphi + w\,\partial_1\varphi) \\
     &\quad = -\int_G (\partial_2 v + \partial_1 w)\varphi.
     \end{aligned}
     $$
     The left-hand side is $0$ for all $\varphi \in C_c^1(G)$ exactly when $\partial_2 v + \partial_1 w = 0$ at all points of $G$.
   - (ii) If $u$ is a weak solution and $u_i$ and $F_i(u)$ are continuously differentiable on an open set $G \subseteq G_T$, then $\partial_2 u_i + \partial_1(F_i(u)) = 0$ on $G$.
   - (iii) If $u : E_T \to O$ and $F(u)$ are bounded and continuous on $E_T$, continuously differentiable on $G_T$, and $\partial_2 u + \partial_1(F(u)) = 0$ on $G_T$, then $u$ is a weak solution with initial value $u(\cdot, 0)$.
3. (Lipschitz estimate in time) If $u$ is a weak solution, $\varphi \in C_c^1(\mathbb{R})$ and $0 \le t_0 \le t_1 < T$, then
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} \bigl(u_i(x, t_1) - u_i(x, t_0)\bigr)\varphi(x)\,dx \\
   &= \int_{t_0}^{t_1}\!\int_{\mathbb{R}} F_i(u(x, t))\varphi'(x)\,dx\,dt,
   \end{aligned}
   $$
   and the absolute value of this number is at most $\sup|F_i(u)| \cdot \int_{\mathbb{R}} |\varphi'| \cdot (t_1 - t_0)$.
4. (Cutting and gluing in time)
   - (i) If $u$ is a weak solution, $x_0 \in \mathbb{R}$ and $s \in [0, T)$, then the function with value $u(x + x_0, t + s)$ at $(x, t)$ is a weak solution on $E_{T - s}$ with initial value $u(\cdot + x_0, s)$ (where $\infty - s = \infty$).
   - (ii) Let $u$ be a weak solution on $E_T$ with initial value $f$ and $0 < s < T$. If $w$ is a weak solution on $E_{T''}$ and $w(\cdot, 0)$ is almost equal to $u(\cdot, s)$, then the function equal to $u(x, t)$ for $t < s$ and to $w(x, t - s)$ for $s \le t < s + T''$ is a weak solution on $E_{s + T''}$ with initial value $f$.
5. (Systems and scalar laws) If $N = 1$ the definition is a single equation. For $N \ge 2$ condition (d) requires the $N$ componentwise equations together, and (1)–(4) and (6)–(8) hold for every $N$.
6. (Almost equal functions) Let $u$ be a weak solution with initial value $f$, and let $v : E_T \to O$ be such that all its components and all $F_i(v)$ are elements of $\mathfrak{B}_T$ and $v$ is almost equal to $u$. Then $v$ is a weak solution with initial value $v(\cdot, 0)$, and $v(\cdot, 0)$ is almost equal to $f$.
7. (Limits) Let $u : E_T \to O$ satisfy (a), (b), (c). Let $(u^{(m)})$ be a sequence of weak solutions on $E_T$ (possibly with different initial values) such that for every nondegenerate closed box $B$ contained in $G_T$ and all $i$, as $m \to \infty$, $\int_B |u^{(m)}_i - u_i| \to 0$ and $\int_B |F_i(u^{(m)}) - F_i(u)| \to 0$. Then $u$ is a weak solution with initial value $f$.
8. (Solutions mollified in position only) Let $u$ be a weak solution and $\varepsilon > 0$. For $h \in \mathfrak{B}_T$ write $h^\varepsilon$ for the function obtained by mollifying the slices as in (5) of the entry on translation and mollification of functions integrable on every box. For all $i$ the function $u_i^\varepsilon$ is continuous on $E_T$ and continuously differentiable on $G_T$, and at all points of $G_T$
   $$
   \partial_2\bigl(u_i^\varepsilon\bigr) + \partial_1\bigl(F_i(u)^\varepsilon\bigr) = 0.
   $$
:::

## 직관

보존법칙의 해에는 뛰는 곳이 생기고, 뛰는 곳에서는 편미분이 없으므로 방정식을 쓸 수 없습니다. 그러나 보존법칙이 처음에 말하던 것은 미분이 아니라 양의 계산, 곧 구간 안의 양의 변화가 양 끝으로 드나든 양과 같다는 것이었습니다. 이 말은 적분만으로 적을 수 있습니다.

(라)는 그 계산을 모든 구간에서 한꺼번에 하는 방법입니다. 방정식에 매끄러운 함수 $\varphi$를 곱해 적분하고 부분적분하면 미분이 모두 $\varphi$로 옮겨 갑니다. 그러면 $u$에는 적분가능하다는 것만 있으면 됩니다. $\varphi$를 직사각형에서 거의 $1$인 함수로 잡으면 (라)는 그 직사각형에서의 양의 계산과 거의 같은 식이 됩니다.

초깃값은 (라)가 아니라 (다)와 (가)가 정합니다. (라)의 시험함수는 시각 $0$ 가까이에서 $0$이므로 초깃값을 보지 못합니다. $u$가 시각에 이어진다는 조건이 있어서 시각 $0$의 단면이 뒤의 시각과 묶입니다. (1)이 이 묶임을 식으로 적은 것이고, 뒤의 단원에서 두 해를 견줄 때는 거의 언제나 이 꼴을 씁니다.

## 증명

:::idea
(1)은 시험함수에, 시각 $t_0$과 $t_1$ 사이에서 $1$이고 밖에서 $0$인 매끄러운 함수를 곱해 (라)에 넣는 것이다. 이 함수의 시각에 대한 도함수는 두 시각에 몰린 핵이므로, 단면의 적분이 시각의 연속함수라는 사실에서 두 시각의 값이 나온다. 나머지는 (1)에 알맞은 시험함수를 넣거나 적분을 견주는 일이다.
:::

:::hint
$\chi_\delta(t) = \int_{-\infty}^{t} \bigl(\varrho_\delta(r - t_0) - \varrho_\delta(r - t_1)\bigr)\,dr$로 두면 $\chi_\delta$는 매끄럽고 $\chi_\delta' = \varrho_\delta(\cdot - t_0) - \varrho_\delta(\cdot - t_1)$이다.
:::

:::hint
(4)의 (ii)에서 시각 $s$를 넘는 구간은 $[t_0, s]$와 $[s, t_1]$로 나누고 (1)의 식을 더한다. 시각 $s$의 두 단면은 거의 같으므로 그 적분이 지워진다.
:::

:::proof
"[[integral-on-an-open-set|적분]] (1)"은 열린집합 위의 적분의 번호이고, "이어짐 (1)"은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 번호이다. $F$가 연속이고 $u$의 값이 콤팩트 집합 $D \subseteq O$에 들 때 (나)가 (가)에서 나온다는 것은 이어짐 (1)이다.

**(1).** $\varphi \in C_c^1(\mathbb{R}^2)$라 하고
$$
\begin{aligned}
g(t) &= \int_{\mathbb{R}} u_i(x, t)\varphi(x, t)\,dx, \\
H(t) &= \int_{\mathbb{R}} \bigl(u_i\,\partial_2\varphi \\
&\qquad + F_i(u)\,\partial_1\varphi\bigr)(x, t)\,dx
\end{aligned}
$$
로 둔다. $\varphi$와 그 편도함수는 유계인 연속함수이고 어떤 $R$에 대하여 $|x| > R$에서 $0$이다. 이어짐 (1)과 (2)에 의해 피적분함수는 $\mathfrak{B}_T$의 원소이고, $g$와 $H$는 $[0, T)$에서 유계이고 연속이며, $(0, T)$ 안의 시각 구간 위의 이차원의 적분은 이것들의 시각에 대한 적분이다.

*시각 구간 꼴에서 (라)로.* $\varphi \in C_c^1(G_T)$는 $0 < t_0 < t_1 < T$인 어떤 $t_0$, $t_1$에 대하여 $t \le t_0$과 $t \ge t_1$에서 $0$이다. 시각 구간 꼴의 왼쪽은 $0$이고 오른쪽은 (라)의 왼쪽이다.

*(라)에서 시각 구간 꼴로.* 먼저 $0 < t_0 < t_1 < T$라 하자. $\varrho_\delta$를 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 $n = 1$의 핵이라 하고, $0 < \delta < t_0$, $t_1 + \delta < T$, $2\delta \le t_1 - t_0$이 되게 한다.
$$
\begin{aligned}
&\chi_\delta(t) = \int_{-\infty}^{t} \bigl(\varrho_\delta(r - t_0) \\
&\qquad - \varrho_\delta(r - t_1)\bigr)\,dr
\end{aligned}
$$
는 매끄럽고, $[t_0 - \delta, t_1 + \delta]$ 밖에서 $0$, $[t_0 + \delta, t_1 - \delta]$에서 $1$이며, 언제나 $0$과 $1$ 사이의 값이다. 따라서 $\chi_\delta(t)\varphi(x, t)$를 $G_T$로 제한한 것은 $C_c^1(G_T)$의 원소이다. 이것을 (라)에 넣으면
$$
\int_0^{T^*} \chi_\delta H\,dt + \int_0^{T^*} \chi_\delta' g\,dt = 0
$$
이다. 여기서 $t_1 + \delta < T^* < T$이다. 첫째 적분과 $\int_{t_0}^{t_1} H$의 차이는, 길이가 $2\delta$인 두 구간에서만 피적분함수가 다르므로, $4\delta\sup|H|$ 이하이다. 둘째 적분은
$$
\begin{aligned}
&\int_0^{T^*} \varrho_\delta(t - t_0)g(t)\,dt \\
&\quad - \int_0^{T^*} \varrho_\delta(t - t_1)g(t)\,dt
\end{aligned}
$$
이고, $g$가 연속이므로 $\delta \to 0$일 때 $g(t_0) - g(t_1)$로 간다. 그래서 $g(t_1) - g(t_0) = \int_{t_0}^{t_1} H$이다. $t_0 = 0$일 때는 양수 $t_0'$에서의 식에서 $t_0' \to 0$으로 보낸다. $g$는 $0$에서 연속이고 $H$는 유계이므로 식이 $t_0 = 0$에서도 성립한다.

마지막 식은 $t_0 = 0$인 시각 구간 꼴이다. $\varphi(\cdot, t_1) = 0$이고 $t \ge t_1$에서 피적분함수가 $0$이기 때문이다.

**(2).** (i) $v\varphi$와 $w\varphi$를 $G$ 밖에서 $0$으로 늘인 함수는 제곱적분가능한 함수의 (5)에 의해 $C_c^1(\mathbb{R}^2)$의 원소이다. $\psi \in C_c^1(\mathbb{R}^2)$이면 $\psi$가 안쪽에서만 $0$이 아닌 닫힌 상자 위에서 $\partial_j\psi$를 $j$번째 변수로 먼저 적분할 수 있고([[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (2)), [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]에 의해 그 값은 $0$이므로 $\int_{\mathbb{R}^2} \partial_j\psi = 0$이다. $\partial_2(v\varphi) + \partial_1(w\varphi)$를 적분하면 식이 나온다.

$q = \partial_2 v + \partial_1 w$는 연속이다. $q = 0$이면 왼쪽은 $0$이다. 거꾸로 어떤 $p \in G$에서 $q(p) > 0$이면, $p$를 중심으로 하고 $G$에 포함되며 그 위에서 $q > 0$인 닫힌 공 $C(p, r')$이 있다. $0 < r < r'$인 [[smooth-bump-functions|범프 함수]] $\varphi$를 잡으면 $q\varphi$는 $0$ 이상이고 $p$에서 양수이며 연속이므로 적분 (7)의 (i)에 의해 $\int_G q\varphi > 0$이다. 그러면 왼쪽이 $0$이 아니다. $q(p) < 0$일 때도 같다.

(ii) $C_c^1(G)$의 원소를 $0$으로 늘이면 $C_c^1(G_T)$의 원소이므로 (라)와 (i)을 쓴다.

(iii) 이어짐 (2)의 (i)에 의해 (가)와 (나)가 성립하고, (라)는 $G = G_T$에서의 (i)이다.

**(3).** [[smooth-bump-functions|범프 함수]]의 (4)에 의해, $[t_0, t_1]$을 품는 어떤 열린집합에서 $1$이고 콤팩트 집합 밖에서 $0$인 매끄러운 $\sigma : \mathbb{R} \to \mathbb{R}$가 있다. $(x, t)$에서의 값이 $\varphi(x)\sigma(t)$인 함수를 (1)에 넣는다. $[t_0, t_1]$에서 $\sigma = 1$, $\sigma' = 0$이므로 식이 나온다($t_0 = t_1$이면 양쪽이 $0$이다). 크기의 어림은 분명하다.

**(4).** (i) 이어짐 (3)의 (i)에 의해 (가)와 (나)가 성립한다. $0 \le t_0 < t_1 < T - s$이고 $\varphi \in C_c^1(\mathbb{R}^2)$이면, $(x, t)$에서의 값이 $\varphi(x - x_0, t - s)$인 함수와 시각 $t_0 + s$, $t_1 + s$로 $u$에 (1)을 쓰고 변수를 옮기면 새 함수의 시각 구간 꼴이 나온다.

(ii) 이어 붙인 함수를 $z$라 하자. 이어짐 (3)의 (ii)에 의해 $z$의 성분은 $\mathfrak{B}_{s + T''}$의 원소이다. $w(x, 0) \ne u(x, s)$인 $x$의 집합은 모든 닫힌구간에서 영집합이므로(이어짐 (4)를 시각에 따라 바뀌지 않는 함수에 쓴 것) $F_i(w(\cdot, 0))$과 $F_i(u(\cdot, s))$도 거의 같고, 따라서 $F_i(z)$도 $\mathfrak{B}_{s + T''}$의 원소이다. $0 \le t_0 < t_1 < s + T''$이라 하자. $t_1 \le s$이면 시각 구간 꼴은 $u$의 것이고($t_1 = s$에서는 $\int w(x, 0)\varphi(x, s)\,dx = \int u(x, s)\varphi(x, s)\,dx$를 쓴다), $s \le t_0$이면 시각을 $s$만큼 옮긴 $w$의 것이다. $t_0 < s < t_1$이면 $[t_0, s]$와 $[s, t_1]$에서의 두 식을 더한다. (1)에 의해 $z$는 약한 해이다.

**(5).** 앞뒤의 증명은 모두 성분 $i$마다의 식을 다루고, $N$에 관한 조건을 쓰지 않는다.

**(6).** 이어짐 (4)의 (v)에 의해 $G_T$의 모든 닫힌 상자에서 $v \ne u$인 점의 집합은 영집합이고, $F_i(v) \ne F_i(u)$인 점은 그 집합에 든다. 적분 (6)의 (iv)에 의해 (라)의 적분은 $u$를 $v$로 바꾸어도 같다. $v(\cdot, 0)$과 $f = u(\cdot, 0)$이 거의 같다는 것은 거의 같다는 말의 뜻이다.

**(7).** $\varphi \in C_c^1(G_T)$라 하자. $\varphi$가 $0$이 아닌 점은 모두 $G_T$에 포함되는 비퇴화 닫힌 상자 $B$ 하나에 든다. 콤팩트 집합은 어떤 $[-R, R] \times [a, b]$에 포함되고 $0 < a < b < T$로 잡을 수 있기 때문이다. $u^{(m)}$의 (라)의 왼쪽과 $u$의 (라)의 왼쪽의 차이는
$$
\begin{aligned}
&\sup|\partial_2\varphi| \int_B |u^{(m)}_i - u_i| \\
&\quad + \sup|\partial_1\varphi| \int_B |F_i(u^{(m)}) - F_i(u)|
\end{aligned}
$$
이하이고 $0$으로 간다. $u^{(m)}$의 것은 $0$이므로 $u$의 것도 $0$이다.

**(8).** 평행이동과 매끄럽게 하기의 (5)에 의해 $u_i^\varepsilon$, $\partial_1(u_i^\varepsilon)$과 $q = \partial_1(F_i(u)^\varepsilon)$은 $E_T$에서 연속이다. $x$를 고정하고 $y$에서의 값이 $\varrho_\varepsilon(x - y)$인 함수를 (3)의 $\varphi$로 쓴다. 그 도함수는 $-\varrho_\varepsilon'(x - y)$이므로 $0 \le t_0 \le t_1 < T$에서
$$
\begin{aligned}
&u_i^\varepsilon(x, t_1) - u_i^\varepsilon(x, t_0) \\
&= -\int_{t_0}^{t_1}\!\int_{\mathbb{R}} \varrho_\varepsilon'(x - y) \\
&\qquad\qquad \cdot F_i(u(y, t))\,dy\,dt \\
&= -\int_{t_0}^{t_1} q(x, t)\,dt
\end{aligned}
$$
이다. $q$는 연속이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리]]에 의해 $\partial_2(u_i^\varepsilon) = -q$이고, 두 편도함수가 $G_T$에서 연속이므로 $u_i^\varepsilon$은 연속미분가능하다.
:::

## 예시와 반례

:::example[미분할 수 없는 초깃값을 나르는 수송방정식]
$N = 1$이고 $F(s) = cs$라 합시다. $f$가 유계이고 상자마다 적분가능하면 $u(x, t) = f(x - ct)$는 초깃값이 $f$인 $E_\infty$ 위의 약한 해입니다. $u \in \mathfrak{B}_\infty$라는 것은 $f$를 일정한 빠르기로 옮긴 것이기 때문입니다. $y = x - ct$로 바꾸고 $\psi(y, t) = \varphi(y + ct, t)$로 두면 $\partial_2\psi = \partial_2\varphi + c\,\partial_1\varphi$이므로
$$
\begin{aligned}
&\int_{G_\infty} u\,(\partial_2\varphi + c\,\partial_1\varphi) \\
&= \int_{\mathbb{R}} f(y)\Bigl(\int_0^\infty \partial_2\psi(y, t)\,dt\Bigr)dy = 0
\end{aligned}
$$
입니다. $f$가 미분가능하지 않으면 이 $u$는 수송방정식의 보통의 해가 아닙니다.
:::

:::example[버거스 방정식의 계단]
$F(s) = \frac{1}{2}s^2$이고 $x < t/2$이면 $u = 1$, $x \ge t/2$이면 $u = 0$이라 합시다. $u \in \mathfrak{B}_\infty$이고 $F(u) = \frac{1}{2}u$입니다. 그래서 $F$를 $\frac{1}{2}s$로 바꾸어도 (라)의 적분이 같고, 앞의 예에 의해 $u$는 약한 해입니다. 계단의 빠르기가 $\frac{1}{2}$인 것이 꼭 필요합니다. 아래의 반례에서 확인합니다.
:::

:::counterexample[빠르기가 맞지 않는 계단]
$F(s) = \frac{1}{2}s^2$이고 $c \ne \frac{1}{2}$일 때 $x < ct$이면 $u = 1$, $x \ge ct$이면 $u = 0$이라 합시다. $y = x - ct$, $\psi(y, t) = \varphi(y + ct, t)$로 두면
$$
\begin{aligned}
&\int_{G_\infty} \Bigl(u\,\partial_2\varphi + \frac{u^2}{2}\,\partial_1\varphi\Bigr) \\
&= \int_{\{y < 0,\ t > 0\}} \Bigl(\partial_2\psi + \Bigl(\frac{1}{2} - c\Bigr)\partial_1\psi\Bigr) \\
&= \Bigl(\frac{1}{2} - c\Bigr)\int_0^\infty \psi(0, t)\,dt
\end{aligned}
$$
입니다. $\psi(0, t)$의 적분이 $0$이 아닌 시험함수가 있으므로 $u$는 약한 해가 아닙니다. 계단의 양쪽에서는 상수이므로 방정식이 성립합니다. 뛰는 곳을 뺀 점마다 방정식이 성립한다는 것만으로는 약한 해가 되지 않습니다.
:::

:::counterexample[(라)만으로는 초깃값이 정해지지 않는다]
$t > 0$에서 $u = 1$이고 $t = 0$에서 $u = 0$인 함수는 모든 연속인 $F$에서 (라)를 만족합니다. 그러나 시각에 이어지는 유계함수가 아니므로 초깃값이 $0$인 약한 해가 아닙니다. (가)가 없으면 초깃값이 $0$인 "해"가 상수의 수만큼 생깁니다.
:::

## 확인 질문

:::check[$f$가 상수 $k$이면 $u = k$는 모든 보존법칙의 약한 해인가?]
그렇습니다. $u$와 $F(u)$가 상수이므로 (2)의 (iii)을 쓸 수 있습니다. 이 약한 해가 하나뿐인지는 다른 문제입니다.
:::

:::check[$u$가 약한 해이고 어떤 $R$에 대하여 $|x| > R$인 모든 점에서 $u(x, t) = 0$이면 $\int_{\mathbb{R}} u(x, t)\,dx$는 시각에 따라 어떻게 되는가?($N = 1$)]
변하지 않습니다. $[-R, R]$에서 $1$인 $\varphi \in C_c^1(\mathbb{R})$를 (3)에 넣습니다. $|x| \le R$에서는 $\varphi' = 0$이고 $|x| > R$에서는 $F(u) = F(0)$이므로 안쪽 적분은 $F(0)\int_{\mathbb{R}} \varphi' = 0$입니다. 보존법칙이라는 이름대로 전체의 양이 보존됩니다.
:::
