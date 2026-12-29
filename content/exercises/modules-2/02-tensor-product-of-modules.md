---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[유한 순환군 사이의 쌍선형사상 세기]
$m$, $n$, $k$가 자연수라 하고 $\mathbb{Z}_m$, $\mathbb{Z}_n$, $\mathbb{Z}_k$를 $\mathbb{Z}$-가군으로 보자.

1. $\mathbb{Z}$-쌍선형사상 $\mathbb{Z}_m \times \mathbb{Z}_n \to \mathbb{Z}_k$의 개수가 $\gcd(\gcd(m, n), k)$임을 보여라.
2. $\mathbb{Z}_{12} \times \mathbb{Z}_{18} \to \mathbb{Z}_4$인 쌍선형사상을 모두 구하여라.
3. $\mathbb{Z}_m \times \mathbb{Z}_n$에서 나가는 쌍선형사상이 어느 $\mathbb{Z}$-가군으로 가든 모두 영인 $m$, $n$을 모두 구하여라.
:::

:::solution
**1.** $d = \gcd(m, n)$이라 하자. [[tensor-product-of-modules|가군의 텐서곱]]의 (4)에 의해 쌍선형사상의 개수는 준동형 $\mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_n \to \mathbb{Z}_k$의 개수와 같다. [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (5)에 의해 $\mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_n \cong \mathbb{Z}_d$이고, [[module-of-homomorphisms|준동형의 가군]]의 (5)의 (ii)에 의해 준동형 $\mathbb{Z}_d \to \mathbb{Z}_k$는 $\gcd(d, k)$개이다.

**2.** $\gcd(12, 18) = 6$이고 $\gcd(6, 4) = 2$이므로 둘이다. 하나는 모든 값이 $[0]_4$인 함수이다. 다른 하나를 찾자. R/I 와의 텐서곱의 (5)의 동형사상은 $[a]_{12} \otimes [b]_{18}$을 $[ab]_6$으로 보낸다. 준동형 $\mathbb{Z}_6 \to \mathbb{Z}_4$는 $[1]_6$을 $6y = [0]_4$인 $y$로 보내므로 $y$는 $[0]_4$이거나 $[2]_4$이다. $y = [2]_4$인 것과 합성하면
$$
\beta([a]_{12}, [b]_{18}) = [2ab]_4
$$
를 얻는다. 이 값은 $a$와 $b$가 모두 홀수일 때만 $[0]_4$이 아니다.

**3.** 가군의 텐서곱의 (4)에 의해 $\mathbb{Z}_m \times \mathbb{Z}_n$에서 $P$로 가는 쌍선형사상은 $T = \mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_n$에서 $P$로 가는 준동형과 대응한다. $T$가 영가군이면 그런 준동형은 모두 영 준동형이다. $T$가 영가군이 아니면 $P = T$로 가는 항등함수가 영이 아닌 쌍선형사상을 준다. 따라서 답은 $T$가 영가군일 때이고, R/I 와의 텐서곱의 (5)에 의해 정확히 $\gcd(m, n) = 1$일 때이다.
:::

:::exercise[0이 되는 데 필요한 분모]
자연수 $d$에 대하여 $N_d = \{k/d : k \in \mathbb{Z}\}$를 $\mathbb{Z}$-가군 $\mathbb{Q}$의 부분가군으로 보자. $n$은 자연수이고 $c$는 정수이다.

1. $N_d \otimes_{\mathbb{Z}} \mathbb{Z}_n$에서 $1 \otimes [c] = 0$인 것은 정확히 $n \mid dc$일 때임을 보여라.
2. $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_n$에서는 모든 $c$에서 $1 \otimes [c] = 0$임을 1에서 끌어내라.
3. $N_d \otimes_{\mathbb{Z}} \mathbb{Z}_{12}$에서 $1 \otimes [c] = 0$인 $[c] \in \mathbb{Z}_{12}$의 개수를 $d = 1, 2, 3, 8$에서 구하여라.
:::

:::solution
**1.** $N_d$의 원소는 모두 $\frac{1}{d}$의 정수배이고, $k \cdot \frac{1}{d} = 0$이면 $k = 0$이다. 따라서 $\frac{1}{d}$은 $N_d$의 길이 $1$인 기저이다. $1 = d \cdot \frac{1}{d}$이므로
$$
1 \otimes [c] = \tfrac{1}{d} \otimes d[c] = \tfrac{1}{d} \otimes [dc]
$$
이다. [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (1)에 의해 이것이 $0$인 것은 정확히 $[dc] = [0]$, 곧 $n \mid dc$일 때이다.

**2.** $d = n$이면 $n \mid nc$이므로 $N_n \otimes_{\mathbb{Z}} \mathbb{Z}_n$에서 $1 \otimes [c] = 0$이다. $N_n \subseteq \mathbb{Q}$이므로 [[tensor-product-of-modules|가군의 텐서곱]]의 (7)의 마지막 문장에 의해 $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_n$에서도 $1 \otimes [c] = 0$이다.

**3.** $0 \le c \le 11$에서 $12 \mid dc$인 $c$를 세면 된다.

- $d = 1$: $c = 0$의 하나.
- $d = 2$: $6 \mid c$이므로 $c = 0, 6$의 둘.
- $d = 3$: $4 \mid c$이므로 $c = 0, 4, 8$의 셋.
- $d = 8$: $12 \mid 8c$는 $3 \mid 2c$와 같고, 곧 $3 \mid c$이다. $c = 0, 3, 6, 9$의 넷.

분모를 더 허락할수록 $0$이 되는 원소가 늘지만, $d = 8$처럼 큰 분모라도 $12$의 배수가 아니면 모자란다. 1에서 $c = 1$로 두면 $1 \otimes [1] = 0$인 것은 정확히 $12 \mid d$일 때이다.
:::

:::exercise[행렬식이 0인 텐서는 순수 텐서인가]
$R$가 정역이고
$$
u = \sum_{i=1}^{2} \sum_{j=1}^{2} r_{ij}\,(e_i \otimes e_j) \in R^2 \otimes_R R^2
$$
라 하자. [[tensor-product-of-modules-examples|가군의 텐서곱의 예]]의 (5)에 의해 $u$가 순수 텐서이면 $r_{11}r_{22} = r_{12}r_{21}$이고, $R$가 체이면 그 역도 성립한다.

1. $R = \mathbb{Z}$일 때도 $r_{11}r_{22} = r_{12}r_{21}$이면 $u$가 순수 텐서임을 보여라.
2. 1의 방법으로 $6\,(e_1 \otimes e_1) + 10\,(e_1 \otimes e_2) + 9\,(e_2 \otimes e_1) + 15\,(e_2 \otimes e_2)$를 순수 텐서 하나로 써라.
3. $R$가 [[non-unique-factorization-z-sqrt-minus-5|6 의 두 분해]]의 환 $\mathcal{O}_{-5}$이고 $\omega = 1 + \sqrt{-5}$, $\omega' = 1 - \sqrt{-5}$일 때,
   $$
   \begin{aligned}
   u &= 2\,(e_1 \otimes e_1) + \omega\,(e_1 \otimes e_2) \\
   &\quad + \omega'\,(e_2 \otimes e_1) + 3\,(e_2 \otimes e_2)
   \end{aligned}
   $$
   는 $r_{11}r_{22} = r_{12}r_{21}$을 만족하지만 순수 텐서가 아님을 보여라.
:::

:::solution
[[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (2)에 의해 $e_i \otimes e_j$ 넷은 $R^2 \otimes_R R^2$의 기저이고, $(a, b) \otimes (c, d)$의 $e_1 \otimes e_1$, $e_1 \otimes e_2$, $e_2 \otimes e_1$, $e_2 \otimes e_2$의 계수는 차례로 $ac$, $ad$, $bc$, $bd$이다.

**1.** $r_{11} = r_{12} = 0$이면 $u = e_2 \otimes (r_{21}, r_{22})$이다. 그렇지 않으면 $g = \gcd(r_{11}, r_{12}) \ge 1$이라 하고 $r_{11} = gy_1$, $r_{12} = gy_2$로 쓰자. [[bezout-identity|베주 항등식]]에 의해 $sr_{11} + tr_{12} = g$인 정수 $s$, $t$가 있고, $g$로 나누면 $sy_1 + ty_2 = 1$이다. $r_{11}r_{22} = r_{12}r_{21}$을 $g$로 나누면
$$
y_1 r_{22} = y_2 r_{21}
$$
이다. $c = sr_{21} + tr_{22}$로 두면
$$
\begin{aligned}
cy_1 &= sy_1r_{21} + t(y_1r_{22}) \\
&= sy_1r_{21} + ty_2r_{21} = r_{21}, \\
cy_2 &= s(y_2r_{21}) + ty_2r_{22} \\
&= sy_1r_{22} + ty_2r_{22} = r_{22}
\end{aligned}
$$
이다. 따라서 $(g, c) \otimes (y_1, y_2)$의 네 계수는 $gy_1 = r_{11}$, $gy_2 = r_{12}$, $cy_1 = r_{21}$, $cy_2 = r_{22}$이고, $u = (g, c) \otimes (y_1, y_2)$이다.

**2.** $6 \cdot 15 = 90 = 10 \cdot 9$이다. $g = \gcd(6, 10) = 2$, $y_1 = 3$, $y_2 = 5$이고 $2 \cdot 3 + (-1) \cdot 5 = 1$이므로 $s = 2$, $t = -1$이다. $c = 2 \cdot 9 - 15 = 3$이고
$$
u = (2, 3) \otimes (3, 5)
$$
이다.

**3.** $\omega\omega' = 6 = 2 \cdot 3$이므로 등식은 성립한다. $u = (a, b) \otimes (c, d)$라 하자. 그러면
$$
ac = 2, \ \ ad = \omega, \ \ bc = \omega', \ \ bd = 3
$$
이다. 노름 $\operatorname{Nm}_{-5}$는 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)의 (i)에 의해 곱을 보존하고, 6 의 두 분해의 (1)에 의해 $\mathcal{O}_{-5}$의 원소의 노름은 $0$ 이상인 정수이며, $2$, $\omega$, $\omega'$의 노름은 $4$, $6$, $6$이다. $a$의 노름은 $4$와 $6$을 나누므로 $1$이나 $2$이고, $c$의 노름도 $ac = 2$와 $bc = \omega'$에서 $4$와 $6$을 나누므로 $1$이나 $2$이다. 6 의 두 분해의 (2)에 의해 노름이 $2$인 원소는 없으므로 $a$와 $c$의 노름은 모두 $1$이다. 그러면 $ac = 2$의 노름이 $1$이어야 하는데 $4$이므로 어긋난다. 따라서 $u$는 순수 텐서가 아니다.

1의 증명에서 쓴 것은 $r_{11}$과 $r_{12}$의 공약수로서 둘의 일차결합으로 쓰이는 $g$이다. $\mathcal{O}_{-5}$의 $2$와 $\omega$에는 그런 $g$가 없다.
:::

:::exercise[I/I² 으로 주 아이디얼이 아닌 것을 알아보기]
$I$가 $R$의 진아이디얼이고 $I^2 = II$가 [[product-of-ideals|아이디얼의 곱]]이라 하자. $I$와 $I/I^2$은 $R$-가군으로 본다.

1. $R/I \otimes_R I \cong I/I^2$임을 보여라.
2. $a \in R$이고 $ra = 0$인 $r \in R$이 $0$뿐이며 $I = aR$이면 $I/I^2 \cong R/I$임을 보여라.
3. $R = \mathbb{Z}[X]$이고 $I = 2R + XR$일 때 $R/I$와 $I/I^2$의 원소의 개수를 구하고, $I$가 주 아이디얼이 아님을 끌어내라.
:::

:::solution
**1.** [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (2)에서 $M = I$로 두면 $R/I \otimes_R I \cong I/(I \cdot I)$이다. 여기서 $I \cdot I$는 아이디얼과 가군의 곱이고, [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 (1)의 (iv)에 의해 아이디얼의 곱 $I^2$과 같다.

**2.** $r$를 $ra$로 보내는 $\theta : R \to aR$은 전사 준동형이고, 가정에 의해 핵이 $\{0\}$이므로 동형사상이다. 아이디얼의 곱의 (3)에 의해 $I^2 = a^2R$이고 $\theta(aR) = a^2R$이다. 따라서 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (ii)에 의해 $\theta$는 동형사상 $R/aR \to aR/a^2R$을 정한다.

**3.** $f \in \mathbb{Z}[X]$의 상수항을 $f_0$, 일차 계수를 $f_1$로 쓰자. $f = f_0 + X q$인 $q$가 있으므로 $f \in I$인 것은 정확히 $f_0$이 짝수일 때이다. 따라서 $R/I$의 원소는 $0 + I$와 $1 + I$의 둘이다.

$I^2$을 구하자. $2 \cdot 2$, $2 \cdot X$, $X \cdot X$는 $I^2$에 속하므로, $f_0$이 $4$의 배수이고 $f_1$이 짝수인 $f = f_0 + f_1X + X^2h$는 $I^2$에 속한다. 거꾸로 $f, g \in I$이면 $fg$의 상수항 $f_0g_0$은 $4$의 배수이고 일차 계수 $f_0g_1 + f_1g_0$은 짝수이다. 이런 다항식들의 합도 같은 성질을 가지므로
$$
I^2 = \{f : 4 \mid f_0,\ 2 \mid f_1\}
$$
이다. $f \in I$를 $([f_0/2], [f_1])$로 보내는 함수 $I \to \mathbb{Z}_2 \oplus \mathbb{Z}_2$는 덧셈을 보존하고, $2$와 $X$를 $([1], [0])$과 $([0], [1])$로 보내므로 전사이며, 핵이 $I^2$이다. 따라서 $I/I^2$의 원소는 $4$개이다.

$I = aR$이라 하자. $I \ne \{0\}$이므로 $a \ne 0$이고, $\mathbb{Z}[X]$는 정역이므로 $ra = 0$인 $r$는 $0$뿐이다. 그러면 2에 의해 $I/I^2$과 $R/I$의 원소의 개수가 같아야 하는데 $4 \ne 2$이다. 따라서 $I$는 주 아이디얼이 아니다.
:::

:::exercise[행렬방정식을 크로네커 곱으로 풀기]
$m$, $n$, $p$, $q$가 자연수이고 $A \in M_{p \times m}(R)$, $D \in M_{q \times n}(R)$라 하자. $X = (x_{ij}) \in M_{m \times n}(R)$에 대하여
$$
v(X) = \sum_{i=1}^{m} \sum_{j=1}^{n} x_{ij}\,(e_i \otimes e_j)
$$
를 $R^m \otimes_R R^n$의 원소로 두고, 다른 크기의 행렬에도 같은 꼴로 $v$를 쓴다.

1. $(T_A \otimes T_D)(v(X)) = v(AXD^T)$임을 보여라. 따라서 $v(X)$의 좌표의 열을 $A \otimes D$에 곱하면 $v(AXD^T)$의 좌표의 열이 된다.
2. $R = \mathbb{Z}$이고 $A = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$일 때, $AX = XA$인 $X \in M_{2 \times 2}(\mathbb{Z})$ 전체가 $4 \times 4$ 정수 행렬 하나의 핵으로 주어짐을 보이고 그런 $X$를 모두 구하여라.
:::

:::solution
**1.** $T_A(e_i) = \sum_{k=1}^{p} a_{ki} e_k$이고 $T_D(e_j) = \sum_{l=1}^{q} d_{lj} e_l$이므로
$$
\begin{aligned}
&(T_A \otimes T_D)(v(X)) \\
&\quad = \sum_{i=1}^{m} \sum_{j=1}^{n} x_{ij}\, T_A(e_i) \otimes T_D(e_j) \\
&\quad = \sum_{k=1}^{p} \sum_{l=1}^{q} z_{kl}\,(e_k \otimes e_l), \\
&z_{kl} = \sum_{i=1}^{m} \sum_{j=1}^{n} a_{ki}\, x_{ij}\, d_{lj}
\end{aligned}
$$
이다. $z_{kl}$은 $AXD^T$의 $(k, l)$ 성분이다. [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (3)의 (i)에 의해 $T_A \otimes T_D$의 행렬은 $A \otimes D$이므로 둘째 문장도 성립한다.

**2.** $AX = AXI_2^T$이고 $XA = I_2 X (A^T)^T$이다. 1에 의해 $AX - XA = O$인 것은 정확히 $v(X)$의 좌표의 열 $(x_{11}, x_{12}, x_{21}, x_{22})$가 $L = A \otimes I_2 - I_2 \otimes A^T$의 핵에 속할 때이다. $A^T = A$이므로
$$
\begin{aligned}
A \otimes I_2 &= \begin{pmatrix} 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \end{pmatrix}, \\
I_2 \otimes A^T &= \begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 1 \end{pmatrix}, \\
L &= \begin{pmatrix} 0 & -1 & 1 & 0 \\ -1 & -1 & 0 & 1 \\ 1 & 0 & 1 & -1 \\ 0 & 1 & -1 & 0 \end{pmatrix}
\end{aligned}
$$
이다. 첫 행과 넷째 행은 $x_{21} = x_{12}$를, 둘째 행은 $x_{22} = x_{11} + x_{12}$를 말한다. 이 둘이 성립하면 셋째 행의 $x_{11} + x_{21} - x_{22} = 0$도 성립한다. $a = x_{11}$, $b = x_{12}$로 두면
$$
X = \begin{pmatrix} a & b \\ b & a + b \end{pmatrix} = aI_2 + bA
$$
이다. 곧 $A$와 교환하는 정수 행렬은 정확히 정수 $a$, $b$에 대한 $aI_2 + bA$이다.
:::

:::exercise[국소환 위에서 0이 아닌 두 가군의 텐서곱]
$(R, \mathfrak{m})$이 [[local-ring|국소환]]이고 $k = R/\mathfrak{m}$이 그 잉여체라 하자.

1. $M$과 $N$이 유한생성 $R$-가군이고 둘 다 영가군이 아니면 $M \otimes_R N$도 영가군이 아님을 보여라.
2. $R$가 체가 아닌 국소환이면서 정역이고 $F$가 $R$의 분수체, $a$가 $\mathfrak{m}$의 $0$이 아닌 원소라 하자. $F \otimes_R (R/aR)$이 영가군임을 보여라. 1과 어긋나지 않는 까닭은 무엇인가?
3. 1에서 국소환이라는 가정을 뺄 수 없음을 $\mathbb{Z}$-가군의 예로 보여라.
:::

:::solution
**1.** $d$를 $k$ 위의 벡터공간 $M/\mathfrak{m}M$의 차원이라 하자. $M$이 영가군이 아니므로 [[minimal-generators-over-a-local-ring|국소환 위의 최소 생성계]]의 (4)에 의해 $d \ge 1$이다. $M/\mathfrak{m}M$의 기저를 하나 잡고, 첫째 좌표를 읽는 $k$-준동형을 표준 준동형 $M \to M/\mathfrak{m}M$과 합성한 것을 $f : M \to k$라 하자. $k$를 $R$-가군 $R/\mathfrak{m}$으로 보면 $f$는 $R$-준동형이고, 기저의 첫째 원소를 대표하는 $x \in M$에서 $f(x) = 1$이다. $N$에서도 같은 방법으로 $R$-준동형 $g : N \to k$와 $g(y) = 1$인 $y \in N$을 얻는다.

$\beta(x', y') = f(x')g(y')$으로 정한 $\beta : M \times N \to k$는 $R$-쌍선형사상이다. [[tensor-product-of-modules|가군의 텐서곱]]의 (4)의 $\tilde{\beta} : M \otimes_R N \to k$는 $x \otimes y$를 $f(x)g(y) = 1$로 보내고, 체 $k$에서 $1 \ne 0$이므로 $x \otimes y \ne 0$이다.

**2.** $F$를 $R$를 품는 체로 보자([[field-of-fractions|분수체]]의 (5)). $z \in F$이고 $y \in R/aR$이면 $ay = 0$이므로
$$
z \otimes y = \bigl(a \cdot \tfrac{z}{a}\bigr) \otimes y = \tfrac{z}{a} \otimes ay = 0
$$
이다. 순수 텐서가 모두 $0$이므로 $F \otimes_R (R/aR)$은 영가군이다. 한편 $F$는 영가군이 아니고, $a$가 가역원이 아니어서 $aR \ne R$이므로 $R/aR$도 영가군이 아니다. $R/aR$은 유한생성이므로 1에 의해 $F$가 유한생성 $R$-가군이 아니라는 것이 따라 나온다. 곧 1의 유한생성이라는 가정이 깨진 경우이다.

**3.** $\mathbb{Z}_2$와 $\mathbb{Z}_3$은 유한생성이고 영가군이 아니지만, [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (5)에 의해 $\mathbb{Z}_2 \otimes_{\mathbb{Z}} \mathbb{Z}_3$은 영가군이다. $3$과 $1 - 3 = -2$는 둘 다 $\mathbb{Z}$의 가역원이 아니므로 국소환의 (1)에 의해 $\mathbb{Z}$는 국소환이 아니다.
:::
