---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[로그로 커지는 함수]
$x \in \mathbb{R}^n$에서 $u(x) = \ln(1 + \lVert x \rVert^2)$이라 하자.

1. $u$가 $\mathbb{R}^n$에서 버금조화인 $n$을 모두 구하라.
2. $n \ge 2$일 때, 공집합이 아닌 유계 열린집합 $\Omega$의 어떤 점에서도 $u$가 $\overline{\Omega}$에서의 최댓값을 가지지 않음을 보여라. $n = 1$이면 1의 답과 상관없이 이것이 성립하는가?
:::

:::solution
**1.** $u$는 매끄럽다. $\partial_iu = \frac{2x_i}{1 + \lVert x \rVert^2}$이므로 $\rho = \lVert x \rVert$로 쓰면
$$
\begin{aligned}
\operatorname{lap}u &= \frac{2n}{1 + \rho^2} - \frac{4\rho^2}{(1 + \rho^2)^2} \\
&= \frac{2n + 2(n - 2)\rho^2}{(1 + \rho^2)^2}
\end{aligned}
$$
이다. $n \ge 2$이면 어디서나 양수이므로 [[subharmonic-function|버금조화함수]]의 (5)에 의해 버금조화이다. $n = 1$이면 $\frac{2 - 2\rho^2}{(1 + \rho^2)^2}$이 $\rho > 1$에서 음수이므로 같은 (5)에 의해 버금조화가 아니다. 답은 $n \ge 2$ 전체이다.

$\ln(1 + t)$는 오목하므로 "버금조화함수에 단조증가인 볼록함수를 합성한다"는 버금조화함수의 (3)의 (iv)로는 이 결론을 얻을 수 없다. 라플라시안을 직접 계산해야 한다.

**2.** $n \ge 2$라 하고, $p \in \Omega$에서 $\overline{\Omega}$에서의 최댓값을 가진다고 하자. $C(p, r) \subseteq \Omega$인 $r > 0$을 잡는다. $u$를 연결 열린집합 $B(p, r)$로 제한한 것은 버금조화이고 $p$에서 가장 크므로, 버금조화함수의 (1)의 (iv)에 의해 $B(p, r)$에서 상수이다. 그러면 거기서 $\operatorname{lap}u = 0$인데 1에서 $\operatorname{lap}u > 0$이었으므로 모순이다.

$n = 1$에서도 성립한다. $u$의 도함수 $\frac{2x}{1 + x^2}$은 $0$에서만 $0$이고 $0$은 $u$의 최솟값을 주는 점이므로, 열린집합의 점에서 극댓값을 가질 수 없다. 버금조화라는 것은 이 결론의 충분조건이지 필요조건이 아니다.
:::

:::exercise[고리에서 점 하나를 더 뺀 영역]
평면에서 $1 < \lVert p \rVert < 2$인 점 $p$를 잡고 $\Omega = B(0, 2) - (C(0, 1) \cup \{p\})$라 하자. $g : \partial\Omega \to \mathbb{R}$는 $\lVert x \rVert = 1$에서 $1$, $\lVert x \rVert = 2$에서 $0$, $p$에서 실수 $\gamma$이다.

1. $\Omega$에서 $\operatorname{Per}g(x) = \dfrac{\ln(2/\lVert x \rVert)}{\ln 2}$임을 보여라.
2. 경계값이 $g$인 고전적 해가 있는 $\gamma$를 모두 구하라.
:::

:::solution
**1.** $H(x) = \frac{\ln(2/\lVert x \rVert)}{\ln 2}$는 $\mathbb{R}^2 - \{0\}$에서 조화이고 $\lVert x \rVert = 1$에서 $1$, $\lVert x \rVert = 2$에서 $0$이다. $x \in \Omega$이면 $\lVert x - p \rVert < 4$이므로
$$
E(x) = \ln\frac{4}{\lVert x - p \rVert}
$$
는 $\Omega$에서 조화이고 양수이며 $x \to p$일 때 $\infty$로 간다.

$\varepsilon > 0$이라 하고 $v = H - \varepsilon E$, $s = H + \varepsilon E$로 둔다. 둘 다 $\Omega$에서 조화이므로 [[subharmonic-function|버금조화함수]]의 (4)에 의해 버금조화이면서 초조화이다. 두 원에 다가가면 $v \le H$이고 $H \to g$이며, $p$에 다가가면 $v \to -\infty$이다. 따라서 $\gamma$가 무엇이든 $v \in \mathcal{S}_g$이다. 같은 까닭으로 두 원에서는 $-s \le -H$이고 $p$에서는 $-s \to -\infty$이므로 $-s \in \mathcal{S}_{-g}$이다. [[perron-method|페론의 방법]]의 (5)에 의해 $\Omega$에서
$$
H - \varepsilon E \le \operatorname{Per}g \le H + \varepsilon E
$$
이다. $x$를 고정하고 $\varepsilon \to 0$으로 보내면 $\operatorname{Per}g(x) = H(x)$이다.

**2.** 페론의 방법의 (2)에 의해 고전적 해가 있는 것은 정확히 모든 경계점에서 $\operatorname{Per}g = H$가 $g$의 값으로 가는 것이다. 두 원에서는 늘 그렇고, $p$에서는 $H(x) \to H(p)$이므로
$$
\gamma = \frac{\ln(2/\lVert p \rVert)}{\ln 2}
$$
일 때만 그렇다. $p$에 준 값은 다른 경계값이 이미 정한 값과 같을 때만 맞출 수 있다.
:::

:::exercise[두 도체를 함께 놓기]
$n \ge 3$이고 $K_1$, $K_2$는 $\mathbb{R}^n$의 공집합이 아닌 콤팩트 집합이며, $i = 1, 2$에서 $\partial K_i$의 모든 점이 $\mathbb{R}^n - K_i$의 정칙인 경계점이라 하자. $K = K_1 \cup K_2$로 둔다.

1. $\partial K$의 모든 점이 $\mathbb{R}^n - K$의 정칙인 경계점임을 보여라.
2. $\mathfrak{c}(K) \le \mathfrak{c}(K_1) + \mathfrak{c}(K_2)$임을 보여라.
3. $n = 3$이고 $K_1$, $K_2$가 반지름이 $1$이고 서로 만나지 않는 닫힌 공일 때 $\mathfrak{c}(K)$를 두 수 사이에 넣어라.
:::

:::solution
$E = \mathbb{R}^n - K$, $E_i = \mathbb{R}^n - K_i$로 쓴다. $E = E_1 \cap E_2$이다.

**1.** $p \in \partial K = \partial E$라 하자. $K$는 닫혀 있으므로 $p \in K$이고, 어떤 $i$에서 $p \in K_i$이다. $p$가 $K_i$의 내부에 들면 $K$의 내부에도 들어 $p \in \partial K$에 어긋나므로 $p \in \partial K_i = \partial E_i$이다. 가정에 의해 $p$는 $E_i$의 정칙인 경계점이고, 모든 $r > 0$에서 $E \cap B(p, r) \subseteq E_i \cap B(p, r)$이다. [[regular-boundary-point|장벽과 정칙인 경계점]]의 (3)을 두 유계 열린집합 $E_i \cap B(p, r)$와 $E \cap B(p, r)$에 쓰면 $p$는 $E$의 정칙인 경계점이다.

**2.** 1에 의해 [[exterior-dirichlet-problem|바깥 문제와 용량]]의 (3)을 $K$에도 쓸 수 있다. $\overline{E}$에서
$$
W = u_{K_1} + u_{K_2} - u_K
$$
로 둔다. $\overline{E} \subseteq \overline{E_i}$이므로 세 항이 모두 정해지고, $W$는 $\overline{E}$에서 연속이고 $E$에서 조화이며 무한대에서 $0$으로 간다.

$p \in \partial K$이면 1에서 본 대로 어떤 $i$에서 $p \in \partial K_i$이므로 $u_{K_i}(p) = 1$이다. 다른 하나는 (3)의 (i)에 의해 $0$ 이상이고 $u_K(p) = 1$이므로 $W(p) \ge 0$이다.

$x \in E$와 $\varepsilon > 0$을 잡고, $K \cup \{x\} \subseteq B(0, R)$이며 $\lVert y \rVert = R$인 모든 점에서 $W(y) \ge -\varepsilon$인 $R$를 고른다. 유계 열린집합 $E \cap B(0, R)$의 경계는 $\partial K$와 반지름이 $R$인 구면의 합집합에 포함되고, 거기서 $-W \le \varepsilon$이다. $-W$에 [[subharmonic-function|버금조화함수]]의 (1)의 (i)을 쓰면 $W(x) \ge -\varepsilon$이다. $\varepsilon$이 임의였으므로 $E$에서 $W \ge 0$이다.

$\lVert x \rVert^{n-2}W(x) \ge 0$에서 $\lVert x \rVert \to \infty$로 보내면 $\Lambda(u_{K_1}) + \Lambda(u_{K_2}) - \Lambda(u_K) \ge 0$이다. 양수 $(n - 2)n\kappa_n$을 곱하면 결론이다.

**3.** 바깥 문제와 용량의 (3)의 (iv)에 의해 반지름이 $1$인 공의 용량은 $4\pi$이다. $K_1 \subseteq K$이므로 (3)의 (ii)에 의해 $\mathfrak{c}(K) \ge 4\pi$이고, 2에 의해 $\mathfrak{c}(K) \le 8\pi$이다. 따라서
$$
4\pi \le \mathfrak{c}(K) \le 8\pi
$$
이다. 공의 정칙성은 바깥 공 조건을 만족하는 경계점이 정칙이라는 것(장벽과 정칙인 경계점의 (4))에서 나온다.
:::

:::exercise[나가는 열이 없는 바깥]
$n \ge 3$이고 $K$, $E$, $g$, $u$, $u_K$, $\Lambda$가 [[exterior-dirichlet-problem|바깥 문제와 용량]]의 것이라 하자. 유계인 바깥 문제의 해 $v$가 충분히 큰 모든 $R$에서
$$
\mathsf{m}\bigl(\langle \operatorname{grad}v(R\omega), \omega \rangle\bigr) = 0
$$
을 만족할 때 $v$를 **단열해**라 부르자.

1. 단열해가 정확히 하나 있고, 그것이 무한대에서 가지는 극한이 $\Lambda(u)/\Lambda(u_K)$임을 보여라.
2. $n = 3$이고 $K = C(0, 1)$이면 그 극한이 $\mathsf{m}(g)$임을 보여라. $g(\omega) = \omega_1^2$일 때 단열해를 구하라.
:::

:::solution
**1.** 바깥 문제와 용량의 (4)에 의해 경계값이 $g$이고 유계인 해는 정확히 실수 $c$에 대한 $v_c = u + c(1 - u_K)$이고, $v_c$는 무한대에서 $c$로 간다. (3)의 유량의 식을 $u$와 $u_K$에 쓰면 $R > R_0$에서
$$
\begin{aligned}
&-n\kappa_nR^{n-1}\,\mathsf{m}\bigl(\langle \operatorname{grad}v_c(R\omega), \omega \rangle\bigr) \\
&\quad = (n - 2)n\kappa_n\bigl(\Lambda(u) - c\Lambda(u_K)\bigr)
\end{aligned}
$$
이다. 상수의 기울기는 $0$이고 평균은 선형이기 때문이다. (3)의 (i)에서 $\mathfrak{c}(K) > 0$이므로 $\Lambda(u_K) > 0$이다. 따라서 $v_c$가 단열해인 것은 정확히 $c = \Lambda(u)/\Lambda(u_K)$일 때이고, 이 $c$는 하나이며 $v_c$의 무한대에서의 극한이다.

**2.** $K = C(0, 1)$이면 $u_K = \frac{1}{\lVert x \rVert}$이고 $\Lambda(u_K) = 1$이다. [[solid-harmonic-expansions|입체 조화함수 전개]]의 (2)에 의해 $r > 1$에서
$$
r\,u(r\omega) = \sum_{l=0}^{\infty}r^{-l}g_l(\omega)
$$
이다. $r \ge 2$에서 $|g_l| \le \sqrt{2l + 1}\max|g|$이므로 $l \ge 1$인 항의 합은 크기가 $\frac{2}{r}\max|g|\sum_{l \ge 1}2^{-l}\sqrt{2l + 1}$ 이하이다. $r \to \infty$로 보내면 $\Lambda(u) = g_0 = \mathsf{m}(g)$이고, 1에서 극한은 $\mathsf{m}(g)$이다.

$g = \omega_1^2$이면 $\mathsf{m}(g) = \frac{1}{3}$이고 $g_2 = \omega_1^2 - \frac{1}{3}$이다. $u = \frac{1}{3r} + \frac{g_2}{r^3}$이므로
$$
\begin{aligned}
v(x) &= u(x) + \frac{1}{3}\Bigl(1 - \frac{1}{r}\Bigr) \\
&= \frac{1}{3} + \frac{1}{\lVert x \rVert^5}\Bigl(x_1^2 - \frac{\lVert x \rVert^2}{3}\Bigr)
\end{aligned}
$$
이다. 무한대로 나가는 열이 없게 하면 무한대의 온도를 따로 정할 수 없고, 표면 온도의 평균이 된다.
:::

:::exercise[정육면체 안의 뜨거운 공]
$\Omega = (-1, 1)^3 - C(0, \frac{1}{2})$라 하자. $\overline{\Omega}$에서 연속이고 $\Omega$에서 조화이며, 구면 $\lVert x \rVert = \frac{1}{2}$에서 $1$, 정육면체의 겉면에서 $0$인 함수 $u$를 생각한다.

1. 그런 $u$가 정확히 하나 있는지 정하라. 이 단원까지 배운 방법 가운데 어느 것을 쓸지 까닭과 함께 고르고, 변수분리와 그린 함수의 식으로는 왜 바로 되지 않는지 적어라.
2. $\lVert x \rVert = \frac{3}{4}$인 모든 점에서 $\frac{1}{3} \le u(x) \le 0.532$임을 보여라.
:::

:::solution
**1.** **고르기.** 물음은 식이 아니라 해가 있는지이고, 영역은 유계이며 경계값은 연속이다. 영역의 모양을 묻지 않는 페론의 방법을 쓰고, 경계점의 정칙성은 바깥 원뿔로 확인한다.

- 변수분리는 영역이 한 좌표계에서 구간의 곱일 때의 방법이다. 바깥 경계는 직교좌표에, 안쪽 경계는 구면좌표에 맞아서 두 경계가 한꺼번에 좌표면이 되는 좌표가 그 목록에 없다.
- 그린 함수로 적은 식은 그린 함수를 알아야 수를 준다. 정육면체의 여섯 벽과 구면에서 반사를 되풀이하면 영상이 끝나지 않고, 구면의 영상은 정육면체의 대칭에도 맞지 않는다.

**풀이.** $\mathbb{R}^3 - \Omega$는 닫힌 공 $C(0, \frac{1}{2})$과 여섯 개의 닫힌 반공간 $\{x_i \ge 1\}$, $\{x_i \le -1\}$의 합집합이다. 모두 내부가 공집합이 아닌 볼록집합이므로 [[exterior-cone-condition|바깥 원뿔 조건]]의 (3)의 (ii)에 의해 $\Omega$의 모든 경계점이 정칙이다. 경계값은 만나지 않는 두 닫힌집합에서 상수이므로 연속이다. [[dirichlet-problem-for-continuous-data|연속인 자료의 디리클레 문제]]의 (1)에 의해 $u$가 있고, (3)에 의해 하나뿐이다.

**2.** 안쪽 반지름이 $\frac{1}{2}$인 껍질의 방사형 조화함수 둘과 견준다. $\lVert x \rVert > 0$에서
$$
\begin{aligned}
s(x) &= \frac{1}{\lVert x \rVert} - 1, \\
t(x) &= \frac{1/\lVert x \rVert - 1/\sqrt{3}}{2 - 1/\sqrt{3}}
\end{aligned}
$$
로 둔다. 둘 다 조화이고 $\lVert x \rVert = \frac{1}{2}$에서 $1$이다. $s$는 $\lVert x \rVert = 1$에서, $t$는 $\lVert x \rVert = \sqrt{3}$에서 $0$이다.

*아래 어림.* [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (3)에 의해 $\overline{\Omega}$에서 $u \ge 0$이다. 껍질 $\{\frac{1}{2} \le \lVert x \rVert \le 1\}$은 $\overline{\Omega}$에 포함되고, 그 경계의 안쪽에서 $u - s = 0$, 바깥쪽에서 $u - s = u \ge 0$이다. 같은 원리에 의해 껍질에서 $u \ge s$이다.

*위 어림.* 정육면체의 겉면의 점은 $1 \le \lVert x \rVert \le \sqrt{3}$이므로 거기서 $t \ge 0 = u$이고, 구면 $\lVert x \rVert = \frac{1}{2}$에서는 $t = u = 1$이다. 따라서 $\overline{\Omega}$에서 $u \le t$이다.

$\lVert x \rVert = \frac{3}{4}$을 넣으면 $s = \frac{4}{3} - 1 = \frac{1}{3}$이고 $t \approx 0.5314$이다.
:::

:::exercise[공 안의 바늘]
$\Sigma = \{se_1 : 0 \le s \le 1\} \subseteq \mathbb{R}^3$이고 $\Omega = B(0, 2) - \Sigma$라 하자. $g$는 $\Sigma$에서 $1$, 구면 $\lVert x \rVert = 2$에서 $0$이다.

1. $x \in \mathbb{R}^3 - \Sigma$에서
   $$
   L(x) = \int_0^1\frac{ds}{\lVert x - se_1 \rVert}
   $$
   로 두면 $L$은 조화이고 양수이며, $x$가 $\Sigma$의 점으로 갈 때 $L(x) \to \infty$임을 보여라.
2. $\operatorname{Per}g = 0$임을 보이고, 경계값이 $g$인 고전적 해가 있는지 정하라.
3. 바깥 원뿔 조건의 (3)의 (ii)를 $\Omega$에 쓸 수 없는 까닭을 말하라.
:::

:::solution
**1.** $H(x, s) = \frac{1}{\lVert x - se_1 \rVert}$는 $(\mathbb{R}^3 - \Sigma) \times [0, 1]$에서 연속이고, $x$에 대한 첫째와 둘째 편도함수도 연속이다. [[parameter-integral-on-an-open-set|열린집합의 매개변수를 갖는 적분]]의 (2)를 두 번 쓰면 $L$은 두 번 연속미분가능하고 적분 안에서 미분할 수 있다. $s$를 고정하면 $H$는 조화이므로 $\operatorname{lap}L = 0$이다. 피적분함수가 양수이므로 $L > 0$이다.

$p = s_0e_1 \in \Sigma$이고 $d = \lVert x - p \rVert > 0$이라 하자. $\lVert x - se_1 \rVert \le d + |s - s_0|$이므로
$$
\begin{aligned}
L(x) &\ge \int_0^1\frac{ds}{d + |s - s_0|} \\
&= \ln\frac{d + s_0}{d} + \ln\frac{d + 1 - s_0}{d}
\end{aligned}
$$
이다. 두 항은 $0$ 이상이고, $s_0$과 $1 - s_0$ 가운데 하나는 $\frac{1}{2}$ 이상이므로 $L(x) \ge \ln\frac{1}{2d}$이다. $d \to 0$이면 오른쪽은 $\infty$로 간다.

**2.** 상수함수 $0$은 조화이고 경계에서 $0 \le g$이므로 $0 \in \mathcal{S}_g$이다. $\varepsilon > 0$이면 $\varepsilon L$은 초조화이다. 구면에 다가가면 $-\varepsilon L \le 0 = -g$이고, $\Sigma$에 다가가면 $-\varepsilon L \to -\infty$이다. 따라서 $-\varepsilon L \in \mathcal{S}_{-g}$이고, [[perron-method|페론의 방법]]의 (5)에 의해 $\Omega$에서 $0 \le \operatorname{Per}g \le \varepsilon L$이다. $x$를 고정하고 $\varepsilon \to 0$으로 보내면 $\operatorname{Per}g = 0$이다.

$\Sigma$의 점에서 $\operatorname{Per}g$의 극한은 $0$이고 $g$의 값은 $1$이다. 페론의 방법의 (2)에 의해 고전적 해는 없다. $\Sigma$의 점은 하나도 정칙이 아니다.

**3.** [[exterior-cone-condition|바깥 원뿔 조건]]의 (3)의 (ii)는 여집합이 **내부가 공집합이 아닌** 볼록집합들의 합집합일 때의 결론이다. $\{\lVert x \rVert \ge 2\}$는 닫힌 반공간들의 합집합이라 문제가 없다. 그러나 $\Sigma$는 볼록하지만 $\mathbb{R}^3$에서 내부가 공집합이고, $\Sigma$의 점을 꼭짓점으로 하는 원뿔은 아무리 가늘어도 $\Omega$와 만난다. 2가 보이듯 이 가정은 빼면 결론이 거짓이 된다. 굵기가 $0$인 바늘은 뜨겁게 달구어도 공 안의 온도를 바꾸지 못한다.
:::
