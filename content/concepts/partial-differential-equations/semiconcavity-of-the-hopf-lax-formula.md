---
title: 호프–랙스 공식의 반오목성
title_en: Semiconcavity of the Hopf–Lax Formula
aliases: [반오목 함수, 반오목성, 호프-랙스 공식의 반오목성, 호프–락스 공식의 반오목성, semiconcave function, semiconcavity, semiconcavity constant]
kind: theorem
field: partial-differential-equations
msc: ["35F21", "26B25", "49L10"]
level: grad
summary: 이차함수를 빼면 오목해지는 함수를 반오목이라 한다. 호프–랙스 공식은 초깃값의 반오목성을 보존하고, 해밀토니안이 강볼록이면 초깃값이 립시츠이기만 해도 양의 시각에 반오목이 된다. 꺾인 점을 뺀 모든 점에서 방정식을 만족해도 반오목이 아니어서 호프–랙스 공식의 함수와 다른 예가 있다.
requires: [hopf-lax-formula, smooth-solutions-of-the-hamilton-jacobi-equation, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-function, strongly-convex-function, strong-convexity-and-the-conjugate, functions-with-lipschitz-gradient, epigraph-and-closed-convex-function, slope-inequalities-for-convex-functions, directional-derivative-and-subgradients, one-sided-derivative, extreme-value-theorem-for-compact-spaces, rationals-are-dense, rationals-are-countable, operations-on-countable-sets, countably-infinite-set]
proof: full
sources:
  - ref: bernard-lax-oleinik-semigroup
    loc: "3절 끝의 반오목 함수의 정의와 Lemma 15, 증명 (p.16), 4절의 Lemma 16 과 증명 (p.17), Lemma 54 와 증명 (p.39)"
    checked: original
    note: "반오목 함수의 정의와, 작용의 최솟값으로 정한 함수가 양의 시각에 반오목이고 상수가 시각의 역수로 커진다는 것이 있다. 증명은 최소점을 고정하고 위에서 닿는 C² 함수를 쓰는데, (1)과 (2)가 최소점을 고정하는 것과 같은 방법이다. 출처의 K-semi-concave 는 u(θ) − K|θ|² 이 오목하다는 뜻이므로 이 항목의 2K-반오목이다. Lemma 16 은 초깃값에 아무 가정 없이 랙스–올레이닉 연산자의 값이 유한하면 시각의 역수에 비례하는 상수로 반오목이라는 것으로 (2)에 해당하고, 반오목의 상수가 한꺼번에 눌린 함수들의 하한이 반오목이라는 Lemma 54 에서 얻는다. 이 항목은 기울기에만 기대는 해밀토니안에서 상수를 1/(θt) 로 적었다. (3)–(5)의 증명은 이 사이트에서 썼다."
  - ref: liu-zhou-hamilton-jacobi-metric-spaces
    loc: "3.2절 끝의 목록 (2) (p.11)과 Figure 1 (p.12), Problem 4.3 (p.34)과 풀이 (p.51)"
    checked: original
    note: "이차함수를 뺀 함수가 오목하다는 것으로 반오목을 정하고, 아이코날 방정식을 거의 모든 점에서 만족하는 립시츠 함수 가운데 반오목인 것은 점성해뿐이라고 증명 없이 말한다. 이 항목은 이 주장을 쓰지 않는다. Figure 1 은 구간에서 기울기의 크기가 1 인 약한 해가 여럿 있다는 것을 꺾인 그래프로 보이며, (5)는 같은 현상을 초깃값 문제에서 계산한다. Problem 4.3 의 풀이는 이차함수를 뺀 오목함수에 위에서 닿는 직선을 써서 반오목 함수의 한 점에서의 기울기를 다루며, (3)의 (i), (ii)와 같은 발상이다."
  - ref: caginalp-minimization-solutions
    loc: "2절, 식 (2.3) (p.2), Theorem 2.1 (p.3)"
    checked: original
    note: "출처는 해밀턴–야코비 방정식의 약한 해의 정의에 반오목의 부등식을 상수 C(1 + 1/t) 로 넣고, 해밀토니안이 고르게 볼록하고 초선형이며 초깃값이 립시츠이면 호프–랙스 공식이 하나뿐인 약한 해라고 증명 없이 적는다. (2)는 이 부등식을 상수 1/(θt) 로 증명한 것이고, (5)는 이 조건을 빼면 해가 하나로 정해지지 않는다는 예이다."
  - ref: bec-khanin-burgers-turbulence
    loc: "3.1.3절, 식 (3.7) (p.9)"
    checked: original
    note: "출처는 이차 해밀토니안의 공식을 제곱을 펼쳐 일차식들의 최댓값으로 고쳐 쓴다. 일차식들의 최댓값은 볼록이므로, 퍼텐셜의 부호를 바꾸어 (3)의 (i)과 견주면 θ = 1 일 때의 (2)가 된다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $H$, $G$, $g$, $\mathsf{L}$, $w$와 최소점은 [[hopf-lax-formula|호프–랙스 공식]]의 것이다. 곧 $H : \mathbb{R}^n \to \mathbb{R}$는 볼록이고 초선형이며, $g : \mathbb{R}^n \to \mathbb{R}$는 $G$-립시츠이고, $w$는 호프–랙스 공식으로 정한 함수이다. $\theta$-강볼록은 [[strongly-convex-function|강볼록 함수]]의 것이고, 한쪽 미분계수 $v'_-$, $v'_+$는 [[one-sided-derivative|한쪽 미분계수]]의 것이다.

**반오목.** $C$가 $0$ 이상인 실수이고 $v : \mathbb{R}^n \to \mathbb{R}$가 함수라 하자. 모든 $x$, $z \in \mathbb{R}^n$에서
$$
\begin{aligned}
&v(x + z) - 2v(x) + v(x - z) \\
&\quad \le C\lVert z \rVert^2
\end{aligned}
$$
이면 $v$를 **$C$-반오목**이라 한다. 어떤 $C$에 대하여 $C$-반오목인 함수를 **반오목 함수**라 한다.

다음이 성립한다.

1. (보존된다) $g$가 $C$-반오목이면 모든 $t \ge 0$에서 $x$의 함수 $w(x, t)$도 $C$-반오목이다.
2. (저절로 생긴다) $\theta$가 양수이고 $H$가 $\theta$-강볼록이면, 모든 $t > 0$에서 $x$의 함수 $w(x, t)$는 $\tfrac{1}{\theta t}$-반오목이다. $g$가 반오목일 필요는 없다.
3. (반오목 함수의 모양) $v : \mathbb{R}^n \to \mathbb{R}$가 연속이고 $C \ge 0$이라 하자.
   - (i) $v$가 $C$-반오목인 것은 정확히 $x$에서의 값이 $\tfrac{C}{2}\lVert x \rVert^2 - v(x)$인 함수가 볼록일 때이다.
   - (ii) $n = 1$이고 $v$가 $C$-반오목이면, 모든 점 $x$에서 $v'_-(x)$와 $v'_+(x)$가 있고 $v'_+(x) \le v'_-(x)$이다. $x_1 < x_2$이면
     $$
     \begin{aligned}
     v'_-(x_2) &\le v'_+(x_1) \\
     &\quad + C(x_2 - x_1)
     \end{aligned}
     $$
     이다.
   - (iii) $n = 1$이고 $v$가 $C$-반오목이면, $v$가 미분가능하지 않은 점 전체의 집합은 [[countably-infinite-set|가산]]이다.
4. (두 예) $H(p) = \tfrac12\lVert p \rVert^2$이고 $t > 0$이라 하자.
   - (i) $g(x) = \lVert x \rVert$이면, $\lVert x \rVert \ge t$일 때 $w(x, t) = \lVert x \rVert - \tfrac{t}{2}$이고 $\lVert x \rVert \le t$일 때 $w(x, t) = \tfrac{1}{2t}\lVert x \rVert^2$이다.
   - (ii) $g(x) = -\lVert x \rVert$이면 $w(x, t) = -\lVert x \rVert - \tfrac{t}{2}$이다.
5. (반오목이 아닌 함수) $n = 1$, $H(p) = \tfrac12p^2$, $g = 0$이라 하고
   $$
   v(x, t) = \min\Bigl\{0,\ |x| - \frac{t}{2}\Bigr\}
   $$
   로 둔다. $v$는 $E_\infty$에서 립시츠이고 $v(x, 0) = 0$이며, $t > 0$이고 $x \ne 0$, $|x| \ne \tfrac{t}{2}$인 모든 점 $(x, t)$에서 연속미분가능하고 $\partial_t v + H(\operatorname{grad}_x v) = 0$을 만족한다. 그러나 호프–랙스 공식의 함수는 $w = 0$이고 $v \ne w$이다. 어떤 $t > 0$과 $C \ge 0$에서도 $x$의 함수 $v(x, t)$는 $C$-반오목이 아니다.
:::

:::english
Let $n$ be a natural number, and let $H$, $G$, $g$, $\mathsf{L}$, $w$ and minimizers be as in the Hopf–Lax formula: $H : \mathbb{R}^n \to \mathbb{R}$ is convex and superlinear, $g : \mathbb{R}^n \to \mathbb{R}$ is $G$-Lipschitz, and $w$ is the function given by the Hopf–Lax formula. For $C \ge 0$, a function $v : \mathbb{R}^n \to \mathbb{R}$ is **$C$-semiconcave** if $v(x + z) - 2v(x) + v(x - z) \le C\lVert z \rVert^2$ for all $x, z \in \mathbb{R}^n$. A function is **semiconcave** if it is $C$-semiconcave for some $C$. The following hold.

1. (Preservation) If $g$ is $C$-semiconcave, then $x \to w(x, t)$ is $C$-semiconcave for every $t \ge 0$.
2. (Generation) If $\theta > 0$ and $H$ is $\theta$-strongly convex, then $x \to w(x, t)$ is $\tfrac{1}{\theta t}$-semiconcave for every $t > 0$. The function $g$ need not be semiconcave.
3. (Shape of semiconcave functions) Let $v : \mathbb{R}^n \to \mathbb{R}$ be continuous and $C \ge 0$. (i) $v$ is $C$-semiconcave if and only if $x \to \tfrac{C}{2}\lVert x \rVert^2 - v(x)$ is convex. (ii) If $n = 1$ and $v$ is $C$-semiconcave, then $v'_-(x)$ and $v'_+(x)$ exist at every $x$ and $v'_+(x) \le v'_-(x)$; if $x_1 < x_2$, then $v'_-(x_2) \le v'_+(x_1) + C(x_2 - x_1)$. (iii) If $n = 1$ and $v$ is $C$-semiconcave, then the set of points where $v$ is not differentiable is countable (possibly finite).
4. (Two examples) Let $H(p) = \tfrac12\lVert p \rVert^2$ and $t > 0$. (i) If $g(x) = \lVert x \rVert$, then $w(x, t) = \lVert x \rVert - \tfrac{t}{2}$ for $\lVert x \rVert \ge t$ and $w(x, t) = \tfrac{1}{2t}\lVert x \rVert^2$ for $\lVert x \rVert \le t$. (ii) If $g(x) = -\lVert x \rVert$, then $w(x, t) = -\lVert x \rVert - \tfrac{t}{2}$.
5. (A function that is not semiconcave) Let $n = 1$, $H(p) = \tfrac12p^2$, $g = 0$, and $v(x, t) = \min\{0, |x| - \tfrac{t}{2}\}$. Then $v$ is Lipschitz on $E_\infty$, $v(x, 0) = 0$, and at every point $(x, t)$ with $t > 0$, $x \ne 0$, $|x| \ne \tfrac{t}{2}$ it is continuously differentiable and satisfies $\partial_t v + H(\operatorname{grad}_x v) = 0$. But the function given by the Hopf–Lax formula is $w = 0$, so $v \ne w$. For no $t > 0$ and $C \ge 0$ is $x \to v(x, t)$ $C$-semiconcave.
:::

## 직관

오목한 함수의 그래프에는 아래로 뾰족한 꺾임이 없습니다. 위로 솟은 모서리는 있을 수 있지만 골짜기처럼 꺾인 곳은 없습니다. 반오목은 여기에 이차함수만큼의 여유를 준 것입니다. 함수가 아래로 볼록하게 휘어도 되지만 휘는 정도가 $C$를 넘지 못하고, 골짜기로 꺾이는 것은 여전히 안 됩니다. 미분가능한 점들만 보면 기울기가 갑자기 커지지 못한다는 말입니다.

호프–랙스 공식은 여러 함수의 최솟값입니다. 매끄러운 함수 유한 개의 최솟값을 그리면 갈아타며 꺾이는 곳은 위로 솟은 모서리입니다. 함수가 무한히 많아도 휘는 정도가 한꺼번에 눌려 있으면 골짜기가 생기지 않습니다. (2)는 그 여러 함수가 $x$에 대해 $t\,\mathsf{L}((x - y)/t) + g(y)$이고, 이들이 휘는 정도가 모두 $\tfrac{1}{\theta t}$ 이하라는 말입니다. 시각이 지날수록 덜 휩니다. 처음에 $\lVert x \rVert$처럼 골짜기로 꺾여 있어도 (4)의 (i)처럼 곧바로 둥글게 메워집니다.

방정식만 보면 이 차이가 드러나지 않습니다. (5)의 $v$는 세 반직선을 뺀 모든 곳에서 방정식을 만족하고 초깃값도 $0$입니다. 그런데 $x = 0$에서 골짜기로 꺾여 있습니다. 꺾인 곳의 모양까지 따져야 해가 하나로 정해집니다.

$n = 1$이면 $u = \partial_1 w$는 보존법칙의 해의 후보입니다. (3)의 (ii)는 $u$가 뛰어 내릴 수는 있어도 뛰어 오를 수는 없고, 오르더라도 빠르기가 $\tfrac{1}{\theta t}$ 이하라는 말이 됩니다.

## 증명

:::idea
(1)과 (2)는 $(x, t)$의 최소점 $y$ 하나를 잡아 $(x \pm z, t)$의 값을 위에서 누른다. (1)에서는 출발점도 $\pm z$만큼 옮기고, (2)에서는 출발점을 그대로 둔다.
:::

:::hint
(2)에서 $\mathsf{L}$의 그래디언트는 $\tfrac1\theta$-립시츠입니다. $\mathsf{L}(\zeta + h) + \mathsf{L}(\zeta - h) - 2\mathsf{L}(\zeta)$를 $\lVert h \rVert^2$으로 누르고 $h = z/t$를 넣으세요.
:::

:::hint
(3)의 (i)은 가운데 점에서의 볼록 부등식을 모든 점으로 넓히는 문제입니다. 선분 위에서 일차함수를 뺀 것이 양의 최댓값을 가지면 그것을 처음 이루는 점을 보세요.
:::

:::proof
**1의 증명.** $t = 0$이면 가정이다. $t > 0$이면 $y$를 $(x, t)$의 최소점이라 하자. 호프–랙스 공식에 $y \pm z$를 넣으면 $(x \pm z) - (y \pm z) = x - y$이므로
$$
\begin{aligned}
&w(x + z, t) + w(x - z, t) \\
&\ \le 2t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) \\
&\qquad + g(y + z) + g(y - z) \\
&\ \le 2t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) + 2g(y) + C\lVert z \rVert^2 \\
&\ = 2w(x, t) + C\lVert z \rVert^2
\end{aligned}
$$
이다.

**2의 증명.** $H$는 $\mathbb{R}^n$ 전체의 연속인 볼록함수이므로 닫힌 볼록함수이다([[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (4)의 (i)). 따라서 [[strong-convexity-and-the-conjugate|강볼록성과 켤레함수]]의 (1)에 의해 $\mathsf{L}$은 모든 점에서 미분가능하고 그래디언트가 $\tfrac1\theta$-립시츠이다. [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (1)의 (i)을 $\zeta \pm h$에 쓰고 더하면 일차항이 지워져
$$
\begin{aligned}
&\mathsf{L}(\zeta + h) + \mathsf{L}(\zeta - h) \\
&\quad \le 2\mathsf{L}(\zeta) + \frac{1}{\theta}\lVert h \rVert^2
\end{aligned}
$$
이다. $y$를 $(x, t)$의 최소점, $\zeta = (x - y)/t$, $h = z/t$라 하자. $(x \pm z - y)/t = \zeta \pm h$이므로 공식에 같은 $y$를 넣으면
$$
\begin{aligned}
&w(x + z, t) + w(x - z, t) \\
&\ \le t\bigl(\mathsf{L}(\zeta + h) + \mathsf{L}(\zeta - h)\bigr) + 2g(y) \\
&\ \le 2t\,\mathsf{L}(\zeta) + 2g(y) + \frac{t}{\theta}\cdot\frac{\lVert z \rVert^2}{t^2} \\
&\ = 2w(x, t) + \frac{\lVert z \rVert^2}{\theta t}
\end{aligned}
$$
이다.

**3의 증명.** $\varphi(x) = \tfrac{C}{2}\lVert x \rVert^2 - v(x)$로 둔다.

(i) $\lVert x + z \rVert^2 + \lVert x - z \rVert^2 - 2\lVert x \rVert^2 = 2\lVert z \rVert^2$이므로
$$
\begin{aligned}
&\varphi(x + z) + \varphi(x - z) - 2\varphi(x) \\
&\ = C\lVert z \rVert^2 \\
&\quad - \bigl(v(x + z) - 2v(x) + v(x - z)\bigr)
\end{aligned}
$$
이다. 따라서 $v$가 $C$-반오목인 것은 모든 $x$, $z$에서 $2\varphi(x) \le \varphi(x + z) + \varphi(x - z)$인 것과 같다. $\varphi$가 볼록이면 이 부등식이 성립한다.

거꾸로 이 부등식이 성립하는데 $\varphi$가 볼록이 아니라고 하자. 그러면 $a$, $b \in \mathbb{R}^n$이 있어, $0 \le s \le 1$에서
$$
\begin{aligned}
&h(s) = \varphi\bigl((1 - s)a + sb\bigr) \\
&\quad - (1 - s)\varphi(a) - s\varphi(b)
\end{aligned}
$$
로 정한 $h$가 어떤 $s$에서 양수이다. $h$는 연속이고 $h(0) = h(1) = 0$이므로 최댓값 $m > 0$을 갖는다. $\{s \in [0, 1] : h(s) = m\}$은 공집합이 아닌 콤팩트 집합이므로 최소 원소 $s_0$을 갖고([[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]) $0 < s_0 < 1$이다. $0 < \delta < \min\{s_0, 1 - s_0\}$인 $\delta$를 잡는다. 일차함수를 빼도 가운데 점의 부등식은 그대로이므로 $2h(s_0) \le h(s_0 - \delta) + h(s_0 + \delta)$이다. 그런데 $h(s_0 - \delta) < m$이고 $h(s_0 + \delta) \le m$이므로 오른쪽은 $2m$보다 작다. 모순이다.

(ii) (i)에 의해 $\varphi$는 볼록이다. 그러므로 모든 점 $x$에서 $\varphi'_-(x)$, $\varphi'_+(x)$가 있고 $\varphi'_-(x) \le \varphi'_+(x)$이다([[directional-derivative-and-subgradients|한쪽 방향 미분계수와 부분기울기]]의 (5)). $v = \tfrac{C}{2}x^2 - \varphi$이므로 $v'_\pm(x) = Cx - \varphi'_\pm(x)$이고 $v'_+(x) \le v'_-(x)$이다.

$x_1 < x_2$이고 $0 < h < \tfrac12(x_2 - x_1)$이라 하자. [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식]]의 (1)의 (라)를 두 번 쓰면
$$
\begin{aligned}
&\frac{\varphi(x_1 + h) - \varphi(x_1)}{h} \\
&\quad \le \frac{\varphi(x_2) - \varphi(x_2 - h)}{h}
\end{aligned}
$$
이다. $h$를 $0$으로 보내면 $\varphi'_+(x_1) \le \varphi'_-(x_2)$이다. 따라서 $v'_-(x_2) = Cx_2 - \varphi'_-(x_2) \le Cx_2 - \varphi'_+(x_1) = v'_+(x_1) + C(x_2 - x_1)$이다.

(iii) $v$가 미분가능하지 않은 점 전체의 집합을 $D$라 하자. 한쪽 미분계수가 모두 있으므로 $x \in D$인 것은 $\varphi'_-(x) < \varphi'_+(x)$인 것과 같다. $x \in D$이면 열린구간 $J_x = (\varphi'_-(x), \varphi'_+(x))$는 공집합이 아니고, $x_1 < x_2$가 $D$의 원소이면 (ii)의 증명에 의해 $\varphi'_+(x_1) \le \varphi'_-(x_2)$이므로 $J_{x_1}$과 $J_{x_2}$는 만나지 않는다. $k$에서의 값이 $r_k$인 전단사 $\mathbb{N} \to \mathbb{Q}$를 [[rationals-are-countable|유리수 집합은 가산이다]]의 (5)의 것으로 잡는다. [[rationals-are-dense|유리수의 조밀성]]에 의해 $J_x$는 유리수를 원소로 가지므로, $x \in D$를 $r_k \in J_x$인 $k$ 가운데 가장 작은 것으로 보내는 함수 $D \to \mathbb{N}$이 정해진다. 구간들이 서로 만나지 않으므로 이 함수는 단사이고, [[operations-on-countable-sets|가산집합의 연산]]의 (2)의 (ii)에 의해 $D$는 가산이다.

**4의 증명.** $\mathsf{L}(q) = \tfrac12\lVert q \rVert^2$이므로 $w(x, t)$는 $\tfrac{1}{2t}\lVert x - y \rVert^2 + g(y)$의 최솟값이다. $r = \lVert x - y \rVert$로 쓰면 모든 실수 $r$에서 $\tfrac{r^2}{2t} - r \ge -\tfrac{t}{2}$이고 등호는 $r = t$일 때이다.

(i) $\lVert y \rVert \ge \lVert x \rVert - r$이므로 값은 $\lVert x \rVert - \tfrac{t}{2}$ 이상이다. $\lVert x \rVert \ge t$이면 $y = (1 - \tfrac{t}{\lVert x \rVert})x$에서 등호이다. $\lVert x \rVert \le t$라 하자. $r \ge \lVert x \rVert$이면 값은 $\tfrac{r^2}{2t} \ge \tfrac{1}{2t}\lVert x \rVert^2$ 이상이다. $r \le \lVert x \rVert$이면 값은 $\lVert x \rVert + \tfrac{r^2}{2t} - r$ 이상이고, 이 식은 $0 \le r \le t$에서 $r$에 대해 단조감소하므로 $r = \lVert x \rVert$에서의 값 $\tfrac{1}{2t}\lVert x \rVert^2$ 이상이다. $y = 0$에서 등호이다.

(ii) $-\lVert y \rVert \ge -\lVert x \rVert - r$이므로 값은 $-\lVert x \rVert - \tfrac{t}{2}$ 이상이다. $x \ne 0$이면 $y = (1 + \tfrac{t}{\lVert x \rVert})x$, $x = 0$이면 $y = te_1$에서 등호이다.

**5의 증명.** 두 함수 $0$과 $|x| - \tfrac{t}{2}$가 립시츠이므로 최솟값 $v$도 립시츠이고, $v(x, 0) = \min\{0, |x|\} = 0$이다. $t > 0$일 때 $|x| > \tfrac{t}{2}$인 점의 둘레에서 $v = 0$이므로 방정식이 성립한다. $0 < |x| < \tfrac{t}{2}$인 점의 둘레에서는 $v = |x| - \tfrac{t}{2}$이므로 $\partial_1 v$는 $1$이거나 $-1$이고 $\partial_t v = -\tfrac12$이며 $-\tfrac12 + \tfrac12 = 0$이다. $\mathsf{L}(q) = \tfrac12q^2 \ge 0$이고 $g = 0$이므로 $w = 0$이다. 그런데 $v(0, t) = -\tfrac{t}{2}$이다.

$t > 0$, $C \ge 0$이라 하자. $0 < z < \tfrac{t}{2}$이면
$$
\begin{aligned}
&v(z, t) - 2v(0, t) + v(-z, t) \\
&\quad = 2z
\end{aligned}
$$
이다. $z$를 $Cz < 2$가 되도록 더 작게 잡으면 이것은 $Cz^2$보다 크다.
:::

## 예시와 반례

:::example[상수를 줄일 수 없다]
$H(p) = \tfrac{\theta}{2}\lVert p \rVert^2$이고 $g(x) = \lVert x \rVert$이면 $\mathsf{L}(q) = \tfrac{1}{2\theta}\lVert q \rVert^2$입니다. (4)의 (i)에서 $t$를 $\theta t$로 바꾼 식이 그대로 성립하므로 $\lVert x \rVert \le \theta t$에서 $w(x, t) = \tfrac{1}{2\theta t}\lVert x \rVert^2$입니다. $x = 0$이고 $\lVert z \rVert \le \theta t$이면 $w(z, t) - 2w(0, t) + w(-z, t)$는 정확히 $\tfrac{1}{\theta t}\lVert z \rVert^2$입니다. (2)의 상수를 더 작은 것으로 바꿀 수 없습니다.
:::

:::example[미분가능한 점에서의 기울기]
(4)의 (ii)에서 $n = 1$이면 $w(x, t) = -|x| - \tfrac{t}{2}$이고 $w'_-(0) = 1$, $w'_+(0) = -1$입니다(시각 $t$를 고정하고 $x$의 함수로 본 것입니다). 기울기가 뛰어 내립니다. 초깃값 $-|x|$가 $0$-반오목, 곧 오목이므로 (1)에 의해 모든 시각에 오목합니다. 꺾인 모서리는 언제까지나 사라지지 않습니다.
:::

:::counterexample[강볼록이 아니면 반오목이 생기지 않을 수 있다]
(2)에서 강볼록을 빼 봅니다. $n = 1$이고 $H(p) = \max\{0, p^2 - 1\}$이라 합시다. $H$는 볼록이고 초선형이지만 $[-1, 1]$에서 $0$이므로 강볼록이 아닙니다. $g(x) = |x|$라 합시다.

$H \ge 0$이므로 $\mathsf{L}(0) = 0$이고, $|q|$는 $|p| \le 1$에서의 $pq$의 최댓값이므로 $\mathsf{L}(q) \ge |q|$입니다. 따라서 $t\,\mathsf{L}((x - y)/t) + |y| \ge |x - y| + |y| \ge |x|$이고 $y = x$에서 등호이므로, 모든 $t$에서 $w(x, t) = |x|$입니다. 이 함수는 $x = 0$에서 골짜기로 꺾여 있어 어떤 $C$로도 $C$-반오목이 아닙니다.
:::

## 확인 질문

:::check[C-반오목인 연속함수에서 C를 0으로 잡을 수 있는 것은 언제인가?]
(3)의 (i)에 $C = 0$을 넣으면 $-v$가 볼록이라는 뜻이므로 정확히 $v$가 오목일 때입니다. $\lVert x \rVert^2$은 $2$-반오목이지만 오목이 아니고, $-\lVert x \rVert$는 오목입니다.
:::

:::check[미분가능하지 않은 점이 가산이라면 방정식은 얼마나 많은 점에서 성립하는가?]
$n = 1$이고 $H$가 강볼록이면, 시각 $t > 0$을 고정할 때 $w(x, t)$가 $x$에 대해 미분가능하지 않은 점은 (2)와 (3)의 (iii)에 의해 가산입니다. 다만 호프–랙스 공식의 (5)는 $(x, t)$에서 두 변수의 함수로 미분가능하다는 것을 가정하므로, $x$에 대한 미분가능성만으로 (5)를 쓸 수는 없습니다. 실제로 쓰려면 두 가지를 잇는 논증이 따로 필요합니다.
:::
