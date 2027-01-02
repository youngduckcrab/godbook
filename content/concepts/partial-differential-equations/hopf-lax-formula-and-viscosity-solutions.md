---
title: 호프–랙스 공식은 점성해이다
title_en: The Hopf–Lax Formula Is the Viscosity Solution
aliases: [호프-랙스 공식과 점성해, 호프–락스 공식은 점성해이다, 볼록 해밀토니안의 점성해, Hopf-Lax formula as viscosity solution, viscosity solutions with convex Hamiltonian]
kind: theorem
field: partial-differential-equations
msc: ["35D40", "35F21", "49L25"]
level: grad
summary: 볼록하고 초선형인 해밀토니안과 립시츠 초깃값에 대하여 호프–랙스 공식은 해밀턴–야코비 방정식의 점성해이고, 초깃값과의 차가 유한한 시각까지 유계인 점성해는 이것 하나뿐이다. 오목한 해밀토니안에서는 최솟값 대신 최댓값의 공식이 점성해를 준다.
requires: [hopf-lax-formula, viscosity-solution, comparison-principle-for-viscosity-solutions, semiconcavity-of-the-hopf-lax-formula, smooth-solutions-of-the-hamilton-jacobi-equation, first-order-optimality-and-normal-cone, chain-rule-along-a-curve, lipschitz-map, convex-function]
proof: full
sources:
  - ref: bernard-lax-oleinik-semigroup
    loc: "4절 Lemma 17 (p.17), Proposition 18 과 증명 (p.18), Property 19 (p.18–19), Proposition 20 과 증명 (p.19–20)"
    checked: original
    note: "출처는 C¹ 해가 작용의 최솟값으로 정한 연산자의 값과 같다는 것을 보인다. Proposition 20 은 반군 성질, 단조, C² 해와의 호환, 유계를 만족하는 연산자가 점성해를 준다는 것이고, 출처의 매끄러운 볼록 해밀토니안에서 이 연산자에 쓰면 (1)에 해당한다. 그 증명은 시험함수를 초깃값으로 한 매끄러운 해와 비교한다. 이 항목은 해밀토니안이 x 와 t 에 기대지 않는 경우에 반군의 부등식과 최소점에서의 등식을 시험함수에 바로 옮기며, 증명은 이 사이트에서 썼다."
  - ref: caginalp-minimization-solutions
    loc: "3절 Lemma 3.4 (p.9–11), Theorem 3.7 과 증명 (p.12–13)"
    checked: original
    note: "출처의 Theorem 3.7 은 미분가능한 점에서 방정식을 얻는다. (1)의 증명은 같은 두 부등식을 함수의 도함수 대신 시험함수의 도함수로 읽은 것이다."
  - ref: liu-zhou-hamilton-jacobi-metric-spaces
    loc: "3.4절 Theorem 3.8 의 증명 (p.18–19)"
    checked: original
    note: "출처는 아이코날 방정식의 가치함수가 점성해임을 동적 계획의 원리에서 보인다. 부분해는 방향 하나로 곧게 가는 길에서, 초해는 거의 최적인 길에서 얻는다. (1)의 증명이 같은 얼개이고, 호프–랙스 공식에는 최소점이 있으므로 거의 최적인 길 대신 최소점으로 가는 직선을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $E_T$, $G_T$, $\partial_t$, $\operatorname{grad}_x$는 [[smooth-solutions-of-the-hamilton-jacobi-equation|해밀턴–야코비 방정식의 매끄러운 해]]의 것이고, $H$, $G$, $g$, $\mathsf{L}$, $w$는 [[hopf-lax-formula|호프–랙스 공식]]의 것이다. 곧 $H : \mathbb{R}^n \to \mathbb{R}$는 볼록이고 초선형이며, $g : \mathbb{R}^n \to \mathbb{R}$는 $G$-립시츠이고, $w : E_\infty \to \mathbb{R}$는 호프–랙스 공식으로 정한 함수이다. $E_T$ 위의 점성 부분해, 점성 초해, 점성해와 초깃값은 [[viscosity-solution|점성해]]의 것이고, 방정식은
$$
\partial_t w + H(\operatorname{grad}_x w) = 0
$$
이다. 다음이 성립한다.

1. (점성해이다) $w$는 $E_\infty$ 위의 점성해이고 초깃값은 $g$이다.
2. (비교) $0 < T \le \infty$라 하자.
   - (i) $v$가 $E_T$ 위의 점성 부분해이고 모든 $x$에서 $v(x, 0) \le g(x)$이며, $0 < T' < T$인 모든 $T'$에 대하여 $v(x, t) - g(x)$가 $\mathbb{R}^n \times [0, T']$에서 위로 유계이면, $E_T$에서 $v \le w$이다.
   - (ii) $v$가 $E_T$ 위의 점성 초해이고 모든 $x$에서 $v(x, 0) \ge g(x)$이며, $0 < T' < T$인 모든 $T'$에 대하여 $v(x, t) - g(x)$가 $\mathbb{R}^n \times [0, T']$에서 아래로 유계이면, $E_T$에서 $v \ge w$이다.
3. (유일성) $0 < T \le \infty$이고 $v$가 초깃값이 $g$인 $E_T$ 위의 점성해라 하자. $0 < T' < T$인 모든 $T'$에 대하여 $v(x, t) - g(x)$가 $\mathbb{R}^n \times [0, T']$에서 유계이면 $E_T$에서 $v = w$이다. 특히 $0 < T' < T$인 모든 $T'$에 대하여 $v$가 $\mathbb{R}^n \times [0, T']$에서 립시츠이면 $v = w$이다.
4. (오목한 해밀토니안) $\mathcal{H}(p) = -H(-p)$라 하자. 함수
   $$
   \begin{aligned}
   &W(x, t) = \\
   &\ \max_{y \in \mathbb{R}^n} \Bigl\{g(y) - t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr)\Bigr\}
   \end{aligned}
   $$
   ($t > 0$), $W(x, 0) = g(x)$는 $E_\infty$에서 정해지고, 방정식 $\partial_t W + \mathcal{H}(\operatorname{grad}_x W) = 0$의 초깃값이 $g$인 점성해이다.
:::

:::english
Let $n$ be a natural number, and let $H$, $G$, $g$, $\mathsf{L}$, $w$ be as in the Hopf–Lax formula: $H : \mathbb{R}^n \to \mathbb{R}$ is convex and superlinear, $g : \mathbb{R}^n \to \mathbb{R}$ is $G$-Lipschitz, and $w : E_\infty \to \mathbb{R}$ is the function given by the Hopf–Lax formula. The equation is $\partial_t w + H(\operatorname{grad}_x w) = 0$. The following hold.

1. (It is a viscosity solution) $w$ is a viscosity solution on $E_\infty$ with initial value $g$.
2. (Comparison) Let $0 < T \le \infty$. (i) If $v$ is a viscosity subsolution on $E_T$ with $v(x, 0) \le g(x)$ for all $x$, and $v(x, t) - g(x)$ is bounded above on $\mathbb{R}^n \times [0, T']$ for every $0 < T' < T$, then $v \le w$ on $E_T$. (ii) If $v$ is a viscosity supersolution on $E_T$ with $v(x, 0) \ge g(x)$ for all $x$, and $v(x, t) - g(x)$ is bounded below on $\mathbb{R}^n \times [0, T']$ for every $0 < T' < T$, then $v \ge w$ on $E_T$.
3. (Uniqueness) Let $0 < T \le \infty$ and let $v$ be a viscosity solution on $E_T$ with initial value $g$. If $v(x, t) - g(x)$ is bounded on $\mathbb{R}^n \times [0, T']$ for every $0 < T' < T$, then $v = w$ on $E_T$. In particular $v = w$ if $v$ is Lipschitz on $\mathbb{R}^n \times [0, T']$ for every $0 < T' < T$.
4. (Concave Hamiltonians) Let $\mathcal{H}(p) = -H(-p)$. The function $W(x, t) = \max_{y \in \mathbb{R}^n} \{g(y) - t\,\mathsf{L}((x - y)/t)\}$ for $t > 0$, $W(x, 0) = g(x)$, is defined on $E_\infty$ and is a viscosity solution of $\partial_t W + \mathcal{H}(\operatorname{grad}_x W) = 0$ with initial value $g$.
:::

## 직관

[[hopf-lax-formula|호프–랙스 공식]]의 (5)는 미분가능한 점에서 방정식을 얻었습니다. 그 증명에서 실제로 쓴 것은 두 가지입니다. 어떤 속도 $q$로 $h$만큼 거슬러 가도 $w(x, t) - w(x - hq, t - h) \le h\,\mathsf{L}(q)$라는 것과, 가장 좋은 속도 $\zeta$에서는 등호라는 것입니다. 꺾인 점에서는 $w$를 미분할 수 없지만, $w - \varphi$가 극대이거나 극소이면 왼쪽을 $\varphi$의 차로 바꿀 수 있습니다. 극대에서는 $w$의 차가 $\varphi$의 차 이상이므로 첫째 부등식에서 부분해의 조건이 나오고, 극소에서는 거꾸로이므로 등식에서 초해의 조건이 나옵니다.

최솟값을 고르는 규칙이 부분해의 조건에, 그 최솟값을 정말로 이루는 길이 있다는 것이 초해의 조건에 대응합니다. [[semiconcavity-of-the-hopf-lax-formula|호프–랙스 공식의 반오목성]]의 (5)의 함수는 어떤 길로도 얻을 수 없는 작은 값을 가지고 있어서 초해의 조건을 어깁니다.

이제 이 해를 세 가지로 말할 수 있습니다. 비용을 가장 작게 하는 길의 값이고, 꺾인 점에서의 조건까지 만족하는 방정식의 하나뿐인 해이며, 매끄러운 해가 있는 동안에는 그것입니다. 둘째 것은 공식이 없는 해밀토니안에서도 쓸 수 있습니다.

(4)는 부호의 문제입니다. 해밀토니안이 오목하면 모서리의 방향이 뒤집혀야 하므로 최댓값의 공식이 됩니다.

## 증명

:::idea
반군 성질의 부등식과 최소점에서의 등식을 시험함수에 옮긴다. 유일성은 $w$가 공간변수에 대해 립시츠이므로 비교 원리에서 바로 나온다.
:::

:::hint
$w - \varphi$가 $(x, t)$에서 극대이면 작은 $h > 0$에서 $\varphi(x, t) - \varphi(x - hq, t - h) \le w(x, t) - w(x - hq, t - h)$입니다.
:::

:::hint
(2)에서 비교 원리를 쓰려면 $v - w$가 유계인지를 알아야 합니다. $w - g$는 $t$의 상수배로 누를 수 있습니다.
:::

:::proof
**1의 증명.** $w$는 $E_\infty$에서 립시츠이므로 연속이고 $w(x, 0) = g(x)$이다(호프–랙스 공식의 (4)). $(x, t) \in G_\infty$라 하고 $\varphi$를 $(x, t)$에서의 시험함수, $p = \operatorname{grad}_x\varphi(x, t)$라 하자. $q \in \mathbb{R}^n$일 때 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해
$$
\begin{aligned}
&\lim_{h \to 0^+} \frac{\varphi(x, t) - \varphi(x - hq, t - h)}{h} \\
&\quad = \partial_t\varphi(x, t) + \langle p, q \rangle
\end{aligned}
$$
이다.

$w - \varphi$가 $(x, t)$에서 극대라 하자. $q \in \mathbb{R}^n$이면 충분히 작은 $h > 0$에서, 호프–랙스 공식의 (3)의 (i)에 의해
$$
\begin{aligned}
&\varphi(x, t) - \varphi(x - hq, t - h) \\
&\quad \le w(x, t) - w(x - hq, t - h) \\
&\quad \le h\,\mathsf{L}(q)
\end{aligned}
$$
이다. $h$로 나누고 $h \to 0$으로 보내면 $\partial_t\varphi(x, t) + \langle p, q \rangle - \mathsf{L}(q) \le 0$이다. $q$는 임의이므로 같은 항목의 (1)의 (iii)에 의해 $\partial_t\varphi(x, t) + H(p) \le 0$이다.

$w - \varphi$가 $(x, t)$에서 극소라 하자. $y$를 $(x, t)$의 최소점, $\zeta = (x - y)/t$라 하면 같은 항목의 (3)의 (ii)에 의해 충분히 작은 $h > 0$에서
$$
\begin{aligned}
&\varphi(x, t) - \varphi(x - h\zeta, t - h) \\
&\quad \ge w(x, t) - w(x - h\zeta, t - h) \\
&\quad = h\,\mathsf{L}(\zeta)
\end{aligned}
$$
이다. 따라서 $\partial_t\varphi(x, t) + \langle p, \zeta \rangle \ge \mathsf{L}(\zeta)$이고
$$
\begin{aligned}
&\partial_t\varphi(x, t) + H(p) \\
&\quad \ge \partial_t\varphi(x, t) + \langle p, \zeta \rangle - \mathsf{L}(\zeta) \ge 0
\end{aligned}
$$
이다.

**2의 증명.** $H$는 볼록함수이므로 연속이고 $x$에 기대지 않으므로 [[comparison-principle-for-viscosity-solutions|점성해의 비교 원리]]의 (H1), (H2)를 만족한다. 호프–랙스 공식의 (4)에 의해 $w$는 $x$에 대해 $G$-립시츠이고, $0 \le t \le T'$에서 $|w(x, t) - g(x)|$는 $T'$의 상수배 이하이다. 따라서 (i)에서는 $v - w$가 위로 유계이고, (ii)에서는 $w - v$가 위로 유계이다. 비교 원리의 (1)을 (i)에서는 $v$와 $w$에, (ii)에서는 $w$와 $v$에 쓴다.

**3의 증명.** (2)의 (i)과 (ii)를 함께 쓴다. $v$가 $\mathbb{R}^n \times [0, T']$에서 $\Lambda$-립시츠이면 $|v(x, t) - g(x)| = |v(x, t) - v(x, 0)| \le \Lambda T'$이다.

**4의 증명.** $-g$도 $G$-립시츠이다. 초깃값 $-g$로 정한 호프–랙스 공식의 함수를 $w^-$라 하면
$$
\begin{aligned}
&w^-(x, t) \\
&\ = \min_{y} \Bigl\{t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) - g(y)\Bigr\}
\end{aligned}
$$
이므로 진술의 최댓값이 있고 $W = -w^-$이다. (1)에 의해 $w^-$는 $\Phi(r, (p, \tau)) = \tau + H(p)$로 둔 $\Phi = 0$의 점성해이므로, 점성해의 (4)의 (i)에 의해 $W$는
$$
\begin{aligned}
&-\Phi(-r, (-p, -\tau)) \\
&\quad = \tau - H(-p) = \tau + \mathcal{H}(p)
\end{aligned}
$$
를 $0$으로 둔 방정식의 점성해이다. $W(x, 0) = g(x)$이다.
:::

## 예시와 반례

:::example[골짜기가 메워지는 해와 모서리가 남는 해]
$H(p) = \tfrac12\lVert p \rVert^2$이라 합시다. [[semiconcavity-of-the-hopf-lax-formula|호프–랙스 공식의 반오목성]]의 (4)의 두 함수는 (1)에 의해 초깃값이 $\lVert x \rVert$과 $-\lVert x \rVert$인 점성해입니다. 첫째 것은 $t > 0$인 모든 점에서 미분가능하므로 점성해의 (3)으로 바로 확인할 수도 있습니다. $\lVert x \rVert < t$에서 $\partial_t w = -\tfrac{1}{2t^2}\lVert x \rVert^2$이고 $\operatorname{grad}_x w = \tfrac1t x$입니다.
:::

:::example[오목한 해밀토니안]
$H(p) = \tfrac12\lVert p \rVert^2$이면 $\mathcal{H}(p) = -\tfrac12\lVert p \rVert^2$입니다. $g(x) = -\lVert x \rVert$일 때 (4)의 $W$는 $\lVert x \rVert$을 초깃값으로 한 호프–랙스 공식의 함수에 $-1$을 곱한 것이므로, $\lVert x \rVert \ge t$에서 $-\lVert x \rVert + \tfrac{t}{2}$이고 $\lVert x \rVert \le t$에서 $-\tfrac{1}{2t}\lVert x \rVert^2$입니다. 같은 초깃값이라도 해밀토니안이 볼록일 때는 모서리가 남고 오목일 때는 둥글게 깎입니다.
:::

:::counterexample[꺾인 점만 빼고 방정식을 만족하지만 점성해가 아닌 함수]
$n = 1$, $H(p) = \tfrac12p^2$, $g = 0$이라 합시다. $v(x, t) = \min\{0, |x| - \tfrac{t}{2}\}$는 립시츠이고 초깃값이 $0$이며 세 반직선을 뺀 모든 점에서 방정식을 만족합니다. $w = 0$이므로 (3)에 의해 $v$는 점성해가 아닙니다.

두 조건 가운데 어기는 것은 초해의 조건입니다. 부분해의 조건은 만족합니다. $(0, t)$에서는 위에서 닿는 시험함수가 없고, $|x| = \tfrac{t}{2}$인 점에서 위에서 닿는 시험함수의 $(\partial_1\varphi, \partial_t\varphi)$는 $0 \le \lambda \le 1$인 $\lambda$에 대한 $(\pm\lambda, -\tfrac{\lambda}{2})$이므로 $-\tfrac{\lambda}{2} + \tfrac{\lambda^2}{2} \le 0$입니다. (2)의 (i)이 말하는 대로 $v \le w$입니다.
:::

## 확인 질문

:::check[H가 볼록이 아니면 (1)의 증명은 어디에서 막히는가?]
$H$가 초선형이고 연속이면 $\mathsf{L} = H^{\star}$는 여전히 정의되지만, $\max_q(\langle p, q \rangle - \mathsf{L}(q))$는 $H(p)$가 아니라 $H$ 아래에 있는 가장 큰 볼록함수의 값입니다. 그래서 공식은 $H$가 아니라 그 볼록함수를 해밀토니안으로 하는 방정식의 점성해를 줍니다.
:::

:::check[(3)에서 v가 x에 대해 립시츠라고 가정하지 않아도 되는 까닭은?]
비교 원리는 두 함수 가운데 하나만 $x$에 대해 립시츠이면 됩니다. 호프–랙스 공식의 $w$가 그 몫을 맡으므로 $v$에는 연속, 점성해, 그리고 $v - g$의 유계만 요구하면 됩니다.
:::
