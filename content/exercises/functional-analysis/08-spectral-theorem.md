---
written_by: Claude
status: reviewed
sources:
  - ref: thill-normed-star-algebras
    loc: "(19.20) (p.69) — 문제 '양의 작용소의 역과 제곱근의 순서'의 1 과 같은 내용(0 ≤ a ≤ b 이고 a 가 가역이면 b^{-1} ≤ a^{-1}. 책은 C*-대수의 원소에서 b^{-1/2}ab^{-1/2} 의 노름으로 보인다)"
added: 2027-01-02
---

:::exercise[두 행 두 열의 행렬에 함수를 대입하기]
$\mathbb{C}^2$에서 $T(x_1, x_2) = (5x_1 + 4x_2, 4x_1 + 5x_2)$라 하자.

1. $\operatorname{Sp}(T)$를 구하고, $f : \operatorname{Sp}(T) \to \mathbb{C}$에 대하여 $f(T)$의 행렬을 $f$의 값으로 나타내라.
2. $\sqrt{T}$의 행렬과 $T$의 스펙트럼 족 $(E_t)$를 구하라.
3. $x = (1, 0)$이 $T$의 순환벡터임을 보이고, $\ell_x(f) = \langle f(T)x, x \rangle$를 $f$의 값으로 나타내라.
:::

:::solution
$T$의 행렬은 실수 성분의 대칭행렬이므로 $T$는 자기수반이다.

**1.** $u = \frac{1}{\sqrt{2}}(1, 1)$, $v = \frac{1}{\sqrt{2}}(1, -1)$이라 하면 $Tu = 9u$, $Tv = v$이고 $u$, $v$는 $\mathbb{C}^2$의 정규직교 기저이다. 유한차원이므로 $\operatorname{Sp}(T)$는 고윳값 전체, 곧 $\{1, 9\}$이다. $u$와 $v$의 배수 전체로의 직교사영을 $Q_9$, $Q_1$이라 하면 그 행렬은
$$
\begin{aligned}
Q_9 &= \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}, \\
Q_1 &= \frac{1}{2}\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}
\end{aligned}
$$
이다. [[continuous-functional-calculus-for-self-adjoint-operators|자기수반작용소의 연속 함수 계산]]의 (5)에 의해 $f(T)u = f(9)u$이고 $f(T)v = f(1)v$이다. 따라서 $f(T) = f(1)Q_1 + f(9)Q_9$이고, 그 행렬은
$$
\frac{1}{2}\begin{pmatrix} f(9) + f(1) & f(9) - f(1) \\ f(9) - f(1) & f(9) + f(1) \end{pmatrix}
$$
이다.

**2.** $\operatorname{Sp}(T)$의 원소가 $0$ 이상이므로 연속 함수 계산의 (3)에 의해 $T$는 양의 작용소이다. $f(\lambda) = \sqrt{\lambda}$를 대입한 $f(T)$는 같은 정리의 (2)와 (3)에 의해 양의 작용소이고 제곱이 $T$이므로, [[square-root-and-polar-decomposition|양의 작용소의 제곱근과 극분해]]의 (1)에 의해 $\sqrt{T} = f(T)$이다. $f(1) = 1$, $f(9) = 3$을 넣으면 $\sqrt{T}$의 행렬은
$$
\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}
$$
이다.

[[spectral-theorem-for-bounded-self-adjoint-operators|유계 자기수반작용소의 스펙트럼 정리]]의 (6)을 기저 $\{u, v\}$에 쓰면 $E_t$는 고윳값이 $t$ 이하인 기저 벡터로의 사영을 더한 것이다. 따라서 $t < 1$이면 $E_t = o$, $1 \le t < 9$이면 $E_t = Q_1$, $t \ge 9$이면 $E_t$는 항등함수이다.

**3.** $Tx = (5, 4)$와 $x = (1, 0)$은 일차독립이므로 $H_x = \mathbb{C}^2$이고 $x$는 순환벡터이다. $\langle f(T)x, x \rangle$는 $f(T)$의 행렬의 $(1, 1)$ 성분이므로
$$
\ell_x(f) = \frac{f(1) + f(9)}{2}
$$
이다.
:::

:::exercise[코사인의 일차결합으로 근사할 수 있는 함수]
$0$ 이상인 정수 $k$에 대한 함수 $\cos(kx)$들의 실계수 일차결합 전체를 $\mathcal{C}$라 하자.

1. $\mathcal{C}$의 원소를 $[0, \pi]$로 제한한 것 전체가 $C([0, \pi], \mathbb{R})$에서 조밀함을 보여라.
2. $C([0, 2\pi], \mathbb{R})$에서 $\mathcal{C}$의 원소를 $[0, 2\pi]$로 제한한 것 전체의 폐포를 구하라.
:::

:::solution
**1.** $\mathcal{C}$는 부분공간이고 $k = 0$인 함수는 상수함수 $1$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)과 (2)를 더하면 $0$ 이상인 정수 $j \ge k$에서
$$
\begin{aligned}
&\cos(jx)\cos(kx) \\
&\quad = \frac{1}{2}\bigl(\cos((j + k)x) \\
&\qquad\quad + \cos((j - k)x)\bigr)
\end{aligned}
$$
이므로 $\mathcal{C}$는 곱에 닫혀 있다. $\cos$는 [[inverse-cosine|아크코사인]]의 (1)에 의해 $[0, \pi]$에서 단사이므로 $\mathcal{C}$는 $[0, \pi]$의 점을 가른다. [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (3)에 의해 제한한 함수 전체는 $C([0, \pi], \mathbb{R})$에서 조밀하다.

**2.** 답은
$$
\begin{aligned}
\mathcal{D} = \{&f \in C([0, 2\pi], \mathbb{R}) : \\
&\text{모든 } x \in [0, 2\pi] \text{에서} \\
&f(2\pi - x) = f(x)\}
\end{aligned}
$$
이다.

[[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)와 $\cos(-y) = \cos y$에 의해 $\cos(k(2\pi - x)) = \cos(kx)$이므로 제한한 함수는 모두 $\mathcal{D}$의 원소이다. $x$마다 등식 $f(2\pi - x) = f(x)$는 고른 극한에서도 지켜지므로 $\mathcal{D}$는 닫힌집합이고, 폐포는 $\mathcal{D}$에 포함된다.

거꾸로 $f \in \mathcal{D}$이고 $\varepsilon > 0$이라 하자. 1에 의해 모든 $x \in [0, \pi]$에서 $|f(x) - g(x)| < \varepsilon$인 $g \in \mathcal{C}$가 있다. $x \in [\pi, 2\pi]$이면 $2\pi - x \in [0, \pi]$이고 $f(x) - g(x) = f(2\pi - x) - g(2\pi - x)$이므로 여기서도 절댓값이 $\varepsilon$보다 작다. 따라서 $f$는 폐포의 원소이다. $[0, 2\pi]$에서는 $\mathcal{C}$가 $x$와 $2\pi - x$를 가르지 못하므로 1과 달리 전체가 나오지 않는다.
:::

:::exercise[직교사영에 가까운 자기수반작용소]
$H \ne \{0_H\}$가 $\mathbb{K}$ 위의 힐베르트 공간이고 $A \in \mathscr{L}(H)$는 자기수반이며 $\delta = \lVert A^2 - A \rVert_{\mathrm{op}} < \frac{1}{4}$이라 하자.

1. $\lVert P - A \rVert_{\mathrm{op}} \le 2\delta$이고 $A$와 교환하는 직교사영 $P$가 있음을 보여라.
2. $A$와 교환하고 $\lVert Q - A \rVert_{\mathrm{op}} < \frac{1}{2}$인 직교사영 $Q$는 1의 $P$뿐임을 보여라.
:::

:::solution
**1.** $\lambda \in \operatorname{Sp}(A)$라 하자. $\lambda$는 실수이고, [[continuous-functional-calculus-for-self-adjoint-operators|자기수반작용소의 연속 함수 계산]]의 (1)을 $p = X^2 - X$에 쓰면 $|\lambda^2 - \lambda| \le \delta$이다. 따라서
$$
\begin{aligned}
\Bigl(\lambda - \frac{1}{2}\Bigr)^2 &= \lambda^2 - \lambda + \frac{1}{4} \\
&\ge \frac{1}{4} - \delta > 0
\end{aligned}
$$
이고 $\lambda \ne \frac{1}{2}$이다. 그러므로 $\lambda < \frac{1}{2}$에서 $0$, $\lambda > \frac{1}{2}$에서 $1$인 함수 $f$는 $\operatorname{Sp}(A)$에서 연속이다. $P = f(A)$라 하자.

$f$는 실수값이고 $f^2 = f$이므로 연속 함수 계산의 (2)와 (3)에 의해 $P^* = P$이고 $P^2 = P$이다. [[self-adjoint-operator|자기수반작용소]]의 (8)에 의해 $P$는 직교사영이다. $P$는 연속 함수 계산의 (2)에 의해 $A$와 교환한다.

$\lambda \in \operatorname{Sp}(A)$이고 $\lambda < \frac{1}{2}$이면 $|1 - \lambda| > \frac{1}{2}$이므로 $|f(\lambda) - \lambda| = |\lambda| \le 2|\lambda||1 - \lambda| \le 2\delta$이다. $\lambda > \frac{1}{2}$이면 $|\lambda| > \frac{1}{2}$이므로 $|f(\lambda) - \lambda| = |1 - \lambda| \le 2|\lambda||1 - \lambda| \le 2\delta$이다. 연속 함수 계산의 (2)에 의해 $\lVert P - A \rVert_{\mathrm{op}} \le 2\delta$이다.

**2.** $Q$가 그런 직교사영이라 하자. $Q$는 $A$와 교환하므로 연속 함수 계산의 (4)의 (i)에 의해 $P = f(A)$와 교환한다. $D = P - Q$라 하면
$$
\begin{aligned}
\lVert D \rVert_{\mathrm{op}} &\le \lVert P - A \rVert_{\mathrm{op}} + \lVert A - Q \rVert_{\mathrm{op}} \\
&< 2\delta + \frac{1}{2} < 1
\end{aligned}
$$
이다. $PQ = QP$이므로 $D^2 = P + Q - 2PQ$이고
$$
\begin{aligned}
D^3 &= (P + Q - 2PQ)(P - Q) \\
&= P - Q = D
\end{aligned}
$$
이다. $D$는 자기수반이므로 자기수반작용소의 (5)에 의해 $\lVert D \rVert_{\mathrm{op}}^3 = \lVert D^3 \rVert_{\mathrm{op}} = \lVert D \rVert_{\mathrm{op}}$이다. $\lVert D \rVert_{\mathrm{op}} < 1$이므로 $\lVert D \rVert_{\mathrm{op}} = 0$이고 $Q = P$이다.
:::

:::exercise[정규작용소의 거듭제곱의 평균]
$H \ne \{0_H\}$가 복소 힐베르트 공간이고 $T \in \mathscr{L}(H)$는 정규이며 $\lVert T \rVert_{\mathrm{op}} \le 1$이라 하자. 자연수 $n$마다
$$
A_n = \frac{1}{n}\bigl(i_H + T + \dots + T^{n-1}\bigr)
$$
이라 한다.

1. $\operatorname{Sp}(T) - \{1\}$이 닫힌집합이면 $(A_n)$이 작용소 노름으로 $\operatorname{Ker}(i_H - T)$로의 직교사영에 수렴함을 보여라.
2. $\operatorname{Sp}(T) - \{1\}$이 닫힌집합이 아니면 $(A_n)$이 작용소 노름으로 수렴하지 않음을 보여라.
3. $\ell^2(\mathbb{N})$에서 $a(k) = \exp(i/k)$일 때 $T = \mathsf{M}_a$의 $(A_n)$은 작용소 노름으로 수렴하는가?
:::

:::solution
$K = \operatorname{Sp}(T)$라 하고 $g_n(z) = \frac{1}{n}(1 + z + \dots + z^{n-1})$이라 하자. [[functional-calculus-for-normal-operators|정규작용소의 함수 계산]]의 (1)에 의해 $A_n = g_n(T)$이고, $C(K, \mathbb{C})$에서 $f$를 $f(T)$로 보내는 사상은 선형이고 노름을 보존한다. $K$의 원소는 $|z| \le 1$을 만족한다. $g_n(1) = 1$이고, $z \in K$, $z \ne 1$이면
$$
\begin{aligned}
|g_n(z)| &= \Bigl| \frac{1 - z^n}{n(1 - z)} \Bigr| \\
&\le \frac{2}{n|1 - z|}
\end{aligned}
$$
이다.

**1.** $1$에서 $1$이고 $K - \{1\}$에서 $0$인 $K$ 위의 함수를 $e$라 하자. $K - \{1\}$이 닫힌집합이므로 $e$는 연속이다.

*$e(T)$는 $\operatorname{Ker}(i_H - T)$로의 직교사영이다.* $1 \in K$이면 정규작용소의 함수 계산의 (3)의 (ii)이다. $1 \notin K$이면 $i_H - T$가 가역이므로 $\operatorname{Ker}(i_H - T) = \{0_H\}$이고, $e = 0$이므로 $e(T) = o$이다.

*수렴.* $K - \{1\} = \emptyset$이면 모든 $n$에서 $g_n = e$이므로 $A_n = e(T)$이다. $K - \{1\} \ne \emptyset$이면 이것은 $1$을 원소로 갖지 않는 닫힌집합이므로 $1$과의 거리 $\eta$가 양수이다. $K - \{1\}$에서 $|g_n| \le \frac{2}{n\eta}$이고 $1 \in K$이면 $g_n(1) = e(1)$이므로
$$
\begin{aligned}
\lVert A_n - e(T) \rVert_{\mathrm{op}} &= \lVert g_n - e \rVert_\infty \\
&\le \frac{2}{n\eta}
\end{aligned}
$$
이다. 오른쪽은 $0$으로 수렴한다.

**2.** $K$는 닫힌집합이므로 $K - \{1\}$이 닫힌집합이 아니면 $1 \in K$이고 $1$은 $K - \{1\}$의 폐포의 원소이다. $(A_n)$이 작용소 노름으로 수렴한다고 하자. 그러면 $\lVert g_n - g_m \rVert_\infty = \lVert A_n - A_m \rVert_{\mathrm{op}}$이므로 $(g_n)$은 바나흐 공간 $C(K, \mathbb{C})$의 코시 수열이고 어떤 연속함수 $g$로 고르게 수렴한다. 점마다의 극한을 보면 $g(1) = 1$이고 $K - \{1\}$의 모든 점에서 $g = 0$이다. $1$의 모든 근방에 $K - \{1\}$의 점이 있으므로 $g$는 $1$에서 연속이 아니다. 모순이다.

**3.** 수렴하지 않는다. [[unitary-and-normal-operators|유니터리 사상의 수반과 정규작용소]]의 (4)의 (iii)에 의해 $T$는 정규이고, $|a(k)| = 1$이므로 $\lVert T \rVert_{\mathrm{op}} = 1$이다. 모든 $a(k)$는 $T$의 고윳값이므로 $K$의 원소이다. $0 < \frac{1}{k} \le 1 < 2\pi$이므로 $a(k) \ne 1$이고, $k$가 커지면 $a(k)$는 $1$로 수렴한다. 따라서 $1$은 $K - \{1\}$의 폐포에 들고 $K - \{1\}$은 닫힌집합이 아니다. 2를 쓴다.
:::

:::exercise[서로 다른 수를 곱하는 작용소의 순환벡터]
$a : \mathbb{N} \to \mathbb{R}$가 유계이고 $m \ne n$이면 $a(m) \ne a(n)$이라 하자. $H = \ell^2(\mathbb{N})$에서 $T = \mathsf{M}_a$라 한다.

1. $x \in H$가 만드는 순환 부분공간이
   $$
   \begin{aligned}
   H_x = \{&y \in H : x(n) = 0 \text{인} \\
   &\text{모든 } n \text{에서 } y(n) = 0\}
   \end{aligned}
   $$
   임을 보여라. $x$가 $T$의 순환벡터인 것은 언제인가?
2. $R \in \mathscr{L}(H)$가 $T$와 교환하는 것은 정확히 $R = \mathsf{M}_b$인 $b \in \ell^\infty(\mathbb{N})$이 있을 때임을 보여라.
3. $a(m) = a(n)$인 서로 다른 $m$, $n$이 있으면 $T$에 순환벡터가 없음을 보여라.
:::

:::solution
$a$가 실수값이므로 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 (8)에 의해 $T$는 자기수반이다.

**1.** 오른쪽 집합을 $M$이라 하자. $M$은 $x$를 원소로 갖는 $T$-불변인 닫힌 부분공간이므로 [[cyclic-vectors-and-multiplication-form|순환벡터와 곱셈 꼴]]의 (1)에 의해 $H_x \subseteq M$이다. $H_x = M$임을 보이려면, $y \in M$이 $H_x$의 모든 원소와 직교할 때 $y = 0_H$임을 보이면 된다. 그러면 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (5)를 힐베르트 공간 $M$과 그 닫힌 부분공간 $H_x$에 쓸 수 있다.

$y$가 그러하다고 하고 $c(n) = x(n)\overline{y(n)}$이라 하자. [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (2)에 의해 $c$는 절대합가능하다. $x(m) = 0$인 $m$에서는 $y \in M$이므로 $y(m) = 0$이다. $x(m) \ne 0$인 $m$을 잡고 $c(m) = 0$임을 보이자.

자연수 $j$마다 $f_j(t) = \max\{0, 1 - j|t - a(m)|\}$라 하면 $f_j$는 연속이고 $0 \le f_j \le 1$이며 $f_j(a(m)) = 1$이다. 순환벡터와 곱셈 꼴의 (1)에 의해 $f_j(T)x \in H_x$이다. $e_n$은 $a(n)$에 대한 고유벡터이므로 [[continuous-functional-calculus-for-self-adjoint-operators|자기수반작용소의 연속 함수 계산]]의 (5)와 (3)에 의해
$$
\begin{aligned}
(f_j(T)x)(n) &= \langle f_j(T)x, e_n \rangle \\
&= \langle x, f_j(T)e_n \rangle \\
&= f_j(a(n))\,x(n)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
0 &= \langle f_j(T)x, y \rangle \\
&= \sum_{n=1}^{\infty} f_j(a(n))\,c(n)
\end{aligned}
$$
이다.

$\varepsilon > 0$이라 하고 $\sum_{n > N} |c(n)| < \varepsilon$인 $N \ge m$을 잡자. $n \le N$이고 $n \ne m$인 유한 개의 $n$에서 $a(n) \ne a(m)$이므로, 어떤 $j$에서는 그런 모든 $n$에서 $f_j(a(n)) = 0$이다. 이 $j$를 위의 등식에 넣으면 $|c(m)| \le \sum_{n > N} |c(n)| < \varepsilon$이다. $\varepsilon$은 아무 양의 실수이므로 $c(m) = 0$이고, $x(m) \ne 0$이므로 $y(m) = 0$이다. 곧 $y = 0_H$이다.

$M = H$인 것은 정확히 모든 $n$에서 $x(n) \ne 0$일 때이다. 따라서 $x$가 순환벡터인 것은 정확히 모든 좌표가 $0$이 아닐 때이고, $x(n) = 2^{-n}$이 그 하나이다.

**2.** [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (1)의 (ii)에 의해 $\mathsf{M}_b$는 $T$와 교환한다. 거꾸로 $RT = TR$이라 하자. $TRe_n = RTe_n = a(n)Re_n$이므로 $Re_n$은 $Ty = a(n)y$인 벡터이다. $a$의 값이 서로 다르므로 같은 항목의 (3)에 의해 $Re_n = b(n)e_n$인 스칼라 $b(n)$이 있다. $|b(n)| = \lVert Re_n \rVert \le \lVert R \rVert_{\mathrm{op}}$이므로 $b \in \ell^\infty(\mathbb{N})$이다. $R$와 $\mathsf{M}_b$는 모든 $e_n$에서 값이 같으므로 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (5)의 (i)에 의해 $R = \mathsf{M}_b$이다.

**3.** $e_m$과 $e_n$이 둘 다 $a(m)$에 대한 고유벡터이므로 그 고유공간은 $2$차원 이상이다. 순환벡터와 곱셈 꼴의 (6)의 (i)에 의해 순환벡터가 없다.
:::

:::exercise[양의 작용소의 역과 제곱근의 순서]
$H$가 $\mathbb{K}$ 위의 힐베르트 공간이고 $A, B \in \mathscr{L}(H)$가 $o \le A \le B$를 만족한다고 하자.

1. $A$가 가역이면 $B$도 가역이고 $B^{-1} \le A^{-1}$임을 보여라.
2. $\sqrt{A} \le \sqrt{B}$임을 보여라. $A$가 가역이라고 가정하지 않는다.
:::

:::solution
$H = \{0_H\}$이면 작용소가 $o$ 하나뿐이므로 $H \ne \{0_H\}$라 하자.

**1.** $A$가 가역이므로 $0 \notin \operatorname{Sp}(A)$이고, [[continuous-functional-calculus-for-self-adjoint-operators|자기수반작용소의 연속 함수 계산]]의 (3)에 의해 $\operatorname{Sp}(A)$의 원소는 $0$ 이상이다. $\operatorname{Sp}(A)$는 콤팩트이므로 최솟값 $m > 0$이 있다. [[spectrum-of-a-self-adjoint-operator|자기수반작용소의 스펙트럼]]의 (5)에 의해 모든 $x$에서
$$
\langle Bx, x \rangle \ge \langle Ax, x \rangle \ge m\lVert x \rVert^2
$$
이다. 같은 정리의 (5)에 의해 $\operatorname{Sp}(B)$의 원소는 $m$ 이상이므로 $0 \notin \operatorname{Sp}(B)$이고 $B$는 가역이다.

$S = \sqrt{A}$, $R = \sqrt{B}$라 하자. $S^2 = A$가 가역이므로 $S$도 가역이고 $(S^{-1})^2 = A^{-1}$이다. $R$도 그러하다. 가역인 자기수반작용소의 역은 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 (6)에 의해 자기수반이다. 모든 $x$에서
$$
\begin{aligned}
\lVert Sx \rVert^2 &= \langle Ax, x \rangle \\
&\le \langle Bx, x \rangle = \lVert Rx \rVert^2
\end{aligned}
$$
이므로 $x = R^{-1}y$를 넣으면 $\lVert SR^{-1}y \rVert \le \lVert y \rVert$이다. 곧 $C = SR^{-1}$은 $\lVert C \rVert_{\mathrm{op}} \le 1$이고, 수반작용소의 (3)에 의해 $C^* = R^{-1}S$도 $\lVert C^* \rVert_{\mathrm{op}} \le 1$이다. $x \in H$에 대하여 $y = S^{-1}x$라 하면
$$
\begin{aligned}
\langle B^{-1}x, x \rangle &= \lVert R^{-1}x \rVert^2 \\
&= \lVert R^{-1}Sy \rVert^2 \le \lVert y \rVert^2 \\
&= \lVert S^{-1}x \rVert^2 = \langle A^{-1}x, x \rangle
\end{aligned}
$$
이다. 따라서 $B^{-1} \le A^{-1}$이다.

**2.** $S = \sqrt{A}$, $R = \sqrt{B}$, $D = R - S$라 하자. $D$는 자기수반이다. $\lambda = \min \operatorname{Sp}(D)$라 하면 자기수반작용소의 스펙트럼의 (5)에 의해 $\lambda \ge 0$임을 보이면 된다. $\lambda < 0$이라 가정하자.

$\varepsilon > 0$이라 하자. 자기수반작용소의 스펙트럼의 (1)에 의해 $\lVert x \rVert = 1$이고 $\lVert Dx - \lambda x \rVert < \varepsilon$인 $x \in H$가 있다. $r = Dx - \lambda x$라 하자. 임의의 $u, v \in H$에서 $\lVert u \rVert^2 - \lVert v \rVert^2 = \operatorname{Re}\langle u - v, u + v \rangle$이므로, $u = Rx$와 $v = Sx$에 쓰고 $c = \lVert R \rVert_{\mathrm{op}} + \lVert S \rVert_{\mathrm{op}}$로 두면
$$
\begin{aligned}
0 &\le \langle Bx, x \rangle - \langle Ax, x \rangle \\
&= \lVert Rx \rVert^2 - \lVert Sx \rVert^2 \\
&= \operatorname{Re}\langle \lambda x + r, (R + S)x \rangle \\
&\le \lambda\langle (R + S)x, x \rangle + \varepsilon c
\end{aligned}
$$
이다.

한편 $R \ge o$이므로
$$
\begin{aligned}
\langle Sx, x \rangle &= \langle Rx, x \rangle - \langle Dx, x \rangle \\
&\ge -\lambda - \operatorname{Re}\langle r, x \rangle \\
&\ge |\lambda| - \varepsilon
\end{aligned}
$$
이고 $\langle (R + S)x, x \rangle \ge \langle Sx, x \rangle \ge |\lambda| - \varepsilon$이다. $\lambda < 0$이므로 이것을 앞의 부등식에 넣으면
$$
0 \le -|\lambda|(|\lambda| - \varepsilon) + \varepsilon c,
$$
곧 $\lambda^2 \le \varepsilon(|\lambda| + c)$이다. $\lambda$와 $c$는 $\varepsilon$과 관계없고 $\varepsilon$은 아무 양의 실수이므로 $\lambda = 0$이다. 이것은 $\lambda < 0$에 어긋난다. 따라서 $\lambda \ge 0$이고 $\sqrt{A} \le \sqrt{B}$이다.
:::

:::exercise[닮은 두 정규작용소]
$H_1$, $H_2$가 $\{0\}$이 아닌 복소 힐베르트 공간이고 $T_1 \in \mathscr{L}(H_1)$, $T_2 \in \mathscr{L}(H_2)$라 하자. $X \in \mathscr{L}(H_1, H_2)$는 전단사이고 $X^{-1}$은 유계이며 $XT_1 = T_2X$이다.

1. $T_1$과 $T_2$가 정규이면 $UT_1 = T_2U$인 전사인 유니터리 사상 $U : H_1 \to H_2$가 있음을 보여라.
2. $T_1$과 $T_2$가 정규라는 가정을 빼면 1의 결론이 성립하지 않을 수 있음을 $H_1 = H_2 = \mathbb{C}^2$에서 보여라.
:::

:::solution
**1.** [[functional-calculus-for-normal-operators|정규작용소의 함수 계산]]의 (7)의 (i)에 의해 $XT_1^* = T_2^*X$이다. 양쪽의 수반작용소를 취하면 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 (2)에 의해 $T_1X^* = X^*T_2$이다. 따라서
$$
\begin{aligned}
X^*X\,T_1 &= X^*T_2X \\
&= T_1X^*X
\end{aligned}
$$
이다. 곧 $T_1$은 $X^*X$와 교환한다. [[square-root-and-polar-decomposition|양의 작용소의 제곱근과 극분해]]의 (1)과 (2)에 의해 $T_1$은 $|X| = \sqrt{X^*X}$와도 교환한다.

같은 정리의 (4)의 (iii)에 의해 $|X|$는 전단사이고 그 역이 유계이며 $U = X|X|^{-1}$은 전사인 유니터리 사상이다. $T_1|X| = |X|T_1$의 양쪽에 $|X|^{-1}$을 왼쪽과 오른쪽에서 곱하면 $|X|^{-1}T_1 = T_1|X|^{-1}$이다. 그러므로
$$
\begin{aligned}
UT_1 &= X|X|^{-1}T_1 = XT_1|X|^{-1} \\
&= T_2X|X|^{-1} = T_2U
\end{aligned}
$$
이다.

**2.** $T_1(x_1, x_2) = (x_2, 0)$, $T_2(x_1, x_2) = (2x_2, 0)$, $X(x_1, x_2) = (2x_1, x_2)$라 하자. $X$는 전단사이고
$$
\begin{aligned}
XT_1(x_1, x_2) &= X(x_2, 0) \\
&= (2x_2, 0), \\
T_2X(x_1, x_2) &= T_2(2x_1, x_2) \\
&= (2x_2, 0)
\end{aligned}
$$
이므로 $XT_1 = T_2X$이다. $U$가 전사인 유니터리 사상이고 $UT_1 = T_2U$이면 $T_2 = UT_1U^{-1}$이고 $U$와 $U^{-1}$이 노름을 보존하므로 $\lVert T_2 \rVert_{\mathrm{op}} = \lVert T_1 \rVert_{\mathrm{op}}$이어야 한다. 그러나 $\lVert T_1 \rVert_{\mathrm{op}} = 1$이고 $\lVert T_2 \rVert_{\mathrm{op}} = 2$이므로 그런 $U$는 없다. $T_1T_1^*$는 $(x_1, x_2)$를 $(x_1, 0)$으로, $T_1^*T_1$은 $(0, x_2)$로 보내므로 $T_1$은 실제로 정규가 아니다.
:::
