---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-08
---

:::exercise[끝까지 갔다가 절반 되돌아와 다시 끝으로 가는 연속 경로]
$X$가 위상공간이고 $\gamma$가 $x$에서 $y$로 가는 $X$의 연속 경로라 하자. $[0, 1]$ 위의 항등함수를 $i$로 쓰고, $v \in [0, 1]$에서의 값이 $1 - v/2$인 함수를 $\nu : [0, 1] \to [0, 1]$로 둔다. 함수 $\varphi : [0, 1] \to [0, 1]$를
$$
\varphi(s) =
\begin{cases}
2s, & 0 \le s \le \tfrac{1}{2}, \\
2 - 2s, & \tfrac{1}{2} \le s \le \tfrac{3}{4}, \\
2s - 1, & \tfrac{3}{4} \le s \le 1
\end{cases}
$$
로 정한다.

1. $\nu$가 $1$에서 $\tfrac{1}{2}$로 가는 $[0, 1]$의 연속 경로이고 $\varphi = i \ast (\nu \ast \nu^-)$임을 보여라. 특히 $\varphi$는 연속이고 $\varphi(0) = 0$, $\varphi(1) = 1$이다.
2. $\gamma \circ \varphi$가 $\gamma$와 경로 호모토픽임을 보여라.
3. $\rho = \gamma \circ \nu$로 두면 $\gamma \circ \varphi = \gamma \ast (\rho \ast \rho^-)$임을 보이고, 경로류의 곱의 법칙만으로 2의 결론을 다시 얻어라.
:::

:::solution
연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path|연속 경로]]의 것이고, 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy|경로 호모토피]]의 것이다.

**1.** $m = -\tfrac{1}{2}$, $k = 1$로 두면 $\nu(v) = mv + k$이고, [[homeomorphism-examples|위상동형사상의 예]]의 (1)에 의해 $v$를 $mv + k$로 보내는 함수 $\mathbb{R} \to \mathbb{R}$는 연속이다. [[subspace-and-continuity|부분공간과 연속]]의 (2)에 의해 그 제한 $[0, 1] \to \mathbb{R}$은 연속이고, $0 \le v \le 1$이면 $\tfrac{1}{2} \le 1 - v/2 \le 1$이어서 값이 $[0, 1]$에 들므로 같은 항목의 (3)의 (i)에 의해 $\nu : [0, 1] \to [0, 1]$은 연속이다. $\nu(0) = 1$, $\nu(1) = \tfrac{1}{2}$이므로 $\nu$는 $1$에서 $\tfrac{1}{2}$로 가는 $[0, 1]$의 연속 경로이다.

연속 경로 항목의 (2)에 의해 $\nu^-$는 $\tfrac{1}{2}$에서 $1$로 가는 연속 경로이고, $\nu(1) = \tfrac{1}{2} = \nu^-(0)$이므로 같은 항목의 (3)에 의해 $\nu \ast \nu^-$는 $1$에서 $1$로 가는 연속 경로이다. [[continuous-map|위상공간 사이의 연속함수]]의 (1)에 의해 $i$는 $0$에서 $1$로 가는 연속 경로이고 $i(1) = 1 = (\nu \ast \nu^-)(0)$이므로, 연속 경로 항목의 (3)에 의해 $i \ast (\nu \ast \nu^-)$는 $0$에서 $1$로 가는 $[0, 1]$의 연속 경로이다.

값을 셈한다. $s \le \tfrac{1}{2}$이면 $i(2s) = 2s$이다. $s \ge \tfrac{1}{2}$이면 값은 $(\nu \ast \nu^-)(2s - 1)$이다. 이때 $2s - 1 \le \tfrac{1}{2}$, 곧 $s \le \tfrac{3}{4}$이면 값은
$$
\nu(4s - 2) = 1 - \frac{4s - 2}{2} = 2 - 2s
$$
이고, $s \ge \tfrac{3}{4}$이면 값은
$$
\begin{aligned}
\nu^-(4s - 3) &= \nu(4 - 4s) \\
&= 1 - (2 - 2s) = 2s - 1
\end{aligned}
$$
이다. 따라서 $[0, 1]$의 모든 점에서 $i \ast (\nu \ast \nu^-)$의 값은 $\varphi$의 값과 같고 $\varphi = i \ast (\nu \ast \nu^-)$이다. 이것이 $\varphi$가 함수로 잘 정해지고(경계 $s = \tfrac{1}{2}$, $\tfrac{3}{4}$에서 이웃한 두 식의 값은 $1$, $\tfrac{1}{2}$로 같다) 연속이며 $\varphi(0) = 0$, $\varphi(1) = 1$임을 준다.

**2.** 1에 의해 $\varphi$는 연속이고 $\varphi(0) = 0$, $\varphi(1) = 1$이므로, [[reparametrization-of-paths|연속 경로의 매개변수 바꾸기]]의 (3)에 의해 $\gamma \circ \varphi$는 $\gamma$와 경로 호모토픽이다.

**3.** $\gamma \circ i = \gamma$이다. 연속 경로 항목의 (4)를 연속함수 $\gamma : [0, 1] \to X$에 쓰면 $\gamma \circ (\nu^-) = (\gamma \circ \nu)^- = \rho^-$이고, $\nu(1) = \nu^-(0)$이므로
$$
\begin{aligned}
\gamma \circ (\nu \ast \nu^-) &= (\gamma \circ \nu) \ast (\gamma \circ \nu^-) \\
&= \rho \ast \rho^-
\end{aligned}
$$
이다. 같은 (4)를 $i(1) = (\nu \ast \nu^-)(0)$에 한 번 더 쓰면
$$
\begin{aligned}
\gamma \circ \varphi &= \gamma \circ \bigl(i \ast (\nu \ast \nu^-)\bigr) \\
&= (\gamma \circ i) \ast \bigl(\gamma \circ (\nu \ast \nu^-)\bigr) \\
&= \gamma \ast (\rho \ast \rho^-)
\end{aligned}
$$
이다.

이제 경로류의 곱으로 보자. $\rho$는 $\gamma(1) = y$에서 $\gamma(\tfrac{1}{2})$로 가는 연속 경로이다. [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 (2)의 (i)에 의해
$$
[\gamma \circ \varphi] = [\gamma]\bigl([\rho][\rho^-]\bigr)
$$
이고, 같은 항목의 (5)의 (ii)에 의해 $[\rho][\rho^-]$는 $y$의 상수 연속 경로 $c$의 경로류 $[c]$이다. 같은 항목의 (4)에 의해 $[\gamma][c] = [\gamma]$이므로 $[\gamma \circ \varphi] = [\gamma]$이다. [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (5)의 (ii)에 의해 이것은 $\gamma \circ \varphi$가 $\gamma$와 경로 호모토픽이라는 것이고, 2의 결론과 같다.
:::

:::exercise[두 상수함수가 호모토픽일 조건]
$X$와 $Y$가 위상공간이고 $a$, $b$가 $Y$의 점이라 하자. 모든 값이 $a$인 함수 $X \to Y$를 $f_a$, 모든 값이 $b$인 함수 $X \to Y$를 $f_b$로 쓴다.

1. $X \ne \emptyset$이면, $f_a$가 $f_b$와 호모토픽인 것은 정확히 $a$에서 $b$로 가는 $Y$의 연속 경로가 있을 때임을 보여라.
2. $X = \emptyset$이면 $a$, $b$가 무엇이든 $f_a$가 $f_b$와 호모토픽임을 보여라. 1에서 가정 $X \ne \emptyset$을 뺄 수 없음을 $Y$에 이산위상을 준 두 점 공간으로 설명하여라.
:::

:::solution
호모토피와 호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이고, 연속 경로는 [[continuous-path|연속 경로]]의 것이다. $X \times [0, 1]$에는 곱위상을 준다. [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 $f_a$와 $f_b$는 연속이다.

**1.** $f_a$가 $f_b$와 호모토픽이라 하고 $F$를 $f_a$에서 $f_b$로의 호모토피라 하자. $X \ne \emptyset$이므로 $X$의 점 $x_0$이 있다. 연속사상의 호모토피 항목의 (1)의 (ii)에 의해 $t$에서의 값이 $F(x_0, t)$인 함수 $[0, 1] \to Y$는 $f_a(x_0) = a$에서 $f_b(x_0) = b$로 가는 $Y$의 연속 경로이다.

거꾸로 $\rho$가 $a$에서 $b$로 가는 $Y$의 연속 경로라 하자. $(x, t)$에서의 값이 $\rho(t)$인 함수 $F : X \times [0, 1] \to Y$를 둔다. $(x, t)$를 $t$로 보내는 사영 $X \times [0, 1] \to [0, 1]$은 [[maps-into-a-product|곱공간으로 가는 사상]]의 (1)의 (i)에 의해 연속이고, $F$는 이 사영과 $\rho$의 합성이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. 모든 $x \in X$에서 $F(x, 0) = \rho(0) = a = f_a(x)$이고 $F(x, 1) = \rho(1) = b = f_b(x)$이다. 따라서 $F$는 $f_a$에서 $f_b$로의 호모토피이다.

**2.** $X = \emptyset$이면 연속사상의 호모토피 항목의 (7)에 의해 $X$에서 $Y$로의 함수는 $\emptyset$ 하나뿐이므로 $f_a = f_b = \emptyset$이다. 같은 항목의 (2)에 의해 $\emptyset$은 $\emptyset$과 호모토픽이므로 $f_a$는 $f_b$와 호모토픽이다.

$Y = \{a, b\}$이고 $a \ne b$이며 $Y$에 이산위상을 주자. [[path-component|경로 성분]]의 (11)의 (i)에 의해 $Y$에서 $a$를 포함하는 경로 성분은 $\{a\}$이고, $b \notin \{a\}$이므로 경로 성분의 정의에 의해 $a$에서 $b$로 가는 $Y$의 연속 경로가 없다. 그런데 $X = \emptyset$이면 위에서 본 대로 $f_a$는 $f_b$와 호모토픽이다. 따라서 1의 "호모토픽이면 연속 경로가 있다"는 $X = \emptyset$일 때 거짓이 될 수 있고, 가정 $X \ne \emptyset$은 그 방향에 쓰인다. ($X$의 점 $x_0$을 하나 잡아 자취를 볼 수 있어야 하기 때문이다.)
:::

:::exercise[곱공간으로 가는 두 함수의 호모토피]
$X$, $Y$, $Z$가 위상공간이고 $Y \times Z$에 곱위상을 주며, $(y, z)$를 $y$, $z$로 보내는 사영을 각각 $p_Y : Y \times Z \to Y$, $p_Z : Y \times Z \to Z$로 쓴다. $f, g : X \to Y \times Z$가 연속이라 하자.

1. $f$가 $g$와 호모토픽인 것은 정확히 $p_Y \circ f$가 $p_Y \circ g$와 호모토픽이고 $p_Z \circ f$가 $p_Z \circ g$와 호모토픽일 때임을 보여라.
2. $Z = \mathbb{R}$(보통 위상)이고 $p_Y \circ f = p_Y \circ g$이면 $f$가 $g$와 호모토픽임을 보여라.
:::

:::solution
호모토피와 호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. $X \times [0, 1]$에는 곱위상을 준다. [[maps-into-a-product|곱공간으로 가는 사상]]의 (1)의 (i)에 의해 $p_Y$와 $p_Z$는 연속이다.

**1.** $F$가 $f$에서 $g$로의 호모토피라 하자. 연속사상의 호모토피 항목의 (3)을 $h = p_Y$로 쓰면 $p_Y \circ F$는 $p_Y \circ f$에서 $p_Y \circ g$로의 호모토피이고, $h = p_Z$로 쓰면 $p_Z \circ F$는 $p_Z \circ f$에서 $p_Z \circ g$로의 호모토피이다.

거꾸로 $F_1$이 $p_Y \circ f$에서 $p_Y \circ g$로의 호모토피이고 $F_2$가 $p_Z \circ f$에서 $p_Z \circ g$로의 호모토피라 하자. 곱공간으로 가는 사상 항목의 (4)의 (i)에 의해, $(x, t)$에서의 값이 $(F_1(x, t), F_2(x, t))$인 함수 $F : X \times [0, 1] \to Y \times Z$가 있고 연속이다. $x \in X$이면 $f(x)$는 $Y \times Z$의 원소, 곧 순서쌍이므로 $f(x) = \bigl(p_Y(f(x)), p_Z(f(x))\bigr)$이고, 따라서
$$
\begin{aligned}
F(x, 0) &= \bigl(F_1(x, 0), F_2(x, 0)\bigr) \\
&= \bigl(p_Y(f(x)), p_Z(f(x))\bigr) \\
&= f(x)
\end{aligned}
$$
이다. 같은 방식으로 $F(x, 1) = g(x)$이다. 따라서 $F$는 $f$에서 $g$로의 호모토피이다.

**2.** $p_Y \circ f = p_Y \circ g$이므로 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)의 (i)에 의해 $p_Y \circ f$는 $p_Y \circ g$와 호모토픽이다. $p_Z \circ f$와 $p_Z \circ g$는 $X$에서 $\mathbb{R}$로의 연속함수이고, [[straight-line-homotopy|직선 호모토피]]의 (2)에 의해 $\mathbb{R}$은 그 조건을 만족하므로 $p_Z \circ f$는 $p_Z \circ g$와 호모토픽이다. 1에 의해 $f$는 $g$와 호모토픽이다.
:::

:::exercise[경로류의 곱에서 약분하기]
$X$가 위상공간이고, $\alpha$가 $x$에서 $y$로, $\beta$와 $\beta'$이 $y$에서 $z$로 가는 $X$의 연속 경로라 하자.

1. $[\alpha][\beta] = [\alpha][\beta']$이면 $[\beta] = [\beta']$임을 보여라.
2. $\alpha \ast \beta$가 $\alpha \ast \beta'$과 경로 호모토픽이면 $\beta$가 $\beta'$과 경로 호모토픽임을 보여라.
3. $\varepsilon$, $\varepsilon'$이 $w$에서 $x$로 가는 $X$의 연속 경로이고 $[\varepsilon][\alpha] = [\varepsilon'][\alpha]$이면 $[\varepsilon] = [\varepsilon']$임을 보여라.
:::

:::solution
연속 경로, $\gamma^-$, $\gamma \ast \delta$는 [[continuous-path|연속 경로]]의 것이고, 경로 호모토픽과 경로류는 [[path-homotopy|경로 호모토피]]의 것이며, 경로류의 곱은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 것이다. 아래에서 $c_x$, $c_y$는 $x$, $y$의 상수 연속 경로이다. 연속 경로 항목의 (2)에 의해 $\alpha^-$는 $y$에서 $x$로 가는 연속 경로이다.

**1.** 군양 법칙 항목의 (5)의 (ii)에 의해 $[\alpha^-][\alpha] = [c_y]$이고, 같은 항목의 (4)에 의해 $[c_y][\beta] = [\beta]$이다. 같은 항목의 (3)에 의해 곱은 괄호를 옮겨도 같으므로
$$
\begin{aligned}
[\beta] &= [c_y][\beta] = \bigl([\alpha^-][\alpha]\bigr)[\beta] \\
&= [\alpha^-]\bigl([\alpha][\beta]\bigr)
\end{aligned}
$$
이다. $\beta'$에 대해서도 같은 식 $[\beta'] = [\alpha^-]\bigl([\alpha][\beta']\bigr)$이 성립한다. 가정 $[\alpha][\beta] = [\alpha][\beta']$을 넣으면 $[\beta] = [\beta']$이다.

**2.** 군양 법칙 항목의 (2)의 (i)에 의해 $[\alpha][\beta] = [\alpha \ast \beta]$이고 $[\alpha][\beta'] = [\alpha \ast \beta']$이다. [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (5)의 (ii)에 의해, $\alpha \ast \beta$가 $\alpha \ast \beta'$과 경로 호모토픽이면 $[\alpha \ast \beta] = [\alpha \ast \beta']$이다. 그러면 $[\alpha][\beta] = [\alpha][\beta']$이고 1에 의해 $[\beta] = [\beta']$이다. 같은 (5)의 (ii)에 의해 $\beta$는 $\beta'$과 경로 호모토픽이다.

**3.** 군양 법칙 항목의 (5)의 (ii)에 의해 $[\alpha][\alpha^-] = [c_x]$이고, 같은 항목의 (4)에 의해 $[\varepsilon][c_x] = [\varepsilon]$이다. (3)에 의해
$$
\begin{aligned}
[\varepsilon] &= [\varepsilon]\bigl([\alpha][\alpha^-]\bigr) \\
&= \bigl([\varepsilon][\alpha]\bigr)[\alpha^-]
\end{aligned}
$$
이고, $\varepsilon'$에 대해서도 같은 식이 성립한다. 가정을 넣으면 $[\varepsilon] = [\varepsilon']$이다.
:::

:::exercise[맞은편 값을 갖지 않는 원 위로의 두 함수]
원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 부분공간 위상을 준다. $X$가 위상공간이고 $f, g : X \to \mathbb{T}$가 연속이며, $X$의 모든 점 $x$에서 $f(x) \ne -g(x)$라 하자.

1. $x \in X$와 $t \in [0, 1]$마다 $k(x, t) = (1 - t) f(x) + t\, g(x)$로 둔다. 모든 $x$, $t$에서 $k(x, t) \ne 0$임을 보여라.
2. $(x, t)$에서의 값이
   $$
   F(x, t) = \frac{k(x, t)}{|k(x, t)|}
   $$
   인 함수 $F : X \times [0, 1] \to \mathbb{T}$가 $f$에서 $g$로의 호모토피임을 보여라.
3. $\gamma$, $\delta$가 $x$에서 $y$로 가는 $\mathbb{T}$의 연속 경로이고 모든 $s \in [0, 1]$에서 $\gamma(s) \ne -\delta(s)$이면, $\gamma$가 $\mathbb{T}$에서 $\delta$와 경로 호모토픽임을 보여라.
4. $1$에서 $1$로 가는 $\mathbb{T}$의 연속 경로 가운데 값 $-1$을 갖지 않는 것은 $1$의 상수 연속 경로와 $\mathbb{T}$에서 경로 호모토픽임을 보여라.
:::

:::solution
호모토피는 [[homotopy-of-maps|연속사상의 호모토피]]의, 직선 호모토피는 [[straight-line-homotopy|직선 호모토피]]의, 경로 호모토피는 [[path-homotopy|경로 호모토피]]의 것이다. 체 $\mathbb{C}$의 연산과 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이고, 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. 아래에서 $S = \mathbb{C} - \{0\}$으로 둔다. $\mathbb{T}$의 원소는 절댓값이 $1$이므로 $0$이 아니고, $\mathbb{T} \subseteq S$이다. [[subspace-topology]]의 (4)에 의해 $\mathbb{T}$에 $S$의 부분공간 위상을 주어도 $\mathbb{C}$의 부분공간 위상을 주어도 같다.

**1.** $x \in X$, $t \in [0, 1]$이고 $(1 - t) f(x) + t\, g(x) = 0$이라 하자. 그러면 $(1 - t) f(x) = -t\, g(x)$이다. 양변의 절댓값을 취하면 복소수의 절댓값 항목의 (2), (3), (5)와 $0 \le 1 - t$, $0 \le t$에 의해
$$
(1 - t)\,|f(x)| = t\,|g(x)|
$$
이고, $|f(x)| = |g(x)| = 1$이므로 $1 - t = t$, 곧 $t = \tfrac{1}{2}$이다. 그러면 $\tfrac{1}{2} f(x) + \tfrac{1}{2} g(x) = 0$이고 양변에 $2$를 곱하면 $f(x) = -g(x)$이다. 이것은 가정에 어긋난다.

**2.** [[subspace-and-continuity|부분공간과 연속]]의 (3)의 (i)에 의해 $f$와 $g$는 $X$에서 $S$로의 함수로 보아도 연속이다. 1에 의해 모든 $x$, $t$에서 $(1 - t) f(x) + t\, g(x) \in S$이므로, 직선 호모토피 항목의 (1)에 의해 $(x, t)$에서의 값이 $(1 - t) f(x) + t\, g(x)$인 함수 $G : X \times [0, 1] \to S$는 $f$에서 $g$로의 호모토피이다($f$, $g$를 $S$로의 함수로 보고).

$w \in S$에서의 값이 $w / |w|$, 곧 $w / \iota(|w|)$인 함수 $r : S \to \mathbb{C}$를 둔다. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)에 의해 $\mathbb{C}$ 위의 항등함수와 $w$를 $|w|$로 보내는 함수, $\iota$는 연속이고, 부분공간과 연속 항목의 (2)와 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $S$에서의 값이 $w$, $\iota(|w|)$인 두 함수 $S \to \mathbb{C}$는 연속이다. 둘째 함수의 값은 모두 $0$이 아니므로 복소수 연산의 연속 항목의 (4)의 (i)에 의해 $r$은 연속이다. 복소수의 절댓값 항목의 (4), (5)에 의해 $|r(w)| = |w| / |w| = 1$이므로 $r$의 값은 모두 $\mathbb{T}$에 들고, 부분공간과 연속 항목의 (3)의 (i)에 의해 $r : S \to \mathbb{T}$는 연속이다. 또 $w \in \mathbb{T}$이면 $|w| = 1$이므로 $r(w) = w$이다.

연속사상의 호모토피 항목의 (3)을 $h = r$로 쓰면 $r \circ G : X \times [0, 1] \to \mathbb{T}$는 $r \circ f$에서 $r \circ g$로의 호모토피이다. $f$와 $g$의 값은 $\mathbb{T}$에 들므로 $r \circ f = f$, $r \circ g = g$이고, $r \circ G$의 $(x, t)$에서의 값은 문제의 $F(x, t)$이다. 따라서 $F = r \circ G$는 $f$에서 $g$로의 호모토피이다.

**3.** [[continuous-path|연속 경로]]의 (5)에 의해 $\gamma$, $\delta$는 $x$에서 $y$로 가는 $S$의 연속 경로이기도 하다. 1을 $X = [0, 1]$, $f = \gamma$, $g = \delta$로 쓰면 모든 $s$, $t$에서 $(1 - t)\gamma(s) + t\,\delta(s) \in S$이므로, 경로 호모토피 항목의 (2)에 의해 $\gamma$에서 $\delta$로의 직선 호모토피 $G$는 $S$에서의 경로 호모토피이다. 경로 호모토피 항목의 (3)을 2의 연속함수 $r : S \to \mathbb{T}$로 쓰면 $r \circ G$는 $r \circ \gamma$에서 $r \circ \delta$로의 $\mathbb{T}$에서의 경로 호모토피이고, 2에서 본 대로 $r \circ \gamma = \gamma$, $r \circ \delta = \delta$이다. 따라서 $\gamma$는 $\mathbb{T}$에서 $\delta$와 경로 호모토픽이다.

**4.** $\gamma$가 $1$에서 $1$로 가는 $\mathbb{T}$의 연속 경로이고 값 $-1$을 갖지 않는다고 하자. $\delta$를 $1$의 상수 연속 경로라 하면 연속 경로 항목의 (1)에 의해 $\delta$는 $1$에서 $1$로 가는 연속 경로이고, 모든 $s$에서 $-\delta(s) = -1 \ne \gamma(s)$이다. 3에 의해 $\gamma$는 $\mathbb{T}$에서 $\delta$와 경로 호모토픽이다.
:::

:::exercise[0을 뺀 실수 안에서 본 두 상수함수]
$\mathbb{R}$에 보통 위상을, $A = \mathbb{R} - \{0\}$과 $[0, 1]$에 그 부분공간 위상을 준다. 모든 값이 $-1$인 함수 $[0, 1] \to A$를 $f$, 모든 값이 $1$인 함수 $[0, 1] \to A$를 $g$라 하고, 공역을 $\mathbb{R}$로 키운 같은 두 함수를 $f_{\mathbb{R}}$, $g_{\mathbb{R}} : [0, 1] \to \mathbb{R}$로 쓴다.

1. $f_{\mathbb{R}}$이 $g_{\mathbb{R}}$과 호모토픽임을 보여라.
2. $f$는 $g$와 호모토픽이 아님을 보여라.
3. $f_{\mathbb{R}}$에서 $g_{\mathbb{R}}$로의 호모토피는 어느 것이든 값 $0$을 가짐을 보여라.
:::

:::solution
호모토피와 호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이고, 연속 경로는 [[continuous-path|연속 경로]]의 것이다. [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 네 상수함수는 연속이다.

**1.** [[straight-line-homotopy|직선 호모토피]]의 (2)에 의해 $\mathbb{R}$은 그 조건을 만족하므로, $[0, 1]$에서 $\mathbb{R}$로의 두 연속함수 $f_{\mathbb{R}}$, $g_{\mathbb{R}}$은 호모토픽이다.

**2.** 문제 2의 1을 $X = [0, 1] \ne \emptyset$, 공간 $A$, $a = -1$, $b = 1$로 쓰면, $f$가 $g$와 호모토픽인 것은 정확히 $-1$에서 $1$로 가는 $A$의 연속 경로가 있을 때이다. 그런 연속 경로 $\rho$가 있다고 해 보자. 연속 경로 항목의 (5)에 의해 $\rho$는 $\mathbb{R}$의 연속 경로이기도 하고, 같은 항목의 (6)에 의해 그 상 $\rho([0, 1])$은 $\mathbb{R}$의 연결 부분집합이다. 이 집합은 $-1 = \rho(0)$과 $1 = \rho(1)$을 원소로 갖고 $-1 < 0 < 1$이므로, [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (1)에 의해 $0 \in \rho([0, 1])$이다. 그러나 $\rho$의 값은 모두 $A$에 들고 $0 \notin A$이므로 모순이다. 따라서 그런 연속 경로가 없고, $f$는 $g$와 호모토픽이 아니다.

**3.** $F$가 $f_{\mathbb{R}}$에서 $g_{\mathbb{R}}$로의 호모토피이고 $F$의 값이 모두 $A$에 든다고 해 보자. 연속사상의 호모토피 항목의 (5)를 공간 $\mathbb{R}$과 부분집합 $A$에 쓰면, 같은 집합 $F$를 $A$로의 함수로 본 것은 $A$로의 함수로 본 $f_{\mathbb{R}}$, 곧 $f$에서 $g$로의 호모토피이다. 이것은 2에 어긋난다. 따라서 $F$는 값 $0$을 갖는다. 예컨대 1의 직선 호모토피 $(1 - t)(-1) + t \cdot 1 = 2t - 1$은 $t = \tfrac{1}{2}$에서 값 $0$을 갖는다.
:::
