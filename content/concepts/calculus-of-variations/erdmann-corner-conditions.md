---
title: 바이어슈트라스–에르트만 꺾인 점 조건
title_en: The Weierstrass–Erdmann Corner Conditions
aliases: [바이어슈트라스–에르트만 조건, 에르트만 조건, 꺾인 점 조건, 모서리 조건, Weierstrass-Erdmann corner conditions, Erdmann corner conditions, second Erdmann condition]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 최소인 함수가 꺾일 때 꺾인 점의 양쪽에서 같아야 하는 두 양을 찾는다. 하나는 약한 극소이면 충분하지만 다른 하나는 강한 극소라야 한다는 것을 증명과 예로 보이고, 기울기에 대한 이계 편도함수가 양수이면 꺾인 점이 생기지 않음을 보인다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, first-variation, euler-lagrange-equation, regularity-of-extremals, beltrami-identity, du-bois-reymond-lemma, leibniz-integral-rule, continuous-function-on-a-rectangle, distance-to-a-set, heine-borel-in-rn, continuous-partials-imply-differentiable, jacobian-matrix, chain-rule-along-a-curve, chain-rule, continuous-on-closed-interval-is-uniformly-continuous, interior-extremum, mean-value-theorem, interval, k-times-continuously-differentiable, rules-for-higher-derivatives-of-real-functions, second-partial-derivatives]
proof: full
sources:
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§1의 (ii), 식 (1.5) (p.3)"
    checked: original
    note: "꺾인 점에서 L_p 와 L − y′L_p 의 양쪽 극한이 같다는 두 조건을 여러 미지함수의 경우에 증명 없이 적은 자리이다. 출처는 두 조건을 모두 약한 극소의 필요조건으로 적었는데, 둘째 조건은 약한 극소에서 성립하지 않을 수 있다. (4)가 그런 문제이다. 이 항목은 미지함수가 하나인 경우만 다루고, 둘째 조건을 강한 극소에 대해 진술하며, (1)–(4)의 증명은 이 항목에서 짠 것이다."
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "Example 4 (pp.6–7)"
    checked: original
    note: "(4)와 예시에서 쓰는 라그랑지언의 네 배로, 꺾인 함수가 최소인 문제를 다룬 자리이다. (4)의 끝값과 함수는 이 항목에서 고른 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$, 꺾인 점, 한쪽 값 $y'(c\pm)$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, $L_x$, $L_p$, 변분 문제와 허용함수는 [[variational-functional|변분 문제와 범함수]]의 것이다. 약한 극소, 강한 극소, 엄격한 극소는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이고, 적분 꼴과 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이다. $a < b$이고 $L$은 $\Omega$ 위의 라그랑지언이며, $y_0$은 변분 문제의 허용함수이다. $[a, b]$의 점 $c$에 대하여, $a < c < b$이면 $y_0'(c-)$와 $y_0'(c+)$를 양 끝으로 하는 [[interval|닫힌구간]]을 $S_c$라 하고, 두 값이 같으면 $S_c$는 그 값 하나로 된 집합이다. $S_a = \{y_0'(a)\}$, $S_b = \{y_0'(b)\}$로 둔다.

다음이 성립한다.

1. (첫째 조건) $y_0$이 약한 극소이거나, 더 일반적으로 적분 꼴을 만족하면, $a < c < b$인 모든 $c$에서
   $$
   \begin{aligned}
   &L_p(c, y_0(c), y_0'(c-)) \\
   &\quad = L_p(c, y_0(c), y_0'(c+))
   \end{aligned}
   $$
   이다.
2. (둘째 조건) $y_0$이 강한 극소이거나, 약한 극소이고 꺾인 점이 없다고 하자. 그러면 실수 $C$가 있어 $y_0$의 꺾인 점이 아닌 모든 $x \in [a, b]$에서
   $$
   \begin{aligned}
   &L(x, y_0(x), y_0'(x)) \\
   &\quad - y_0'(x)\,L_p(x, y_0(x), y_0'(x)) \\
   &= C + \int_a^x L_x(t, y_0(t), y_0'(t))\,dt
   \end{aligned}
   $$
   이다. 따라서 $y_0$이 강한 극소이면 $a < c < b$인 모든 $c$에서
   $$
   \begin{aligned}
   &L(c, y_0(c), y_0'(c-)) \\
   &\ - y_0'(c-)\,L_p(c, y_0(c), y_0'(c-)) \\
   &= L(c, y_0(c), y_0'(c+)) \\
   &\ - y_0'(c+)\,L_p(c, y_0(c), y_0'(c+))
   \end{aligned}
   $$
   이다. (1)과 이 등식을 **바이어슈트라스–에르트만 꺾인 점 조건**(Weierstrass–Erdmann corner conditions)이라 한다.
3. (꺾이지 않을 조건) $y_0$이 적분 꼴을 만족한다고 하자.
   - (i) $a < c < b$이고, 모든 $q \in S_c$에서 $(c, y_0(c), q) \in \Omega$이며, $q \in S_c$에서의 값이 $L_p(c, y_0(c), q)$인 함수가 단사이면, $c$는 $y_0$의 꺾인 점이 아니다.
   - (ii) $k$가 $2$ 이상인 정수이고 $L$이 [[k-times-continuously-differentiable|k번 연속미분가능]]하다고 하자. 모든 $c \in [a, b]$와 $q \in S_c$에서 $(c, y_0(c), q) \in \Omega$이고 $L_{pp}(c, y_0(c), q) \ne 0$이면, $y_0$은 꺾인 점이 없는 극값곡선이고 $[a, b]$에서 [[rules-for-higher-derivatives-of-real-functions|k번 연속미분가능]]하다. 특히 $\mathbb{R}^2$의 어떤 열린집합 $G$에 대하여 $\Omega = \{(x, u, q) : (x, u) \in G\}$이고 $\Omega$의 모든 점에서 $L_{pp} > 0$이면, 약한 극소는 모두 $k$번 연속미분가능한 극값곡선이다.
4. (둘째 조건은 약한 극소로 모자란다) $\Omega = \mathbb{R}^3$, $L(x, y, p) = \tfrac{1}{4}(p^2 - 1)^2$, $a = 0$, $b = 2$, $A = 0$, $B = \tfrac{3}{7}$이라 하고, $y_0$이 $[0, 1]$에서 $\tfrac{8}{7}x$, $[1, 2]$에서 $\tfrac{8}{7} - \tfrac{5}{7}(x - 1)$이라 하자. $y_0$은 엄격한 약한 극소이지만 강한 극소가 아니다. $1$의 양쪽에서 $L_p$의 값은 모두 $\tfrac{120}{343}$이고, $L - y_0'L_p$의 값은 왼쪽에서 $-\tfrac{3615}{9604}$, 오른쪽에서 $\tfrac{2976}{9604}$이다.
:::

:::english
Let $y_0$ be admissible for the variational problem of $L$ on $[a,b]$; for $a<c<b$ let $S_c$ be the closed interval with end points $y_0'(c-)$ and $y_0'(c+)$ (one point if they agree), and $S_a=\{y_0'(a)\}$, $S_b=\{y_0'(b)\}$. (1) If $y_0$ is a weak minimum, or merely satisfies the integral form of the Euler–Lagrange equation, then $L_p$ has the same value from both sides at every interior point. (2) If $y_0$ is a strong minimum, or a weak minimum without corners, then $L-y_0'L_p=C+\int_a^xL_x\,dt$ off the corners for some constant $C$; hence for a strong minimum $L-y_0'L_p$ also has the same value from both sides. These are the **Weierstrass–Erdmann corner conditions**. (3) Let $y_0$ satisfy the integral form. If $(c,y_0(c),q)\in\Omega$ for $q\in S_c$ and $q\mapsto L_p(c,y_0(c),q)$ is injective on $S_c$, then $c$ is not a corner. If $L$ is $k$ times continuously differentiable, $k\ge2$, and $(c,y_0(c),q)\in\Omega$ with $L_{pp}(c,y_0(c),q)\ne0$ for all $c\in[a,b]$, $q\in S_c$, then $y_0$ is an extremal without corners and is $k$ times continuously differentiable. In particular, if $\Omega=\{(x,u,q):(x,u)\in G\}$ and $L_{pp}>0$ on $\Omega$, every weak minimum is such an extremal. (4) For $L=\frac14(p^2-1)^2$ on $[0,2]$ with $A=0$, $B=\frac37$, the function with slope $\frac87$ on $[0,1]$ and $-\frac57$ on $[1,2]$ is a strict weak minimum but not a strong minimum; at $1$ both values of $L_p$ are $\frac{120}{343}$, while $L-y_0'L_p$ is $-\frac{3615}{9604}$ on the left and $\frac{2976}{9604}$ on the right.
:::

## 직관

꺾인 점이 있는 최소를 그려 놓고 꺾인 점을 조금 옮겨 봅시다. 위아래로 옮겨도 값이 줄지 않고, 왼쪽이나 오른쪽으로 옮겨도 값이 줄지 않아야 합니다. 위아래로 옮기는 것에서 첫째 조건이, 옆으로 옮기는 것에서 둘째 조건이 나옵니다.

두 방향은 같아 보이지만 다릅니다. 꺾인 점을 위로 조금 올리면 양쪽 선의 기울기가 조금씩 바뀔 뿐입니다. 꺾인 점을 오른쪽으로 옮기면, 옛 꺾인 점과 새 꺾인 점 사이의 짧은 구간에서 기울기가 $y_0'(c+)$ 근처에서 $y_0'(c-)$ 근처로 통째로 뜁니다. 함수의 값은 조금만 달라졌지만 기울기는 가깝지 않습니다. 그래서 옆으로 옮긴 함수와 견주려면 강한 극소라야 합니다. (4)는 이 차이가 실제로 일어나는 예입니다.

두 조건을 그림 하나로 볼 수도 있습니다. $x$와 $y$를 꺾인 점에 묶어 두고 $q$에 대한 $L$의 그래프를 그리면, 첫째 조건은 두 기울기에서 그은 접선이 나란하다는 뜻이고 둘째 조건은 두 접선의 절편이 같다는 뜻입니다. 둘을 합치면 접선 하나가 그래프에 두 군데에서 닿습니다. $L$이 $p$에 대해 순볼록이면 그런 접선이 없으므로 꺾인 점도 생기지 않습니다. 첫째 조건만으로도 그렇다는 것이 (3)입니다.

## 증명

:::idea
첫째 조건은 적분 꼴에 이미 들어 있다. 둘째 조건은 $y$에 무엇을 더하는 대신 $x$ 쪽을 $x + s\zeta(x)$로 밀어서 얻는다. 치환하면 $s$가 피적분함수 안으로 들어가고, $s$로 미분한 것에 뒤부아레몽 보조정리를 쓴다.
:::

:::hint
$h_s(x) = x + s\zeta(x)$이고 $z_s = y_0 \circ h_s^{-1}$이면 $z_s$의 기울기는 얼마인가? $\mathfrak{J}_L(z_s)$를 $x$에 대한 적분으로 바꾸어라.
:::

:::hint
$z_s$와 $y_0$의 값은 고르게 가깝다. 기울기도 가까운가? $y_0$에 꺾인 점이 없으면 어떤가?
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고, "E–L (n)"은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 번호이다.

**(1).** 약한 극소는 E–L (1)에 의해 적분 꼴을 만족하고, 등식은 E–L (3)의 마지막 문장이다.

**(2).** $\zeta \in \mathsf{PC}^1_0[a, b]$라 하자. 모든 $x$에서 $|\zeta(x)| \le N$이고 모든 한쪽 값에서 $|\zeta'(c\pm)| \le N$, $|y_0'(c\pm)| \le N$인 $N \ge 1$을 잡는다. $|s| \le \tfrac{1}{2N}$인 실수 $s$에 대하여 $h_s(x) = x + s\zeta(x)$로 두면 $h_s \in \mathsf{PC}^1[a, b]$이고 $h_s'(c\pm) = 1 + s\zeta'(c\pm) \ge \tfrac{1}{2}$이다. $h_s(a) = a$, $h_s(b) = b$이므로 조각 (12)에 의해 $h_s$는 $[a, b]$에서 $[a, b]$로의 순증가인 전단사이고 $z_s = y_0 \circ h_s^{-1} \in \mathsf{PC}^1[a, b]$이다. $z_s(a) = A$, $z_s(b) = B$이고 $z_s(h_s(x)) = y_0(x)$이다. 유한 개의 점을 뺀 $x$에서 [[chain-rule|연쇄법칙]]으로 $z_s'(h_s(x))\,h_s'(x) = y_0'(x)$이고, $h_s$는 순증가이고 연속이므로 한쪽 극한을 잡아
$$
z_s'(h_s(x)\pm) = \frac{y_0'(x\pm)}{1 + s\zeta'(x\pm)}
$$
이다.

*$z_s$는 허용함수이다.* $y_0$, $\zeta$가 함께 조각마다 연속미분가능해지는 분할의 점을 $x_0, \dots, x_m$이라 하고(조각 (5)의 (v)), $[x_{i-1}, x_i]$ 위로 제한한 두 함수를 $y_i$, $\zeta_i$라 하자. $x \in [x_{i-1}, x_i]$, $|s| \le \tfrac{1}{2N}$에 대하여
$$
\begin{aligned}
&T_i(x, s) = \Bigl(x + s\zeta_i(x),\ y_i(x), \\
&\qquad\qquad \frac{y_i'(x)}{1 + s\zeta_i'(x)}\Bigr)
\end{aligned}
$$
로 둔다. $z_s$의 한쪽 값에서의 세 수는 모두 어떤 $T_i(x, s)$이고, $T_i(x, 0)$은 모두 콤팩트 집합 $K_{y_0} \subseteq \Omega$의 점이다(변분 문제와 범함수의 (2)). $\Omega \ne \mathbb{R}^3$이면 여집합까지의 거리는 $K_{y_0}$에서 연속이고 양수이므로([[distance-to-a-set|점과 집합 사이의 거리]]의 (3), (5)) [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 최솟값 $r > 0$을 갖는다. $\Omega = \mathbb{R}^3$이면 $r = 1$로 둔다. $1 + s\zeta_i'(x) \ge \tfrac{1}{2}$이므로 $T_i(x, s)$와 $T_i(x, 0)$의 거리는
$$
|s|N + |s| \cdot 2N^2 \le 3N^2|s|
$$
이하이다. $s_1 = \min\bigl\{\tfrac{1}{2N}, \tfrac{r}{4N^2}\bigr\}$로 두면 $|s| \le s_1$일 때 모든 $T_i(x, s)$는 $\Omega$의 점이고, $z_s$는 허용함수이다.

*미분.* 조각 (12)의 치환 공식에 $h = h_s$를 쓰면 $|s| \le s_1$에서
$$
\begin{aligned}
&\mathfrak{J}_L(z_s) = \sum_{i=1}^m \int_{x_{i-1}}^{x_i} F_i(x, s)\,dx, \\
&F_i(x, s) = L(T_i(x, s))\,(1 + s\zeta_i'(x))
\end{aligned}
$$
이다. $F_i$는 닫힌 직사각형 $[x_{i-1}, x_i] \times [-s_1, s_1]$에서 연속이다([[continuous-function-on-a-rectangle|직사각형 위의 연속함수]]의 (2)와 연속함수의 합성). $L$은 미분가능하고([[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능하다는 정리]]) 그 벡터의 성분은 편도함수이므로([[jacobian-matrix|야코비 행렬]]의 (4)), [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $F_i$는 $s$에 대해 미분가능하고 그 미분계수는, $\sigma = 1 + s\zeta_i'(x)$로 쓰고 $L$, $L_x$, $L_p$를 $T_i(x, s)$에서 잴 때
$$
\begin{aligned}
E_i(x, s) = {} &\Bigl(L_x\,\zeta_i(x) \\
&\ - L_p\,\frac{y_i'(x)\,\zeta_i'(x)}{\sigma^2}\Bigr)\sigma \\
&+ L\,\zeta_i'(x)
\end{aligned}
$$
이다. $E_i$도 연속이다. [[leibniz-integral-rule|적분 기호 아래의 미분]]의 (1)에 의해 $\varphi(s) = \mathfrak{J}_L(z_s)$는 $[-s_1, s_1]$에서 미분가능하고, $s = 0$을 넣으면
$$
\begin{aligned}
\varphi'(0) = \int_a^b \bigl(&L_x\,\zeta \\
&+ (L - y_0' L_p)\,\zeta'\bigr)\,dx
\end{aligned}
$$
이다. 여기서 $L$, $L_x$, $L_p$는 $(x, y_0(x), y_0'(x))$에서의 값이다.

*$\varphi'(0) = 0$이다.* $y_0$이 강한 극소이고 $\delta$가 그 정의의 것이라 하자. $X = h_s(x)$이면 조각 (5)의 (iv)에 의해
$$
\begin{aligned}
&|z_s(X) - y_0(X)| \\
&\quad = |y_0(x) - y_0(h_s(x))| \\
&\quad \le N \cdot |s|N
\end{aligned}
$$
이므로 $|s|$가 작으면 모든 $X$에서 $|z_s(X) - y_0(X)| < \delta$이고 $\varphi(0) \le \varphi(s)$이다. [[interior-extremum|극값을 갖는 점에서 미분계수는 0]]이라는 정리((3))에 의해 $\varphi'(0) = 0$이다.

$y_0$이 약한 극소이고 꺾인 점이 없는 경우에는 기울기도 견주어야 한다. 값의 차는 위의 어림 그대로이다. $X = h_s(x)$가 $z_s$의 꺾인 점이 아니면
$$
\begin{aligned}
&|z_s'(X) - y_0'(X)| \\
&\quad \le \Bigl|\frac{y_0'(x)}{1 + s\zeta'(x\pm)} - y_0'(x)\Bigr| \\
&\qquad + |y_0'(x) - y_0'(h_s(x))|
\end{aligned}
$$
이고 첫 항은 $2N^2|s|$ 이하이다. $y_0'$은 $[a, b]$ 위의 연속함수이므로 [[continuous-on-closed-interval-is-uniformly-continuous|고르게 연속]]이고, $|x - h_s(x)| \le |s|N$이므로 둘째 항도 $|s|$가 작으면 모든 $x$에서 한꺼번에 작다. 따라서 $|s|$가 작으면 $z_s$는 약한 극소의 정의에서 견주는 함수이고 역시 $\varphi'(0) = 0$이다.

*마무리.* 모든 $\zeta \in \mathsf{PC}^1_0[a, b]$에서 $\int_a^b (g\zeta + f\zeta') = 0$이고, $f = L - y_0' L_p$와 $g = L_x$는 $x$가 꺾인 점이 아닐 때 정해지는 조각마다 연속인 함수이다. $f$는 꺾인 점이 아닌 모든 점에서 연속이다(변분 문제와 범함수의 (1), 조각 (1)의 (ii)와 (5)의 (ii)). [[du-bois-reymond-lemma|뒤부아레몽 보조정리]]의 (2)에 의해 첫째 등식이, (4)의 (i)에 의해 둘째 등식이 나온다.

**(3).** (i). (1)에 의해 $S_c$의 두 끝점에서 $L_p(c, y_0(c), q)$의 값이 같다. 이 함수가 단사이므로 두 끝점은 같고, 조각 (5)의 (ii)에 의해 $c$는 꺾인 점이 아니다.

(ii). $a < c < b$라 하자. $S_c$에서 $q$의 함수 $L_p(c, y_0(c), q)$의 미분계수는 $L_{pp}(c, y_0(c), q)$이고 $0$이 아니다. 서로 다른 두 점에서 값이 같으면 [[mean-value-theorem|평균값 정리]]에 의해 그 사이에 미분계수가 $0$인 점이 있어 모순이다. 따라서 단사이고 (i)에 의해 $c$는 꺾인 점이 아니다. $a$와 $b$는 꺾인 점이 아니므로 $y_0$은 꺾인 점이 없는 극값곡선이다. 이제 $x$마다 $S_x = \{y_0'(x)\}$이므로 $L_{pp}(x, y_0(x), y_0'(x)) \ne 0$이고, [[regularity-of-extremals|극값곡선의 정칙성]]의 (2)에 의해 $y_0$은 $k$번 연속미분가능하다. 마지막 문장의 $\Omega$에서는 $(c, y_0(c)) \in G$이므로 모든 $q$에서 $(c, y_0(c), q) \in \Omega$이고, 약한 극소는 E–L (1)에 의해 적분 꼴을 만족한다.

**(4).** $L_p = p(p^2 - 1)$이고 $L - pL_p = -\tfrac{1}{4}(p^2 - 1)(3p^2 + 1)$이다. $p = \tfrac{8}{7}$이면 $p^2 - 1 = \tfrac{15}{49}$, $3p^2 + 1 = \tfrac{241}{49}$이고, $p = -\tfrac{5}{7}$이면 $p^2 - 1 = -\tfrac{24}{49}$, $3p^2 + 1 = \tfrac{124}{49}$이다. 따라서
$$
\begin{gathered}
\tfrac{8}{7} \cdot \tfrac{15}{49} = \tfrac{120}{343}, \\
\bigl(-\tfrac{5}{7}\bigr)\bigl(-\tfrac{24}{49}\bigr) = \tfrac{120}{343}, \\
-\tfrac{1}{4} \cdot \tfrac{15 \cdot 241}{49^2} = -\tfrac{3615}{9604}, \\
\tfrac{1}{4} \cdot \tfrac{24 \cdot 124}{49^2} = \tfrac{2976}{9604}
\end{gathered}
$$
이다. 뒤의 두 값이 다르므로 (2)에 의해 $y_0$은 강한 극소가 아니다.

약한 극소임을 보인다. 전개하면 모든 실수 $p$, $q$에서
$$
\begin{aligned}
&L(q) - L(p) - (q - p)L_p(p) \\
&\ = \tfrac{1}{4}(q - p)^2\bigl((q + p)^2 + 2p^2 - 2\bigr)
\end{aligned}
$$
이다($L$은 $p$만의 함수이므로 다른 변수를 적지 않았다). $p = \tfrac{8}{7}$이면 $2p^2 - 2 = \tfrac{30}{49} > 0$이므로 괄호 안은 늘 양수이다. $p = -\tfrac{5}{7}$이고 $|q - p| < \tfrac{1}{14}$이면 $q + p < -\tfrac{10}{7} + \tfrac{1}{14} = -\tfrac{19}{14}$이므로 $(q + p)^2 > \tfrac{361}{196} > \tfrac{48}{49} = 2 - 2p^2$이고 괄호 안은 역시 양수이다. $y$가 허용함수이고 두 함수의 꺾인 점이 아닌 모든 $x$에서 $|y'(x) - y_0'(x)| < \tfrac{1}{14}$이라 하자. $L_p(y_0'(x))$는 늘 $\tfrac{120}{343}$이고 $\int_0^2 (y' - y_0') = 0$이므로
$$
\begin{aligned}
&\mathfrak{J}_L(y) - \mathfrak{J}_L(y_0) \\
&= \int_0^2 \bigl(L(y') - L(y_0') \\
&\qquad - (y' - y_0')L_p(y_0')\bigr)\,dx \ge 0
\end{aligned}
$$
이다. 등호이면 조각 (4)에 의해 유한 개의 점을 빼고 피적분함수가 $0$이고, 그런 $x$에서 $y'(x) = y_0'(x)$이므로 조각 (6)에 의해 $y = y_0$이다.
:::

## 예시와 반례

:::example[꺾인 점의 기울기가 정해진다]
$L = \tfrac{1}{4}(p^2 - 1)^2$인 변분 문제에서 강한 극소가 꺾인 점을 가지면 그 양쪽 기울기는 $1$과 $-1$입니다. 두 기울기를 $p \ne q$라 하면 첫째 조건은 $p^3 - p = q^3 - q$, 곧 $p^2 + pq + q^2 = 1$입니다. 둘째 조건은 $3p^4 - 2p^2 = 3q^4 - 2q^2$, 곧
$$
(p^2 - q^2)\bigl(3(p^2 + q^2) - 2\bigr) = 0
$$
입니다. $p = -q$이면 첫째 조건에서 $p^2 = 1$입니다. $p^2 + q^2 = \tfrac{2}{3}$이면 첫째 조건에서 $pq = \tfrac{1}{3}$이고 $(p - q)^2 = 0$이 되어 $p \ne q$에 어긋납니다.
:::

:::example[꺾인 점이 없는 약한 극소]
$L = \tfrac{1}{2}p^2 + \tfrac{1}{2}y^2$이면 $L_x = 0$이므로 (2)는 약한 극소 $y_0$에서 $L - y_0' L_p = \tfrac{1}{2}y_0^2 - \tfrac{1}{2}(y_0')^2$이 상수라는 뜻입니다. $L_{pp} = 1$이므로 (3)에 의해 꺾인 점은 처음부터 없습니다. [[beltrami-identity|벨트라미 항등식]]은 두 번 미분가능한 극값곡선에서 같은 식을 얻습니다. (2)는 두 번 미분가능하다는 것을 가정하지 않는 대신 극소라는 것을 씁니다.
:::

:::counterexample[적분 꼴만으로는 둘째 조건이 나오지 않는다]
(4)의 $y_0$은 적분 꼴을 만족하는 엄격한 약한 극소인데도 둘째 조건이 성립하지 않습니다. 꺾인 점 $1$을 $1 + s$로 옮긴 함수, 곧 $[0, 2]$에서 두 기울기를 조금 고쳐 $1 + s$에서 꺾이게 한 함수는 $s$가 작으면 $y_0$과 값이 가깝습니다. 그러나 $1$과 $1 + s$ 사이에서 기울기의 차는 $\tfrac{13}{7}$에 가깝습니다. $|y' - y_0'| < \tfrac{1}{14}$이라는 조건이 이런 함수를 견주는 대상에서 뺍니다.
:::

:::counterexample[이계 편도함수가 0이 되면 꺾일 수 있다]
$L = (p^2 - 1)^2$에서는 $L_{pp} = 12p^2 - 4$가 $p = \pm\tfrac{1}{\sqrt{3}}$에서 $0$이고, 기울기 $1$과 $-1$ 사이에 이 점들이 있습니다. 그래서 (3)을 쓸 수 없고, 실제로 $[0, 1]$, $A = B = 0$의 문제에서 $\tfrac{1}{2} - |x - \tfrac{1}{2}|$은 꺾인 전역 최소입니다. 두 기울기에서의 $L_{pp}$는 $8$로 양수라는 점을 눈여겨보십시오. 양쪽 기울기에서만 보아서는 모자라고 그 사이를 모두 보아야 합니다.
:::

## 확인 질문

:::check[$L = \sqrt{1 + p^2}$인 문제의 약한 극소가 꺾일 수 있는가?]
없습니다. $L_{pp} = (1 + p^2)^{-3/2} > 0$이므로 (3)의 (ii)의 마지막 문장에 의해 약한 극소는 모두 꺾인 점이 없습니다. 가장 짧은 그래프가 꺾이지 않는다는 뜻입니다.
:::

:::check[(2)의 증명에서 강한 극소라는 가정은 어디에 쓰였는가?]
$\varphi(0) \le \varphi(s)$를 얻는 한 곳입니다. $z_s$가 허용함수라는 것과 $\varphi'(0)$의 식은 $y_0$이 아무 허용함수여도 성립합니다. $z_s$는 $y_0$과 값이 고르게 가깝지만, $y_0$이 꺾여 있으면 옮겨진 꺾인 점 근처에서 기울기가 가깝지 않습니다.
:::
