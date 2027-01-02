---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[거듭제곱과 로그가 드는 구간]
실수 $\alpha$에 대하여 $x \in (0, \infty)$에서 $p_\alpha(x) = x^{-\alpha}$라 하자.

1. $p_\alpha$를 $(0, 1)$로 제한한 함수가 $\mathcal{R}^2((0, 1))$의 원소인 $\alpha$를 모두 구하고, 그때 $\lVert p_\alpha \rVert_{(0,1)}^2$을 구하라.
2. $(1, \infty)$에서 같은 물음에 답하라. $p_\alpha \in \mathcal{R}^2((0, \infty))$인 $\alpha$가 있는가?
3. $x \in (0, \infty)$에서
   $$
   f(x) = \frac{1}{\sqrt{x}\,(1 + |\ln x|)}
   $$
   이라 하자. $f \in \mathcal{R}^2((0, \infty))$임을 보이고 $\lVert f \rVert_{(0, \infty)}$를 구하라.
:::

:::solution
세 함수는 모두 연속이므로 상자마다 적분가능하다([[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (ii)). 제곱은 $0$ 이상이므로, 그 적분이 실수인지는 이상적분이 수렴하는지와 같고 그때 두 값은 같다(같은 항목의 (9)의 (ii)).

**1.** $p_\alpha(x)^2 = x^{-2\alpha}$이다. $0 < a < 1$일 때
$$
\begin{aligned}
&\int_a^1 x^{-2\alpha}\,dx \\
&\ = \begin{cases}
\dfrac{1 - a^{1 - 2\alpha}}{1 - 2\alpha} & (\alpha \ne \tfrac12) \\[2mm]
-\ln a & (\alpha = \tfrac12)
\end{cases}
\end{aligned}
$$
이다. $a \to 0$일 때 이 값은 $\alpha < \frac12$이면 $\frac{1}{1 - 2\alpha}$로 수렴하고, $\alpha \ge \frac12$이면 유계가 아니다. 따라서 답은 $\alpha < \frac12$이고 $\lVert p_\alpha \rVert_{(0,1)}^2 = \frac{1}{1 - 2\alpha}$이다.

**2.** $b > 1$일 때 $\int_1^b x^{-2\alpha}\,dx$는 $\alpha \ne \frac12$이면 $\frac{1 - b^{1 - 2\alpha}}{2\alpha - 1}$이고 $\alpha = \frac12$이면 $\ln b$이다. $b \to \infty$일 때 $\alpha > \frac12$이면 $\frac{1}{2\alpha - 1}$로 수렴하고, $\alpha \le \frac12$이면 유계가 아니다. 따라서 답은 $\alpha > \frac12$이고 $\lVert p_\alpha \rVert_{(1, \infty)}^2 = \frac{1}{2\alpha - 1}$이다.

$p_\alpha \in \mathcal{R}^2((0, \infty))$이면 두 구간으로 제한한 함수도 제곱적분가능하다([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (6)의 (i)). 그러면 $\alpha < \frac12$이면서 $\alpha > \frac12$이어야 하므로 그런 $\alpha$는 없다.

**3.** $f(x)^2 = \dfrac{1}{x(1 + |\ln x|)^2}$이다. $x \ge 1$에서 $-\dfrac{1}{1 + \ln x}$의 도함수가 $f(x)^2$이므로 $b > 1$일 때
$$
\int_1^b f^2 = 1 - \frac{1}{1 + \ln b}
$$
이고, $b \to \infty$일 때 $1$로 수렴한다. $0 < x \le 1$에서는 $|\ln x| = -\ln x$이고 $\dfrac{1}{1 - \ln x}$의 도함수가 $f(x)^2$이므로 $0 < a < 1$일 때
$$
\int_a^1 f^2 = 1 - \frac{1}{1 - \ln a}
$$
이고, $a \to 0$일 때 $1$로 수렴한다. 따라서 $(0, \infty)$에서 $f^2$의 이상적분은 $2$로 수렴한다. 곧 $f \in \mathcal{R}^2((0, \infty))$이고 $\lVert f \rVert_{(0, \infty)} = \sqrt2$이다.
:::

:::exercise[삼각형마다 다른 상수로 어림하기]
$\Omega = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ 0 < x_2 < 1\}$이고
$$
\begin{aligned}
V_1 &= \{x \in \Omega : x_1 < x_2\}, \\
V_2 &= \{x \in \Omega : x_1 > x_2\}
\end{aligned}
$$
라 하자. $f(x) = x_1$이고 $u = J_\Omega f$라 하자. 실수 $a$, $b$에 대하여
$$
w_{a,b} = a\operatorname{ext}_\Omega(J_{V_1}1) + b\operatorname{ext}_\Omega(J_{V_2}1)
$$
로 둔다.

1. $\lVert u - w_{a,b} \rVert^2 = \int_{V_1} (x_1 - a)^2\,dx + \int_{V_2} (x_1 - b)^2\,dx$임을 보여라.
2. $\lVert u - w_{a,b} \rVert$가 가장 작은 $a$, $b$와 그때의 $\lVert u - w_{a,b} \rVert^2$을 구하라.
:::

:::solution
**1.** $V_1$과 $V_2$는 서로소인 열린집합이고 $\Omega - (V_1 \cup V_2)$는 대각선 $N = \{x \in \Omega : x_1 = x_2\}$이다. $N$은 양 끝을 포함한 대각선 $\{(s, s) : 0 \le s \le 1\}$에 포함된다. 이것은 두 그래프 $g_0(s) = h_0(s) = s$ 사이의 영역이므로 조르당 가측이고 부피가 $\int_0^1 0\,ds = 0$이다([[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)). 따라서 $N$은 부피가 $0$인 집합이고([[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3), [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (i)), $\Omega - N$이 열린집합이므로 $N$은 $\Omega$에서 뺄 수 있는 집합이다.

[[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (2)의 (ii)에 의해 $\operatorname{res}_{V_1}(\operatorname{ext}_\Omega(J_{V_1}1)) = J_{V_1}1$이다. 또 모든 $v \in \mathbf{L}^2(V_1)$에서, $\varphi \in C_c(V_2)$이면 $\langle \operatorname{res}_{V_2}(\operatorname{ext}_\Omega v), J_{V_2}\varphi \rangle = \langle \operatorname{ext}_\Omega v, J_\Omega\widetilde{\varphi} \rangle = \langle v, \operatorname{res}_{V_1}(J_\Omega\widetilde\varphi) \rangle = 0$이다. $\widetilde\varphi$는 $V_1$에서 $0$이기 때문이다. $J_{V_2}\varphi$ 전체는 조밀하므로 $\operatorname{res}_{V_2}(\operatorname{ext}_\Omega v) = 0$이다. $V_1$과 $V_2$를 바꾸어도 같다. 따라서
$$
\begin{aligned}
\operatorname{res}_{V_1}(u - w_{a,b}) &= J_{V_1}(x_1 - a), \\
\operatorname{res}_{V_2}(u - w_{a,b}) &= J_{V_2}(x_1 - b)
\end{aligned}
$$
이다. 같은 항목의 (3)에 의해 $\lVert u - w_{a,b} \rVert^2$은 두 제한의 노름의 제곱의 합이고, 이것이 보이려는 식이다.

**2.** $V_1$의 지시함수를 곱한 유계 함수를 $\Omega$에서 적분하면, [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)와 (3)에 의해
$$
\begin{aligned}
&\int_{V_1} (x_1 - a)^2\,dx \\
&\quad = \int_0^1 (s - a)^2(1 - s)\,ds \\
&\quad = \frac{1}{12} - \frac{a}{3} + \frac{a^2}{2} \\
&\quad = \frac12\Bigl(a - \frac13\Bigr)^2 + \frac{1}{36}
\end{aligned}
$$
이다. $x_1 = s$를 고정하면 $V_1$의 단면은 길이가 $1 - s$인 구간이기 때문이다. $V_2$의 단면은 길이가 $s$인 구간이므로
$$
\begin{aligned}
&\int_{V_2} (x_1 - b)^2\,dx \\
&\quad = \int_0^1 (s - b)^2s\,ds \\
&\quad = \frac14 - \frac{2b}{3} + \frac{b^2}{2} \\
&\quad = \frac12\Bigl(b - \frac23\Bigr)^2 + \frac{1}{36}
\end{aligned}
$$
이다. 따라서 가장 작은 것은 정확히 $a = \frac13$, $b = \frac23$일 때이고, 그 값은 $\frac{1}{36} + \frac{1}{36} = \frac{1}{18}$이다.
:::

:::exercise[곱하는 작용소의 고유벡터]
$\Omega \subseteq \mathbb{R}^n$이 유계 열린집합이고 $g : \Omega \to \mathbb{R}$가 유계인 연속함수라 하자. $Z = \{x \in \Omega : g(x) = 0\}$으로 쓴다.

1. $Z$가 $\Omega$에서 뺄 수 있는 집합이면, $\mathsf{M}_gu = 0$인 $u \in \mathbf{L}^2(\Omega)$는 $0$뿐임을 보여라.
2. $g(x) = \sin x_1$이라 하자. 어떤 실수 $c$에서도 $\mathsf{M}_gu = cu$이고 $u \ne 0$인 $u \in \mathbf{L}^2(\Omega)$가 없음을 보여라.
3. $\Omega$가 모든 $j$에서 $-1 < x_j < 1$인 점 전체의 집합이고 $g(x) = \max\{x_1, 0\}$일 때, $\mathsf{M}_gu = 0$인 $u \in \mathbf{L}^2(\Omega)$를 모두 구하라.
:::

:::solution
**1.** $\Omega_0 = \Omega - Z$는 열린집합이다. $p \in \Omega_0$이면 $g$의 연속성에 의해 $c > 0$과 $p$를 포함하는 열린집합 $V \subseteq \Omega_0$가 있어 $V$의 모든 점에서 $g(x)^2 \ge c$이다. $w = \operatorname{res}_Vu$라 하자. [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (4)의 (i)에 의해 $\mathsf{M}_{g|_V}w = \operatorname{res}_V(\mathsf{M}_gu) = 0$이고, 같은 항목의 (1)과 (3)에 의해
$$
\begin{aligned}
0 &= \langle \mathsf{M}_{g|_V}(\mathsf{M}_{g|_V}w), w \rangle \\
&= \langle \mathsf{M}_{(g|_V)^2}w, w \rangle \ge c\lVert w \rVert^2
\end{aligned}
$$
이므로 $\operatorname{res}_Vu = 0$이다. 이런 $V$들의 합집합은 $\Omega_0$이므로 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (4)와 (5)에 의해 $\operatorname{res}_{\Omega_0}u = 0$이다. $Z$가 뺄 수 있는 집합이므로 같은 항목의 (3)을 $q = 1$, $V_1 = \Omega_0$으로 쓰면 $u = \operatorname{ext}_\Omega(\operatorname{res}_{\Omega_0}u) = 0$이다.

**2.** $\mathsf{M}_gu = cu$이면 $\mathsf{M}_{g - c}u = 0$이다(유계 함수를 곱하는 작용소의 (1)). $g - c$의 영점의 집합은 $\sin x_1 = c$인 $\Omega$의 점 전체이다. $\Omega$가 유계이므로 $\Omega$의 점의 첫째 좌표는 어떤 유계 구간에 들고, 그 구간에서 $\sin t = c$인 $t$는 유한 개이다. 따라서 이 집합은 $\{x \in \Omega : x_1 = t\}$ 꼴의 집합 유한 개의 합집합이고(공집합일 수도 있다), [[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (i)에 의해 $\Omega$에서 뺄 수 있는 집합이다. $g - c$는 유계이고 연속이므로 1에 의해 $u = 0$이다.

**3.** $V = \{x \in \Omega : x_1 < 0\}$, $W = \{x \in \Omega : x_1 > 0\}$이라 하자. 답은 $\operatorname{ext}_\Omega w$($w \in \mathbf{L}^2(V)$) 꼴의 원소 전체이다.

$u = \operatorname{ext}_\Omega w$이면 $g$가 $V$에서 $0$이므로 유계 함수를 곱하는 작용소의 (4)의 (i)에 의해 $\mathsf{M}_gu = \operatorname{ext}_\Omega(\mathsf{M}_{g|_V}w) = 0$이다. 거꾸로 $\mathsf{M}_gu = 0$이라 하자. $\mathsf{M}_{g|_W}(\operatorname{res}_Wu) = \operatorname{res}_W(\mathsf{M}_gu) = 0$이고 $g|_W(x) = x_1$은 $W$에서 $0$이 되지 않으므로, $W$에서 1을 쓰면 $\operatorname{res}_Wu = 0$이다. $\{x \in \Omega : x_1 = 0\}$은 뺄 수 있는 집합이므로 제한과 영 연장의 (3)에 의해
$$
\begin{aligned}
u &= \operatorname{ext}_\Omega(\operatorname{res}_Vu) + \operatorname{ext}_\Omega(\operatorname{res}_Wu) \\
&= \operatorname{ext}_\Omega(\operatorname{res}_Vu)
\end{aligned}
$$
이다. $V$가 공집합이 아니므로 $0$이 아닌 이런 $u$가 있다. 1의 가정이 깨진 까닭은 $g$의 영점의 집합이 열린집합 $V$를 포함하기 때문이다.
:::

:::exercise[안과 밖을 뒤집는 변환]
$\Omega = (0, \infty)$이고 $T : \Omega \to \Omega$를 $T(x) = 1/x$로 정하자. $T$는 $1$번 연속미분가능한 미분동형이고 $T^{-1} = T$이다. $S_T$는 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (1)의 것이다.

1. $f \in \mathcal{R}^2(\Omega)$일 때 $S_T(J_\Omega f)$를 주는 함수를 구하고, $S_T \circ S_T$가 항등사상임을 보여라.
2. $f \in \mathcal{R}^2(\Omega)$이지만 $f \circ T \notin \mathcal{R}^2(\Omega)$인 $f$를 하나 들어라. 변수변환의 (2)와 어긋나지 않는 까닭은 무엇인가?
3. 모든 $u \in \mathbf{L}^2(\Omega)$에서 $\langle u, S_Tu \rangle \le \lVert u \rVert^2$이고, 등호는 정확히 $S_Tu = u$일 때 성립함을 보여라. $0$이 아니면서 $S_Tu = u$인 $u$의 예를 들어라.
4. $M = \{v \in \mathbf{L}^2(\Omega) : S_Tv = v\}$라 하고 $h$를 $(0, 1)$의 지시함수라 하자. $\lVert J_\Omega h - v \rVert$($v \in M$)의 최솟값을 구하라.
:::

:::solution
**1.** $T'(x) = -x^{-2}$이므로 $\sqrt{|\det DT(x)|} = x^{-1}$이다. 따라서 $S_T(J_\Omega f)$는 $x$에서의 값이 $x^{-1}f(x^{-1})$인 함수가 주는 원소이다. 이 함수를 $f_1$이라 하면 $x^{-1}f_1(x^{-1}) = x^{-1} \cdot x \cdot f(x) = f(x)$이므로 $S_T(S_T(J_\Omega f)) = J_\Omega f$이다. $S_T$는 연속이고 $J_\Omega f$ 꼴의 원소는 조밀하므로 $S_T \circ S_T$는 항등사상이다.

**2.** $f = h$, 곧 $(0, 1)$의 지시함수라 하자. $\int_\Omega h^2 = 1$이므로 $h \in \mathcal{R}^2(\Omega)$이다. $h \circ T$는 $(1, \infty)$의 지시함수이고, $b > 1$마다 $[1, b]$에서의 제곱의 적분이 $b - 1$이므로 제곱적분가능하지 않다. 변수변환의 (2)는 $|\det DT|$가 두 양수 사이에 있을 때의 진술이다. 여기서는 $|T'(x)| = x^{-2}$이 모든 양수를 값으로 가지므로 그 가정이 성립하지 않는다.

**3.** $S_T$는 내적을 보존하는 선형사상이므로 $\lVert S_Tu \rVert = \lVert u \rVert$이고
$$
\lVert u - S_Tu \rVert^2 = 2\lVert u \rVert^2 - 2\langle u, S_Tu \rangle
$$
이다. 왼쪽이 $0$ 이상이므로 부등식이 성립하고, 등호는 정확히 $u = S_Tu$일 때 성립한다.

예로 첫 문제의 $f(x) = \dfrac{1}{\sqrt x\,(1 + |\ln x|)}$을 들 수 있다. $|\ln(x^{-1})| = |\ln x|$이므로
$$
\frac1x f\Bigl(\frac1x\Bigr) = \frac{\sqrt x}{x(1 + |\ln x|)} = f(x)
$$
이고, $S_T(J_\Omega f) = J_\Omega f$이며 $\lVert J_\Omega f \rVert = \sqrt2$이다.

**4.** $u = J_\Omega h$라 하고 $w = \frac12(u + S_Tu)$로 두자. 1에 의해 $S_Tw = w$이므로 $w \in M$이다. $v \in M$이면
$$
\begin{aligned}
&\langle u - w, v \rangle \\
&\ = \tfrac12\langle u, v \rangle - \tfrac12\langle S_Tu, v \rangle \\
&\ = \tfrac12\langle u, v \rangle - \tfrac12\langle S_Tu, S_Tv \rangle \\
&\ = 0
\end{aligned}
$$
이다. $M$은 부분공간이므로 $w$는 $u$의 $M$으로의 직교사영이고, [[orthogonal-projection|직교사영]]의 (2)에 의해 최솟값은 $\lVert u - w \rVert = \frac12\lVert u - S_Tu \rVert$이다. $S_Tu$를 주는 함수는 $(1, \infty)$에서 $x^{-1}$이고 $(0, 1]$에서 $0$이므로 $\langle u, S_Tu \rangle = 0$이다. $\lVert u \rVert = 1$이므로 3의 식에 의해 $\lVert u - S_Tu \rVert^2 = 2$이고, 최솟값은 $\frac{\sqrt2}{2}$이다.
:::

:::exercise[매끄럽게 한 함수로 부호 읽기]
$\Omega \subseteq \mathbb{R}^n$이 열린집합이고 $u \in \mathbf{L}^2(\Omega)$라 하자. $u^{[\varepsilon]} : \Omega_{[\varepsilon]} \to \mathbb{R}$는 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 것이다.

1. $u \ge 0$인 것은 정확히 모든 $\varepsilon > 0$과 모든 $x \in \Omega_{[\varepsilon]}$에서 $u^{[\varepsilon]}(x) \ge 0$일 때임을 보여라.
2. $\Omega$가 유계이고 $M \ge 0$이 실수라 하자. $-J_\Omega M \le u \le J_\Omega M$인 것은 정확히 모든 $\varepsilon > 0$과 모든 $x \in \Omega_{[\varepsilon]}$에서 $|u^{[\varepsilon]}(x)| \le M$일 때임을 보여라. 여기서 $J_\Omega M$은 값이 $M$인 상수함수가 주는 원소이다.
3. 1에서 "모든 $\varepsilon > 0$"을 "어떤 $\varepsilon > 0$"으로 바꾸면 거짓임을 예로 보여라.
:::

:::solution
**1.** $u \ge 0$이라 하자. $x \in \Omega_{[\varepsilon]}$이면 $\varrho_\varepsilon(x - \cdot)$은 $0$ 이상이고 $C_c(\Omega)$의 원소이므로, [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (4)의 정의에 의해 $u^{[\varepsilon]}(x) = \langle u, J_\Omega(\varrho_\varepsilon(x - \cdot)) \rangle \ge 0$이다.

거꾸로 모든 $u^{[\varepsilon]}$이 $0$ 이상이라 하자. $0 \le \varphi$인 $\varphi \in C_c(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. 매끄럽게 하기의 (1)에 의해 충분히 작은 $\varepsilon$에서 $K \subseteq \Omega_{[\varepsilon]}$이고, 그때 같은 항목의 (6)에 의해
$$
\langle u, J_\Omega(\varphi^{[\varepsilon]}) \rangle = \int_{\Omega_{[\varepsilon]}} u^{[\varepsilon]}\varphi \ge 0
$$
이다. 같은 항목의 (4)의 (iii)에 의해 콤팩트 집합 $K' \subseteq \Omega$가 있어 충분히 작은 모든 $\varepsilon$에서 $\varphi^{[\varepsilon]}$은 $K'$ 밖에서 $0$이고, $\varepsilon \to 0$일 때 $\varphi$로 고르게 수렴한다. $K'$에 $K$를 더해 $K \subseteq K'$이라 해도 된다. $K'$을 포함하는 닫힌 상자를 $R$라 하면
$$
\begin{aligned}
&\lVert \varphi^{[\varepsilon]} - \varphi \rVert_\Omega^2 \\
&\quad \le \operatorname{vol}(R)\,\bigl(\max|\varphi^{[\varepsilon]} - \varphi|\bigr)^2
\end{aligned}
$$
이므로 $J_\Omega(\varphi^{[\varepsilon]})$은 $J_\Omega\varphi$로 수렴한다. 내적은 연속이므로 $\langle u, J_\Omega\varphi \rangle \ge 0$이다. 곧 $u \ge 0$이다.

**2.** $\Omega$가 유계이므로 상수함수는 $\mathcal{R}^2(\Omega)$의 원소이다. $v = J_\Omega M - u$라 하자. $x \in \Omega_{[\varepsilon]}$이면 $\varrho_\varepsilon(x - \cdot)$은 $C(x, \varepsilon) \subseteq \Omega$ 밖에서 $0$이고 적분이 $1$이므로
$$
\begin{aligned}
v^{[\varepsilon]}(x) &= \int_\Omega \varrho_\varepsilon(x - y)M\,dy - u^{[\varepsilon]}(x) \\
&= M - u^{[\varepsilon]}(x)
\end{aligned}
$$
이다. 1을 $v$에 쓰면 $u \le J_\Omega M$인 것은 정확히 모든 $u^{[\varepsilon]}(x) \le M$일 때이다. $-u$에 같은 결과를 쓰면 $-J_\Omega M \le u$인 것은 정확히 모든 $u^{[\varepsilon]}(x) \ge -M$일 때이다. 둘을 합치면 된다.

**3.** $\Omega = (-3, 3)$, $\varepsilon = 2$이고 $s \in (0, 1)$에 대하여 $u_s$를 $f_s = 1 - 2\chi_{(-s, s)}$가 주는 원소라 하자. $\Omega_{[2]} = (-1, 1)$이고 $x \in \Omega_{[2]}$에서
$$
\begin{aligned}
u_s^{[2]}(x) &= 1 - 2\int_{-s}^{s} \varrho_2(x - y)\,dy \\
&\ge 1 - 4s\max\varrho_2
\end{aligned}
$$
이므로, $s$를 $4s\max\varrho_2 \le 1$이 되게 작게 잡으면 $u_s^{[2]} \ge 0$이다. 그러나 $f_s$는 $0$에서 연속이고 $f_s(0) = -1$이므로 립시츠 함수와의 합성과 부호의 (4)의 (iii)에 의해 $u_s \ge 0$이 아니다. 넓은 평균은 좁은 곳의 음수를 가린다.
:::

:::exercise[0 이상인 원소 가운데 가장 가까운 것]
$\Omega \subseteq \mathbb{R}^n$이 열린집합이고 $u \in \mathbf{L}^2(\Omega)$라 하자.

1. $w \in \mathbf{L}^2(\Omega)$가 $w \ge 0$이면
   $$
   \begin{aligned}
   &\lVert u - w \rVert^2 \\
   &\quad \ge \lVert u^- \rVert^2 + \lVert u^+ - w \rVert^2
   \end{aligned}
   $$
   임을 보여라. 이로부터 $0$ 이상인 원소 가운데 $u$에 가장 가까운 것은 $u^+$ 하나뿐임을 이끌어 내라.
2. $v \in \mathbf{L}^2(\Omega)$라 하자. $w \ge v$인 원소 $w$ 가운데 $u$에 가장 가까운 것을 구하라.
3. $\Omega = (-1, 1)$이고 $f(x) = x^2 - \frac14$, $u = J_\Omega f$일 때, $0$ 이상인 원소와 $u$ 사이의 거리의 최솟값을 구하라.
:::

:::solution
[[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 번호로 적는다.

**1.** (3)에 의해 $u - w = (u^+ - w) - u^-$이고 $\langle u^+, u^- \rangle = 0$이므로
$$
\begin{aligned}
&\lVert u - w \rVert^2 \\
&\quad = \lVert u^+ - w \rVert^2 - 2\langle u^+ - w, u^- \rangle \\
&\qquad + \lVert u^- \rVert^2 \\
&\quad = \lVert u^+ - w \rVert^2 + 2\langle w, u^- \rangle + \lVert u^- \rVert^2
\end{aligned}
$$
이다. $w \ge 0$이고 (4)의 (iv)에 의해 $u^- \ge 0$이므로 (4)의 (ii)에 의해 $\langle w, u^- \rangle \ge 0$이다. 이것으로 부등식이 나온다.

$u^+ \ge 0$이고 $\lVert u - u^+ \rVert = \lVert u^- \rVert$이다. 부등식에 의해 $w \ge 0$이면 $\lVert u - w \rVert \ge \lVert u^- \rVert$이고, 등호가 성립하면 $\lVert u^+ - w \rVert = 0$, 곧 $w = u^+$이다.

**2.** $w \ge v$인 것은 정확히 $w - v \ge 0$일 때이고 $\lVert u - w \rVert = \lVert (u - v) - (w - v) \rVert$이다. 1을 $u - v$에 쓰면 가장 가까운 것은 $w - v = (u - v)^+$일 때, 곧
$$
w = v + (u - v)^+
$$
하나뿐이다.

**3.** 1에 의해 최솟값은 $\lVert u^- \rVert$이다. $u^-$를 주는 함수는 $|x| \le \frac12$에서 $\frac14 - x^2$이고 그 밖에서 $0$이므로
$$
\begin{aligned}
\lVert u^- \rVert^2 &= 2\int_0^{1/2} \Bigl(\frac14 - x^2\Bigr)^2\,dx \\
&= 2\Bigl(\frac{1}{32} - \frac{1}{48} + \frac{1}{160}\Bigr) = \frac{1}{30}
\end{aligned}
$$
이다. 거리의 최솟값은 $\dfrac{1}{\sqrt{30}}$이다.
:::

:::exercise[내적이 모두 수렴해도 절댓값은 따라가지 않는다]
$\Omega = (0, 1)$이고 자연수 $m$마다 $f_m(x) = \sin(2\pi mx)$, $u_m = J_\Omega f_m$이라 하자.

1. 모든 $v \in \mathbf{L}^2(\Omega)$에서 $m \to \infty$일 때 $\langle u_m, v \rangle \to 0$임을 보여라.
2. 모든 $m$에서 $\langle |u_m|, J_\Omega1 \rangle = \frac2\pi$임을 보여라.
3. $(u_m)$의 어떤 부분열도 $\mathbf{L}^2(\Omega)$에서 수렴하지 않음을 보여라.
4. $\mathbf{L}^2(\Omega)$의 원소의 열 $(w_m)$이 $\lVert w_m - w \rVert \to 0$을 만족하면 모든 $v$에서 $\langle |w_m|, v \rangle \to \langle |w|, v \rangle$임을 보여라. 1과 2에서 이 결론이 깨진 것은 어느 가정이 빠졌기 때문인가?
:::

:::solution
**1.** 먼저 $v = J_\Omega\varphi$, $\varphi \in C_c^1(\Omega)$라 하자. $\varphi$를 양 끝에서 $0$으로 두어 $[0, 1]$로 늘이면 연속미분가능하므로 부분적분에 의해
$$
\begin{aligned}
&\langle u_m, J_\Omega\varphi \rangle \\
&\ = \int_0^1 \sin(2\pi mx)\,\varphi(x)\,dx \\
&\ = \frac{1}{2\pi m}\int_0^1 \cos(2\pi mx)\,\varphi'(x)\,dx
\end{aligned}
$$
이고, 절댓값은 $\frac{1}{2\pi m}\max|\varphi'|$ 이하이므로 $0$으로 수렴한다.

$v$가 아무 원소이고 $\varepsilon > 0$이라 하자. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (5)에 의해 $\lVert v - J_\Omega\varphi \rVert < \varepsilon$인 $\varphi \in C_c^\infty(\Omega)$가 있다. $\lVert u_m \rVert^2 = \int_0^1 \sin^2(2\pi mx)\,dx = \frac12$이므로
$$
|\langle u_m, v \rangle| \le |\langle u_m, J_\Omega\varphi \rangle| + \varepsilon
$$
이고, 충분히 큰 $m$에서 오른쪽은 $2\varepsilon$보다 작다.

**2.** $|u_m|$을 주는 함수는 $|\sin(2\pi mx)|$이다. 이 함수의 주기는 $\frac{1}{2m}$이고 $[0, 1]$은 그런 구간 $2m$개로 나뉘므로
$$
\begin{aligned}
&\langle |u_m|, J_\Omega1 \rangle \\
&\ = 2m\int_0^{1/(2m)} \sin(2\pi mx)\,dx \\
&\ = 2m \cdot \frac{2}{2\pi m} = \frac2\pi
\end{aligned}
$$
이다.

**3.** 어떤 부분열이 $w$로 수렴한다고 하자. 내적의 연속성과 1에 의해 모든 $v$에서 $\langle w, v \rangle = 0$이므로 $w = 0$이다. 그러나 부분열의 모든 항의 노름이 $\frac{1}{\sqrt2}$이므로 $\lVert w \rVert = \frac{1}{\sqrt2}$이다. 이것은 모순이다.

**4.** $t$를 $|t|$로 보내는 함수의 립시츠 상수는 $1$이므로 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (1)의 (i)에 의해 $\lVert\,|w_m| - |w|\,\rVert \le \lVert w_m - w \rVert$이다. 따라서
$$
\begin{aligned}
&|\langle |w_m|, v \rangle - \langle |w|, v \rangle| \\
&\quad \le \lVert w_m - w \rVert\,\lVert v \rVert
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다. 1에서는 모든 $v$와의 내적이 $0$의 내적으로 수렴할 뿐 $\lVert u_m - 0 \rVert$는 $0$으로 수렴하지 않는다. 노름으로 수렴한다는 가정이 빠졌으므로 $\langle |u_m|, J_\Omega1 \rangle$은 $\langle |0|, J_\Omega1 \rangle = 0$으로 수렴하지 않아도 된다.
:::
