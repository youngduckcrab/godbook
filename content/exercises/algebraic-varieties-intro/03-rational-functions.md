---
written_by: Claude
status: reviewed
sources:
  - ref: chen-napkin
    loc: "Affine varieties as ringed spaces 장 끝의 문제 Punctured Plane (tex/alg-geom/zariski.tex:564–570) — 문제 '꼭짓점을 뺀 원뿔에서 정칙인 함수'와 같은 종류(점 하나를 뺀 열린집합에서 정칙인 함수 구하기. 출처는 평면에서 원점을 뺀 집합)"
added: 2026-12-30
---

:::exercise[원뿔 위의 한 유리함수의 정의역]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $V = \mathbf{Z}(XZ - Y^2) \subseteq k^3$이라 하자. $V$의 좌표함수를 $x, y, z$로 쓴다.

1. $V$가 기약임을 보이고, $k(V)$에서 $\dfrac{x}{y} = \dfrac{y}{z}$임을 보여라. 이 유리함수를 $\varphi$라 하자.
2. $\operatorname{Dom} \varphi = D_V(z)$임을 보여라.
3. $\operatorname{Dom} \varphi^{-1}$과 $\operatorname{Dom}(\varphi + \varphi^{-1})$을 구하여라.
:::

:::solution
**1.** $XZ - Y^2$은 $X$에 대하여 일차이고, $Z$와 $Y^2$을 모두 나누는 기약원은 없다. 부정원의 순서를 바꾸어 [[rational-variety-examples|유리 다양체의 예]]의 (1)을 쓰면 $XZ - Y^2$은 기약원이다. 따라서 $V$는 기약이고 $\operatorname{Van}(V)$는 $XZ - Y^2$의 배수 전체이다([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (6)의 (ii)). $Y$와 $Z$는 전체 차수가 $1$이므로 $XZ - Y^2$의 배수가 아니다. 곧 $k[V]$에서 $y \ne 0$이고 $z \ne 0$이다. $xz = y^2$이므로 $x/y = y/z$이다.

**2.** $\varphi = y/z$이므로 $D_V(z) \subseteq \operatorname{Dom} \varphi$이다([[function-field-of-an-affine-variety|기약인 대수적 집합의 유리함수체]]의 (2)).

거꾸로 $p \in V$이고 $z(p) = 0$이라 하자. $y(p)^2 = 0$이므로 $p = (a, 0, 0)$이다. $p \in \operatorname{Dom} \varphi$라고 가정하면 $y/z = g/h$이고 $h(p) \ne 0$인 $g, h \in k[V]$가 있다. $k[V]$에서 $yh = zg$이다. 모든 $s, t \in k$에서 $(s^2, st, t^2) \in V$이므로, $g$와 $h$를 나타내는 다항식을 같은 글자로 쓰면 $k[S, T]$에서
$$
\begin{aligned}
&ST\,h(S^2, ST, T^2) \\
&\quad = T^2\,g(S^2, ST, T^2)
\end{aligned}
$$
이다. $T$로 나눈 뒤 $T$에 $0$을 대입하면 $S\,h(S^2, 0, 0) = 0$이므로 $h(S^2, 0, 0) = 0$이다. $a = s^2$인 $s \in k$가 있으므로 $h(p) = h(a, 0, 0) = 0$이다. 이것은 모순이다. 따라서 $\operatorname{Dom} \varphi = D_V(z)$이다.

**3.** $\varphi^{-1} = z/y = y/x$이다. $X$와 $Z$의 자리를 바꾸면 $V$는 그대로이고 $\varphi$는 $\varphi^{-1}$로 바뀐다. 따라서 $\operatorname{Dom} \varphi^{-1} = D_V(x)$이다.

$\psi = \varphi + \varphi^{-1}$이라 하자. $D_V(x) \cap D_V(z)$의 점에서는 $\varphi$와 $\varphi^{-1}$이 모두 정의되므로 $\psi$도 정의된다. $x(p) \ne 0$이고 $z(p) = 0$인 점 $p$가 $\operatorname{Dom} \psi$에 속하면, $\varphi = \psi - \varphi^{-1}$도 $p$에서 정의되어 2에 어긋난다. $x(p) = 0$이고 $z(p) \ne 0$인 점도 같은 까닭으로 속하지 않는다.

남은 점은 $x(p) = z(p) = 0$인 원점이다. 원점이 $\operatorname{Dom} \psi$에 속한다고 하자. $V$에 포함되는 직선 $L = \{(a, 0, 0) : a \in k\}$에서 $\operatorname{Dom} \psi \cap L$은 공집합이 아닌 열린집합이고 $L$은 무한집합이므로, $a \ne 0$인 $(a, 0, 0)$이 $\operatorname{Dom} \psi$에 속한다($L$의 닫힌집합은 $L$과 유한집합뿐이다). 이것은 방금 보인 것에 어긋난다. 따라서 $\operatorname{Dom} \psi = D_V(x) \cap D_V(z) = D_V(xz)$이다. $xz = y^2$이므로 $D_V(y)$라고 적어도 된다.
:::

:::exercise[한 내각이 120도인 삼각형의 정수 변]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $f = X^2 + XY + Y^2 - 1 \in k[X, Y]$라 하자.

1. $k$의 표수가 $3$이 아니면 $f$가 기약원임을 보여라.
2. $k$의 표수가 $3$이 아니라고 하자. 점 $(-1, 0)$을 지나는 직선을 써서 $k^1$에서 $\mathbf{Z}(f)$로의 쌍유리 사상
   $$
   \left(\frac{1 - T^2}{1 + T + T^2},\ \frac{2T + T^2}{1 + T + T^2}\right)
   $$
   을 얻어라.
3. $a^2 + ab + b^2 = c^2$인 양의 정수 $a, b, c$마다 양의 정수 $m < n$이 있어 $(a, b, c)$가 $(n^2 - m^2,\ 2mn + m^2,\ m^2 + mn + n^2)$의 유리수배임을 보여라. $m = 1$, $n = 2$이면 어떤 해가 나오는가?
4. $k$의 표수가 $3$이면 $\mathbf{Z}(f)$는 어떤 도형인가?
:::

:::solution
**1.** $f = uv$이고 $u$와 $v$가 모두 상수가 아니라 하자. 전체 차수의 합이 $2$이므로 둘 다 전체 차수가 $1$이고, 두 $1$차 동차 부분의 곱은 $X^2 + XY + Y^2$이다([[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (3)의 (iii)). $\omega \in k$를 $\omega^2 + \omega + 1 = 0$이 되게 잡으면
$$
\begin{aligned}
&X^2 + XY + Y^2 \\
&\quad = (X - \omega Y)(X - \omega^2 Y)
\end{aligned}
$$
이다. $k[X, Y]$는 유일 인수분해 정역이므로, 필요하면 순서를 바꾸고 상수배를 옮겨 $u = X - \omega Y + c$, $v = X - \omega^2 Y + d$($c, d \in k$)로 둘 수 있다. $f$에는 $X$의 항이 없으므로 $c + d = 0$이고, $Y$의 항이 없으므로 $\omega d + \omega^2 c = 0$이다. 따라서 $c\,\omega(\omega - 1) = 0$이다. $\omega = 0$이면 $\omega^2 + \omega + 1 = 1 \ne 0$이고, $\omega = 1$이면 $\omega^2 + \omega + 1 = 3 \ne 0$이므로 $\omega$는 $0$도 $1$도 아니다. 그러므로 $c = d = 0$이고 $uv$의 상수항은 $0$이다. $f$의 상수항은 $-1$이므로 모순이다.

**2.** $(-1, 0)$을 원점으로 옮긴 다항식은
$$
\begin{aligned}
f(X - 1, Y) &= X^2 + XY + Y^2 \\
&\quad - 2X - Y
\end{aligned}
$$
이다. 이것도 전체 차수가 $2$인 기약원이고 상수항이 $0$이다. [[rational-variety-examples|유리 다양체의 예]]의 (2)를 $a = -2 - T$, $b = 1 + T + T^2$으로 쓰면, $y/x$의 역은
$$
\left(\frac{2 + T}{1 + T + T^2},\ \frac{2T + T^2}{1 + T + T^2}\right)
$$
이다. 첫째 좌표에서 $1$을 빼면 $\frac{2 + T - 1 - T - T^2}{1 + T + T^2} = \frac{1 - T^2}{1 + T + T^2}$이므로 문제의 식을 얻는다. 점을 $(-1, 0)$만큼 옮기는 것은 동형사상이므로 이것은 쌍유리 사상이고, 그 역은 $y/(x + 1)$이다.

**3.** $x = a/c$, $y = b/c$라 하면 $x^2 + xy + y^2 = 1$이고 $x, y > 0$이다. $t = y/(x + 1)$은 양의 유리수이다. $y = t(x + 1)$을 $x^2 + xy + y^2 = 1$에 넣으면
$$
(x + 1)\bigl(x - 1 + tx + t^2(x + 1)\bigr) = 0
$$
이고 $x + 1 \ne 0$이므로 $x = \frac{1 - t^2}{1 + t + t^2}$이고 $y = \frac{2t + t^2}{1 + t + t^2}$이다. $x > 0$이므로 $t < 1$이다. $t = m/n$인 양의 정수 $m < n$을 잡고 분모와 분자에 $n^2$을 곱하면
$$
\begin{aligned}
\frac{a}{c} &= \frac{n^2 - m^2}{m^2 + mn + n^2}, \\
\frac{b}{c} &= \frac{2mn + m^2}{m^2 + mn + n^2}
\end{aligned}
$$
이다. 따라서 $(a, b, c)$는 문제에 적힌 세 수의 유리수배이다. $m = 1$, $n = 2$이면 $(3, 5, 7)$이고 $9 + 15 + 25 = 49$이다. 코사인법칙에 의해 이것은 $120$도인 각을 낀 두 변이 $a$, $b$이고 마주 보는 변이 $c$인 삼각형이다.

**4.** 표수가 $3$이면 $1 = -2$이므로 $X^2 + XY + Y^2 = (X - Y)^2$이고
$$
f = (X - Y - 1)(X - Y + 1)
$$
이다. $1 \ne -1$이므로 $\mathbf{Z}(f)$는 만나지 않는 두 직선의 합집합이다.
:::

:::exercise[공간곡선의 두 그림자]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $C = \{(t^4, t^6, t^7) : t \in k\} \subseteq k^3$이라 하자.

1. $C$가 $k^3$의 기약인 대수적 집합이고, $t$를 $(t^4, t^6, t^7)$로 보내는 $\varphi : k^1 \to C$가 유한한 쌍유리 사상임을 보여라.
2. $(x, y, z)$를 $(x, y)$로 보내는 다항사상으로 $C$를 옮긴 상이 $C_1 = \mathbf{Z}(Y^2 - X^3)$이고, 이 사상 $C \to C_1$이 쌍유리 사상이 아님을 보여라.
3. $(x, y, z)$를 $(x, z)$로 보내는 다항사상으로 $C$를 옮긴 상이 $C_2 = \mathbf{Z}(Y^4 - X^7)$이고, 이 사상 $C \to C_2$가 쌍유리 사상이지만 동형사상이 아님을 보여라.
:::

:::solution
**1.** $\varphi$를 $k^1 \to k^3$으로 보면 당김의 상은 $k[T^4, T^6, T^7]$이다. $T$는 $Z^4 - T^4$의 근이므로 이 부분환 위에서 정수적이고, $\varphi$는 유한하다([[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)). 따라서 상 $C$는 닫혀 있고([[finite-polynomial-map|유한 다항사상]]의 (3)), $k^1$이 기약이므로 $C$도 기약이다([[dominant-maps-and-closed-embeddings|상이 조밀한 다항사상과 닫힌 매장]]의 (3)). $\varphi : k^1 \to C$는 전사이므로 상이 조밀하고, $\varphi^* : k(C) \to k(T)$의 상은 $T^7/T^6 = T$를 품는 부분체이므로 $k(T)$이다. [[rational-maps-of-affine-varieties|유리사상과 쌍유리 동치]]의 (4)에 의해 $\varphi$는 쌍유리 사상이다.

**2.** $(t^6)^2 = (t^4)^3$이므로 상은 $C_1$에 포함된다. $(a, b) \in C_1$이라 하자. $a = 0$이면 $b = 0$이고 $t = 0$으로 둔다. $a \ne 0$이면 $s = b/a$로 둘 때 $s^2 = b^2/a^2 = a$이고 $s^3 = b$이다. $t^2 = s$인 $t$를 잡으면 $(t^4, t^6) = (a, b)$이다. 따라서 상은 $C_1$이다. $C_1$은 기약인 $C$의 연속상이므로 기약이다.

이 사상을 $\pi_1 : C \to C_1$이라 하자. 쌍유리 사상이라면 $\pi_1^* : k(C_1) \to k(C)$는 전사이고, 1에 의해 $(\pi_1 \circ \varphi)^* : k(C_1) \to k(T)$도 전사이다. 그런데 $\pi_1 \circ \varphi$의 좌표는 $T^4$과 $T^6$이므로 그 당김의 상은 $T^2$의 유리식만으로 이루어진다. $T = g(T^2)/h(T^2)$($g, h \in k[Z]$, $h \ne 0$)이면 $T\,h(T^2) = g(T^2)$이다. 왼쪽에는 홀수 차수의 항만, 오른쪽에는 짝수 차수의 항만 나타나므로 둘 다 $0$이고 $h = 0$이 되어 모순이다. 따라서 $\pi_1$은 쌍유리 사상이 아니다.

**3.** $(t^7)^4 = (t^4)^7$이므로 상은 $C_2$에 포함된다. $(a, b) \in C_2$라 하자. $a = 0$이면 $b = 0$이다. $a \ne 0$이면 $b \ne 0$이고 $t = a^2/b$로 둘 때
$$
\begin{aligned}
t^4 &= \frac{a^8}{b^4} = \frac{a^8}{a^7} = a, \\
t^7 &= \frac{a^{14}}{b^7} = \frac{b^8}{b^7} = b
\end{aligned}
$$
이다. 따라서 상은 $C_2$이고, $C_2$도 기약이다.

이 사상을 $\pi_2 : C \to C_2$라 하자. $\pi_2 \circ \varphi$의 좌표는 $T^4$과 $T^7$이고 $(T^4)^2/T^7 = T$이므로 $(\pi_2 \circ \varphi)^* : k(C_2) \to k(T)$는 전사이다. $\varphi^* : k(C) \to k(T)$는 동형사상이므로 $\pi_2^*$도 전사이고, $\pi_2$는 쌍유리 사상이다.

$\pi_2$가 동형사상이면 $C$의 둘째 좌표함수가 $\pi_2^*(k[C_2])$에 속하고, $\varphi^*$로 옮기면 $T^6 \in k[T^4, T^7]$이다. $k[T^4, T^7]$의 원소에 나타나는 차수는 $4i + 7j$($i, j \ge 0$) 꼴인데 $6$은 이 꼴이 아니다. 따라서 $\pi_2$는 동형사상이 아니다.
:::

:::exercise[제곱은 어디서나 정칙인데 자신은 아닌 유리함수]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $V = \mathbf{Z}(Y^2 - X^2Z) \subseteq k^3$이라 하자. $V$의 좌표함수를 $x, y, z$로 쓴다.

1. $V$가 기약이고, $(s, t)$를 $(s, st, t^2)$으로 보내는 $\varphi : k^2 \to V$가 유한하고 전사인 쌍유리 사상임을 보여라.
2. $\varphi$가 단사인 것은 정확히 $k$의 표수가 $2$일 때임을 보여라.
3. $\psi = y/x \in k(V)$라 하자. $\psi^2$은 $V$ 전체에서 정칙이지만 $\operatorname{Dom} \psi = D_V(x)$임을 보여라.
4. $\varphi$는 표수에 관계없이 동형사상이 아님을 보여라.
:::

:::solution
**1.** $X^2Z - Y^2$은 $Z$에 대하여 일차이고 $X^2$과 $Y^2$을 모두 나누는 기약원은 없다. [[rational-variety-examples|유리 다양체의 예]]의 (1)에 의해 기약원이므로 $V$는 기약이다. $(st)^2 = s^2t^2$이므로 $\varphi$의 값은 $V$에 속한다. $(a, b, c) \in V$라 하자. $a \ne 0$이면 $s = a$, $t = b/a$로 둘 때 $t^2 = b^2/a^2 = c$이다. $a = 0$이면 $b = 0$이고, $s = 0$과 $t^2 = c$인 $t$를 잡는다. 따라서 $\varphi$는 전사이다.

$k[k^2] = k[S, T]$라 하면 $\varphi^*(x) = S$, $\varphi^*(y) = ST$, $\varphi^*(z) = T^2$이다. $S$는 $\varphi^*(k[V])$에 속하고 $T$는 그 위에서 정수적이므로 $\varphi$는 유한하다. $\varphi$의 상이 조밀하므로 $\varphi^*$는 $k(V) \to k(S, T)$로 넓혀지고, 그 상은 $S$와 $ST/S = T$를 품는 부분체이므로 $k(S, T)$이다. [[rational-maps-of-affine-varieties|유리사상과 쌍유리 동치]]의 (4)에 의해 $\varphi$는 쌍유리 사상이다.

**2.** $\varphi(s, t) = \varphi(s', t')$이면 $s = s'$이고 $t'^2 = t^2$이므로 $t'$은 $t$이거나 $-t$이다. 표수가 $2$이면 $-t = t$이므로 $\varphi$는 단사이다. 표수가 $2$가 아니면 $\varphi(0, 1) = \varphi(0, -1) = (0, 0, 1)$이고 $1 \ne -1$이므로 단사가 아니다.

**3.** $\psi^2 = y^2/x^2 = z$이므로 $\psi^2 \in k[V]$이고 $V$ 전체에서 정칙이다. $D_V(x) \subseteq \operatorname{Dom} \psi$는 분명하다. $x(p) = 0$인 $p \in V$를 잡으면 $y(p) = 0$이므로 $p = (0, 0, c)$이다. $p \in \operatorname{Dom} \psi$라고 가정하면 $y/x = g/h$이고 $h(p) \ne 0$인 $g, h \in k[V]$가 있다. $yh = xg$를 $\varphi^*$로 옮기고 $S$로 나누면, $g$와 $h$를 나타내는 다항식을 같은 글자로 쓸 때
$$
\begin{aligned}
&T\,h(S, ST, T^2) \\
&\quad = g(S, ST, T^2)
\end{aligned}
$$
이다. $S$에 $0$을 대입하면 $T\,h(0, 0, T^2) = g(0, 0, T^2)$이다. 왼쪽에는 홀수 차수의 항만, 오른쪽에는 짝수 차수의 항만 나타나므로 둘 다 $0$이다. 따라서 $h(0, 0, T^2) = 0$이고, $c = t^2$인 $t$를 넣으면 $h(p) = 0$이다. 이것은 모순이므로 $\operatorname{Dom} \psi = D_V(x)$이다.

**4.** $\varphi$가 동형사상이면 $T = \varphi^*(q)$인 $q \in k[V]$가 있다. $\varphi^*$를 넓힌 $k(V) \to k(S, T)$는 단사이고 $\varphi^*(\psi) = ST/S = T$이므로 $\psi = q$이고 $\operatorname{Dom} \psi = V$이다. $(0, 0, 0) \in V$는 $D_V(x)$에 속하지 않으므로 3에 어긋난다.
:::

:::exercise[꼭짓점을 뺀 원뿔에서 정칙인 함수]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $V = \mathbf{Z}(XZ - Y^2) \subseteq k^3$이라 하자. $XZ - Y^2$이 $k[X, Y, Z]$의 기약원이라는 것은 써도 된다. $V$의 좌표함수를 $x, y, z$로, 원점을 $0$으로 쓰고 $U = V - \{0\}$이라 하자.

1. $(u, v)$를 $(u^2, uv, v^2)$으로 보내는 $\varphi : k^2 \to V$의 당김 $\varphi^* : k[V] \to k[S, T]$가 단사이고, 그 상이 짝수 차수의 항만 나타나는 다항식 전체임을 보여라.
2. $U = D_V(x) \cup D_V(z)$임을 보이고, $\mathcal{O}_V(U) = k[V]$임을 보여라.
3. $V$에 포함되는 직선 $L = \{(a, 0, 0) : a \in k\}$에서는 $\mathcal{O}_L(L - \{0\}) \ne k[L]$임을 보이고, $x^{-1}$을 $L - \{0\}$으로 제한한 함수와 $L - \{0\}$에서 값이 같은 $\mathcal{O}_V(U)$의 원소가 없음을 보여라.
:::

:::solution
**1.** $\varphi$는 전사이다. $(a, b, c) \in V$에서 $a \ne 0$이면 $u^2 = a$, $v = b/u$로, $a = 0$이면 $b = 0$이므로 $u = 0$, $v^2 = c$로 잡으면 된다. 따라서 $\varphi^*$는 단사이다([[dominant-maps-and-closed-embeddings|상이 조밀한 다항사상과 닫힌 매장]]의 (2)). 상은 $S^2$, $ST$, $T^2$의 다항식 전체이므로 짝수 차수의 항만 나타난다. 거꾸로 $i + j$가 짝수이면 $S^iT^j$는 $(S^2)^{i/2}(T^2)^{j/2}$이거나 $ST(S^2)^{(i-1)/2}(T^2)^{(j-1)/2}$이므로 상에 속한다.

**2.** $x(p) = z(p) = 0$인 $p \in V$에서는 $y(p)^2 = 0$이므로 $p = 0$이다. 따라서 $U = D_V(x) \cup D_V(z)$이다.

$k[V] \subseteq \mathcal{O}_V(U)$는 분명하다. $\theta \in \mathcal{O}_V(U)$라 하자. $\theta$는 $D_V(x)$와 $D_V(z)$에서 정칙이므로 [[regular-functions-on-open-subsets|열린집합에서 정칙인 유리함수]]의 (2)에 의해
$$
\theta = \frac{a}{x^m} = \frac{b}{z^m}
$$
인 $a, b \in k[V]$와 $m \ge 0$이 있다(두 지수가 다르면 작은 쪽의 분모와 분자에 $x$나 $z$의 거듭제곱을 곱하여 맞춘다). $k[V]$에서 $az^m = bx^m$이므로, $\alpha = \varphi^*(a)$, $\beta = \varphi^*(b)$라 하면 $k[S, T]$에서
$$
\alpha\,T^{2m} = \beta\,S^{2m}
$$
이다. $S$와 $T$는 연관원이 아닌 기약원이고 $k[S, T]$는 유일 인수분해 정역이므로 $\alpha = S^{2m}\gamma$인 $\gamma \in k[S, T]$가 있다. $\alpha$에는 짝수 차수의 항만 나타나므로 $\gamma$에도 짝수 차수의 항만 나타난다. 1에 의해 $\gamma = \varphi^*(g)$인 $g \in k[V]$가 있고, $\varphi^*(a) = \varphi^*(x^mg)$이므로 $a = x^mg$이다. 따라서 $\theta = g \in k[V]$이다.

**3.** $L$의 좌표환은 첫째 좌표함수 $x|_L$의 다항식 전체이고 $k[T]$와 동형이다. $L - \{0\} = D_L(x|_L)$이므로 $(x|_L)^{-1} \in \mathcal{O}_L(L - \{0\})$이다. $k[T]$에서 $T$는 가역원이 아니므로 이것은 $k[L]$의 원소가 아니다.

$\theta \in \mathcal{O}_V(U)$가 $a \ne 0$인 모든 $a$에서 $\theta(a, 0, 0) = a^{-1}$이라 하자. 2에 의해 $\theta$는 $k[V]$의 원소이므로 $q(a) = \theta(a, 0, 0)$인 $q \in k[T]$가 있다. $a \ne 0$인 모든 $a \in k$에서 $a\,q(a) = 1$이고 $k$는 무한집합이므로 $Tq = 1$이다. $T$는 $k[T]$의 가역원이 아니므로 모순이다.
:::

:::exercise[직선에서 직선으로의 유리사상의 차수]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $\varphi \in k(T)$라 하자. $\varphi = p/q$이고 $p, q \in k[T]$는 공통인 근이 없으며 $q \ne 0$이라 하자. $\varphi$를 유리사상 $k^1 \dashrightarrow k^1$로 본다.

1. 상이 조밀한 것은 정확히 $\varphi \notin k$일 때임을 보여라.
2. $\varphi \notin k$이고 $d$가 $\deg p$와 $\deg q$ 가운데 작지 않은 쪽이라 하자. $k$와 $\varphi$로 생성되는 $k(T)$의 부분체를 $k(\varphi)$라 할 때, $T$가 $k(\varphi)$ 위에서 대수적이고 그 차수가 $d$임을 보여라.
3. $\varphi$가 쌍유리 사상인 것은 정확히
   $$
   \varphi = \frac{aT + b}{cT + e}, \qquad ae - bc \ne 0
   $$
   인 $a, b, c, e \in k$가 있을 때임을 보여라. 이때 역을 구하여라.
:::

:::solution
**1.** 도착하는 쪽의 좌표환을 $k[Y]$라 하면 $\varphi^* : k[Y] \to k(T)$는 $h$를 $h(\varphi)$로 보낸다. [[rational-maps-of-affine-varieties|유리사상과 쌍유리 동치]]의 (2)에 의해 상이 조밀한 것은 정확히 $\varphi^*$가 단사일 때, 곧 $\varphi$가 $k$ 위에서 대수적이 아닐 때이다. $k$는 대수적으로 닫혀 있으므로 $k$ 위에서 대수적인 $k(T)$의 원소는 $k$의 원소뿐이다([[algebraically-closed-field|대수적으로 닫힌 체]]의 (2)의 (ii)).

**2.** $\varphi \notin k$이므로 $p \ne 0$이고 $p$와 $q$ 가운데 하나는 상수가 아니다. 곧 $d \ge 1$이다. $k[Y][X]$의 원소
$$
G = p(X) - Y\,q(X)
$$
를 생각하자. $G$가 $k[X, Y]$에서 $uv$로 분해되면 $Y$에 대한 차수의 합이 $1$이므로 하나, 이를테면 $v$에는 $Y$가 나타나지 않고, $v$는 $p(X)$와 $q(X)$를 모두 나눈다. $p$와 $q$에 공통인 근이 없으므로 $v$는 상수이다. 따라서 $G$는 $k[X, Y]$의 기약원이다.

$p$와 $q$의 $X^d$의 계수를 $p_d$, $q_d$라 하면 둘 가운데 적어도 하나는 $0$이 아니므로 $G$의 $X^d$의 계수 $p_d - q_dY$는 $0$이 아니고, $G$는 $X$에 대하여 차수가 $d \ge 1$이다. [[irreducibles-of-polynomial-ring-over-ufd|UFD 위의 다항식환의 기약원]]의 (4)에 의해 $G$는 $k(Y)$ 위의 $X$의 다항식으로서 기약이다. 1에 의해 $Y$를 $\varphi$로 보내는 체의 동형사상 $k(Y) \to k(\varphi)$가 있다. 이것으로 $G$의 계수를 옮기면 $p(X) - \varphi\,q(X)$는 $k(\varphi)$ 위에서 기약이고 차수가 $d$이며, $T$를 근으로 갖는다. 최고차계수로 나누면 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (5)에 의해 $T$의 최소다항식이 되고, $T$의 $k(\varphi)$ 위의 차수는 $d$이다.

**3.** $\varphi$가 쌍유리 사상이면 상이 조밀하므로 $\varphi \notin k$이다. 이때 유리사상과 쌍유리 동치의 (4)에 의해 쌍유리 사상인 것은 정확히 $\varphi^* : k(Y) \to k(T)$가 전사일 때이고, 그 상은 $k(\varphi)$이므로 정확히 $T \in k(\varphi)$일 때이다. 2와 대수적 원소와 최소다항식의 (6)에 의해 이것은 $d = 1$이라는 것과 같다.

$d = 1$이면 $p = aT + b$, $q = cT + e$로 적을 수 있다. $ae - bc = 0$이면 $(c, e) \ne (0, 0)$이므로 $(a, b)$는 $(c, e)$의 상수배이고 $\varphi \in k$가 되어 모순이다. 거꾸로 $ae - bc \ne 0$이라 하자. $a$와 $c$가 모두 $0$일 수는 없고, $p$와 $q$가 공통인 근 $t$를 가지면 $(t, 1)$이 행렬식이 $ae - bc$인 연립방정식의 $0$이 아닌 해가 되므로 공통인 근은 없다. $p$와 $q$가 비례하지 않으므로 $\varphi \notin k$이다. 따라서 $d = 1$이고 $\varphi$는 쌍유리 사상이다.

$Y(cT + e) = aT + b$를 $T$에 대하여 풀면 역은
$$
\frac{eY - b}{-cY + a}
$$
이다.
:::

:::exercise[네제곱의 합이 1인 두 유리함수]
$k$가 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[algebraically-closed-field|대수적으로 닫힌 체]]이고, $\lambda \in k$는 $0$도 $1$도 아니라고 하자.

1. $f, g \in k(T)$가 $g^2 = (f^2 - 1)(f^2 - \lambda)$를 만족하면 $f$와 $g$가 $k$의 원소임을 보여라.
2. $f, g \in k(T)$가 $f^4 + g^4 = 1$을 만족하면 $f$와 $g$가 $k$의 원소임을 보여라.
3. $C = \mathbf{Z}\bigl(Y^2 - (X^2 - 1)(X^2 - \lambda)\bigr) \subseteq k^2$이 기약이고 유리 다양체가 아님을 보여라.
4. 표수가 $2$인 대수적으로 닫힌 체에서는 $f^4 + g^4 = 1$이고 $k$에 속하지 않는 $f, g \in k(T)$가 있음을 보여라.
:::

:::solution
**1.** 양쪽에 $f^2$을 곱하면
$$
(fg)^2 = f^2(f^2 - 1)(f^2 - \lambda)
$$
이다. $f^2$과 $fg$에 [[nonrational-cubic-curve|유리곡선이 아닌 삼차곡선]]의 (2)를 쓰면 $f^2 \in k$이다. $f$는 $k$ 위에서 대수적이고 $k$는 대수적으로 닫혀 있으므로 $f \in k$이다([[algebraically-closed-field|대수적으로 닫힌 체]]의 (2)의 (ii)). 그러면 $g^2 \in k$이고, 같은 까닭으로 $g \in k$이다.

**2.** $i^2 = -1$인 $i \in k$를 잡으면
$$
\begin{aligned}
(ig^2)^2 &= -g^4 = f^4 - 1 \\
&= (f^2 - 1)(f^2 + 1)
\end{aligned}
$$
이다. $-1 \ne 0$이고 표수가 $2$가 아니므로 $-1 \ne 1$이다. $\lambda = -1$과 $ig^2$에 1을 쓰면 $f \in k$이고 $g^2 \in k$이다. 따라서 $g \in k$이다.

**3.** $c = (X^2 - 1)(X^2 - \lambda)$라 하자. $Y^2 - c$가 가역원이 아닌 두 원소의 곱이면, $Y^2$의 계수가 $1$이므로 두 인수는 모두 $Y$에 대하여 일차이고 상수배를 옮겨 $(Y + u_0)(Y - u_0)$, $u_0 \in k[X]$ 꼴로 쓸 수 있다. 이때 $c = u_0^2$이다. 그런데 $1 \ne -1$이고 $\lambda \ne 1$이므로 $c$를 $X - 1$로 나눈 몫 $(X + 1)(X^2 - \lambda)$의 $1$에서의 값 $2(1 - \lambda)$는 $0$이 아니다. 곧 $X - 1$은 $c$를 나누지만 $(X - 1)^2$은 나누지 않으므로 $c$는 제곱이 아니다. 따라서 $Y^2 - c$는 기약원이고 $C$는 기약이다.

$C$가 유리 다양체라 하자. 어떤 $d \ge 0$에서 쌍유리 사상 $\psi : k^d \dashrightarrow C$가 있다. $E = \mathbf{Z}(Y^2 - X(X - 1)(X - \lambda))$라 하면, 1의 계산에 의해 $(x, y)$를 $(x^2, xy)$로 보내는 다항사상 $\eta : C \to E$가 있다. $\psi$의 상이 조밀하므로 $\eta \circ \psi : k^d \dashrightarrow E$는 유리사상이고, 유리곡선이 아닌 삼차곡선의 (4)에 의해 그 첫째 좌표 $\psi^*(x^2) = \psi^*(x)^2$은 $k$의 원소이다. 따라서 $\psi^*(x)$는 $k$ 위에서 대수적이고, $k$가 대수적으로 닫혀 있으므로 $\psi^*(x) \in k$이다. $\psi^*$는 단사이므로 $x$는 상수이다. 그런데 모든 $a \in k$에서 $b^2 = c(a)$인 $b$가 있어 $(a, b) \in C$이므로 $x$는 상수가 아니다. 이것은 모순이다.

**4.** 표수가 $2$이면 $f^4 + g^4 - 1 = (f + g + 1)^4$이다([[frobenius-map|프로베니우스 사상]]의 (1)). 따라서 $f = T$, $g = T + 1$이면 $f^4 + g^4 = 1$이다.
:::
