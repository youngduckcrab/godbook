---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[격자에 작용하는 위수 3인 군]
$G = \{e, \sigma, \sigma^2\}$가 원소가 $3$개인 순환군이고 $A = \mathbb{Z} \oplus \mathbb{Z}$라 하자. 정수 $a$, $b$에서
$$
\sigma(a, b) = (-b,\ a - b)
$$
로 정한다.

1. 이 식이 $A$를 $G$-가군으로 만든다는 것을 보여라.
2. $A^G = \{(0, 0)\}$이고 $\operatorname{Nm}_G$의 값이 모두 $(0, 0)$임을 보여라.
3. $I_GA = \{(x, y) \in A : 3 \mid x + y\}$임을 보이고, 몫군 $\operatorname{Ker} \operatorname{Nm}_G / I_GA$의 원소의 개수를 구하여라.
:::

:::solution
1. $\theta(a, b) = (-b, a - b)$로 두면 $\theta : A \to A$는 군 준동형이다. 두 번, 세 번 적용하면
   $$
   \begin{aligned}
   \theta^2(a, b) &= \theta(-b,\ a - b) \\
   &= (b - a,\ -a), \\
   \theta^3(a, b) &= \theta(b - a,\ -a) \\
   &= (a,\ b)
   \end{aligned}
   $$
   이다. $\theta^3 = i_A$이므로 $\theta$는 $A$의 자기동형이고, $\theta^i$는 $i$를 $3$으로 나눈 나머지로 정해진다. 따라서 $\sigma^i$를 $\theta^i$로 보내는 함수 $G \to \operatorname{Aut}(A)$가 있고 그것은 준동형이다. [[g-module|G-가군]]의 (1)의 (ii)에 의해 $A$는 $\sigma^i(a, b) = \theta^i(a, b)$인 작용으로 $G$-가군이다.

2. $G$는 $\sigma$가 생성하는 순환군이므로 [[invariants-and-norm-map|불변원과 노름 사상]]의 (4)에 의해 $A^G = \operatorname{Ker}(\sigma - 1)$이다. $\sigma(a, b) = (a, b)$이면 $-b = a$이고 $a - b = b$이므로 $a = 2b = -b$, 곧 $3b = 0$이다. 따라서 $b = 0$, $a = 0$이고 $A^G = \{(0, 0)\}$이다. 같은 (4)와 1의 계산에 의해
   $$
   \begin{aligned}
   &\operatorname{Nm}_G(a, b) \\
   &\quad = (a, b) + (-b,\ a - b) \\
   &\qquad + (b - a,\ -a) = (0, 0)
   \end{aligned}
   $$
   이다. ($\operatorname{Nm}_G(A) \subseteq A^G$라는 (3)의 (ii)로도 같은 결론을 얻는다.)

3. 불변원과 노름 사상의 (4)에 의해 $I_GA = (\sigma - 1)(A)$이고, 그 원소는
   $$
   \begin{aligned}
   &\sigma(a, b) - (a, b) \\
   &\quad = (-a - b,\ a - 2b)
   \end{aligned}
   $$
   꼴이다. 두 성분의 합은 $-3b$이므로 $3$의 배수이다. 거꾸로 $x + y = 3m$이면 $b = -m$, $a = m - x$로 둘 때 $-a - b = x$이고 $a - 2b = 3m - x = y$이다. 따라서 $I_GA = \{(x, y) : 3 \mid x + y\}$이다.

   2에 의해 $\operatorname{Ker} \operatorname{Nm}_G = A$이다. $(x, y)$를 $[x + y] \in \mathbb{Z}_3$으로 보내는 함수 $A \to \mathbb{Z}_3$은 전사인 준동형이고 그 핵이 $I_GA$이므로, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $A/I_GA \cong \mathbb{Z}_3$이다. 구하는 개수는 $3$이다. $I_GA \subseteq \operatorname{Ker} \operatorname{Nm}_G$는 언제나 성립하지만 같지 않을 수 있다.
:::

:::exercise[상수함수의 코경계]
$G$가 군이고 $A$가 $G$-가군이며 $a \in A$라 하자. $n \ge 0$인 정수에 대하여 값이 모두 $a$인 $n$-코사슬을 $k_n \in C^n(G, A)$로 쓰자.

1. $n$이 짝수이면 $(d^nk_n)(g_1, \dots, g_{n+1}) = g_1a - a$이고, $n$이 홀수이면 $(d^nk_n)(g_1, \dots, g_{n+1}) = g_1a$임을 보여라.
2. $k_n \in Z^n(G, A)$일 조건을 $n$의 홀짝에 따라 구하여라.
3. $k_n \in Z^n(G, A)$일 때 코호몰로지류 $[k_n]$이 $0$인지 아닌지를 $n$마다 정하여라.
:::

:::solution
1. [[group-cochain-complex|군의 코사슬 복합체]]의 $d^n$의 식에 $k_n$을 넣으면
   $$
   \begin{aligned}
   &(d^nk_n)(g_1, \dots, g_{n+1}) \\
   &\quad = g_1a + \sum_{i=1}^{n} (-1)^i a \\
   &\qquad + (-1)^{n+1} a
   \end{aligned}
   $$
   이다. $n$이 짝수이면 가운데 합은 이웃한 두 항씩 지워져 $0$이고($n = 0$이면 빈 합이다) 마지막 항은 $-a$이다. $n$이 홀수이면 가운데 합은 $-a$이고 마지막 항은 $a$이므로 둘이 지워진다.

2. $n$이 짝수일 때 $d^nk_n = 0$인 것은 정확히 모든 $g \in G$에서 $ga = a$일 때, 곧 $a \in A^G$일 때이다. $n$이 홀수일 때 $d^nk_n = 0$이면 $g_1 = e$에서의 값이 $a = 0$이고, 거꾸로 $a = 0$이면 $k_n = 0$이다. 따라서 $n$이 홀수이면 조건은 $a = 0$이다.

3. $n$이 홀수이면 2에 의해 $k_n = 0$이므로 $[k_n] = 0$이다.

   $n \ge 2$가 짝수이고 $a \in A^G$이면, $n - 1$은 홀수이므로 1에 의해
   $$
   \begin{aligned}
   &(d^{n-1}k_{n-1})(g_1, \dots, g_n) \\
   &\quad = g_1a = a
   \end{aligned}
   $$
   이다. 곧 $k_n = d^{n-1}k_{n-1}$이고, [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 (1)의 (ii)에 의해 $[k_n] = 0$이다.

   $n = 0$이고 $a \in A^G$이면 $k_0$은 $C^0(G, A)$의 원소 $a$이다. 군의 코호몰로지 군의 (2)에 의해 $[k_0] = 0$인 것은 정확히 $a = 0$일 때이다. 그러므로 상수함수가 $0$이 아닌 류를 주는 것은 $0$차에서뿐이다.
:::

:::exercise[원소가 4개인 군이 정수에 작용할 때의 1차 코호몰로지]
$V = \{e, \sigma, \tau, \sigma\tau\}$가 $\sigma^2 = \tau^2 = e$, $\sigma\tau = \tau\sigma$인 원소가 $4$개인 군이고, $V$가 $A = \mathbb{Z}$에 $\sigma a = -a$, $\tau a = a$로 작용한다고 하자. $Z^1(V, A)$와 $B^1(V, A)$의 원소를 모두 적고 $H^1(V, A)$의 원소의 개수를 구하여라.
:::

:::solution
$g \in V$가 $A$에 곱하는 부호를 $\varepsilon(g)$라 하자. 곧 $ga = \varepsilon(g)a$이고 $\varepsilon(e) = \varepsilon(\tau) = 1$, $\varepsilon(\sigma) = \varepsilon(\sigma\tau) = -1$이며 $\varepsilon(gh) = \varepsilon(g)\varepsilon(h)$이다.

**코사이클.** $f \in Z^1(V, A)$라 하자. [[low-degree-cocycles|낮은 차수의 코사이클]]의 (1)에 의해 $f(e) = 0$이고
$$
\begin{aligned}
0 = f(\tau^2) &= f(\tau) + \tau f(\tau) \\
&= 2f(\tau)
\end{aligned}
$$
이므로 $f(\tau) = 0$이다. $p = f(\sigma)$로 두면 $f(\sigma\tau) = f(\sigma) + \sigma f(\tau) = p$이다. 따라서 $f$는 $\varepsilon(g) = -1$인 $g$에서 $p$, 나머지에서 $0$인 함수이다.

거꾸로 정수 $p$에 대하여 이런 함수를 $f_p$라 하면 $2f_p(g) = p(1 - \varepsilon(g))$이고
$$
\begin{aligned}
&2f_p(g) + 2\varepsilon(g)f_p(h) \\
&\quad = p(1 - \varepsilon(g)) \\
&\qquad + p(\varepsilon(g) - \varepsilon(gh)) \\
&\quad = p(1 - \varepsilon(gh)) = 2f_p(gh)
\end{aligned}
$$
이다. 정수에서 $2$를 지우면 $f_p(gh) = f_p(g) + g\,f_p(h)$이므로 $f_p \in Z^1(V, A)$이다. 그러므로 $Z^1(V, A) = \{f_p : p \in \mathbb{Z}\}$이다.

**코경계.** 같은 (1)에 의해 $B^1(V, A)$의 원소는 $a \in \mathbb{Z}$에 대하여 $g$를 $ga - a$로 보내는 함수이다. 그 값은 $\varepsilon(g) = -1$이면 $-2a$, 아니면 $0$이므로 이 함수는 $f_{-2a}$이다. 따라서 $B^1(V, A) = \{f_p : p \text{는 짝수}\}$이다.

$p$를 $f_p$로 보내는 함수 $\mathbb{Z} \to Z^1(V, A)$는 동형사상이고 $2\mathbb{Z}$를 $B^1(V, A)$로 보낸다. 그러므로 $H^1(V, A)$의 원소는 $[f_0]$과 $[f_1]$의 $2$개이다.
:::

:::exercise[노름을 두 번에 나누어 취하기]
$G$가 유한군이고 $N$이 $G$의 정규부분군이며 $A$가 $G$-가군이라 하자. $A^N$은 [[invariants-and-norm-map|불변원과 노름 사상]]의 (6)의 $G/N$-가군이다.

1. $a \in A$이면 $\operatorname{Nm}_N(a) \in A^N$이고
   $$
   \operatorname{Nm}_G(a) = \operatorname{Nm}_{G/N}\bigl(\operatorname{Nm}_N(a)\bigr)
   $$
   임을 보여라.
2. $\operatorname{Nm}_N(A) = A^N$이고 $\operatorname{Nm}_{G/N}(A^N) = A^G$이면 $\operatorname{Nm}_G(A) = A^G$임을 보여라.
3. $G$가 $\sigma$가 생성하는 원소가 $4$개인 순환군이고 $N = \{e, \sigma^2\}$이며 $A = \mathbb{Z}$에 $\sigma a = -a$로 작용한다고 하자. 이 경우를 계산하여 2의 역, 곧 "$\operatorname{Nm}_G(A) = A^G$이면 $\operatorname{Nm}_N(A) = A^N$이다"가 성립하지 않음을 보여라.
:::

:::solution
1. $\operatorname{Nm}_N(a) \in A^N$은 불변원과 노름 사상의 (3)의 (ii)를 군 $N$에 쓴 것이다. $G$의 원소를 $N$의 잉여류마다 묶어 더하면, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)에 의해
   $$
   \operatorname{Nm}_G(a) = \sum_{C \in G/N}\ \sum_{x \in C} xa
   $$
   이다. $C = gN$이면 $n$을 $gn$으로 보내는 함수 $N \to C$가 전단사이므로, 같은 항목의 (3)과 [[g-module|G-가군]]의 (2)에 의해
   $$
   \begin{aligned}
   \sum_{x \in C} xa &= \sum_{n \in N} g(na) \\
   &= g \operatorname{Nm}_N(a) \\
   &= (gN)\operatorname{Nm}_N(a)
   \end{aligned}
   $$
   이다. 이것을 $C \in G/N$에 대하여 더한 것이 $\operatorname{Nm}_{G/N}(\operatorname{Nm}_N(a))$이다.

2. 1에 의해 $\operatorname{Nm}_G(A) = \operatorname{Nm}_{G/N}(\operatorname{Nm}_N(A))$이다. 가정을 차례로 쓰면 이것은 $\operatorname{Nm}_{G/N}(A^N) = A^G$이다.

3. $\sigma^2$은 $\mathbb{Z}$에 자명하게 작용하므로 $A^N = \mathbb{Z}$이고 $\operatorname{Nm}_N(a) = 2a$이다. 따라서 $\operatorname{Nm}_N(A) = 2\mathbb{Z} \ne A^N$이다. $G/N$은 원소가 $2$개이고 $\sigma N$이 $A^N$에 $-1$을 곱하므로 $\operatorname{Nm}_{G/N}(b) = b - b = 0$이다. 1에 의해 $\operatorname{Nm}_G(a) = 0$이다. 한편 $\sigma a = a$, 곧 $-a = a$인 정수는 $0$뿐이므로 $A^G = \{0\}$이다. 그러므로 $\operatorname{Nm}_G(A) = A^G$이지만 $\operatorname{Nm}_N(A) \ne A^N$이다.
:::

:::exercise[변수마다 준동형인 두 변수 함수]
$G$가 군이고 $A$가 자명한 $G$-가군이라 하자. $\beta : G \times G \to A$가 모든 $g, g', h \in G$에서
$$
\begin{aligned}
\beta(gg', h) &= \beta(g, h) + \beta(g', h), \\
\beta(h, gg') &= \beta(h, g) + \beta(h, g')
\end{aligned}
$$
를 만족한다고 하자.

1. $\beta \in Z^2(G, A)$임을 보여라.
2. $G$가 아벨군이면 $B^2(G, A)$의 모든 원소 $f$가 $f(g, h) = f(h, g)$를 만족함을 보여라.
3. $n \ge 2$가 정수이고 $G = \mathbb{Z}_n \times \mathbb{Z}_n$(덧셈 표기), $A = \mathbb{Z}_n$이라 하자. $x = (x_1, x_2)$, $y = (y_1, y_2)$에서 $\beta(x, y) = x_1y_2$, $\beta'(x, y) = x_2y_1$로 정한다. 오른쪽은 [[integers-modulo-n|법 n의 정수]]의 곱이다. $[\beta] \ne 0$이고 $[\beta'] = -[\beta]$임을 보여라.
:::

:::solution
1. 작용이 자명하므로 [[low-degree-cocycles|낮은 차수의 코사이클]]의 (2)의 2-코사이클 조건은 $\beta(h, k) + \beta(g, hk) = \beta(gh, k) + \beta(g, h)$이다. 가정에 의해 양쪽은 모두
   $$
   \beta(g, h) + \beta(g, k) + \beta(h, k)
   $$
   이다.

2. 같은 (2)에 의해 $f \in B^2(G, A)$이면 $f(g, h) = c(h) - c(gh) + c(g)$인 함수 $c : G \to A$가 있다. $gh = hg$이므로 $g$와 $h$를 바꾸어도 값이 같다.

3. $G$가 덧셈 표기이므로 위의 $gg'$은 $g + g'$으로 읽는다. 곱의 분배법칙에 의해 $\beta$와 $\beta'$은 가정을 만족하고, 1에 의해 $Z^2(G, A)$의 원소이다. $x = ([1], [0])$, $y = ([0], [1])$이면 $\beta(x, y) = [1]$이고 $\beta(y, x) = [0]$이다. $n \ge 2$이므로 둘은 다르고, 2에 의해 $\beta \notin B^2(G, A)$이다. 곧 $[\beta] \ne 0$이다.

   $c : G \to A$를 $c(x) = x_1x_2$로 정하면
   $$
   \begin{aligned}
   &(d^1c)(x, y) \\
   &\quad = y_1y_2 + x_1x_2 \\
   &\qquad - (x_1 + y_1)(x_2 + y_2) \\
   &\quad = -(x_1y_2 + x_2y_1)
   \end{aligned}
   $$
   이다. 곧 $\beta + \beta' = d^1(-c)$이므로 $[\beta] + [\beta'] = 0$이다.
:::

:::exercise[위수와 서로소인 부분 떼어 내기]
$G$가 유한군이고 $A$가 유한집합인 $G$-가군이며, $k$, $l$이 자연수이고
$$
\begin{gathered}
|A| = kl, \quad \gcd(k, l) = 1, \\
\gcd(l, |G|) = 1
\end{gathered}
$$
이라 하자. $B = \{a \in A : k \cdot a = 0\}$으로 둔다.

1. $B$는 $A$의 $G$-부분가군이고, $n \ge 1$인 모든 정수 $n$에서 $H^n(G, A) \cong H^n(G, B)$임을 보여라.
2. $|G| = 4$이고 $A = \mathbb{Z}_{12}$가 $G$-가군일 때, 1이 성립하는 $B$를 적어라. 작용은 무엇이어도 된다.
:::

:::solution
1. $C = \{a \in A : l \cdot a = 0\}$으로 두자. 정수배를 하는 함수는 준동형이고 [[g-module|G-가군]]의 (2)에 의해 작용과 교환되므로, $B$와 $C$는 $G$-준동형의 핵이고 G-가군의 (3)의 (iii)에 의해 $A$의 $G$-부분가군이다.

   [[bezout-identity|베주 항등식]]에 의해 $uk + vl = 1$인 정수 $u$, $v$가 있다. $a \in A$이면
   $$
   a = (vl) \cdot a + (uk) \cdot a
   $$
   이다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $(kl) \cdot a = 0$이므로 앞의 항은 $B$의, 뒤의 항은 $C$의 원소이다. $a \in B \cap C$이면 두 항이 모두 $0$이므로 $a = 0$이다. 따라서 $(b, c)$를 $b + c$로 보내는 함수 $B \oplus C \to A$는 전단사이고, $G$-준동형이므로 $G$-동형사상이다. [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 (4)와 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 (6)에 의해
   $$
   \begin{aligned}
   H^n(G, A) &\cong H^n(G, B) \\
   &\quad \oplus H^n(G, C)
   \end{aligned}
   $$
   이다.

   이제 $n \ge 1$이라 하자. $u'l + v'|G| = 1$인 정수 $u'$, $v'$이 있다. $c \in C$이면 $l \cdot c = 0$이므로 $(v'|G|) \cdot c = c$이다. 곧 $C$에서 $|G|$배와 $v'$배는 서로 역함수이고, $|G|$배는 $C$의 전단사이다. [[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (3)에 의해 $H^n(G, C) = \{0\}$이고, 따라서 $H^n(G, A) \cong H^n(G, B)$이다.

2. $k = 4$, $l = 3$이면 $\gcd(4, 3) = 1$이고 $\gcd(3, 4) = 1$이다. $4 \cdot [x] = [0]$인 것은 정확히 $12 \mid 4x$, 곧 $3 \mid x$일 때이므로
   $$
   B = \{[0], [3], [6], [9]\}
   $$
   이다.
:::

:::exercise[되돌리는 준동형과 단사]
$G$가 유한군이고 $u : A \to B$, $v : B \to A$가 $G$-준동형이며, $q$가 정수이고 모든 $a \in A$에서 $v(u(a)) = q \cdot a$라 하자.

1. $\gcd(q, |G|) = 1$이면 $n \ge 1$인 모든 정수 $n$에서 $u_* : H^n(G, A) \to H^n(G, B)$가 단사임을 보여라.
2. $X$가 원소가 $k \ge 1$개인 유한집합이고 $G$가 $X$에 작용한다고 하자. $X$에서 $\mathbb{Z}$로의 함수 전체 $W$를 $(gm)(x) = m(g^{-1} \cdot x)$인 작용으로 $G$-가군으로 보고, 자명한 $G$-가군 $\mathbb{Z}$에서 정수 $r$을 값이 $r$뿐인 함수로 보내는 $G$-준동형을 $u : \mathbb{Z} \to W$라 하자. $\gcd(k, |G|) = 1$이면 $n \ge 1$에서 $u_*$가 단사임을 보여라.
3. $G = \{e, \sigma\}$이고 $X = \{x_0, x_1\}$이며 $\sigma$가 두 점을 맞바꾸면 $u_* : H^2(G, \mathbb{Z}) \to H^2(G, W)$가 단사가 아님을 보여라.
:::

:::solution
1. [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 (2)와 (3)에 의해 $v_* \circ u_* = (v \circ u)_*$는 $q$배이다. $u_*(\xi) = 0$이면 $q \cdot \xi = 0$이다. [[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (2)에 의해 $|G| \cdot \xi = 0$이다. [[bezout-identity|베주 항등식]]에 의해 $xq + y|G| = 1$인 정수 $x$, $y$가 있으므로 $\xi = xq \cdot \xi + y|G| \cdot \xi = 0$이다.

2. $v : W \to \mathbb{Z}$를 $v(m) = \sum_{x \in X} m(x)$로 정하자. $x$를 $g^{-1} \cdot x$로 보내는 함수는 $X$의 전단사이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)에 의해 $v(gm) = v(m)$이고, $v$는 $G$-준동형이다. 정수 $r$에서 $v(u(r)) = kr$이므로 1을 $q = k$에 쓴다.

3. $f \in C^2(G, \mathbb{Z})$를 $f(\sigma, \sigma) = 1$이고 나머지 세 값이 $0$인 함수라 하자. $c(e) = 0$, $c(\sigma) = 1$인 $c : G \to \mathbb{Z}$에 대하여 $c(h) - c(gh) + c(g) = 2f(g, h)$이다. 실제로 $g = h = \sigma$이면 왼쪽은 $1 - 0 + 1 = 2$이고, $g$나 $h$가 $e$이면 $0$이다. 곧 $2f = d^1c$이므로 $2 \cdot d^2f = d^2(d^1c) = 0$이고, 정수에서 $2$를 지우면 $d^2f = 0$이다.

   $f = d^1b$인 $b : G \to \mathbb{Z}$가 있다면 $0 = f(e, e) = b(e)$이고 $1 = f(\sigma, \sigma) = 2b(\sigma) - b(e) = 2b(\sigma)$인데 이런 정수 $b(\sigma)$는 없다. 따라서 $H^2(G, \mathbb{Z})$에서 $[f] \ne 0$이다.

   이제 $w \in W$를 $w(x_0) = 1$, $w(x_1) = 0$인 함수라 하고, $c' : G \to W$를 $c'(e) = 0$, $c'(\sigma) = w$로 정하자. $\sigma w$는 $x_0$에서 $0$, $x_1$에서 $1$이므로
   $$
   \begin{aligned}
   &(d^1c')(\sigma, \sigma) \\
   &\quad = \sigma w - c'(e) + w = u(1)
   \end{aligned}
   $$
   이다. $g = e$이면 $(d^1c')(e, h) = c'(h) - c'(h) + c'(e) = 0$이고, $h = e$이면 $(d^1c')(g, e) = g\,c'(e) - c'(g) + c'(g) = 0$이다. 곧 $u \circ f = d^1c'$이므로 $u_*[f] = 0$이다. $[f] \ne 0$이므로 $u_*$는 단사가 아니다. 여기서 $k = |G| = 2$이므로 2의 가정이 성립하지 않는다.
:::
