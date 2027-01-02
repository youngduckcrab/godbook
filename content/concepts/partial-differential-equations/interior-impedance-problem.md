---
title: 임피던스 경계 조건의 문제
title_en: The Interior Impedance Problem
aliases: [내부 임피던스 문제, 흡수하는 벽의 헬름홀츠 문제, interior impedance problem, IIP, impedance boundary value problem]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35J25", "35D30"]
level: grad
summary: 경계가 매끄러운 유계 영역에서 벽이 소리를 흡수하는 임피던스 조건을 붙인 헬름홀츠 문제는 모든 파수에서 약한 해가 정확히 하나이다. 벽으로 빠져나가는 에너지의 등식과 고르딩 부등식을 증명하고 흡수가 없으면 공명이 돌아오는 것을 보인다.
requires: [time-harmonic-waves, analyticity-of-helmholtz-solutions, complex-l2-and-sobolev-spaces, boundary-trace-on-smooth-domains, bounded-domain-with-smooth-boundary, approximation-on-smooth-domains, compact-operator, riesz-theory-of-compact-operators, hilbert-space-adjoint, classical-and-weak-solutions, divergence-theorem-on-smooth-domains, surface-integral-on-a-smooth-boundary, stone-weierstrass-theorem, neumann-eigenvalues, neumann-and-robin-problems-in-weak-form, helmholtz-equation-on-an-interval, helmholtz-equation-in-a-ball]
proof: full
sources:
  - ref: diwan-moiola-spence-coercive-formulations
    loc: "2절, Definition 2.1, 식 (2.1a)–(2.1b) (p.2); 2.1절, Definition 2.2, 식 (2.2) (p.2)"
    checked: original
    note: "벽의 계수가 1 인 안쪽 임피던스 문제와 그 약한 꼴을 정의한다. 이 항목은 벽의 계수 β 를 경계 위의 함수로 두었다. 유일성과 에너지 등식, 짝 문제의 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Linear Elliptic Partial Differential Equations 장, Weakly Coercive Bilinear Mappings 절의 Gårding 부등식, elliptic.tex:1633–1773; Existence and Uniqueness of Solutions 절, elliptic.tex:1971–2069"
    checked: original
    note: "첫째 위치는 경계에서 0 인 함수의 공간에서 강한 타원형 작용소의 형식에 대한 고르딩 부등식이다. (4)는 경계의 항이 있는 형식에 대한 같은 꼴의 부등식이다. 둘째 위치는 그런 부등식을 만족하는 형식에서 동차 문제의 해가 0 뿐이면 해가 정확히 하나라는 것을 콤팩트 작용소로 증명하며, (1)의 존재의 증명과 같은 발상이다."
  - ref: graham-spence-vainikko-absorption
    loc: "2절 식 (2.1)–(2.3) pp.4–5, Remark 2.5 p.6"
    checked: original
    note: "벽의 계수를 수 η 로 둔 임피던스 문제의 약한 꼴을 적는다. ε = 0 으로 두면 이 항목의 kβ 가 상수 η 인 경우이다. 유일성에는 ε > 0 일 때 η 의 실수부가 0 이상이면 된다고 적고 그린 항등식을 쓰는 논법은 다른 문헌을 가리킨다. (3)의 에너지 등식에서 해가 하나뿐임을 얻는 것과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $\Omega \subset \mathbb{R}^n$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]], $\nu$는 $\Omega$의 바깥쪽 단위법벡터이고 $k > 0$이다. $\beta : \partial\Omega \to \mathbb{C}$는 연속이고 $\partial\Omega$의 모든 점에서 $\operatorname{Re}\beta > 0$이다. $\mathbf{L}^2(\Omega; \mathbb{C})$와 $\mathbf{H}^1(\Omega; \mathbb{C})$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이다. $\mathbf{L}^2(\partial\Omega)$와 경계 자취 $\operatorname{Trc}$([[boundary-trace-on-smooth-domains|매끄러운 경계에서의 경계 자취]])의 복소화를 $\mathbf{L}^2(\partial\Omega; \mathbb{C})$와 같은 글자 $\operatorname{Trc}$로 쓰고, $\mathsf{M}_\beta = \mathsf{M}_{\operatorname{Re}\beta} + i\mathsf{M}_{\operatorname{Im}\beta}$로 둔다. $u, v \in \mathbf{H}^1(\Omega; \mathbb{C})$에 대하여
$$
\begin{aligned}
a(u, v) &= \langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle \\
&\quad - ik\langle \mathsf{M}_\beta\operatorname{Trc} u, \operatorname{Trc} v \rangle
\end{aligned}
$$
라 하자. $f \in \mathbf{L}^2(\Omega; \mathbb{C})$와 $g \in \mathbf{L}^2(\partial\Omega; \mathbb{C})$가 주어졌을 때, 모든 $v \in \mathbf{H}^1(\Omega; \mathbb{C})$에서
$$
a(u, v) = \langle f, v \rangle + \langle g, \operatorname{Trc} v \rangle
$$
인 $u \in \mathbf{H}^1(\Omega; \mathbb{C})$를 **임피던스 문제**
$$
\begin{aligned}
-\operatorname{lap} u - k^2u &= f & &(\Omega), \\
\partial_\nu u - ik\beta u &= g & &(\partial\Omega)
\end{aligned}
$$
의 **약한 해**라 한다.

다음이 성립한다.

1. (**모든 파수에서 해가 하나**) 약한 해는 정확히 하나이다. $\Omega$, $k$, $\beta$만으로 정해지는 실수 $C$가 있어 $\lVert u \rVert_{\mathbf{H}^1} \le C(\lVert f \rVert + \lVert g \rVert)$이다.
2. (고전적 해) $f = J_\Omega f_0$이고 $f_0 \in \mathcal{R}^2(\Omega; \mathbb{C})$가 연속이며, $g = J_{\partial\Omega}g_0$이고 $g_0 : \partial\Omega \to \mathbb{C}$가 연속이라 하자. $u : \overline{\Omega} \to \mathbb{C}$의 실수부와 허수부가 $C^2(\Omega) \cap C^1(\overline{\Omega})$의 원소이면, $J_\Omega u$가 약한 해인 것은 정확히 $\Omega$의 모든 점에서 $-\operatorname{lap} u - k^2u = f_0$이고 $\partial\Omega$의 모든 점에서 $\partial_\nu u - ik\beta u = g_0$일 때이다.
3. (**벽으로 빠져나가는 에너지**) 약한 해 $u$는
   $$
   \begin{aligned}
   &k\,\langle \mathsf{M}_{\operatorname{Re}\beta}\operatorname{Trc} u, \operatorname{Trc} u \rangle \\
   &\quad = -\operatorname{Im}\langle f, u \rangle - \operatorname{Im}\langle g, \operatorname{Trc} u \rangle
   \end{aligned}
   $$
   를 만족한다. (2)의 $u$이면 왼쪽은 $k\int_{\partial\Omega}\operatorname{Re}\beta\,|u|^2\,d\sigma$이다.
4. (**고르딩 부등식**) $a$는 유계인 반쌍선형 형식이고, $\Omega$, $k$, $\beta$만으로 정해지는 실수 $\Lambda$가 있어 모든 $u \in \mathbf{H}^1(\Omega; \mathbb{C})$에서
   $$
   \operatorname{Re}a(u, u) \ge \frac12\lVert u \rVert_{\mathbf{H}^1}^2 - \Lambda\lVert u \rVert^2
   $$
   이다. $\beta$가 실숫값이면 $\operatorname{Re}a(u, u) = \lVert u \rVert_{\mathbf{H}^1}^2 - (k^2 + 1)\lVert u \rVert^2$이다.
5. (**짝 문제**) 모든 $v, z \in \mathbf{H}^1(\Omega; \mathbb{C})$에서 $a(v, z) = a(\overline{z}, \overline{v})$이다. 따라서 $f \in \mathbf{L}^2(\Omega; \mathbb{C})$마다 모든 $v$에서 $a(v, z) = \langle v, f \rangle$인 $z$가 정확히 하나 있고, $\overline{z}$는 자료가 $\overline{f}$, $0$인 임피던스 문제의 약한 해이다.
:::

:::english
Let $n$ be a natural number, $\Omega \subset \mathbb{R}^n$ a bounded open set with smooth boundary, $\nu$ its outward unit normal and $k > 0$. Let $\beta : \partial\Omega \to \mathbb{C}$ be continuous with $\operatorname{Re}\beta > 0$ at every point. Write $\operatorname{Trc}$ also for the complexified trace $\mathbf{H}^1(\Omega; \mathbb{C}) \to \mathbf{L}^2(\partial\Omega; \mathbb{C})$ and $\mathsf{M}_\beta = \mathsf{M}_{\operatorname{Re}\beta} + i\mathsf{M}_{\operatorname{Im}\beta}$. Put
$$
\begin{aligned}
a(u, v) &= \langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle \\
&\quad - ik\langle \mathsf{M}_\beta\operatorname{Trc} u, \operatorname{Trc} v \rangle .
\end{aligned}
$$
For $f \in \mathbf{L}^2(\Omega; \mathbb{C})$ and $g \in \mathbf{L}^2(\partial\Omega; \mathbb{C})$, a **weak solution** of the **impedance problem** $-\operatorname{lap} u - k^2u = f$ in $\Omega$, $\partial_\nu u - ik\beta u = g$ on $\partial\Omega$ is a $u \in \mathbf{H}^1(\Omega; \mathbb{C})$ with $a(u, v) = \langle f, v \rangle + \langle g, \operatorname{Trc} v \rangle$ for all $v \in \mathbf{H}^1(\Omega; \mathbb{C})$.

1. (**One solution for every wavenumber**) There is exactly one weak solution, and $\lVert u \rVert_{\mathbf{H}^1} \le C(\lVert f \rVert + \lVert g \rVert)$ with $C$ determined by $\Omega$, $k$ and $\beta$.
2. (Classical solutions) Let $f = J_\Omega f_0$ with $f_0 \in \mathcal{R}^2(\Omega; \mathbb{C})$ continuous and $g = J_{\partial\Omega}g_0$ with $g_0 : \partial\Omega \to \mathbb{C}$ continuous. If the real and imaginary parts of $u : \overline{\Omega} \to \mathbb{C}$ belong to $C^2(\Omega) \cap C^1(\overline{\Omega})$, then $J_\Omega u$ is a weak solution exactly when $-\operatorname{lap} u - k^2u = f_0$ at all points of $\Omega$ and $\partial_\nu u - ik\beta u = g_0$ at all points of $\partial\Omega$.
3. (**Energy leaving through the wall**) The weak solution satisfies $k\langle \mathsf{M}_{\operatorname{Re}\beta}\operatorname{Trc} u, \operatorname{Trc} u \rangle = -\operatorname{Im}\langle f, u \rangle - \operatorname{Im}\langle g, \operatorname{Trc} u \rangle$. For $u$ as in (2) the left side is $k\int_{\partial\Omega}\operatorname{Re}\beta\,|u|^2\,d\sigma$.
4. (**Gårding inequality**) $a$ is a bounded sesquilinear form and there is a real $\Lambda$, determined by $\Omega$, $k$ and $\beta$, with $\operatorname{Re}a(u, u) \ge \frac12\lVert u \rVert_{\mathbf{H}^1}^2 - \Lambda\lVert u \rVert^2$ for all $u$. If $\beta$ is real-valued, $\operatorname{Re}a(u, u) = \lVert u \rVert_{\mathbf{H}^1}^2 - (k^2 + 1)\lVert u \rVert^2$.
5. (**Adjoint problem**) $a(v, z) = a(\overline{z}, \overline{v})$ for all $v, z \in \mathbf{H}^1(\Omega; \mathbb{C})$. Hence for each $f \in \mathbf{L}^2(\Omega; \mathbb{C})$ there is exactly one $z$ with $a(v, z) = \langle v, f \rangle$ for all $v$, and $\overline{z}$ is the weak solution of the impedance problem with data $\overline{f}$, $0$.
:::

## 직관

벽이 소리를 모두 되돌려 보내는 방에는 공명이 있습니다. 커튼이나 흡음재를 벽에 두르면 소리가 벽에 닿을 때마다 조금씩 줄어듭니다. 그러면 어떤 음으로 울려도 떨림이 한없이 쌓이지 않습니다. 임피던스 조건 $\partial_\nu u = ik\beta u$가 이런 벽을 적는 방법이고, $\operatorname{Re}\beta$가 흡수의 세기입니다. $\beta = 1$이면 벽에 똑바로 부딪히는 평면파가 하나도 되돌아오지 않습니다.

(3)이 이 이야기의 등식입니다. 왼쪽은 벽에서 사라지는 에너지이고 오른쪽은 원천이 넣어 주는 에너지입니다. 원천이 없으면 벽에서 사라지는 것도 없어야 하고, 그러면 벽에서 압력이 $0$입니다. 조건에서 압력의 기울기도 $0$이 됩니다. 벽에서 아무 일도 없는데 안에서만 떨리는 소리는 있을 수 없습니다. 그러므로 원천이 없으면 소리도 없고, 이것이 해가 하나뿐이라는 말입니다.

해가 있다는 것은 덤으로 나옵니다. 방정식은 뒤집을 수 있는 작용소에 콤팩트 작용소를 더한 꼴이고, 이런 작용소는 유한차원의 정사각행렬처럼 해가 하나뿐이면 해가 늘 있습니다. 라플라스 방정식의 [[neumann-and-robin-problems-in-weak-form|노이만 문제와 로뱅 문제의 약한 꼴]]에서 쓴 로뱅 계수 $\beta$는 $\partial_\nu u + \beta u = 0$의 것이어서, 여기의 $\beta$에 $-ik$를 곱한 것에 해당합니다. 글자는 같지만 다른 수입니다.

## 증명

:::idea
$\mathbf{H}^1$의 내적으로 $a$를 작용소로 바꾸면 항등작용소에 콤팩트 작용소를 더한 것이 된다. 그러므로 단사만 보이면 된다. $v = u$를 넣고 허수부를 보면 경계 자취가 $0$이 되고, 경계에서 값과 법선도함수가 모두 $0$인 해는 $0$이다.
:::

:::hint[1]
포함사상 $\iota : \mathbf{H}^1 \to \mathbf{L}^2$와 $\operatorname{Trc}$는 어떤 작용소인가?
:::

:::hint[2]
(5)에서 $\langle \overline{u}, \overline{z} \rangle = \overline{\langle u, z \rangle} = \langle z, u \rangle$를 세 항에 쓰라.
:::

:::proof
$X = \mathbf{H}^1(\Omega; \mathbb{C})$라 하고 포함사상 $X \to \mathbf{L}^2(\Omega; \mathbb{C})$를 $\iota$로 쓴다.

**4의 증명.** $|\beta|$의 최댓값을 $B$라 하자. 매끄러운 경계에서의 경계 자취의 (2)를 실수부와 허수부에 쓰고 코시–슈바르츠 부등식으로 더하면, $\Omega$만으로 정해지는 실수 $C_0$이 있어
$$
\lVert \operatorname{Trc} u \rVert^2 \le C_0\bigl(\lVert u \rVert^2 + \lVert u \rVert\,\lVert \mathsf{D}u \rVert\bigr)
$$
이다. $\lVert \mathsf{M}_\beta h \rVert \le 2B\lVert h \rVert$이므로 $a$의 세 항은 모두 $\lVert u \rVert_{\mathbf{H}^1}\lVert v \rVert_{\mathbf{H}^1}$의 상수배로 눌린다. $\langle \mathsf{M}_{\operatorname{Re}\beta}h, h \rangle$와 $\langle \mathsf{M}_{\operatorname{Im}\beta}h, h \rangle$는 그 항목의 (8)의 (i)에 의해 실수이므로, $h = \operatorname{Trc} u$일 때
$$
\begin{aligned}
\operatorname{Re}a(u, u) &= \lVert \mathsf{D}u \rVert^2 - k^2\lVert u \rVert^2 \\
&\quad + k\langle \mathsf{M}_{\operatorname{Im}\beta}h, h \rangle, \\
\operatorname{Im}a(u, u) &= -k\langle \mathsf{M}_{\operatorname{Re}\beta}h, h \rangle \qquad (*)
\end{aligned}
$$
이다. $\beta$가 실숫값이면 첫 식의 마지막 항이 없고 $\lVert \mathsf{D}u \rVert^2 = \lVert u \rVert_{\mathbf{H}^1}^2 - \lVert u \rVert^2$이므로 둘째 문장이 나온다. 일반으로는 $T = kBC_0$이라 할 때 마지막 항의 절댓값이
$$
\begin{aligned}
&T\lVert u \rVert^2 + T\lVert u \rVert\,\lVert \mathsf{D}u \rVert \\
&\quad \le \Bigl(T + \frac{T^2}{2}\Bigr)\lVert u \rVert^2 + \frac12\lVert \mathsf{D}u \rVert^2
\end{aligned}
$$
이하이다. 그러므로 $\Lambda = \frac12 + k^2 + T + \frac{T^2}{2}$이면 된다.

**3의 증명.** 약한 꼴에 $v = u$를 넣고 허수부를 잡으면 $(*)$의 둘째 식에서 나온다. (2)의 $u$에서는 $\operatorname{Trc}(J_\Omega u)$가 $u$의 경계값이 주는 원소이다.

**1의 증명.** $K = -(k^2 + 1)\iota^*\iota - ik\operatorname{Trc}^*\mathsf{M}_\beta\operatorname{Trc}$라 하자. 여기서 $^*$는 [[hilbert-space-adjoint|수반작용소]]이다. $\langle \mathsf{D}u, \mathsf{D}v \rangle = \langle u, v \rangle_{\mathbf{H}^1} - \langle \iota u, \iota v \rangle$이므로
$$
\begin{aligned}
a(u, v) &= \langle (i_X + K)u, v \rangle_{\mathbf{H}^1}, \\
\langle f, \iota v \rangle &+ \langle g, \operatorname{Trc} v \rangle \\
&= \langle \iota^*f + \operatorname{Trc}^*g, v \rangle_{\mathbf{H}^1}
\end{aligned}
$$
이다. 곧 $u$가 약한 해인 것은 정확히 $(i_X + K)u = \iota^*f + \operatorname{Trc}^*g$일 때이다.

[[approximation-on-smooth-domains|매끄러운 영역에서의 어림과 콤팩트 포함]]의 (3)과 경계 자취의 (5)에 의해 실수의 포함사상과 경계 자취는 콤팩트 작용소이고, 복소수값 𝐋² 과 소볼레프 공간의 (2)의 (iv)에 의해 그 복소화 $\iota$와 $\operatorname{Trc}$도 그렇다. [[compact-operator|콤팩트 작용소]]의 (3)에 의해 $K$도 콤팩트 작용소이다. $X$는 가분이므로 [[riesz-theory-of-compact-operators|콤팩트 작용소의 리스 이론]]의 (5)와 (7)에 의해 $i_X + K$가 단사이면 유계인 역을 갖는다. 그러면 약한 해는 정확히 하나이고
$$
\begin{aligned}
\lVert u \rVert_{\mathbf{H}^1} &\le \lVert (i_X + K)^{-1} \rVert_{\mathrm{op}} \\
&\quad \cdot \bigl(\lVert \iota \rVert_{\mathrm{op}}\lVert f \rVert + \lVert \operatorname{Trc} \rVert_{\mathrm{op}}\lVert g \rVert\bigr)
\end{aligned}
$$
이므로 (1)이 나온다.

단사임을 보인다. $(i_X + K)u = 0$이면 $u$는 $f = 0$, $g = 0$인 약한 해이다. (3)에 의해 $\langle \mathsf{M}_{\operatorname{Re}\beta}\operatorname{Trc} u, \operatorname{Trc} u \rangle = 0$이다. $\partial\Omega$는 콤팩트이므로 $\operatorname{Re}\beta \ge c$인 양수 $c$가 있고, 경계 자취의 (8)의 (i)을 $\operatorname{Re}\beta - c$에 쓰면 $c\lVert \operatorname{Trc} u \rVert^2 \le 0$이다. 그러므로 $\operatorname{Trc} u = 0$이고, 그 (4)에 의해 $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$이다. 약한 꼴에서 경계의 항이 없어져 모든 $v \in \mathbf{H}^1(\Omega; \mathbb{C})$에서 $\langle \mathsf{D}u, \mathsf{D}v \rangle = k^2\langle u, v \rangle$이다. [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (4)에 의해 $u = 0$이다.

**2의 증명.** 약한 꼴은 두 쪽이 $v$에 대하여 켤레선형이므로 실수인 $v$에서만 보면 된다. 먼저 $J_\Omega u$가 약한 해라 하자. 실숫값인 $\varphi \in C_c^1(\Omega)$가 주는 $v$에서는 경계의 항이 없으므로, 실수부와 허수부에 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (2)를 쓰면 $\Omega$의 모든 점에서 $-\operatorname{lap} u = k^2u + f_0$이다. 이 함수는 유계인 $\Omega$에서 절대적분가능하므로 그린의 첫째 항등식([[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (3))에 의해, 실숫값인 모든 $v \in C^1(\overline{\Omega})$에서
$$
\begin{aligned}
&\langle \mathsf{D}(J_\Omega u), \mathsf{D}(J_\Omega v) \rangle \\
&= \int_\Omega (k^2u + f_0)v \\
&\quad + \int_{\partial\Omega}v\,\partial_\nu u\,d\sigma \qquad (**)
\end{aligned}
$$
이다. 약한 꼴에서 이것을 빼면 연속함수 $e = \partial_\nu u - ik\beta u - g_0$에 대하여 $\int_{\partial\Omega}ve\,d\sigma = 0$이다. [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)의 (i)에 의해 $\operatorname{Re}e$와 $\operatorname{Im}e$는 다항식으로 $\partial\Omega$에서 고르게 어림되고 다항식은 $v$로 넣을 수 있으므로 $\int_{\partial\Omega}|e|^2\,d\sigma = 0$이다. [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (1)에 의해 $e = 0$이다.

거꾸로 두 식이 성립하면 $(**)$와 경계의 식에 의해 $v \in C^1(\overline{\Omega})$가 주는 원소에서 약한 꼴이 성립한다. 어림과 콤팩트 포함의 (1)에 의해 이런 원소는 $\mathbf{H}^1(\Omega)$에서 조밀하고 두 쪽은 $v$에 대하여 연속이므로 모든 $v$에서 성립한다.

**5의 증명.** $\mathsf{D}$와 $\operatorname{Trc}$는 켤레와 순서를 바꿀 수 있고 $\langle \overline{p}, \overline{q} \rangle = \langle q, p \rangle$이다. 그러므로 $\langle \mathsf{D}\overline{z}, \mathsf{D}\overline{v} \rangle = \langle \mathsf{D}v, \mathsf{D}z \rangle$이고 $\langle \overline{z}, \overline{v} \rangle = \langle v, z \rangle$이다. 경계의 항은 $b = \operatorname{Re}\beta$와 $b = \operatorname{Im}\beta$마다 $\langle \mathsf{M}_b\overline{\operatorname{Trc} z}, \overline{\operatorname{Trc} v} \rangle = \langle \operatorname{Trc} v, \mathsf{M}_b\operatorname{Trc} z \rangle = \langle \mathsf{M}_b\operatorname{Trc} v, \operatorname{Trc} z \rangle$이다. 앞에 곱한 $-ik$와 $-ik \cdot i$는 첫째 자리에 붙으므로 두 쪽에서 같다. 그러므로 $a(\overline{z}, \overline{v}) = a(v, z)$이다. 또 $\langle v, f \rangle = \langle \overline{f}, \overline{v} \rangle$이므로, 모든 $v$에서 $a(v, z) = \langle v, f \rangle$라는 것은 모든 $v$에서 $a(\overline{z}, \overline{v}) = \langle \overline{f}, \overline{v} \rangle$라는 것과 같은 말이고, (1)을 쓴다.
:::

## 예시와 반례

:::example[구간에서는 물결을 내보내는 조건이 된다]
$\Omega = (0, 1)$이고 $\beta = 1$이면 바깥쪽 법선도함수는 $x = 0$에서 $-u'(0)$, $x = 1$에서 $u'(1)$입니다. $g = 0$인 조건은 $u'(0) = -iku(0)$, $u'(1) = iku(1)$이고, 이것은 [[helmholtz-equation-on-an-interval|구간의 헬름홀츠 방정식]]의 (3)의 문제입니다. 그 항목의 식이 하나뿐인 해를 줍니다. 1차원에서 $\beta = 1$인 벽은 아무것도 되돌려 보내지 않으므로 벽이 없는 것과 같습니다.
:::

:::example[공에서 모드마다 푸는 법]
$\Omega = B(0, R) \subset \mathbb{R}^3$이고 $\beta$가 상수이며 $f = 0$, $g = Y(\hat{x})$, $Y \in \mathscr{Y}_l$이라 합니다. $u = c\,b_l(kr)Y(\hat{x})$를 넣으면 조건은 $c\,k\bigl(b_l'(kR) - i\beta b_l(kR)\bigr) = 1$입니다. $\operatorname{Re}\beta > 0$이면 괄호는 $0$이 아닙니다. $b_l(kR) = 0$이면 $b_l'(kR) \ne 0$이고, $b_l(kR) \ne 0$이면 허수부가 $-\operatorname{Re}\beta\,b_l(kR) \ne 0$이기 때문입니다. [[helmholtz-equation-in-a-ball|공의 헬름홀츠 방정식과 공의 고윳값]]에서는 이 자리에 $b_l(kR)$나 $b_l'(kR)$가 있어 $0$이 될 수 있었습니다. 실수인 두 함수가 실수축 위에서 따로따로 $0$이 되는 것을, 흡수가 복소수로 묶어 막습니다.
:::

:::counterexample[흡수가 없으면 공명이 돌아온다]
$\beta = 0$이면 (1)은 거짓입니다. 이때의 조건은 $\partial_\nu u = g$이고, $k^2$이 [[neumann-eigenvalues|노이만 고윳값]]이면 $f = 0$, $g = 0$인데도 $0$이 아닌 해가 있습니다. 이를테면 $\Omega = (0, 1)$, $k = \pi$에서 $u = \cos\pi x$입니다. 증명에서는 경계 자취가 $0$이라는 결론을 얻을 수 없게 됩니다.
:::

:::counterexample[허수인 β 는 흡수가 아니다]
$\Omega = (-L, L)$이고 $u(x) = \cos kx$라 합니다. 두 끝에서 $\partial_\nu u = -k\sin kL$이므로, $\cos kL \ne 0$일 때 $\beta = i\tan kL$로 두면 $ik\beta u = -k\tan(kL)\cos kL = -k\sin kL = \partial_\nu u$입니다. 그러므로 $f = 0$, $g = 0$인데 $0$이 아닌 해가 있습니다. $\beta$가 크더라도 실수부가 $0$이면 (3)의 왼쪽이 $0$이어서 에너지가 빠져나가지 않습니다. 벽이 용수철처럼 에너지를 받았다가 그대로 돌려주는 경우입니다.
:::

## 확인 질문

:::check[(4)의 부등식만으로 해가 있다고 할 수 있는가?]
할 수 없습니다. 오른쪽에 $-\Lambda\lVert u \rVert^2$이 있으므로 형식이 강압적이라는 말이 아닙니다. $\beta = 0$일 때에도 같은 부등식이 성립하지만 그때는 공명이 있습니다. 부등식은 강압적인 형식에서 콤팩트한 만큼만 벗어났다는 뜻이고, 여기에 해가 하나뿐이라는 것을 더해야 해가 있다는 결론이 나옵니다.
:::

:::check[(1)의 상수 C 는 파수가 커질 때 어떻게 되는가?]
(1)의 증명은 그것을 알려 주지 않습니다. $C$는 역작용소의 노름에서 나왔고, 역작용소가 있다는 것만 알지 크기는 모릅니다. 파수마다 $C$가 유한하다는 것과 모든 파수에서 함께 쓸 수 있는 $C$가 있다는 것은 다른 말입니다. 크기를 알려면 영역의 모양을 쓰는 다른 계산이 필요합니다.
:::
