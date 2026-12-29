---
written_by: Claude
status: reviewed
sources:
  - ref: stacks-project-algebra
    loc: "Theorem 058K 의 (1), (3), algebra.tex:19796–19830 — 문제 '부분군과 n배'와 같은 발상(짧은 완전열이 텐서곱을 한 뒤에도 완전한 것과, 큰 가군에서 풀리는 방정식이 부분가군에서도 풀리는 것이 같다)"
added: 2026-12-29
---

:::exercise[두 아벨군의 네 가지 가군]
아벨군을 $\mathbb{Z}$-가군으로 보고, 이 문제에서 $\otimes$, $\operatorname{Tor}_1$, $\operatorname{Hom}$, $\operatorname{Ext}^1$은 차례로 $\otimes_{\mathbb{Z}}$, $\operatorname{Tor}_1^{\mathbb{Z}}$, $\operatorname{ModHom}_{\mathbb{Z}}$, $\operatorname{Ext}^1_{\mathbb{Z}}$를 줄인 것이다. 유한군 $E$에 대하여 $\operatorname{Ext}^1(G, H) \cong E$일 때 $|\operatorname{Ext}^1(G, H)| = |E|$로 쓴다.

1. $G = \mathbb{Z}_4 \oplus \mathbb{Z}_6 \oplus \mathbb{Z}$, $H = \mathbb{Z}_{10}$일 때 다음 여섯 군의 원소의 개수를 구하라.
   $$
   \begin{gathered}
   G \otimes H, \quad \operatorname{Tor}_1(G, H), \\
   \operatorname{Hom}(G, H), \quad \operatorname{Ext}^1(G, H), \\
   \operatorname{Hom}(H, G), \quad \operatorname{Ext}^1(H, G)
   \end{gathered}
   $$
2. $G$가 자유 계수가 $r$인 유한생성 아벨군이고 $H$가 유한 아벨군이면
   $$
   \begin{aligned}
   &|G \otimes H| \\
   &\quad = |H|^r \cdot |\operatorname{Tor}_1(G, H)|, \\
   &|\operatorname{Hom}(G, H)| \\
   &\quad = |H|^r \cdot |\operatorname{Ext}^1(G, H)|
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
**1.** $\gcd(4, 10) = \gcd(6, 10) = 2$이다.

- [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)와 [[tensor-product-with-a-quotient-ring|R/I와의 텐서곱]]의 (1), (5)에 의해 $G \otimes H \cong \mathbb{Z}_2 \oplus \mathbb{Z}_2 \oplus \mathbb{Z}_{10}$이고 원소는 $40$개이다.
- [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (4)의 (ii)에 의해 $\operatorname{Tor}_1(G, H) \cong \mathbb{Z}_2 \oplus \mathbb{Z}_2$이고 원소는 $4$개이다.
- [[module-of-homomorphisms|준동형의 가군]]의 (4), (5)의 (ii), (3)의 (i)에 의해 $\operatorname{Hom}(G, H) \cong \mathbb{Z}_2 \oplus \mathbb{Z}_2 \oplus \mathbb{Z}_{10}$이고 원소는 $40$개이다.
- [[first-ext-module|유한생성 가군의 Ext¹]]의 (7)의 (iii)에 의해 $\operatorname{Ext}^1(G, H) \cong H/4H \oplus H/6H \cong \mathbb{Z}_2 \oplus \mathbb{Z}_2$이고 원소는 $4$개이다.
- $\operatorname{Hom}(\mathbb{Z}_{10}, \mathbb{Z})$는 준동형의 가군의 (5)의 (iii)에 의해 영가군이므로 $\operatorname{Hom}(H, G) \cong \mathbb{Z}_2 \oplus \mathbb{Z}_2$이고 원소는 $4$개이다.
- $\operatorname{Ext}^1(H, G) \cong G/10G \cong \mathbb{Z}_2 \oplus \mathbb{Z}_2 \oplus \mathbb{Z}_{10}$이고 원소는 $40$개이다.

**2.** [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)에 의해 $G \cong \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_s} \oplus \mathbb{Z}^r$인 자연수 $d_1, \dots, d_s$가 있다. 자연수 $d$에 대하여 $H[d] = \{y \in H : dy = 0\}$으로 쓰자. $y$를 $dy$로 보내는 준동형 $H \to dH$는 전사이고 핵이 $H[d]$이므로 $H/H[d] \cong dH$이다. $H$는 유한군이므로 $|H| = |H[d]| \cdot |dH|$이고, 따라서
$$
|H/dH| = |H[d]|
$$
이다.

네 군을 $\mathbb{Z}_{d_i}$와 $\mathbb{Z}$에 대한 것의 직합으로 나누면 다음과 같다. $\mathbb{Z}_d \otimes H \cong H/dH$는 R/I와의 텐서곱의 (2), $\operatorname{Tor}_1(\mathbb{Z}_d, H) \cong H[d]$는 순환 가군과 유한생성 아벨군의 Tor₁의 (2), $\operatorname{Hom}(\mathbb{Z}_d, H) \cong H[d]$는 준동형의 가군의 (5)의 (i), $\operatorname{Ext}^1$은 유한생성 가군의 Ext¹의 (7)의 (iii)이다. $\mathbb{Z}$는 평탄하므로 [[six-term-sequence-for-tor|Tor₁의 완전열과 평탄성]]의 (3)에 의해 $\operatorname{Tor}_1(\mathbb{Z}, H)$는 영가군이고, Tor₁은 [[first-tor-module|첫째 꼬임곱 Tor₁]]의 (5)로 직합을 나눈다.
$$
\begin{aligned}
|G \otimes H| &= |H|^r \prod_{i=1}^{s} |H/d_iH|, \\
|\operatorname{Tor}_1(G, H)| &= \prod_{i=1}^{s} |H[d_i]|, \\
|\operatorname{Hom}(G, H)| &= |H|^r \prod_{i=1}^{s} |H[d_i]|, \\
|\operatorname{Ext}^1(G, H)| &= \prod_{i=1}^{s} |H/d_iH|
\end{aligned}
$$
$|H/d_iH| = |H[d_i]|$이므로 두 등식이 성립한다. 1에서는 $r = 1$, $|H| = 10$이고 $40 = 10 \cdot 4$이다.
:::

:::exercise[법 n의 정수 위의 Tor₁과 Ext¹]
$n$은 $2$ 이상인 정수, $d$는 $n$의 양의 약수, $e = \dfrac{n}{d}$, $g = \gcd(d, e)$이고 $R = \mathbb{Z}_n$, $M = R/[d]R$라 하자.

1. $\operatorname{Tor}_1^R(M, M)$의 원소가 $g$개임을 보여라.
2. $\operatorname{Ext}^1_R(M, M)$이 원소가 $g$개인 $R$-가군과 동형임을 보여라.
3. $M$을 $\mathbb{Z}$-가군으로 보았을 때의 $\operatorname{Tor}_1^{\mathbb{Z}}(M, M)$의 원소의 개수를 구하고 1과 견주어라. 두 수가 같은 것은 언제인가?
:::

:::solution
$a = [d]$라 하자. $[r]a = [0]$인 것은 정확히 $de$가 $rd$를 나눌 때, 곧 $e$가 $r$를 나눌 때이므로 $\operatorname{Ann}_R(a) = [e]R$이다. $M$의 원소는 $aM = \{0\}$을 만족한다. $M$은 덧셈군으로 $\mathbb{Z}_d$와 동형이다. $d$가 $n$을 나누므로 정수의 류를 $\mathbb{Z}_d$의 류로 보내는 전사 준동형 $\mathbb{Z}_n \to \mathbb{Z}_d$가 있고 그 핵이 $[d]R$이기 때문이다.

**1.** [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (2)에 의해
$$
\begin{aligned}
&\operatorname{Tor}_1^R(M, M) \\
&\ \cong \{y \in M : ay = 0\}/\operatorname{Ann}_R(a)M \\
&\ = M/[e]M
\end{aligned}
$$
이다. 덧셈군으로 $M/[e]M \cong \mathbb{Z}_d/e\mathbb{Z}_d$이고, 이것은 [[tensor-product-with-a-quotient-ring|R/I와의 텐서곱]]의 (2)와 (5)에 의해 $\mathbb{Z}_e \otimes_{\mathbb{Z}} \mathbb{Z}_d \cong \mathbb{Z}_g$와 동형이다. 원소는 $g$개이다.

**2.** [[first-ext-module|유한생성 가군의 Ext¹]]의 (7)의 (i)에 의해, 모든 $r \in \operatorname{Ann}_R(a)$에서 $ry = 0$인 $y \in M$ 전체를 $M_a$라 하면 $\operatorname{Ext}^1_R(M, M) \cong M_a/aM = M_a$이다. $M_a = \{y \in M : [e]y = 0\}$이고, 이것은 덧셈군으로 $\{y \in \mathbb{Z}_d : ey = 0\}$과 같은 개수의 원소를 갖는다. $y$를 $ey$로 보내는 준동형 $\mathbb{Z}_d \to \mathbb{Z}_d$의 핵과 여핵은 $\mathbb{Z}_d$가 유한군이므로 원소의 개수가 같고, 여핵 $\mathbb{Z}_d/e\mathbb{Z}_d$의 원소는 1에서 보았듯이 $g$개이다.

**3.** 순환 가군과 유한생성 아벨군의 Tor₁의 (4)의 (i)에 의해 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_d, \mathbb{Z}_d) \cong \mathbb{Z}_d$이고 원소는 $d$개이다. $g = d$인 것은 정확히 $d$가 $e$를 나눌 때, 곧 $d^2$이 $n$을 나눌 때이다. 예를 들어 $n = 36$, $d = 4$이면 $R$ 위에서는 원소가 $1$개이고 $\mathbb{Z}$ 위에서는 $4$개이며, $d = 6$이면 둘 다 $6$개이다. 같은 덧셈군이라도 어느 환 위의 가군으로 보느냐에 따라 $\operatorname{Tor}_1$이 달라진다.
:::

:::exercise[아이디얼의 텐서 제곱에서 곱으로 가는 준동형의 핵]
$F$가 체이고 $R = F[X, Y]$, $I = \{Xp + Yq : p, q \in R\}$라 하자. $\mu : I \otimes_R I \to I$는 $f \otimes g$를 $fg$로 보내는 $R$-준동형이다.

1. $\operatorname{Ker} \mu \cong \operatorname{Tor}_1^R(I, R/I)$임을 보여라.
2. $I$의 유한 자유 표시로 $\operatorname{Tor}_1^R(I, R/I)$를 구하여 $\operatorname{Ker} \mu \cong R/I$임을 보여라.
3. $t = X \otimes Y - Y \otimes X$에 대하여 $\operatorname{Ker} \mu = Rt$임을 보여라.
4. $I \otimes_R I$의 꼬임 부분가군을 구하라.
:::

:::solution
**1.** [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (1)을 $N = I$에 쓰면 $\operatorname{Tor}_1^R(R/I, I) \cong \operatorname{Ker} \mu$이다. [[first-tor-module|첫째 꼬임곱 Tor₁]]의 (2)에 의해 $\operatorname{Tor}_1^R(R/I, I) \cong \operatorname{Tor}_1^R(I, R/I)$이다.

**2.** $p(a, b) = Xa + Yb$인 $R$-준동형 $p : R^2 \to I$는 전사이다. $Xa + Yb = 0$이라 하자. $Yb = -Xa$에서는 $X$의 지수가 $0$인 단항식의 계수가 모두 $0$이고, $Yb$에서 $X^iY^{j+1}$의 계수는 $b$에서 $X^iY^j$의 계수이므로 $b$에서도 그렇다. 따라서 $b = -Xc$인 $c \in R$가 있고, $X(a - Yc) = 0$이며 $R$가 정역이므로 $a = Yc$이다. 거꾸로 $p(Yc, -Xc) = 0$이다. 그러므로 $j(c) = (Yc, -Xc)$로 두면
$$
\varepsilon :\ 0 \to R \xrightarrow{\ j\ } R^2 \xrightarrow{\ p\ } I \to 0
$$
은 짧은 완전열이고, $R^2$이 평탄하므로 $I$의 평탄 표시이다. 첫째 꼬임곱 Tor₁의 (1)에 의해 $\operatorname{Tor}_1^R(I, R/I) \cong \operatorname{Ker}(j \otimes i_{R/I})$이다.

$R \otimes_R (R/I)$의 원소는 $r \in R$로 $1 \otimes (r + I)$로 쓰이고, $e_1$, $e_2$를 $R^2$의 표준기저라 하면
$$
\begin{aligned}
&(j \otimes i_{R/I})\bigl(1 \otimes (r + I)\bigr) \\
&\ = (Ye_1 - Xe_2) \otimes (r + I) \\
&\ = e_1 \otimes (Yr + I) - e_2 \otimes (Xr + I) \\
&\ = 0
\end{aligned}
$$
이다. 따라서 $j \otimes i_{R/I}$는 영 준동형이고 그 핵은 $R \otimes_R (R/I) \cong R/I$ 전체이다.

**3.** $\mu(t) = XY - YX = 0$이므로 $t \in \operatorname{Ker} \mu$이고, [[tensor-product-of-modules-examples|가군의 텐서곱의 예]]의 (3)의 (i)에 의해 $t \ne 0$이다. $\theta : \operatorname{Ker} \mu \to R/I$를 2의 동형사상이라 하자. $R$의 원소는 상수항과 $I$의 원소의 합이므로 $\theta(t) = c + I$인 $c \in F$가 있고, $t \ne 0$이므로 $c \ne 0$이다. $R/I$의 모든 원소는 $c' \in F$로 $c' + I = c'c^{-1}\theta(t)$로 쓰이므로 $\theta(t)$가 $R/I$를 생성한다. 따라서 $t$가 $\operatorname{Ker} \mu$를 생성한다.

**4.** 답은 $Rt$이다. $Xt = 0$이고 $X \ne 0$이므로 $Rt$의 원소는 모두 꼬임 원소이다. 거꾸로 $z \in I \otimes_R I$가 꼬임 원소이면 [[torsion-submodule|꼬임 부분가군]]의 (3)의 (i)에 의해 $\mu(z)$는 $I$의 꼬임 원소이다. $I$는 꼬임 없는 가군 $R$의 부분가군이므로 그 항목의 (4)에 의해 $\mu(z) = 0$이고, 3에 의해 $z \in Rt$이다.
:::

:::exercise[부분군과 n배]
$B$가 아벨군이고 $A$가 $B$의 부분군이며 $j : A \to B$가 포함 함수라 하자. 아벨군은 $\mathbb{Z}$-가군으로 본다.

1. 자연수 $n$에 대하여 다음 셋이 서로 같음을 보여라.
   - (i) $i_{\mathbb{Z}_n} \otimes j : \mathbb{Z}_n \otimes_{\mathbb{Z}} A \to \mathbb{Z}_n \otimes_{\mathbb{Z}} B$는 단사이다.
   - (ii) $A \cap nB = nA$이다.
   - (iii) $n(b + A) = 0$인 $b + A \in B/A$마다 $nb' = 0$이고 $b' + A = b + A$인 $b' \in B$가 있다.
2. 1의 조건이 모든 자연수 $n$에서 성립하고 $B/A$가 유한생성이면, 짧은 완전열 $0 \to A \to B \to B/A \to 0$이 갈라짐을 보여라.
3. $B = \mathbb{Z}_4$, $A = \{[0], [2]\}$에서 1의 조건이 거짓인 $n \in \{1, 2, 3, 4\}$를 모두 구하라.
:::

:::solution
**1.** *(i)과 (ii).* [[tensor-product-with-a-quotient-ring|R/I와의 텐서곱]]의 (2)와 (3)에 의해, (i)은 $a + nA$를 $a + nB$로 보내는 준동형 $A/nA \to B/nB$가 단사라는 것과 같다. 그 핵은 $a \in A \cap nB$인 $a + nA$ 전체이므로, 단사인 것은 정확히 $A \cap nB \subseteq nA$일 때이다. $nA \subseteq A \cap nB$는 늘 성립한다.

*(ii)이면 (iii).* $n(b + A) = 0$이면 $nb \in A \cap nB = nA$이므로 $nb = na$인 $a \in A$가 있다. $b' = b - a$로 두면 $nb' = 0$이고 $b' + A = b + A$이다.

*(iii)이면 (ii).* $x \in A \cap nB$이고 $x = nb$라 하자. $n(b + A) = 0$이므로 $nb' = 0$이고 $a = b - b' \in A$인 $b' \in B$가 있다. $x = nb = na + nb' = na \in nA$이다.

**2.** $C = B/A$로 두고 $\pi : B \to C$를 표준 준동형이라 하자. [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)에 의해 동형사상 $\theta : \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}_{d_k} \oplus \mathbb{Z}^r \to C$가 있다. $i \le k$에서 $c_i$를 $i$번째 성분이 $[1]$이고 나머지가 $0$인 원소의 상, $j \le r$에서 $c_{k+j}$를 $k + j$번째 성분이 $1$이고 나머지가 $0$인 원소의 상이라 하자.

$i \le k$이면 $d_ic_i = 0$이므로 1의 (iii)을 $n = d_i$에 써서 $d_ib_i = 0$이고 $\pi(b_i) = c_i$인 $b_i \in B$를 얻는다. $i > k$이면 $\pi(b_i) = c_i$인 $b_i \in B$를 아무것이나 잡는다. 고를 것은 유한 개이다. [[module-of-homomorphisms|준동형의 가군]]의 (5)의 (i), (3)의 (i), (4)에 의해, $i \le k$에서 $\mathbb{Z}_{d_i}$의 $[1]$을, $i > k$에서 $\mathbb{Z}$의 $1$을 $b_i$로 보내는 준동형 $\sigma : \mathbb{Z}_{d_1} \oplus \cdots \oplus \mathbb{Z}^r \to B$가 있다. $\pi \circ \sigma$와 $\theta$는 생성원에서 값이 같으므로 같고, $s = \sigma \circ \theta^{-1}$은 $\pi \circ s = i_C$를 만족한다. 따라서 이 짧은 완전열은 [[split-exact-sequence|갈라지는 짧은 완전열]]의 뜻에서 갈라진다.

**3.** (ii)를 확인한다. $n = 1$이면 $A \cap B = A$이고, $n = 3$이면 $3B = B$, $3A = A$이므로 참이다. $n = 4$이면 $4B = \{[0]\}$이므로 참이다. $n = 2$이면 $2B = \{[0], [2]\} = A$이고 $2A = \{[0]\}$이므로 $A \cap 2B = A \ne 2A$이고 거짓이다. 답은 $n = 2$ 하나이다. (iii)으로 보면, $[1] + A$는 $2$배가 $0$이지만 $[1] + A$의 원소 $[1]$, $[3]$은 $2$배가 $[2]$이다.
:::

:::exercise[원소가 넷인 군의 원소가 둘인 군에 의한 확대]
$M = \mathbb{Z}_2 \oplus \mathbb{Z}_2$, $N = \mathbb{Z}_2$를 $\mathbb{Z}$-가군으로 보고, $j(x) = 2x$와 $p(x_1, x_2) = ([x_1], [x_2])$로 정한 $M$의 유한 자유 표시
$$
\varepsilon :\ 0 \to \mathbb{Z}^2 \xrightarrow{\ j\ } \mathbb{Z}^2 \xrightarrow{\ p\ } M \to 0
$$
을 생각한다.

1. $\operatorname{Ext}_\varepsilon(N)$의 원소가 $4$개임을 보여라.
2. $M$의 $N$에 의한 확대의 가운데 가군은 $\mathbb{Z}_2 \oplus \mathbb{Z}_2 \oplus \mathbb{Z}_2$나 $\mathbb{Z}_4 \oplus \mathbb{Z}_2$와 동형임을 보이고, $\operatorname{Ext}_\varepsilon(N)$의 네 원소가 각각 어느 쪽인지 정하라.
3. 가운데 가군이 서로 동형이지만 동치가 아닌 두 확대가 있음을 보여라.
:::

:::solution
**1.** 준동형 $f : \mathbb{Z}^2 \to N$은 $u = f(e_1)$, $v = f(e_2)$로 정해지고 $(u, v) \in \mathbb{Z}_2 \times \mathbb{Z}_2$는 무엇이어도 된다. [[first-ext-module|유한생성 가군의 Ext¹]]의 (1)에 의해 $[f]_\varepsilon = [f']_\varepsilon$인 것은 정확히 $f' - f = t \circ j$인 $t : \mathbb{Z}^2 \to N$이 있을 때이다. $t(j(x)) = 2t(x) = [0]$이므로 이것은 $f = f'$이라는 것과 같다. 따라서 $\operatorname{Ext}_\varepsilon(N)$의 원소는 $4$개이고 $(u, v)$로 이름 붙일 수 있다.

**2.** [[extensions-of-modules|가군의 확대와 Ext¹]]의 (4)와 (3)에 의해, 류가 $[f]_\varepsilon$인 확대는 모두 $\xi_f$와 동치이고 가운데 가군은
$$
\begin{aligned}
E_f &= (N \oplus \mathbb{Z}^2)/W_f, \\
W_f &= \{(-f(k), 2k) : k \in \mathbb{Z}^2\}
\end{aligned}
$$
와 동형이다. $E_f$의 원소는 $|N| \cdot |M| = 8$개이다.

*$(u, v) = ([0], [0])$일 때.* 그 항목의 (5)에 의해 확대는 갈라지고 $E_f \cong N \oplus M \cong \mathbb{Z}_2 \oplus \mathbb{Z}_2 \oplus \mathbb{Z}_2$이다.

*$(u, v) \ne ([0], [0])$일 때.* $f(x) = [1]$인 $x \in \mathbb{Z}^2$이 있다. $w = (0, x) + W_f$라 하자. $(-f(x), 2x) \in W_f$이므로
$$
\begin{aligned}
2w &= (0, 2x) + W_f \\
&= (f(x), 0) + W_f
\end{aligned}
$$
이고, 이것은 $\alpha_f([1])$이므로 $0$이 아니다. 한편 $M$과 $N$의 원소는 $2$배 하면 $0$이므로 $E_f$의 원소 $z$에서 $2z \in \operatorname{Ran} \alpha_f$이고 $4z = 0$이다. 따라서 $E_f$의 원소의 위수는 $1$, $2$, $4$ 가운데 하나이고 $w$의 위수는 $4$이다. [[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]의 (3)과 (5)에 의해 $E_f \cong \mathcal{Z}(d_1, \dots, d_s; 0)$이고 $d_i \mid d_{i+1}$, $d_i \ge 2$, $d_1 \cdots d_s = 8$이다. 열은 $8$이거나 $2, 4$이거나 $2, 2, 2$이다. 위수가 $8$인 원소가 없으므로 첫째가 아니고, 위수가 $4$인 원소가 있으므로 셋째가 아니다. 그러므로 $E_f \cong \mathbb{Z}_4 \oplus \mathbb{Z}_2$이다.

곧 $([0], [0])$ 하나만 $\mathbb{Z}_2 \oplus \mathbb{Z}_2 \oplus \mathbb{Z}_2$이고 나머지 셋은 $\mathbb{Z}_4 \oplus \mathbb{Z}_2$이다.

**3.** $(u, v) = ([1], [0])$과 $([0], [1])$의 두 확대의 가운데 가군은 둘 다 $\mathbb{Z}_4 \oplus \mathbb{Z}_2$와 동형이다. 두 류는 다르므로 가군의 확대와 Ext¹의 (3)에 의해 두 확대는 동치가 아니다.
:::

:::exercise[법 2, 3, 4의 계수에서 정수 계수로]
$K$가 단체 복합체이고 $H_0(K) \cong \mathbb{Z}$, $|H_1(K)| = 144$이며
$$
\begin{gathered}
|H_1(K; \mathbb{Z}_2)| = 4, \\
|H_1(K; \mathbb{Z}_3)| = 3, \\
|H_1(K; \mathbb{Z}_4)| = 8
\end{gathered}
$$
이라 하자.

1. $H_1(K)$를 불변 인자 꼴의 직합으로 나타내어라.
2. $H_2(K) \cong \mathbb{Z}^2$이면 $H_2(K; \mathbb{Z}_6)$은 어떤 아벨군인가? 원소는 몇 개인가?
:::

:::solution
**1.** $H_1(K)$는 유한군이므로 $b_1(K) = 0$이고, $c_1, \dots, c_s$가 차원 $1$의 꼬임 계수이면 $c_i \ge 2$, $c_i \mid c_{i+1}$, $c_1 \cdots c_s = 144 = 2^4 \cdot 3^2$이다. $H_0(K) \cong \mathbb{Z}$에는 꼬임이 없으므로 [[universal-coefficient-examples|보편 계수 정리의 예]]의 (4)의 (i)에 의해 $n \ge 2$이면
$$
|H_1(K; \mathbb{Z}_n)| = \prod_{i=1}^{s} \gcd(c_i, n)
$$
이다.

$n = 2$에서 짝수인 $c_i$가 정확히 둘이고, $n = 3$에서 $3$의 배수인 $c_i$가 정확히 하나이다. $c_i$가 $m$의 배수이면 그 뒤의 항도 모두 $m$의 배수이므로, 짝수인 것은 마지막 두 항이고 $3$의 배수인 것은 마지막 항이다. $c_i$는 $144$의 약수이고 $2$ 이상이므로 짝수이거나 $3$의 배수이다. 따라서 $s = 2$이고, $c_1$은 $2$의 거듭제곱이며 $c_2 = 144/c_1$이다.

$n = 4$에서 $\gcd(c_1, 4) \cdot \gcd(c_2, 4) = 8$이다. $c_1$과 $c_2$가 짝수이므로 두 인자는 $2$나 $4$이고, $c_1 \mid c_2$에서 첫 인자가 둘째 인자를 나누므로 $\gcd(c_1, 4) = 2$, $\gcd(c_2, 4) = 4$이다. $c_1$은 $2$의 거듭제곱이므로 $c_1 = 2$이고 $c_2 = 72$이다. [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 (3)에 의해
$$
H_1(K) \cong \mathbb{Z}_2 \oplus \mathbb{Z}_{72}
$$
이다. $\gcd(2, 3) \cdot \gcd(72, 3) = 3$이므로 주어진 네 수와 맞는다.

**2.** [[universal-coefficient-theorem|호몰로지의 보편 계수 정리]]의 (5)의 (iii)에 의해 $H_2(K; \mathbb{Z}_6)$은
$$
\bigl(H_2(K) \otimes_{\mathbb{Z}} \mathbb{Z}_6\bigr) \oplus \operatorname{Tor}_1^{\mathbb{Z}}(H_1(K), \mathbb{Z}_6)
$$
과 동형이다. 첫 인자는 $\mathbb{Z}_6 \oplus \mathbb{Z}_6$과 동형이고, 둘째 인자는 [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (4)의 (ii)에 의해 $\mathbb{Z}_2 \oplus \mathbb{Z}_6$과 동형이다. 따라서
$$
H_2(K; \mathbb{Z}_6) \cong \mathbb{Z}_2 \oplus \mathbb{Z}_6 \oplus \mathbb{Z}_6 \oplus \mathbb{Z}_6
$$
이고 원소는 $2 \cdot 6^3 = 432$개이다.
:::

:::exercise[단체 사상이 계수를 바꾼 호몰로지에 유도하는 준동형]
$D$가 유클리드 정역이고 $K$, $L$이 단체 복합체, $f : K \to L$이 단체 사상, $p$가 정수, $N$이 $D$-가군이라 하자. $f_q : H_q(K; D) \to H_q(L; D)$와 $f_\bullet : H_p(C(K; D) \otimes_D N) \to H_p(C(L; D) \otimes_D N)$은 [[universal-coefficient-theorem|호몰로지의 보편 계수 정리]]의 (3)의 (ii)의 것이다.

1. $f_p$와 $f_{p-1}$이 동형사상이면 $f_\bullet$도 동형사상임을 보여라.
2. $K = L$이고 $f_p$와 $f_{p-1}$이 영 준동형이면 $f_\bullet \circ f_\bullet$이 영 준동형임을 보여라.
3. 2에서 $N$이 평탄하면 $f_\bullet$ 자신이 영 준동형임을 보여라.
:::

:::solution
호몰로지의 보편 계수 정리의 (2)의 (iii)에 의해 $K$와 $L$에서 짧은 완전열
$$
\begin{aligned}
0 &\to H_p \otimes_D N \xrightarrow{\ \lambda\ } H_p(C \otimes N) \\
&\xrightarrow{\ \tau\ } \operatorname{Tor}_1^D(H_{p-1}, N) \to 0
\end{aligned}
$$
이 있고, (3)의 (ii)에 의해
$$
\begin{aligned}
f_\bullet \circ \lambda_{K,N} &= \lambda_{L,N} \circ (f_p \otimes i_N), \\
\tau_{L,N} \circ f_\bullet &= \operatorname{Tor}_1^D(f_{p-1}, i_N) \circ \tau_{K,N}
\end{aligned}
$$
이다.

**1.** $f_p$가 동형사상이면 $f_p \otimes i_N$은 $f_p^{-1} \otimes i_N$을 역함수로 갖는 동형사상이다. $f_{p-1}$이 동형사상이면 [[first-tor-module|첫째 꼬임곱 Tor₁]]의 (4)의 (i)에 의해 $\operatorname{Tor}_1^D(f_{p-1}, i_N)$도 동형사상이다. 위의 두 등식은 두 짧은 완전열 사이의 세 준동형 $f_p \otimes i_N$, $f_\bullet$, $\operatorname{Tor}_1^D(f_{p-1}, i_N)$이 [[five-lemma|다섯 보조정리]]의 (4)의 가정을 만족한다는 것이다. 양쪽 둘이 동형사상이므로 그 (iii)에 의해 $f_\bullet$도 동형사상이다.

**2.** $K = L$이므로 $\lambda = \lambda_{K,N}$, $\tau = \tau_{K,N}$으로 쓴다. $f_p \otimes i_N$은 영 준동형이고, 첫째 꼬임곱 Tor₁의 (4)의 (ii)에 의해 $\operatorname{Tor}_1^D(f_{p-1}, i_N)$도 영 준동형이다. 따라서 $f_\bullet \circ \lambda$와 $\tau \circ f_\bullet$은 영 준동형이다. 둘째 것에서
$$
\operatorname{Ran} f_\bullet \subseteq \operatorname{Ker} \tau = \operatorname{Ran} \lambda
$$
이고, 첫째 것에서 $f_\bullet$은 $\operatorname{Ran} \lambda$의 원소를 $0$으로 보낸다. 그러므로 $f_\bullet \circ f_\bullet$은 영 준동형이다.

**3.** $N$이 평탄하면 보편 계수 정리의 (6)에 의해 $\lambda$는 동형사상이다. $f_\bullet \circ \lambda$가 영 준동형이고 $\lambda$가 전사이므로 $f_\bullet$은 영 준동형이다.

2에서 두 짧은 완전열이 갈라진다는 것만으로는 $f_\bullet = 0$을 얻을 수 없다. 보편 계수 정리의 (4)는 갈라짐을 주는 동형사상이 단체 사상과 어울린다고 주장하지 않는다.
:::
