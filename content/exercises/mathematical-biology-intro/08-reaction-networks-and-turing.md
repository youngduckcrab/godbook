---
written_by: Claude
status: reviewed
sources:
  - ref: yu-craciun-reaction-systems
    loc: "2.2절 Example 2.10, p.7 — 문제 '비율상수에 달린 복합체 균형'과 같은 발상(반응망의 결손이 1이면 복합체 균형이 비율상수에 따라 있기도 하고 없기도 하다). 출처는 다른 반응망을 들고, 비율상수가 모두 1인 경우를 말한다"
added: 2027-01-01
---
:::exercise[방정식은 같고 반응망은 다른 두 경우]
종이 $X$ 하나이고 비율상수가 화살표 위의 수와 같은 두 [[chemical-reaction-network|반응망]]을 생각하자.

$$
\begin{aligned}
&\text{(가)}\quad 0 \xrightarrow{\,1\,} X, \quad X \xrightarrow{\,1\,} 0 \\
&\text{(나)}\quad 0 \xrightarrow{\,1/2\,} 2X, \quad X \xrightarrow{\,1\,} 0
\end{aligned}
$$

복합체는 화살표의 양 끝에 나오는 것뿐이다.

1. 두 반응망의 질량작용 방정식이 같음을 보여라.
2. 두 반응망의 [[deficiency-of-a-reaction-network|결손]]을 구하고, [[kernel-of-a-weakly-reversible-network|약가역]]인지 판정하여라.
3. 복합체 균형인 점을 반응망마다 모두 구하여라.
:::

:::solution
**1.** (가)의 방정식은 $x' = 1 \cdot 1 + x \cdot (-1)$이고 (나)의 방정식은 $x' = \frac12 \cdot 2 + x \cdot (-1)$이다. 둘 다 $x' = 1 - x$이다.

**2.** (가)에서 복합체는 $0$, $X$의 둘이고 연결류는 하나이며 반응 공간은 $\mathbb{R}$이다. 그러므로 결손은 $2 - 1 - 1 = 0$이다. 두 반응이 서로 거꾸로이므로 가역이고, 따라서 약가역이다.

(나)에서 복합체는 $0$, $X$, $2X$의 셋이고 모두 $0$과 이어져 있으므로 연결류는 하나이다. 반응 공간은 $\mathbb{R}$이므로 결손은 $3 - 1 - 1 = 1$이다. $2X$에서 나가는 반응이 없어 $2X$에서 $0$으로 갈 수 없으므로 약가역이 아니다.

**3.** (가)에서 복합체 균형은 복합체 $0$에서 $x = 1$, 복합체 $X$에서 $1 = x$라는 뜻이므로 $1$이 하나뿐인 복합체 균형이다. (나)는 약가역이 아니므로 [[complex-balanced-equilibrium|복합체 균형 평형점]]의 (2)에 의해 복합체 균형인 점이 없다.

두 반응망의 양의 평형점은 똑같이 $1$이다. 복합체 균형, 결손, 약가역은 방정식만이 아니라 그것을 낳은 반응망에 달린 성질이다.
:::

:::exercise[한 바퀴 도는 세 복합체]
종이 셋이고 비율상수가 화살표 위의 수인 [[chemical-reaction-network|반응망]]

$$
\begin{gathered}
2X_1 \xrightarrow{\,1\,} X_2, \quad X_2 \xrightarrow{\,2\,} 2X_1, \\
X_2 \xrightarrow{\,3\,} X_1 + X_3, \\
X_1 + X_3 \xrightarrow{\,4\,} 2X_1
\end{gathered}
$$

를 생각하자. 수는 만든 것이다.

1. [[deficiency-of-a-reaction-network|반응망의 결손]]이 $0$이고 반응망이 약가역임을 보여라.
2. 양의 평형점을 모두 구하여라.
3. $S^\perp$를 구하고, $(1, 1, \frac{9}{10})$의 적합류의 양의 부분에 드는 평형점을 구하여라.
:::

:::solution
**1.** 복합체는 $2X_1$, $X_2$, $X_1 + X_3$의 셋이고 연결류는 하나이다. 반응 공간 $S$는

$$
\begin{aligned}
(0, 1, 0) - (2, 0, 0) &= (-2, 1, 0), \\
(1, 0, 1) - (0, 1, 0) &= (1, -1, 1)
\end{aligned}
$$

이 생성한다. 나머지 두 반응의 벡터는 첫째의 부호를 바꾼 것과 두 벡터의 합의 부호를 바꾼 것이다. 두 벡터는 일차독립이므로 $\dim S = 2$이고 결손은 $3 - 1 - 2 = 0$이다. 세 복합체를 $2X_1 \to X_2 \to X_1 + X_3 \to 2X_1$로 한 바퀴 돌 수 있으므로 약가역이다.

**2.** 결손이 $0$이므로 [[complex-balanced-equilibrium|복합체 균형 평형점]]의 (5)와 (1)의 (iii)에 의해 양의 평형점은 복합체 균형인 점과 같다. 복합체마다 생기는 빠르기와 없어지는 빠르기를 같게 놓으면

$$
\begin{aligned}
2x_2 + 4x_1x_3 &= x_1^2, \\
x_1^2 &= 5x_2, \\
3x_2 &= 4x_1x_3
\end{aligned}
$$

이다. 둘째와 셋째를 더하면 첫째가 나오므로 둘째와 셋째만 풀면 된다. $x_2 = \frac{x_1^2}{5}$이고 $x_3 = \frac{3x_2}{4x_1} = \frac{3x_1}{20}$이므로, 양의 평형점은 정확히 양수 $a$에 대한

$$
\Bigl(a, \frac{a^2}{5}, \frac{3a}{20}\Bigr)
$$

이다.

**3.** $u \in S^\perp$는 $-2u_1 + u_2 = 0$이고 $u_1 - u_2 + u_3 = 0$이라는 뜻이므로 $u_2 = 2u_1$, $u_3 = u_1$이다. 곧 $S^\perp$는 $(1, 2, 1)$이 생성한다. 두 점이 같은 적합류에 드는 것은 차가 $S$에 든다는 것이고, 이것은 차가 $(1, 2, 1)$과 직교한다는 것이다. 그러므로 적합류에서 $x_1 + 2x_2 + x_3 = 1 + 2 + \frac{9}{10} = \frac{39}{10}$이다. 2의 점을 넣으면

$$
\begin{aligned}
a + \frac{2a^2}{5} + \frac{3a}{20} &= \frac{39}{10}, \\
8a^2 + 23a - 78 &= 0
\end{aligned}
$$

이고, 왼쪽은 $(a - 2)(8a + 39)$이므로 양의 근은 $a = 2$뿐이다. 평형점은 $\bigl(2, \frac45, \frac{3}{10}\bigr)$이다. 하나뿐인 것은 [[unique-equilibrium-in-a-compatibility-class|적합류마다 평형점 하나]]의 (3)과 맞는다.
:::

:::exercise[연결류마다 센 결손]
[[chemical-reaction-network|반응망]] $(\mathcal{Y}, \mathcal{R})$의 연결류를 $L_1, \dots, L_\ell$이라 하자. $k$마다 복합체를 $L_k$로, 반응을 $L_k$의 복합체 사이의 것으로 줄인 반응망의 반응 공간을 $S_k$, 결손을 $\delta_k$라 하자. 전체의 반응 공간은 $S$, [[deficiency-of-a-reaction-network|결손]]은 $\delta$이다.

1. $\delta \ge \delta_1 + \cdots + \delta_\ell$임을 보여라.
2. 1에서 등호가 성립하는 것은 정확히 부분공간들 $S_1, \dots, S_\ell$이 [[independent-subspaces|일차독립]]일 때임을 보여라.
3. $a$, $b$, $c$, $d$가 양수이고 종이 둘인 반응망이 다음과 같다고 하자.
   $$
   X_1 \underset{b}{\overset{a}{\rightleftarrows}} X_2, \quad 2X_1 \underset{d}{\overset{c}{\rightleftarrows}} 2X_2
   $$
   $a$, $c$는 오른쪽으로, $b$, $d$는 왼쪽으로 가는 반응의 비율상수이다. $\delta_1$, $\delta_2$, $\delta$를 구하고, 복합체 균형인 점이 있을 조건을 $a$, $b$, $c$, $d$로 적어라.
:::

:::solution
**1.** 반응은 모두 한 연결류 안에 있으므로 $S = S_1 + \cdots + S_\ell$이다. 줄인 반응망의 연결류는 $L_k$ 하나이므로 $\delta_k = |L_k| - 1 - \dim S_k$이다. 더하면 $|L_1| + \cdots + |L_\ell| = |\mathcal{Y}|$이므로

$$
\delta - \sum_{k=1}^{\ell} \delta_k = \sum_{k=1}^{\ell} \dim S_k - \dim S
$$

이다. $S_k$의 기저를 모두 이어 붙인 열은 $S$를 생성하고 길이가 $\sum_k \dim S_k$이므로, [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 오른쪽은 $0$ 이상이다. 반응이 없는 연결류는 복합체가 하나이고 $\dim S_k = 0$, $\delta_k = 0$이다.

**2.** 부분공간들 $S_1, \dots, S_\ell$이 일차독립이면 [[concatenating-bases|이어 붙인 기저]]의 (4)에 의해 $\dim S = \sum_k \dim S_k$이므로 등호가 성립한다.

거꾸로 등호가 성립하면 1의 이어 붙인 열은 길이가 $\dim S$이고 $S$를 생성하므로, 부분공간의 차원의 (4)에 의해 일차독립이다. $v_k \in S_k$이고 $v_1 + \cdots + v_\ell = 0$이라 하자. 저마다 $S_k$의 기저로 적어 더하면 이어 붙인 열의 일차결합이 $0$이므로 계수가 모두 $0$이고, 모든 $v_k$가 $0$이다. 따라서 부분공간들이 일차독립이다.

**3.** 연결류는 $\{X_1, X_2\}$와 $\{2X_1, 2X_2\}$이고, 저마다 복합체가 둘, 반응 공간의 차원이 $1$이다. 그러므로 $\delta_1 = \delta_2 = 2 - 1 - 1 = 0$이다. 두 반응 공간은 모두 $(-1, 1)$이 생성하므로 $\dim S = 1$이고 $\delta = 4 - 2 - 1 = 1$이다.

$x \in (0, \infty)^2$이 복합체 균형인 것은 정확히 $ax_1 = bx_2$이고 $cx_1^2 = dx_2^2$일 때이다. $z = \frac{x_2}{x_1}$이라 하면 $z = \frac ab$이고 $z^2 = \frac cd$라는 것이다. 그런 양수 $z$가 있는 것은 정확히

$$
\Bigl(\frac ab\Bigr)^2 = \frac cd
$$

일 때이다. 연결류 하나하나는 결손이 $0$이어서 언제나 복합체 균형인 점을 갖지만, 둘이 같은 방향으로 움직이므로 함께 균형을 이루려면 비율상수가 맞아야 한다.
:::

:::exercise[비율상수에 달린 복합체 균형]
$\kappa_1$, $\kappa_2$, $\kappa_3$이 양수이고 종이 둘인 [[chemical-reaction-network|반응망]]

$$
\begin{gathered}
2X_1 \xrightarrow{\,\kappa_1\,} X_1 + X_2, \\
X_1 + X_2 \xrightarrow{\,\kappa_2\,} 2X_2, \quad 2X_2 \xrightarrow{\,\kappa_3\,} 2X_1
\end{gathered}
$$

을 생각하자.

1. 반응망이 약가역임을 보이고 [[deficiency-of-a-reaction-network|결손]]을 구하여라.
2. $(0, \infty)^2$의 점의 적합류마다 양의 평형점이 정확히 하나 있음을 보여라.
3. 복합체 균형인 점이 있는 것은 정확히 $\kappa_2^2 = \kappa_1\kappa_3$일 때임을 보여라.
:::

:::solution
**1.** 세 복합체를 한 바퀴 돌 수 있으므로 약가역이다. 반응의 벡터는 $(-1, 1)$, $(-1, 1)$, $(2, -2)$이므로 $\dim S = 1$이고, 연결류는 하나이므로 결손은 $3 - 1 - 1 = 1$이다.

**2.** 질량작용 방정식은

$$
\begin{aligned}
x_1' &= -\kappa_1x_1^2 - \kappa_2x_1x_2 + 2\kappa_3x_2^2, \\
x_2' &= -x_1'
\end{aligned}
$$

이다. $x \in (0, \infty)^2$에서 $z = \frac{x_2}{x_1}$라 하면, $x$가 평형점인 것은 정확히

$$
2\kappa_3z^2 - \kappa_2z - \kappa_1 = 0
$$

일 때이다. 두 근의 곱이 $-\frac{\kappa_1}{2\kappa_3} < 0$이므로 실근이 둘이고 그 가운데 하나만 양수이다. 그것을 $z$라 하자. 적합류의 양의 부분은 어떤 양수 $m$에 대하여 $x_1 + x_2 = m$인 양의 점 전체이고, 거기서 $x_2 = zx_1$인 점은 $\bigl(\frac{m}{1 + z}, \frac{mz}{1 + z}\bigr)$ 하나이다.

**3.** 복합체 균형은 복합체마다 들어오는 빠르기와 나가는 빠르기가 같다는 것이므로

$$
\kappa_1x_1^2 = \kappa_2x_1x_2 = \kappa_3x_2^2
$$

이라는 뜻이다. $x_1^2$으로 나누면 $\kappa_1 = \kappa_2z$이고 $\kappa_2 = \kappa_3z$이다. 이런 $z$가 있으면 $\kappa_1\kappa_3 = \kappa_2z \cdot \kappa_3 = \kappa_2^2$이다. 거꾸로 $\kappa_2^2 = \kappa_1\kappa_3$이면 $z = \frac{\kappa_2}{\kappa_3}$가 두 식을 만족하고, $(1, z)$가 복합체 균형이다.

약가역이어도 결손이 $0$이 아니면 [[complex-balanced-equilibrium|복합체 균형 평형점]]의 (3)의 결론이 성립하지 않을 수 있다. 그래도 이 반응망에서는 적합류마다 양의 평형점이 하나라는 것이 비율상수와 상관없이 성립한다.
:::

:::exercise[한 방향으로만 움직이는 반응망]
[[chemical-reaction-network|반응망]]의 반응 공간 $S$가 $1$차원이고 복합체 균형인 점이 있다고 하자.

1. $x \in (0, \infty)^m$이면 $t$가 $\infty$로 갈 때 $\varphi_x(t)$가, $x$의 적합류의 양의 부분에 하나 있는 복합체 균형으로 수렴함을 보여라.
2. 비율상수가 모두 $1$인 $X_1 + X_2 \rightleftarrows X_3$에서 $x = (5, 5, 1)$일 때 $\varphi_x(t)$의 극한을 구하여라.
:::

:::solution
**1.** $S$를 생성하는 벡터 $u$를 잡고 $M = (x + S) \cap (0, \infty)^m$이라 하자. $J = \{s \in \mathbb{R} : x + su \in M\}$은 부등식 $x_i + su_i > 0$들이 정하는 집합이므로 $0$을 품는 열린구간이다. [[unique-equilibrium-in-a-compatibility-class|적합류마다 평형점 하나]]의 (2)에 의해 $M$에 복합체 균형인 점이 정확히 하나 있다. 그것을 $c' = x + s_*u$로 쓰자.

$f$의 값은 $S$에 들므로 $s \in J$에서 $f(x + su) = g(s)u$인 다항식 $g$가 있다. [[horn-jackson-lyapunov-function|복합체 균형의 랴푸노프 함수]]의 (2)에 의해 양의 평형점은 모두 복합체 균형이므로, $J$에서 $g(s) = 0$인 것은 $s_*$뿐이다. 그 항목의 (3)의 (i)과 [[chemical-reaction-network|화학 반응망과 질량작용 방정식]]의 (3)에 의해, $y \in M$이면 $0 \le t$인 모든 $t$에서 $\varphi_y(t) \in M$이다. $y = x + s_0u$라 하고 $\varphi_y(t) = x + s(t)u$로 쓰면 $s$는 $J$에서 $s' = g(s)$, $s(0) = s_0$의 해이다.

$s < s_*$인 $s \in J$에서 $g(s) > 0$임을 보이자. 거기에 $g$의 근이 없으므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $g$의 부호는 일정하다. 음수라면 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 (4)에 의해, $s_0 < s_*$에서 출발한 해는 언제나 $s(t) \le s_0$이므로 $s_*$로 수렴하지 않는다. 그런데 $s_0$을 $s_*$에 가까이 잡으면 $y$는 $c'$에 가깝고, 복합체 균형의 랴푸노프 함수의 (4)에 의해 $c'$이 $M$ 안에서 점근 안정이므로 $\varphi_y(t)$는 $c'$으로, 곧 $s(t)$는 $s_*$로 수렴해야 한다. 모순이다. 같은 방법으로 $s > s_*$인 $s \in J$에서는 $g(s) < 0$이다.

이제 $y = x$, $s_0 = 0$으로 둔다. $0 < s_*$이면 자율 방정식의 해의 단조성과 극한의 (2)의 (iv)에 의해, $0 > s_*$이면 그 (4)의 (i)에 의해 $s(t)$는 $s_*$로 수렴한다. $0 = s_*$이면 $s$는 상수이다. 어느 경우에나 $\varphi_x(t)$는 $c'$으로 수렴한다.

**2.** 복합체가 둘, 연결류가 하나, $S$가 $(-1, -1, 1)$이 생성하는 $1$차원 공간이므로 결손은 $0$이고 반응망은 가역이다. [[complex-balanced-equilibrium|복합체 균형 평형점]]의 (3)에 의해 복합체 균형인 점이 있으므로 1을 쓸 수 있다. 복합체 균형은 $x_1x_2 = x_3$이라는 뜻이다. $x$의 적합류의 점은 $(5 - s, 5 - s, 1 + s)$ 꼴이므로

$$
\begin{aligned}
(5 - s)^2 &= 1 + s, \\
s^2 - 11s + 24 &= 0
\end{aligned}
$$

이고 $s = 3$이거나 $s = 8$이다. $s = 8$이면 좌표가 음수이므로 $s = 3$이고, 극한은 $(2, 2, 4)$이다.
:::

:::exercise[길어지면 잠시 사라지는 불안정]
$$
J = \begin{pmatrix} 1 & -3 \\ 3 & -5 \end{pmatrix}, \quad D = \operatorname{diag}(d_1, d_2)
$$

라 하자. $d_1$, $d_2$는 양수이고, 수는 만든 것이다.

1. $(J, D)$에 [[turing-instability-criterion|튜링 불안정성]]이 있을 조건을 $\frac{d_2}{d_1}$로 적어라.
2. $d_1 = 1$, $d_2 = 28$일 때 $\rho_-$와 $\rho_+$를 구하여라.
3. 2의 $D$와 $J$로 만든 구간 $[0, \ell]$ 위의 [[turing-instability-in-reaction-diffusion|선형화된 반응확산 방정식]]을 생각하자. $\det J_{\rho(k)} < 0$인 $0$ 이상의 정수 $k$가 있는 길이 $\ell$을 모두 구하여라.
:::

:::solution
**1.** $\operatorname{tr} J = -4 < 0$이고 $\det J = -5 + 9 = 4 > 0$이며 $a_{1,1} = 1 > 0$이다. [[turing-instability-criterion|튜링 불안정성의 판정]]의 (4)의 (i)에 의해 조건은

$$
\frac{d_2}{d_1} > \Bigl(\frac{\sqrt4 + \sqrt9}{1}\Bigr)^2 = 25
$$

이다.

**2.** $28 > 25$이므로 튜링 불안정성이 있다. $\sigma = 1 \cdot 28 + (-5) \cdot 1 = 23$이고 $\Delta = 23^2 - 4 \cdot 28 \cdot 4 = 81$이므로

$$
\begin{aligned}
\rho_- &= \frac{23 - 9}{56} = \frac14, \\
\rho_+ &= \frac{23 + 9}{56} = \frac47
\end{aligned}
$$

이다.

**3.** [[turing-instability-in-reaction-diffusion|확산이 만드는 불안정]]의 (1)의 (v)에 의해 조건은 어떤 자연수 $k$에서 $\frac{k\pi}{\sqrt{\rho_+}} < \ell < \frac{k\pi}{\sqrt{\rho_-}}$, 곧

$$
\frac{\sqrt7}{2}k\pi < \ell < 2k\pi
$$

인 것이다. 이 열린구간을 $I_k$라 하자. $I_1 = \bigl(\frac{\sqrt7}{2}\pi, 2\pi\bigr)$이고 $I_2 = (\sqrt7\pi, 4\pi)$이다. $\sqrt7 > 2$이므로 둘 사이에 빈틈이 있다.

$k \ge 2$이면 $I_k$와 $I_{k+1}$은 겹친다. 겹치는 조건은 $\frac{\sqrt7}{2}(k + 1) < 2k$, 곧 $7(k + 1)^2 < 16k^2$이고, $k = 2$일 때 $63 < 64$로 성립한다. $\frac{k+1}{k}$은 $k$가 커질수록 작아지므로 $k \ge 2$인 모든 $k$에서 성립한다. $I_k$의 오른쪽 끝은 한없이 커지므로 $k \ge 2$인 $I_k$의 합집합은 $(\sqrt7\pi, \infty)$이다. 따라서 구하는 길이는

$$
\frac{\sqrt7}{2}\pi < \ell < 2\pi \quad \text{이거나} \quad \ell > \sqrt7\pi
$$

인 $\ell$이다. 구간을 늘려 $2\pi \le \ell \le \sqrt7\pi$가 되면 커지는 코사인 꼴의 해가 없어졌다가, 더 늘리면 다시 생긴다.
:::

:::exercise[모두 서로 이어진 칸]
$U$는 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$은 연속미분가능하며 $q \in U$, $f(q) = 0$이고

$$
\begin{aligned}
[Df(q)] &= \begin{pmatrix} 1 & -3 \\ 3 & -5 \end{pmatrix}, \\
D &= \operatorname{diag}(1, 28)
\end{aligned}
$$

이라 하자. 이 둘에는 튜링 불안정성이 있고 $\rho_- = \frac14$, $\rho_+ = \frac47$이다. 칸이 $n$개이고 $i \ne j$이면 $b(i, j) = \frac{1}{10}$, $b(i, i) = 0$이라 하자. 모든 칸이 $q$인 점 $\hat{q}$를 [[turing-instability-in-reaction-diffusion|확산이 만드는 불안정]]의 방정식 $z' = F(z)$의 평형점으로 본다.

1. $b$의 [[symmetric-weight-operators|라플라스 사상]] $\mathrm{L}_b$의 크기순 고윳값을 구하여라.
2. $\hat{q}$가 불안정인 $n$과 점근 안정인 $n$을 모두 구하여라.
:::

:::solution
**1.** $w \in \mathbb{R}^n$의 성분의 합을 $s(w)$라 하면, $b(i, i)$의 항은 $0$이므로

$$
\begin{aligned}
(\mathrm{L}_bw)_i &= \frac{1}{10}\sum_{j=1}^{n} (w_i - w_j) \\
&= \frac{1}{10}\bigl(nw_i - s(w)\bigr)
\end{aligned}
$$

이다. 성분이 모두 같은 벡터는 $0$으로 가고, $s(w) = 0$이면 $\mathrm{L}_bw = \frac{n}{10}w$이다. 거꾸로 $\mathrm{L}_bw = \frac{n}{10}w$이면 $s(w) = 0$이다. $s(w) = 0$인 $w$ 전체의 공간은 $n - 1$차원이므로, [[ordered-eigenvalues|크기순 고윳값]]의 (2)의 (i)에 의해 작은 것부터 적은 고윳값은 첫째가 $0$이고 나머지 $n - 1$개가 모두 $\frac{n}{10}$이다. $n = 1$이면 $0$뿐이다.

**2.** 고윳값 $0$은 $\rho_-$보다 작다. 그러므로 확산이 만드는 불안정의 (2)의 (iii)과 (iv)에 의해, $n \ge 2$일 때 $\frac14 < \frac{n}{10} < \frac47$이면 $\hat{q}$는 불안정이고, $\frac{n}{10} < \frac14$이거나 $\frac{n}{10} > \frac47$이면 점근 안정이다.

$\frac{n}{10} > \frac14$은 $n \ge 3$과 같고, $\frac{n}{10} < \frac47$은 $7n < 40$, 곧 $n \le 5$와 같다. 두 끝과 같아지는 $n$은 없다. 따라서 $n = 3, 4, 5$이면 불안정이고, $n = 2$이거나 $n \ge 6$이면 점근 안정이다. $n = 1$이면 고윳값이 $0$뿐이므로 점근 안정이다. 칸이 많아질수록 한 칸이 이어진 칸이 늘어 섞임이 세지고, 여섯 칸부터는 고른 상태가 다시 버틴다.
:::
