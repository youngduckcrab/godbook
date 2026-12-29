---
written_by: Claude
status: reviewed
sources:
  - ref: stacks-project-algebra
    loc: "Tensor products 절, lemma-tensor-product-exact(태그 00DF)의 증명, algebra.tex:2011–2029 — 문제 '수반으로 다시 얻는 오른쪽 완전성'의 1은 이 증명과 같은 발상이다"
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "6장 6절, 6.1과 Fact 6.2, p.336–337 — 문제 '곱셈 준동형의 핵'의 1, 2와 같은 진술이다"
  - ref: stacks-project-algebra
    loc: "Unramified ring maps 절, lemma-diagonal-unramified(태그 02FL)의 증명, algebra.tex:41584–41593 — 문제 '곱셈 준동형의 핵'의 2의 사실을 쓴다"
added: 2026-12-29
---

:::exercise[유한 아벨군을 자기 자신과 텐서곱하기]
$G$가 유한 아벨군이라 하고 $\mathbb{Z}$-가군으로 보자.

1. $G \cong \bigoplus_{i=1}^{s} \mathbb{Z}_{d_i}$이고 $1 \le i < s$인 모든 $i$에서 $d_i \mid d_{i+1}$이면
   $$
   |G \otimes_{\mathbb{Z}} G| = \prod_{i=1}^{s} d_i^{\,2(s-i)+1}
   $$
   임을 보여라.
2. $G = \mathbb{Z}_2 \oplus \mathbb{Z}_4$일 때 $G \otimes_{\mathbb{Z}} G$를 순환군의 직합으로 써라.
3. $G \otimes_{\mathbb{Z}} G \cong G$인 것은 정확히 $G$가 순환군일 때임을 보여라.
:::

:::solution
**1.** [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)를 왼쪽 자리와 오른쪽 자리에 차례로 쓰면 $G \otimes_{\mathbb{Z}} G$는 $s^2$개의 가군 $\mathbb{Z}_{d_i} \otimes_{\mathbb{Z}} \mathbb{Z}_{d_j}$의 직합과 동형이다. [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (5)에 의해 이것은 $\mathbb{Z}_{\gcd(d_i, d_j)}$와 동형이고, $i \le j$이면 $d_i \mid d_j$이므로 $\gcd(d_i, d_j) = \gcd(d_j, d_i) = d_i$이다. 따라서 원소의 개수에 $d_i$가 나오는 횟수는 두 번호 가운데 작은 것이 $i$인 순서쌍의 개수이다. 그것은 $(i, i)$ 하나와, $j > i$인 $(i, j)$, $(j, i)$의 $2(s - i)$개로 모두 $2(s - i) + 1$이다. $s = 0$이면 양쪽이 모두 $1$이다.

**2.** 1의 계산에서 $\gcd(2, 2) = \gcd(2, 4) = \gcd(4, 2) = 2$, $\gcd(4, 4) = 4$이므로
$$
G \otimes_{\mathbb{Z}} G \cong \mathbb{Z}_2 \oplus \mathbb{Z}_2 \oplus \mathbb{Z}_2 \oplus \mathbb{Z}_4
$$
이고 원소는 $2^3 \cdot 4 = 32$개이다.

**3.** $G$가 순환군이면 [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $n = |G|$에 대하여 $G \cong \mathbb{Z}_n$이고, R/I 와의 텐서곱의 (5)에 의해 $G \otimes_{\mathbb{Z}} G \cong \mathbb{Z}_n \cong G$이다.

$G$가 순환군이 아니라 하자. [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)과 (5)에 의해 $G$를 1의 꼴로 쓰되 모든 $d_i \ge 2$이게 할 수 있다. $s \le 1$이면 $G$가 순환군이므로 $s \ge 2$이다. 1에 의해
$$
\begin{aligned}
|G \otimes_{\mathbb{Z}} G| &= |G| \cdot \prod_{i=1}^{s} d_i^{\,2(s-i)} \\
&\ge |G| \cdot d_1^{2} > |G|
\end{aligned}
$$
이다. 원소의 개수가 다르므로 동형이 아니다.
:::

:::exercise[텐서가 0이라는 증거를 행렬로 적기]
$\mathbb{Z}$-가군 $M = \mathbb{Z}_6$의 두 원소 $x_1 = [2]_6$, $x_2 = [3]_6$과 $N = \mathbb{Z}_4$의 두 원소 $y_1$, $y_2$를 생각하자.

1. $M \otimes_{\mathbb{Z}} N$에서 $x_1 \otimes y_1 + x_2 \otimes y_2 = 0$인 것은 정확히 $y_2 \in \{[0]_4, [2]_4\}$일 때임을 보여라.
2. $y_1 = [b_1]_4$, $y_2 = [b_2]_4$이고 $b_2$가 짝수일 때, 두 열 $x_1, x_2$와 $y_1, y_2$가 자명하게 $0$이 되는 것을 $k = 1$, $z_1 = [1]_4$인 식으로 보여라.
3. $x_1$과 $y_1 = [1]_4$만으로 된 길이 $1$인 두 열은 자명하게 $0$이 되는가? $M \otimes_{\mathbb{Z}} N$에서 $x_1 \otimes y_1$은 $0$인가?
:::

:::solution
**1.** [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (5)에 의해 $[a]_6 \otimes [b]_4$를 $[ab]_2$로 보내는 동형사상 $M \otimes_{\mathbb{Z}} N \to \mathbb{Z}_2$가 있다. $y_1 = [b_1]_4$, $y_2 = [b_2]_4$이면 주어진 합은 $[2b_1 + 3b_2]_2 = [b_2]_2$로 간다. 이것이 $0$인 것은 정확히 $b_2$가 짝수일 때이다.

**2.** $[3]_6 - [2]_6 = [1]_6$이므로 $x_1, x_2$는 $M$을 생성하고, [[vanishing-of-tensors|텐서가 0이 되는 조건]]의 (2)에 의해 필요한 식이 있어야 한다. $a_{11} = 9b_1$, $a_{21} = b_2$로 두자.
$$
\begin{aligned}
a_{11}z_1 &= [9b_1]_4 = [b_1]_4 = y_1, \\
a_{21}z_1 &= [b_2]_4 = y_2, \\
a_{11}x_1 + a_{21}x_2 &= [18b_1 + 3b_2]_6 = [0]_6
\end{aligned}
$$
이다. 마지막 등식은 $b_2$가 짝수여서 $3b_2$가 $6$의 배수이기 때문이다. $x_1$의 계수는 $x_1$을 죽이도록 $3$의 배수로 잡되 $4$로 나눈 나머지는 $b_1$과 같게 했다.

**3.** 자명하게 $0$이 된다. 2의 식에서 $b_1 = 1$인 $a_{11} = 9$를 쓰면 $9[1]_4 = [1]_4 = y_1$이고 $9x_1 = [18]_6 = [0]_6$이다. 텐서가 0이 되는 조건의 (1)에 의해 $x_1 \otimes y_1 = 0$이다. $x_1$ 하나는 $M$을 생성하지 않지만 (1)에는 생성한다는 가정이 필요 없다.
:::

:::exercise[스칼라의 확대로 정수 행렬의 여핵 알아내기]
$M = \operatorname{Coker} A$이고 $A = \begin{pmatrix} 1 & 4 & 7 \\ 2 & 5 & 8 \\ 3 & 6 & 9 \end{pmatrix} \in M_{3 \times 3}(\mathbb{Z})$라 하자.

1. $\dim_{\mathbb{Q}}(\mathbb{Q} \otimes_{\mathbb{Z}} M)$과, 모든 소수 $p$에서 $\dim_{\mathbb{Z}_p}(\mathbb{Z}_p \otimes_{\mathbb{Z}} M)$을 구하여라.
2. 1의 수만으로 $M \cong \mathbb{Z} \oplus \mathbb{Z}_{3^k}$인 자연수 $k$가 있음을 보여라.
3. $k$를 구하여라.
:::

:::solution
**1.** $K$가 $\mathbb{Q}$이거나 $\mathbb{Z}_p$이고 $\eta : \mathbb{Z} \to K$가 $\eta(1) = 1$인 환 준동형이면, [[extension-of-scalars|스칼라의 확대]]의 (6)에 의해 $K \otimes_{\mathbb{Z}} M \cong \operatorname{Coker} \eta(A)$이다. 전사 $K^3 \to \operatorname{Coker} \eta(A)$의 핵은 $\eta(A)$의 열이 생성하는 부분공간이므로 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)과 (3)에 의해
$$
\dim_K(K \otimes_{\mathbb{Z}} M) = 3 - \operatorname{rank} \eta(A)
$$
이다. $A$의 열을 $\mathbf{a}_1$, $\mathbf{a}_2$, $\mathbf{a}_3$이라 하면 $\mathbf{a}_3 = 2\mathbf{a}_2 - \mathbf{a}_1$이므로 계수는 $2$ 이하이다. 또
$$
\mathbf{a}_2 - 4\mathbf{a}_1 = (0, -3, -6)
$$
이다. $K$에서 $3 \ne 0$이면 $\eta(A)$의 첫 두 열은 일차독립이므로 계수는 $2$이다. $K = \mathbb{Z}_3$이면 세 열은 모두 $([1], [2], [0])$이므로 계수는 $1$이다. 따라서 차원은 $\mathbb{Q}$ 위에서 $1$, $p \ne 3$이면 $\mathbb{Z}_p$ 위에서 $1$, $\mathbb{Z}_3$ 위에서 $2$이다.

**2.** $M$은 유한생성이므로 [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)에 의해 $M \cong \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_s} \oplus \mathbb{Z}^r$이고 모든 $d_i \ge 2$이다. 스칼라의 확대의 (4)와 (5)로 직합을 나누자. $\mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_d$는 $z \otimes [a] = \frac{z}{d} \otimes d[a] = 0$이므로 영가군이고, $\mathbb{Z}_p \otimes_{\mathbb{Z}} \mathbb{Z}_d$는 [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (5)에 의해 $p \mid d$이면 $\mathbb{Z}_p$, 아니면 영가군과 동형이다. 따라서
$$
\begin{gathered}
\dim_{\mathbb{Q}}(\mathbb{Q} \otimes_{\mathbb{Z}} M) = r, \\
\dim_{\mathbb{Z}_p}(\mathbb{Z}_p \otimes_{\mathbb{Z}} M) = r + |\{i : p \mid d_i\}|
\end{gathered}
$$
이다. 1에서 $r = 1$이고, $3$이 아닌 소수는 어떤 $d_i$도 나누지 않으며, $3$은 꼭 하나의 $d_i$를 나눈다. 모든 $d_i \ge 2$는 소인수를 가지므로 $s = 1$이고 $d_1$은 $3$의 거듭제곱 $3^k$($k \ge 1$)이다.

**3.** $x_1$, $x_2$, $x_3$을 $e_1$, $e_2$, $e_3$의 류라 하자. $\mathbf{a}_3 = 2\mathbf{a}_2 - \mathbf{a}_1$이므로 관계는 $x_1 + 2x_2 + 3x_3 = 0$과 $4x_1 + 5x_2 + 6x_3 = 0$으로 충분하다. 뒤의 식에서 앞의 식을 빼면 $3(x_1 + x_2 + x_3) = 0$이다. $u = x_1 + x_2 + x_3$으로 두고 앞의 식에서 $u$를 빼면 $x_2 + 2x_3 = -u$이다. 곧
$$
x_2 = -u - 2x_3, \qquad x_1 = 2u + x_3
$$
이고 $M$은 $u$와 $x_3$으로 생성되며 $3u = 0$이다. 2의 동형으로 $M = \mathbb{Z} \oplus \mathbb{Z}_{3^k}$로 보면 $u$는 위수가 유한하므로 $\mathbb{Z}$ 성분이 $0$이다. $M$이 $u$와 $x_3$으로 생성되므로 $x_3$의 $\mathbb{Z}$ 성분은 $1$이거나 $-1$이다. 따라서 $\mathbb{Z}$ 성분이 $0$인 원소 $au + bx_3$에서는 $b = 0$이고, $\{0\} \oplus \mathbb{Z}_{3^k}$는 $u$의 배수 전체이다. $3u = 0$이므로 $3^k \le 3$이고, $k \ge 1$이므로 $k = 1$이다. 곧 $M \cong \mathbb{Z} \oplus \mathbb{Z}_3$이다.
:::

:::exercise[수반으로 다시 얻는 오른쪽 완전성]
이 문제에서는 [[right-exactness-of-tensor-product|텐서곱의 오른쪽 완전성]]을 쓰지 않는다. $\operatorname{ModHom}_R$을 $\operatorname{ModHom}$으로 줄여 쓴다. $N$은 $R$-가군이다.

1. $M' \xrightarrow{\varphi} M \xrightarrow{\psi} M'' \to 0$이 $R$-가군의 완전열이면
   $$
   \begin{aligned}
   &M' \otimes_R N \xrightarrow{\varphi \otimes i_N} M \otimes_R N \\
   &\quad \xrightarrow{\psi \otimes i_N} M'' \otimes_R N \to 0
   \end{aligned}
   $$
   도 완전함을 [[tensor-hom-adjunction|텐서곱과 준동형 가군의 수반]]과 [[left-exactness-of-hom|준동형 가군의 왼쪽 완전성]]으로 보여라.
2. $M \otimes_R N$이 영가군인 것은 정확히 모든 $R$-가군 $P$에서 $\operatorname{ModHom}(M, \operatorname{ModHom}(N, P))$가 영가군일 때임을 보여라.
3. $r \in R$이고 $rM = M$, $rN = \{0_N\}$이면 $M \otimes_R N$이 영가군임을 2로 보여라.
:::

:::solution
**1.** $P$가 $R$-가군이고 $H = \operatorname{ModHom}(N, P)$라 하자. 준동형 가군의 왼쪽 완전성의 (1)에 의해
$$
\begin{aligned}
0 &\to \operatorname{ModHom}(M'', H) \\
&\xrightarrow{\psi^*} \operatorname{ModHom}(M, H) \\
&\xrightarrow{\varphi^*} \operatorname{ModHom}(M', H)
\end{aligned}
$$
은 완전하다. 텐서곱과 준동형 가군의 수반의 (1)의 동형사상 $\Phi$로 세 가군을 $\operatorname{ModHom}(M'' \otimes_R N, P)$, $\operatorname{ModHom}(M \otimes_R N, P)$, $\operatorname{ModHom}(M' \otimes_R N, P)$로 바꾸자. 수반의 (2)에서 $M$ 자리에만 준동형 $\chi$를 두고 $N$과 $P$ 자리에는 항등함수를 두면 $\Phi(h \circ (\chi \otimes i_N)) = \Phi(h) \circ \chi$이다. 이것을 $\chi = \psi$와 $\chi = \varphi$에 쓰면 위의 $\psi^*$와 $\varphi^*$는 $(\psi \otimes i_N)^*$와 $(\varphi \otimes i_N)^*$로 옮겨진다. 동형사상으로 옮긴 열도 완전하므로, 모든 $P$에서
$$
\begin{aligned}
0 &\to \operatorname{ModHom}(M'' \otimes_R N, P) \\
&\xrightarrow{(\psi \otimes i_N)^*} \operatorname{ModHom}(M \otimes_R N, P) \\
&\xrightarrow{(\varphi \otimes i_N)^*} \operatorname{ModHom}(M' \otimes_R N, P)
\end{aligned}
$$
은 완전하다. 준동형 가군의 왼쪽 완전성의 (3)에 의해 원하는 열이 완전하다.

**2.** $T = M \otimes_R N$이라 하자. 수반의 (1)에 의해 $\operatorname{ModHom}(M, \operatorname{ModHom}(N, P)) \cong \operatorname{ModHom}(T, P)$이다. $T$가 영가군이면 오른쪽은 모든 $P$에서 영가군이다. 거꾸로 오른쪽이 모든 $P$에서 영가군이면 $P = T$에서 $i_T$가 영 준동형이므로 $T$는 영가군이다.

**3.** $P$가 $R$-가군이고 $g \in \operatorname{ModHom}(M, \operatorname{ModHom}(N, P))$라 하자. $x \in M$이면 $x = rx'$인 $x' \in M$이 있고, 모든 $y \in N$에서
$$
\begin{aligned}
g(x)(y) &= (r\,g(x'))(y) \\
&= g(x')(ry) = 0
\end{aligned}
$$
이다. 따라서 $g$는 영 준동형이고, 2에 의해 $M \otimes_R N$은 영가군이다.
:::

:::exercise[두 이차 수체의 텐서곱]
$K = \mathbb{Q}[X]/(X^2 - 2)\mathbb{Q}[X]$, $L = \mathbb{Q}[X]/(X^2 - 3)\mathbb{Q}[X]$라 하고, $X$의 류를 각각 $\alpha \in K$, $\beta \in L$로 쓰자. 둘을 가환 $\mathbb{Q}$-대수로 본다.

1. $K$와 $L$이 체임을 보이고, $K \otimes_{\mathbb{Q}} K$가 환의 직곱 $K \times K$와 동형임을 보여라.
2. $K \otimes_{\mathbb{Q}} K$에서 $0$이 아닌 두 원소의 곱이 $0$인 예를 $\alpha$로 적어라.
3. $K \otimes_{\mathbb{Q}} L$이 체임을 보이고, $\alpha \otimes 1 + 1 \otimes \beta$의 역원을 구하여라.
:::

:::solution
**1.** $2$와 $3$은 제곱수가 아니므로 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (2)에 의해 $X^2 - 2$와 $X^2 - 3$은 $\mathbb{Q}$ 위에서 기약이고, [[irreducible-polynomial-and-maximal-ideal|기약 다항식과 극대 아이디얼]]의 (3)에 의해 $K$와 $L$은 체이다. $\alpha^2 = 2$, $\beta^2 = 3$이다.

[[tensor-product-of-commutative-algebras|가환 대수의 텐서곱]]의 (6)의 (ii)에서 $S = K$, $n = 1$로 두면 $K \otimes_{\mathbb{Q}} K$는 $K[X]/(X^2 - 2)K[X]$와 환으로 동형이다. $K[X]$에서 $X^2 - 2 = (X - \alpha)(X + \alpha)$이다. $I = (X - \alpha)K[X]$, $J = (X + \alpha)K[X]$로 두면 $(X + \alpha) - (X - \alpha) = 2\alpha$이고 $\alpha \ne 0$이므로 $2\alpha$는 $K$의 가역원이다. 따라서 $I + J = K[X]$이고, [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해 $IJ = (X^2 - 2)K[X]$이고, [[comaximal-ideals|서로소인 아이디얼]]의 (2)에 의해 $IJ = I \cap J$이다. [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (3)에 의해
$$
\begin{aligned}
&K[X]/(X^2 - 2)K[X] \\
&\quad \cong K[X]/I \times K[X]/J
\end{aligned}
$$
이다. $c \in K$이면 $X$에 $c$를 대입하는 환 준동형 $K[X] \to K$는 전사이다. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (2)에 의해 그 핵은 $(X - c)K[X]$이다. $c = \alpha$와 $c = -\alpha$에 쓰면 $K[X]/I \cong K$, $K[X]/J \cong K$이다.

**2.** 전개하면
$$
\begin{aligned}
&(\alpha \otimes 1 - 1 \otimes \alpha)(\alpha \otimes 1 + 1 \otimes \alpha) \\
&\quad = \alpha^2 \otimes 1 - 1 \otimes \alpha^2 \\
&\quad = 2(1 \otimes 1) - 2(1 \otimes 1) = 0
\end{aligned}
$$
이다. $1, \alpha$는 $\mathbb{Q}$ 위의 $K$의 기저이므로 [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (2)에 의해 $\alpha \otimes 1$과 $1 \otimes \alpha$는 $K \otimes_{\mathbb{Q}} K$의 한 기저에 속하는 서로 다른 원소이다. 따라서 두 인수는 모두 $0$이 아니다.

**3.** 1과 같이 $K \otimes_{\mathbb{Q}} L \cong K[X]/(X^2 - 3)K[X]$이다. 기약 다항식과 극대 아이디얼의 (3)에 의해 $X^2 - 3$이 $K$ 위에서 기약임을 보이면 되고, 차수가 $2$이므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $K$ 안에 근이 없음을 보이면 된다. $a, b \in \mathbb{Q}$이고 $(a + b\alpha)^2 = 3$이라 하자.
$$
a^2 + 2b^2 = 3, \qquad 2ab = 0
$$
이다. $b = 0$이면 $a^2 = 3$이고, $a = 0$이면 $2b^2 = 3$에서 $(2b)^2 = 6$이다. $3$과 $6$은 제곱수가 아니므로 제곱수가 아닌 수의 제곱근은 무리수의 (2)에 의해 $X^2 - 3$과 $X^2 - 6$은 $\mathbb{Q}$에 근이 없다. 두 경우 모두 불가능하므로 근이 없다.

역원은 켤레를 곱해 찾는다.
$$
\begin{aligned}
&(\alpha \otimes 1 + 1 \otimes \beta)(1 \otimes \beta - \alpha \otimes 1) \\
&\quad = 1 \otimes \beta^2 - \alpha^2 \otimes 1 \\
&\quad = 3(1 \otimes 1) - 2(1 \otimes 1) = 1 \otimes 1
\end{aligned}
$$
이므로 역원은 $1 \otimes \beta - \alpha \otimes 1$이다. 2의 계산과 모양이 같지만, 두 제곱의 차가 $0$이 아니라 $1$이다.
:::

:::exercise[곱셈 준동형의 핵]
$A$가 가환 $R$-대수이고, $\mu : A \otimes_R A \to A$가 모든 $a, b \in A$에서 $\mu(a \otimes b) = ab$인 $R$-대수 준동형이라 하자. $J = \operatorname{Ker} \mu$로 둔다.

1. $J$의 모든 원소가 $(a \otimes 1 - 1 \otimes a)(1 \otimes b)$ 꼴의 원소의 유한 합임을 보여라.
2. $a_1, \dots, a_n$이 가환 $R$-대수 $A$를 생성하면 $J$는 $n$개의 원소 $a_i \otimes 1 - 1 \otimes a_i$가 생성한 아이디얼임을 보여라.
3. $A = R[X]$일 때 $J$를 $R[X_1, X_2]$의 아이디얼로 옮기면 무엇인가? 이것으로, 모든 $f \in R[X]$에서 $f(X_1) - f(X_2)$가 $X_1 - X_2$의 배수임을 끌어내라.
:::

:::solution
**1.** $t \in J$를 $t = \sum_{i=1}^{m} c_i \otimes b_i$로 쓰면 $\sum_{i=1}^{m} c_i b_i = \mu(t) = 0$이다. 따라서
$$
\begin{aligned}
t &= t - 1 \otimes \sum_{i=1}^{m} c_i b_i \\
&= \sum_{i=1}^{m} (c_i \otimes b_i - 1 \otimes c_i b_i) \\
&= \sum_{i=1}^{m} (c_i \otimes 1 - 1 \otimes c_i)(1 \otimes b_i)
\end{aligned}
$$
이다.

**2.** $J'$을 $a_i \otimes 1 - 1 \otimes a_i$($1 \le i \le n$)가 생성한 $A \otimes_R A$의 아이디얼이라 하자. $\mu(a_i \otimes 1 - 1 \otimes a_i) = 0$이므로 $J' \subseteq J$이다. 거꾸로
$$
B = \{a \in A : a \otimes 1 - 1 \otimes a \in J'\}
$$
이라 하자. $r \in R$이면 $r1 \otimes 1 = 1 \otimes r1$이므로 $B$는 구조 사상의 상을 품는다. $a, b \in B$이면 $a - b \in B$이고
$$
\begin{aligned}
&ab \otimes 1 - 1 \otimes ab \\
&\quad = (a \otimes 1)(b \otimes 1 - 1 \otimes b) \\
&\qquad + (1 \otimes b)(a \otimes 1 - 1 \otimes a)
\end{aligned}
$$
가 $J'$에 속하므로 $ab \in B$이다. 곧 $B$는 구조 사상의 상과 $a_1, \dots, a_n$을 품는 $A$의 부분환이다. $A$의 모든 원소는 $a_1, \dots, a_n$의 $R$ 계수 다항식의 값이므로 $B = A$이다. 1에 의해 $J \subseteq J'$이다.

**3.** [[tensor-product-of-commutative-algebras|가환 대수의 텐서곱]]의 (5)의 (iii)에서 $m = n = 1$로 두면 $f \otimes g$를 $f(X_1)g(X_2)$로 보내는 환 동형사상 $\lambda : R[X] \otimes_R R[X] \to R[X_1, X_2]$가 있다. $R[X]$는 $X$ 하나로 생성되고 $\lambda(X \otimes 1 - 1 \otimes X) = X_1 - X_2$이다. 2에 의해 $\lambda(J)$는 $X_1 - X_2$가 생성한 주 아이디얼이다. $f \in R[X]$이면 $f \otimes 1 - 1 \otimes f \in J$이고 그 $\lambda$에 의한 값은 $f(X_1) - f(X_2)$이므로, 이것은 $X_1 - X_2$의 배수이다.
:::

:::exercise[정역 위에서 0이 되지 않는 순수 텐서]
$D$가 정역이고 $M$, $N$이 $D$-가군이라 하자. 유한생성이라고 가정하지 않는다.

1. $x \in M$과 $y \in N$이 둘 다 꼬임 원소가 아니면 $M \otimes_D N$에서 $x \otimes y \ne 0$임을 보여라.
2. $x$와 $y$ 가운데 하나만 꼬임 원소가 아니면 $x \otimes y = 0$일 수 있음을, $x$와 $y$가 모두 $0$이 아닌 예로 보여라.
3. $x$와 $y$가 모두 꼬임 원소이면서 $x \otimes y \ne 0$인 예를 들어라.
:::

:::solution
**1.** $S = D - \{0\}$은 $0 \notin S$인 곱셈에 닫힌 집합이다. $K = S^{-1}D$라 하자. $K$의 $0$이 아닌 원소 $\frac{a}{s}$에서는 $a \ne 0$, 곧 $a \in S$이므로 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (4)의 (iii)에 의해 가역원이다. 따라서 $K$는 체이다.

$x \otimes y = 0$이라 하자. [[tensor-product-and-fractions|텐서곱과 분수가군]]의 (3)의 동형사상은 $\frac{x}{1} \otimes \frac{y}{1}$을 $\frac{x \otimes y}{1} = 0$으로 보내므로, $S^{-1}M \otimes_K S^{-1}N$에서 $\frac{x}{1} \otimes \frac{y}{1} = 0$이다. [[tensor-product-of-modules|가군의 텐서곱]]의 (7)의 (i)에 의해 $\frac{x}{1}$을 품는 유한생성 부분공간 $V \subseteq S^{-1}M$과 $\frac{y}{1}$을 품는 유한생성 부분공간 $W \subseteq S^{-1}N$이 있어 $V \otimes_K W$에서 이미 $\frac{x}{1} \otimes \frac{y}{1} = 0$이다. [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $V$와 $W$에는 길이가 유한한 기저가 있으므로, [[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (5)에 의해 $\frac{x}{1} = 0$이거나 $\frac{y}{1} = 0$이다. [[module-of-fractions|분수가군]]의 (1)의 (ii)에 의해 앞의 경우에는 $dx = 0$인 $d \in S$가, 뒤의 경우에는 $dy = 0$인 $d \in S$가 있다. 곧 $x$나 $y$가 [[torsion-submodule|꼬임 부분가군]]의 뜻에서 꼬임 원소이다.

**2.** $D = \mathbb{Z}$, $M = \mathbb{Z}_2$, $N = \mathbb{Z}$, $x = [1]$, $y = 2$로 두자. $y$는 꼬임 원소가 아니고 $x$와 $y$는 $0$이 아니지만 $[1] \otimes 2 = [2] \otimes 1 = 0$이다.

**3.** $D = \mathbb{Z}$, $M = N = \mathbb{Z}_2$, $x = y = [1]$로 두자. 둘 다 꼬임 원소이지만 [[tensor-product-with-a-quotient-ring|R/I 와의 텐서곱]]의 (5)의 동형사상 $\mathbb{Z}_2 \otimes_{\mathbb{Z}} \mathbb{Z}_2 \to \mathbb{Z}_2$가 $[1] \otimes [1]$을 $[1]$로 보내므로 $0$이 아니다.
:::
