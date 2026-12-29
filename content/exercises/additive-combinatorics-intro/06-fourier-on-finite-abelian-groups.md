---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[법 8의 정수의 네 원소짜리 집합]
$G = \mathbb{Z}_8$, $A = \{[0], [1], [4], [5]\}$라 하자. $\lambda_r$는 $\lambda_r([k]) = \omega_8^{rk}$인 지표이다.

1. $C = \{[0], [1]\}$, $H = \{[0], [4]\}$로 두고 $\chi_A = \chi_C \ast \chi_H$임을 확인하라. 이것으로 $0 \le r \le 7$에서 $\widehat{\chi_A}(\lambda_r)$를 모두 구하라.
2. $\sum_{r=0}^{7} |\widehat{\chi_A}(\lambda_r)|^2$을 계산해 파스발 등식을 확인하라.
3. $E_{+}(A, A)$를 푸리에 계수로 구하고, 합을 직접 세어 확인하라.
:::

:::solution
**1.** $c + h$($c \in C$, $h \in H$)의 네 값 $[0], [4], [1], [5]$는 서로 다르고 $A$의 원소 전부이다. [[parseval-and-convolution-on-finite-abelian-group|유한 아벨군 위의 파스발 등식과 합성곱]]의 (4)에 의해 $(\chi_C \ast \chi_H)(x)$는 $c + h = x$인 쌍의 개수이므로 $x \in A$이면 $1$, 아니면 $0$이다. 곧 $\chi_A = \chi_C \ast \chi_H$이다.

같은 항목의 (2)와 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (3)에 의해
$$
\begin{aligned}
\widehat{\chi_A}(\lambda_r) &= \widehat{\chi_C}(\lambda_r)\,\widehat{\chi_H}(\lambda_r) \\
&= (1 + \omega_8^{-r})(1 + \omega_8^{-4r}) \\
&= (1 + \omega_8^{-r})\bigl(1 + (-1)^r\bigr)
\end{aligned}
$$
이다. $r$가 홀수이면 $0$이다. $\omega_8^2 = i$이므로 짝수인 $r$에서는 다음과 같다.

| $r$ | $0$ | $2$ | $4$ | $6$ |
|---|---|---|---|---|
| $\widehat{\chi_A}(\lambda_r)$ | $4$ | $2 - 2i$ | $0$ | $2 + 2i$ |

$\lambda_6 = \overline{\lambda_2}$이고 두 값은 서로 켤레이다.

**2.** 제곱의 합은 $16 + 8 + 0 + 8 = 32$이고 $|G|\,|A| = 8 \cdot 4 = 32$와 같다.

**3.** [[energy-and-fourier-transform|에너지와 푸리에 변환]]의 (2)에 의해
$$
\begin{aligned}
E_{+}(A, A) &= \frac{4^4 + 8^2 + 8^2}{8} \\
&= \frac{384}{8} = 48
\end{aligned}
$$
이다. 직접 세자. $C$의 두 원소의 합은 $[0]$이 $1$번, $[1]$이 $2$번, $[2]$가 $1$번이고, $H$의 두 원소의 합은 $[0]$과 $[4]$가 $2$번씩이다. $A$의 원소는 $c + h$로 꼭 한 가지로 쓰이므로, $A$의 두 원소의 합에서 표현의 수는 $[0], [4]$가 $2$, $[1], [5]$가 $4$, $[2], [6]$이 $2$이고 $[3], [7]$은 $0$이다. 표현의 수의 합은 $16$이고 제곱의 합은 $4 \cdot 4 + 2 \cdot 16 = 48$이다.
:::

:::exercise[평행이동으로 바뀌지 않는 함수의 계수]
$G$가 덧셈 표기로 쓰는 유한 아벨군이라 하자.

1. $f \in \mathbb{C}^G$이고 $g \in G$라 하자. 모든 $x \in G$에서 $f(x - g) = f(x)$인 것은 정확히 $\widehat{f}(\lambda) \ne 0$인 모든 $\lambda \in \widehat{G}$에서 $\lambda(g) = 1$일 때임을 보여라.
2. $A \subseteq G$이면
   $$
   \begin{aligned}
   &\operatorname{Stab}(A) \\
   &\quad = \{g \in G : \widehat{\chi_A}(\lambda) \ne 0 \text{인} \\
   &\qquad \text{모든 } \lambda \in \widehat{G} \text{에서} \\
   &\qquad \lambda(g) = 1\}
   \end{aligned}
   $$
   임을 보여라. $A = \emptyset$과 $A = G$에서 무엇이 되는지도 말하라.
3. 2를 써서 $\mathbb{Z}_8$에서 $A = \{[0], [1], [4], [5]\}$의 안정자를 구하라.
:::

:::solution
**1.** $x$에서의 값이 $f(x - g)$인 함수를 $f_g$로 쓰자. [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (4)의 (i)에 의해 $\widehat{f_g}(\lambda) = \overline{\lambda(g)}\,\widehat{f}(\lambda)$이다. 같은 항목의 (1)에 의해 $f_g = f$인 것은 정확히 모든 $\lambda \in \widehat{G}$에서
$$
\bigl(\overline{\lambda(g)} - 1\bigr)\widehat{f}(\lambda) = 0
$$
일 때이다. 이 곱이 $0$인 것은 정확히 $\widehat{f}(\lambda) = 0$이거나 $\lambda(g) = 1$일 때이다.

**2.** $\chi_A(x - g) = 1$인 것은 정확히 $x \in g + A$일 때이다. 따라서 모든 $x$에서 $\chi_A(x - g) = \chi_A(x)$인 것은 정확히 $g + A = A$, 곧 $g \in \operatorname{Stab}(A)$일 때이다([[stabilizer-of-a-set|집합의 안정자]]). 1을 $f = \chi_A$에 쓴다.

$A = \emptyset$이면 모든 계수가 $0$이므로 조건이 없고 오른쪽은 $G$이다. $A = G$이면 [[finite-fourier-examples|유한 아벨군의 푸리에 변환의 예]]의 (1)에 의해 $0$이 아닌 계수는 $u_G$에서의 것뿐이고 $u_G(g) = 1$이므로 역시 $G$이다. 둘 다 $\operatorname{Stab}(\emptyset) = \operatorname{Stab}(G) = G$와 맞다.

**3.** 앞 문제의 1에 의해 $0$이 아닌 계수를 갖는 지표는 $\lambda_0$, $\lambda_2$, $\lambda_6$이다. $\lambda_2([k]) = i^k$이고 $\lambda_6([k]) = i^{-k}$이므로 세 값이 모두 $1$인 것은 정확히 $4 \mid k$일 때이다. 따라서 $\operatorname{Stab}(A) = \{[0], [4]\}$이다.
:::

:::exercise[함수와 푸리에 변환이 함께 좁게 모일 수 없다]
$G$가 덧셈 표기로 쓰는 유한 아벨군이고 $f \in \mathbb{C}^G$가 영함수가 아니라 하자.
$$
\begin{aligned}
U &= \{x \in G : f(x) \ne 0\}, \\
V &= \{\lambda \in \widehat{G} : \widehat{f}(\lambda) \ne 0\}
\end{aligned}
$$
로 둔다.

1. $|U|\,|V| \ge |G|$임을 보여라.
2. $H$가 $G$의 부분군이고 $a \in G$이며 $f = \chi_{a + H}$이면 1에서 등호가 성립함을 보여라.
3. $A \subseteq G$가 공집합이 아니고 $\widehat{\chi_A}(\lambda) \ne 0$인 지표가 $k$개이면 $|A| \ge \frac{|G|}{k}$임을 보여라.
:::

:::solution
**1.** $G$는 공집합이 아닌 유한집합이므로 $|f(x)|$의 최댓값 $m$이 있다. $f$가 영함수가 아니므로 $m > 0$이다. [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (5)의 첫 부등식에 의해 모든 $\lambda \in \widehat{G}$에서
$$
|\widehat{f}(\lambda)| \le \sum_{x \in U} |f(x)| \le |U|\,m
$$
이다. $|f(x_0)| = m$인 $x_0$에서 (5)의 둘째 부등식을 쓰면
$$
\begin{aligned}
m &\le \frac{1}{|G|} \sum_{\lambda \in V} |\widehat{f}(\lambda)| \\
&\le \frac{|V|\,|U|\,m}{|G|}
\end{aligned}
$$
이다. 양수 $m$으로 나누고 $|G|$를 곱한다.

**2.** $U = a + H$이므로 $|U| = |H|$이다. [[finite-fourier-examples|유한 아벨군의 푸리에 변환의 예]]의 (2)의 (ii)에 의해 $\widehat{f}(\lambda) \ne 0$인 것은 정확히 $\lambda \in H^{\perp}$일 때이고, (2)의 (i)에 의해 $|V| = |H^{\perp}| = \frac{|G|}{|H|}$이다. 곱은 $|G|$이다.

**3.** $f = \chi_A$로 두면 $A \ne \emptyset$이므로 영함수가 아니고 $U = A$, $|V| = k$이다. 1에 의해 $|A|\,k \ge |G|$이다. $k \ge 1$이므로 나눌 수 있다. 푸리에 변환이 몇 개의 지표에만 모여 있는 집합은 작을 수 없다.
:::

:::exercise[큰 스펙트럼의 두 지표의 곱]
$G$가 덧셈 표기로 쓰는 유한 아벨군이고 $A$가 $G$의 공집합이 아닌 부분집합이라 하자.

1. $0 \le \varepsilon < 1$, $0 \le \varepsilon' < 1$이고 $\lambda \in \Lambda_{1 - \varepsilon}(A)$, $\rho \in \Lambda_{1 - \varepsilon'}(A)$이면
   $$
   |\widehat{\chi_A}(\lambda\rho)| \ge \bigl(1 - 2(\varepsilon + \varepsilon')\bigr)|A|
   $$
   임을 보여라.
2. $\Lambda_1(A)$는 $\widehat{G}$의 부분군임을 보여라.
3. $\lambda \in \Lambda_1(A)$인 것은 정확히 $\lambda$가 $A$ 위에서 상수일 때임을 보여라. 이것으로 $\mathbb{Z}_{12}$에서 $A = \{[1], [4], [10]\}$의 $\Lambda_1(A)$를 구하라.
:::

:::solution
**1.** 절댓값이 $1$인 복소수 $w$를 $w\,\widehat{\chi_A}(\lambda) = |\widehat{\chi_A}(\lambda)|$가 되게 잡는다. 계수가 $0$이 아니면 $w = |\widehat{\chi_A}(\lambda)| / \widehat{\chi_A}(\lambda)$이고, $\varepsilon < 1$이므로 계수는 $0$이 아니다. 같은 방법으로 $\rho$에 대한 $w'$을 잡는다. $a \in A$에서
$$
\begin{aligned}
u_a &= w\,\overline{\lambda(a)}, \\
v_a &= w'\,\overline{\rho(a)}
\end{aligned}
$$
로 두면 $|u_a| = |v_a| = 1$이고, [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (3)에 의해 $\sum_{a \in A} u_a = |\widehat{\chi_A}(\lambda)|$, $\sum_{a \in A} v_a = |\widehat{\chi_A}(\rho)|$이다.

$|z| = 1$이면 $|1 - z|^2 = (1 - z)(1 - \overline{z}) = 2 - 2\operatorname{Re} z$이다. 따라서
$$
\begin{aligned}
\sum_{a \in A} |1 - u_a|^2 &= 2|A| - 2|\widehat{\chi_A}(\lambda)| \\
&\le 2\varepsilon|A|
\end{aligned}
$$
이고, 같은 계산으로 $\sum_{a \in A} |1 - v_a|^2 \le 2\varepsilon'|A|$이다.

$1 - u_a v_a = (1 - u_a) + u_a(1 - v_a)$이고 $|u_a| = 1$이므로 $|1 - u_a v_a| \le |1 - u_a| + |1 - v_a|$이다. 실수 $s$, $t$에서 $(s + t)^2 \le 2s^2 + 2t^2$이므로
$$
\begin{aligned}
\sum_{a \in A} |1 - u_a v_a|^2 &\le 2 \sum_{a \in A} |1 - u_a|^2 \\
&\quad + 2 \sum_{a \in A} |1 - v_a|^2 \\
&\le 4(\varepsilon + \varepsilon')|A|
\end{aligned}
$$
이다. $|u_a v_a| = 1$이므로 왼쪽은 $2|A| - 2\operatorname{Re} \sum_{a \in A} u_a v_a$이고
$$
\begin{aligned}
\sum_{a \in A} u_a v_a &= w w' \sum_{a \in A} \overline{(\lambda\rho)(a)} \\
&= w w'\,\widehat{\chi_A}(\lambda\rho)
\end{aligned}
$$
이다. 복소수의 실수부는 절댓값 이하이므로([[modulus-of-complex-number|복소수의 절댓값]]의 (6))
$$
\begin{aligned}
|\widehat{\chi_A}(\lambda\rho)| &\ge \operatorname{Re}\bigl(w w'\,\widehat{\chi_A}(\lambda\rho)\bigr) \\
&\ge |A| - 2(\varepsilon + \varepsilon')|A|
\end{aligned}
$$
이다.

**2.** [[large-spectrum|큰 스펙트럼]]의 (2)에 의해 $u_G \in \Lambda_1(A)$이고, (3)에 의해 $\lambda \in \Lambda_1(A)$이면 $\lambda^{-1} = \overline{\lambda} \in \Lambda_1(A)$이다. $\lambda, \rho \in \Lambda_1(A)$이면 1을 $\varepsilon = \varepsilon' = 0$으로 써서 $|\widehat{\chi_A}(\lambda\rho)| \ge |A|$, 곧 $\lambda\rho \in \Lambda_1(A)$를 얻는다. 문턱이 $1$보다 작으면 곱이 빠져나갈 수 있지만, 1은 문턱을 조금 낮추면 곱이 남는다고 말한다.

**3.** $\lambda \in \Lambda_1(A)$이면 1의 증명에서 $\varepsilon = 0$이므로 $\sum_{a \in A} |1 - u_a|^2 = 0$이고, 모든 $a \in A$에서 $u_a = 1$, 곧 $\overline{\lambda(a)} = w^{-1}$이다. 따라서 $\lambda$는 $A$ 위에서 상수이다. 거꾸로 $\lambda$가 $A$ 위에서 상수 $c$이면 $|c| = 1$이고 $|\widehat{\chi_A}(\lambda)| = |A|\,|\overline{c}| = |A|$이다.

$\mathbb{Z}_{12}$에서 $\lambda_r([1]) = \lambda_r([4]) = \lambda_r([10])$인 것은 정확히 $\omega_{12}^{3r} = 1$이고 $\omega_{12}^{9r} = 1$일 때이다. 첫째 조건은 $12 \mid 3r$, 곧 $4 \mid r$이고 이때 둘째 조건도 성립한다. 따라서 $\Lambda_1(A) = \{\lambda_0, \lambda_4, \lambda_8\}$이다.
:::

:::exercise[합이 없는 집합의 큰 계수]
$G$가 덧셈 표기로 쓰는 유한 아벨군이라 하자. $x + y = z$인 $x, y, z \in A$가 없을 때 $A \subseteq G$를 **합이 없는 집합**(sum-free set)이라 하자. $A$는 공집합이 아니고 합이 없는 집합이라 하자.

1. $A \ne G$임을 보여라. 또
   $$
   |\widehat{\chi_A}(\lambda)| \ge \frac{|A|^2}{|G| - |A|}
   $$
   이고 $\lambda \ne u_G$인 $\lambda \in \widehat{G}$가 있음을 보여라.
2. $|A| \le \frac{|G|}{2}$임을 보여라.
3. $B \subseteq G$이고 $|B| = \frac{|G|}{2}$라 하자. $B$가 합이 없는 집합인 것은 정확히 $G - B$가 $G$의 부분군일 때임을 보여라.
:::

:::solution
**1.** $0 + 0 = 0$이므로 $0 \notin A$이고 $A \ne G$이다. $A \ne \emptyset$이므로 $|G| \ge 2$이고, $u_G$가 아닌 지표가 있다. 그런 지표에서의 $|\widehat{\chi_A}(\lambda)|$ 가운데 가장 큰 것을 $M$이라 하자.

[[counting-solutions-with-fourier-transform|푸리에 변환으로 일차방정식의 해 세기]]의 (1)을 $c_1 = c_2 = 1$, $c_3 = -1$과 $f = g = h = \chi_A$에 쓴다. $A$ 안에 $x + y = z$의 해가 없으므로 $T = 0$이다. $\lambda^{-1} = \overline{\lambda}$이고 $\chi_A$는 실숫값이므로 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (4)의 (iv)에 의해 $\widehat{\chi_A}(\lambda^{-1}) = \overline{\widehat{\chi_A}(\lambda)}$이다. 따라서
$$
0 = \sum_{\lambda \in \widehat{G}} |\widehat{\chi_A}(\lambda)|^2\,\widehat{\chi_A}(\lambda)
$$
이다. $u_G$의 항은 $|A|^3$이므로, 나머지 항의 합의 절댓값은 $|A|^3$이다. [[parseval-and-convolution-on-finite-abelian-group|유한 아벨군 위의 파스발 등식과 합성곱]]의 (1)에 의해
$$
\begin{aligned}
|A|^3 &\le M \sum_{\lambda \ne u_G} |\widehat{\chi_A}(\lambda)|^2 \\
&= M\bigl(|G|\,|A| - |A|^2\bigr)
\end{aligned}
$$
이다. 양수 $|A|(|G| - |A|)$로 나눈다.

**2.** 유한 아벨군 위의 푸리에 변환의 (5)에 의해 $M \le |A|$이다. 1에 의해 $\frac{|A|^2}{|G| - |A|} \le |A|$이고, 따라서 $|A| \le |G| - |A|$이다.

**3.** *$G - B$가 부분군 $H$일 때.* $|H| = \frac{|G|}{2}$이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $H$의 잉여류는 $H$와 $B$ 둘뿐이다. 몫군 $G/H$의 원소는 $2$개이고 $B$는 그 항등원이 아닌 원소이므로 $B + B = H$이다([[sumset|덧셈집합]]의 (8)의 (i)). $H \cap B = \emptyset$이므로 $B$는 합이 없는 집합이다.

*$B$가 합이 없는 집합일 때.* $|G| \ge 1$이므로 $B \ne \emptyset$이다. 1에 의해 $\lambda \ne u_G$이고 $|\widehat{\chi_B}(\lambda)| \ge \frac{|B|^2}{|G| - |B|} = |B|$인 $\lambda$가 있다. 곧 $\lambda \in \Lambda_1(B)$이고, 앞 문제의 3에 의해 $\lambda$는 $B$ 위에서 상수이다. $\lambda$는 $G$에서 $0$이 아닌 복소수의 곱셈군으로 가는 준동형이다. 그 핵을 $H$라 하고 $b \in B$를 잡으면 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (2)에 의해 $B \subseteq b + H$이다. $\lambda \ne u_G$이므로 $H \ne G$이고, $|H|$는 $|G|$의 약수이므로 $|H| \le \frac{|G|}{2} = |B|$이다. $|b + H| = |H|$이므로 $B = b + H$이고 $|H| = \frac{|G|}{2}$이다. $0 \notin B$이므로 $B \ne H$이고, $H$의 잉여류는 둘뿐이므로 $G - B = H$이다.
:::

:::exercise[계수가 작은 집합을 더해 군 전체를 얻기]
$G$가 덧셈 표기로 쓰는 유한 아벨군이고 $A$, $B$, $C$가 $G$의 공집합이 아닌 부분집합이라 하자. $M \ge 0$이 실수이고 $u_G$가 아닌 모든 $\lambda \in \widehat{G}$에서 $|\widehat{\chi_C}(\lambda)| \le M$이라 하자.

1. $M\,|G| < |C| \sqrt{|A|\,|B|}$이면 $A + B + C = G$임을 보여라.
2. $C$가 $G$가 아닌 부분군이면 1의 가정이 성립하지 않음을 보여라. 이때 $A + B + C \ne G$인 $A$, $B$의 예를 들어라.
:::

:::solution
**1.** $g \in G$를 아무것이나 잡고 $D = (-g) + C$로 둔다. $a + b + c = g$인 것은 정확히 $a + b + (c - g) = 0$일 때이다. 따라서 $a + b + c = g$인 $(a, b, c) \in A \times B \times C$의 개수는 $a + b + d = 0$인 $(a, b, d) \in A \times B \times D$의 개수 $T$와 같다.

$\chi_D(x) = \chi_C(x + g)$이므로 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (4)의 (i)에 의해 모든 $\lambda$에서 $|\widehat{\chi_D}(\lambda)| = |\widehat{\chi_C}(\lambda)|$이다. $|D| = |C|$이므로 [[counting-solutions-with-fourier-transform|푸리에 변환으로 일차방정식의 해 세기]]의 (5)를 $c_1 = c_2 = c_3 = 1$로 쓰면
$$
\begin{aligned}
T &\ge \frac{|A|\,|B|\,|C|}{|G|} - M\sqrt{|A|\,|B|} \\
&= \frac{\sqrt{|A|\,|B|}}{|G|} \\
&\quad \cdot \Bigl(|C|\sqrt{|A|\,|B|} - M\,|G|\Bigr)
\end{aligned}
$$
이다. 가정에 의해 이 수는 양수이므로 $T \ge 1$이고 $g \in A + B + C$이다.

**2.** $C \ne G$이므로 [[finite-fourier-examples|유한 아벨군의 푸리에 변환의 예]]의 (2)의 (i)에 의해 $|C^{\perp}| = \frac{|G|}{|C|} \ge 2$이고, $u_G$가 아닌 $\lambda \in C^{\perp}$가 있다. (2)의 (ii)에 의해 $\widehat{\chi_C}(\lambda) = |C|$이므로 $M \ge |C|$이다. $|A|, |B| \le |G|$이므로
$$
M\,|G| \ge |C|\,|G| \ge |C|\sqrt{|A|\,|B|}
$$
이고 가정이 성립하지 않는다. $A = B = C$로 두면 $A + B + C = C \ne G$이다.
:::

:::exercise[단원군의 부분군과 세제곱수 셋의 합]
$p$가 소수이고 $H$가 [[group-of-units-modulo-n|법 p의 단원군]] $U(p)$의 부분군이며 $d = |H|$라 하자. $H$는 곱셈에 대한 부분군이지만, 여기서는 덧셈군 $\mathbb{Z}_p$의 부분집합으로 보고 푸리에 변환을 한다.

1. $r$가 $p$의 배수가 아닌 정수이면 $|\widehat{\chi_H}(\lambda_r)| \le \sqrt{p - d}$임을 보여라.
2. $p^2(p - d) < d^4$이면 $\mathbb{Z}_p$의 모든 원소가 $H$의 원소 셋의 합임을 보여라.
3. $\mathbb{Z}_{61}$의 모든 원소가 $[x]^3 + [y]^3 + [z]^3$의 꼴임을 보여라. 여기서 $x$, $y$, $z$는 $61$의 배수가 아닌 정수이다.
:::

:::solution
**1.** $[t] \in H$라 하자. $a \in H$에 $[t]a$를 대응시키는 것은 $H$에서 $H$로의 전단사이고, $\lambda_{rt}(a) = \lambda_r([t]a)$이다. [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]의 (3)에 의해
$$
\begin{aligned}
\widehat{\chi_H}(\lambda_{rt}) &= \sum_{a \in H} \overline{\lambda_r([t]a)} \\
&= \sum_{a \in H} \overline{\lambda_r(a)} = \widehat{\chi_H}(\lambda_r)
\end{aligned}
$$
이다. $[t], [t'] \in H$이고 $\lambda_{rt} = \lambda_{rt'}$이면 $p \mid r(t - t')$이고 $p \nmid r$이므로 [[euclids-lemma|유클리드 보조정리]]에 의해 $[t] = [t']$이다. 또 $p \nmid rt$이므로 $\lambda_{rt} \ne u_G$이다. 따라서 $u_G$가 아닌 서로 다른 지표 $d$개에서 계수가 $\widehat{\chi_H}(\lambda_r)$와 같다.

[[parseval-and-convolution-on-finite-abelian-group|유한 아벨군 위의 파스발 등식과 합성곱]]의 (1)에서 이 $d$개와 $u_G$의 항만 남기면
$$
d\,|\widehat{\chi_H}(\lambda_r)|^2 + d^2 \le p\,d
$$
이다. $d \ge 1$로 나누면 $|\widehat{\chi_H}(\lambda_r)|^2 \le p - d$이다.

**2.** 앞 문제의 1을 $G = \mathbb{Z}_p$, $A = B = C = H$, $M = \sqrt{p - d}$로 쓴다. 가정 $M\,|G| < |C|\sqrt{|A|\,|B|}$는 $p\sqrt{p - d} < d^2$이고, 양변이 음이 아니므로 제곱한 $p^2(p - d) < d^4$과 같다.

**3.** $p = 61$은 소수이고 $\theta(u) = u^3$으로 정한 $\theta : U(61) \to U(61)$은 $U(61)$이 아벨군이므로 준동형이다. $H = \theta(U(61))$로 두면 $H$는 부분군이다.

핵의 원소의 개수를 어림하자. $u^3 = [1]$이면 $(u - [1])(u^2 + u + [1]) = [0]$이다. $\mathbb{Z}_{61}$은 체이므로 $u = [1]$이거나 $u^2 + u + [1] = [0]$이다. $u$와 $v$가 둘째 등식을 만족하면 빼서 $(u - v)(u + v + [1]) = [0]$이므로 $v = u$이거나 $v = -u - [1]$이다. 따라서 둘째 등식을 만족하는 원소는 $2$개 이하이고, 핵의 원소는 $3$개 이하이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)과 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해
$$
d = |H| = \frac{60}{|\operatorname{Ker}\theta|} \ge 20
$$
이다. $61^2(61 - d) \le 3721 \cdot 41 = 152561$이고 $d^4 \ge 20^4 = 160000$이므로 2의 가정이 성립한다. $H$의 원소는 $[x]^3$($61 \nmid x$)의 꼴이다.
:::
