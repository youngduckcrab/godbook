---
title: 완전적분과 극값곡선
title_en: Complete Integrals and Extremals
aliases: [완전적분, 야코비의 정리, 해밀턴–야코비 방정식의 완전적분, complete integral, Jacobi's theorem on complete integrals]
kind: theorem
field: calculus-of-variations
msc: ["49L12", "70H20"]
level: undergrad
summary: 매개변수 하나가 든 해밀턴–야코비 방정식의 해를 완전적분으로 정의하고, 매개변수로 미분한 것이 일정하다는 식이 극값곡선을 준다는 것을 음함수 정리로 증명한다. 거꾸로 처음 운동량이 맞는 극값곡선은 모두 그 식을 만족한다.
requires: [variational-functional, open-set-in-metric-space, second-partial-derivatives, continuous-function, continuously-differentiable, euler-lagrange-equation, hamiltonian-and-canonical-equations, field-of-extremals, hamilton-jacobi-equation, implicit-function-theorem, symmetry-of-mixed-partial-derivatives, chain-rule-along-a-curve, derivative-and-monotonicity, connected-space, connected-subsets-of-reals]
proof: full
sources:
  - ref: houchmandzadeh-hamilton-jacobi
    loc: "식 (14)–(16)과 그 아래 (pp.4–5)"
    checked: original
    note: "자유 입자의 해밀턴–야코비 방정식에서 적분 상수가 든 해를 구하고 그 상수로 궤적을 얻는 예를 견주었다. 출처는 해의 편도함수를 운동량으로 읽어 일계 방정식을 푸는 길을 쓴다. 일반 정리로는 진술하지 않는다. 이 항목의 (1)은 그 방정식을 풀지 않고 매개변수에 대한 편도함수를 일정하게 두는 길이다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Hamilton-Jacobi Theory 절 (p.17)"
    checked: original
    note: "배경을 견주었다. 출처는 해밀턴의 1834년, 1835년 논문과 야코비의 1838년의 일을 적고 식은 싣지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언 $L$과 그 정의역 $\Omega$는 [[variational-functional|변분 문제와 범함수]]의 것이고, 해밀토니안 $H$, $\Omega^*$, $H_z$는 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 것이며, 해밀턴–야코비 방정식의 해는 [[hamilton-jacobi-equation|해밀턴–야코비 방정식]]의 것이다. $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하고 해밀토니안과 정준방정식의 가정 (가)와 (나)를 만족한다. $N$은 $\mathbb{R}^3$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이고, 그 원소를 $(x, y, \alpha)$로 쓴다. 실수 $\alpha$에 대하여 $N_\alpha = \{(x, y) \in \mathbb{R}^2 : (x, y, \alpha) \in N\}$으로 둔다. $N_\alpha$는 $\mathbb{R}^2$의 열린집합이다. 두 번 연속미분가능한 $S : N \to \mathbb{R}$의 편도함수를 $S_x = \partial_1 S$, $S_y = \partial_2 S$, $S_\alpha = \partial_3 S$, $S_{y\alpha} = \partial_3\partial_2 S$로 쓴다.

**완전적분.** 두 번 연속미분가능한 함수 $S : N \to \mathbb{R}$가 다음 둘을 만족하면 $S$를 $N$ 위의 $L$의 해밀턴–야코비 방정식의 **완전적분**(complete integral)이라 한다.

- $N_\alpha \ne \emptyset$인 모든 $\alpha$에서, $(x, y)$의 함수 $S(x, y, \alpha)$는 $N_\alpha$ 위의 $L$의 해밀턴–야코비 방정식의 해이다.
- $N$의 모든 점에서 $S_{y\alpha} \ne 0$이다.

다음이 성립한다. $S$는 $N$ 위의 완전적분이고 $a < b$이다.

1. (미분만으로 얻는 극값곡선) $\alpha$, $\beta$가 실수이고, $y : [a, b] \to \mathbb{R}$가 [[continuous-function|연속함수]]이며 모든 $x \in [a, b]$에서 $(x, y(x), \alpha) \in N$이고
   $$
   S_\alpha(x, y(x), \alpha) = \beta
   $$
   라 하자. 그러면 $y$는 $L$의 [[euler-lagrange-equation|극값곡선]]이고 모든 $x \in [a, b]$에서 $L_p(x, y(x), y'(x)) = S_y(x, y(x), \alpha)$이다.
2. (점마다 하나) $(x_0, y_0, \alpha) \in N$이고 $\beta = S_\alpha(x_0, y_0, \alpha)$이면, $\varepsilon > 0$과 연속함수 $y : [x_0 - \varepsilon, x_0 + \varepsilon] \to \mathbb{R}$가 있어 $y(x_0) = y_0$이고 이 구간에서 $y$와 $\alpha$, $\beta$는 (1)의 가정을 만족한다.
3. (거꾸로) $y : [a, b] \to \mathbb{R}$가 $L$의 극값곡선이고 $\alpha$가 실수이며, 모든 $x \in [a, b]$에서 $(x, y(x), \alpha) \in N$이고
   $$
   \begin{aligned}
   &L_p(a, y(a), y'(a)) \\
   &\quad = S_y(a, y(a), \alpha)
   \end{aligned}
   $$
   이라 하자. 그러면 모든 $x \in [a, b]$에서 $L_p(x, y(x), y'(x)) = S_y(x, y(x), \alpha)$이고, $x$의 함수 $S_\alpha(x, y(x), \alpha)$는 $[a, b]$에서 상수함수이다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$ and satisfy the two assumptions under which its Hamiltonian $H$ is defined. Let $N\subseteq\mathbb{R}^3$ be nonempty and open, with points written $(x,y,\alpha)$, and let $N_\alpha=\{(x,y):(x,y,\alpha)\in N\}$. A twice continuously differentiable $S:N\to\mathbb{R}$ is a **complete integral** of the Hamilton–Jacobi equation of $L$ on $N$ if for every $\alpha$ with $N_\alpha\ne\emptyset$ the function $S(\cdot,\cdot,\alpha)$ is a solution on $N_\alpha$, and $S_{y\alpha}\ne0$ everywhere on $N$. Let $S$ be a complete integral. (1) If $\alpha,\beta$ are real and $y:[a,b]\to\mathbb{R}$ is continuous with $(x,y(x),\alpha)\in N$ and $S_\alpha(x,y(x),\alpha)=\beta$ for all $x\in[a,b]$, then $y$ is an extremal of $L$ and $L_p(x,y(x),y'(x))=S_y(x,y(x),\alpha)$ on $[a,b]$. (2) If $(x_0,y_0,\alpha)\in N$ and $\beta=S_\alpha(x_0,y_0,\alpha)$, there are $\varepsilon>0$ and a continuous $y$ on $[x_0-\varepsilon,x_0+\varepsilon]$ with $y(x_0)=y_0$ satisfying the hypotheses of (1). (3) Conversely, if $y$ is an extremal on $[a,b]$ with $(x,y(x),\alpha)\in N$ for all $x$ and $L_p(a,y(a),y'(a))=S_y(a,y(a),\alpha)$, then $L_p(x,y(x),y'(x))=S_y(x,y(x),\alpha)$ for all $x$ and $S_\alpha(x,y(x),\alpha)$ is constant on $[a,b]$.
:::

## 직관

해밀턴–야코비 방정식의 해 하나는 극값곡선의 다발 하나를 줍니다. 매개변수 $\alpha$가 든 해는 다발을 $\alpha$마다 하나씩 줍니다. 극값곡선은 처음 값과 처음 기울기라는 두 수로 정해지므로, 모두 얻으려면 다발의 번호 $\alpha$와 다발 안에서 곡선의 번호가 있어야 합니다. 이 정리에서 둘째 번호가 $\beta = S_\alpha$입니다.

왜 $S_\alpha$가 곡선을 따라 일정할까요? 방정식 $S_x + H(x, y, S_y) = 0$은 모든 $\alpha$에서 성립하므로 $\alpha$로 미분할 수 있고, 그러면 $S_{x\alpha} + H_z\,S_{y\alpha} = 0$입니다. 극값곡선을 따라 $y' = H_z$이므로 왼쪽은 $S_\alpha$를 곡선을 따라 미분한 것입니다.

그래서 완전적분을 하나 찾으면 미분방정식을 더 풀지 않아도 됩니다. $S_\alpha(x, y, \alpha) = \beta$를 $y$에 대해 풀면 극값곡선입니다. $S_{y\alpha} \ne 0$은 이 식을 $y$에 대해 풀 수 있다는 조건입니다.

## 증명

:::idea
$S_\alpha(x, y, \alpha) = \beta$에 음함수 정리를 써서 $y$가 연속미분가능함을 얻고 $x$로 미분한다. 해밀턴–야코비 방정식을 $\alpha$로 미분한 식과 견주면 $y' = H_z(x, y, S_y)$이다.
:::

:::hint
두 식 $S_{x\alpha} + S_{y\alpha}\,y' = 0$과 $S_{x\alpha} + S_{y\alpha}\,H_z = 0$을 빼라.
:::

:::hint
(3)에서는 $y'(x) = H_z(x, y(x), S_y(x, y(x), \alpha))$인 $x$ 전체의 집합이 $[a, b]$에서 닫힌집합이면서 열린집합임을 보여라.
:::

:::proof
"해밀턴 (n)"은 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 번호이고, "H–J (n)"은 [[hamilton-jacobi-equation|해밀턴–야코비 방정식]]의 번호이다. $(x, u, \alpha) \in N$에서
$$
p_\alpha(x, u) = H_z(x, u, S_y(x, u, \alpha))
$$
로 쓴다. H–J (1)에 의해 $N_\alpha \ne \emptyset$이면 $p_\alpha$는 $N_\alpha$ 위의 [[field-of-extremals|장]]의 기울기 함수이다.

$N$의 모든 점에서 $S_x(x, y, \alpha) + H(x, y, S_y(x, y, \alpha)) = 0$이다. $S_x$, $S_y$, $H$는 연속미분가능하므로 $\alpha$로 미분할 수 있고
$$
\begin{aligned}
&\partial_3 S_x(x, y, \alpha) \\
&\quad + p_\alpha(x, y)\,S_{y\alpha}(x, y, \alpha) = 0
\end{aligned}
$$
이다. 이 식을 (ㄱ)이라 부른다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $\partial_1 S_\alpha = \partial_3 S_x$이고 $\partial_2 S_\alpha = S_{y\alpha}$이다.

**(1).** $c \in [a, b]$라 하자. $N_\alpha$에서 $(x, u)$의 함수 $S_\alpha(x, u, \alpha) - \beta$는 연속미분가능하고 $(c, y(c))$에서 $0$이며, $u$에 대한 편도함수 $S_{y\alpha}$는 $0$이 아니다. [[implicit-function-theorem|음함수 정리]]의 (1)과 (4)에 의해 $c$를 품는 열린집합 $W$, $y(c)$를 품는 열린집합 $W'$과 연속미분가능한 $g : W \to \mathbb{R}$가 있어, $x \in W$, $u \in W'$이고 $S_\alpha(x, u, \alpha) = \beta$이면 $u = g(x)$이다. $y$는 연속이므로 $c$에 가까운 $x \in [a, b]$에서 $x \in W$이고 $y(x) \in W'$이며, 따라서 $y(x) = g(x)$이다. $c$는 임의였으므로 $y$는 $[a, b]$에서 [[continuously-differentiable|연속미분가능]]하다. $S_\alpha(x, y(x), \alpha) = \beta$를 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)로 미분하면
$$
\begin{aligned}
&\partial_3 S_x(x, y(x), \alpha) \\
&\quad + S_{y\alpha}(x, y(x), \alpha)\,y'(x) = 0
\end{aligned}
$$
이다. (ㄱ)을 빼면 $S_{y\alpha}\,(y'(x) - p_\alpha(x, y(x))) = 0$이고 $S_{y\alpha} \ne 0$이므로 $y'(x) = p_\alpha(x, y(x))$이다. H–J (2)에 의해 $y$는 극값곡선이고 운동량은 $S_y(x, y(x), \alpha)$이다.

**(2).** (1)의 증명에서처럼 $(x_0, y_0)$에 음함수 정리를 써서 $W$, $W'$, $g$를 얻는다. 그 정리에 의해 $g(x_0) = y_0$이고, 모든 $x \in W$에서 $(x, g(x)) \in N_\alpha$이며 $S_\alpha(x, g(x), \alpha) = \beta$이다. $[x_0 - \varepsilon, x_0 + \varepsilon] \subseteq W$인 $\varepsilon > 0$을 잡고 $g$를 이 구간으로 제한한다.

**(3).** $[a, b]$의 점 $x$ 가운데 $y'(x) = p_\alpha(x, y(x))$인 것 전체의 집합을 $A$라 하자. 해밀턴 (2)에 의해 $H_z(x, u, z)$는 $L_p(x, u, q) = z$인 하나뿐인 $q$이므로, $x \in A$인 것은 정확히 $L_p(x, y(x), y'(x)) = S_y(x, y(x), \alpha)$일 때이다. 가정에 의해 $a \in A$이다. $y'$과 $p_\alpha$가 연속이므로 $A$는 $[a, b]$에서 닫힌집합이다.

$c \in A$라 하자. 극값곡선의 장의 (3)의 (ii)에 의해 $\varepsilon > 0$과 기울기 함수가 $p_\alpha$인 장의 곡선 $w : [c - \varepsilon, c + \varepsilon] \to \mathbb{R}$가 있어 $w(c) = y(c)$이다. $w'(c) = p_\alpha(c, y(c)) = y'(c)$이다. $I = [a, b] \cap [c - \varepsilon, c + \varepsilon]$은 $a < b$이므로 두 점 이상을 갖는 닫힌구간이고, $I$에서 $w$와 $y$는 모두 극값곡선이며 $c$에서 값과 미분계수가 같다. 해밀턴 (5)의 (iii)에 의해 $I$에서 $y = w$이므로 $I \subseteq A$이다. 따라서 $A$는 $[a, b]$에서 열린집합이다.

$[a, b]$는 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 연결이고 $A \ne \emptyset$이므로, [[connected-space|연결공간]]의 (1)에 의해 $A = [a, b]$이다. 이제 모든 $x$에서 $y'(x) = p_\alpha(x, y(x))$이므로, $S_\alpha(x, y(x), \alpha)$를 $x$로 미분하면
$$
\begin{aligned}
&\partial_3 S_x(x, y(x), \alpha) \\
&\quad + S_{y\alpha}(x, y(x), \alpha)\,p_\alpha(x, y(x))
\end{aligned}
$$
이고 (ㄱ)에 의해 $0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 상수함수이다.
:::

## 예시와 반례

:::example[자유 입자]
$L = \tfrac{1}{2}p^2$이면 $S(x, y, \alpha) = \alpha y - \tfrac{1}{2}\alpha^2x$는 $\mathbb{R}^3$에서 완전적분입니다. $S_{y\alpha} = 1$이고 $S_\alpha = y - \alpha x$입니다. $y - \alpha x = \beta$는 기울기가 $\alpha$이고 $0$에서의 값이 $\beta$인 직선이며, 두 수를 바꾸면 모든 극값곡선을 얻습니다.
:::

:::example[던진 공]
$g > 0$이고 $L = \tfrac{1}{2}p^2 - gy$이면 $H = \tfrac{1}{2}z^2 + gy$이고
$$
\begin{aligned}
S(x, y, \alpha) = {} &(\alpha - gx)\,y \\
&+ \frac{(\alpha - gx)^3}{6g}
\end{aligned}
$$
는 $\mathbb{R}^3$에서 완전적분입니다. $S_x = -gy - \tfrac{1}{2}(\alpha - gx)^2$이고 $S_y = \alpha - gx$이기 때문입니다. $S_\alpha = \beta$를 풀면
$$
y = \beta - \frac{(\alpha - gx)^2}{2g}
$$
입니다. $y'' = -g$인 포물선이고, $\beta$는 꼭대기의 높이, $\alpha/g$는 꼭대기에 이르는 $x$입니다.
:::

:::example[길이]
$L = \sqrt{1 + p^2}$이면 $S(x, y, \alpha) = x\cos\alpha + y\sin\alpha$는 $|\alpha| < \tfrac{\pi}{2}$인 $(x, y, \alpha)$ 전체에서 완전적분입니다. $S_x = \cos\alpha > 0$이고 $S_x^2 + S_y^2 = 1$이며 $S_{y\alpha} = \cos\alpha \ne 0$입니다. $S_\alpha = -x\sin\alpha + y\cos\alpha = \beta$는 $x$축과 각 $\alpha$를 이루는 직선입니다.
:::

:::counterexample[상수를 더하기만 한 매개변수]
$L = \tfrac{1}{2}p^2$에서 $S(x, y, \alpha) = y - \tfrac{1}{2}x + \alpha$는 $\alpha$마다 해밀턴–야코비 방정식의 해이지만 $S_{y\alpha} = 0$이므로 완전적분이 아닙니다. $S_\alpha = 1$은 모든 점에서 성립하므로 $\beta = 1$로 두어도 곡선이 정해지지 않습니다.
:::

## 확인 질문

:::check[(1)에서 $y$가 연속이라는 가정을 빼면 어떤 일이 생길 수 있는가?]
$S_\alpha(x, y, \alpha) = \beta$를 만족하는 $y$가 $x$ 하나에 여럿일 수 있습니다. $x$마다 아무것이나 고르면 식은 만족하지만 이어지지 않는 함수가 됩니다. 연속이라는 가정은 음함수 정리가 주는 한 갈래를 계속 따라가게 합니다.
:::

:::check[자유 입자의 완전적분에서 점 $(0, 0)$을 지나고 그 점에서 기울기가 $2$인 극값곡선을 찾으려면 $\alpha$와 $\beta$를 어떻게 정하는가?]
운동량은 $L_p = p = 2$이므로 $S_y(0, 0, \alpha) = \alpha = 2$로 두고, $\beta = S_\alpha(0, 0, 2) = 0$으로 둡니다. $y - 2x = 0$이 그 극값곡선입니다. (3)에 의해 이렇게 정한 식은 극값곡선 전체에서 성립합니다.
:::
