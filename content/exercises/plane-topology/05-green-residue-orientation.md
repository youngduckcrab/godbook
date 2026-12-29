---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[두 포물선 사이의 영역과 유수]
$-\tfrac{1}{2} \le x \le 2$에서 $f(x) = x^2 - 2$, $g(x) = x^2 + \tfrac{1}{2}$이라 하고
$$
\begin{aligned}
K = \{(x, y) : {}&{-\tfrac{1}{2}} \le x \le 2, \\
&f(x) \le y \le g(x)\}
\end{aligned}
$$
라 하자. $K$의 경계 곡선열을 $\mathbb{C}$로 옮긴 닫힌 경로열을 $\Gamma$라 하자. 곧 $\Gamma$의 상은 $K$의 네 변을 $\varpi$로 옮긴 것이다.

1. $\Gamma$의 상 $\mathcal{J}$가 단순 닫힌 곡선임을 보이고 $\operatorname{ins}(\mathcal{J})$를 식으로 적어라. 그 넓이는 얼마인가?
2. $\displaystyle\int_\Gamma \frac{dz}{z^4 - 1}$을 구하라.
:::

:::solution
**1.** $f$와 $g$는 연속미분가능하고 모든 $x$에서 $g(x) - f(x) = \tfrac{5}{2} > 0$이다. 따라서 $K$는 세로 단순 영역이고([[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]), [[green-theorem-inside-a-simple-closed-curve|단순 닫힌 곡선의 안쪽의 그린 정리와 넓이]]의 (8)의 (ii)에 의해 경계 곡선열의 상은 단순 닫힌 곡선이며 경계 곡선열은 그것을 반시계 방향으로 돈다. $\mathbb{C}$로 옮기면 $\Gamma$가 $\mathcal{J}$를 반시계 방향으로 돌고
$$
\begin{aligned}
&\operatorname{ins}(\mathcal{J}) \\
&\ = \{x + yi : -\tfrac{1}{2} < x < 2, \\
&\qquad\quad x^2 - 2 < y < x^2 + \tfrac{1}{2}\}
\end{aligned}
$$
이다. 넓이는 같은 항목의 (1)과 세로 단순 영역과 가로 단순 영역의 (2)에 의해 $\int_{-1/2}^{2} \tfrac{5}{2}\,dx = \tfrac{25}{4}$이다.

**2.** $z^4 = 1$인 복소수는 $1$, $i$, $-1$, $-i$이다.

- $1$에서는 $x = 1$, $y = 0$이고 $-1 < 0 < \tfrac{3}{2}$이므로 안쪽의 점이다.
- $-i$에서는 $x = 0$, $y = -1$이고 $-2 < -1 < \tfrac{1}{2}$이므로 안쪽의 점이다.
- $i$에서는 $x = 0$, $y = 1$이고 $\tfrac{1}{2} < 1$이다. $-1$에서는 $x = -1 < -\tfrac{1}{2}$이다. 두 점은 $K$를 옮긴 집합에 들지 않으므로 $\mathcal{J}$의 점도 안쪽의 점도 아니다.

$a^4 = 1$이면 $z^4 - 1$의 $a$에서의 미분계수는 $4a^3 \ne 0$이다. [[computing-residues|유수의 계산]]의 (4)에 의해 $1/(z^4 - 1)$의 $a$에서의 유수는 $1/(4a^3) = a/(4a^4) = a/4$이다. [[general-residue-theorem|감는 수로 쓴 유수 정리]]의 (3)의 (iii)을 $U = \mathbb{C}$, $T = \{1, i, -1, -i\}$로 쓰면
$$
\begin{aligned}
\int_\Gamma \frac{dz}{z^4 - 1} &= 2\pi i\Bigl(\frac{1}{4} + \frac{-i}{4}\Bigr) \\
&= \frac{\pi(1 + i)}{2}
\end{aligned}
$$
이다.
:::

:::exercise[구멍이 있는 영역의 넓이와 바깥 둘레]
$\gamma$와 $\delta$가 $\mathbb{R}^2$의 $1$번 연속미분가능한 단순 주기 정칙 곡선이고, 그 상을 각각 $\mathcal{J}$, $\mathcal{J}'$이라 할 때 $\mathcal{J}' \subseteq \operatorname{ins}(\mathcal{J})$라 하자. $E = \bigl(\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}\bigr) - \operatorname{ins}(\mathcal{J}')$이라 하고, $\gamma$의 한 주기의 길이를 $\ell$이라 하자.

1. $\operatorname{vol}(E) = \operatorname{vol}(\operatorname{ins}(\mathcal{J})) - \operatorname{vol}(\operatorname{ins}(\mathcal{J}'))$임을 보여라.
2. $4\pi \operatorname{vol}(E) < \ell^2$임을 보여라. 등호는 왜 없는가?
3. $c < 1$이면, 위와 같은 $\gamma$, $\delta$ 가운데 $4\pi \operatorname{vol}(E) > c\,\ell^2$인 것이 있음을 보여라.
:::

:::solution
**1.** [[green-theorem-inside-a-simple-closed-curve|단순 닫힌 곡선의 안쪽의 그린 정리와 넓이]]의 (4)에 의해 $\gamma$의 한 주기로 된 곡선열은 $\mathcal{J}$를 한 바퀴 돌고, 그것이나 그것을 뒤집은 것이 $\mathcal{J}$를 반시계 방향으로 돈다. 이것을 $\Gamma$라 하고, $\mathcal{J}'$에 대해서도 같은 방법으로 $\Gamma'$을 잡는다. 같은 항목의 (6)에 의해 $E$는 조르당 가측이고, (6)을 $U = \mathbb{R}^2$, $P = 0$, $Q(x, y) = x$로 쓰면
$$
\int_\Gamma x\,dy - \int_{\Gamma'} x\,dy = \int_E 1
$$
이다. 왼쪽은 (3)에 의해 $\operatorname{vol}(\operatorname{ins}(\mathcal{J})) - \operatorname{vol}(\operatorname{ins}(\mathcal{J}'))$이고, 오른쪽은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 $\operatorname{vol}(E)$이다.

**2.** 안쪽의 그린 정리와 넓이의 (1)에 의해 $\operatorname{vol}(\operatorname{ins}(\mathcal{J}')) > 0$이므로 1에서 $\operatorname{vol}(E) < \operatorname{vol}(\operatorname{ins}(\mathcal{J}))$이다. [[isoperimetric-inequality-for-regions|둘러싼 넓이로 쓴 등주 부등식]]의 (1)에 의해
$$
4\pi \operatorname{vol}(E) < 4\pi \operatorname{vol}(\operatorname{ins}(\mathcal{J})) \le \ell^2
$$
이다. 첫째 부등호가 언제나 순부등호이므로, $\mathcal{J}$가 원이어서 둘째가 등식이 될 때에도 등호는 성립하지 않는다.

**3.** $0 < r < 1$인 실수 $r$에 대하여 $\gamma$와 $\delta$를 중심이 원점이고 반지름이 $1$, $r$인 [[circle-curve|원 곡선]]의 연장이라 하자. $\mathcal{J}'$은 $\operatorname{ins}(\mathcal{J}) = B(0, 1)$의 부분집합이다. $\ell = 2\pi$이고, 등주 부등식의 (2)에 의해 두 원의 안쪽의 넓이는 $\pi$와 $\pi r^2$이므로 1에서
$$
\begin{aligned}
4\pi \operatorname{vol}(E) &= 4\pi^2(1 - r^2) \\
&= (1 - r^2)\,\ell^2
\end{aligned}
$$
이다. $r^2 < 1 - c$인 $r \in (0, 1)$을 잡으면 $1 - r^2 > c$이다.
:::

:::exercise[켤레복소수의 경로 적분이 재는 넓이]
$\mathcal{J}$는 $\mathbb{C}$의 단순 닫힌 곡선이고 $\Gamma$는 $\mathcal{J}$를 반시계 방향으로 도는 닫힌 경로열이라 하자. $\varpi^{-1}$로 옮긴 $\operatorname{ins}(\mathcal{J})$의 넓이를 $A$라 하자.

1. $\displaystyle\int_\Gamma \overline{z}\,dz = 2iA$임을 보여라.
2. $G$가 $\mathcal{J} \cup \operatorname{ins}(\mathcal{J}) \subseteq G$인 열린집합이고 $f : G \to \mathbb{C}$가 정칙함수이며, $\mathcal{J}$의 모든 점 $z$에서 $|f(z) - \overline{z}| \le \varepsilon$이라 하자. $2A \le \varepsilon\,\ell(\Gamma)$임을 보여라.
3. $G$가 $C(0, 1)$을 포함하는 열린집합이고 $f : G \to \mathbb{C}$가 정칙함수이면, $|f(z) - \overline{z}| \ge 1$이고 $|z| = 1$인 $z$가 있음을 보여라.
:::

:::solution
**1.** $\Gamma = (\gamma_1, \dots, \gamma_k)$이고 $\gamma_j$의 정의역이 $[a_j, b_j]$라 하자. $\gamma_j$의 실수부와 허수부를 $u$, $v$라 하면
$$
\begin{aligned}
&\overline{\gamma_j}\,\gamma_j' = (u - iv)(u' + iv') \\
&\quad = (uu' + vv') + i(uv' - vu')
\end{aligned}
$$
이다. $uu' + vv'$은 $\tfrac{1}{2}|\gamma_j|^2$의 도함수이므로 실수부의 적분은 $\tfrac{1}{2}\bigl(|\gamma_j(b_j)|^2 - |\gamma_j(a_j)|^2\bigr)$이다. $\gamma_j$의 끝점은 $\gamma_{j+1}$의 시작점이고 $\gamma_k$의 끝점은 $\gamma_1$의 시작점이므로 $j$에 대하여 더하면 $0$이다.

허수부의 적분을 모두 더한 것은, $\Gamma$를 $\varpi^{-1}$로 옮긴 닫힌 곡선열 $\Gamma_0$을 따른 $\int_{\Gamma_0} -y\,dx + x\,dy$이다. $\Gamma_0$은 $\varpi^{-1}(\mathcal{J})$를 반시계 방향으로 돌므로 [[green-theorem-inside-a-simple-closed-curve|단순 닫힌 곡선의 안쪽의 그린 정리와 넓이]]의 (3)에 의해 이 값은 $2A$이다.

**2.** [[general-residue-theorem|감는 수로 쓴 유수 정리]]의 (3)의 (iii)을 $T = \emptyset$으로 쓰면 $\int_\Gamma f = 0$이다. 1과 [[length-of-path-and-ml-inequality|경로의 길이와 적분의 어림]]의 (2)의 (i)에 의해
$$
\begin{aligned}
2A &= \Bigl|\int_\Gamma \overline{z}\,dz - \int_\Gamma f\Bigr| \\
&= \Bigl|\int_\Gamma \bigl(\overline{z} - f(z)\bigr)\,dz\Bigr| \\
&\le \varepsilon\,\ell(\Gamma)
\end{aligned}
$$
이다.

**3.** 원 경로 $\gamma_{0,1}$은 $\mathbb{T}$를 반시계 방향으로 돌고, $A = \pi$, $\ell(\gamma_{0,1}) = 2\pi$이다. $\mathbb{T}$가 콤팩트이므로 $\mathbb{T}$에서 $|f(z) - \overline{z}|$의 최댓값 $\varepsilon$이 있고([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]), 2에 의해 $2\pi \le 2\pi\varepsilon$, 곧 $\varepsilon \ge 1$이다. 최댓값을 갖는 $z$가 찾는 점이다.

($f = 0$이면 $\mathbb{T}$의 모든 점에서 $|f(z) - \overline{z}| = 1$이므로 $1$보다 큰 수로 바꿀 수는 없다. $G$가 원판을 포함한다는 가정도 필요하다. $G = \mathbb{C} - \{0\}$이고 $f(z) = 1/z$이면 $\mathbb{T}$에서 $f(z) = \overline{z}$이다.)
:::

:::exercise[오른쪽 반평면에서 지수함수가 든 방정식 풀기]
방정식 $\exp(-z) = 2 - z$를 생각한다.

1. $R > 3$일 때, 네 꼭짓점이 $-iR$, $R - iR$, $R + iR$, $iR$인 직사각형의 안쪽에 있는 해는 정확히 하나임을 보여라.
2. $\operatorname{Re} z \ge 0$인 해는 정확히 하나이고, 그것은 $0$과 $2$ 사이의 실수임을 보여라.
3. $\operatorname{Re} z < 0$인 해도 있음을 보여라.
:::

:::solution
$f(z) = 2 - z$, $g(z) = -\exp(-z)$로 두면 해는 $f + g$의 영점이다. $|g(z)| = \exp(-\operatorname{Re} z)$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)) $\operatorname{Re} z \ge 0$이면 $|g(z)| \le 1$이다.

**1.** 네 변의 합집합 $\mathcal{J}$는 단순 닫힌 곡선이고 안쪽은 $0 < \operatorname{Re} z < R$, $|\operatorname{Im} z| < R$인 점 전체이다([[jordan-curve-examples|단순 닫힌 곡선의 안쪽과 바깥쪽의 예]]의 (2)의 (ii)). $\mathcal{J}$ 위에서 $|f|$를 어림한다.

- 왼쪽 변에서 $|2 - z| \ge \operatorname{Re}(2 - z) = 2$이다.
- 오른쪽 변에서 $|2 - z| \ge R - 2 > 1$이다.
- 위와 아래 변에서 $|2 - z| \ge |\operatorname{Im} z| = R > 3$이다.

따라서 $\mathcal{J}$의 모든 점에서 $|g(z)| \le 1 < |f(z)|$이다. [[argument-principle-for-simple-closed-curves|단순 닫힌 곡선의 편각 원리와 루셰 정리]]의 (3)에 의해 $N(f + g; \mathcal{J}) = N(f; \mathcal{J})$이다. $f$의 영점은 $2$ 하나이고 $f'(2) = -1 \ne 0$이므로 중복도는 $1$이며([[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)), $0 < 2 < R$이므로 $2$는 안쪽에 있다. 곧 $N(f + g; \mathcal{J}) = 1$이다. 중복도가 모두 $1$ 이상이므로 안쪽의 해는 정확히 하나이다.

**2.** $\operatorname{Re} z = 0$이면 $|f(z)| \ge 2 > 1 = |g(z)|$이므로 해가 아니다. $\operatorname{Re} z > 0$인 해가 둘 이상 있으면 $R > 3$을 그 가운데 둘의 절댓값보다 크게 잡을 때 둘 다 1의 직사각형의 안쪽에 있어 1에 어긋난다. 따라서 많아야 하나이다.

실수 $x$에서 $h(x) = 2 - x - \exp(-x)$로 두면 $h$는 연속이고 $h(0) = 1 > 0$, $h(2) = -\exp(-2) < 0$이다. [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $h(c) = 0$인 $c \in (0, 2)$가 있다. 이것이 하나뿐인 해이다($c = 1.841\ldots$).

**3.** $\exp(2) > 4$이므로 $h(-2) = 4 - \exp(2) < 0 < h(0)$이고, 다시 사잇값 정리에 의해 $(-2, 0)$에 해가 있다. 오른쪽 반평면이라는 조건은 $|g| \le 1$을 얻는 데 쓰였고, 이것을 빼면 해가 하나라는 결론은 거짓이다.
:::

:::exercise[정칙함수가 보낸 원의 안쪽과 넓이]
$f(z) = z + \tfrac{1}{4}z^4$이라 하고 $\mathbb{T}$를 단위원이라 하자.

1. $f$는 $C(0, 1)$에서 단사임을 보여라.
2. $\mathcal{J}' = f(\mathbb{T})$가 단순 닫힌 곡선이고 $\operatorname{ins}(\mathcal{J}') = f(B(0, 1))$임을 보여라.
3. $\operatorname{ins}(\mathcal{J}')$의 넓이를 구하라.
4. $t$에서의 값이 $f(\exp(it))$인 곡선은 정칙 곡선이 아님을 보여라. 3의 계산에 이것이 문제가 되지 않는 까닭은 무엇인가?
:::

:::solution
**1.** $z, w \in C(0, 1)$이고 $f(z) = f(w)$, $z \ne w$라 하자.
$$
\begin{aligned}
&f(z) - f(w) = (z - w) \\
&\quad \cdot \bigl(1 + \tfrac{1}{4}(z^3 + z^2w + zw^2 + w^3)\bigr)
\end{aligned}
$$
이므로 $z^3 + z^2w + zw^2 + w^3 = -4$이다. 네 항은 모두 절댓값이 $1$ 이하이므로 실수부가 $-1$ 이상이고, 실수부의 합이 $-4$이므로 네 항의 실수부는 모두 $-1$이다. 절댓값이 $1$ 이하이고 실수부가 $-1$인 복소수는 $-1$뿐이므로 네 항은 모두 $-1$이다. $z^3 = z^2w = -1$에서 $z \ne 0$이고 $z = w$이다. 이것은 $z \ne w$에 어긋난다.

**2.** $f$는 $\mathbb{C}$에서 정칙이고 1에 의해 $\mathbb{T}$에서 단사이다. $\operatorname{ins}(\mathbb{T}) = B(0, 1)$이므로([[jordan-curve-examples|단순 닫힌 곡선의 안쪽과 바깥쪽의 예]]의 (2)의 (i)) [[argument-principle-for-simple-closed-curves|단순 닫힌 곡선의 편각 원리와 루셰 정리]]의 (4)의 (i)과 (ii)가 두 결론을 준다.

**3.** $\gamma(t) = \varpi^{-1}\bigl(f(\exp(it))\bigr)$로 두면
$$
\begin{aligned}
\gamma_1(t) &= \cos t + \tfrac{1}{4}\cos 4t, \\
\gamma_2(t) &= \sin t + \tfrac{1}{4}\sin 4t
\end{aligned}
$$
이다. $\gamma$는 $1$번 연속미분가능하고, 1에 의해 단순 $2\pi$-주기 곡선이며 $\gamma(\mathbb{R}) = \varpi^{-1}(\mathcal{J}')$이다. $\cos t \cos 4t + \sin t \sin 4t = \cos 3t$를 쓰면
$$
\begin{aligned}
&\gamma_1\gamma_2' - \gamma_2\gamma_1' \\
&\ = \bigl(\cos t + \tfrac{1}{4}\cos 4t\bigr)(\cos t + \cos 4t) \\
&\quad + \bigl(\sin t + \tfrac{1}{4}\sin 4t\bigr)(\sin t + \sin 4t) \\
&\ = \tfrac{5}{4}(1 + \cos 3t)
\end{aligned}
$$
이고, 따라서 [[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]는
$$
\begin{aligned}
A_{2\pi}(\gamma) &= \frac{1}{2}\int_0^{2\pi} \tfrac{5}{4}(1 + \cos 3t)\,dt \\
&= \frac{5\pi}{4}
\end{aligned}
$$
이다. [[green-theorem-inside-a-simple-closed-curve|단순 닫힌 곡선의 안쪽의 그린 정리와 넓이]]의 (4)에 의해 넓이는 $\tfrac{5\pi}{4}$이다.

**4.** $\gamma_1'(t) = -\sin t - \sin 4t$, $\gamma_2'(t) = \cos t + \cos 4t$이고
$$
\lVert \gamma'(t) \rVert^2 = 2 + 2\cos 3t
$$
이므로 $t = \tfrac{\pi}{3}$, $\pi$, $\tfrac{5\pi}{3}$에서 $\gamma'(t) = 0$이다. 3에서 쓴 (4)는 단순 주기 곡선이 $1$번 연속미분가능하다는 것만 가정하고 정칙 곡선일 것을 요구하지 않는다.

($f'(z) = 1 + z^3$은 $\mathbb{T}$의 세 점에서 $0$이다. 편각 원리와 루셰 정리의 (4)의 (iii)이 $f'(z) \ne 0$이라고 말하는 것은 안쪽의 점뿐이다.)
:::

:::exercise[원점에서 가장 먼 점에서 도는 방향 읽기]
$\gamma : \mathbb{R} \to \mathbb{R}^2$가 연속미분가능한 단순 $L$-주기 정칙 곡선이고 $m$이 그 회전 지수라 하자. $\lVert \gamma \rVert$가 $t_0$에서 최댓값 $R$를 갖는다고 하자.

1. $R > 0$이고 $\langle \gamma(t_0), \gamma'(t_0) \rangle = 0$임을 보여라.
2. $\mathbf{t}_\gamma(t_0) = \dfrac{m}{R}\,J\gamma(t_0)$임을 보여라.
3. $\gamma(t) = (3\sin t, \cos t)$는 단순 $2\pi$-주기 정칙 곡선이다. 2를 써서 회전 지수를 구하고, 안쪽의 넓이와 $A_{2\pi}(\gamma)$를 구하라.
:::

:::solution
**1.** $R = 0$이면 $\gamma$는 상수이고 정칙 곡선이 아니다. $t$에서의 값이 $\lVert \gamma(t) \rVert^2 = \gamma_1(t)^2 + \gamma_2(t)^2$인 함수는 미분가능하고 $t_0$에서 최댓값을 가지므로, [[interior-extremum|극값에서 미분계수는 0 이다]]의 (1)과 (3)에 의해 $2\langle \gamma(t_0), \gamma'(t_0) \rangle = 0$이다.

**2.** $u = \gamma(t_0)/R$와 $\tau = \mathbf{t}_\gamma(t_0)$은 단위벡터이고 1에 의해 $\langle u, \tau \rangle = 0$이다. [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (6)의 (iv)에 의해 $\tau = \varepsilon Ju$인 $\varepsilon \in \{1, -1\}$이 있다. $J(Ju) = -u$이므로 $J\tau = -\varepsilon u$이다. $\mathcal{J} = \gamma(\mathbb{R})$라 하면 [[rotation-index-and-inside|회전 지수와 안쪽]]의 (2)에 의해 충분히 작은 모든 $s > 0$에서
$$
\gamma(t_0) + ms\,J\tau = (R - m\varepsilon s)u
$$
가 $\operatorname{ins}(\mathcal{J})$의 점이다. $m\varepsilon = -1$이라 하면 $(R + s)u$가 안쪽의 점이다. 그런데 $\mathcal{J} \subseteq C(0, R)$이므로 [[jordan-curve-theorem|조르당 곡선 정리]]의 (6)과 (7)에 의해 $\operatorname{ins}(\mathcal{J}) \subseteq C(0, R)$이고, $\lVert (R + s)u \rVert = R + s > R$이므로 어긋난다. 따라서 $m\varepsilon = 1$, 곧 $\varepsilon = m$이고 $\tau = mJu$이다.

**3.** $\lVert \gamma(t) \rVert^2 = 9\sin^2 t + \cos^2 t = 1 + 8\sin^2 t$는 $t_0 = \tfrac{\pi}{2}$에서 최댓값 $9$를 갖고 $R = 3$이다. $\gamma(t_0) = (3, 0)$, $\gamma'(t) = (3\cos t, -\sin t)$이므로 $\mathbf{t}_\gamma(t_0) = (0, -1)$이고, $\tfrac{1}{3}J(3, 0) = (0, 1)$이다. 2에 의해 $m = -1$이다. 또
$$
\begin{aligned}
A_{2\pi}(\gamma) &= \frac{1}{2}\int_0^{2\pi} (-3\sin^2 t \\
&\qquad\quad - 3\cos^2 t)\,dt = -3\pi
\end{aligned}
$$
이다. 회전 지수와 안쪽의 (3)에 의해 안쪽의 넓이는 $mA_{2\pi}(\gamma) = 3\pi$이고, 부호도 $m = -1$과 맞는다.
:::

:::exercise[구멍이 여러 개인 회전이 없는 벡터장]
$n$은 자연수, $p_1, \dots, p_n$은 $\mathbb{R}^2$의 서로 다른 점이고 $U = \mathbb{R}^2 - \{p_1, \dots, p_n\}$이라 하자. $P, Q : U \to \mathbb{R}$가 연속미분가능하고 $U$의 모든 점에서 $\partial_1 Q = \partial_2 P$라 하자. $1 \le j \le n$마다 $C(p_j, r_j)$가 다른 $p_k$를 품지 않는 양수 $r_j$를 하나씩 정하고
$$
\kappa_j = \int_{c_{p_j, r_j}} P\,dx + Q\,dy
$$
로 둔다. $\mathcal{J}$는 $U$에 포함되는 단순 닫힌 곡선이고 $\Gamma$는 $\mathcal{J}$를 반시계 방향으로 도는 닫힌 곡선열이라 하자.

1. $\mathcal{J}$의 안쪽에 있는 $p_j$ 전부에 대하여 $\kappa_j$를 더한 값이 $\int_\Gamma P\,dx + Q\,dy$임을 보여라.
2. $\kappa_j$는 $r_j$를 어떻게 정해도 같음을 보여라.
3. $F$를 [[vortex-vector-field|회오리 벡터장]]이라 하고 $q = (2, 0)$이라 하자. 원점과 $q$를 뺀 평면에서 $x$에서의 값이 $2F(x) - 3F(x - q)$인 벡터장의, 두 상자
   $$
   \begin{gathered}
   \{(x, y) : |x| \le 1,\ |y| \le 1\}, \\
   \{(x, y) : -1 \le x \le 3,\ |y| \le 1\}
   \end{gathered}
   $$
   의 둘레를 반시계 방향으로 도는 닫힌 곡선열을 따른 선적분을 구하라.
:::

:::solution
**1.** 안쪽에 있는 점을 (번호를 다시 매겨) $p_1, \dots, p_l$이라 하자($l = 0$일 수 있다). $\boldsymbol{\Gamma}$를 $\Gamma$와, $1 \le j \le l$에서 원 곡선 $c_{p_j, r_j}$를 뒤집은 것으로 이루어진 닫힌 곡선열의 유한 열이라 하자. 그 상은 $U$의 부분집합이다. [[green-theorem-with-winding-numbers|감는 수로 쓴 그린 정리]]의 두 가정을 확인한다. $w$는 그 항목의 감는 수의 함수이다.

[[general-residue-theorem|감는 수로 쓴 유수 정리]]의 (3)의 (i)과 [[green-theorem-inside-a-simple-closed-curve|단순 닫힌 곡선의 안쪽의 그린 정리와 넓이]]의 (8)의 (i)에 의해, $\Gamma$의 감는 수는 $\mathcal{J}$의 안쪽에서 $1$, 바깥쪽에서 $0$이고, 뒤집은 원의 감는 수는 그 원의 안쪽에서 $-1$, 바깥쪽에서 $0$이다.

- 모든 점에서 $|w| \le 1 + l$이므로 $w$는 유계이다.
- $\mathbb{R}^2 - U$의 점은 $p_1, \dots, p_n$이다. $j \le l$이면 $p_j$는 $\mathcal{J}$의 안쪽과 제 원의 안쪽에 있고, $k \ne j$인 $C(p_k, r_k)$에는 들지 않으므로 $w(p_j) = 1 - 1 = 0$이다. $j > l$이면 $p_j$는 $\mathcal{J}$의 바깥쪽에 있고 $C(p_1, r_1), \dots, C(p_l, r_l)$의 어디에도 들지 않으므로 $w(p_j) = 0$이다.

$\partial_1 Q - \partial_2 P = 0$이므로 감는 수로 쓴 그린 정리의 (2)의 오른쪽은 $0$이다. 왼쪽은 [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해
$$
\int_\Gamma P\,dx + Q\,dy - \sum_{j=1}^{l} \kappa_j
$$
이므로 결론을 얻는다. $l = 0$이면 적분은 $0$이다.

**2.** $r > 0$이고 $C(p_j, r)$가 다른 $p_k$를 품지 않는다고 하자. 중심이 $p_j$이고 반지름이 $r$인 원을 $\mathcal{J}$로, $c_{p_j, r}$를 $\Gamma$로 두면 안쪽에 있는 점은 $p_j$뿐이므로 1에 의해 $\int_{c_{p_j,r}} P\,dx + Q\,dy = \kappa_j$이다.

**3.** 회오리 벡터장의 (2)에 의해 $F$와, 이것을 평행이동한 $F(x - q)$는 가정을 만족하고, 상수배와 합도 그렇다. $p_1 = 0$, $p_2 = q$, $r_1 = r_2 = 1$로 둔다. [[vortex-field-on-circles|원을 도는 회오리 벡터장]]의 (5)에 의해 $F$의 적분은 $c_{0,1}$에서 $2\pi$, 원점이 닫힌 원판 $C(q, 1)$의 밖에 있는 $c_{q,1}$에서 $0$이다. $F(x - q)$를 $c_{p,1}$을 따라 적분한 값은 $F$를 $c_{p - q, 1}$을 따라 적분한 값과 같으므로 $c_{q,1}$에서 $2\pi$, $c_{0,1}$에서 $0$이다. 따라서
$$
\begin{aligned}
\kappa_1 &= 2 \cdot 2\pi - 3 \cdot 0 = 4\pi, \\
\kappa_2 &= 2 \cdot 0 - 3 \cdot 2\pi = -6\pi
\end{aligned}
$$
이다. 첫째 상자의 안쪽에는 원점만, 둘째 상자의 안쪽에는 원점과 $q$가 모두 있다([[jordan-curve-examples|단순 닫힌 곡선의 안쪽과 바깥쪽의 예]]의 (2)의 (ii)). 1에 의해 두 적분은 $4\pi$와 $4\pi - 6\pi = -2\pi$이다.
:::
