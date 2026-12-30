---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[사차함수의 임계점 셋]
$f : \mathbb{R}^2 \to \mathbb{R}$를 $f(x) = x_1^4 + x_2^4 - 4x_1x_2$로 정한다.

1. $f$가 모스 함수임을 보이고 임계점과 모스 지수를 모두 구하라.
2. $\lVert x \rVert = 2$인 모든 $x$에서 $\langle \operatorname{grad} f(x), x \rangle > 0$임을 보여라. 이것을 써서 1의 임계점에서 $(-1)^\lambda$($\lambda$는 모스 지수)의 합이 $1$이어야 함을 임계점을 구하지 않고 설명하라.
3. $f$에는 모스 지수가 $2$인 임계점이 없다. [[morse-functions-and-index-sum|모스 함수의 임계점과 지표의 합]]의 (3)과 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
1. $\partial_1f(x) = 4x_1^3 - 4x_2$, $\partial_2f(x) = 4x_2^3 - 4x_1$이다. 둘 다 $0$이면 $x_2 = x_1^3$이고 $x_1 = x_2^3 = x_1^9$이므로 $x_1$은 $0$, $1$, $-1$ 가운데 하나이다. 임계점은 $(0, 0)$, $(1, 1)$, $(-1, -1)$이다.
   $$
   \operatorname{Hess} f(x) = \begin{pmatrix} 12x_1^2 & -4 \\ -4 & 12x_2^2 \end{pmatrix}
   $$
   의 행렬식은 $(0, 0)$에서 $-16$, 나머지 두 점에서 $128$이다. 모두 $0$이 아니므로 $f$는 모스 함수이다. [[nondegenerate-critical-point|비퇴화 임계점과 모스 지수]]의 (3)에 의해 $(0, 0)$의 지수는 홀수이므로 $1$이다. $(1, 1)$과 $(-1, -1)$의 지수는 $0$이나 $2$인데, 헤세 행렬의 이차형식이 $e_1$에서 $12 > 0$이므로 $\mathbb{R}^2$ 전체가 음인 부분공간일 수 없고, 지수는 $0$이다.

2. $\lVert x \rVert = 2$이면 $2(x_1^4 + x_2^4) \ge (x_1^2 + x_2^2)^2 = 16$이고 $2x_1x_2 \le x_1^2 + x_2^2 = 4$이므로
   $$
   \begin{aligned}
   &\langle \operatorname{grad} f(x), x \rangle \\
   &\quad = 4(x_1^4 + x_2^4) - 8x_1x_2 \\
   &\quad \ge 32 - 16 > 0
   \end{aligned}
   $$
   이다. 곧 $\operatorname{grad} f$는 $D = C(0_{\mathbb{R}^2}, 2)$의 경계에서 바깥쪽 벡터이다([[manifold-with-boundary|경계가 있는 다양체]]의 (9)의 (ii)). $x$를 $x$로 보내는 벡터장도 그렇고 그 유일한 영점의 지표는 $1$이므로, [[poincare-hopf-theorem|푸앵카레–호프 정리]]의 (6)에 의해 $D$ 안의 $\operatorname{grad} f$의 영점의 지표의 합은 $1$이다. 같은 부등식은 $\lVert x \rVert = r \ge 2$에서도 $2r^4 - 4r^2 > 0$으로 성립하므로 $D$ 밖에는 임계점이 없다. 모스 함수의 임계점과 지표의 합의 (1)의 (ii)에 의해 지수가 $\lambda$인 임계점의 지표는 $(-1)^\lambda$이므로 구하는 합은 $1$이다. 1의 결과로 세면 $-1 + 1 + 1 = 1$이다.

3. 그 (3)은 콤팩트 다양체 위의 모스 함수에 대한 것이고 $\mathbb{R}^2$는 콤팩트가 아니다. 콤팩트이면 최댓값을 갖는 점이 모스 지수가 $2$인 임계점이 되지만, $f(te_1) = t^4$이므로 $f$에는 최댓값이 없다.
:::

:::exercise[두 안장을 맞추는 좌표]
$f, g : \mathbb{R}^2 \to \mathbb{R}$를
$$
\begin{aligned}
f(x) &= x_1x_2 + x_2^3, \\
g(x) &= \cos x_2 - \cos x_1
\end{aligned}
$$
으로 정한다.

1. 매끄러운 미분동형 $\Phi : \mathbb{R}^2 \to \mathbb{R}^2$가 있어, $y = \Phi(x)$로 쓰면 모든 $x \in \mathbb{R}^2$에서 $f(x) = -y_1^2 + y_2^2$임을 식을 찾아 보여라. $f$의 임계점과 모스 지수를 모두 구하라.
2. $f(x) = 0$인 점의 집합을 그리고, $\Phi$가 이것을 어떤 집합으로 보내는지 말하라.
3. $0_{\mathbb{R}^2}$은 $g$의 비퇴화 임계점이고 지수가 1에서 구한 것과 같음을 보여라. $0_{\mathbb{R}^2}$을 품는 열린집합 사이의 매끄러운 미분동형 $h$로서 $h(0_{\mathbb{R}^2}) = 0_{\mathbb{R}^2}$이고 $g(h(x)) = f(x)$인 것을 식으로 적어라.
:::

:::solution
1. $f(x) = x_2(x_1 + x_2^2)$이다. 두 수의 곱은 합의 반의 제곱에서 차의 반의 제곱을 뺀 것이므로
   $$
   \begin{aligned}
   y_1 &= \tfrac{1}{2}(x_1 + x_2^2 - x_2), \\
   y_2 &= \tfrac{1}{2}(x_1 + x_2^2 + x_2)
   \end{aligned}
   $$
   로 두면 $y_2^2 - y_1^2 = (y_2 - y_1)(y_2 + y_1) = x_2(x_1 + x_2^2) = f(x)$이다. $\Phi(x) = (y_1, y_2)$는 매끄럽고, $x_2 = y_2 - y_1$, $x_1 = y_1 + y_2 - (y_2 - y_1)^2$이 역함수를 주며 이것도 매끄럽다. 따라서 $\Phi$는 미분동형이다.

   $\Phi^{-1}$은 상이 $\mathbb{R}^2$ 전체인 국소 매개화이고 $f(\Phi^{-1}(y)) = -y_1^2 + y_2^2$이다. 오른쪽의 임계점은 $0_{\mathbb{R}^2}$뿐이므로 $f$의 임계점은 $\Phi^{-1}(0_{\mathbb{R}^2}) = 0_{\mathbb{R}^2}$뿐이고, [[morse-lemma|모스 보조정리]]의 (2)에 의해 비퇴화이며 지수는 $1$이다.

2. $f(x) = 0$인 것은 $x_2 = 0$이거나 $x_1 = -x_2^2$일 때이다. 곧 $x_1$축과, 왼쪽으로 열린 포물선의 합집합이고 둘은 원점에서만 만난다. $\Phi$는 $x_2 = 0$을 직선 $y_1 = y_2$로, $x_1 = -x_2^2$을 직선 $y_1 = -y_2$로 보낸다.

3. $\operatorname{grad} g(x) = (\sin x_1, -\sin x_2)$는 원점에서 영벡터이고 $\operatorname{Hess} g(0_{\mathbb{R}^2}) = \operatorname{diag}(1, -1)$이므로 원점은 지수가 $1$인 비퇴화 임계점이다. 차원과 지수가 같으므로 모스 보조정리의 (3)에 의해 $h$가 있다. 식으로는 다음과 같다. $\cos t = 1 - 2\sin^2\tfrac{t}{2}$이므로
   $$
   g(z) = 2\sin^2\tfrac{z_1}{2} - 2\sin^2\tfrac{z_2}{2}
   $$
   이다. $\sqrt{2}\sin\tfrac{z_1}{2} = y_2$, $\sqrt{2}\sin\tfrac{z_2}{2} = y_1$이 되게 하면 되므로, $y = \Phi(x)$에 대하여
   $$
   \begin{aligned}
   h(x) = \bigl(&2\arcsin\tfrac{y_2}{\sqrt{2}}, \\
   &2\arcsin\tfrac{y_1}{\sqrt{2}}\bigr)
   \end{aligned}
   $$
   로 둔다. $|y_1|, |y_2| < \sqrt{2}$인 $x$의 열린집합에서 $h$는 정해지고, $-\pi < z_1, z_2 < \pi$인 열린집합으로 가는 매끄러운 미분동형이다. $\sqrt{2}\sin\tfrac{t}{2}$가 $-\pi < t < \pi$에서 양수인 도함수를 갖고 $-\sqrt{2}$와 $\sqrt{2}$ 사이의 모든 값을 한 번씩 갖기 때문이다. $g(h(x)) = y_2^2 - y_1^2 = f(x)$이고 $h(0_{\mathbb{R}^2}) = 0_{\mathbb{R}^2}$이다.
:::

:::exercise[한 변수 함수의 표준꼴]
$r > 0$이고 $f : (-r, r) \to \mathbb{R}$가 매끄러운 함수라 하자. $k$는 자연수이고
$$
\begin{aligned}
&f(0) = f'(0) = \cdots \\
&\quad = f^{(k-1)}(0) = 0, \\
&f^{(k)}(0) \ne 0
\end{aligned}
$$
이다.

1. $f(t) = t^kg(t)$인 매끄러운 $g : (-r, r) \to \mathbb{R}$가 있고 $g(0) = \tfrac{1}{k!}f^{(k)}(0)$임을 보여라.
2. $0$을 품는 열린구간 $J \subseteq (-r, r)$와, $\sigma(0) = 0$이고 도함수가 양수인 매끄러운 함수 $\sigma : J \to \mathbb{R}$가 있어, 모든 $t \in J$에서 $f(t) = \varepsilon\sigma(t)^k$임을 보여라. $\varepsilon$은 $f^{(k)}(0)$의 부호이다. $k = 2$일 때 이것은 어떤 정리인가?
3. $0$에서의 값과 모든 계수의 미분계수가 $0$인 매끄러운 함수에는, 상수함수 $0$이 아니어도 2와 같은 표현이 어떤 $k$와 $\varepsilon$으로도 없을 수 있음을 보여라.
:::

:::solution
한 변수 함수를 $te_1$에서의 값이 $f(t)$인 함수로 보고 앞 항목들을 쓴다.

1. $k$에 대한 귀납법을 쓴다. [[smooth-division-lemma|매끄러운 함수의 나눗셈]]의 (2)를 $n = 1$, $p = 0$에 쓰면 $f(0) = 0$이므로 $f(t) = tg_1(t)$인 매끄러운 $g_1$이 있고 $g_1(0) = f'(0)$이다. $k = 1$이면 끝났다. $k \ge 2$라 하자. 곱을 $j$번 미분하면($j \ge 1$)
   $$
   f^{(j)}(t) = tg_1^{(j)}(t) + jg_1^{(j-1)}(t)
   $$
   이므로 $g_1^{(j-1)}(0) = \tfrac{1}{j}f^{(j)}(0)$이다. 따라서 $g_1$은 $k$를 $k - 1$로 바꾼 가정을 만족한다. 귀납 가정에 의해 $g_1(t) = t^{k-1}g(t)$인 매끄러운 $g$가 있고
   $$
   \begin{aligned}
   g(0) &= \tfrac{1}{(k-1)!}g_1^{(k-1)}(0) \\
   &= \tfrac{1}{(k-1)!} \cdot \tfrac{1}{k}f^{(k)}(0)
   \end{aligned}
   $$
   이다. $f(t) = t^kg(t)$이다.

2. $g(0)$의 부호는 $\varepsilon$이므로 $0$을 품는 어떤 열린구간에서 $\varepsilon g(t) > 0$이다. 거기서 $\sigma(t) = t(\varepsilon g(t))^{1/k}$로 두면 $\sigma$는 매끄럽고 $\varepsilon\sigma(t)^k = \varepsilon t^k \cdot \varepsilon g(t) = f(t)$이다. $\sigma(0) = 0$이고 $\sigma'(0) = (\varepsilon g(0))^{1/k} > 0$이므로, 구간을 줄여 $J$ 위에서 $\sigma' > 0$이게 할 수 있다.

   $k = 2$이면 $f'(0) = 0$, $f''(0) \ne 0$이므로 $0$은 비퇴화 임계점이다. $\sigma$는 $J$에서 열린구간 $\sigma(J)$로 가는 매끄러운 미분동형이고, 그 역함수를 매개화로 쓰면 $f$는 $\varepsilon y^2$이 된다. $m = 1$일 때의 [[morse-lemma|모스 보조정리]]의 (1)이고, $\varepsilon = -1$이면 지수가 $1$, $\varepsilon = 1$이면 지수가 $0$이다.

3. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 $\lambda$를 잡는다. $t > 0$이면 $\lambda(t) = \exp(-t^{-1})$이고 $t \le 0$이면 $\lambda(t) = 0$이다. 그 (1)에 의해 $\lambda$는 매끄럽다. $t < 0$에서 $\lambda$의 도함수는 모두 $0$이고 도함수들은 연속이므로 $0$에서의 미분계수도 모두 $0$이다. $0$을 품는 열린구간 $J$에서 $\lambda = \varepsilon\sigma^k$이고 $\sigma(0) = 0$, $\sigma' > 0$이라 하자. $t < 0$인 $t \in J$에서 $\sigma(t) < 0$이므로 $\lambda(t) = \varepsilon\sigma(t)^k \ne 0$인데, $\lambda(t) = 0$이므로 모순이다.
:::

:::exercise[한 점까지의 거리의 제곱]
$M \subseteq \mathbb{R}^N$이 $m$차원 다양체이고 $m \ge 1$이라 하자. $q \in \mathbb{R}^N$에 대하여 $L_q : M \to \mathbb{R}$를 $L_q(x) = \lVert x - q \rVert^2$으로 정한다.

1. $p \in M$이 $L_q$의 임계점인 것은 정확히 $q - p$가 $T_pM$의 모든 벡터와 직교할 때임을 보여라.
2. $L_q$가 모스 함수인 $q$ 전체의 집합이 $\mathbb{R}^N$에서 조밀함을 보여라.
3. $M = \{(t, t^2) : t \in \mathbb{R}\} \subseteq \mathbb{R}^2$이고 $q = (a, b)$일 때, $L_q$가 모스 함수가 아닌 것은 정확히 $27a^2 = 16\bigl(b - \tfrac{1}{2}\bigr)^3$일 때임을 보여라.
4. 3에서 $a = 0$이고 $b \ne \tfrac{1}{2}$일 때 $L_q$의 임계점과 모스 지수를 모두 구하라.
:::

:::solution
1. $L_q$는 $\mathbb{R}^N$ 전체에서 정한 매끄러운 함수의 제한이므로 $h \in T_pM$에서 $d_pL_q(h) = 2\langle p - q, h \rangle$이다([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (1)과 (8)). 이것이 모든 $h$에서 $0$인 것이 임계점의 조건이다.

2. $f(x) = \lVert x \rVert^2$으로 정한 $f : M \to \mathbb{R}$에 대하여
   $$
   L_q(x) = f(x) + \langle -2q, x \rangle + \lVert q \rVert^2
   $$
   이다. [[morse-functions-exist|모스 함수는 많다]]의 기호로 $L_q = f_{-2q} + \lVert q \rVert^2$이고, 상수를 더해도 임계점과 비퇴화인지는 바뀌지 않으므로([[nondegenerate-critical-point|비퇴화 임계점과 모스 지수]]의 (7)의 (i)) $L_q$가 모스 함수인 것은 $f_{-2q}$가 모스 함수인 것과 같다. $q_0 \in \mathbb{R}^N$과 $\delta > 0$이 주어지면 모스 함수는 많다의 (4)에 의해 $\lVert c + 2q_0 \rVert < 2\delta$이고 $f_c$가 모스 함수인 $c$가 있다. $q = -\tfrac{1}{2}c$로 두면 $\lVert q - q_0 \rVert < \delta$이고 $L_q$는 모스 함수이다.

3. $M$은 $\psi(te_1) = (t, t^2)$ 하나로 매개화된다. $u(t) = L_q(t, t^2) = (t - a)^2 + (t^2 - b)^2$이라 하고 $\beta = b - \tfrac{1}{2}$로 쓰면
   $$
   \begin{aligned}
   u'(t) &= 4t^3 - 4\beta t - 2a, \\
   u''(t) &= 12t^2 - 4\beta
   \end{aligned}
   $$
   이다. 모스 함수가 아닌 것은 정확히 $u'(t) = u''(t) = 0$인 $t$가 있을 때이다. $u''(t) = 0$이면 $\beta = 3t^2$이고, 이것을 $u'(t) = 0$에 넣으면 $a = -4t^3$이다. 따라서 $27a^2 = 432t^6 = 16\beta^3$이다. 거꾸로 $27a^2 = 16\beta^3$이라 하고 $a = -4t^3$인 실수 $t$를 잡으면 $16\beta^3 = 432t^6$, 곧 $\beta^3 = (3t^2)^3$이므로 $\beta = 3t^2$이고 $u'(t) = u''(t) = 0$이다.

4. $a = 0$이면 $u'(t) = 4t(t^2 - \beta)$이다. $\beta < 0$이면 임계점은 $(0, 0)$뿐이고 $u''(0) = -4\beta > 0$이므로 지수는 $0$이다. $\beta > 0$이면 임계점은 $(0, 0)$과 $(\pm\sqrt{\beta}, \beta)$의 셋이다. $u''(0) = -4\beta < 0$이므로 $(0, 0)$의 지수는 $1$이고, $u''(\pm\sqrt{\beta}) = 8\beta > 0$이므로 나머지 둘의 지수는 $0$이다. $q$가 포물선의 축을 따라 $(0, \tfrac{1}{2})$을 지나 올라가는 순간 가장 가까운 점이 하나에서 둘로 갈라진다.
:::

:::exercise[두 모스 함수의 곱]
$m, \ell \ge 1$이고 $M$이 $m$차원, $P$가 $\ell$차원 다양체이며, $f : M \to \mathbb{R}$와 $g : P \to \mathbb{R}$가 모스 함수라 하자. $F : M \frown P \to \mathbb{R}$를 $F(x \frown y) = f(x)g(y)$로 정한다.

1. $p$와 $q$가 $f$와 $g$의 임계점이고 $f(p) \ne 0$, $g(q) \ne 0$이면 $p \frown q$가 $F$의 비퇴화 임계점임을 보여라. $f(p)$와 $g(q)$가 모두 양수이고 지수가 $\lambda$, $\mu$이면 $F$에서의 지수는 얼마인가?
2. $f$와 $g$의 값이 모두 양수이면 $F$가 모스 함수임을 보여라.
3. $M = P = \mathbb{S}^1$이고 $f(x) = g(x) = x_1$일 때 $F$의 임계점과 모스 지수를 모두 구하라. $F$는 모스 함수인가? 지수를 세어 지표합을 구하고 확인하라.
4. $f$와 $g$가 모스 함수여도 $F$는 모스 함수가 아닐 수 있음을 보여라.
:::

:::solution
1. $\psi_1$, $\psi_2$가 $\psi_1(u) = p$, $\psi_2(v) = q$인 국소 매개화이면 $u' \frown v'$을 $\psi_1(u') \frown \psi_2(v')$으로 보내는 $\psi$는 $M \frown P$의 국소 매개화이다. $\hat{f} = f \circ \psi_1$, $\hat{g} = g \circ \psi_2$로 쓰자. $F \circ \psi$의 편도함수는
   $$
   \begin{aligned}
   &\hat{g}(v')\,\partial_i\hat{f}(u'), \\
   &\hat{f}(u')\,\partial_j\hat{g}(v')
   \end{aligned}
   $$
   이므로 $p \frown q$는 $F$의 임계점이다. $G(x \frown y) = g(q)f(x) + f(p)g(y)$라 하면 $p \frown q$는 $G$의 임계점이기도 하다. $\hat{f}$의 변수 하나와 $\hat{g}$의 변수 하나로 미분한 $F \circ \psi$의 이계 편도함수는 $\partial_i\hat{f}(u')\,\partial_j\hat{g}(v')$이고 $u \frown v$에서 $0$이다. 나머지 이계 편도함수는 $u \frown v$에서 $g(q)\,\partial_j\partial_i\hat{f}(u)$와 $f(p)\,\partial_j\partial_i\hat{g}(v)$이다. 이것은 $G \circ \psi$의 이계 편도함수와 같으므로 $F$와 $G$는 $p \frown q$에서 같은 헤세 행렬을 갖는다.

   [[nondegenerate-critical-point|비퇴화 임계점과 모스 지수]]의 (7)의 (i)에 의해 $p$와 $q$는 $g(q)f$와 $f(p)g$의 비퇴화 임계점이고, [[morse-function-examples|모스 함수의 예]]의 (4)에 의해 $p \frown q$는 $G$의, 따라서 $F$의 비퇴화 임계점이다. 지수는 두 지수의 합이다. $f(p), g(q) > 0$이면 $\lambda + \mu$이다. 일반으로는 $g(q) < 0$이면 $\lambda$를 $m - \lambda$로, $f(p) < 0$이면 $\mu$를 $\ell - \mu$로 바꾼다.

2. 1의 편도함수의 식에서 $\hat{f}$와 $\hat{g}$가 $0$이 되지 않으므로 $x \frown y$가 $F$의 임계점이면 $x$는 $f$의, $y$는 $g$의 임계점이다. 1에 의해 모두 비퇴화이다.

3. $\mathbb{S}^1$에서 $x_1$의 임계점은 $e_1$과 $-e_1$이고 지수는 $1$과 $0$이다(모스 함수의 예의 (1)). $x \frown y$가 $F$의 임계점인 것은 $g(y)\,d_xf = 0$이고 $f(x)\,d_yg = 0$일 때이다. $g(y) \ne 0$이면 $d_xf = 0$이므로 $f(x) \ne 0$이고 $d_yg = 0$이다. $g(y) = 0$이면 $y = \pm e_2$이고 $d_yg \ne 0$이므로 $f(x) = 0$, $x = \pm e_2$이다. 임계점은 여덟 개이다.

   - *$x$와 $y$가 $\pm e_1$인 네 점.* 1에 의해 지수는 다음과 같다. $e_1 \frown e_1$에서 $1 + 1 = 2$이다. $(-e_1) \frown (-e_1)$에서는 두 인자가 모두 음수이므로 $(1 - 0) + (1 - 0) = 2$이다. $e_1 \frown (-e_1)$에서는 $f$의 지수 $1$이 $1 - 1 = 0$으로 바뀌고 $g$의 지수 $0$은 그대로이므로 $0$이고, $(-e_1) \frown e_1$에서도 $0$이다.
   - *$x$와 $y$가 $\pm e_2$인 네 점.* 각으로 읽으면 $F$는 $\cos s\cos t$이고 $\cos s = \cos t = 0$이다. 헤세 행렬의 대각성분은 $-\cos s\cos t = 0$이고 나머지 성분은 $\sin s\sin t$로 $1$이나 $-1$이다. 행렬식이 $-1$이므로 비퇴화이고 지수는 $1$이다.

   따라서 $F$는 모스 함수이고 $c_0 = 2$, $c_1 = 4$, $c_2 = 2$이다. [[morse-functions-and-index-sum|모스 함수의 임계점과 지표의 합]]의 (2)에 의해 지표합은 $2 - 4 + 2 = 0$이고, [[index-sums-of-manifolds|지표합의 계산]]의 (4)와 맞는다.

4. $M = P = \mathbb{S}^1$이고 $f(x) = g(x) = 1 + x_1$이라 하자. 상수를 더한 것이므로 둘 다 모스 함수이다. $f(-e_1) = 0$이고 $-e_1$은 $f$의 임계점이므로, 1의 편도함수의 식에 의해 모든 $y \in \mathbb{S}^1$에서 $(-e_1) \frown y$는 $F$의 임계점이다. 이 점들은 고립되어 있지 않으므로 비퇴화 임계점과 모스 지수의 (5)에 의해 퇴화이고 $F$는 모스 함수가 아니다. 임계점에서의 값이 $0$이 아니라는 1의 가정이 필요하다.
:::

:::exercise[임계점이 셋뿐인 함수]
$L = \mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$이고 $f : L \to \mathbb{R}$를
$$
\begin{aligned}
f(x) = {}&x_2 + x_4 \\
&- (x_2x_3 + x_1x_4)
\end{aligned}
$$
로 정한다. $\psi(s, t) = (\cos s, \sin s, \cos t, \sin t)$로 두면 $f(\psi(s, t)) = \sin s + \sin t - \sin(s + t)$이다.

1. $f$의 임계점이 정확히 셋임을 보여라. 그 가운데 둘은 비퇴화임을 보이고 모스 지수를 구하라.
2. 나머지 한 임계점 $o$에서 접그래디언트 $\operatorname{grad}_L f$의 지표를 구하라. 헤세 행렬을 셈하지 않고 $o$가 퇴화 임계점이라는 것을 끌어내라.
3. $L$ 위의 모스 함수에는 임계점이 적어도 넷 있음을 보여라. 모든 $\varepsilon > 0$에 대하여, 모든 $x \in L$에서 $|h(x) - f(x)| < \varepsilon$이고 임계점이 $f$보다 많은 모스 함수 $h : L \to \mathbb{R}$가 있음을 보여라.
:::

:::solution
1. $\psi$를 작은 열린집합으로 제한한 것은 $L$의 국소 매개화이다. $u(s, t) = \sin s + \sin t - \sin(s + t)$의 편도함수는
   $$
   \begin{aligned}
   \partial_1u &= \cos s - \cos(s + t), \\
   \partial_2u &= \cos t - \cos(s + t)
   \end{aligned}
   $$
   이다. 둘 다 $0$이면 $\cos s = \cos t$이므로 $2\pi$의 정수배를 빼고 $t = -s$이거나 $t = s$이다. $t = -s$이면 $\cos s = \cos 0 = 1$이므로 $s = t = 0$이다. $t = s$이면 $\cos s = \cos 2s = 2\cos^2 s - 1$이므로 $\cos s$는 $1$이나 $-\tfrac{1}{2}$이고, $s = t = 0$이거나 $s = t = \tfrac{2}{3}\pi$이거나 $s = t = -\tfrac{2}{3}\pi$이다. 거꾸로 이 셋은 두 식을 만족한다. 따라서 임계점은 $o = e_1 \frown e_1$과
   $$
   \begin{aligned}
   p_+ &= \psi\bigl(\tfrac{2}{3}\pi, \tfrac{2}{3}\pi\bigr), \\
   p_- &= \psi\bigl(-\tfrac{2}{3}\pi, -\tfrac{2}{3}\pi\bigr)
   \end{aligned}
   $$
   의 셋이다. $w = \sin(s + t)$로 쓰면 헤세 행렬은
   $$
   \begin{pmatrix} w - \sin s & w \\ w & w - \sin t \end{pmatrix}
   $$
   이다. $p_+$에서 $\sin s = \sin t = \tfrac{\sqrt{3}}{2}$, $w = -\tfrac{\sqrt{3}}{2}$이므로 대각성분은 $-\sqrt{3}$이고 행렬식은 $3 - \tfrac{3}{4} = \tfrac{9}{4}$이다. 행렬식이 양수이고 대각성분이 음수이므로 [[second-derivative-test-in-rn|다변수 이계 판정법]]의 (5)의 (ii)에 의해 엄격한 극대이고, [[nondegenerate-critical-point|비퇴화 임계점과 모스 지수]]의 (6)의 (ii)에 의해 지수는 $2$이다. $p_-$에서는 모든 성분의 부호가 반대이므로 같은 항목의 (7)의 (i)에 의해 지수는 $0$이다.

2. $\operatorname{grad}_L f$의 영점은 임계점 셋이고([[morse-functions-exist|모스 함수는 많다]]의 (1)의 (i)), [[morse-functions-and-index-sum|모스 함수의 임계점과 지표의 합]]의 (1)의 (ii)에 의해 $p_+$와 $p_-$에서의 지표는 모두 $1$이다. [[index-sums-of-manifolds|지표합의 계산]]의 (4)에 의해 $I(L) = 0$이므로 [[poincare-hopf-theorem|푸앵카레–호프 정리]]의 (2)에서 $o$의 지표는 $-2$이다. $o$가 비퇴화였다면 다시 (1)의 (ii)에 의해 지표가 $1$이나 $-1$이어야 하므로 $o$는 퇴화 임계점이다.

   (직접 보면 $o$에서 $\sin s = \sin t = w = 0$이므로 헤세 행렬은 영행렬이다. 원숭이 안장과 같은 지표이다.)

3. $L$ 위의 모스 함수에서 $c_0 - c_1 + c_2 = I(L) = 0$이고, 모스 함수의 임계점과 지표의 합의 (3)의 (ii)에 의해 $c_0, c_2 \ge 1$이다. 따라서 $c_1 = c_0 + c_2 \ge 2$이고 임계점은 적어도 넷이다.

   $L$은 콤팩트이므로 모스 함수는 많다의 (5)의 (ii)에 의해 모든 $x \in L$에서 $|f_a(x) - f(x)| < \varepsilon$이고 $f_a$가 모스 함수인 $a \in \mathbb{R}^4$가 있다. $h = f_a$로 두면 임계점이 넷 이상이므로 $f$보다 많다. 임계점의 개수에 대한 하한 $4$는 모스 함수에만 성립하고, 퇴화 임계점을 허락하면 셋으로도 된다.
:::

:::exercise[회전군 위의 일차함수]
$\operatorname{SO}(3)$의 행렬을 성분을 늘어놓은 벡터로 본 $M = \operatorname{vec}(\operatorname{SO}(3)) \subseteq \mathbb{R}^9$는 콤팩트 $3$차원 다양체이고, $X \in \operatorname{SO}(3)$에서의 접공간은 반대칭행렬 $K$에 대한 $\operatorname{vec}(XK)$ 전체이다([[preimage-examples|정칙값의 역상의 예]]의 (1)에서 행렬식이 양수인 부분만 본 것이다). $a_1, a_2, a_3$이 양수이고 $A = \operatorname{diag}(a_1, a_2, a_3)$일 때 $f : M \to \mathbb{R}$를
$$
\begin{aligned}
f(\operatorname{vec} X) &= \operatorname{tr}(AX) \\
&= a_1x_{1,1} + a_2x_{2,2} + a_3x_{3,3}
\end{aligned}
$$
로 정한다.

1. $X$가 $f$의 임계점인 것은 정확히 $AX$가 대칭행렬일 때임을 보여라.
2. $a_1 < a_2 < a_3$이면 임계점은 대각성분이 $1$이나 $-1$이고 행렬식이 $1$인 대각행렬 넷뿐임을 보여라.
3. $a_1 = 1$, $a_2 = 2$, $a_3 = 4$일 때 $f$가 모스 함수임을 보이고 네 모스 지수를 구하라. 지표합을 확인하라.
4. $a_1 = a_2 = a_3 = 1$이면 $f$가 모스 함수가 아님을 보여라.
:::

:::solution
1. $f$는 $\mathbb{R}^9$ 위의 선형함수의 제한이므로 $\operatorname{vec}(XK)$에서의 미분은 $\operatorname{tr}(AXK)$이다. $S = AX$로 쓰자. $i < j$이고 $K$가 $(i, j)$ 성분이 $1$, $(j, i)$ 성분이 $-1$이고 나머지가 $0$인 반대칭행렬이면 $\operatorname{tr}(SK) = s_{j,i} - s_{i,j}$이다. 이런 $K$들이 반대칭행렬 전체를 생성하므로 모든 $K$에서 $\operatorname{tr}(SK) = 0$인 것은 정확히 $S$가 대칭일 때이다.

2. $S = AX$가 대칭이면 $XX^T = I_3$이므로
   $$
   S^2 = SS^T = AXX^TA = A^2
   $$
   이다. 따라서 $S$는 $S^2 = A^2$과 교환한다. $SA^2 = A^2S$의 $(i, j)$ 성분을 견주면 $s_{i,j}(a_j^2 - a_i^2) = 0$이고, $a_1^2$, $a_2^2$, $a_3^2$은 서로 다르므로 $S$는 대각행렬이다. $X = A^{-1}S$도 대각행렬이고, 직교행렬이므로 대각성분은 $1$이나 $-1$이다. $\det X = 1$이므로 $-1$의 개수는 $0$이나 $2$이고 그런 행렬은 넷이다. 거꾸로 $X$가 대각행렬이면 $AX$는 대칭이다.

3. $X = \operatorname{diag}(\varepsilon_1, \varepsilon_2, \varepsilon_3)$이 임계점이라 하고 $s_i = a_i\varepsilon_i$로 쓰자. 반대칭행렬 $K$의 $(1, 2)$, $(1, 3)$, $(2, 3)$ 성분을 $\alpha$, $\beta$, $\delta$라 하자. [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 (3)에 의해 모든 실수 $t$에서 $\exp(tK) \in \operatorname{SO}(3)$이므로 $\gamma(t) = \operatorname{vec}(X\exp(tK))$는 $M$ 안의 곡선이다. [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)를 되풀이하면 $\gamma$는 매끄럽고 $\gamma'(0) = \operatorname{vec}(XK)$, $\gamma''(0) = \operatorname{vec}(XK^2)$이다. $K^2$의 대각성분은 $-(\alpha^2 + \beta^2)$, $-(\alpha^2 + \delta^2)$, $-(\beta^2 + \delta^2)$이므로
   $$
   \begin{aligned}
   &(f \circ \gamma)''(0) = \operatorname{tr}(AXK^2) \\
   &\quad = -(s_1 + s_2)\alpha^2 \\
   &\qquad - (s_1 + s_3)\beta^2 \\
   &\qquad - (s_2 + s_3)\delta^2
   \end{aligned}
   $$
   이다. $\psi(u) = \operatorname{vec} X$인 국소 매개화에서 $D\psi(u)\xi = \operatorname{vec}(XK)$로 두면 $\xi$를 $(\alpha, \beta, \delta)$로 보내는 사상은 가역인 선형사상이다. 그 행렬을 $C$라 하자. [[nondegenerate-critical-point|비퇴화 임계점과 모스 지수]]의 (4)에 의해 헤세 행렬은 $H = C^TEC$이고, $E$는 위의 세 계수 $-(s_1 + s_2)$, $-(s_1 + s_3)$, $-(s_2 + s_3)$을 대각성분으로 갖는 대각행렬이다. 세 계수가 모두 $0$이 아니면 $H$는 가역이고, [[sylvester-law-of-inertia|실베스터 관성 법칙]]의 (3)과 (2)에 의해 지수는 음수인 계수의 개수, 곧 $s_1 + s_2$, $s_1 + s_3$, $s_2 + s_3$ 가운데 양수인 것의 개수이다.

   - $X = I_3$: $s = (1, 2, 4)$이고 합은 $3, 5, 6$이므로 지수는 $3$이다.
   - $X = \operatorname{diag}(-1, -1, 1)$: $s = (-1, -2, 4)$이고 합은 $-3, 3, 2$이므로 지수는 $2$이다.
   - $X = \operatorname{diag}(-1, 1, -1)$: $s = (-1, 2, -4)$이고 합은 $1, -5, -2$이므로 지수는 $1$이다.
   - $X = \operatorname{diag}(1, -1, -1)$: $s = (1, -2, -4)$이고 합은 $-1, -3, -6$이므로 지수는 $0$이다.

   네 임계점이 모두 비퇴화이므로 $f$는 모스 함수이다. [[morse-functions-and-index-sum|모스 함수의 임계점과 지표의 합]]의 (2)에 의해 $I(M) = 1 - 1 + 1 - 1 = 0$이고, [[index-sums-of-manifolds|지표합의 계산]]의 (5)와 맞는다. 네 점에서의 $f$의 값은 차례로 $7$, $1$, $-3$, $-5$이다.

4. 1에 의해 $X \in \operatorname{SO}(3)$이 대칭이면 임계점이다. 실수 $\theta$에 대하여
   $$
   X_\theta = \begin{pmatrix} \cos\theta & \sin\theta & 0 \\ \sin\theta & -\cos\theta & 0 \\ 0 & 0 & -1 \end{pmatrix}
   $$
   은 대칭이고 $X_\theta X_\theta^T = I_3$, $\det X_\theta = 1$이다. 따라서 임계점이 무한히 많다. $M$은 콤팩트이므로 비퇴화 임계점과 모스 지수의 (5)에 의해 $f$는 모스 함수가 아니다. $a_i$가 서로 다르다는 가정은 2에서 임계점을 유한 개로 만드는 데 쓰였다.
:::
