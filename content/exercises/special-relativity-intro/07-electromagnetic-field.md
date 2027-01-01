---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[전기장을 재지 않는 관찰자들]
한 점에서 전기장과 자기장의 값이 $E = (6, -6, 3)$, $B = (5, 10, 10)$이라 하자.

1. 불변량을 구하여, 재는 전기장이 $0$인 관찰자가 있음을 보여라.
2. 그런 관찰자를 하나 구하고, 그 관찰자가 재는 자기장을 구하여라.
3. 재는 전기장이 $0$인 관찰자를 모두 구하여라. 표준 관찰자에게 가장 느린 것은 어느 것인가?
4. 이 관찰자들이 재는 자기장의 길이는 모두 같음을 보이고, 그 값을 구하여라.
:::

:::solution
**1.** $\lVert E \rVert^2 = 81$, $\lVert B \rVert^2 = 225$, $\langle E, B \rangle = 30 - 60 + 30 = 0$이다. $\langle E, B \rangle = 0$이고 $\lVert E \rVert < \lVert B \rVert$이므로 [[electromagnetic-field-invariants|전자기장의 불변량과 표준꼴]]의 (5)의 (ii)에 의해 그런 관찰자가 있다.

**2.** [[charge-in-a-constant-electromagnetic-field|일정한 전자기장 속의 전하]]의 (5)의 (i)을 쓴다.
$$
E \times B = (-90, -45, 90)
$$
이므로
$$
\mathbf{v}_d = \frac{E \times B}{225} = \tfrac15(-2, -1, 2)
$$
이다. $\lVert \mathbf{v}_d \rVert = \frac35$이므로 로런츠 인자는 $\frac54$이고, 관찰자는 $u_d = \frac14(5, -2, -1, 2)$이다. 이 관찰자가 재는 자기장은 $\frac45B = (4, 8, 8)$이다.

**3.** $u = u_0(1, \mathbf{v})$를 4-속도라 하자. [[transformation-of-electric-and-magnetic-fields|전기장과 자기장의 변환]]의 (1)에 의해 $\widehat{F}u = L_u(0, E')$이고 $L_u$는 가역이므로, $E' = 0$인 것은 정확히 $\widehat{F}u = 0$일 때이다. [[electromagnetic-field|전자기장]]의 (2)에 의해 이것은
$$
\langle E, \mathbf{v} \rangle = 0, \qquad E + \mathbf{v} \times B = 0
$$
이라는 것이다. 2에서 $\mathbf{v}_d$가 이 두 식을 만족한다. 그러므로 둘째 식은 $(\mathbf{v} - \mathbf{v}_d) \times B = 0$과 같고, [[cross-product|외적]]의 (5)에 의해 $\mathbf{v} - \mathbf{v}_d$와 $B$가 일차종속이라는 것이다. $B \ne 0$이므로 이것은 $\mathbf{v} = \mathbf{v}_d + \sigma B$인 실수 $\sigma$가 있다는 것이다. 이때 $\langle E, B \rangle = 0$이므로 첫째 식도 성립한다.

$\mathbf{v}_d$와 $B$는 직교하므로
$$
\lVert \mathbf{v}_d + \sigma B \rVert^2 = \tfrac{9}{25} + 225\sigma^2
$$
이고, 이것이 $1$보다 작은 것은 정확히 $|\sigma| < \frac{4}{75}$일 때이다. 구하는 관찰자는 속도가
$$
\mathbf{v}_d + \sigma B, \qquad |\sigma| < \tfrac{4}{75}
$$
인 것들이다. 가장 느린 것은 $\sigma = 0$일 때의 $u_d$이다.

**4.** 이 관찰자가 재는 자기장을 $B'$이라 하면 전자기장의 불변량과 표준꼴의 (1)에 의해
$$
0 - \lVert B' \rVert^2 = 81 - 225 = -144
$$
이므로 늘 $\lVert B' \rVert = 12$이다. 2의 $(4, 8, 8)$의 길이도 $12$이다.
:::

:::exercise[두 장이 나란해 보이는 관찰자]
한 점에서 전기장과 자기장의 값이 $E = (0, 4, 0)$, $B = (0, 3, 5)$라 하자.

1. 속도가 $(\beta, 0, 0)$, $|\beta| < 1$인 관찰자 가운데 재는 두 장이 일차종속인 것을 모두 구하고, 그 관찰자가 재는 두 장을 구하여라.
2. 불변량을 계산해 1의 답을 확인하여라.
3. 재는 두 장이 일차종속인 관찰자가 무한히 많음을 보여라.
:::

:::solution
**1.** [[transformation-of-electric-and-magnetic-fields|전기장과 자기장의 변환]]의 (2)에 의해 $\gamma$가 로런츠 인자일 때
$$
\begin{aligned}
E' &= \gamma(0,\ 4 - 5\beta,\ 3\beta), \\
B' &= \gamma(0,\ 3,\ 5 - 4\beta)
\end{aligned}
$$
이다. 둘이 일차종속인 것은 정확히
$$
(4 - 5\beta)(5 - 4\beta) - 9\beta = 0
$$
일 때이다. 정리하면 $20\beta^2 - 50\beta + 20 = 0$, 곧 $10(2\beta - 1)(\beta - 2) = 0$이다. $|\beta| < 1$이므로 $\beta = \frac12$뿐이다. 이때 $\gamma = \frac{2}{\sqrt3}$이고
$$
\begin{aligned}
E' &= (0, \sqrt3, \sqrt3), \\
B' &= (0, 2\sqrt3, 2\sqrt3)
\end{aligned}
$$
이다. $B' = 2E'$이다.

**2.** 처음 장에서 $\lVert E \rVert^2 - \lVert B \rVert^2 = 16 - 34 = -18$이고 $\langle E, B \rangle = 12$이다. 1의 답에서는 $6 - 24 = -18$이고 $6 + 6 = 12$이다. [[electromagnetic-field-invariants|전자기장의 불변량과 표준꼴]]의 (1)과 맞는다.

**3.** 1의 관찰자의 4-속도를 $u$라 하고 $\mathbf{g} = \frac{1}{\sqrt2}(0, 1, 1)$이라 하자. $E'$과 $B'$은 $\mathbf{g}$의 실수배이다. $|s| < 1$인 실수 $s$마다 속도가 $s\mathbf{g}$인 4-속도를 $u_s$라 하고 $L_{u_s}$로 한 번 더 당긴다. 전기장과 자기장의 변환의 (3)에 의해 $\mathbf{g}$ 방향의 성분은 바뀌지 않는다($s = 0$이면 $L_{u_s}$가 항등행렬이다). $\mathbf{g}$와 직교하는 $\mathbf{y}$ 방향의 성분은
$$
\begin{aligned}
&\gamma_s\langle \mathbf{y}, E' + s\mathbf{g} \times B' \rangle = 0, \\
&\gamma_s\langle \mathbf{y}, B' - s\mathbf{g} \times E' \rangle = 0
\end{aligned}
$$
이다. 외적이 모두 $0$이기 때문이다. 여기서 $\gamma_s$는 $u_s$의 로런츠 인자이다. 그러므로 $\Lambda = L_uL_{u_s}$로 당긴 장의 전기장과 자기장도 $E'$과 $B'$이다.

$w = \Lambda e_0 = L_uu_s$라 하자. [[boost-rotation-decomposition|부스트와 회전으로 분해하기]]의 (1)에 의해 $\Lambda = L_w\operatorname{diag}(1, R)$인 회전 $R$이 있다. 관찰자 $w$가 재는 장을 $E_w$, $B_w$라 하면 전기장과 자기장의 변환의 (5)에 의해 $E' = R^{-1}E_w$, $B' = R^{-1}B_w$이다. 곧 $E_w = RE'$, $B_w = RB'$이고 둘은 일차종속이다. $L_u$는 단사이므로 $s$가 다르면 $w = L_uu_s$도 다르다. 그런 관찰자는 무한히 많다.
:::

:::exercise[두 평면파가 만날 때]
$\mathbf{e}$가 단위벡터이고 $\mathbf{a}, \mathbf{a}'$이 $\mathbf{e}$와 직교하는 $0$이 아닌 벡터이며, $h$와 $g$가 상수가 아닌 연속미분가능한 함수라 하자. $F_1$은 $\mathbf{e}$ 방향으로 나아가고 편극 벡터가 $\mathbf{a}$인 평면파이고, $F_2$는 $F_1$과 같은 방향이나 반대 방향으로 나아가고 편극 벡터가 $\mathbf{a}'$인 평면파이다. 둘 다 $\mathcal{J} = 0$으로 맥스웰 방정식을 만족하고, $F_1$과 $F_2$의 파형은 차례로 $h$와 $g$이다.

1. $F_2$가 같은 방향으로 나아가면, $F_1 + F_2$는 $0$이 아닌 점마다 널임을 보여라.
2. $F_2$가 반대 방향, 곧 $-\mathbf{e}$ 방향으로 나아간다고 하자. 한 점에서 두 파형의 값을 $h$, $g$로 줄여 쓸 때 $F_1 + F_2$의 두 불변량이
   $$
   \begin{aligned}
   \lVert E \rVert^2 - \lVert B \rVert^2 &= 4hg\,\langle \mathbf{a}, \mathbf{a}' \rangle, \\
   \langle E, B \rangle &= 2hg\,\langle \mathbf{a}', \mathbf{e} \times \mathbf{a} \rangle
   \end{aligned}
   $$
   임을 보여라.
3. 2에서 $h$와 $g$의 값이 모두 $0$이 아닌 점에서는 $F_1 + F_2$가 $0$도 아니고 널도 아님을 보여라.
4. 2에서 $\mathbf{a}' = \mathbf{a}$라 하자. 재는 자기장이 $0$인 관찰자가 있는 점과, 재는 전기장이 $0$인 관찰자가 있는 점을 $h$와 $g$의 부호로 가려라.
:::

:::solution
[[electromagnetic-potential-and-plane-waves|퍼텐셜과 평면파]]의 (5)에 의해 $F_1$의 전기장과 자기장은 $h\mathbf{a}$와 $h\,\mathbf{e} \times \mathbf{a}$이고, 나아가는 방향이 $\mathbf{e}_2$인 $F_2$의 것은 $g\mathbf{a}'$과 $g\,\mathbf{e}_2 \times \mathbf{a}'$이다. 여기서 $\mathbf{e}_2$는 $\mathbf{e}$나 $-\mathbf{e}$이다. 또 $\mathbf{c}$가 $\mathbf{e}$와 직교하면 [[cross-product|외적]]의 (4)에 의해 $\lVert \mathbf{e} \times \mathbf{c} \rVert = \lVert \mathbf{c} \rVert$이고, $\mathbf{e} \times \mathbf{c}$는 $\mathbf{c}$와 직교한다.

**1.** $E = h\mathbf{a} + g\mathbf{a}'$이고 $B = \mathbf{e} \times E$이다. $E$는 $\mathbf{e}$와 직교하므로 $\lVert B \rVert = \lVert E \rVert$이고 $\langle E, B \rangle = 0$이다. $F_1 + F_2$가 $0$이 아닌 점에서 이것은 널의 정의이다.

**2.** $E = h\mathbf{a} + g\mathbf{a}'$이고 $B = \mathbf{e} \times (h\mathbf{a} - g\mathbf{a}')$이다. 첫째 불변량은
$$
\begin{aligned}
&\lVert h\mathbf{a} + g\mathbf{a}' \rVert^2 - \lVert h\mathbf{a} - g\mathbf{a}' \rVert^2 \\
&\quad = 4hg\,\langle \mathbf{a}, \mathbf{a}' \rangle
\end{aligned}
$$
이다. 둘째는 $\langle \mathbf{a}, \mathbf{e} \times \mathbf{a} \rangle = \langle \mathbf{a}', \mathbf{e} \times \mathbf{a}' \rangle = 0$이므로
$$
\begin{aligned}
\langle E, B \rangle &= hg\,\langle \mathbf{a}', \mathbf{e} \times \mathbf{a} \rangle \\
&\quad - hg\,\langle \mathbf{a}, \mathbf{e} \times \mathbf{a}' \rangle
\end{aligned}
$$
이다. 외적의 (2)에 의해 $\langle \mathbf{a}, \mathbf{e} \times \mathbf{a}' \rangle = -\langle \mathbf{a}', \mathbf{e} \times \mathbf{a} \rangle$이므로 결론을 얻는다.

**3.** $\mathbf{a}$와 $\mathbf{e} \times \mathbf{a}$는 길이가 같고 서로 직교하며 둘 다 $\mathbf{e}$와 직교하는 $0$이 아닌 벡터이다. 그러므로 $\mathbf{e}$, $\mathbf{a}$, $\mathbf{e} \times \mathbf{a}$는 $\mathbb{R}^3$의 직교하는 기저이다. $\mathbf{a}'$은 $0$이 아니고 $\mathbf{e}$와 직교하므로, $\langle \mathbf{a}', \mathbf{a} \rangle$와 $\langle \mathbf{a}', \mathbf{e} \times \mathbf{a} \rangle$ 가운데 적어도 하나는 $0$이 아니다. $hg \ne 0$이므로 2에 의해 두 불변량 가운데 적어도 하나가 $0$이 아니다. 장이 $0$이거나 널이면 두 불변량이 모두 $0$이므로 결론이 나온다.

**4.** $\langle \mathbf{a}, \mathbf{e} \times \mathbf{a} \rangle = 0$이므로 $\langle E, B \rangle = 0$이고 $\lVert E \rVert^2 - \lVert B \rVert^2 = 4hg\lVert \mathbf{a} \rVert^2$이다. [[electromagnetic-field-invariants|전자기장의 불변량과 표준꼴]]의 (5)의 (ii)에 의해, 장이 $0$이 아닌 점 가운데 재는 자기장이 $0$인 관찰자가 있는 점은 $hg > 0$인 점이고, 재는 전기장이 $0$인 관찰자가 있는 점은 $hg < 0$인 점이다. $hg = 0$이고 한쪽만 $0$인 점에서는 널이므로 어느 쪽 관찰자도 없다. $h = g = 0$인 점에서는 장이 $0$이어서 모든 관찰자가 두 장을 모두 $0$으로 잰다.
:::

:::exercise[고른 장의 퍼텐셜]
$E, B \in \mathbb{R}^3$이고 $F = {\operatorname{wk}_E} \wedge dt + {\operatorname{fl}_B}$가 모든 점에서 값이 같은 전자기장이라 하자. $x, w \in \mathbb{R}^{1+3}$일 때 점 $x$에서의 값이
$$
A_x(w) = \tfrac12 F(x, w)
$$
인 $1$-형식 $A$를 생각한다. 오른쪽은 상수 형식 $F$에 두 벡터 $x$, $w$를 넣은 값이다.

1. $A = -\phi\,dt + {\operatorname{wk}_{\mathbf{A}}}$로 쓸 때 $\phi$와 $\mathbf{A}$를 구하고, $A$가 $F$의 퍼텐셜임을 보여라.
2. $\Lambda \in \operatorname{O}(1, 3)$이고 $f(x) = \Lambda x$이면, $f^*A$는 $F$ 대신 $f^*F$로 똑같이 만든 $1$-형식임을 보여라.
3. $E = 0$이고 $B = (0, 0, b)$라 하자. $\phi = 0$이고 $\mathbf{A} = (-bx_2, 0, 0)$인 것과 $\phi = 0$이고 $\mathbf{A} = (0, bx_1, 0)$인 것도 $F$의 퍼텐셜임을 보이고, 1의 것에서 각각으로 가는 게이지 변환의 함수 $\chi$를 구하여라.
:::

:::solution
**1.** $x = (t, \mathbf{x})$, $w = (w_0, \mathbf{w})$라 하자. [[electromagnetic-field|전자기장]]의 (1)에 의해
$$
\begin{aligned}
F(x, w) &= \langle E, \mathbf{x} \rangle w_0 - t\langle E, \mathbf{w} \rangle \\
&\quad + \langle B, \mathbf{x} \times \mathbf{w} \rangle
\end{aligned}
$$
이고, [[cross-product|외적]]의 (2)에 의해 $\langle B, \mathbf{x} \times \mathbf{w} \rangle = \langle B \times \mathbf{x}, \mathbf{w} \rangle$이다. 그러므로
$$
\begin{aligned}
\phi &= -\tfrac12\langle E, \mathbf{x} \rangle, \\
\mathbf{A} &= \tfrac12(B \times \mathbf{x} - tE)
\end{aligned}
$$
이다. $A$는 연속미분가능하므로 [[electromagnetic-potential-and-plane-waves|퍼텐셜과 평면파]]의 (1)로 $dA$의 두 장을 구한다. 전기장은
$$
-\operatorname{grad} \phi - \partial_t\mathbf{A} = \tfrac12E + \tfrac12E = E
$$
이다. 또
$$
\begin{aligned}
B \times \mathbf{x} = (&B_2x_3 - B_3x_2, \\
&B_3x_1 - B_1x_3, \\
&B_1x_2 - B_2x_1)
\end{aligned}
$$
의 컬은 $(2B_1, 2B_2, 2B_3)$이고 $tE$의 컬은 $0$이므로 자기장은 $\operatorname{curl}\mathbf{A} = B$이다. 그러므로 $dA = F$이다.

**2.** $f$의 도함수는 어디에서나 $\Lambda$이므로
$$
\begin{aligned}
(f^*A)_x(w) &= A_{\Lambda x}(\Lambda w) \\
&= \tfrac12F(\Lambda x, \Lambda w) \\
&= \tfrac12(f^*F)(x, w)
\end{aligned}
$$
이다. $F$의 값이 점마다 같으므로 $f^*F$도 값이 점마다 같은 전자기장이고, 마지막 식은 그것으로 만든 $1$-형식이다. 이 퍼텐셜은 어느 관찰자가 만들어도 같은 식이 된다.

**3.** 두 경우 모두 $\phi = 0$이고 $\mathbf{A}$가 $t$에 따르지 않으므로 전기장은 $0$이다. 컬은 차례로 $(0, 0, -\partial_2(-bx_2))$와 $(0, 0, \partial_1(bx_1))$이므로 둘 다 $(0, 0, b)$이다. 그러므로 둘 다 $F$의 퍼텐셜이다.

1의 것은 $\phi = 0$, $\mathbf{A} = \frac{b}{2}(-x_2, x_1, 0)$이다. 첫째 것에서 이것을 빼면
$$
\begin{aligned}
&\tfrac{b}{2}(-x_2, -x_1, 0) \\
&\quad = \operatorname{grad}\bigl(-\tfrac{b}{2}x_1x_2\bigr)
\end{aligned}
$$
이고, 둘째 것에서 빼면 $\frac{b}{2}(x_2, x_1, 0) = \operatorname{grad}(\frac{b}{2}x_1x_2)$이다. $t$에 따르지 않는 $\chi$에서는 $d\chi = {\operatorname{wk}_{\operatorname{grad}\chi}}$이므로, 구하는 함수는 차례로 $\chi = -\frac{b}{2}x_1x_2$와 $\chi = \frac{b}{2}x_1x_2$이다. 여기에 상수를 더해도 된다.
:::

:::exercise[전기장과 자기장을 섞어 돌리기]
$F$가 $U$ 위의 연속미분가능한 전자기장이고 전기장이 $E$, 자기장이 $B$라 하자. 실수 $\alpha$에 대하여 $F_\alpha = (\cos\alpha)F + (\sin\alpha){\star F}$로 둔다.

1. $F_\alpha$의 전기장과 자기장을 구하고, 점마다 두 장의 길이의 제곱의 합이 $F$의 것과 같음을 보여라.
2. $a = \lVert E \rVert^2 - \lVert B \rVert^2$, $b = \langle E, B \rangle$라 하고 $F_\alpha$에서 같은 식으로 만든 수를 $a_\alpha$, $b_\alpha$라 하자. 다음을 보여라.
   $$
   \begin{aligned}
   a_\alpha &= a\cos 2\alpha - 2b\sin 2\alpha, \\
   b_\alpha &= b\cos 2\alpha + \tfrac12a\sin 2\alpha
   \end{aligned}
   $$
3. 한 점에서 $F$가 $0$도 널도 아니라고 하자. 어떤 $\alpha$에 대하여, 그 점에서 $F_\alpha$의 자기장을 $0$으로 재는 관찰자가 있음을 보여라.
4. $(F, \mathcal{J})$가 맥스웰 방정식을 만족한다고 하자. $\mathcal{J} = 0$이면 $(F_\alpha, 0)$도 만족하지만, $\mathcal{J}$가 $0$이 아닌 점이 있고 $\sin\alpha \ne 0$이면 어떤 $4$-전류 $\mathcal{K}$를 잡아도 $(F_\alpha, \mathcal{K})$는 맥스웰 방정식을 만족하지 않음을 보여라.
:::

:::solution
**1.** $\star F$의 전기장은 $-B$이고 자기장은 $E$이므로([[maxwell-equations|맥스웰 방정식]]), $F_\alpha$의 전기장과 자기장은
$$
\begin{aligned}
E_\alpha &= (\cos\alpha)E - (\sin\alpha)B, \\
B_\alpha &= (\cos\alpha)B + (\sin\alpha)E
\end{aligned}
$$
이다. $(\cos\alpha)^2 + (\sin\alpha)^2 = 1$이고 두 길이의 제곱을 더할 때 내적의 항은 지워지므로 $\lVert E_\alpha \rVert^2 + \lVert B_\alpha \rVert^2 = \lVert E \rVert^2 + \lVert B \rVert^2$이다.

**2.** 위의 식에서
$$
\begin{aligned}
a_\alpha &= \bigl((\cos\alpha)^2 - (\sin\alpha)^2\bigr)a \\
&\quad - 4\cos\alpha\sin\alpha\;b, \\
b_\alpha &= \bigl((\cos\alpha)^2 - (\sin\alpha)^2\bigr)b \\
&\quad + \cos\alpha\sin\alpha\;a
\end{aligned}
$$
이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)을 넣으면 결론이다.

**3.** $F$가 그 점에서 $0$도 널도 아니므로 $a$와 $b$가 모두 $0$인 것은 아니다. $\rho = \sqrt{\frac14a^2 + b^2} > 0$이라 하자. $(\frac{a}{2\rho})^2 + (\frac{b}{\rho})^2 = 1$이므로 [[inverse-cosine|아크코사인]]의 (4)의 (ii)에 의해
$$
\cos 2\alpha = \frac{a}{2\rho}, \qquad \sin 2\alpha = -\frac{b}{\rho}
$$
인 실수 $\alpha$가 있다. 이 $\alpha$에서
$$
\begin{aligned}
a_\alpha &= \frac{a^2 + 4b^2}{2\rho} = 2\rho > 0, \\
b_\alpha &= \frac{ab}{2\rho} - \frac{ab}{2\rho} = 0
\end{aligned}
$$
이다. 곧 $F_\alpha$에서 두 장은 직교하고 전기장이 더 길다. [[electromagnetic-field-invariants|전자기장의 불변량과 표준꼴]]의 (5)의 (ii)에 의해 $F_\alpha$의 자기장을 $0$으로 재는 관찰자가 있다.

**4.** $\mathcal{J} = 0$이면 맥스웰 방정식의 (5)의 (ii)에 의해 $(\star F, 0)$도 해이고, (i)에 의해 $(F_\alpha, 0)$도 해이다.

$\mathcal{J} = (\rho_0, j)$가 점 $x$에서 $0$이 아니라고 하자. $dF = 0$이므로
$$
\begin{aligned}
dF_\alpha &= (\cos\alpha)\,dF + (\sin\alpha)\,d(\star F) \\
&= (\sin\alpha)\,\mathcal{J} \lrcorner \omega
\end{aligned}
$$
이다. 맥스웰 방정식의 (2)에 의해
$$
\begin{aligned}
\mathcal{J} \lrcorner \omega &= \rho_0\,dx_1 \wedge dx_2 \wedge dx_3 \\
&\quad - {\operatorname{fl}_j} \wedge dt
\end{aligned}
$$
이고, 이 네 계수는 $\rho_0$과 부호를 붙인 $j$의 성분이므로 $x$에서 이 형식은 $0$이 아니다. $\sin\alpha \ne 0$이므로 $x$에서 $dF_\alpha \ne 0$이다. 맥스웰 방정식의 첫째 식에는 $4$-전류가 나오지 않으므로 어떤 $\mathcal{K}$를 잡아도 해가 되지 않는다.
:::

:::exercise[나란한 두 장 속의 나선]
$s, r > 0$이고 $E = (s, 0, 0)$, $B = (r, 0, 0)$인 고른 전자기장을 생각한다. 질량이 $1$이고 전하가 $1$인 입자가 $\tau = 0$에 $0$을 4-속도 $w = (\frac54, 0, \frac34, 0)$으로 지난다.

1. 입자의 4-속도 $u(\tau)$를 구하여라.
2. 첫째 축에 수직인 평면으로 내린 궤적이 원 위에 있음을 보이고 반지름을 구하여라.
3. 고유가속도가 상수임을 보이고 그 값을 구하여라. 이 운동은 등가속도 운동인가?
4. 2의 원을 한 바퀴 도는 데 걸리는 고유시간은 늘 같지만, 표준 관찰자의 시각으로는 바퀴를 거듭할수록 오래 걸림을 보여라.
:::

:::solution
**1.** [[electromagnetic-field|전자기장]]의 (2)에 의해 $\widehat{F}u = (su_1,\ su_0,\ ru_3,\ -ru_2)$이다. 그러므로 방정식 $u' = \widehat{F}u$는
$$
\begin{aligned}
u_0' &= su_1, & u_1' &= su_0, \\
u_2' &= ru_3, & u_3' &= -ru_2
\end{aligned}
$$
이다.
$$
\begin{aligned}
u(\tau) = \bigl(&\tfrac54\cosh(s\tau),\ \tfrac54\sinh(s\tau), \\
&\tfrac34\cos(r\tau),\ -\tfrac34\sin(r\tau)\bigr)
\end{aligned}
$$
로 두면 네 식이 모두 성립하고 $u(0) = w$이다. 이것을 $0$에서 $\tau$까지 적분한 곡선 $z$는 $z(0) = 0$, $z'(0) = w$인 운동이다([[lorentz-force-equation|로런츠 힘과 대전 입자의 운동]]의 (1)). [[charge-in-a-constant-electromagnetic-field|일정한 전자기장 속의 전하]]의 (1)에 의해 이런 운동은 하나뿐이므로 이것이 구하는 4-속도이다.

**2.** 둘째와 셋째 공간 성분을 적분하면
$$
\begin{aligned}
z_2(\tau) &= \tfrac{3}{4r}\sin(r\tau), \\
z_3(\tau) &= \tfrac{3}{4r}\bigl(\cos(r\tau) - 1\bigr)
\end{aligned}
$$
이다. 이것은 중심이 $(0, -\frac{3}{4r})$이고 반지름이 $\frac{3}{4r}$인 원 위에 있다.

**3.** $a = u'$은
$$
\begin{aligned}
a = \bigl(&\tfrac54s\sinh(s\tau),\ \tfrac54s\cosh(s\tau), \\
&-\tfrac34r\sin(r\tau),\ -\tfrac34r\cos(r\tau)\bigr)
\end{aligned}
$$
이므로
$$
q(a) = \tfrac{1}{16}(25s^2 + 9r^2)
$$
이고 고유가속도는 상수 $\frac14\sqrt{25s^2 + 9r^2}$이다.

그러나 $a' = (s^2u_0,\ s^2u_1,\ -r^2u_2,\ -r^2u_3)$이다. $\tau = 0$에서 $u_0 = \frac54$와 $u_2 = \frac34$가 모두 $0$이 아니므로, $a'(0) = cu(0)$이면 $s^2 = c = -r^2$이 되어 모순이다. [[uniformly-accelerated-motion|등가속도 운동과 린들러 지평선]]의 정의에 의해 등가속도 운동에서는 $a'$이 늘 $u$의 실수배이므로, 이것은 등가속도 운동이 아니다.

**4.** 한 바퀴는 $r\tau$가 $2\pi$만큼 커지는 동안이므로 고유시간은 늘 $c = 2\pi/r$이다. 시각은 $z_0(\tau) = \frac{5}{4s}\sinh(s\tau)$이다. $\tau \ge 0$에서 시작하는 한 바퀴에 걸리는 시간은 $G(\tau) = z_0(\tau + c) - z_0(\tau)$이고
$$
\begin{aligned}
G'(\tau) &= \tfrac54\bigl(\cosh(s\tau + sc) \\
&\qquad - \cosh(s\tau)\bigr) > 0
\end{aligned}
$$
이다. $0 \le s\tau < s\tau + sc$이므로 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)을 쓴 것이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $G$는 순증가이다. 그래서 뒤의 바퀴일수록 오래 걸린다.
:::

:::exercise[움직이는 전하를 둘러싼 구면의 유량]
$Q$가 실수이고 $0 \le v < 1$이며, 속도 $\mathbf{v} = (0, 0, v)$로 움직이는 전하 $Q$의 장을 생각한다. 시각 $t = 0$에서 전하는 원점에 있다. $r > 0$이고 $s = s_{0,r}$이 중심이 원점이고 반지름이 $r$인 구면 입방체라 하자.

1. 시각 $0$에서의 전기장이 $s$를 지나는 유량을 직접 적분해 구하여라.
2. 시각 $0$에서의 자기장이 $s$를 지나는 유량은 얼마인가?
3. $v > 0$이면 구면 위에서 전기장의 길이는 고르지 않다. 그런데도 1의 답이 $v$에 따르지 않는다는 것을 말로 풀어라.
:::

:::solution
**1.** $\gamma$를 로런츠 인자, $\kappa = \gamma^2v^2$이라 하자. $\kappa = \gamma^2 - 1$이다. 구면의 점 $\mathbf{x}$에서는 [[field-of-a-uniformly-moving-charge|등속으로 움직이는 전하의 장]]의 (2)에서 $\mathbf{y} = \mathbf{x}$이고 $\langle \mathbf{v}, \mathbf{x} \rangle = vx_3$이므로
$$
\varrho^2 = r^2 + \kappa x_3^2
$$
이다. 위도가 $t_2$인 점에서 $x_3 = r\sin t_2$이므로 $\varrho = r\sqrt{1 + \kappa(\sin t_2)^2}$이다.

[[flux-through-a-surface|벡터장의 유량]]의 (1)과 [[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 (2)에 의해 유량은 $\langle E(0, s(t)),\ r\cos t_2\,s(t) \rangle$의 적분이다. $\langle \mathbf{x}, \mathbf{x} \rangle = r^2$이므로 이 피적분함수는
$$
\begin{aligned}
&\frac{Q}{4\pi} \cdot \frac{\gamma r^2}{\varrho^3} \cdot r\cos t_2 \\
&\quad = \frac{Q\gamma}{4\pi} \cdot \frac{\cos t_2}{\bigl(1 + \kappa(\sin t_2)^2\bigr)^{3/2}}
\end{aligned}
$$
이다. 이것은 경도 $t_1$에 따르지 않는 연속함수이므로 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]에 의해 $t_1$로 먼저 적분하면 $2\pi$가 나온다. 유량은
$$
\frac{Q\gamma}{2}\int_{-\pi/2}^{\pi/2} \frac{\cos t_2}{\bigl(1 + \kappa(\sin t_2)^2\bigr)^{3/2}}\,dt_2
$$
이다.

함수 $k(c) = c\,(1 + \kappa c^2)^{-1/2}$을 미분하면
$$
\begin{aligned}
k'(c) &= \frac{(1 + \kappa c^2) - \kappa c^2}{(1 + \kappa c^2)^{3/2}} \\
&= \frac{1}{(1 + \kappa c^2)^{3/2}}
\end{aligned}
$$
이다. 그러므로 피적분함수는 $k(\sin t_2)$의 도함수이고, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 적분은
$$
k(1) - k(-1) = \frac{2}{\sqrt{1 + \kappa}} = \frac{2}{\gamma}
$$
이다. 유량은 $\frac{Q\gamma}{2} \cdot \frac{2}{\gamma} = Q$이다.

**2.** 등속으로 움직이는 전하의 장의 (2)에 의해 $B = \mathbf{v} \times E$이고, 시각 $0$에서 $E$는 $\mathbf{x}$의 실수배이므로 $\langle B, \mathbf{x} \rangle = 0$이다. 피적분함수가 늘 $0$이므로 유량은 $0$이다.

**3.** 등속으로 움직이는 전하의 장의 (5)에 의해 전기장은 나아가는 방향에서 $\gamma^{-2}$배로 약하고 옆에서 $\gamma$배로 세다. 구면을 지나는 양은 앞뒤에서 줄어든 만큼 옆에서 늘어나 합이 그대로이다. 어느 빠르기로 움직이든 구면 안의 전하가 $Q$라는 것을 전기장의 유량으로 읽을 수 있다.
:::
