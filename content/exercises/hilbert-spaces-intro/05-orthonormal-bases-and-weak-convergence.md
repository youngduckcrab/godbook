---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[세 벡터에서 얻는 정규직교 집합과 거리]
$\ell^2(\mathbb{N})$의 수열 $s$를 $s(1) = e_1 + e_2$, $s(2) = 2e_1 + 2e_2$, $s(3) = e_2 + e_3$, $n \ge 4$이면 $s(n) = 0$으로 정한다.

1. $s$가 정하는 정규직교 집합 $E_s$를 구하라.
2. $x(n) = 2^{-n}$인 $x \in \ell^2(\mathbb{N})$에 대하여 $E_s$에 관한 계수를 구하고, $M = \operatorname{span}_{\mathbb{K}} E_s$에서 $x$에 가장 가까운 점과 그 거리를 구하라.
:::

:::solution
**1.** [[separable-hilbert-space-has-a-basis|정규직교 기저의 존재]]에서 정한 대로 $y_n = s(n) - \operatorname{proj}_{L_{n-1}} s(n)$을 차례로 계산한다. $y_1 = e_1 + e_2$이고 노름은 $\sqrt{2}$이므로
$$
u_1 = \tfrac{1}{\sqrt{2}}(e_1 + e_2)
$$
이다. $s(2) = 2s(1) \in L_1$이므로 $y_2 = 0$이고 $2$는 $N_s$에 들지 않는다. $L_2 = L_1$이고 $\langle s(3), u_1 \rangle = \frac{1}{\sqrt{2}}$이므로
$$
\begin{aligned}
y_3 &= e_2 + e_3 - \tfrac{1}{2}(e_1 + e_2) \\
&= -\tfrac{1}{2}e_1 + \tfrac{1}{2}e_2 + e_3
\end{aligned}
$$
이다. $\lVert y_3 \rVert^2 = \frac{3}{2}$이므로
$$
u_3 = \tfrac{1}{\sqrt{6}}(-e_1 + e_2 + 2e_3)
$$
이다. $n \ge 4$이면 $y_n = 0$이다. 따라서 $E_s = \{u_1, u_3\}$이다.

**2.** $x(1) = \frac{1}{2}$, $x(2) = \frac{1}{4}$, $x(3) = \frac{1}{8}$이므로
$$
\begin{aligned}
\langle x, u_1 \rangle &= \tfrac{1}{\sqrt{2}} \cdot \tfrac{3}{4}, \\
\langle x, u_3 \rangle &= \tfrac{1}{\sqrt{6}}\bigl(-\tfrac{1}{2} + \tfrac{1}{4} + \tfrac{1}{4}\bigr) = 0
\end{aligned}
$$
이다. $E_s$가 유한집합이므로 $M$은 유한차원이고 닫혀 있다([[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3)). $M$의 점 가운데 $x$에 가장 가까운 것은 $\operatorname{proj}_M x$이고([[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)), [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 (5)에 의해
$$
\operatorname{proj}_M x = \langle x, u_1 \rangle u_1 = \tfrac{3}{8}(e_1 + e_2)
$$
이다. 등비급수의 합으로 $\lVert x \rVert^2 = \sum_{n=1}^{\infty} 4^{-n} = \frac{1}{3}$이므로, 같은 번호에 의해
$$
\begin{aligned}
\lVert x - \operatorname{proj}_M x \rVert^2 &= \tfrac{1}{3} - \tfrac{9}{32} \\
&= \tfrac{5}{96}
\end{aligned}
$$
이다. 거리는 $\sqrt{5/96}$이다. $u_3$의 계수가 $0$이므로 $s(3)$을 더해 부분공간을 넓혀도 가장 가까운 점은 바뀌지 않는다.
:::

:::exercise[정규직교 기저에 가까운 정규직교 집합]
$H$가 $\mathbb{K}$ 위의 힐베르트 공간이고 $E$가 $H$의 정규직교 기저, $a : \mathbb{N} \to E$가 전단사라 하자. $E'$은 $H$의 정규직교 집합이고 $b : \mathbb{N} \to E'$은 전단사이다.

1. $\sum_{n=1}^{\infty} \lVert a(n) - b(n) \rVert^2 < 1$이면 $E'$도 $H$의 정규직교 기저임을 보여라.
2. 1의 가정을 "모든 $n$에서 $\lVert a(n) - b(n) \rVert \le \sqrt{2}$"로 바꾸면 결론이 성립하지 않을 수 있음을 보여라.
:::

:::solution
**1.** [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1)에 의해 $E'^\perp = \{0_H\}$임을 보이면 된다. $x \in E'^\perp$라 하자. 모든 $n$에서 $\langle x, b(n) \rangle = 0$이므로
$$
\begin{aligned}
|\langle x, a(n) \rangle| &= |\langle x, a(n) - b(n) \rangle| \\
&\le \lVert x \rVert\, \lVert a(n) - b(n) \rVert
\end{aligned}
$$
이다. $E$가 정규직교 기저이므로 같은 번호의 (e)를 쓰고 $a$로 번호를 옮기면
$$
\begin{aligned}
\lVert x \rVert^2 &= \sum_{n=1}^{\infty} |\langle x, a(n) \rangle|^2 \\
&\le \lVert x \rVert^2 \sum_{n=1}^{\infty} \lVert a(n) - b(n) \rVert^2
\end{aligned}
$$
이다. $x \ne 0_H$이면 $\lVert x \rVert^2$으로 나누어 $1 \le \sum_{n=1}^{\infty} \lVert a(n) - b(n) \rVert^2$을 얻는데 이것은 가정에 어긋난다. 따라서 $x = 0_H$이다.

**2.** $H = \ell^2(\mathbb{N})$, $a(n) = e_n$, $b(n) = e_{n+1}$이라 하자. [[hilbert-space-with-a-basis-is-l2|정규직교 기저가 있는 힐베르트 공간과 제곱합가능한 함수의 공간]]의 (2)에 의해 $\{e_n : n \in \mathbb{N}\}$은 정규직교 기저이고, $E' = \{e_n : n \ge 2\}$는 그 부분집합이므로 정규직교 집합이다. [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 (2)에 의해 $\lVert a(n) - b(n) \rVert = \sqrt{2}$이다. 그런데 $e_1 \in E'^\perp$이므로 $E'$은 정규직교 기저가 아니다.
:::

:::exercise[사인의 제곱의 약한 극한]
$\mathbf{L}^2([-\pi, \pi], \mathbb{R})$에서, 자연수 $n$마다 $x$에서의 값이 $\sin(nx)$인 함수를 $g_n$, $(\sin(nx))^2$인 함수를 $f_n$이라 하자.

1. $(Jg_n)$은 $0$으로, $(Jf_n)$은 $\frac{1}{2}J1$로 약하게 수렴함을 보여라.
2. $\lVert Jf_n - \frac{1}{2}J1 \rVert$을 구하고, $(Jf_n)$에 노름으로 수렴하는 부분수열이 없음을 보여라.
3. $\lVert Jf_n \rVert^2$과 $\lVert \frac{1}{2}J1 \rVert^2$을 견주어라.
:::

:::solution
$x$에서의 값이 $\cos(kx)$인 함수를 $h_k$라 하자. [[fourier-basis-of-square-integral-completion|𝐋² 의 푸리에 기저]]의 (5)에 의해 $\frac{1}{\sqrt{2\pi}}J1$, $\frac{1}{\sqrt{\pi}}Jh_k$, $\frac{1}{\sqrt{\pi}}Jg_k$($k \in \mathbb{N}$)는 서로 다르고 정규직교 기저를 이룬다.

**1.** [[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 (7)에 의해 $\bigl(\frac{1}{\sqrt{\pi}}Jg_n\bigr)$은 $0$으로 약하게 수렴한다. $\bigl(\frac{1}{\sqrt{\pi}}Jh_{2n}\bigr)$도 그렇다. 같은 항목의 (1)의 (ii)에 의해 $\sqrt{\pi}$배를 해도 약한 극한은 $0$이므로 $(Jg_n)$과 $(Jh_{2n})$은 $0$으로 약하게 수렴한다. 배각 공식([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3))에 의해 $(\sin(nx))^2 = \frac{1}{2} - \frac{1}{2}\cos(2nx)$이므로
$$
Jf_n = \tfrac{1}{2}J1 - \tfrac{1}{2}Jh_{2n}
$$
이다. 다시 (1)의 (ii)에 의해 $(Jf_n)$은 $\frac{1}{2}J1$로 약하게 수렴한다.

**2.** 위의 식에서
$$
\bigl\lVert Jf_n - \tfrac{1}{2}J1 \bigr\rVert = \tfrac{1}{2}\lVert Jh_{2n} \rVert = \tfrac{\sqrt{\pi}}{2}
$$
이다. $(Jf_n)$의 부분수열이 $\xi$로 노름으로 수렴한다고 하자. 그러면 그 부분수열은 $\xi$로 약하게 수렴하고(약한 수렴의 (2)), 1과 (1)의 (ii)에 의해 $\frac{1}{2}J1$로도 약하게 수렴한다. 약한 극한은 하나뿐이므로((1)의 (i)) $\xi = \frac{1}{2}J1$이다. 그런데 모든 항과 $\frac{1}{2}J1$ 사이의 거리가 $\frac{\sqrt{\pi}}{2}$이므로 어긋난다.

**3.** $\lVert \frac{1}{2}J1 \rVert^2 = \frac{1}{4} \cdot 2\pi = \frac{\pi}{2}$이다. $J1$과 $Jh_{2n}$은 직교하므로
$$
\begin{aligned}
\lVert Jf_n \rVert^2 &= \tfrac{\pi}{2} + \tfrac{1}{4}\lVert Jh_{2n} \rVert^2 \\
&= \tfrac{\pi}{2} + \tfrac{\pi}{4} = \tfrac{3\pi}{4}
\end{aligned}
$$
이다. 노름의 제곱은 $\frac{3\pi}{4}$로 일정한데 약한 극한의 노름의 제곱은 $\frac{\pi}{2}$이다. $g_n$의 약한 극한은 $0$이지만 값을 제곱한 $f_n$의 약한 극한은 $0$이 아니다. 값을 제곱하는 일은 약한 극한과 순서를 바꿀 수 없다.
:::

:::exercise[등비수열이 생성하는 부분공간]
자연수 $k$에 대하여 $n$에서의 값이 $(k + 1)^{-(n-1)}$인 함수를 $s(k) \in \ell^2(\mathbb{N})$이라 하자.

1. $\operatorname{span}_{\mathbb{K}} \{s(k) : k \in \mathbb{N}\}$은 $\ell^2(\mathbb{N})$에서 조밀함을 보여라.
2. $s$가 정하는 $E_s$가 $\ell^2(\mathbb{N})$의 정규직교 기저임을 보이고, 그 가운데 $u_1$과 $u_2$를 $s(1)$과 $s(2)$로 나타내라.
:::

:::solution
**1.** [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (5)에 의해, 모든 $k$에서 $\langle x, s(k) \rangle = 0$인 $x$가 $0$뿐임을 보이면 된다. $x \ne 0$이라 하고, $x(m) \ne 0$인 가장 작은 자연수 $m$을 잡는다. $r = (k + 1)^{-1}$로 두면
$$
\begin{aligned}
0 &= \langle x, s(k) \rangle \\
&= x(m)\,r^{m-1} + \sum_{n=m+1}^{\infty} x(n)\,r^{n-1}
\end{aligned}
$$
이다. $r^{m-1}$로 나누고 횔더 부등식([[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (2))을 $p = q = 2$로 쓰면
$$
\begin{aligned}
|x(m)| &\le \sum_{n=m+1}^{\infty} |x(n)|\,r^{n-m} \\
&\le \lVert x \rVert \Bigl( \sum_{j=1}^{\infty} r^{2j} \Bigr)^{1/2} \\
&= \lVert x \rVert \frac{r}{\sqrt{1 - r^2}}
\end{aligned}
$$
이다. $r \le \frac{1}{2}$이므로 오른쪽은 $\frac{2}{\sqrt{3}}\,\lVert x \rVert\,(k + 1)^{-1}$ 이하이다. 이것이 모든 $k$에서 성립하므로 $x(m) = 0$이고, $m$을 잡은 것에 어긋난다.

**2.** 1과 [[separable-hilbert-space-has-a-basis|정규직교 기저의 존재]]의 (2)에 의해 $E_s$는 정규직교 기저이다. 등비급수의 합에 의해
$$
\langle s(j), s(k) \rangle = \Bigl( 1 - \tfrac{1}{(j+1)(k+1)} \Bigr)^{-1}
$$
이다. 따라서 $\lVert s(1) \rVert^2 = \frac{4}{3}$, $\lVert s(2) \rVert^2 = \frac{9}{8}$, $\langle s(2), s(1) \rangle = \frac{6}{5}$이다. 먼저 $u_1 = \frac{\sqrt{3}}{2}\,s(1)$이다. 다음으로
$$
\begin{aligned}
y_2 &= s(2) - \tfrac{6}{5} \cdot \tfrac{3}{4}\,s(1) \\
&= s(2) - \tfrac{9}{10}\,s(1), \\
\lVert y_2 \rVert^2 &= \tfrac{9}{8} - \tfrac{6}{5} \cdot \tfrac{9}{10} = \tfrac{9}{200}
\end{aligned}
$$
이다. $\lVert y_2 \rVert = \frac{3}{10\sqrt{2}}$이므로
$$
u_2 = \tfrac{10\sqrt{2}}{3}\Bigl( s(2) - \tfrac{9}{10}\,s(1) \Bigr)
$$
이다. $s(1)$과 $s(2)$의 방향이 가까워서 $y_2$가 짧고, 정규화할 때 곱하는 수가 크다.
:::

:::exercise[구간의 절반에서 코사인만으로 된 기저]
$\mathbb{K} = \mathbb{R}$이라 하고, $0$ 이상인 정수 $k$에 대하여 $x$에서의 값이 $\cos(kx)$인 함수 $[0, \pi] \to \mathbb{R}$를 $c_k$라 하자.

1. $\frac{1}{\sqrt{\pi}}Jc_0$과 $\sqrt{\frac{2}{\pi}}\,Jc_k$($k \in \mathbb{N}$)를 모은 집합 $E$가 $\mathbf{L}^2([0, \pi])$의 정규직교 기저임을 보여라. $[-\pi, \pi]$에서의 실수 꼴 푸리에 기저를 써라.
2. $x$에서의 값이 $\sin x$인 함수의 $E$에 관한 계수를 구하고, 다음을 보여라.
   $$
   \sum_{m=1}^{\infty} \frac{1}{(4m^2 - 1)^2} = \frac{\pi^2 - 8}{16}
   $$
:::

:::solution
$[-\pi, \pi]$의 완비화 사상을 $J'$으로 쓰고, $x$에서의 값이 $\cos(kx)$, $\sin(kx)$인 함수 $[-\pi, \pi] \to \mathbb{R}$를 $c_k'$, $s_k'$으로 쓴다. $g \in C([0, \pi], \mathbb{R})$에 대하여 $x$에서의 값이 $g(|x|)$인 함수를 $g^{e} \in C([-\pi, \pi], \mathbb{R})$라 하자. $g^{e}$는 짝함수이다.

**1.** *정규직교.* $c_j'c_k'$은 짝함수이므로 [[even-and-odd-functions|짝함수와 홀함수]]의 (3)에 의해
$$
\int_0^\pi c_j c_k = \tfrac{1}{2} \int_{-\pi}^{\pi} c_j' c_k'
$$
이다. [[fourier-basis-of-square-integral-completion|𝐋² 의 푸리에 기저]]의 (5)에 의해 오른쪽은 $j \ne k$이면 $0$, $j = k \ge 1$이면 $\frac{\pi}{2}$, $j = k = 0$이면 $\pi$이다. 그래서 $E$는 정규직교 집합이다.

*두 배로 펼치는 작용소.* $\lVert J'g^{e} \rVert^2 = 2\lVert Jg \rVert^2$이고 $g$를 $J'g^{e}$로 보내는 사상은 선형이므로, [[square-integral-completion|적분 내적을 준 연속함수의 공간의 완비화]]의 (4)에 의해 모든 $g$에서 $R(Jg) = J'g^{e}$인 유계 작용소 $R : \mathbf{L}^2([0, \pi]) \to \mathbf{L}^2([-\pi, \pi])$가 있다. $\xi = Jg$이면
$$
\begin{aligned}
\lVert R\xi \rVert &= \sqrt{2}\,\lVert \xi \rVert, \\
\langle R\xi, J'c_k' \rangle &= 2\langle \xi, Jc_k \rangle, \\
\langle R\xi, J's_k' \rangle &= 0
\end{aligned}
$$
이다. 둘째 등식은 $g^{e}c_k'$이 짝함수라는 것, 셋째 등식은 $g^{e}s_k'$이 홀함수라는 것과 짝함수와 홀함수의 (3)에서 나온다. 세 등식의 양변은 $\xi$에 대하여 연속이고 $Jg$ 전체는 조밀하므로, 세 등식은 모든 $\xi \in \mathbf{L}^2([0, \pi])$에서 성립한다([[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (1)).

*기저.* $\xi \in E^\perp$이면 둘째와 셋째 등식에 의해 $R\xi$는 $J'c_k'$($k \ge 0$), $J's_k'$($k \ge 1$)과 모두 직교한다. 이들의 스칼라배가 $\mathbf{L}^2([-\pi, \pi])$의 정규직교 기저를 이루므로 $R\xi = 0$이고, 첫째 등식에 의해 $\xi = 0$이다. [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1)에 의해 $E$는 정규직교 기저이다.

**2.** 덧셈정리([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2))에 의해
$$
\begin{aligned}
&2 \sin x \cos(kx) \\
&\quad = \sin((k + 1)x) - \sin((k - 1)x)
\end{aligned}
$$
이고, $j \ge 1$이면 $\int_0^\pi \sin(jx)\,dx = \frac{1 - (-1)^j}{j}$이다. $k = 0$이면 적분은 $2$이고 $k = 1$이면 $0$이다. $k \ge 2$이면
$$
\begin{aligned}
&\int_0^\pi \sin x \cos(kx)\,dx \\
&\quad = \frac{1 + (-1)^k}{2}\Bigl( \frac{1}{k + 1} - \frac{1}{k - 1} \Bigr) \\
&\quad = -\frac{1 + (-1)^k}{k^2 - 1}
\end{aligned}
$$
이다. 그래서 계수는 $\frac{1}{\sqrt{\pi}}Jc_0$에서 $\frac{2}{\sqrt{\pi}}$, $k$가 홀수이면 $0$, $k = 2m$이면
$$
-\sqrt{\tfrac{2}{\pi}} \cdot \frac{2}{4m^2 - 1}
$$
이다. $\int_0^\pi (\sin x)^2\,dx = \frac{\pi}{2}$이므로 정규직교 기저의 (1)의 (e)에 의해
$$
\frac{\pi}{2} = \frac{4}{\pi} + \frac{8}{\pi} \sum_{m=1}^{\infty} \frac{1}{(4m^2 - 1)^2}
$$
이다. 정리하면 $\sum_{m=1}^{\infty} \frac{1}{(4m^2 - 1)^2} = \frac{\pi^2 - 8}{16}$이다. 이 수는 약 $0.11685$이고 첫 항은 $\frac{1}{9}$이다.
:::

:::exercise[약하게 수렴하는 수열의 평균]
$H$가 $\mathbb{K}$ 위의 힐베르트 공간이고, $H$의 수열 $(x_n)$이 $x$로 약하게 수렴하며, $B \ge 0$이 모든 $n$에서 $\lVert x_n \rVert \le B$라 하자.

1. 첨자열 $r$이 있어 모든 자연수 $N$에서
   $$
   \begin{aligned}
   &\Bigl\lVert x - \frac{1}{N} \sum_{j=1}^{N} x_{r(j)} \Bigr\rVert \\
   &\quad \le \sqrt{\frac{4B^2 + 2}{N}}
   \end{aligned}
   $$
   임을 보여라. $r$은 아무것도 고르지 않고 식으로 정하라.
2. $K$가 $H$의 닫힌 볼록집합이고 모든 $x_n$이 $K$에 들면 $x \in K$임을 1로 보여라.
:::

:::solution
**1.** $z_n = x_n - x$로 둔다. [[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 (3)에 의해 $\lVert x \rVert \le B$이므로 $\lVert z_n \rVert \le 2B$이고, 같은 항목의 (1)의 (ii)에 의해 $(z_n)$은 $0_H$로 약하게 수렴한다.

$r(1) = 1$로 두고, $r(1), \dots, r(j)$가 정해지면 $r(j + 1)$을
$$
|\langle z_n, z_{r(i)} \rangle| \le \tfrac{1}{j} \quad (1 \le i \le j)
$$
이고 $n > r(j)$인 자연수 $n$ 가운데 가장 작은 것으로 정한다. $i$마다 $(\langle z_n, z_{r(i)} \rangle)$이 $0$으로 수렴하고 $i$는 유한 개이므로 그런 $n$이 있다. 가장 작은 것을 취하므로 $r$은 수열 $(x_n)$만으로 정해지는 첨자열이다([[recursion-theorem|재귀 정리]]).

이제 $\lVert \sum_{j=1}^{N} z_{r(j)} \rVert^2$을 전개한다. 같은 번호의 항은 $N$개이고 하나가 $4B^2$ 이하이다. 다른 번호의 항은 번호가 큰 쪽을 $j + 1$로 두어 묶으면
$$
\begin{aligned}
&\Bigl\lVert \sum_{j=1}^{N} z_{r(j)} \Bigr\rVert^2 \\
&\ \le 4B^2N \\
&\quad + 2\sum_{j=1}^{N-1} \sum_{i=1}^{j} |\langle z_{r(j+1)}, z_{r(i)} \rangle| \\
&\ \le 4B^2N + 2\sum_{j=1}^{N-1} j \cdot \tfrac{1}{j} \\
&\ \le (4B^2 + 2)N
\end{aligned}
$$
이다. $N^2$으로 나누고 제곱근을 취하면 된다. $\frac{1}{N}\sum_{j=1}^{N} z_{r(j)}$는 $x_{r(j)}$들의 평균에서 $x$를 뺀 것이기 때문이다.

**2.** $K$가 볼록하므로 $\frac{1}{N}\sum_{j=1}^{N} x_{r(j)}$는 $K$의 점이다. $N$에 대한 귀납으로, $N + 1$개의 평균은 $N$개의 평균에 $\frac{N}{N+1}$을, $x_{r(N+1)}$에 $\frac{1}{N+1}$을 곱해 더한 것이다. 1에 의해 이 점들은 $x$로 노름으로 수렴하고 $K$는 닫혀 있으므로 $x \in K$이다.
:::

:::exercise[부분수열을 잡지 않은 평균의 반례]
$\ell^2(\mathbb{N})$에서, $2^{k-1} \le n < 2^k$인 자연수 $k$에 대하여 $x_n = e_k$로 수열 $(x_n)$을 정한다. 곧 $e_1$이 한 번, $e_2$가 두 번, $e_3$이 네 번 차례로 나온다. $A_N = \frac{1}{N}\sum_{n=1}^{N} x_n$이라 하자.

1. $(x_n)$은 $0$으로 약하게 수렴함을 보여라.
2. $N = 2^m - 1$일 때 $\lVert A_N \rVert$을 구하고, $(A_N)$이 $0$으로 노름으로 수렴하지 않음을 보여라.
3. $r(j) = 2^{j-1}$인 부분수열의 평균은 어떤가?
:::

:::solution
**1.** $y \in \ell^2(\mathbb{N})$이고 $\varepsilon > 0$이라 하자. $y(k)$는 $0$으로 수렴하므로([[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (1), (6)) $k \ge k_0$이면 $|y(k)| < \varepsilon$인 자연수 $k_0$이 있다. $n \ge 2^{k_0 - 1}$이면 $x_n = e_k$인 $k$는 $k_0$ 이상이므로 $|\langle x_n, y \rangle| = |y(k)| < \varepsilon$이다.

**2.** $N = 2^m - 1$이면 $n \le N$에서 $e_k$($1 \le k \le m$)가 $2^{k-1}$번씩 나온다. 따라서
$$
\begin{aligned}
\lVert A_N \rVert^2 &= \frac{1}{(2^m - 1)^2} \sum_{k=1}^{m} 4^{k-1} \\
&= \frac{4^m - 1}{3(2^m - 1)^2} \\
&= \frac{2^m + 1}{3(2^m - 1)}
\end{aligned}
$$
이다. 이 수는 언제나 $\frac{1}{3}$보다 크므로 $\lVert A_N \rVert > \frac{1}{\sqrt{3}}$이다. 이런 $N$이 얼마든지 크게 있으므로 $(A_N)$은 $0$으로 노름으로 수렴하지 않는다.

$(A_N)$이 다른 벡터로 노름으로 수렴하는 일도 없다. $(\langle x_n, y \rangle)$이 $0$으로 수렴하므로 그 평균 $(\langle A_N, y \rangle)$도 $0$으로 수렴한다. 그래서 $(A_N)$은 $0$으로 약하게 수렴하고, 노름으로 수렴한다면 극한은 $0$이어야 한다([[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 (1), (2)).

**3.** $x_{r(j)} = e_j$이므로 평균의 노름은
$$
\frac{1}{N}\Bigl\lVert \sum_{j=1}^{N} e_j \Bigr\rVert = \frac{1}{\sqrt{N}}
$$
이고 $0$으로 수렴한다. 앞 문제에서 부분수열을 잡는 까닭은 같은 벡터가 여러 번 되풀이되는 일을 막는 데 있다.
:::
